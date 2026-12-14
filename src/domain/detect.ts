// Finding out what a pasted value is encoded with. Many values read in several encodings — `48656c6c6f21` is
// hexadecimal and Base64 alike — so each reading gets a score: how much the input has that encoding's marks, times how
// much what comes out looks like something (a readable text, a known kind of file). The readings are shown best first;
// the page decides how many.

import type { EncodingId } from "./encodings";
import { sniff } from "./sniff";

const has = (pattern: RegExp, text: string) => pattern.test(text);

/**
 * A `name=value&` pair: an `=` right after a name (no `=`, `&` or space before it), and an `&` after it. Read in one
 * pass — as a pattern it would read a long run without `&` again from each of its characters.
 */
function hasPair(text: string): boolean {
    const lastAmpersand = text.lastIndexOf("&");
    for (let at = 1; at < lastAmpersand; at++) if (text[at] === "=" && !/[=&\s]/.test(text[at - 1]!)) return true;
    return false;
}

/** Only Base64's letters, perhaps over lines, with at most two `=` at the end. */
const BASE64_BODY = /^[A-Za-z0-9+/\s]+={0,2}\s*$/;
const BASE64URL_BODY = /^[A-Za-z0-9_\-\s]+={0,2}\s*$/;
/** Only hexadecimal digits — a value that reads as hexadecimal is most likely hexadecimal. */
const ONLY_HEX = /^[0-9a-fA-F\s]+$/;
const lettersOf = (text: string) => text.replace(/[\s=]/g, "");
const PERCENT = /%[0-9a-fA-F]{2}/;

/**
 * The marks of percent-encoding: none without a `%XX`; few with spaces between the words, which an encoder escapes (a
 * value that only has a `%` here and there among them is likely something else); `plus` with a `+` and no space —
 * a form's encoder writes a space so — and `full` otherwise.
 */
function percentMarks(text: string, full: number, plus: number): number {
    if (!has(PERCENT, text)) return 0;
    if (has(/\S\s+\S/, text)) return 0.3;
    return text.includes("+") ? plus : full;
}

/**
 * How much `text` has the marks of encoding `id`, from 0 to 1 — judged before decoding, from the input alone. `bytes`
 * says the input came as bytes (a file, or a step's bytes), and holds them for the compressions.
 */
export function looks(id: EncodingId, text: string, bytes: Uint8Array | null): number {
    const t = text.trim();
    const letters = lettersOf(t);
    switch (id) {
        case "base64": {
            if (/^-----BEGIN /.test(t)) return 0.97;
            if (!BASE64_BODY.test(t)) return 0;
            if (ONLY_HEX.test(t) && letters.length % 2 === 0) return 0.25;
            const padded = t.endsWith("=") || letters.length % 4 === 0;
            let score = padded ? 0.8 : 0.65;
            if (has(/[+/]/, t)) score += 0.1;
            if (/^[A-Za-z]+$/.test(t) && t.length < 16) score -= 0.4;
            return Math.max(score, 0.05);
        }
        case "base64url": {
            if (!BASE64URL_BODY.test(t)) return 0;
            if (ONLY_HEX.test(t) && letters.length % 2 === 0) return 0.2;
            let score = has(/[-_]/, t) ? 0.85 : 0.6;
            if (/^[A-Za-z]+$/.test(t) && t.length < 16) score -= 0.4;
            return Math.max(score, 0.05);
        }
        case "base32":
            return /^[A-Z2-7]+=*$/.test(letters + (t.endsWith("=") ? "=" : ""))
                ? letters.length % 8 === 0 || t.endsWith("=")
                    ? 0.8
                    : 0.5
                : /^[a-z2-7]+=*$/.test(t)
                  ? 0.35
                  : 0.15;
        case "base32hex":
            return 0.3;
        case "base32-crockford":
            return 0.2;
        case "zbase32":
            return 0.15;
        case "base45":
            return has(/^HC1:/, t) ? 0.6 : has(/[ $%*+\-./:]/, t) && /^[0-9A-Z $%*+\-./:]+$/.test(t) ? 0.35 : 0.15;
        case "base58":
            return t.length >= 20 ? 0.35 : 0.15;
        case "base58check":
            // It read, so its checksum matched.
            return 0.95;
        case "base36":
        case "base62":
            return 0.08;
        case "base-custom":
            return 0.03;
        case "ascii85":
            return t.startsWith("<~") ? 0.97 : 0.15;
        case "z85":
            return 0.2;
        case "base85":
            return 0.12;
        case "base91":
            return 0.1;
        case "bech32":
        case "bech32m":
            return 0.98;
        case "uuencode":
            return has(/^begin \d{3} /m, t) ? 0.97 : has(/^M.{60}$/m, t) ? 0.7 : 0.15;
        case "xxencode":
            return has(/^begin \d{3} /m, t) ? 0.9 : has(/^h.{60}$/m, t) ? 0.6 : 0.1;
        case "hex":
            if (has(/0x[0-9a-fA-F]{2}|\\x[0-9a-fA-F]{2}/, t)) return 0.95;
            if (has(/^([0-9a-fA-F]{2}[:\- ])+[0-9a-fA-F]{2}$/, t)) return 0.95;
            if (ONLY_HEX.test(t)) return letters.length >= 4 ? 0.85 : 0.4;
            return 0.3;
        case "hexdump":
            return 0.97;
        case "binary":
            return /^[01]{8}(\s+[01]{8})*$/.test(t) ? 0.97 : /^[01\s]+$/.test(t) ? 0.7 : 0.1;
        case "octal":
            return /^[0-7]{3}(\s+[0-7]{3})+$/.test(t) ? 0.6 : 0.15;
        case "decimal":
            return /^\d{1,3}([\s,]+\d{1,3})+$/.test(t) ? 0.55 : 0.15;
        case "codepoints":
            return has(/[Uu]\+[0-9a-fA-F]{4}/, t) ? 0.97 : 0;
        case "decimal-codepoints":
            return /^\d+([\s,]+\d+)*$/.test(t) && t.split(/[\s,]+/).some((each) => Number(each) > 255) ? 0.5 : 0.2;
        case "url":
            return percentMarks(t, 0.9, 0.7);
        case "url-reserved":
            return percentMarks(t, 0.85, 0.85);
        case "url-all":
            return percentMarks(t, 0.8, 0.6);
        case "form":
            // A form's encoder leaves letters, digits and *-._ as they are and writes a space as +; anything else is
            // escaped, so a value with other characters was not written by one.
            if (!/^[A-Za-z0-9*\-._+%]+$/.test(t)) return 0.1;
            return has(PERCENT, t) && t.includes("+") ? 0.88 : has(PERCENT, t) ? 0.5 : t.includes("+") ? 0.4 : 0.3;
        case "query":
            // A query string has no space in a line — an encoder writes one as + or %20 — so words with spaces between
            // them are a sentence that happens to have = and & in it.
            if (has(/\S[ \t]+\S/, t)) return has(/=/, t) ? 0.3 : 0;
            return hasPair(t) || has(/^\?|^https?:\/\/[^?]*\?/, t) ? 0.8 : has(/=/, t) ? 0.3 : 0;
        case "html":
            return has(/&(?:#\d+|#[xX][0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);/, t) ? 0.9 : 0;
        case "xml":
            return has(/&(?:#\d+|#[xX][0-9a-fA-F]+|amp|lt|gt|quot|apos);/, t) ? 0.85 : 0;
        case "punycode":
            // Almost any run of letters reads as Punycode; a label of a domain name comes with xn-- (idna).
            return 0.12;
        case "idna":
            return has(/(^|\.)xn--/i, t) ? 0.97 : 0;
        case "data-uri":
            return 0.99;
        case "basic-auth":
            return has(/^(authorization\s*:\s*)?basic\s+/i, t) ? 0.97 : 0.1;
        case "rfc8187":
            return has(/^([\w!#$&+.^`|~-]+\*=)?[\w!#$&+.^`|~-]+'[\w-]*'/, t) ? 0.95 : 0;
        case "rfc2231":
            return 0.95;
        case "json":
            return has(/\\u[0-9a-fA-F]{4}|\\["\\/bfnrt]/, t) ? 0.85 : t.startsWith('"') ? 0.5 : 0.1;
        case "javascript":
            return has(/\\u\{[0-9a-fA-F]+\}|\\x[0-9a-fA-F]{2}/, t)
                ? 0.88
                : has(/\\u[0-9a-fA-F]{4}|\\[nrt'"]/, t)
                  ? 0.8
                  : 0.1;
        case "python":
            return has(/\\U[0-9a-fA-F]{8}|\\x[0-9a-fA-F]{2}|\\u[0-9a-fA-F]{4}/, t) ? 0.75 : 0.1;
        case "python-bytes":
            return has(/^[bB]['"]/, t) ? 0.95 : has(/\\x[0-9a-fA-F]{2}/, t) ? 0.7 : 0.1;
        case "java":
            return has(/\\u[0-9a-fA-F]{4}/, t) ? 0.75 : 0.1;
        case "properties":
            return has(/\\u[0-9a-fA-F]{4}/, t) ? 0.7 : 0;
        case "c":
            return has(/\\x[0-9a-fA-F]{2}|\\[0-7]{3}/, t) ? 0.72 : 0.1;
        case "css":
            return has(/\\[0-9a-fA-F]{2,6}\s/, t) ? 0.75 : 0.05;
        case "percent-u":
            if (has(/%u[0-9a-fA-F]{4}/, t)) return 0.95;
            // A % that starts no escape: escape() never writes one, it only reads past it.
            if (has(/%(?![0-9a-fA-F]{2}|u[0-9a-fA-F]{4})/, t)) return 0.15;
            return percentMarks(t, 0.5, 0.5);
        case "regex":
            return has(/\\[.*+?()[\]{}|^$/]/, t) ? 0.4 : 0;
        case "shell":
            return has(/^'.*'$|'"'"'|\$'/s, t) ? 0.5 : 0.05;
        case "sql":
            return has(/^[NnEe]?'.*'$/s, t) ? 0.45 : 0.05;
        case "csv":
            return has(/^".*"$/s, t) ? 0.45 : 0;
        case "quoted-printable":
            return has(/=\r?\n/, text) ? 0.9 : has(/=[0-9A-F]{2}/, t) ? 0.8 : 0;
        case "mime-header":
            return 0.99;
        case "utf7":
            return has(/\+[A-Za-z0-9+/]{2,}-?/, t) ? 0.6 : 0;
        case "imap-utf7":
            return has(/&[A-Za-z0-9+,]{2,}-/, t) ? 0.7 : 0;
        case "gzip":
            return bytes && bytes[0] === 0x1f && bytes[1] === 0x8b ? 0.99 : 0.1;
        case "deflate":
            return 0.9;
        case "deflate-raw":
            return 0.35;
        case "brotli":
            return 0.3;
    }
}

/** How much a text looks like something someone wrote: the share of its characters that are not controls or broken. */
export function readable(text: string): number {
    if (text.length === 0) return 0.1;
    let good = 0;
    let all = 0;
    for (const char of text) {
        all++;
        const code = char.codePointAt(0)!;
        const control =
            (code < 0x20 && code !== 0x09 && code !== 0x0a && code !== 0x0d) || (code >= 0x7f && code < 0xa0);
        const broken = code === 0xfffd || (code >= 0xd800 && code <= 0xdfff) || (code >= 0xe000 && code <= 0xf8ff);
        if (!control && !broken) good++;
    }
    const share = good / all;
    return share * share;
}

/** How much bytes that are not a text look like something: a known kind of file, or just bytes. */
export function bytesWorth(bytes: Uint8Array): number {
    return sniff(bytes) ? 0.9 : bytes.length === 0 ? 0.1 : 0.3;
}
