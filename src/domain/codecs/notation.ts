// Bytes written as numbers: hexadecimal in its many dresses (`48656c`, `48 65 6c`, `48:65:6c`, `0x48, 0x65`, `\x48`),
// a hex dump as xxd writes it, binary, octal and decimal — and the code points of a text, as `U+D55C` or `54620`.
// Reading is forgiving about what separates the numbers, strict about the numbers.

import { flag, value, type BytesCodec, type TextCodec } from "../codec";
import { codePoints, hexValue } from "../bytes";
import { badChar, fail, ok, type Result } from "../result";
import { isSpace } from "./bits";

const LOWER = "0123456789abcdef";
const UPPER = "0123456789ABCDEF";

/** Separators between hexadecimal bytes, by option value: the text before each byte and between two. */
const HEX_FORMS: Readonly<Record<string, { readonly before: string; readonly between: string }>> = {
    none: { before: "", between: "" },
    space: { before: "", between: " " },
    colon: { before: "", between: ":" },
    "0x": { before: "0x", between: ", " },
    "\\x": { before: "\\x", between: "" },
};

export const hex: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options) => {
        const digits = value(options, "case") === "upper" ? UPPER : LOWER;
        const form = HEX_FORMS[value(options, "separator")] ?? HEX_FORMS["none"]!;
        const out: string[] = [];
        for (const byte of bytes) out.push(form.before + digits[byte >> 4]! + digits[byte & 15]!);
        return ok(out.join(form.between));
    },
    decode: (text) => readHex(text),
};

/**
 * The bytes hexadecimal digits in `text` write. Between bytes it leaves out whitespace, `:`, `,`, `-`, and a `0x`, `\x`
 * or `%` before a byte; within a byte the two digits stand together. Digits that run on are read two by two.
 */
export function readHex(text: string): Result<{ bytes: Uint8Array }> {
    const out: number[] = [];
    let index = 0;
    while (index < text.length) {
        const char = text[index]!;
        if (isSpace(char) || char === ":" || char === "," || char === "-" || char === ";") {
            index++;
            continue;
        }
        if ((char === "0" && (text[index + 1] === "x" || text[index + 1] === "X")) || char === "\\") {
            if (char === "\\" && text[index + 1] !== "x" && text[index + 1] !== "X") return badChar(text, index);
            index += 2;
            if (hexValue(text.charCodeAt(index)) < 0)
                return index < text.length ? badChar(text, index) : fail("length");
            continue;
        }
        if (char === "%") {
            index++;
            continue;
        }
        const high = hexValue(text.charCodeAt(index));
        if (high < 0) return badChar(text, index);
        const low = hexValue(text.charCodeAt(index + 1));
        if (low < 0)
            return index + 1 < text.length && !isSpace(text[index + 1]!) ? badChar(text, index + 1) : fail("length");
        out.push((high << 4) | low);
        index += 2;
    }
    return ok({ bytes: Uint8Array.from(out) });
}

/** The most bytes a dump's `*` may stand for — as much as a file the page reads. */
const REPEAT_LIMIT = 10 * 1024 * 1024;

/** A printable ASCII character for a byte of a dump, a dot for the rest. */
const shown = (byte: number) => (byte >= 0x20 && byte < 0x7f ? String.fromCharCode(byte) : ".");

export const hexdump: BytesCodec = {
    kind: "bytes",
    // As `xxd` writes it: an 8-digit offset, sixteen bytes in pairs, and the bytes as ASCII.
    encode: (bytes) => {
        const lines: string[] = [];
        for (let at = 0; at < bytes.length; at += 16) {
            const row = bytes.subarray(at, at + 16);
            let digits = "";
            for (let index = 0; index < 16; index++) {
                const byte = row[index];
                digits += byte === undefined ? "  " : LOWER[byte >> 4]! + LOWER[byte & 15]!;
                if (index % 2 === 1) digits += " ";
            }
            lines.push(`${at.toString(16).padStart(8, "0")}: ${digits} ${Array.from(row, shown).join("")}`);
        }
        return ok(lines.join("\n"));
    },
    // Reads xxd's form (`00000010: 4865 6c6c  Hel`) and `hexdump -C`'s (`00000010  48 65 6c  |Hel|`): the offset and the
    // ASCII column are left out. hexdump writes `*` for lines that repeat the one before up to the next line's offset,
    // and ends with the offset past the last byte alone.
    decode: (text) => {
        const out: number[] = [];
        const lines = text.split(/\r\n|\r|\n/);
        let seen = false;
        let previous: number[] = [];
        let repeating = false;
        // The offset of the first line: a dump may start past 0 (xxd -s).
        let start: number | null = null;
        for (const line of lines) {
            if (line.trim() === "") continue;
            if (line.trim() === "*") {
                if (previous.length === 0) return fail("format");
                repeating = true;
                continue;
            }
            const match = /^\s*([0-9a-fA-F]+)(?:(:?)\s+(.*))?$/.exec(line);
            if (!match) return fail("format");
            const offset = parseInt(match[1]!, 16);
            start ??= offset;
            if (repeating) {
                const length = offset - start;
                if (length - out.length > REPEAT_LIMIT) return fail("too-long", { size: REPEAT_LIMIT });
                while (out.length < length) out.push(...previous);
                if (out.length !== length) return fail("format");
                repeating = false;
            }
            const rest = match[3];
            if (rest === undefined) continue;
            const bar = rest.indexOf("|");
            // The bytes end where two spaces part them from the ASCII column (xxd, whose groups one space parts — its
            // ASCII column may hold a bar), or at the bar (hexdump -C, which also puts two spaces in the middle).
            const body = match[2] === ":" ? (rest.split(/\s{2,}/)[0] ?? rest) : bar >= 0 ? rest.slice(0, bar) : rest;
            const groups = body.trim() === "" ? [] : body.trim().split(/\s+/);
            const row: number[] = [];
            for (const group of groups) {
                if (!/^(?:[0-9a-fA-F]{2})+$/.test(group)) return fail("format");
                for (let index = 0; index < group.length; index += 2)
                    row.push(parseInt(group.slice(index, index + 2), 16));
            }
            out.push(...row);
            previous = row;
            seen = true;
        }
        if (repeating) return fail("format");
        return seen ? ok({ bytes: Uint8Array.from(out) }) : fail("format");
    },
};

/** A byte as a number in `radix`, `width` digits long, and how bytes are parted. */
function numbersCodec(radix: 2 | 8 | 10, width: number): BytesCodec {
    return {
        kind: "bytes",
        // Written together, each byte takes all its digits; parted, a decimal byte takes only those it needs.
        encode: (bytes, options) => {
            const chosen = value(options, "separator");
            const separator = chosen === "none" ? "" : chosen === "comma" ? ", " : " ";
            const out = Array.from(bytes, (byte) => {
                const digits = byte.toString(radix);
                return radix === 10 && separator !== "" ? digits : digits.padStart(width, "0");
            });
            return ok(out.join(separator));
        },
        decode: (text) => readNumbers(text, radix, width),
    };
}

/**
 * The bytes the numbers in `text` write. Numbers are parted by whitespace or commas; written together with nothing
 * between, each is `width` digits. A number past 255 is a failure.
 */
function readNumbers(text: string, radix: 2 | 8 | 10, width: number): Result<{ bytes: Uint8Array }> {
    const isDigit = (char: string) => {
        const code = char.charCodeAt(0) - 0x30;
        return code >= 0 && code < radix;
    };
    const out: number[] = [];
    let index = 0;
    while (index < text.length) {
        const char = text[index]!;
        if (isSpace(char) || char === ",") {
            index++;
            continue;
        }
        if (!isDigit(char)) return badChar(text, index);
        let end = index;
        while (end < text.length && isDigit(text[end]!)) end++;
        const run = text.slice(index, end);
        // A run longer than one byte's digits is bytes written together — when it cuts evenly.
        const pieces: string[] = [];
        if (run.length > width) {
            if (run.length % width !== 0) return fail("length", { size: width });
            for (let at = 0; at < run.length; at += width) pieces.push(run.slice(at, at + width));
        } else pieces.push(run);
        for (const piece of pieces) {
            const number = parseInt(piece, radix);
            if (number > 255) return fail("overflow", { at: index, size: 255 });
            out.push(number);
        }
        index = end;
    }
    return ok({ bytes: Uint8Array.from(out) });
}

export const binary = numbersCodec(2, 8);
export const octal = numbersCodec(8, 3);
export const decimal = numbersCodec(10, 3);

export const codepoints: TextCodec = {
    kind: "text",
    encode: (text, options) => {
        const lower = value(options, "case") === "lower";
        return ok(
            Array.from(codePoints(text), (code) => {
                const digits = code.toString(16).padStart(4, "0");
                return `U+${lower ? digits : digits.toUpperCase()}`;
            }).join(" "),
        );
    },
    // `U+D55C`, `u+d55c` or `U+1F600`, parted by whitespace or commas.
    decode: (text) => {
        const out: number[] = [];
        const pattern = /[Uu]\+([0-9a-fA-F]{1,6})|[\s,]+|./gy;
        for (const match of text.matchAll(pattern)) {
            if (match[1] !== undefined) {
                const code = parseInt(match[1], 16);
                if (code > 0x10ffff) return fail("overflow", { at: match.index, size: 0x10ffff });
                out.push(code);
            } else if (!/^[\s,]+$/.test(match[0])) return badChar(text, match.index);
        }
        return ok(fromCodes(out));
    },
};

export const decimalCodepoints: TextCodec = {
    kind: "text",
    encode: (text, options) => ok(Array.from(codePoints(text), String).join(flag(options, "comma") ? ", " : " ")),
    decode: (text) => {
        const out: number[] = [];
        for (const match of text.matchAll(/(\d+)|[\s,]+|./gy)) {
            if (match[1] !== undefined) {
                const code = Number(match[1]);
                if (code > 0x10ffff) return fail("overflow", { at: match.index, size: 0x10ffff });
                out.push(code);
            } else if (!/^[\s,]+$/.test(match[0])) return badChar(text, match.index);
        }
        return ok(fromCodes(out));
    },
};

/** A text of code points — a lone surrogate's value too, as the half it is. */
function fromCodes(codes: readonly number[]): string {
    const parts: string[] = [];
    for (let index = 0; index < codes.length; index += 8192)
        parts.push(String.fromCodePoint(...codes.slice(index, index + 8192)));
    return parts.join("");
}
