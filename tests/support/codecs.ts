// The codecs as the vector tests call them: by an encoding's id, its options read as the page reads them, and the
// result cut down to what a test compares — the text or bytes, or the failure.

import { readOptions, type EncodingId, type Failure } from "$domain";
import type { BytesCodec, Context, TextCodec } from "../../src/domain/codec";
import { CODECS } from "../../src/domain/codecs/index";
import { context } from "./ports";

type Options = Readonly<Record<string, string | boolean>>;

export function bytesCodec(id: EncodingId): BytesCodec {
    const codec = CODECS[id];
    if (codec.kind !== "bytes") throw new Error(`${id} is not an encoding of bytes`);
    return codec;
}

export function textCodec(id: EncodingId): TextCodec {
    const codec = CODECS[id];
    if (codec.kind !== "text") throw new Error(`${id} is not an encoding of a text`);
    return codec;
}

/** What encoding `input` in `id` writes, or its failure. */
export function encode(id: EncodingId, input: Uint8Array | string, options: Options = {}, at: Context = context()) {
    const given = readOptions(id, options);
    const written =
        typeof input === "string" ? textCodec(id).encode(input, given, at) : bytesCodec(id).encode(input, given, at);
    return written.ok ? written.value : written.failure;
}

/** The bytes decoding `text` in `id` gives, or its failure. */
export function decodeBytes(id: EncodingId, text: string, options: Options = {}, at: Context = context()) {
    const read = bytesCodec(id).decode(text, readOptions(id, options), at);
    return read.ok ? read.value.bytes : read.failure;
}

/** All that decoding `text` in `id` gives — the bytes and what the encoding says of them — or its failure. */
export function decodeAll(id: EncodingId, text: string, options: Options = {}, at: Context = context()) {
    const read = bytesCodec(id).decode(text, readOptions(id, options), at);
    return read.ok ? read.value : read.failure;
}

/** The text decoding `text` in `id` gives, or its failure. */
export function decodeText(id: EncodingId, text: string, options: Options = {}, at: Context = context()) {
    const read = textCodec(id).decode(text, readOptions(id, options), at);
    return read.ok ? read.value : read.failure;
}

/** A failure with this reason, wherever it is. */
export const failure = (reason: Failure["reason"], more: Partial<Failure> = {}) => ({ reason, ...more });

/** The bytes of a text of ASCII (or Latin-1) characters, one byte each. */
export const ascii = (text: string) => Uint8Array.from(text, (char) => char.charCodeAt(0));

/** The bytes written as hexadecimal digits, two a byte; spaces between them are left out. */
export function fromHex(digits: string): Uint8Array {
    const clean = digits.replace(/\s+/g, "");
    return Uint8Array.from(clean.match(/../g) ?? [], (pair) => parseInt(pair, 16));
}

/** The text of code points given as numbers. */
export const fromCodes = (...codes: number[]) => String.fromCodePoint(...codes);
