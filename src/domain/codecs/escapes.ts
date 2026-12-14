// A text as a string of a language's source: JSON (RFC 8259), JavaScript, Python (`unicode_escape`, and bytes as repr()
// writes them), Java and C#, a .properties file (native2ascii), C (bytes), CSS, the old escape() — and the quoting of a
// regular expression, a POSIX shell, SQL and a CSV field. Reading takes the language's own escapes; one it does not
// have is a failure where it is, as its compiler stops there.

import { flag, value, type BytesCodec, type Context, type TextCodec } from "../codec";
import { codePoints, concat, hexValue } from "../bytes";
import { badChar, fail, ok, type Result } from "../result";

const hex = (code: number, width: number, upper = true) => {
    const digits = code.toString(16).padStart(width, "0");
    return upper ? digits.toUpperCase() : digits;
};

/** The UTF-16 units of a code point past U+FFFF. */
const surrogates = (code: number) => [0xd800 + ((code - 0x10000) >> 10), 0xdc00 + ((code - 0x10000) & 0x3ff)];

/**
 * `text` without one pair of the quotes given around it. A quote of the same kind inside, not escaped, is a failure
 * where it is: the literal would end there. With `triple`, three quotes on each side are one pair (Python's long
 * strings), and quotes inside are allowed.
 */
function unquoted(text: string, quotes: string, triple = false): Result<{ body: string; offset: number }> {
    const trimmed = text.trim();
    const first = trimmed[0];
    if (trimmed.length < 2 || first === undefined || !quotes.includes(first) || !trimmed.endsWith(first))
        return ok({ body: text, offset: 0 });
    const start = text.indexOf(trimmed);
    const three = first.repeat(3);
    if (triple && trimmed.length >= 6 && trimmed.startsWith(three) && trimmed.endsWith(three))
        return ok({ body: trimmed.slice(3, -3), offset: start + 3 });
    const body = trimmed.slice(1, -1);
    for (let index = 0; index < body.length; index++) {
        if (body[index] === "\\") index++;
        else if (body[index] === first) return badChar(text, start + 1 + index);
    }
    return ok({ body, offset: start + 1 });
}

/** `count` hexadecimal digits of `text` at `at`, or -1. */
function hexAt(text: string, at: number, count: number): number {
    if (at + count > text.length) return -1;
    let n = 0;
    for (let index = at; index < at + count; index++) {
        const digit = hexValue(text.charCodeAt(index));
        if (digit < 0) return -1;
        n = n * 16 + digit;
    }
    return n;
}

// JSON ------------------------------------------------------------------------------------------------------------

const JSON_SHORT: ReadonlyMap<number, string> = new Map([
    [0x22, '\\"'],
    [0x5c, "\\\\"],
    [0x08, "\\b"],
    [0x0c, "\\f"],
    [0x0a, "\\n"],
    [0x0d, "\\r"],
    [0x09, "\\t"],
]);

export const json: TextCodec = {
    kind: "text",
    // What RFC 8259 must escape — `"`, `\` and the controls below U+0020 — and, asked, every character past ASCII.
    encode: (text, options) => {
        const asciiOnly = flag(options, "ascii");
        let out = "";
        for (const code of codePoints(text)) {
            const short = JSON_SHORT.get(code);
            if (short !== undefined) out += short;
            else if (code < 0x20 || code === 0x7f) out += `\\u${hex(code, 4, false)}`;
            else if (asciiOnly && code > 0x7e)
                out += (code > 0xffff ? surrogates(code) : [code]).map((unit) => `\\u${hex(unit, 4, false)}`).join("");
            else out += String.fromCodePoint(code);
        }
        return ok(flag(options, "quotes") ? `"${out}"` : out);
    },
    decode: (text) => {
        const literal = unquoted(text, '"');
        if (!literal.ok) return literal;
        const { body, offset: base } = literal.value;
        let out = "";
        for (let index = 0; index < body.length; index++) {
            const char = body[index]!;
            if (char !== "\\") {
                out += char;
                continue;
            }
            const next = body[index + 1];
            const simple = next === undefined ? undefined : '"\\/bfnrt'.indexOf(next);
            if (simple !== undefined && simple >= 0) {
                out += ['"', "\\", "/", "\b", "\f", "\n", "\r", "\t"][simple]!;
                index++;
            } else if (next === "u") {
                const unit = hexAt(body, index + 2, 4);
                if (unit < 0) return fail("escape", { at: base + index, char: body.slice(index, index + 6) });
                out += String.fromCharCode(unit);
                index += 5;
            } else return fail("escape", { at: base + index, char: body.slice(index, index + 2) });
        }
        return ok(out);
    },
};

// JavaScript -----------------------------------------------------------------------------------------------------

const JS_SHORT: ReadonlyMap<number, string> = new Map([
    [0x27, "\\'"],
    [0x22, '\\"'],
    [0x5c, "\\\\"],
    [0x08, "\\b"],
    [0x0c, "\\f"],
    [0x0a, "\\n"],
    [0x0d, "\\r"],
    [0x09, "\\t"],
    [0x0b, "\\v"],
]);

export const javascript: TextCodec = {
    kind: "text",
    // Quotes, backslash and controls escaped, and every character past ASCII: `\xHH` up to U+00FF when asked, `\uXXXX`,
    // and past U+FFFF either `\u{…}` or the two halves of its surrogate pair.
    encode: (text, options) => {
        const braces = flag(options, "braces");
        const short = flag(options, "short");
        let out = "";
        for (const code of codePoints(text)) {
            const simple = JS_SHORT.get(code);
            if (simple !== undefined) out += simple;
            else if (code >= 0x20 && code < 0x7f) out += String.fromCharCode(code);
            else if (code <= 0xff && short) out += `\\x${hex(code, 2)}`;
            else if (code <= 0xffff) out += `\\u${hex(code, 4)}`;
            else if (braces) out += `\\u{${hex(code, 1)}}`;
            else
                out += surrogates(code)
                    .map((unit) => `\\u${hex(unit, 4)}`)
                    .join("");
        }
        return ok(out);
    },
    decode: (text) => {
        const literal = unquoted(text, "'\"`");
        if (!literal.ok) return literal;
        const { body, offset: base } = literal.value;
        let out = "";
        for (let index = 0; index < body.length; index++) {
            const char = body[index]!;
            if (char !== "\\") {
                out += char;
                continue;
            }
            const next = body[index + 1];
            const at = base + index;
            if (next === undefined) return fail("escape", { at, char: "\\" });
            const simple = "'\"\\bfnrtv".indexOf(next);
            if (simple >= 0) {
                out += ["'", '"', "\\", "\b", "\f", "\n", "\r", "\t", "\v"][simple]!;
                index++;
            } else if (next === "x") {
                const code = hexAt(body, index + 2, 2);
                if (code < 0) return fail("escape", { at, char: body.slice(index, index + 4) });
                out += String.fromCharCode(code);
                index += 3;
            } else if (next === "u" && body[index + 2] === "{") {
                const close = body.indexOf("}", index + 3);
                const digits = close < 0 ? "" : body.slice(index + 3, close);
                // Any number of digits, leading zeros among them, up to U+10FFFF.
                const code = !/^[0-9a-fA-F]+$/.test(digits)
                    ? -1
                    : digits.replace(/^0+/, "").length > 6
                      ? 0x110000
                      : parseInt(digits, 16);
                if (code < 0 || code > 0x10ffff)
                    return fail("escape", { at, char: body.slice(index, close < 0 ? index + 3 : close + 1) });
                out += String.fromCodePoint(code);
                index = close;
            } else if (next === "u") {
                const unit = hexAt(body, index + 2, 4);
                if (unit < 0) return fail("escape", { at, char: body.slice(index, index + 6) });
                out += String.fromCharCode(unit);
                index += 5;
            } else if (next >= "0" && next <= "7") {
                // `\0` alone, or a legacy octal escape of up to three digits (up to \377).
                const digits = /^[0-3]?[0-7]{1,2}|^[0-7]/.exec(body.slice(index + 1, index + 4))?.[0] ?? next;
                out += String.fromCharCode(parseInt(digits, 8));
                index += digits.length;
            } else if (next === "\r" && body[index + 2] === "\n") index += 2;
            else if (next === "\n" || next === "\r" || next === "\u2028" || next === "\u2029") index += 1;
            else {
                // Any other character stands for itself.
                out += next;
                index++;
            }
        }
        return ok(out);
    },
};

// Python ---------------------------------------------------------------------------------------------------------

export const python: TextCodec = {
    kind: "text",
    // Python's `unicode_escape`: backslash and the controls escaped (`\t`, `\n`, `\r`, else `\xhh`), every character past
    // ASCII as `\xhh`, `\uxxxx` or `\Uxxxxxxxx`. Quotes stay.
    encode: (text) => {
        let out = "";
        for (const code of codePoints(text)) {
            if (code === 0x5c) out += "\\\\";
            else if (code === 0x09) out += "\\t";
            else if (code === 0x0a) out += "\\n";
            else if (code === 0x0d) out += "\\r";
            else if (code >= 0x20 && code < 0x7f) out += String.fromCharCode(code);
            else if (code <= 0xff) out += `\\x${hex(code, 2, false)}`;
            else if (code <= 0xffff) out += `\\u${hex(code, 4, false)}`;
            else out += `\\U${hex(code, 8, false)}`;
        }
        return ok(out);
    },
    decode: (text) => {
        const literal = unquoted(text, "'\"", true);
        if (!literal.ok) return literal;
        const { body, offset } = literal.value;
        const read = readPython(body, false);
        if (read.ok) return ok(read.value.map((code) => String.fromCodePoint(code)).join(""));
        const at = read.failure.at;
        return at === undefined ? read : { ok: false, failure: { ...read.failure, at: at + offset } };
    },
};

const PY_SHORT: Readonly<Record<string, number>> = {
    "\\": 0x5c,
    "'": 0x27,
    '"': 0x22,
    a: 0x07,
    b: 0x08,
    f: 0x0c,
    n: 0x0a,
    r: 0x0d,
    t: 0x09,
    v: 0x0b,
};

/** The code points — or, for `bytes`, the byte values — a Python literal's body writes. */
function readPython(body: string, bytes: boolean): Result<number[]> {
    const out: number[] = [];
    for (let index = 0; index < body.length; index++) {
        const char = body[index]!;
        if (char !== "\\") {
            const code = body.codePointAt(index)!;
            if (bytes && code > 0x7f) return badChar(body, index);
            out.push(code);
            if (code > 0xffff) index++;
            continue;
        }
        const next = body[index + 1];
        if (next === undefined) return fail("escape", { at: index, char: "\\" });
        const simple = PY_SHORT[next];
        if (simple !== undefined) {
            out.push(simple);
            index++;
        } else if (next === "\n") index++;
        else if (next >= "0" && next <= "7") {
            const digits = /^[0-7]{1,3}/.exec(body.slice(index + 1))![0];
            const code = parseInt(digits, 8);
            if (bytes && code > 0xff) return fail("escape", { at: index, char: `\\${digits}` });
            out.push(code);
            index += digits.length;
        } else if (next === "x") {
            const code = hexAt(body, index + 2, 2);
            if (code < 0) return fail("escape", { at: index, char: body.slice(index, index + 4) });
            out.push(code);
            index += 3;
        } else if (!bytes && (next === "u" || next === "U")) {
            const width = next === "u" ? 4 : 8;
            const code = hexAt(body, index + 2, width);
            if (code < 0 || code > 0x10ffff)
                return fail("escape", { at: index, char: body.slice(index, index + 2 + width) });
            out.push(code);
            index += 1 + width;
        } else if (!bytes && next === "N") return fail("unsupported", { at: index, char: "\\N{…}" });
        else {
            // Python keeps an escape it does not know as it is written.
            out.push(0x5c);
        }
    }
    return ok(out);
}

export const pythonBytes: BytesCodec = {
    kind: "bytes",
    // As repr() writes bytes: printable ASCII as it is, `\t \n \r \\` and the quote, `\xhh` for the rest — in single
    // quotes, or double when the bytes hold a single quote and no double one.
    encode: (bytes, options) => {
        const double = bytes.includes(0x27) && !bytes.includes(0x22);
        const quote = double ? '"' : "'";
        let out = "";
        for (const byte of bytes) {
            if (byte === 0x5c) out += "\\\\";
            else if (byte === 0x09) out += "\\t";
            else if (byte === 0x0a) out += "\\n";
            else if (byte === 0x0d) out += "\\r";
            else if (byte === quote.charCodeAt(0)) out += `\\${quote}`;
            else if (byte >= 0x20 && byte < 0x7f) out += String.fromCharCode(byte);
            else out += `\\x${hex(byte, 2, false)}`;
        }
        return ok(flag(options, "prefix") ? `b${quote}${out}${quote}` : out);
    },
    decode: (text) => {
        const trimmed = text.trim();
        let body = text;
        let offset = 0;
        const literal = /^(?:[bB][rR]?|[rR][bB])(['"])/.exec(trimmed);
        if (literal) {
            body = trimmed;
            offset = text.indexOf(trimmed);
            if (/[rR]/.test(body.slice(0, 2))) return fail("unsupported");
            const quote = literal[1]!;
            if (!body.endsWith(quote) || body.length < literal[0].length + 1) return fail("format");
            offset += literal[0].length;
            body = body.slice(literal[0].length, -1);
            // A long literal (three quotes each side) may hold its quote; a short one not unescaped.
            const two = quote.repeat(2);
            if (body.length >= 4 && body.startsWith(two) && body.endsWith(two)) {
                body = body.slice(2, -2);
                offset += 2;
            } else
                for (let index = 0; index < body.length; index++) {
                    if (body[index] === "\\") index++;
                    else if (body[index] === quote) return badChar(text, offset + index);
                }
        }
        const read = readPython(body, true);
        if (!read.ok) {
            const at = read.failure.at;
            return at === undefined ? read : { ok: false, failure: { ...read.failure, at: at + offset } };
        }
        return ok({ bytes: Uint8Array.from(read.value) });
    },
};

// Java and C# -------------------------------------------------------------------------------------------------------

const JAVA_SHORT: ReadonlyMap<number, string> = new Map([
    [0x08, "\\b"],
    [0x09, "\\t"],
    [0x0a, "\\n"],
    [0x0c, "\\f"],
    [0x0d, "\\r"],
    [0x22, '\\"'],
    [0x27, "\\'"],
    [0x5c, "\\\\"],
]);

export const java: TextCodec = {
    kind: "text",
    // The escapes Java and C# share: `\b \t \n \f \r \" \' \\`, and `\uXXXX` for the rest — a surrogate pair past U+FFFF.
    encode: (text) => {
        let out = "";
        for (const code of codePoints(text)) {
            const simple = JAVA_SHORT.get(code);
            if (simple !== undefined) out += simple;
            else if (code >= 0x20 && code < 0x7f) out += String.fromCharCode(code);
            else out += (code > 0xffff ? surrogates(code) : [code]).map((unit) => `\\u${hex(unit, 4)}`).join("");
        }
        return ok(out);
    },
    // Java's escapes (octal, `\s`, `\uuuuXXXX`) and C#'s (`\a \v \e \0`, `\xH…` of one to four digits, `\UXXXXXXXX`).
    decode: (text) => {
        const literal = unquoted(text, '"');
        if (!literal.ok) return literal;
        const { body, offset: base } = literal.value;
        let out = "";
        for (let index = 0; index < body.length; index++) {
            const char = body[index]!;
            if (char !== "\\") {
                out += char;
                continue;
            }
            const next = body[index + 1];
            const at = base + index;
            if (next === undefined) return fail("escape", { at, char: "\\" });
            const simple = "btnfr\"'\\save".indexOf(next);
            if (simple >= 0) {
                out += ["\b", "\t", "\n", "\f", "\r", '"', "'", "\\", " ", "\u0007", "\v", "\u001b"][simple]!;
                index++;
            } else if (next === "u") {
                let start = index + 1;
                while (body[start] === "u") start++;
                const unit = hexAt(body, start, 4);
                if (unit < 0) return fail("escape", { at, char: body.slice(index, start + 4) });
                out += String.fromCharCode(unit);
                index = start + 3;
            } else if (next === "U") {
                const code = hexAt(body, index + 2, 8);
                if (code < 0 || code > 0x10ffff) return fail("escape", { at, char: body.slice(index, index + 10) });
                out += String.fromCodePoint(code);
                index += 9;
            } else if (next === "x") {
                const digits = /^[0-9a-fA-F]{1,4}/.exec(body.slice(index + 2))?.[0];
                if (digits === undefined) return fail("escape", { at, char: "\\x" });
                out += String.fromCharCode(parseInt(digits, 16));
                index += 1 + digits.length;
            } else if (next >= "0" && next <= "7") {
                const digits = /^[0-3][0-7]{0,2}|^[4-7][0-7]?/.exec(body.slice(index + 1))![0];
                out += String.fromCharCode(parseInt(digits, 8));
                index += digits.length;
            } else return fail("escape", { at, char: `\\${next}` });
        }
        return ok(out);
    },
};

export const properties: TextCodec = {
    kind: "text",
    // native2ascii: each character past ASCII as `\uXXXX`, the rest as it is.
    encode: (text) => {
        let out = "";
        for (const code of codePoints(text)) {
            if (code < 0x7f) out += String.fromCharCode(code);
            else out += (code > 0xffff ? surrogates(code) : [code]).map((unit) => `\\u${hex(unit, 4)}`).join("");
        }
        return ok(out);
    },
    // native2ascii -reverse: each `\uXXXX` read back; every other backslash left as it is.
    decode: (text) => {
        let out = "";
        for (let index = 0; index < text.length; index++) {
            if (text[index] === "\\" && text[index + 1] === "\\") {
                out += "\\\\";
                index++;
            } else if (text[index] === "\\" && text[index + 1] === "u") {
                let start = index + 1;
                while (text[start] === "u") start++;
                const unit = hexAt(text, start, 4);
                if (unit < 0) return fail("escape", { at: index, char: text.slice(index, start + 4) });
                out += String.fromCharCode(unit);
                index = start + 3;
            } else out += text[index]!;
        }
        return ok(out);
    },
};

// C ----------------------------------------------------------------------------------------------------------------

const C_SHORT: ReadonlyMap<number, string> = new Map([
    [0x07, "\\a"],
    [0x08, "\\b"],
    [0x0c, "\\f"],
    [0x0a, "\\n"],
    [0x0d, "\\r"],
    [0x09, "\\t"],
    [0x0b, "\\v"],
    [0x5c, "\\\\"],
    [0x22, '\\"'],
]);

const isHexDigit = (byte: number | undefined) => byte !== undefined && hexValue(byte) >= 0;

export const c: BytesCodec = {
    kind: "bytes",
    // Printable ASCII as it is, the simple escapes, and the other bytes as `\xHH` or three octal digits. A hexadecimal
    // escape reads every hex digit after it, so one followed by a digit is closed with `""`.
    encode: (bytes, options) => {
        const octal = value(options, "form") === "octal";
        let out = "";
        bytes.forEach((byte, index) => {
            const simple = C_SHORT.get(byte);
            if (simple !== undefined) out += simple;
            else if (byte >= 0x20 && byte < 0x7f) out += String.fromCharCode(byte);
            else if (octal) out += `\\${byte.toString(8).padStart(3, "0")}`;
            else {
                const next = bytes[index + 1];
                const runsOn =
                    next !== undefined && next >= 0x20 && next < 0x7f && isHexDigit(next) && !C_SHORT.has(next);
                out += `\\x${hex(byte, 2, false)}${runsOn ? '""' : ""}`;
            }
        });
        return ok(flag(options, "quotes") ? `"${out}"` : out);
    },
    // One literal or several side by side (`"a" "b"`), or a bare body; `\u` and `\U` give the character's bytes in the
    // charset chosen.
    decode: (text, _options, context) => readC(text, context),
};

function readC(text: string, context: Context): Result<{ bytes: Uint8Array }> {
    // A bare body is read as the inside of one literal: a `""` in it is where two literals meet.
    const trimmed = text.trim();
    const quoted = trimmed.startsWith('"');
    const source = quoted ? trimmed : `"${text}"`;
    const base = quoted ? text.indexOf(trimmed) : -1;
    const bodies: { body: string; offset: number }[] = [];
    let index = 0;
    while (index < source.length) {
        if (/\s/.test(source[index]!)) {
            index++;
            continue;
        }
        if (source[index] !== '"') return badChar(text, base + index);
        let end = index + 1;
        while (end < source.length && source[end] !== '"') end += source[end] === "\\" ? 2 : 1;
        if (end >= source.length) return fail("format");
        bodies.push({ body: source.slice(index + 1, end), offset: base + index + 1 });
        index = end + 1;
    }
    const parts: Uint8Array[] = [];
    for (const { body, offset } of bodies) {
        let plain = "";
        const bytes: number[] = [];
        const flush = (): Result<null> => {
            if (plain === "") return ok(null);
            const written = context.charsets.encode(plain, context.settings.charset);
            if (!written.ok) return written;
            // One at a time: a long text's bytes passed as arguments would overflow the stack.
            for (const byte of written.value) bytes.push(byte);
            plain = "";
            return ok(null);
        };
        for (let index = 0; index < body.length; index++) {
            const char = body[index]!;
            if (char !== "\\") {
                plain += char;
                continue;
            }
            const done = flush();
            if (!done.ok) return done;
            const next = body[index + 1];
            const at = offset + index;
            if (next === undefined) return fail("escape", { at, char: "\\" });
            const simple = "'\"?\\abfnrtv".indexOf(next);
            if (simple >= 0) {
                bytes.push([0x27, 0x22, 0x3f, 0x5c, 0x07, 0x08, 0x0c, 0x0a, 0x0d, 0x09, 0x0b][simple]!);
                index++;
            } else if (next >= "0" && next <= "7") {
                const digits = /^[0-7]{1,3}/.exec(body.slice(index + 1))![0];
                const code = parseInt(digits, 8);
                if (code > 0xff) return fail("overflow", { at, size: 0xff });
                bytes.push(code);
                index += digits.length;
            } else if (next === "x") {
                const digits = /^[0-9a-fA-F]+/.exec(body.slice(index + 2))?.[0];
                if (digits === undefined) return fail("escape", { at, char: "\\x" });
                const code = digits.replace(/^0+/, "").length > 2 ? 0x100 : parseInt(digits, 16);
                if (code > 0xff) return fail("overflow", { at, size: 0xff });
                bytes.push(code);
                index += 1 + digits.length;
            } else if (next === "u" || next === "U") {
                const width = next === "u" ? 4 : 8;
                const code = hexAt(body, index + 2, width);
                if (code < 0 || code > 0x10ffff)
                    return fail("escape", { at, char: body.slice(index, index + 2 + width) });
                plain += String.fromCodePoint(code);
                index += 1 + width;
            } else return fail("escape", { at, char: `\\${next}` });
        }
        const done = flush();
        if (!done.ok) return done;
        parts.push(Uint8Array.from(bytes));
    }
    return ok({ bytes: concat(parts) });
}

// CSS --------------------------------------------------------------------------------------------------------------

export const css: TextCodec = {
    kind: "text",
    // `"` and `\` escaped, and controls and every character past ASCII as CSSOM writes a code point: `\` and its
    // hexadecimal value in lower case, and a space.
    encode: (text) => {
        let out = "";
        for (const code of codePoints(text)) {
            if (code === 0x22 || code === 0x5c) out += `\\${String.fromCharCode(code)}`;
            else if (code < 0x20 || code >= 0x7f) out += `\\${code.toString(16)} `;
            else out += String.fromCharCode(code);
        }
        return ok(out);
    },
    // CSS Syntax's escapes: up to six hex digits and one whitespace after them, a line break after `\` left out, any
    // other character after `\` for itself. 0, a surrogate or a value past Unicode reads as U+FFFD. It never fails.
    decode: (text) => {
        const literal = unquoted(text, "'\"");
        if (!literal.ok) return literal;
        const { body } = literal.value;
        let out = "";
        for (let index = 0; index < body.length; index++) {
            const char = body[index]!;
            if (char !== "\\") {
                out += char;
                continue;
            }
            const digits = /^[0-9a-fA-F]{1,6}/.exec(body.slice(index + 1))?.[0];
            if (digits !== undefined) {
                const code = parseInt(digits, 16);
                out +=
                    code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)
                        ? "\uFFFD"
                        : String.fromCodePoint(code);
                index += digits.length;
                const after = body[index + 1];
                if (after === "\r" && body[index + 2] === "\n") index += 2;
                else if (after === " " || after === "\t" || after === "\n" || after === "\r" || after === "\f") index++;
            } else if (body[index + 1] === "\n" || body[index + 1] === "\f") index++;
            else if (body[index + 1] === "\r") index += body[index + 2] === "\n" ? 2 : 1;
            else if (index + 1 < body.length) {
                const code = body.codePointAt(index + 1)!;
                out += String.fromCodePoint(code);
                index += code > 0xffff ? 2 : 1;
            }
        }
        return ok(out);
    },
};

// escape() ---------------------------------------------------------------------------------------------------------

const ESCAPE_KEPT = /[A-Za-z0-9@*_+\-./]/;

export const percentU: TextCodec = {
    kind: "text",
    // escape(): letters, digits and `@*_+-./` as they are; each other UTF-16 unit as `%XX` below 256, else `%uXXXX`.
    encode: (text) => {
        let out = "";
        for (let index = 0; index < text.length; index++) {
            const char = text[index]!;
            const unit = text.charCodeAt(index);
            if (ESCAPE_KEPT.test(char)) out += char;
            else if (unit < 256) out += `%${hex(unit, 2)}`;
            else out += `%u${hex(unit, 4)}`;
        }
        return ok(out);
    },
    // unescape(): `%uXXXX` and `%XX` read back; a `%` that starts neither stays.
    decode: (text) => {
        let out = "";
        for (let index = 0; index < text.length; index++) {
            if (text[index] === "%") {
                const wide = text[index + 1] === "u" ? hexAt(text, index + 2, 4) : -1;
                if (wide >= 0) {
                    out += String.fromCharCode(wide);
                    index += 5;
                    continue;
                }
                const narrow = hexAt(text, index + 1, 2);
                if (narrow >= 0) {
                    out += String.fromCharCode(narrow);
                    index += 2;
                    continue;
                }
            }
            out += text[index]!;
        }
        return ok(out);
    },
};

// Regular expressions, shells, SQL, CSV -------------------------------------------------------------------------------

const REGEX_SPECIAL = "\\^$.*+?()[]{}|/";

export const regex: TextCodec = {
    kind: "text",
    // Each character a regular expression gives a meaning to, after a backslash.
    encode: (text) => ok([...text].map((char) => (REGEX_SPECIAL.includes(char) ? `\\${char}` : char)).join("")),
    // A backslash before one of those characters is taken away; other escapes (`\d`, `\n`) mean something and stay.
    decode: (text) => ok(text.replace(/\\([\\^$.*+?()[\]{}|/])/g, "$1")),
};

export const shell: TextCodec = {
    kind: "text",
    // As Python's shlex.quote: a word of only safe characters as it is, else in single quotes, each `'` as `'"'"'`.
    encode: (text) => {
        if (text === "") return ok("''");
        if (/^[\w@%+=:,./-]+$/.test(text)) return ok(text);
        return ok(`'${text.replace(/'/g, `'"'"'`)}'`);
    },
    // A POSIX shell's quoting: single quotes, double quotes (`\` before `$`, `` ` ``, `"`, `\` and a line break), `$'…'`
    // with C's escapes, and a backslash outside quotes. The words are joined with a space.
    decode: (text) => {
        const words: string[] = [];
        let word = "";
        let inWord = false;
        let index = 0;
        const source = text.trim();
        while (index < source.length) {
            const char = source[index]!;
            if (/\s/.test(char)) {
                if (inWord) words.push(word);
                word = "";
                inWord = false;
                index++;
                continue;
            }
            inWord = true;
            if (char === "'") {
                const end = source.indexOf("'", index + 1);
                if (end < 0) return fail("format");
                word += source.slice(index + 1, end);
                index = end + 1;
            } else if (char === "$" && source[index + 1] === "'") {
                let end = index + 2;
                while (end < source.length && source[end] !== "'") end += source[end] === "\\" ? 2 : 1;
                if (end >= source.length) return fail("format");
                const read = ansiC(source.slice(index + 2, end));
                if (!read.ok) return read;
                word += read.value;
                index = end + 1;
            } else if (char === '"') {
                index++;
                for (;;) {
                    if (index >= source.length) return fail("format");
                    const inner = source[index]!;
                    if (inner === '"') break;
                    if (inner === "\\" && '$`"\\\n'.includes(source[index + 1] ?? "")) {
                        if (source[index + 1] !== "\n") word += source[index + 1];
                        index += 2;
                    } else {
                        word += inner;
                        index++;
                    }
                }
                index++;
            } else if (char === "\\") {
                if (source[index + 1] !== "\n" && index + 1 < source.length) word += source[index + 1];
                index += 2;
            } else {
                word += char;
                index++;
            }
        }
        if (inWord) words.push(word);
        return ok(words.join(" "));
    },
};

/** The body of a shell's `$'…'`: C's escapes, and `\e` for escape. */
function ansiC(body: string): Result<string> {
    let out = "";
    for (let index = 0; index < body.length; index++) {
        const char = body[index]!;
        if (char !== "\\") {
            out += char;
            continue;
        }
        const next = body[index + 1] ?? "";
        const simple = "abeEfnrtv\\'\"?".indexOf(next);
        if (next !== "" && simple >= 0) {
            out += ["\u0007", "\b", "\u001b", "\u001b", "\f", "\n", "\r", "\t", "\v", "\\", "'", '"', "?"][simple]!;
            index++;
        } else if (next >= "0" && next <= "7") {
            const digits = /^[0-7]{1,3}/.exec(body.slice(index + 1))![0];
            out += String.fromCharCode(parseInt(digits, 8) & 0xff);
            index += digits.length;
        } else if (next === "x" || next === "u" || next === "U") {
            const most = next === "x" ? 2 : next === "u" ? 4 : 8;
            const digits = new RegExp(`^[0-9a-fA-F]{1,${most}}`).exec(body.slice(index + 2))?.[0];
            if (digits === undefined) return fail("escape", { char: `\\${next}` });
            const code = parseInt(digits, 16);
            if (code > 0x10ffff) return fail("escape", { char: `\\${next}${digits}` });
            out += String.fromCodePoint(code);
            index += 1 + digits.length;
        } else {
            out += char + next;
            index++;
        }
    }
    return ok(out);
}

export const sql: TextCodec = {
    kind: "text",
    encode: (text, options) => {
        const doubled = text.replace(/'/g, "''");
        return ok(flag(options, "quotes") ? `'${doubled}'` : doubled);
    },
    // In quotes (`'…'`, or N'…' and E'…'), each `''` is one quote and a quote alone ends it; without them, `''` is one.
    decode: (text) => {
        const trimmed = text.trim();
        const match = /^[NnEe]?'/.exec(trimmed);
        if (!match) return ok(text.replace(/''/g, "'"));
        if (!trimmed.endsWith("'") || trimmed.length < match[0].length + 1) return fail("format");
        const body = trimmed.slice(match[0].length, -1);
        const lone = body.replace(/''/g, "").indexOf("'");
        if (lone >= 0) return fail("format");
        return ok(body.replace(/''/g, "'"));
    },
};

export const csv: TextCodec = {
    kind: "text",
    // RFC 4180: a field with a comma, a quote or a line break in quotes, each quote doubled — or always, when asked.
    encode: (text, options) =>
        ok(flag(options, "always") || /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text),
    decode: (text) => {
        if (!text.startsWith('"')) return ok(text);
        let out = "";
        let index = 1;
        for (;;) {
            if (index >= text.length) return fail("format");
            const char = text[index]!;
            if (char === '"') {
                if (text[index + 1] === '"') {
                    out += '"';
                    index += 2;
                    continue;
                }
                if (text.slice(index + 1).trim() !== "") return badChar(text, index + 1);
                return ok(out);
            }
            out += char;
            index++;
        }
    },
};
