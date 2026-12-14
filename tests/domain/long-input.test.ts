// Long inputs — a pasted text of a hundred thousand characters, a file of megabytes: no encoding fails on its length
// (an array passed as arguments overflows the stack), and none takes time in the square of it (a pattern read again
// from each character, a code point put into an array one at a time).

import { describe, expect, it } from "vitest";
import { convert, ENCODINGS, type ConversionRequest } from "$domain";
import { fromPunycode, toPunycode } from "../../src/domain/codecs/punycode";
import { ports } from "../support/ports";

const ALL = ENCODINGS.map((each) => each.id);

const request = (text: string, more: Partial<ConversionRequest> = {}): ConversionRequest => ({
    input: { kind: "text", text },
    direction: "decode",
    steps: [],
    encodings: ALL,
    options: {},
    settings: { charset: "utf-8", bom: false, lineEnding: "lf" },
    detect: true,
    follow: true,
    ...more,
});

describe("a long input", () => {
    it("is decoded and encoded by every encoding without failing on its length", async () => {
        const text = "안녕하세요, مرحبا 😀 ".repeat(7000);
        expect(text.length).toBeGreaterThan(100_000);
        await expect(convert(request(text), ports)).resolves.not.toBeNull();
        await expect(
            convert(request(text, { direction: "encode", detect: false, follow: false }), ports),
        ).resolves.not.toBeNull();
    });

    it("is read back from Punycode", () => {
        // Longer, its numbers would pass 2³¹ (RFC 3492 §6.4).
        const text = "Bücher, 안녕 ".repeat(800);
        const written = toPunycode(text);
        expect(written.ok).toBe(true);
        if (written.ok) expect(fromPunycode(written.value)).toEqual({ ok: true, value: text });
    });

    it("takes time in proportion to its length — a megabyte of Base64 read as a query, RFC 2231 and Punycode", async () => {
        const text = Buffer.from("x".repeat(750_000)).toString("base64url");
        const start = performance.now();
        await convert(request(text, { encodings: ["query", "rfc2231", "punycode"], follow: false }), ports);
        expect(performance.now() - start).toBeLessThan(3000);
    });
});
