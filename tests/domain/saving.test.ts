// How a result is saved: a text as UTF-8 text; bytes as the file they start like, the type the encoded text named, a
// text, or bytes nobody named.

import { describe, expect, it } from "vitest";
import { savedFile, type Output } from "$domain";
import { bytes, utf8 } from "../support/ports";

const ofBytes = (value: Uint8Array, more: Partial<Extract<Output, { kind: "bytes" }>> = {}): Output => ({
    kind: "bytes",
    bytes: value,
    text: null,
    charset: null,
    mime: null,
    hrp: null,
    witness: null,
    ...more,
});

describe("saving a result", () => {
    it("saves a text as UTF-8 text", () => {
        expect(savedFile({ kind: "text", text: "aGk=" })).toEqual({
            content: "aGk=",
            extension: "txt",
            type: "text/plain;charset=utf-8",
        });
    });

    it("saves bytes as the file they start like", () => {
        const png = bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0);
        expect(savedFile(ofBytes(png))).toEqual({ content: png, extension: "png", type: "image/png" });
    });

    it("keeps the type the encoded text named, and saves a text's bytes as text, others as binary", () => {
        expect(savedFile(ofBytes(utf8("hi"), { text: "hi", mime: "text/csv" }))).toMatchObject({
            extension: "txt",
            type: "text/csv",
        });
        expect(savedFile(ofBytes(utf8("hi"), { text: "hi" }))).toMatchObject({
            extension: "txt",
            type: "application/octet-stream",
        });
        expect(savedFile(ofBytes(bytes(0xff, 0xfe, 0x00)))).toMatchObject({
            extension: "bin",
            type: "application/octet-stream",
        });
    });
});
