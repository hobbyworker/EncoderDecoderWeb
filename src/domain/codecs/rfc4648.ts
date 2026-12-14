// RFC 4648's encodings — Base64, Base64URL, Base32, Base32hex — and the two Base32s written for people: Crockford's and
// z-base-32. Base64 can be cut into lines for MIME (76 letters, RFC 2045) or PEM (64, RFC 7468); reading leaves out
// line breaks, and PEM's BEGIN and END lines.

import { flag, value, type BytesCodec, type Context, type OptionValues } from "../codec";
import { ok, type Result } from "../result";
import { decodeBits, encodeBits, type BitAlphabet, type BitsReading } from "./bits";

export const BASE64: BitAlphabet = {
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    bits: 6,
};
export const BASE64URL: BitAlphabet = {
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
    bits: 6,
};
// Base32's letters are read whatever their case: RFC 4648 leaves it to the reader, and people type them small.
export const BASE32: BitAlphabet = { letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", bits: 5, anyCase: true };
export const BASE32HEX: BitAlphabet = { letters: "0123456789ABCDEFGHIJKLMNOPQRSTUV", bits: 5, anyCase: true };
/** Crockford's: no I, L, O or U; read, O is 0 and I and L are 1, and hyphens are left out. */
export const CROCKFORD: BitAlphabet = {
    letters: "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
    bits: 5,
    anyCase: true,
    aliases: { O: "0", o: "0", I: "1", i: "1", L: "1", l: "1" },
    skip: "-",
};
/** z-base-32: lower case, the letters easiest to tell apart first. */
export const ZBASE32: BitAlphabet = { letters: "ybndrfg8ejkmcpqxot1uwisza345h769", bits: 5 };

/** `text` cut into lines of `width` letters. */
export function wrapped(text: string, width: number, context: Context): string {
    if (width <= 0 || text.length <= width) return text;
    const lines: string[] = [];
    for (let at = 0; at < text.length; at += width) lines.push(text.slice(at, at + width));
    return lines.join(context.settings.lineEnding === "crlf" ? "\r\n" : "\n");
}

const ARMOR = /^[ \t]*-----[^\n]*-----[ \t]*\r?$/gm;

/**
 * `text` without PEM's `-----BEGIN …-----` and `-----END …-----` lines, if it has them, and without the text RFC 7468
 * lets stand before the first and after the last (a certificate's subject, say). What is left out becomes spaces, so
 * that a fault is still found where it is in the text given.
 */
export function withoutArmor(text: string): string {
    if (!text.includes("-----")) return text;
    const blank = (part: string) => part.replace(/[^\r\n]/g, " ");
    const begin = /^[ \t]*-----BEGIN [^\n]*-----[ \t]*\r?$/m.exec(text);
    const end = [...text.matchAll(/^[ \t]*-----END [^\n]*-----[ \t]*\r?$/gm)].at(-1);
    const from = begin ? begin.index : 0;
    const to = end && end.index >= from ? end.index + end[0].length : text.length;
    return (blank(text.slice(0, from)) + text.slice(from, to) + blank(text.slice(to))).replace(ARMOR, blank);
}

const WIDTHS: Readonly<Record<string, number>> = { none: 0, mime: 76, pem: 64 };

const fromReading = (reading: Result<BitsReading>) => (reading.ok ? ok({ bytes: reading.value.bytes }) : reading);

export const base64: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options, context) =>
        ok(
            wrapped(
                encodeBits(bytes, BASE64, flag(options, "padding") ? "=" : null),
                WIDTHS[value(options, "wrap")] ?? 0,
                context,
            ),
        ),
    decode: (text) => fromReading(decodeBits(withoutArmor(text), BASE64, "=")),
};

export const base64url: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options) => ok(encodeBits(bytes, BASE64URL, flag(options, "padding") ? "=" : null)),
    decode: (text) => fromReading(decodeBits(text, BASE64URL, "=")),
};

/** Base32 (or Base32hex) with padding when the option says so. */
function base32Of(alphabet: BitAlphabet): BytesCodec {
    return {
        kind: "bytes",
        encode: (bytes: Uint8Array, options: OptionValues) =>
            ok(encodeBits(bytes, alphabet, flag(options, "padding") ? "=" : null)),
        decode: (text: string) => fromReading(decodeBits(text, alphabet, "=")),
    };
}

export const base32 = base32Of(BASE32);
export const base32hex = base32Of(BASE32HEX);

export const crockford: BytesCodec = {
    kind: "bytes",
    encode: (bytes) => ok(encodeBits(bytes, CROCKFORD, null)),
    decode: (text) => fromReading(decodeBits(text, CROCKFORD, null)),
};

export const zbase32: BytesCodec = {
    kind: "bytes",
    encode: (bytes) => ok(encodeBits(bytes, ZBASE32, null)),
    decode: (text) => fromReading(decodeBits(text, ZBASE32, null)),
};

/** Whether `text` reads in `alphabet` in the form an encoder writes — for telling encodings apart. */
export function canonicalIn(text: string, alphabet: BitAlphabet, pad: string | null): boolean {
    const reading = decodeBits(text, alphabet, pad);
    return reading.ok && reading.value.canonical;
}
