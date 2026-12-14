// uuencode and xxencode, the old ways of sending a file as mail: lines of up to 45 bytes, each line led by a letter that
// says how many, three bytes written as four letters — between `begin <mode> <name>` and `end`. uuencode's letters are
// the characters from space on (a zero written as a backquote, as most encoders do and POSIX allows); xxencode's an
// alphabet of letters and digits that survives any mail gateway.

import { flag, value, type BytesCodec } from "../codec";
import { fail, ok, type Result } from "../result";

const LINE = 45;

interface Letters {
    readonly of: (digit: number) => string;
    /** The digit a letter stands for, or -1. */
    readonly value: (char: string) => number;
    /** The line that ends the data, before `end`. */
    readonly last: string;
}

const UU: Letters = {
    of: (digit) => (digit === 0 ? "`" : String.fromCharCode(32 + digit)),
    value: (char) => {
        const code = char.charCodeAt(0);
        if (code === 0x60) return 0;
        return code >= 32 && code <= 95 ? code - 32 : -1;
    },
    last: "`",
};

const XX_ALPHABET = "+-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const XX: Letters = {
    of: (digit) => XX_ALPHABET[digit]!,
    value: (char) => XX_ALPHABET.indexOf(char),
    last: "+",
};

function encodeLines(bytes: Uint8Array, letters: Letters, header: string | null, newline: string): string {
    const lines: string[] = [];
    if (header !== null) lines.push(header);
    for (let at = 0; at < bytes.length; at += LINE) {
        const chunk = bytes.subarray(at, at + LINE);
        let line = letters.of(chunk.length);
        for (let index = 0; index < chunk.length; index += 3) {
            const a = chunk[index]!;
            const b = chunk[index + 1] ?? 0;
            const c = chunk[index + 2] ?? 0;
            line +=
                letters.of(a >> 2) +
                letters.of(((a & 3) << 4) | (b >> 4)) +
                letters.of(((b & 15) << 2) | (c >> 6)) +
                letters.of(c & 63);
        }
        lines.push(line);
    }
    if (header !== null) lines.push(letters.last, "end");
    return lines.join(newline);
}

/**
 * The bytes the lines of `text` hold. A `begin` line, if there is one, starts them and `end` ends them; a line's first
 * letter says how many bytes it holds, and letters an encoder left off its end (trailing spaces cut by mail) count as
 * zero.
 */
function decodeLines(text: string, letters: Letters): Result<Uint8Array> {
    const lines = text.split(/\r\n|\r|\n/);
    let index = lines.findIndex((line) => /^begin(-base64)?\s/.test(line));
    const framed = index >= 0;
    index = framed ? index + 1 : 0;
    const out: number[] = [];
    for (; index < lines.length; index++) {
        const line = lines[index]!;
        if (framed && line.trim() === "end") break;
        if (line.length === 0) continue;
        const count = letters.value(line[0]!);
        if (count < 0) return fail("format");
        if (count === 0) {
            if (framed) continue;
            break;
        }
        const body = line.slice(1);
        const needed = Math.ceil(count / 3) * 4;
        const digits: number[] = [];
        for (let at = 0; at < needed; at++) {
            const char = body[at];
            const digit = char === undefined || char === " " ? 0 : letters.value(char);
            if (digit < 0) return fail("format");
            digits.push(digit);
        }
        const bytes: number[] = [];
        for (let at = 0; at < digits.length; at += 4) {
            const [a, b, c, d] = [digits[at]!, digits[at + 1]!, digits[at + 2]!, digits[at + 3]!];
            bytes.push(((a << 2) | (b >> 4)) & 0xff, ((b << 4) | (c >> 2)) & 0xff, ((c << 6) | d) & 0xff);
        }
        out.push(...bytes.slice(0, count));
    }
    return ok(Uint8Array.from(out));
}

function codecOf(letters: Letters): BytesCodec {
    return {
        kind: "bytes",
        encode: (bytes, options, context) => {
            const name = value(options, "name").trim() || "data";
            const header = flag(options, "header") ? `begin 644 ${name}` : null;
            return ok(encodeLines(bytes, letters, header, context.settings.lineEnding === "crlf" ? "\r\n" : "\n"));
        },
        decode: (text) => {
            if (text.trim() === "") return fail("empty");
            const read = decodeLines(text, letters);
            return read.ok ? ok({ bytes: read.value }) : read;
        },
    };
}

export const uuencode = codecOf(UU);
export const xxencode = codecOf(XX);
