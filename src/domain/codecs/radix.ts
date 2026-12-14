// The encodings that take all the bytes as one big number and write it in another base: Base58 (Bitcoin's, Flickr's,
// Ripple's), Base58Check with its checksum, Base36, Base62 and any alphabet given. Each zero byte in front is written as
// the alphabet's first letter, so that it is not lost — the rule of Bitcoin's Base58 and of the base-x library, which
// Base36 and Base62 follow here (neither has a standard).

import { value, type BytesCodec } from "../codec";
import { concat, sameBytes } from "../bytes";
import { badChar, fail, ok, type Result } from "../result";
import { isSpace } from "./bits";
import { sha256 } from "./sha256";

export const BASE58_ALPHABETS: Readonly<Record<string, string>> = {
    bitcoin: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
    flickr: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",
    ripple: "rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz",
};
export const BASE36_LOWER = "0123456789abcdefghijklmnopqrstuvwxyz";
export const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

/**
 * The most bytes these encodings take. Writing a number in another base takes time that grows with the square of its
 * length; they are made for keys and short values, not for files.
 */
export const RADIX_LIMIT = 8192;

/** `bytes` as a number written in `alphabet`. */
export function encodeRadix(bytes: Uint8Array, alphabet: string): string {
    const base = alphabet.length;
    let zeros = 0;
    while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
    // The number's digits in the new base, least significant first.
    const digits: number[] = [];
    for (let index = zeros; index < bytes.length; index++) {
        let carry = bytes[index]!;
        for (let at = 0; at < digits.length; at++) {
            carry += digits[at]! * 256;
            digits[at] = carry % base;
            carry = Math.floor(carry / base);
        }
        while (carry > 0) {
            digits.push(carry % base);
            carry = Math.floor(carry / base);
        }
    }
    let out = alphabet[0]!.repeat(zeros);
    for (let at = digits.length - 1; at >= 0; at--) out += alphabet[digits[at]!]!;
    return out;
}

/** The bytes the number `text` writes in `alphabet`; whitespace around it is left out. */
export function decodeRadix(text: string, alphabet: string, anyCase = false): Result<Uint8Array> {
    const base = alphabet.length;
    if (text.length > RADIX_LIMIT * 2) return fail("too-long", { size: RADIX_LIMIT * 2 });
    const values = new Map<string, number>();
    [...alphabet].forEach((letter, index) => {
        values.set(letter, index);
        if (anyCase) values.set(letter.toUpperCase(), index);
    });
    const start = [...text].findIndex((char) => !isSpace(char));
    const trimmed = text.trim();
    let zeros = 0;
    const first = alphabet[0]!;
    while (zeros < trimmed.length && (trimmed[zeros] === first || (anyCase && trimmed[zeros] === first.toUpperCase())))
        zeros++;
    const bytes: number[] = [];
    for (let index = zeros; index < trimmed.length; index++) {
        const found = values.get(trimmed[index]!);
        if (found === undefined) return badChar(text, Math.max(start, 0) + index);
        let carry = found;
        for (let at = 0; at < bytes.length; at++) {
            carry += bytes[at]! * base;
            bytes[at] = carry & 0xff;
            carry >>= 8;
        }
        while (carry > 0) {
            bytes.push(carry & 0xff);
            carry >>= 8;
        }
    }
    const out = new Uint8Array(zeros + bytes.length);
    for (let at = 0; at < bytes.length; at++) out[zeros + at] = bytes[bytes.length - 1 - at]!;
    return ok(out);
}

export const base58: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options) =>
        written(bytes, BASE58_ALPHABETS[value(options, "alphabet")] ?? BASE58_ALPHABETS["bitcoin"]!),
    decode: (text, options) => {
        const read = decodeRadix(text, BASE58_ALPHABETS[value(options, "alphabet")] ?? BASE58_ALPHABETS["bitcoin"]!);
        return read.ok ? ok({ bytes: read.value }) : read;
    },
};

/** `bytes` written in `alphabet`, or a failure past the limit. */
function written(bytes: Uint8Array, alphabet: string): Result<string> {
    return bytes.length > RADIX_LIMIT ? fail("too-long", { size: RADIX_LIMIT }) : ok(encodeRadix(bytes, alphabet));
}

/** The first four bytes of SHA-256 taken twice — Base58Check's checksum. */
const checksum = (bytes: Uint8Array) => sha256(sha256(bytes)).subarray(0, 4);

export const base58check: BytesCodec = {
    kind: "bytes",
    encode: (bytes) => written(concat([bytes, checksum(bytes)]), BASE58_ALPHABETS["bitcoin"]!),
    decode: (text) => {
        const read = decodeRadix(text, BASE58_ALPHABETS["bitcoin"]!);
        if (!read.ok) return read;
        if (read.value.length < 4) return fail("length", { size: 4 });
        const payload = read.value.subarray(0, read.value.length - 4);
        if (!sameBytes(checksum(payload), read.value.subarray(read.value.length - 4))) return fail("checksum");
        return ok({ bytes: payload });
    },
};

export const base36: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options) => {
        const out = written(bytes, BASE36_LOWER);
        return out.ok && value(options, "case") === "upper" ? ok(out.value.toUpperCase()) : out;
    },
    decode: (text) => {
        const read = decodeRadix(text, BASE36_LOWER, true);
        return read.ok ? ok({ bytes: read.value }) : read;
    },
};

export const base62: BytesCodec = {
    kind: "bytes",
    encode: (bytes) => written(bytes, BASE62),
    decode: (text) => {
        const read = decodeRadix(text, BASE62);
        return read.ok ? ok({ bytes: read.value }) : read;
    },
};

/** The alphabet given, if it is one: at least two letters, none twice, no whitespace. */
export function alphabetOf(text: string): string | null {
    const letters = [...text];
    if (letters.length < 2 || letters.length > 256) return null;
    if (new Set(letters).size !== letters.length || letters.some(isSpace)) return null;
    // Letters outside the Basic Multilingual Plane would be two code units: keep it simple and refuse them.
    if (letters.some((letter) => letter.length !== 1)) return null;
    return text;
}

export const baseCustom: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options) => {
        const alphabet = alphabetOf(value(options, "alphabet"));
        return alphabet === null ? fail("option") : written(bytes, alphabet);
    },
    decode: (text, options) => {
        const alphabet = alphabetOf(value(options, "alphabet"));
        if (alphabet === null) return fail("option");
        const read = decodeRadix(text, alphabet);
        return read.ok ? ok({ bytes: read.value }) : read;
    },
};
