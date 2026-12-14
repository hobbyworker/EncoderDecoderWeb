// What a family's explanation draws, made of what the tool itself wrote for the family's sample: its bytes cut into
// groups of bits, the whole of it read as one number, a table of its characters, a domain name's label built, the
// sizes compression gives. Nothing here encodes — the letters, escapes and sizes are the tool's results, put beside the
// bits and numbers they come from; what does not line up is not drawn. No words, no DOM.

import { utf8, type EncodingId, type Failure, type OptionValues } from "$domain";
import type { FamilyId } from "./families";

/** What an encoding made of a text. */
export type ExampleView =
    | { readonly state: "pending" }
    | { readonly state: "text"; readonly text: string }
    /** Bytes that are no text (compression): in hexadecimal, sixteen to a line. */
    | { readonly state: "bytes"; readonly hex: string; readonly size: number }
    /** `charset`: the sample's charset by its name, for a failure that names none of its own. */
    | { readonly state: "failed"; readonly failure: Failure; readonly charset: string };

/** What `id`, with `options` (none: its first values), made of `text` — undefined while it is not made. */
export type Lookup = (text: string, id: EncodingId, options: OptionValues | undefined) => ExampleView | undefined;

/** Encodings to convert a text with, beyond the family's examples, for the drawing. */
export interface DiagramRequest {
    readonly text: string;
    readonly encodings: readonly EncodingId[];
    readonly options: Readonly<Partial<Record<EncodingId, OptionValues>>>;
}

/** What a piece of an encoded text is. */
export type PartRole = "hrp" | "separator" | "data" | "checksum" | "header" | "length" | "end";

export interface Part {
    readonly role: PartRole;
    readonly text: string;
}

export interface BitByte {
    /** Two hexadecimal digits. */
    readonly hex: string;
    readonly bits: string;
    /** A zero byte added to fill the block. */
    readonly filled: boolean;
}

export interface BitGroup {
    readonly bits: string;
    /** How many of its last bits are zeros added to fill it. */
    readonly filled: number;
    readonly value: number;
    /** What the encoding wrote for it. */
    readonly letter: string;
}

export interface BitBlock {
    /** Which block it is, from 0. */
    readonly index: number;
    readonly bytes: readonly BitByte[];
    readonly groups: readonly BitGroup[];
    /** The letters written after its groups to fill the block (`=`). */
    readonly padding: readonly string[];
}

export interface Digit {
    readonly value: number;
    readonly letter: string;
}

export interface CharRow {
    readonly char: string;
    /** The character as it can be seen: a space or a control as its picture (␠, ␉). */
    readonly shown: string;
    /** `U+C548`. */
    readonly codepoint: string;
    /** Its UTF-8 bytes, `EC 95 88`. */
    readonly utf8: string;
    /** What each column's encoding wrote for it alone; null where it failed. */
    readonly results: readonly (string | null)[];
}

export interface SizeRow {
    /** How many times the sample is repeated. */
    readonly repeat: number;
    /** The bytes compressed, in bytes. */
    readonly input: number;
    /** Each encoding's result, in bytes; null where it failed (a browser without the format). */
    readonly outputs: readonly (number | null)[];
}

export type DiagramView =
    /** The bytes cut into blocks, each block's bits regrouped into the letters — the first block and the last. */
    | {
          readonly kind: "bits";
          readonly encoding: EncodingId;
          /** Bits to a letter. */
          readonly width: number;
          /** Bytes to a block. */
          readonly blockBytes: number;
          readonly blocks: readonly BitBlock[];
          /** How many blocks there are. */
          readonly total: number;
          /** The whole encoded text in its parts, when it has more than the letters. */
          readonly parts: readonly Part[] | null;
      }
    /** Bytes read as one number, written in the encoding's base. */
    | {
          readonly kind: "number";
          readonly encoding: EncodingId;
          readonly base: number;
          /** The number is the whole input; otherwise its first block. */
          readonly whole: boolean;
          readonly bytes: readonly string[];
          /** In decimal. */
          readonly number: string;
          readonly digits: readonly Digit[];
          /** Zero bytes at the start, each written as the first letter. */
          readonly zeros: number;
      }
    /** The characters of the sample, each with what each column's encoding writes for it alone. */
    | {
          readonly kind: "chars";
          readonly columns: readonly EncodingId[];
          readonly codepoint: boolean;
          readonly utf8: boolean;
          /** The characters some column changes, in order. */
          readonly rows: readonly CharRow[];
          /** The characters every column leaves as they are, shown. */
          readonly unchanged: readonly string[];
      }
    /** A domain name's label: its ASCII kept, the rest written after the last hyphen. */
    | {
          readonly kind: "punycode";
          readonly input: string;
          readonly basic: string;
          readonly others: readonly string[];
          readonly tail: string;
          readonly result: string;
          readonly idna: string;
      }
    /** Sizes before and after compressing, the sample once and repeated. */
    | { readonly kind: "sizes"; readonly encodings: readonly EncodingId[]; readonly rows: readonly SizeRow[] };

type Spec =
    | {
          readonly kind: "bits";
          readonly encoding: EncodingId;
          readonly width: number;
          readonly blockBytes: number;
          /** Every block becomes all its letters, the bytes missing from the last filled with zeros (uuencode). */
          readonly whole: boolean;
          /** The last block's letters are filled up with `=`. */
          readonly padded: boolean;
          /** The letters of the encoded text, and its parts; null when it is not of the shape known. */
          readonly read: (text: string, bytes: Uint8Array) => { letters: string; parts: Part[] | null } | null;
      }
    | {
          readonly kind: "number";
          readonly encoding: EncodingId;
          readonly base: number;
          readonly whole: boolean;
          readonly read: (text: string) => string | null;
          /** The digit `letter` writes, when the alphabet is known — to check the letters line up. */
          readonly digit: ((letter: string) => number) | null;
      }
    | {
          readonly kind: "chars";
          readonly columns: readonly EncodingId[];
          readonly options: Readonly<Partial<Record<EncodingId, OptionValues>>>;
          readonly codepoint: boolean;
          readonly utf8: boolean;
      }
    | { readonly kind: "punycode" }
    | { readonly kind: "sizes"; readonly repeat: number };

const plain = (text: string) => ({ letters: text, parts: null });

const SPECS: Readonly<Record<FamilyId, Spec>> = {
    base64: { kind: "bits", encoding: "base64", width: 6, blockBytes: 3, whole: false, padded: true, read: plain },
    base32: { kind: "bits", encoding: "base32", width: 5, blockBytes: 5, whole: false, padded: true, read: plain },
    radix: { kind: "number", encoding: "base58", base: 58, whole: true, read: (text) => text, digit: null },
    base85: {
        kind: "number",
        encoding: "ascii85",
        base: 85,
        whole: false,
        read: (text) => (text.startsWith("<~") ? text.slice(2, 7) : null),
        // Ascii85 writes the digit d as the character 33 + d.
        digit: (letter) => letter.charCodeAt(0) - 33,
    },
    bech32: {
        kind: "bits",
        encoding: "bech32",
        width: 5,
        blockBytes: 5,
        whole: false,
        padded: false,
        read: (text) => {
            const separator = text.lastIndexOf("1");
            if (separator < 1 || text.length - separator - 1 < 6) return null;
            const data = text.slice(separator + 1, -6);
            return {
                letters: data,
                parts: [
                    { role: "hrp", text: text.slice(0, separator) },
                    { role: "separator", text: "1" },
                    { role: "data", text: data },
                    { role: "checksum", text: text.slice(-6) },
                ],
            };
        },
    },
    uu: {
        kind: "bits",
        encoding: "uuencode",
        width: 6,
        blockBytes: 3,
        whole: true,
        padded: false,
        read: (text, bytes) => {
            // One line of data — up to 45 bytes — between `begin` and the empty line and `end`.
            const lines = text.split("\n");
            const [header, data, empty, end] = lines;
            if (lines.length !== 4 || !header?.startsWith("begin ") || data === undefined || end !== "end") return null;
            if (data.charCodeAt(0) - 32 !== bytes.length) return null;
            return {
                letters: data.slice(1),
                parts: [
                    { role: "header", text: `${header}\n` },
                    { role: "length", text: data.slice(0, 1) },
                    { role: "data", text: `${data.slice(1)}\n` },
                    { role: "end", text: `${empty}\n${end}` },
                ],
            };
        },
    },
    numbers: {
        kind: "chars",
        columns: ["hex", "binary", "octal", "decimal"],
        options: {},
        codepoint: false,
        utf8: false,
    },
    codepoints: {
        kind: "chars",
        columns: ["decimal-codepoints", "javascript"],
        options: {},
        codepoint: true,
        utf8: true,
    },
    url: { kind: "chars", columns: ["url", "url-reserved", "form"], options: {}, codepoint: false, utf8: true },
    markup: {
        kind: "chars",
        columns: ["html", "xml"],
        options: { html: { range: "nonascii" }, xml: { range: "nonascii" } },
        codepoint: true,
        utf8: false,
    },
    punycode: { kind: "punycode" },
    escapes: { kind: "chars", columns: ["json", "javascript", "c"], options: {}, codepoint: true, utf8: true },
    mail: { kind: "chars", columns: ["quoted-printable", "utf7"], options: {}, codepoint: false, utf8: true },
    compression: { kind: "sizes", repeat: 50 },
};

/** The most characters a table of characters has. */
export const SHOWN_CHARS = 24;

/** The longest input read as one number, in bytes. */
const LONGEST_NUMBER = 32;

/** What `family`'s drawing needs converted besides its examples of `sample`. */
export function diagramRequests(family: FamilyId, sample: string, members: readonly EncodingId[]): DiagramRequest[] {
    const spec = SPECS[family];
    if (spec.kind === "chars")
        return charsOf(sample).map((char) => ({ text: char, encodings: spec.columns, options: spec.options }));
    if (spec.kind === "sizes") return [{ text: sample.repeat(spec.repeat), encodings: members, options: {} }];
    return [];
}

/** `family`'s drawing of `sample`: "pending" while results it needs are not made, null when it cannot be drawn. */
export function diagramOf(
    family: FamilyId,
    sample: string,
    members: readonly EncodingId[],
    lookup: Lookup,
): DiagramView | "pending" | null {
    const spec = SPECS[family];
    if (sample === "") return null;
    switch (spec.kind) {
        case "bits":
        case "number": {
            const example = lookup(sample, spec.encoding, undefined);
            if (example === undefined || example.state === "pending") return "pending";
            if (example.state !== "text") return null;
            return spec.kind === "bits"
                ? bits(spec, utf8(sample), example.text)
                : number(spec, utf8(sample), example.text);
        }
        case "chars":
            return chars(spec, sample, lookup);
        case "punycode":
            return punycode(sample, lookup);
        case "sizes":
            return sizes(spec.repeat, sample, members, lookup);
    }
}

const binary = (byte: number) => byte.toString(2).padStart(8, "0");
const hex = (byte: number) => byte.toString(16).padStart(2, "0");

function bits(spec: Extract<Spec, { kind: "bits" }>, bytes: Uint8Array, text: string): DiagramView | null {
    const read = spec.read(text, bytes);
    if (read === null || bytes.length === 0) return null;
    const { width, blockBytes } = spec;
    const perBlock = (blockBytes * 8) / width;
    const total = Math.ceil(bytes.length / blockBytes);
    const lastBits = (bytes.length - (total - 1) * blockBytes) * 8;
    const lastGroups = spec.whole ? perBlock : Math.ceil(lastBits / width);
    const padding = spec.padded ? perBlock - lastGroups : 0;
    if (read.letters.length !== (total - 1) * perBlock + lastGroups + padding) return null;
    const blocks = (total === 1 ? [0] : [0, total - 1]).map((index): BitBlock => {
        const real = bytes.subarray(index * blockBytes, (index + 1) * blockBytes);
        const realBits = Array.from(real, binary).join("");
        const count = index === total - 1 ? lastGroups : perBlock;
        const stream = realBits.padEnd(count * width, "0");
        const first = index * perBlock;
        return {
            index,
            bytes: [
                ...Array.from(real, (byte) => ({ hex: hex(byte), bits: binary(byte), filled: false })),
                ...Array.from({ length: spec.whole ? blockBytes - real.length : 0 }, () => ({
                    hex: "00",
                    bits: "00000000",
                    filled: true,
                })),
            ],
            groups: Array.from({ length: count }, (_, group) => {
                const groupBits = stream.slice(group * width, (group + 1) * width);
                return {
                    bits: groupBits,
                    filled: Math.min(width, Math.max(0, (group + 1) * width - realBits.length)),
                    value: parseInt(groupBits, 2),
                    letter: read.letters[first + group]!,
                };
            }),
            padding: index === total - 1 ? read.letters.slice(first + count).split("") : [],
        };
    });
    return { kind: "bits", encoding: spec.encoding, width, blockBytes, blocks, total, parts: read.parts };
}

function number(spec: Extract<Spec, { kind: "number" }>, all: Uint8Array, text: string): DiagramView | null {
    const letters = spec.read(text);
    const bytes = spec.whole ? all : all.subarray(0, 4);
    if (letters === null || bytes.length === 0 || bytes.length > LONGEST_NUMBER) return null;
    if (!spec.whole && bytes.length < 4) return null;
    let zeros = 0;
    while (spec.whole && zeros < bytes.length && bytes[zeros] === 0) zeros += 1;
    const value = BigInt(`0x${Array.from(bytes, hex).join("")}`);
    const digits: number[] = [];
    const base = BigInt(spec.base);
    for (let rest = value; rest > 0n; rest /= base) digits.unshift(Number(rest % base));
    // A block is always written in all its digits (Ascii85's five), the zeros at the front too.
    if (!spec.whole) while (digits.length < 5) digits.unshift(0);
    const written = letters.slice(zeros);
    if (written.length !== digits.length || letters.slice(0, zeros) !== (letters[0] ?? "").repeat(zeros)) return null;
    if (spec.digit !== null && digits.some((digit, at) => spec.digit!(written[at]!) !== digit)) return null;
    return {
        kind: "number",
        encoding: spec.encoding,
        base: spec.base,
        whole: spec.whole,
        bytes: Array.from(bytes, hex),
        number: value.toString(),
        digits: digits.map((digit, at) => ({ value: digit, letter: written[at]! })),
        zeros,
    };
}

/** The characters of `sample`, each once, in order — as many as a table shows. */
const charsOf = (sample: string): string[] => [...new Set(sample)].slice(0, SHOWN_CHARS);

/** A character as it can be seen: a space or a control as its picture. */
function shown(char: string): string {
    const code = char.codePointAt(0)!;
    if (code < 0x20) return String.fromCodePoint(0x2400 + code);
    if (code === 0x20) return "␠";
    if (code === 0x7f) return "␡";
    return char;
}

function chars(spec: Extract<Spec, { kind: "chars" }>, sample: string, lookup: Lookup): DiagramView | "pending" {
    const rows: CharRow[] = [];
    const unchanged: string[] = [];
    for (const char of charsOf(sample)) {
        const results: (string | null)[] = [];
        for (const column of spec.columns) {
            const example = lookup(char, column, spec.options[column]);
            if (example === undefined || example.state === "pending") return "pending";
            results.push(example.state === "text" ? example.text : null);
        }
        if (results.every((result) => result === char)) {
            unchanged.push(shown(char));
            continue;
        }
        rows.push({
            char,
            shown: shown(char),
            codepoint: `U+${char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}`,
            utf8: Array.from(utf8(char), hex).join(" ").toUpperCase(),
            results,
        });
    }
    return { kind: "chars", columns: spec.columns, codepoint: spec.codepoint, utf8: spec.utf8, rows, unchanged };
}

function punycode(sample: string, lookup: Lookup): DiagramView | "pending" | null {
    const encoded = lookup(sample, "punycode", undefined);
    const idna = lookup(sample, "idna", undefined);
    if (encoded === undefined || idna === undefined || encoded.state === "pending" || idna.state === "pending")
        return "pending";
    if (encoded.state !== "text" || idna.state !== "text") return null;
    const all = [...sample];
    const basic = all.filter((char) => char.codePointAt(0)! < 0x80).join("");
    const others = all.filter((char) => char.codePointAt(0)! >= 0x80);
    const result = encoded.text;
    // RFC 3492 §6.3: the basic code points are copied first, then a hyphen when there were any.
    if (basic !== "" && !result.startsWith(`${basic}-`)) return null;
    const tail = basic === "" ? result : result.slice(basic.length + 1);
    return { kind: "punycode", input: sample, basic, others, tail, result, idna: idna.text };
}

function sizes(
    repeat: number,
    sample: string,
    members: readonly EncodingId[],
    lookup: Lookup,
): DiagramView | "pending" {
    const rows: SizeRow[] = [];
    for (const [times, text] of [
        [1, sample],
        [repeat, sample.repeat(repeat)],
    ] as const) {
        const outputs: (number | null)[] = [];
        for (const member of members) {
            const example = lookup(text, member, undefined);
            if (example === undefined || example.state === "pending") return "pending";
            outputs.push(example.state === "bytes" ? example.size : null);
        }
        rows.push({ repeat: times, input: utf8(text).length, outputs });
    }
    return { kind: "sizes", encodings: members, rows };
}
