// Bytes and the Unicode charsets, written here so that every browser gives the same bytes: UTF-8, UTF-16, UTF-32 and
// Latin-1 both ways. Reading is strict — a byte that is not a character in that charset is a failure, never a
// replacement character, so that bytes that are not a text are never shown as a text and lost.

import { fail, ok, type Result } from "./result";

/** The code points of `text`, a half of a surrogate pair alone taken as U+FFFD — as a browser's TextEncoder does. */
export function* codePoints(text: string): Generator<number> {
    for (let index = 0; index < text.length; index++) {
        let code = text.charCodeAt(index);
        if (code >= 0xd800 && code <= 0xdfff) {
            const next = text.charCodeAt(index + 1);
            if (code <= 0xdbff && next >= 0xdc00 && next <= 0xdfff) {
                code = 0x10000 + ((code - 0xd800) << 10) + (next - 0xdc00);
                index++;
            } else code = 0xfffd;
        }
        yield code;
    }
}

/** `text` in UTF-8, as a browser's TextEncoder writes it. */
export function utf8(text: string): Uint8Array {
    const out = new Uint8Array(text.length * 3);
    let at = 0;
    for (const code of codePoints(text)) {
        if (code < 0x80) out[at++] = code;
        else if (code < 0x800) {
            out[at++] = 0xc0 | (code >> 6);
            out[at++] = 0x80 | (code & 0x3f);
        } else if (code < 0x10000) {
            out[at++] = 0xe0 | (code >> 12);
            out[at++] = 0x80 | ((code >> 6) & 0x3f);
            out[at++] = 0x80 | (code & 0x3f);
        } else {
            out[at++] = 0xf0 | (code >> 18);
            out[at++] = 0x80 | ((code >> 12) & 0x3f);
            out[at++] = 0x80 | ((code >> 6) & 0x3f);
            out[at++] = 0x80 | (code & 0x3f);
        }
    }
    return out.slice(0, at);
}

/**
 * The text `bytes` are in UTF-8, or a failure at the first byte that does not belong — an overlong form, a surrogate, a
 * value past U+10FFFF or a sequence cut short are not UTF-8 (the WHATWG decoder's rules, in fatal mode).
 */
export function fromUtf8(bytes: Uint8Array): Result<string> {
    const parts: string[] = [];
    let chunk: number[] = [];
    let index = 0;
    while (index < bytes.length) {
        const first = bytes[index]!;
        let code: number;
        let length: number;
        if (first < 0x80) {
            code = first;
            length = 1;
        } else {
            let lower = 0x80;
            let upper = 0xbf;
            if (first >= 0xc2 && first <= 0xdf) {
                length = 2;
                code = first & 0x1f;
            } else if (first >= 0xe0 && first <= 0xef) {
                if (first === 0xe0) lower = 0xa0;
                if (first === 0xed) upper = 0x9f;
                length = 3;
                code = first & 0x0f;
            } else if (first >= 0xf0 && first <= 0xf4) {
                if (first === 0xf0) lower = 0x90;
                if (first === 0xf4) upper = 0x8f;
                length = 4;
                code = first & 0x07;
            } else return fail("not-text", { at: index, charset: "UTF-8" });
            for (let next = 1; next < length; next++) {
                const byte = bytes[index + next];
                if (byte === undefined || byte < lower || byte > upper)
                    return fail("not-text", { at: index, charset: "UTF-8" });
                lower = 0x80;
                upper = 0xbf;
                code = (code << 6) | (byte & 0x3f);
            }
        }
        chunk.push(code);
        if (chunk.length >= 8192) {
            parts.push(String.fromCodePoint(...chunk));
            chunk = [];
        }
        index += length;
    }
    parts.push(String.fromCodePoint(...chunk));
    return ok(parts.join(""));
}

/** `text` in UTF-16, little or big endian; a half of a surrogate pair alone becomes U+FFFD. */
export function utf16(text: string, littleEndian: boolean): Uint8Array {
    const units: number[] = [];
    for (const code of codePoints(text)) {
        if (code < 0x10000) units.push(code);
        else units.push(0xd800 + ((code - 0x10000) >> 10), 0xdc00 + ((code - 0x10000) & 0x3ff));
    }
    const out = new Uint8Array(units.length * 2);
    units.forEach((unit, index) => {
        out[index * 2 + (littleEndian ? 0 : 1)] = unit & 0xff;
        out[index * 2 + (littleEndian ? 1 : 0)] = unit >> 8;
    });
    return out;
}

/** The text `bytes` are in UTF-16, or a failure: an odd length, or a half of a surrogate pair alone. */
export function fromUtf16(bytes: Uint8Array, littleEndian: boolean): Result<string> {
    const charset = littleEndian ? "UTF-16LE" : "UTF-16BE";
    if (bytes.length % 2 !== 0) return fail("not-text", { at: bytes.length - 1, charset });
    const units = new Uint16Array(bytes.length / 2);
    for (let index = 0; index < units.length; index++) {
        const low = bytes[index * 2 + (littleEndian ? 0 : 1)]!;
        const high = bytes[index * 2 + (littleEndian ? 1 : 0)]!;
        units[index] = (high << 8) | low;
    }
    for (let index = 0; index < units.length; index++) {
        const unit = units[index]!;
        if (unit >= 0xd800 && unit <= 0xdbff) {
            const next = units[index + 1];
            if (next === undefined || next < 0xdc00 || next > 0xdfff)
                return fail("not-text", { at: index * 2, charset });
            index++;
        } else if (unit >= 0xdc00 && unit <= 0xdfff) return fail("not-text", { at: index * 2, charset });
    }
    const parts: string[] = [];
    for (let index = 0; index < units.length; index += 8192)
        parts.push(String.fromCharCode(...units.subarray(index, index + 8192)));
    return ok(parts.join(""));
}

/** `text` in UTF-32, little or big endian. */
export function utf32(text: string, littleEndian: boolean): Uint8Array {
    const codes = [...codePoints(text)];
    const out = new Uint8Array(codes.length * 4);
    const view = new DataView(out.buffer);
    codes.forEach((code, index) => view.setUint32(index * 4, code, littleEndian));
    return out;
}

/** The text `bytes` are in UTF-32, or a failure: a length not of whole characters, a surrogate, a value past U+10FFFF. */
export function fromUtf32(bytes: Uint8Array, littleEndian: boolean): Result<string> {
    const charset = littleEndian ? "UTF-32LE" : "UTF-32BE";
    if (bytes.length % 4 !== 0) return fail("not-text", { at: bytes.length - (bytes.length % 4), charset });
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const codes: number[] = [];
    for (let at = 0; at < bytes.length; at += 4) {
        const code = view.getUint32(at, littleEndian);
        if (code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return fail("not-text", { at, charset });
        codes.push(code);
    }
    const parts: string[] = [];
    for (let index = 0; index < codes.length; index += 8192)
        parts.push(String.fromCodePoint(...codes.slice(index, index + 8192)));
    return ok(parts.join(""));
}

/** `text` in ISO-8859-1 (Latin-1): each character U+0000–U+00FF a byte, or a failure at the first that is not. */
export function latin1(text: string): Result<Uint8Array> {
    const out = new Uint8Array(text.length);
    for (let index = 0; index < text.length; index++) {
        const code = text.charCodeAt(index);
        if (code > 0xff) {
            const whole = text.codePointAt(index) ?? code;
            return fail("unmappable", { at: index, char: String.fromCodePoint(whole), charset: "ISO-8859-1" });
        }
        out[index] = code;
    }
    return ok(out);
}

/** The text `bytes` are in ISO-8859-1 — every byte is one. */
export function fromLatin1(bytes: Uint8Array): string {
    const parts: string[] = [];
    for (let index = 0; index < bytes.length; index += 8192)
        parts.push(String.fromCharCode(...bytes.subarray(index, index + 8192)));
    return parts.join("");
}

/** `text` in ASCII: a failure at the first character past U+007F. */
export function ascii(text: string): Result<Uint8Array> {
    for (let index = 0; index < text.length; index++) {
        if (text.charCodeAt(index) > 0x7f) {
            const whole = text.codePointAt(index) ?? 0;
            return fail("unmappable", { at: index, char: String.fromCodePoint(whole), charset: "US-ASCII" });
        }
    }
    return ok(Uint8Array.from(text, (char) => char.charCodeAt(0)));
}

/** The bytes one after another. */
export function concat(parts: readonly Uint8Array[]): Uint8Array {
    const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
    let at = 0;
    for (const part of parts) {
        out.set(part, at);
        at += part.length;
    }
    return out;
}

/** Whether two byte arrays hold the same bytes. */
export function sameBytes(a: Uint8Array, b: Uint8Array): boolean {
    if (a.length !== b.length) return false;
    for (let index = 0; index < a.length; index++) if (a[index] !== b[index]) return false;
    return true;
}

const HEX_DIGITS = "0123456789abcdef";

/** `bytes` as lowercase hexadecimal, two digits a byte. */
export function hexOf(bytes: Uint8Array): string {
    let out = "";
    for (const byte of bytes) out += HEX_DIGITS[byte >> 4]! + HEX_DIGITS[byte & 15]!;
    return out;
}

/** The value of a hexadecimal digit, or -1. */
export function hexValue(code: number): number {
    if (code >= 0x30 && code <= 0x39) return code - 0x30;
    if (code >= 0x41 && code <= 0x46) return code - 0x37;
    if (code >= 0x61 && code <= 0x66) return code - 0x57;
    return -1;
}
