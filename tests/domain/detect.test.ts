// Finding the encoding of a pasted value: a text encoded with each encoding, then decoded with every one, comes back
// best first — said to be likely where the encoding leaves marks of its own, shown with the others where it leaves
// none — and a plain text is likely nothing.

import { describe, expect, it } from "vitest";
import {
    convert,
    ENCODINGS,
    HINT_SCORE,
    readings,
    type ConversionRequest,
    type EncodingId,
    type Input,
    type Reading,
} from "$domain";
import { WEAK_SCORE } from "$presentation";
import { ports, utf8 } from "../support/ports";

const ALL: readonly EncodingId[] = ENCODINGS.map((each) => each.id);

const request = (
    input: Input,
    direction: "encode" | "decode",
    encodings: readonly EncodingId[],
): ConversionRequest => ({
    input,
    direction,
    steps: [],
    encodings,
    options: {},
    settings: { charset: "utf-8", bom: false, lineEnding: "lf" },
    detect: false,
    follow: false,
});

/** `text` encoded with `id`, as a text. */
async function encoded(id: EncodingId, text: string): Promise<string> {
    const conversion = await convert(request({ kind: "text", text }, "encode", [id]), ports);
    const result = conversion!.rows[0]!.result;
    if (!result.ok || result.value.kind !== "text") throw new Error(`${id} gave no text`);
    return result.value.text;
}

/** The readings of `input`, best first. */
async function found(input: Input): Promise<readonly Reading[]> {
    const conversion = await convert(request(input, "decode", ALL), ports);
    return readings(conversion!.rows).found;
}

const textOf = (reading: Reading | undefined): string | null => {
    if (!reading?.row.result.ok) return null;
    const value = reading.row.result.value;
    return value.kind === "text" ? value.text : value.text;
};

/** The reading `id` gave, first or among those that came out the same as another. */
const isOf = (reading: Reading | undefined, id: EncodingId) => reading?.row.id === id || reading?.alike.includes(id);

const ENGLISH = "Hello, world! This is a test.";
const KOREAN = "안녕하세요, 인코딩 시험입니다.";

/** Encodings with marks of their own: read first and said to be likely. The text is one they change. */
const LIKELY: readonly (readonly [EncodingId, string])[] = [
    ["base64", ENGLISH],
    ["base64", KOREAN],
    ["base64url", "<<???>>"],
    ["base32", ENGLISH],
    ["base58check", ENGLISH],
    ["ascii85", ENGLISH],
    ["bech32", ENGLISH],
    ["uuencode", ENGLISH],
    ["hex", ENGLISH],
    ["hex", KOREAN],
    ["hexdump", ENGLISH],
    ["binary", ENGLISH],
    ["codepoints", KOREAN],
    ["url", ENGLISH],
    ["url", KOREAN],
    ["form", ENGLISH],
    ["html", "<b>Fish & Chips</b> — 5€"],
    ["xml", "<a href=\"x\">'q'</a>"],
    ["idna", "도메인.한국"],
    ["data-uri", ENGLISH],
    ["basic-auth", "user:pass"],
    ["rfc8187", KOREAN],
    ["json", 'He said "안녕"\nand left.'],
    ["javascript", KOREAN],
    ["python-bytes", KOREAN],
    ["percent-u", KOREAN],
    ["quoted-printable", KOREAN],
    ["mime-header", KOREAN],
];

/** Encodings without marks — any run of their letters reads: shown with the others, first, but not said to be likely. */
const SHOWN: readonly EncodingId[] = ["base32-crockford", "base36", "base62", "base45", "base58", "zbase32", "base91"];

describe("a text encoded, then decoded with every encoding", () => {
    it.each(LIKELY)("reads %s first, as likely (%s)", async (id, text) => {
        const value = await encoded(id, text);
        expect(value).not.toBe(text);
        const [first] = await found({ kind: "text", text: value });
        expect(isOf(first, id), `${id}: ${first?.row.id} first`).toBe(true);
        expect(textOf(first)).toBe(text);
        expect(first!.row.score).toBeGreaterThanOrEqual(HINT_SCORE);
    });

    it.each(SHOWN)("reads %s first, shown but not said to be likely", async (id) => {
        for (const text of [ENGLISH, KOREAN]) {
            const value = await encoded(id, text);
            const [first] = await found({ kind: "text", text: value });
            expect(isOf(first, id), `${id}: ${first?.row.id} first`).toBe(true);
            expect(textOf(first)).toBe(text);
            expect(first!.row.score).toBeGreaterThanOrEqual(WEAK_SCORE);
            expect(first!.row.score).toBeLessThan(HINT_SCORE);
        }
    });
});

describe("values pasted as they come", () => {
    it.each([
        ["48656c6c6f", "hex", "Hello"],
        ["deadbeef", "hex", null],
        ["SGVsbG8=", "base64", "Hello"],
        ["aGVsbG8gd29ybGQ", "base64", "hello world"],
        ["%ED%95%9C%EA%B8%80", "url", "한글"],
        ["caf%C3%A9+au+lait", "form", "café au lait"],
        ["&lt;p&gt;Tom &amp; Jerry&lt;/p&gt;", "html", "<p>Tom & Jerry</p>"],
        ["\\uD55C\\uAE00", "json", "한글"],
        ["=?UTF-8?B?7ZWc6riA?=", "mime-header", "한글"],
        ["xn--bj0bj06e.xn--3e0b707e", "idna", "한글.한국"],
        ["U+D55C U+AE00", "codepoints", "한글"],
        ["01001000 01101001", "binary", "Hi"],
        ["Basic dXNlcjpwYXNz", "basic-auth", "user:pass"],
        ['<~87cURD]i,"Ebo80~>', "ascii85", "Hello World!"],
    ] as const)("reads %s as %s", async (text, id, original) => {
        const [first] = await found({ kind: "text", text });
        expect(isOf(first, id), `${first?.row.id} first`).toBe(true);
        // Bytes that are no text (null) are read first, but they look like nothing in particular.
        if (original === null) expect(first!.row.score).toBeLessThan(HINT_SCORE);
        else {
            expect(textOf(first)).toBe(original);
            expect(first!.row.score).toBeGreaterThanOrEqual(HINT_SCORE);
        }
    });

    it.each([
        "Just some words, nothing encoded.",
        "회의는 내일 오후 3시입니다.",
        "hello",
        // A sentence with = and & in it is no query string: one has no space.
        "name=José & 안녕",
        "x=1 & y=2 are both true",
    ])("finds nothing likely in a plain text: %s", async (text) => {
        const [first] = await found({ kind: "text", text });
        expect(first === undefined || first.row.score < HINT_SCORE, `${first?.row.id} ${first?.row.score}`).toBe(true);
    });

    it("still reads a query string as one, likely", async () => {
        const all = await found({ kind: "text", text: "name=Jos%C3%A9&greeting=hello+there" });
        const query = all.find((each) => isOf(each, "query"));
        expect(textOf(query)).toBe("name=José\ngreeting=hello there");
        expect(query!.row.score).toBeGreaterThanOrEqual(HINT_SCORE);
    });

    it("reads compressed bytes from a file as their compression, likely", async () => {
        const compressed = await new Response(
            new Blob([utf8(ENGLISH.repeat(4))]).stream().pipeThrough(new CompressionStream("gzip")),
        ).arrayBuffer();
        const [first] = await found({ kind: "bytes", bytes: new Uint8Array(compressed), mime: null });
        expect(first?.row.id).toBe("gzip");
        expect(textOf(first)).toBe(ENGLISH.repeat(4));
        expect(first!.row.score).toBeGreaterThanOrEqual(HINT_SCORE);
    });
});
