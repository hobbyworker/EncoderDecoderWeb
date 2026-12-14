// Mail's encodings: Quoted-Printable (RFC 2045 §6.7), a header's encoded-words (RFC 2047 — `=?UTF-8?B?…?=`), UTF-7
// (RFC 2152) and the modified UTF-7 of IMAP mailbox names (RFC 3501 §5.1.3).

import { flag, value, type BytesCodec, type TextCodec } from "../codec";
import { codePoints, hexValue } from "../bytes";
import { badChar, fail, ok, type Result } from "../result";
import { decodeBits, encodeBits, type BitAlphabet } from "./bits";
import { BASE64 } from "./rfc4648";

const HEX = "0123456789ABCDEF";
const escaped = (byte: number) => "=" + HEX[byte >> 4]! + HEX[byte & 15]!;

/** The longest line Quoted-Printable writes, its soft line break's `=` included. */
const QP_LINE = 76;

export const quotedPrintable: BytesCodec = {
    kind: "bytes",
    // Rule 2's characters as they are; `=`, controls and bytes past ASCII as `=XX`; a space or tab before a line break as
    // `=20` or `=09`; lines cut at 76 with a soft break `=`, never inside an `=XX`. A text's line breaks (LF, or CR LF)
    // stay line breaks, each as it was; as binary they are bytes like any other.
    encode: (bytes, options, context) => {
        const binary = flag(options, "binary");
        const lines: number[][] = [[]];
        const breaks: string[] = [];
        for (let index = 0; index < bytes.length; index++) {
            const byte = bytes[index]!;
            if (!binary && byte === 0x0d && bytes[index + 1] === 0x0a) {
                lines.push([]);
                breaks.push("\r\n");
                index++;
            } else if (!binary && byte === 0x0a) {
                lines.push([]);
                breaks.push("\n");
            } else lines[lines.length - 1]!.push(byte);
        }
        // A soft line break is written with the line break chosen.
        const soft = `=${context.settings.lineEnding === "crlf" ? "\r\n" : "\n"}`;
        let out = "";
        lines.forEach((line, lineIndex) => {
            const tokens = line.map((byte, index) => {
                const last = index === line.length - 1;
                if ((byte === 0x20 || byte === 0x09) && last) return escaped(byte);
                if (byte === 0x20 || byte === 0x09) return String.fromCharCode(byte);
                if ((byte >= 33 && byte <= 60) || (byte >= 62 && byte <= 126)) return String.fromCharCode(byte);
                return escaped(byte);
            });
            const pieces: string[] = [];
            let current = "";
            for (const [index, token] of tokens.entries()) {
                const last = index === tokens.length - 1;
                // The line, with this token, must leave room for a soft break unless the token ends it.
                if (current.length + token.length > (last ? QP_LINE : QP_LINE - 1)) {
                    pieces.push(current);
                    current = "";
                }
                current += token;
            }
            pieces.push(current);
            out += pieces.join(soft) + (breaks[lineIndex] ?? "");
        });
        return ok(out);
    },
    // `=XX` (either case) a byte; `=` at the end of a line — whitespace after it allowed — a soft break; whitespace at the
    // end of a line left out, as the transport added it. Any other `=` is a failure. A line break is read as written, or
    // as CR LF when that is the line break chosen.
    decode: (text, _options, context) => {
        const out: number[] = [];
        const lines = text.split(/(\r\n|\r|\n)/);
        let at = 0;
        for (let index = 0; index < lines.length; index += 2) {
            const raw = lines[index]!;
            const breakAfter = lines[index + 1];
            const line = raw.replace(/[ \t]+$/, "");
            let soft = false;
            for (let position = 0; position < line.length; position++) {
                const char = line[position]!;
                const code = line.charCodeAt(position);
                if (char === "=") {
                    if (position === line.length - 1) {
                        soft = true;
                        break;
                    }
                    const high = hexValue(line.charCodeAt(position + 1));
                    const low = hexValue(line.charCodeAt(position + 2));
                    if (high < 0 || low < 0)
                        return fail("escape", { at: at + position, char: line.slice(position, position + 3) });
                    out.push((high << 4) | low);
                    position += 2;
                } else if (code > 0x7e) return badChar(text, at + position);
                else out.push(code);
            }
            if (breakAfter !== undefined && !soft) {
                if (context.settings.lineEnding === "crlf" || breakAfter === "\r\n") out.push(0x0d, 0x0a);
                else out.push(0x0a);
            }
            at += raw.length + (breakAfter?.length ?? 0);
        }
        return ok({ bytes: Uint8Array.from(out) });
    },
};

// RFC 2047 -----------------------------------------------------------------------------------------------------------

/** The longest an encoded-word may be. */
const WORD = 75;
/** What Q leaves as it is in a phrase (RFC 2047 §5 (3)): letters, digits and `!*+-/`. A space becomes `_`. */
const Q_KEPT = /[A-Za-z0-9!*+\-/]/;

const qOf = (bytes: Uint8Array) =>
    Array.from(bytes, (byte) => {
        if (byte === 0x20) return "_";
        const char = String.fromCharCode(byte);
        return byte < 0x80 && Q_KEPT.test(char) ? char : escaped(byte);
    }).join("");

export const mimeHeader: TextCodec = {
    kind: "text",
    // The whole text as encoded-words in the charset chosen, each at most 75 characters and holding whole characters,
    // folded onto new lines.
    encode: (text, options, context) => {
        const q = value(options, "encoding") === "q";
        const head = `=?${context.charset.label}?${q ? "Q" : "B"}?`;
        const room = WORD - head.length - 2;
        const payload = (bytes: Uint8Array) => (q ? qOf(bytes) : encodeBits(bytes, BASE64, "="));
        const words: string[] = [];
        let chars = "";
        for (const code of codePoints(text)) {
            const char = String.fromCodePoint(code);
            const longer = context.charsets.encode(chars + char, context.settings.charset);
            if (!longer.ok) return longer;
            if (chars !== "" && payload(longer.value).length > room) {
                const done = context.charsets.encode(chars, context.settings.charset);
                if (!done.ok) return done;
                words.push(`${head}${payload(done.value)}?=`);
                chars = char;
            } else chars += char;
        }
        const last = context.charsets.encode(chars, context.settings.charset);
        if (!last.ok) return last;
        words.push(`${head}${payload(last.value)}?=`);
        return ok(words.join(`${context.settings.lineEnding === "crlf" ? "\r\n" : "\n"} `));
    },
    // Every encoded-word read in the charset it names; whitespace between two encoded-words left out; other text kept.
    decode: (text, _options, context) => {
        const pattern = /=\?([^?*\s]+)(?:\*[^?\s]*)?\?([BbQq])\?([^?\s]*)\?=/g;
        let out = "";
        let last = 0;
        let previousWasWord = false;
        let found = false;
        for (const match of text.matchAll(pattern)) {
            const between = text.slice(last, match.index);
            if (!(previousWasWord && /^\s*$/.test(between))) out += between;
            const bytes = readWord(match[2]!.toUpperCase() === "B", match[3]!);
            if (!bytes.ok) return { ok: false, failure: { ...bytes.failure, at: match.index } };
            const read = context.charsets.decodeLabelled(bytes.value, match[1]!);
            if (!read.ok) return { ok: false, failure: { ...read.failure, at: match.index, charset: match[1]! } };
            out += read.value;
            last = match.index + match[0].length;
            previousWasWord = true;
            found = true;
        }
        if (!found) return fail("format");
        return ok(out + text.slice(last));
    },
};

function readWord(b: boolean, payload: string): Result<Uint8Array> {
    if (b) {
        const read = decodeBits(payload, BASE64, "=");
        return read.ok ? ok(read.value.bytes) : read;
    }
    const out: number[] = [];
    for (let index = 0; index < payload.length; index++) {
        const char = payload[index]!;
        if (char === "_") out.push(0x20);
        else if (char === "=") {
            const high = hexValue(payload.charCodeAt(index + 1));
            const low = hexValue(payload.charCodeAt(index + 2));
            if (high < 0 || low < 0) return fail("escape", { char: payload.slice(index, index + 3) });
            out.push((high << 4) | low);
            index += 2;
        } else out.push(char.charCodeAt(0));
    }
    return ok(Uint8Array.from(out));
}

// UTF-7 ------------------------------------------------------------------------------------------------------------

/** UTF-7's Set D, and the whitespace written as it is. */
const SET_D = /[A-Za-z0-9'(),\-./:? \t\r\n]/;
/** Set O: written as they are when asked (RFC 2152 allows it), else shifted into Base64. */
const SET_O = /[!"#$%&*;<=>@[\]^_`{|}]/;
const isBase64Letter = (char: string | undefined) => char !== undefined && /[A-Za-z0-9+/]/.test(char);

/** The UTF-16 units of `text`, big endian, as bytes. */
function utf16Bytes(text: string): Uint8Array {
    const out = new Uint8Array(text.length * 2);
    for (let index = 0; index < text.length; index++) {
        out[index * 2] = text.charCodeAt(index) >> 8;
        out[index * 2 + 1] = text.charCodeAt(index) & 0xff;
    }
    return out;
}

/** The text UTF-16 big-endian `bytes` hold — a half of a surrogate pair alone is a failure. */
function fromUtf16Units(bytes: Uint8Array): Result<string> {
    if (bytes.length % 2 !== 0) return fail("length");
    let out = "";
    for (let index = 0; index < bytes.length; index += 2)
        out += String.fromCharCode((bytes[index]! << 8) | bytes[index + 1]!);
    return /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(out)
        ? fail("not-text")
        : ok(out);
}

/** `run` shifted: Base64 of its UTF-16, without padding. */
const shift = (run: string, alphabet: BitAlphabet) => encodeBits(utf16Bytes(run), alphabet, null);

export const utf7: TextCodec = {
    kind: "text",
    // `+` as `+-`; Set D (and Set O, when asked) as they are; each run of other characters as `+`, the Base64 of its
    // UTF-16, and `-` when what follows could be read as Base64 or at the end.
    encode: (text, options) => {
        const direct = (char: string) => SET_D.test(char) || (flag(options, "direct") && SET_O.test(char));
        let out = "";
        let index = 0;
        while (index < text.length) {
            const char = text[index]!;
            if (char === "+") {
                out += "+-";
                index++;
            } else if (direct(char)) {
                out += char;
                index++;
            } else {
                let end = index;
                while (end < text.length && !direct(text[end]!) && text[end] !== "+") end++;
                out += `+${shift(text.slice(index, end), BASE64)}`;
                const next = text[end];
                if (next === undefined || isBase64Letter(next) || next === "-") out += "-";
                index = end;
            }
        }
        return ok(out);
    },
    decode: (text) => {
        let out = "";
        let index = 0;
        while (index < text.length) {
            const char = text[index]!;
            if (char !== "+") {
                if (text.charCodeAt(index) > 0x7e && !/[\t\r\n]/.test(char)) return badChar(text, index);
                out += char;
                index++;
                continue;
            }
            if (text[index + 1] === "-") {
                out += "+";
                index += 2;
                continue;
            }
            // A `+` followed by anything but Set B or `-` is ill-formed (RFC 2152); at the end it shifts nothing.
            if (index + 1 < text.length && !isBase64Letter(text[index + 1]))
                return fail("escape", { at: index, char: text.slice(index, index + 2) });
            let end = index + 1;
            while (isBase64Letter(text[end])) end++;
            const bits = decodeBits(text.slice(index + 1, end), BASE64, null);
            if (!bits.ok) return { ok: false, failure: { ...bits.failure, at: index } };
            // What is left past whole UTF-16 units must be fewer than six zero bits.
            const units = fromUtf16Units(bits.value.bytes);
            if (!units.ok || !bits.value.canonical) return fail("escape", { at: index, char: text.slice(index, end) });
            out += units.value;
            index = text[end] === "-" ? end + 1 : end;
        }
        return ok(out);
    },
};

const IMAP_BASE64: BitAlphabet = {
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+,",
    bits: 6,
};

export const imapUtf7: TextCodec = {
    kind: "text",
    // Printable ASCII as it is, `&` as `&-`, each run of other characters as `&`, its UTF-16 in Base64 with `,` for `/`,
    // and `-`.
    encode: (text) => {
        let out = "";
        let index = 0;
        const printable = (char: string) => char >= " " && char <= "~";
        while (index < text.length) {
            const char = text[index]!;
            if (char === "&") {
                out += "&-";
                index++;
            } else if (printable(char)) {
                out += char;
                index++;
            } else {
                let end = index;
                while (end < text.length && !printable(text[end]!)) end++;
                out += `&${shift(text.slice(index, end), IMAP_BASE64)}-`;
                index = end;
            }
        }
        return ok(out);
    },
    decode: (text) => {
        let out = "";
        let index = 0;
        while (index < text.length) {
            const char = text[index]!;
            if (char !== "&") {
                if (char < " " || char > "~") return badChar(text, index);
                out += char;
                index++;
                continue;
            }
            const end = text.indexOf("-", index + 1);
            if (end < 0) return fail("format");
            if (end === index + 1) {
                out += "&";
                index += 2;
                continue;
            }
            const bits = decodeBits(text.slice(index + 1, end), IMAP_BASE64, null);
            if (!bits.ok) return { ok: false, failure: { ...bits.failure, at: index + 1 + (bits.failure.at ?? 0) } };
            const units = fromUtf16Units(bits.value.bytes);
            // RFC 3501 does not let Base64 stand for a printable ASCII character, or a shift follow a shift.
            const printable = units.ok && /[\x20-\x7e]/.test(units.value);
            const again = text[end + 1] === "&" && text[end + 2] !== "-" && end + 2 < text.length;
            if (!units.ok || !bits.value.canonical || printable || again)
                return fail("escape", { at: index, char: text.slice(index, end + 1) });
            out += units.value;
            index = end + 1;
        }
        return ok(out);
    },
};
