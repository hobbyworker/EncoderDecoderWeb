// The encodings — what each is, in which group it is shown and which options it has. This is what the page needs to
// know of them; how each encodes and decodes is in codecs/, which only the conversion (convert.ts) reads.

/** An option of an encoding: a switch, one of some values, or a short text. */
export type OptionSpec =
    | { readonly key: string; readonly kind: "flag"; readonly initial: boolean; readonly decode?: true }
    | {
          readonly key: string;
          readonly kind: "choice";
          readonly choices: readonly string[];
          readonly initial: string;
          readonly decode?: true;
      }
    | {
          readonly key: string;
          readonly kind: "text";
          readonly initial: string;
          readonly max: number;
          readonly decode?: true;
      };

/** What an encoding works on: bytes (a typed text first made bytes in a charset), a text, or bytes to bytes. */
export type EncodingKind = "bytes" | "text" | "compression";

export const GROUPS = ["base", "notation", "web", "escape", "mail", "compression"] as const;
export type GroupId = (typeof GROUPS)[number];

const flag = (key: string, initial: boolean): OptionSpec => ({ key, kind: "flag", initial });
const choice = (key: string, choices: readonly string[], initial = choices[0]!): OptionSpec => ({
    key,
    kind: "choice",
    choices,
    initial,
});
const text = (key: string, initial: string, max: number): OptionSpec => ({ key, kind: "text", initial, max });

const PADDING_ON = [flag("padding", true)];
const SEPARATED = [choice("separator", ["space", "none"])];

/** Every encoding, in the order shown. */
export const ENCODINGS = [
    // Base64 and its kin: bytes as letters.
    {
        id: "base64",
        group: "base",
        kind: "bytes",
        options: [flag("padding", true), choice("wrap", ["none", "mime", "pem"])],
    },
    { id: "base64url", group: "base", kind: "bytes", options: [flag("padding", false)] },
    { id: "base32", group: "base", kind: "bytes", options: PADDING_ON },
    { id: "base32hex", group: "base", kind: "bytes", options: PADDING_ON },
    { id: "base32-crockford", group: "base", kind: "bytes", options: [] },
    { id: "zbase32", group: "base", kind: "bytes", options: [] },
    { id: "base45", group: "base", kind: "bytes", options: [] },
    {
        id: "base58",
        group: "base",
        kind: "bytes",
        options: [{ ...choice("alphabet", ["bitcoin", "flickr", "ripple"]), decode: true }],
    },
    { id: "base58check", group: "base", kind: "bytes", options: [] },
    { id: "base36", group: "base", kind: "bytes", options: [choice("case", ["lower", "upper"])] },
    { id: "base62", group: "base", kind: "bytes", options: [] },
    { id: "ascii85", group: "base", kind: "bytes", options: [flag("delimiters", true)] },
    { id: "z85", group: "base", kind: "bytes", options: [] },
    { id: "base85", group: "base", kind: "bytes", options: [] },
    { id: "base91", group: "base", kind: "bytes", options: [] },
    { id: "bech32", group: "base", kind: "bytes", options: [text("hrp", "data", 83)] },
    { id: "bech32m", group: "base", kind: "bytes", options: [text("hrp", "data", 83)] },
    { id: "uuencode", group: "base", kind: "bytes", options: [flag("header", true), text("name", "data", 64)] },
    { id: "xxencode", group: "base", kind: "bytes", options: [flag("header", true), text("name", "data", 64)] },
    {
        id: "base-custom",
        group: "base",
        kind: "bytes",
        options: [{ ...text("alphabet", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", 256), decode: true }],
    },
    // Bytes as numbers, and a text's code points.
    {
        id: "hex",
        group: "notation",
        kind: "bytes",
        options: [choice("case", ["lower", "upper"]), choice("separator", ["none", "space", "colon", "0x", "\\x"])],
    },
    { id: "hexdump", group: "notation", kind: "bytes", options: [] },
    { id: "binary", group: "notation", kind: "bytes", options: SEPARATED },
    { id: "octal", group: "notation", kind: "bytes", options: SEPARATED },
    { id: "decimal", group: "notation", kind: "bytes", options: [choice("separator", ["space", "comma", "none"])] },
    { id: "codepoints", group: "notation", kind: "text", options: [choice("case", ["upper", "lower"])] },
    { id: "decimal-codepoints", group: "notation", kind: "text", options: [flag("comma", false)] },
    // Addresses and the web.
    { id: "url", group: "web", kind: "bytes", options: [] },
    { id: "url-reserved", group: "web", kind: "bytes", options: [] },
    { id: "url-all", group: "web", kind: "bytes", options: [] },
    { id: "form", group: "web", kind: "bytes", options: [] },
    { id: "query", group: "web", kind: "text", options: [] },
    {
        id: "html",
        group: "web",
        kind: "text",
        options: [choice("range", ["special", "nonascii", "all"]), choice("form", ["named", "decimal", "hex"])],
    },
    {
        id: "xml",
        group: "web",
        kind: "text",
        options: [choice("range", ["special", "nonascii"]), choice("form", ["hex", "decimal"])],
    },
    { id: "punycode", group: "web", kind: "text", options: [] },
    { id: "idna", group: "web", kind: "text", options: [] },
    { id: "data-uri", group: "web", kind: "bytes", options: [flag("base64", true), text("mime", "", 100)] },
    { id: "basic-auth", group: "web", kind: "bytes", options: [flag("prefix", true)] },
    { id: "rfc8187", group: "web", kind: "bytes", options: [text("language", "", 35)] },
    { id: "rfc2231", group: "web", kind: "bytes", options: [text("name", "filename", 40)] },
    // A text as a string of a language's source.
    { id: "json", group: "escape", kind: "text", options: [flag("ascii", false), flag("quotes", false)] },
    { id: "javascript", group: "escape", kind: "text", options: [flag("short", false), flag("braces", false)] },
    { id: "python", group: "escape", kind: "text", options: [] },
    { id: "python-bytes", group: "escape", kind: "bytes", options: [flag("prefix", true)] },
    { id: "java", group: "escape", kind: "text", options: [] },
    { id: "properties", group: "escape", kind: "text", options: [] },
    { id: "c", group: "escape", kind: "bytes", options: [choice("form", ["hex", "octal"]), flag("quotes", false)] },
    { id: "css", group: "escape", kind: "text", options: [] },
    { id: "percent-u", group: "escape", kind: "text", options: [] },
    { id: "regex", group: "escape", kind: "text", options: [] },
    { id: "shell", group: "escape", kind: "text", options: [] },
    { id: "sql", group: "escape", kind: "text", options: [flag("quotes", true)] },
    { id: "csv", group: "escape", kind: "text", options: [flag("always", false)] },
    // Mail.
    { id: "quoted-printable", group: "mail", kind: "bytes", options: [flag("binary", false)] },
    { id: "mime-header", group: "mail", kind: "text", options: [choice("encoding", ["b", "q"])] },
    { id: "utf7", group: "mail", kind: "text", options: [flag("direct", true)] },
    { id: "imap-utf7", group: "mail", kind: "text", options: [] },
    // Compression, done by the browser.
    { id: "gzip", group: "compression", kind: "compression", options: [] },
    { id: "deflate", group: "compression", kind: "compression", options: [] },
    { id: "deflate-raw", group: "compression", kind: "compression", options: [] },
    { id: "brotli", group: "compression", kind: "compression", options: [] },
] as const satisfies readonly {
    readonly id: string;
    readonly group: GroupId;
    readonly kind: EncodingKind;
    readonly options: readonly OptionSpec[];
}[];

export type EncodingId = (typeof ENCODINGS)[number]["id"];

export interface Encoding {
    readonly id: EncodingId;
    readonly group: GroupId;
    readonly kind: EncodingKind;
    readonly options: readonly OptionSpec[];
}

const BY_ID: ReadonlyMap<string, Encoding> = new Map(ENCODINGS.map((each) => [each.id, each]));
const ORDER: ReadonlyMap<string, number> = new Map(ENCODINGS.map((each, index) => [each.id, index]));

export function isEncodingId(value: string): value is EncodingId {
    return BY_ID.has(value);
}

export function encoding(id: EncodingId): Encoding {
    return BY_ID.get(id)!;
}

/** `ids` in the order the encodings are shown, each once. */
export function inOrder(ids: readonly EncodingId[]): EncodingId[] {
    return [...new Set(ids)].sort((a, b) => ORDER.get(a)! - ORDER.get(b)!);
}

/** The encodings turned on at first. */
export const DEFAULT_ENCODINGS: readonly EncodingId[] = ["base64", "base64url", "hex", "url", "html", "javascript"];

/** An encoding's options with every value read against its list: a value it does not have gives way to the first one. */
export function readOptions(
    id: EncodingId,
    given: Readonly<Record<string, unknown>> = {},
): Record<string, string | boolean> {
    const out: Record<string, string | boolean> = {};
    for (const spec of encoding(id).options) {
        const found = given[spec.key];
        if (spec.kind === "flag") out[spec.key] = typeof found === "boolean" ? found : spec.initial;
        else if (spec.kind === "choice")
            out[spec.key] = typeof found === "string" && spec.choices.includes(found) ? found : spec.initial;
        else out[spec.key] = typeof found === "string" ? found.slice(0, spec.max) : spec.initial;
    }
    return out;
}
