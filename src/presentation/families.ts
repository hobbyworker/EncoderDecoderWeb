// The families the encodings are explained in — those that work alike, or wrap one another, on one page. No words.

import type { EncodingId } from "$domain";

/**
 * The families the encodings are explained in — those that work alike, or wrap one another, on one page. Every
 * encoding is in one; a family is listed under the group of its first.
 */
export const FAMILIES = [
    { id: "base64", members: ["base64", "base64url", "data-uri", "basic-auth"] },
    { id: "base32", members: ["base32", "base32hex", "base32-crockford", "zbase32"] },
    { id: "radix", members: ["base58", "base58check", "base36", "base62", "base-custom"] },
    { id: "base85", members: ["ascii85", "z85", "base85", "base91", "base45"] },
    { id: "bech32", members: ["bech32", "bech32m"] },
    { id: "uu", members: ["uuencode", "xxencode"] },
    { id: "numbers", members: ["hex", "hexdump", "binary", "octal", "decimal"] },
    { id: "codepoints", members: ["codepoints", "decimal-codepoints"] },
    { id: "url", members: ["url", "url-reserved", "url-all", "form", "query", "rfc8187", "rfc2231"] },
    { id: "markup", members: ["html", "xml"] },
    { id: "punycode", members: ["punycode", "idna"] },
    {
        id: "escapes",
        members: [
            "json",
            "javascript",
            "python",
            "python-bytes",
            "java",
            "properties",
            "c",
            "css",
            "percent-u",
            "regex",
            "shell",
            "sql",
            "csv",
        ],
    },
    { id: "mail", members: ["quoted-printable", "mime-header", "utf7", "imap-utf7"] },
    { id: "compression", members: ["gzip", "deflate", "deflate-raw", "brotli"] },
] as const satisfies readonly { readonly id: string; readonly members: readonly EncodingId[] }[];

export type FamilyId = (typeof FAMILIES)[number]["id"];

export type Family = (typeof FAMILIES)[number];

/** The family `id` is in. */
export const familyOf = (id: EncodingId): Family =>
    FAMILIES.find((family) => (family.members as readonly EncodingId[]).includes(id))!;
