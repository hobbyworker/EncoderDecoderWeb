// Percent-encoding (RFC 3986) and what is built on it: a URL's component as encodeURIComponent writes it, a whole URL as
// encodeURI does, every byte; a form's fields (WHATWG URL's application/x-www-form-urlencoded, a space as `+`); a query
// string read as its fields; a data URI (RFC 2397), a header's parameter with its charset (RFC 8187, and RFC 2231's
// sections). Bytes are those of the charset chosen — an old site's EUC-KR addresses among them.

import { flag, value, type BytesCodec, type Context, type DecodedBytes, type TextCodec } from "../codec";
import { concat, hexValue } from "../bytes";
import { fail, moved, ok, type Result } from "../result";
import { BASE64 } from "./rfc4648";
import { decodeBits, encodeBits } from "./bits";

/** A set of ASCII characters left as they are, by their codes. */
type Kept = (code: number) => boolean;

const isAlnum = (code: number) =>
    (code >= 0x30 && code <= 0x39) || (code >= 0x41 && code <= 0x5a) || (code >= 0x61 && code <= 0x7a);
const among = (chars: string): Kept => {
    const codes = new Set(Array.from(chars, (char) => char.charCodeAt(0)));
    return (code) => isAlnum(code) || codes.has(code);
};

/** What encodeURIComponent leaves: letters, digits and `-_.!~*'()`. */
export const COMPONENT = among("-_.!~*'()");
/** What encodeURI leaves: those and the reserved characters that shape an address. */
export const RESERVED = among("-_.!~*'();/?:@&=+$,#");
/** What the form serializer leaves: letters, digits and `*-._` (a space becomes `+`). */
export const FORM = among("*-._");
/** RFC 8187's attr-char. */
export const ATTR = among("!#$&+-.^_`|~");
const NOTHING: Kept = () => false;

const HEX = "0123456789ABCDEF";

/** `bytes` with each byte not kept written as `%XX`; with `plus`, a space as `+`. */
export function percentEncode(bytes: Uint8Array, kept: Kept, plus = false): string {
    let out = "";
    for (const byte of bytes) {
        if (plus && byte === 0x20) out += "+";
        else if (byte < 0x80 && kept(byte)) out += String.fromCharCode(byte);
        else out += "%" + HEX[byte >> 4]! + HEX[byte & 15]!;
    }
    return out;
}

/**
 * The bytes `text` stands for: each `%XX` a byte, `+` a space when `plus`, any other character its bytes in the charset
 * chosen. A `%` without two hexadecimal digits after it is a failure where it is.
 */
export function percentDecode(text: string, context: Context, plus = false): Result<Uint8Array> {
    const parts: Uint8Array[] = [];
    let plain = "";
    let start = 0;
    const flushPlain = (): Result<null> => {
        if (plain === "") return ok(null);
        const written = context.charsets.encode(plain, context.settings.charset);
        if (!written.ok) return moved(written.failure, start);
        parts.push(written.value);
        plain = "";
        return ok(null);
    };
    const bytes: number[] = [];
    const flushBytes = () => {
        if (bytes.length > 0) parts.push(Uint8Array.from(bytes.splice(0)));
    };
    for (let index = 0; index < text.length; index++) {
        const char = text[index]!;
        if (char === "%") {
            const high = hexValue(text.charCodeAt(index + 1));
            const low = hexValue(text.charCodeAt(index + 2));
            if (high < 0 || low < 0) return fail("percent", { at: index });
            const done = flushPlain();
            if (!done.ok) return done;
            bytes.push((high << 4) | low);
            index += 2;
        } else if (plus && char === "+") {
            const done = flushPlain();
            if (!done.ok) return done;
            bytes.push(0x20);
        } else {
            flushBytes();
            if (plain === "") start = index;
            plain += char;
        }
    }
    flushBytes();
    const done = flushPlain();
    if (!done.ok) return done;
    return ok(concat(parts));
}

function percentCodec(kept: Kept, plus: boolean): BytesCodec {
    return {
        kind: "bytes",
        encode: (bytes) => ok(percentEncode(bytes, kept, plus)),
        decode: (text, _options, context) => {
            const read = percentDecode(text, context, plus);
            return read.ok ? ok({ bytes: read.value }) : read;
        },
    };
}

export const url = percentCodec(COMPONENT, false);
export const urlReserved = percentCodec(RESERVED, false);
export const urlAll = percentCodec(NOTHING, false);
export const form = percentCodec(FORM, true);

/** The text bytes stand for in the charset chosen. */
function asText(bytes: Uint8Array, context: Context): Result<string> {
    return context.charsets.decode(bytes, context.settings.charset);
}

export const query: TextCodec = {
    kind: "text",
    // Each line `name=value` (or a name alone) is a field, written as a form writes it, the fields joined with `&`.
    encode: (text, _options, context) => {
        const fields: string[] = [];
        for (const line of text.split(/\r\n|\r|\n/)) {
            if (line.trim() === "") continue;
            const equals = line.indexOf("=");
            const parts = equals < 0 ? [line] : [line.slice(0, equals), line.slice(equals + 1)];
            const written: string[] = [];
            for (const part of parts) {
                const bytes = context.charsets.encode(part, context.settings.charset);
                if (!bytes.ok) return bytes;
                written.push(percentEncode(bytes.value, FORM, true));
            }
            fields.push(written.join("="));
        }
        return ok(fields.join("&"));
    },
    // A query string, or a whole address: what is after `?` and before `#`. Each field on its own line, `name=value`.
    decode: (text, _options, context) => {
        let body = text.trim();
        const question = body.indexOf("?");
        if (question >= 0) body = body.slice(question + 1);
        const hash = body.indexOf("#");
        if (hash >= 0) body = body.slice(0, hash);
        if (body === "") return fail("empty");
        const lines: string[] = [];
        for (const field of body.split("&")) {
            if (field === "") continue;
            const equals = field.indexOf("=");
            const parts = equals < 0 ? [field] : [field.slice(0, equals), field.slice(equals + 1)];
            const read: string[] = [];
            for (const part of parts) {
                const bytes = percentDecode(part, context, true);
                if (!bytes.ok) return bytes;
                const shown = asText(bytes.value, context);
                if (!shown.ok) return shown;
                read.push(shown.value);
            }
            lines.push(read.join("="));
        }
        return ok(lines.join("\n"));
    },
};

/** A data URI's media type when none is given: the file's, or a text's in the charset chosen. */
function mediaType(options: Record<string, unknown>, context: Context): string {
    const given = typeof options["mime"] === "string" ? options["mime"].trim() : "";
    if (given !== "") return given;
    if (context.fromBytes) return context.mime ?? "application/octet-stream";
    return `text/plain;charset=${context.charset.label}`;
}

export const dataUri: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options, context) => {
        const type = mediaType(options, context);
        return ok(
            flag(options, "base64")
                ? `data:${type};base64,${encodeBits(bytes, BASE64, "=")}`
                : `data:${type},${percentEncode(bytes, COMPONENT)}`,
        );
    },
    // data:[<mediatype>][;base64],<data> — the media type and its charset are kept with the bytes.
    decode: (text, _options, context) => {
        const trimmed = text.trim();
        if (!/^data:/i.test(trimmed)) return fail("format");
        const comma = trimmed.indexOf(",");
        if (comma < 0) return fail("format");
        let type = trimmed.slice(5, comma).trim();
        const encoded = /;\s*base64\s*$/i.test(type);
        if (encoded) type = type.replace(/;\s*base64\s*$/i, "");
        const body = trimmed.slice(comma + 1);
        const offset = text.indexOf(trimmed) + comma + 1;
        let bytes: Uint8Array;
        if (encoded) {
            const read = decodeBits(body, BASE64, "=");
            if (!read.ok) return moved(read.failure, offset);
            bytes = read.value.bytes;
        } else {
            const read = percentDecode(body, context);
            if (!read.ok) return moved(read.failure, offset);
            bytes = read.value;
        }
        const mime = (type.split(";")[0] ?? "").trim().toLowerCase() || "text/plain";
        const charset = /;\s*charset\s*=\s*"?([^";]+)"?/i.exec(type)?.[1];
        const decoded: DecodedBytes = charset === undefined ? { bytes, mime } : { bytes, mime, charset };
        return ok(decoded);
    },
};

export const basicAuth: BytesCodec = {
    kind: "bytes",
    // `user:password` in Base64 — the charset is the one chosen; RFC 7617 names UTF-8.
    encode: (bytes, options) => {
        const written = encodeBits(bytes, BASE64, "=");
        return ok(flag(options, "prefix") ? `Basic ${written}` : written);
    },
    // With or without `Authorization:` and `Basic` in front.
    decode: (text) => {
        const match = /^\s*(?:authorization\s*:\s*)?(?:basic\s+)?/i.exec(text);
        const offset = match?.[0].length ?? 0;
        const read = decodeBits(text.slice(offset), BASE64, "=");
        if (!read.ok) return moved(read.failure, offset);
        return ok({ bytes: read.value.bytes });
    },
};

/** RFC 8187's ext-value: `charset'language'value`, the value's bytes other than attr-char as `%XX`. */
export const rfc8187: BytesCodec = {
    kind: "bytes",
    encode: (bytes, options, context) =>
        ok(`${context.charset.label}'${value(options, "language").trim()}'${percentEncode(bytes, ATTR)}`),
    // An ext-value, or a whole parameter (`filename*=UTF-8''…`).
    decode: (text, _options, context) => {
        let body = text.trim();
        const star = body.indexOf("*=");
        if (star >= 0) body = body.slice(star + 2).trim();
        body = body.replace(/;\s*$/, "");
        const match = /^([^']*)'([^']*)'(.*)$/s.exec(body);
        if (!match) return fail("format");
        const read = percentDecode(match[3]!, context);
        if (!read.ok) return read;
        return ok(match[1] ? { bytes: read.value, charset: match[1] } : { bytes: read.value });
    },
};

/** How long a section of an RFC 2231 parameter may run before it is cut into the next. */
const SECTION = 60;

export const rfc2231: BytesCodec = {
    kind: "bytes",
    // `name*=charset''value` — or, when that would make a long line, sections `name*0*=…; name*1*=…`, never cutting a %XX.
    encode: (bytes, options, context) => {
        const name = value(options, "name").trim();
        if (!/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(name)) return fail("option");
        const encoded = percentEncode(bytes, ATTR);
        const head = `${context.charset.label}''`;
        if (head.length + encoded.length <= SECTION) return ok(`${name}*=${head}${encoded}`);
        const sections: string[] = [];
        let rest = encoded;
        while (rest.length > 0) {
            let cut = Math.min(SECTION, rest.length);
            // Back off a %XX cut in two.
            const percent = rest.lastIndexOf("%", cut - 1);
            if (percent >= 0 && percent > cut - 3 && cut < rest.length) cut = percent;
            sections.push(rest.slice(0, cut));
            rest = rest.slice(cut);
        }
        const newline = context.settings.lineEnding === "crlf" ? "\r\n" : "\n";
        return ok(
            sections.map((part, index) => `${name}*${index}*=${index === 0 ? head : ""}${part}`).join(`;${newline} `),
        );
    },
    // Every section of the first parameter named, put back in order: `*N*=` sections percent-decoded, `*N=` as written.
    decode: (text, _options, context) => {
        // A name starts where no name character is before it: tried from inside a long run of them, the pattern would
        // read the run again from each of its characters.
        const pattern =
            /(?<![!#$%&'+\-.^_`|~0-9A-Za-z])([!#$%&'+\-.^_`|~0-9A-Za-z]+)\*(?:(\d+)(\*)?|)(\*?)=\s*("(?:[^"\\]|\\.)*"|[^;\s]*)/g;
        const sections: { index: number; encoded: boolean; value: string }[] = [];
        let name: string | null = null;
        for (const match of text.matchAll(pattern)) {
            if (name === null) name = match[1]!.toLowerCase();
            if (match[1]!.toLowerCase() !== name) continue;
            const numbered = match[2] !== undefined;
            const encoded = numbered ? match[3] === "*" : true;
            let written = match[5]!;
            if (written.startsWith('"')) written = written.slice(1, -1).replace(/\\(.)/g, "$1");
            sections.push({ index: numbered ? Number(match[2]) : 0, encoded, value: written });
        }
        if (sections.length === 0) return fail("format");
        sections.sort((a, b) => a.index - b.index);
        let charset: string | undefined;
        const parts: Uint8Array[] = [];
        for (const [position, section] of sections.entries()) {
            let body = section.value;
            if (position === 0 && section.encoded) {
                const match = /^([^']*)'([^']*)'(.*)$/s.exec(body);
                if (!match) return fail("format");
                charset = match[1] || undefined;
                body = match[3]!;
            }
            if (section.encoded) {
                const read = percentDecode(body, context);
                if (!read.ok) return read;
                parts.push(read.value);
            } else {
                const read = context.charsets.encode(body, "us-ascii");
                if (!read.ok) return read;
                parts.push(read.value);
            }
        }
        const bytes = concat(parts);
        return ok(charset === undefined ? { bytes } : { bytes, charset });
    },
};
