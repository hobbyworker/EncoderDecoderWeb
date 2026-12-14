// What an encoding is to the rest of the domain: either it writes bytes as a text and reads them back (Base64, URL
// encoding — a typed text is first made bytes in the charset chosen), or it writes a text as another text (HTML
// entities, a string's escapes). Its options are plain values; what it cannot do is a failure value.

import type { Charset, Charsets, TextSettings } from "./charsets";
import type { Result } from "./result";

/** The values of an encoding's options, by key — read against the encoding's own list (encodings.ts). */
export type OptionValues = Readonly<Record<string, string | boolean>>;

/** What an encoding is given besides the input: the charsets, and how a text is written as bytes. */
export interface Context {
    readonly charsets: Charsets;
    readonly settings: TextSettings;
    /** The charset chosen, for the encodings that name it in what they write (a MIME header, a data URI). */
    readonly charset: Charset;
    /** What is encoded came as bytes (a file, a step's bytes) — not typed. */
    readonly fromBytes: boolean;
    /** The type of the bytes encoded, when it is known (a file's, or found from its first bytes). */
    readonly mime: string | null;
}

/** Bytes read back, with what the encoding itself says of them. */
export interface DecodedBytes {
    readonly bytes: Uint8Array;
    /** The charset the encoded text names for them (`=?EUC-KR?…`, `UTF-8''…`), as written. */
    readonly charset?: string;
    /** The type the encoded text names for them (a data URI's). */
    readonly mime?: string;
    /** Bech32's human-readable part. */
    readonly hrp?: string;
    /** The witness version a Bitcoin address starts with. */
    readonly witness?: number;
}

/** An encoding of bytes: it writes them as a text, and reads them back. */
export interface BytesCodec {
    readonly kind: "bytes";
    encode(bytes: Uint8Array, options: OptionValues, context: Context): Result<string>;
    decode(text: string, options: OptionValues, context: Context): Result<DecodedBytes>;
}

/** An encoding of a text as another text. */
export interface TextCodec {
    readonly kind: "text";
    encode(text: string, options: OptionValues, context: Context): Result<string>;
    decode(text: string, options: OptionValues, context: Context): Result<string>;
}

/** A compression: bytes to bytes, done by the browser (compression.ts). */
export interface CompressionCodec {
    readonly kind: "compression";
    readonly format: CompressionFormat;
}

export type CompressionFormat = "gzip" | "deflate" | "deflate-raw" | "brotli" | "zstd";

export type Codec = BytesCodec | TextCodec | CompressionCodec;

/** The flag `key` of `options`. */
export const flag = (options: OptionValues, key: string): boolean => options[key] === true;

/** The choice or text `key` of `options`. */
export const value = (options: OptionValues, key: string): string => {
    const found = options[key];
    return typeof found === "string" ? found : "";
};
