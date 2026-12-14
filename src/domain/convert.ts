// The conversion: an input (a typed text, or bytes), the steps already taken on it, and each encoding's result on what
// they gave — encoded, or decoded and scored for how likely that reading is. It runs where the page does not wait on
// it (a worker); the browser's charsets and compression come in through ports.

import { type Codec, type CompressionFormat, type Context, type DecodedBytes, type OptionValues } from "./codec";
import { CODECS } from "./codecs/index";
import { charset as charsetOf, withLineEnding, type Charsets, type TextSettings } from "./charsets";
import { sameBytes } from "./bytes";
import { bytesWorth, looks, readable } from "./detect";
import { flat } from "./flat";
import { ENCODINGS, readOptions, type EncodingId } from "./encodings";
import { fail, ok, type Result } from "./result";
import { sniff } from "./sniff";

export type Direction = "encode" | "decode";

/** What is converted: a text as typed, or bytes — a file, or what a step gave. */
export type Input =
    | { readonly kind: "text"; readonly text: string }
    | { readonly kind: "bytes"; readonly bytes: Uint8Array; readonly mime: string | null };

/** What a conversion gives: a text, or bytes — with the text they are in the charset, when they are one. */
export type Output =
    | { readonly kind: "text"; readonly text: string }
    | {
          readonly kind: "bytes";
          readonly bytes: Uint8Array;
          /** The bytes as a text — in the charset the encoding named, or the one chosen; null if they are not one. */
          readonly text: string | null;
          /** The charset the encoded text named for them, as it wrote it. */
          readonly charset: string | null;
          /** Their type: the one the encoded text named, or found from their first bytes. */
          readonly mime: string | null;
          /** Bech32's human-readable part, and a Bitcoin address's witness version. */
          readonly hrp: string | null;
          readonly witness: number | null;
      };

/** The compressions, done by the browser. */
export interface Compressor {
    /** This browser can compress (or decompress) with `format`. */
    supports(format: CompressionFormat, direction: Direction): boolean;
    /** The bytes compressed, or a failure: "unsupported". Never rejects. */
    compress(bytes: Uint8Array, format: CompressionFormat): Promise<Result<Uint8Array>>;
    /** The bytes decompressed, or a failure: "corrupt", "unsupported". Never rejects. */
    decompress(bytes: Uint8Array, format: CompressionFormat): Promise<Result<Uint8Array>>;
}

export interface ConversionPorts {
    readonly charsets: Charsets;
    readonly compressor: Compressor;
}

export interface ConversionRequest {
    readonly input: Input;
    readonly direction: Direction;
    /** The steps taken first, in order, each on what the one before gave. */
    readonly steps: readonly EncodingId[];
    /** The encodings to give a result for. */
    readonly encodings: readonly EncodingId[];
    /** Each encoding's options; the ones not given are its first values. */
    readonly options: Readonly<Partial<Record<EncodingId, OptionValues>>>;
    readonly settings: TextSettings;
    /** While encoding, also find whether the input looks already encoded (`hint`). */
    readonly detect: boolean;
    /** While decoding, after the steps, keep taking the likeliest reading while it is likely enough (`FOLLOW_SCORE`). */
    readonly follow: boolean;
}

/** One encoding's result. */
export interface Row {
    readonly id: EncodingId;
    readonly result: Result<Output>;
    /** Decoding: how likely this reading is, 0–1. Encoding: 0. */
    readonly score: number;
    /** Decoding gave back the input itself — the input is not in this encoding, or nothing in it was encoded. */
    readonly unchanged: boolean;
}

export interface Step {
    readonly id: EncodingId;
    readonly result: Result<Output>;
}

export interface Conversion {
    /** The steps, up to the first that failed — with those `follow` took after them. */
    readonly steps: readonly Step[];
    /** Each encoding's result on what the last step gave; empty when a step failed. */
    readonly rows: readonly Row[];
    /** While encoding: the reading of the input that looks most likely, when one looks likely enough. */
    readonly hint: { readonly id: EncodingId; readonly score: number } | null;
}

/** How long an input may be for encoding to also look whether it is already encoded. */
const HINT_LIMIT = 4096;
/** How likely a reading must be to be told while encoding. */
export const HINT_SCORE = 0.6;
/** How likely a reading must be for `follow` to take it, and how many steps it takes at most — on top of those given. */
export const FOLLOW_SCORE = 0.6;
export const FOLLOW_LIMIT = 8;
/** How readable, from how long an input, bytes read as a text must be to count as a sign of their own — and how much. */
const CLEAN_TEXT = 0.98;
const CLEAN_LENGTH = 8;
const CLEAN_MARKS = 0.3;

const MIMES: Readonly<Record<CompressionFormat, string>> = {
    gzip: "application/gzip",
    deflate: "application/zlib",
    "deflate-raw": "application/octet-stream",
    brotli: "application/x-brotli",
    zstd: "application/zstd",
};

/** The input as the output of the step before — what the next step works on. */
export const inputOf = (output: Output): Input =>
    output.kind === "text"
        ? { kind: "text", text: output.text }
        : { kind: "bytes", bytes: output.bytes, mime: output.mime };

/**
 * Runs `request`. `progress` hears how many of the results are done; `stopped` is asked between them and, when it says
 * so, the conversion gives up and gives null.
 */
export async function convert(
    request: ConversionRequest,
    ports: ConversionPorts,
    progress: (done: number, total: number) => void = () => {},
    stopped: () => boolean = () => false,
): Promise<Conversion | null> {
    const converter = new Runner(request, ports);
    const steps: Step[] = [];
    let input = request.input;
    for (const id of request.steps) {
        const result = await converter.run(id, input, request.direction);
        steps.push({ id, result });
        if (!result.ok) return { steps, rows: [], hint: null };
        input = inputOf(result.value);
        if (stopped()) return null;
    }
    if (request.follow && request.direction === "decode") {
        const limit = steps.length + FOLLOW_LIMIT;
        while (steps.length < limit) {
            const all: Row[] = [];
            for (const { id } of ENCODINGS) all.push(await converter.row(id, input, "decode"));
            if (stopped()) return null;
            const best = readings(all).found[0];
            if (!best || best.row.score < FOLLOW_SCORE || !best.row.result.ok) break;
            steps.push({ id: best.row.id, result: best.row.result });
            input = inputOf(best.row.result.value);
        }
    }
    const rows: Row[] = [];
    const total = request.encodings.length;
    for (const id of request.encodings) {
        rows.push(await converter.row(id, input, request.direction));
        progress(rows.length, total);
        if (stopped()) return null;
    }
    let hint: Conversion["hint"] = null;
    if (request.detect && request.direction === "encode" && sizeOf(input) <= HINT_LIMIT) {
        for (const { id } of ENCODINGS) {
            if (CODECS[id].kind === "compression") continue;
            const row = await converter.row(id, input, "decode");
            if (row.score >= HINT_SCORE && (hint === null || row.score > hint.score)) hint = { id, score: row.score };
        }
    }
    return { steps, rows, hint };
}

const sizeOf = (input: Input) => (input.kind === "text" ? input.text.length : input.bytes.length);

/** A reading that decoded, and the encodings whose reading gave the very same. */
export interface Reading {
    readonly row: Row;
    readonly alike: readonly EncodingId[];
}

export interface Readings {
    /** The readings that gave something new, likeliest first, each output once. */
    readonly found: readonly Reading[];
    /** The encodings whose reading gave the input back. */
    readonly unchanged: readonly EncodingId[];
    /** The encodings that could not read the input, in the order given. */
    readonly failed: readonly Row[];
}

/** Decoding's rows sorted out: what each reading found, likeliest first; then what gave nothing new, and what failed. */
export function readings(rows: readonly Row[]): Readings {
    const found: { row: Row; alike: EncodingId[] }[] = [];
    const unchanged: EncodingId[] = [];
    const failed: Row[] = [];
    const ranked = rows
        .map((row, index) => ({ row, index }))
        .sort((a, b) => b.row.score - a.row.score || a.index - b.index)
        .map(({ row }) => row);
    for (const row of ranked) {
        if (!row.result.ok) failed.push(row);
        else if (row.unchanged) unchanged.push(row.id);
        else {
            const output = row.result.value;
            const same = found.find((each) => each.row.result.ok && sameOutput(each.row.result.value, output));
            if (same) same.alike.push(row.id);
            else found.push({ row, alike: [] });
        }
    }
    const order = new Map(rows.map((row, index) => [row.id, index]));
    failed.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
    unchanged.sort((a, b) => order.get(a)! - order.get(b)!);
    return { found, unchanged, failed };
}

function sameOutput(a: Output, b: Output): boolean {
    if (a.kind === "text" || b.kind === "text") {
        const left = a.kind === "text" ? a.text : a.text;
        const right = b.kind === "text" ? b.text : b.text;
        return left !== null && left === right;
    }
    return sameBytes(a.bytes, b.bytes);
}

class Runner {
    readonly #request: ConversionRequest;
    readonly #ports: ConversionPorts;

    constructor(request: ConversionRequest, ports: ConversionPorts) {
        this.#request = request;
        this.#ports = ports;
    }

    /** One encoding's result on `input`, scored when decoding. */
    async row(id: EncodingId, input: Input, direction: Direction): Promise<Row> {
        const result = await this.run(id, input, direction);
        if (direction === "encode" || !result.ok) return { id, result, score: 0, unchanged: false };
        const unchanged = sameAsInput(result.value, input);
        const text = this.#asText(input);
        const marks = looks(id, text.ok ? text.value : "", input.kind === "bytes" ? input.bytes : null);
        const output = result.value;
        const worth =
            output.kind === "text"
                ? readable(output.text)
                : output.text !== null
                  ? readable(output.text)
                  : bytesWorth(output.bytes);
        // Bytes that came out as a clean text in the charset are themselves a sign: random letters seldom decode to
        // one. It lifts an encoding without marks of its own (Base62, Crockford's Base32) over a reading that gives
        // bytes of nothing, never over one with marks.
        const clean =
            CODECS[id].kind === "bytes" && output.kind === "bytes" && output.text !== null && worth >= CLEAN_TEXT;
        const lifted =
            clean && text.ok && text.value.trim().length >= CLEAN_LENGTH ? Math.max(marks, CLEAN_MARKS) : marks;
        return { id, result, score: unchanged ? 0 : lifted * worth, unchanged };
    }

    /** `id` on `input`, one way or the other. */
    async run(id: EncodingId, input: Input, direction: Direction): Promise<Result<Output>> {
        const codec: Codec = CODECS[id];
        const options = readOptions(id, this.#request.options[id] ?? {});
        const context = this.#context(input);
        if (codec.kind === "compression") {
            if (!this.#ports.compressor.supports(codec.format, direction)) return fail("unsupported");
            const bytes =
                direction === "encode"
                    ? this.#asBytes(input)
                    : input.kind === "bytes"
                      ? ok(input.bytes)
                      : fail("needs-bytes");
            if (!bytes.ok) return bytes;
            const done =
                direction === "encode"
                    ? await this.#ports.compressor.compress(bytes.value, codec.format)
                    : await this.#ports.compressor.decompress(bytes.value, codec.format);
            if (!done.ok) return done;
            return ok(
                direction === "encode"
                    ? this.#bytesOutput({ bytes: done.value, mime: MIMES[codec.format] }, false)
                    : this.#bytesOutput({ bytes: done.value }, true),
            );
        }
        if (direction === "encode") {
            if (codec.kind === "bytes") {
                const bytes = this.#asBytes(input);
                if (!bytes.ok) return bytes;
                const written = codec.encode(bytes.value, options, context);
                return written.ok ? ok({ kind: "text", text: flat(written.value) }) : written;
            }
            const text = this.#asText(input, true);
            if (!text.ok) return text;
            const written = codec.encode(text.value, options, context);
            return written.ok ? ok({ kind: "text", text: flat(written.value) }) : written;
        }
        const text = this.#asText(input);
        if (!text.ok) return text;
        if (text.value.trim() === "") return fail("empty");
        if (codec.kind === "bytes") {
            const read = codec.decode(text.value, options, context);
            return read.ok ? ok(this.#bytesOutput(read.value, true)) : read;
        }
        const read = codec.decode(text.value, options, context);
        return read.ok ? ok({ kind: "text", text: flat(read.value) }) : read;
    }

    #context(input: Input): Context {
        const settings = this.#request.settings;
        const mime = input.kind === "bytes" ? (input.mime ?? sniff(input.bytes)?.mime ?? null) : null;
        return {
            charsets: this.#ports.charsets,
            settings,
            charset: charsetOf(settings.charset),
            fromBytes: input.kind === "bytes",
            mime,
        };
    }

    /** The bytes of `input`: a typed text's in the charset chosen, with its line breaks and byte order mark. */
    #asBytes(input: Input): Result<Uint8Array> {
        return input.kind === "bytes"
            ? ok(input.bytes)
            : this.#ports.charsets.textBytes(input.text, this.#request.settings);
    }

    /** The text of `input`: bytes read in the charset chosen. A typed text being encoded takes the chosen line breaks. */
    #asText(input: Input, encoding = false): Result<string> {
        if (input.kind === "text")
            return ok(encoding ? withLineEnding(input.text, this.#request.settings.lineEnding) : input.text);
        return this.#ports.charsets.decode(input.bytes, this.#request.settings.charset);
    }

    /** Bytes as an output: read as a text in the charset they came with or the one chosen, and their type found. */
    #bytesOutput(decoded: DecodedBytes, asText: boolean): Output {
        const charsets = this.#ports.charsets;
        const text = !asText
            ? null
            : decoded.charset !== undefined
              ? charsets.decodeLabelled(decoded.bytes, decoded.charset)
              : charsets.decode(decoded.bytes, this.#request.settings.charset);
        const shown = text !== null && text.ok && !sniff(decoded.bytes)?.image ? text.value : null;
        return {
            kind: "bytes",
            bytes: decoded.bytes,
            text: shown,
            charset: decoded.charset ?? null,
            mime: decoded.mime ?? sniff(decoded.bytes)?.mime ?? null,
            hrp: decoded.hrp ?? null,
            witness: decoded.witness ?? null,
        };
    }
}

/** Decoding gave back what went in. */
function sameAsInput(output: Output, input: Input): boolean {
    if (input.kind === "text") return output.kind === "text" ? output.text === input.text : output.text === input.text;
    return output.kind === "bytes" ? sameBytes(output.bytes, input.bytes) : false;
}
