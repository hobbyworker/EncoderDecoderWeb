// Each encoding's way of encoding and decoding, by its id. Only the conversion reads this — the page knows the
// encodings by encodings.ts alone, and the conversion runs where it does not stop the page.

import type { Codec } from "../codec";
import type { EncodingId } from "../encodings";
import { bech32, bech32m } from "./bech32";
import {
    c,
    css,
    csv,
    java,
    javascript,
    json,
    percentU,
    properties,
    python,
    pythonBytes,
    regex,
    shell,
    sql,
} from "./escapes";
import { ascii85, base45, base85, base91, z85 } from "./groups";
import { imapUtf7, mimeHeader, quotedPrintable, utf7 } from "./mail";
import { html, xml } from "./markup";
import { binary, codepoints, decimal, decimalCodepoints, hex, hexdump, octal } from "./notation";
import { basicAuth, dataUri, form, query, rfc2231, rfc8187, url, urlAll, urlReserved } from "./percent";
import { idna, punycode } from "./punycode";
import { base36, base58, base58check, base62, baseCustom } from "./radix";
import { base32, base32hex, base64, base64url, crockford, zbase32 } from "./rfc4648";
import { uuencode, xxencode } from "./uu";

export const CODECS: Readonly<Record<EncodingId, Codec>> = {
    base64,
    base64url,
    base32,
    base32hex,
    "base32-crockford": crockford,
    zbase32,
    base45,
    base58,
    base58check,
    base36,
    base62,
    ascii85,
    z85,
    base85,
    base91,
    bech32,
    bech32m,
    uuencode,
    xxencode,
    "base-custom": baseCustom,
    hex,
    hexdump,
    binary,
    octal,
    decimal,
    codepoints,
    "decimal-codepoints": decimalCodepoints,
    url,
    "url-reserved": urlReserved,
    "url-all": urlAll,
    form,
    query,
    html,
    xml,
    punycode,
    idna,
    "data-uri": dataUri,
    "basic-auth": basicAuth,
    rfc8187,
    rfc2231,
    json,
    javascript,
    python,
    "python-bytes": pythonBytes,
    java,
    properties,
    c,
    css,
    "percent-u": percentU,
    regex,
    shell,
    sql,
    csv,
    "quoted-printable": quotedPrintable,
    "mime-header": mimeHeader,
    utf7,
    "imap-utf7": imapUtf7,
    gzip: { kind: "compression", format: "gzip" },
    deflate: { kind: "compression", format: "deflate" },
    "deflate-raw": { kind: "compression", format: "deflate-raw" },
    brotli: { kind: "compression", format: "brotli" },
};
