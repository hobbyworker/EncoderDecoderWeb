// The encodings that write fixed groups of bytes as a number in a base that is not a power of two: Base45 (RFC 9285, two
// bytes in three letters), the Base85s — Ascii85 (Adobe), Z85 (ZeroMQ RFC 32) and RFC 1924's alphabet as Python and git
// use it — four bytes in five letters, and basE91.

import { flag, type BytesCodec } from "../codec";
import { badChar, fail, moved, ok, type Result } from "../result";
import { isSpace } from "./bits";

export const BASE45_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";

export const base45: BytesCodec = {
    kind: "bytes",
    // Each two bytes are n = a·256 + b, written as c + d·45 + e·45² in the order c d e; a last single byte as c d.
    encode: (bytes) => {
        let out = "";
        for (let at = 0; at + 1 < bytes.length; at += 2) {
            const n = bytes[at]! * 256 + bytes[at + 1]!;
            out +=
                BASE45_ALPHABET[n % 45]! +
                BASE45_ALPHABET[Math.floor(n / 45) % 45]! +
                BASE45_ALPHABET[Math.floor(n / 2025)]!;
        }
        if (bytes.length % 2 === 1) {
            const n = bytes[bytes.length - 1]!;
            out += BASE45_ALPHABET[n % 45]! + BASE45_ALPHABET[Math.floor(n / 45)]!;
        }
        return ok(out);
    },
    // Space is one of its letters, so nothing is left out.
    decode: (text) => {
        if (text.length % 3 === 1) return fail("length", { size: 3 });
        const out: number[] = [];
        for (let at = 0; at < text.length; at += 3) {
            const digits: number[] = [];
            for (let index = at; index < Math.min(at + 3, text.length); index++) {
                const found = BASE45_ALPHABET.indexOf(text[index]!);
                if (found < 0) return badChar(text, index);
                digits.push(found);
            }
            const n = digits.reduce((sum, digit, index) => sum + digit * 45 ** index, 0);
            if (digits.length === 3) {
                if (n > 0xffff) return fail("overflow", { at, size: 0xffff });
                out.push(n >> 8, n & 0xff);
            } else {
                if (n > 0xff) return fail("overflow", { at, size: 0xff });
                out.push(n);
            }
        }
        return ok({ bytes: Uint8Array.from(out) });
    },
};

/** Four bytes as five base-85 digits, most significant first, in `alphabet`. */
function encode85(bytes: Uint8Array, alphabet: (digit: number) => string, zero: string | null): string {
    let out = "";
    for (let at = 0; at < bytes.length; at += 4) {
        const group = bytes.subarray(at, at + 4);
        let n = 0;
        for (let index = 0; index < 4; index++) n = n * 256 + (group[index] ?? 0);
        if (zero !== null && n === 0 && group.length === 4) {
            out += zero;
            continue;
        }
        const digits: string[] = [];
        for (let index = 0; index < 5; index++) {
            digits.unshift(alphabet(n % 85));
            n = Math.floor(n / 85);
        }
        // A last group of k bytes keeps k + 1 digits.
        out += digits.slice(0, group.length + 1).join("");
    }
    return out;
}

/**
 * The bytes base-85 digits write, five for four bytes; a last group of k digits (2–4) is filled with the highest digit
 * and gives k − 1 bytes. `zero` is the letter that stands for four zero bytes, if the encoding has one.
 */
function decode85(
    text: string,
    valueOf: (char: string) => number,
    zero: string | null,
    skipSpace: boolean,
): Result<Uint8Array> {
    const out: number[] = [];
    let digits: number[] = [];
    let groupAt = 0;
    const flush = (): Result<null> => {
        const count = digits.length;
        if (count === 1) return fail("length", { size: 5 });
        while (digits.length < 5) digits.push(84);
        const n = digits.reduce((sum, digit) => sum * 85 + digit, 0);
        if (n > 0xffffffff) return fail("overflow", { at: groupAt, size: 0xffffffff });
        const bytes = [n >>> 24, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
        out.push(...bytes.slice(0, count - 1));
        digits = [];
        return ok(null);
    };
    for (let index = 0; index < text.length; index++) {
        const char = text[index]!;
        if (skipSpace && isSpace(char)) continue;
        if (zero !== null && char === zero) {
            if (digits.length > 0) return badChar(text, index);
            out.push(0, 0, 0, 0);
            continue;
        }
        const found = valueOf(char);
        if (found < 0) return badChar(text, index);
        if (digits.length === 0) groupAt = index;
        digits.push(found);
        if (digits.length === 5) {
            const done = flush();
            if (!done.ok) return done;
        }
    }
    if (digits.length > 0) {
        const done = flush();
        if (!done.ok) return done;
    }
    return ok(Uint8Array.from(out));
}

const asciiDigit = (digit: number) => String.fromCharCode(33 + digit);
const asciiValue = (char: string) => {
    const code = char.charCodeAt(0);
    return code >= 33 && code <= 117 ? code - 33 : -1;
};

export const ascii85: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options) => {
        const body = encode85(bytes, asciiDigit, "z");
        return ok(flag(options, "delimiters") ? `<~${body}~>` : body);
    },
    // `<~` and `~>` around it are taken off when they are there; whitespace is left out.
    decode: (text) => {
        let body = text.trim();
        let offset = text.indexOf(body);
        if (body.startsWith("<~")) {
            body = body.slice(2);
            offset += 2;
        }
        if (body.endsWith("~>")) body = body.slice(0, -2);
        const read = decode85(body, asciiValue, "z", true);
        if (!read.ok) return moved(read.failure, offset);
        return ok({ bytes: read.value });
    },
};

export const Z85_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.-:+=^!/*?&<>()[]{}@%$#";

export const z85: BytesCodec = {
    kind: "bytes",
    // Z85 takes whole groups only: four bytes to encode, five letters to decode.
    encode: (bytes) =>
        bytes.length % 4 !== 0
            ? fail("multiple", { size: 4 })
            : ok(encode85(bytes, (digit) => Z85_ALPHABET[digit]!, null)),
    decode: (text) => {
        const body = text.trim();
        const offset = text.indexOf(body);
        if (body.length % 5 !== 0) return fail("length", { size: 5 });
        const read = decode85(body, (char) => Z85_ALPHABET.indexOf(char), null, false);
        if (!read.ok) return moved(read.failure, offset);
        return ok({ bytes: read.value });
    },
};

export const RFC1924_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~";

export const base85: BytesCodec = {
    kind: "bytes",
    encode: (bytes) => ok(encode85(bytes, (digit) => RFC1924_ALPHABET[digit]!, null)),
    decode: (text) => {
        const read = decode85(text, (char) => RFC1924_ALPHABET.indexOf(char), null, true);
        return read.ok ? ok({ bytes: read.value }) : read;
    },
};

export const BASE91_ALPHABET =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~"';

export const base91: BytesCodec = {
    kind: "bytes",
    // basE91's reference encoder: 13 bits at a time when they are worth more than 88, else 14, as two letters.
    encode: (bytes) => {
        let out = "";
        let queue = 0;
        let held = 0;
        for (const byte of bytes) {
            queue |= byte << held;
            held += 8;
            if (held > 13) {
                let v = queue & 8191;
                if (v > 88) {
                    queue >>>= 13;
                    held -= 13;
                } else {
                    v = queue & 16383;
                    queue >>>= 14;
                    held -= 14;
                }
                out += BASE91_ALPHABET[v % 91]! + BASE91_ALPHABET[Math.floor(v / 91)]!;
            }
        }
        if (held > 0) {
            out += BASE91_ALPHABET[queue % 91]!;
            if (held > 7 || queue > 90) out += BASE91_ALPHABET[Math.floor(queue / 91)]!;
        }
        return ok(out);
    },
    // The reference decoder leaves out what is not a letter; whitespace is left out here, anything else is a failure.
    decode: (text) => {
        const out: number[] = [];
        let v = -1;
        let queue = 0;
        let held = 0;
        for (let index = 0; index < text.length; index++) {
            const char = text[index]!;
            if (isSpace(char)) continue;
            const digit = BASE91_ALPHABET.indexOf(char);
            if (digit < 0) return badChar(text, index);
            if (v < 0) {
                v = digit;
                continue;
            }
            v += digit * 91;
            queue |= v << held;
            held += (v & 8191) > 88 ? 13 : 14;
            do {
                out.push(queue & 0xff);
                queue >>>= 8;
                held -= 8;
            } while (held > 7);
            v = -1;
        }
        if (v >= 0) out.push((queue | (v << held)) & 0xff);
        return ok({ bytes: Uint8Array.from(out) });
    },
};
