// Charsets: how a text becomes the bytes an encoding of bytes writes, and how bytes read back become a text. The Unicode
// ones and Latin-1 are written here; the older ones (EUC-KR, Shift_JIS …) are the browser's, behind a port — a browser
// reads every one of them, and the tables to write them are made from its reading.

import { fromLatin1, fromUtf16, fromUtf32, fromUtf8, latin1, utf16, utf32, utf8, concat, ascii } from "./bytes";
import { ok, type Result } from "./result";

/** A charset, by the name a MIME header gives it. */
export interface Charset {
    readonly id: CharsetId;
    /** As a MIME header (RFC 2047, RFC 2231) names it. */
    readonly label: string;
    /** It is one of Unicode's — a byte order mark can be written for it. */
    readonly unicode: boolean;
}

export const CHARSETS = [
    { id: "utf-8", label: "UTF-8", unicode: true },
    { id: "utf-16le", label: "UTF-16LE", unicode: true },
    { id: "utf-16be", label: "UTF-16BE", unicode: true },
    { id: "utf-32le", label: "UTF-32LE", unicode: true },
    { id: "utf-32be", label: "UTF-32BE", unicode: true },
    { id: "us-ascii", label: "US-ASCII", unicode: false },
    { id: "iso-8859-1", label: "ISO-8859-1", unicode: false },
    { id: "euc-kr", label: "EUC-KR", unicode: false },
    { id: "shift_jis", label: "Shift_JIS", unicode: false },
    { id: "euc-jp", label: "EUC-JP", unicode: false },
    { id: "gbk", label: "GBK", unicode: false },
    { id: "gb18030", label: "GB18030", unicode: false },
    { id: "big5", label: "Big5", unicode: false },
    { id: "windows-1252", label: "windows-1252", unicode: false },
    { id: "windows-1250", label: "windows-1250", unicode: false },
    { id: "windows-1251", label: "windows-1251", unicode: false },
    { id: "windows-1253", label: "windows-1253", unicode: false },
    { id: "windows-1254", label: "windows-1254", unicode: false },
    { id: "windows-1255", label: "windows-1255", unicode: false },
    { id: "windows-1256", label: "windows-1256", unicode: false },
    { id: "windows-1257", label: "windows-1257", unicode: false },
    { id: "windows-1258", label: "windows-1258", unicode: false },
    { id: "windows-874", label: "windows-874", unicode: false },
    { id: "koi8-r", label: "KOI8-R", unicode: false },
    { id: "koi8-u", label: "KOI8-U", unicode: false },
    { id: "iso-8859-2", label: "ISO-8859-2", unicode: false },
    { id: "iso-8859-5", label: "ISO-8859-5", unicode: false },
    { id: "iso-8859-7", label: "ISO-8859-7", unicode: false },
    { id: "iso-8859-15", label: "ISO-8859-15", unicode: false },
    { id: "ibm866", label: "IBM866", unicode: false },
] as const satisfies readonly { id: string; label: string; unicode: boolean }[];

export type CharsetId = (typeof CHARSETS)[number]["id"];

/** The charsets the browser converts — every one but Unicode's, Latin-1 and ASCII. */
export type LegacyCharsetId = Exclude<
    CharsetId,
    "utf-8" | "utf-16le" | "utf-16be" | "utf-32le" | "utf-32be" | "iso-8859-1" | "us-ascii"
>;

export const DEFAULT_CHARSET: CharsetId = "utf-8";

const BY_ID: ReadonlyMap<string, Charset> = new Map(CHARSETS.map((each) => [each.id, each]));

export function isCharsetId(value: string): value is CharsetId {
    return BY_ID.has(value);
}

export function charset(id: CharsetId): Charset {
    return BY_ID.get(id)!;
}

/** The port to the browser's charsets — the older ones, and any a MIME header names. */
export interface LegacyCharsets {
    /** `text` in `charset`, or a failure at the first character it cannot write. */
    encode(text: string, charset: LegacyCharsetId): Result<Uint8Array>;
    /** The text `bytes` are in `charset`, or a failure if they are not one. */
    decode(bytes: Uint8Array, charset: LegacyCharsetId): Result<string>;
    /** The text `bytes` are in the charset a header names (`ks_c_5601-1987`, `cp1252` …), or a failure. */
    decodeLabelled(bytes: Uint8Array, label: string): Result<string>;
}

/** How a typed text becomes bytes. */
export interface TextSettings {
    readonly charset: CharsetId;
    /** Write a byte order mark first — Unicode's charsets only. */
    readonly bom: boolean;
    /** Every line break written as CR LF — as mail and Windows write them — or LF. */
    readonly lineEnding: LineEnding;
}

export type LineEnding = "lf" | "crlf";

/** The byte order marks, by charset. */
const BOMS: Partial<Record<CharsetId, readonly number[]>> = {
    "utf-8": [0xef, 0xbb, 0xbf],
    "utf-16le": [0xff, 0xfe],
    "utf-16be": [0xfe, 0xff],
    "utf-32le": [0xff, 0xfe, 0x00, 0x00],
    "utf-32be": [0x00, 0x00, 0xfe, 0xff],
};

/** Every line break of `text` — CR LF, CR or LF — written as `ending`. */
export function withLineEnding(text: string, ending: LineEnding): string {
    return text.replace(/\r\n|\r|\n/g, ending === "crlf" ? "\r\n" : "\n");
}

/** Texts to bytes and back, in any charset. */
export class Charsets {
    readonly #legacy: LegacyCharsets;

    constructor(legacy: LegacyCharsets) {
        this.#legacy = legacy;
    }

    /** `text` in `id`, without a byte order mark. */
    encode(text: string, id: CharsetId): Result<Uint8Array> {
        switch (id) {
            case "utf-8":
                return ok(utf8(text));
            case "utf-16le":
                return ok(utf16(text, true));
            case "utf-16be":
                return ok(utf16(text, false));
            case "utf-32le":
                return ok(utf32(text, true));
            case "utf-32be":
                return ok(utf32(text, false));
            case "iso-8859-1":
                return latin1(text);
            case "us-ascii":
                return ascii(text);
            default:
                return this.#legacy.encode(text, id);
        }
    }

    /** The text `bytes` are in `id` — a byte order mark of that charset first is left out. */
    decode(bytes: Uint8Array, id: CharsetId): Result<string> {
        const bom = BOMS[id];
        const body =
            bom && bom.length <= bytes.length && bom.every((byte, index) => bytes[index] === byte)
                ? bytes.subarray(bom.length)
                : bytes;
        switch (id) {
            case "utf-8":
                return fromUtf8(body);
            case "utf-16le":
                return fromUtf16(body, true);
            case "utf-16be":
                return fromUtf16(body, false);
            case "utf-32le":
                return fromUtf32(body, true);
            case "utf-32be":
                return fromUtf32(body, false);
            case "iso-8859-1":
                return ok(fromLatin1(body));
            case "us-ascii": {
                const high = body.findIndex((byte) => byte > 0x7f);
                return high < 0 ? ok(fromLatin1(body)) : { ok: false, failure: { reason: "not-text", at: high } };
            }
            default:
                return this.#legacy.decode(body, id);
        }
    }

    /** The text `bytes` are in the charset a header names, as headers write it. */
    decodeLabelled(bytes: Uint8Array, label: string): Result<string> {
        const id = charsetOfLabel(label);
        return id === null ? this.#legacy.decodeLabelled(bytes, label) : this.decode(bytes, id);
    }

    /** The bytes a typed text is written as. */
    textBytes(text: string, settings: TextSettings): Result<Uint8Array> {
        const written = this.encode(withLineEnding(text, settings.lineEnding), settings.charset);
        if (!written.ok) return written;
        const bom = settings.bom ? BOMS[settings.charset] : undefined;
        return ok(bom ? concat([Uint8Array.from(bom), written.value]) : written.value);
    }
}

/** The charset of ours a header's label names, the way the WHATWG Encoding standard reads labels; null for others. */
export function charsetOfLabel(label: string): CharsetId | null {
    const name = label.trim().toLowerCase();
    switch (name) {
        case "utf-8":
        case "utf8":
        case "unicode-1-1-utf-8":
            return "utf-8";
        case "utf-16le":
        case "utf-16":
            return "utf-16le";
        case "utf-16be":
            return "utf-16be";
        case "utf-32le":
        case "utf-32":
            return "utf-32le";
        case "utf-32be":
            return "utf-32be";
        default:
            return null;
    }
}
