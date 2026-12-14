// The older charsets against the WHATWG Encoding standard's encoders: the characters its rules single out, read with
// Node's TextDecoder where Node reads as browsers do. Node's EUC-KR has no Unified Hangul Code (and no € or ®), and
// its Big5 none of the standard's Hong Kong rows — so those rules are checked with a decoder that reads the few
// sequences they need as the standard's index does.

import { describe, expect, it } from "vitest";
import { BrowserCharsets, type DecoderFactory } from "$data";
import type { LegacyCharsetId } from "$domain";

const charsets = new BrowserCharsets();

/** The bytes `text` is written as in `charset`, in hexadecimal, or the failure. */
function written(text: string, charset: LegacyCharsetId, from = charsets) {
    const result = from.encode(text, charset);
    return result.ok ? Buffer.from(result.value).toString("hex") : result.failure;
}

/** A decoder that reads only the sequences given (hexadecimal → code point), each as the table is made: one at a time. */
function readingOnly(sequences: Readonly<Record<string, number>>): DecoderFactory {
    return () => ({
        decode: (bytes) => {
            const read: string[] = [];
            let start = 0;
            for (let at = 0; at <= bytes.length; at++) {
                if (at < bytes.length && bytes[at] !== 0x20) continue;
                const sequence = Buffer.from(bytes.subarray(start, at)).toString("hex");
                read.push(String.fromCodePoint(sequences[sequence] ?? 0xfffd));
                start = at + 1;
            }
            return read.join(" ");
        },
    });
}

describe("Shift_JIS", () => {
    it("writes the characters the encoder takes care of before the index", () => {
        expect(written("\u0080¥‾", "shift_jis")).toBe("805c7e");
        // Half-width katakana are one byte; U+2212 is written as U+FF0D.
        expect(written("｡ﾟ", "shift_jis")).toBe("a1df");
        expect(written("−－", "shift_jis")).toBe("817c817c");
    });

    it("leaves out the pointers 8272 to 8835 and takes the first pointer otherwise", () => {
        // ≒ is at 0x81E0 and again among NEC's selection of IBM's characters (0x8790): the first.
        expect(written("≒∵", "shift_jis")).toBe("81e081e6");
        // Ⅰ: NEC's row 13; ⅰ and 纊: IBM's rows, as their copies in 8272–8835 are not written.
        expect(written("Ⅰⅰ纊", "shift_jis")).toBe("8754fa40fa5c");
        expect(written("￢", "shift_jis")).toBe("81ca");
    });

    it("does not write the private use area the user-defined rows read as", () => {
        expect(written("a", "shift_jis")).toEqual({ reason: "unmappable", at: 1, char: "", charset: "Shift_JIS" });
    });
});

describe("EUC-JP", () => {
    it("writes half-width katakana after 0x8E, and the first pointer of the index — 8272–8835 among them", () => {
        expect(written("¥‾−", "euc-jp")).toBe("5c7ea1dd");
        expect(written("｡≒", "euc-jp")).toBe("8ea1a2e2");
        expect(written("Ⅰⅰ纊￢", "euc-jp")).toBe("adb5fcf1f9a1a2cc");
    });

    it("writes nothing of JIS X 0212, which it only reads", () => {
        expect(written("丂", "euc-jp")).toMatchObject({ reason: "unmappable", char: "丂" });
        expect(written("\u0080", "euc-jp")).toMatchObject({ reason: "unmappable" });
    });
});

describe("GBK and gb18030", () => {
    it("writes € as 0x80 in GBK, and as its two bytes in gb18030", () => {
        expect(written("€中　", "gbk")).toBe("80d6d0a1a1");
        expect(written("€中　", "gb18030")).toBe("a2e3d6d0a1a1");
    });

    it("never writes U+E5E5, and GBK nothing past two bytes", () => {
        expect(written("", "gb18030")).toMatchObject({ reason: "unmappable", char: "" });
        expect(written("", "gbk")).toMatchObject({ reason: "unmappable" });
        expect(written("ab😀", "gbk")).toEqual({ reason: "unmappable", at: 2, char: "😀", charset: "GBK" });
        expect(written("\u0080", "gbk")).toMatchObject({ reason: "unmappable" });
    });

    it("writes the private use characters GB18030-2022 moved as the two bytes they had", () => {
        // 0xA6D9 now reads as U+FE10; U+E78D, which it read as before, is still written as it.
        expect(written("︐", "gb18030")).toBe("a6d9a6d9fea0");
        expect(written("", "gbk")).toBe("a6d9");
    });

    it("writes four bytes from the ranges past the two-byte index, and for every character past U+FFFF", () => {
        expect(written("\u0080", "gb18030")).toBe("81308130");
        expect(written("", "gb18030")).toBe("8135f437");
        expect(written("�￿", "gb18030")).toBe("8431a4378431a439");
        expect(written("\u{10000}\u{10FFFF}", "gb18030")).toBe("90308130e3329a35");
    });

    it("reads back what it writes", () => {
        const text = "€中\u0080�😀\u{10FFFF}";
        const bytes = charsets.encode(text, "gb18030");
        expect(bytes.ok && charsets.decode(bytes.value, "gb18030")).toEqual({ ok: true, value: text });
    });
});

describe("Big5", () => {
    it("writes the last pointer for the six characters the standard names, the first for the rest", () => {
        expect(written("═╞╡╪", "big5")).toBe("f9f9f9e9f9ebf9ea");
        expect(written("十卅中€", "big5")).toBe("a451a4caa4a4a3e1");
    });

    it("does not write the Hong Kong characters below lead 0xA1, which it only reads", () => {
        expect(written("䏰", "big5")).toMatchObject({ reason: "unmappable", char: "䏰" });
    });

    it("works out the bytes of the standard's rows past 0xC6A1, which Node's decoder lacks", () => {
        const big5 = new BrowserCharsets(readingOnly({ c6d8: 0xa8, c8fe: 0x26a, f9f9: 0x2550, a2a4: 0x2550 }));
        expect(written("¨ɪ═", "big5", big5)).toBe("c6d8c8fef9f9");
    });
});

describe("EUC-KR", () => {
    it("writes KS X 1001's characters", () => {
        expect(written("가한ㅤ", "euc-kr")).toBe("b0a1c7d1a4d4");
    });

    it("works out the bytes of Unified Hangul Code and the later rows, which Node's decoder lacks", () => {
        const euckr = new BrowserCharsets(readingOnly({ "8141": 0xac02, a041: 0xc7b8, a2e6: 0x20ac, a2e7: 0xae }));
        expect(written("\uAC02\uC7B8€®", "euc-kr", euckr)).toBe("8141a041a2e6a2e7");
    });
});

describe("single-byte charsets", () => {
    it("writes each by its index", () => {
        expect(written("a€Š", "windows-1252")).toBe("61808a");
        expect(written("Ж", "koi8-r")).toBe("f6");
        expect(written("Ґ", "koi8-u")).toBe("bd");
        expect(written("€", "iso-8859-15")).toBe("a4");
        expect(written("ก", "windows-874")).toBe("a1");
    });

    it("says where a character it cannot write is, naming the charset as the charset list does", () => {
        expect(written("ab한c", "windows-1252")).toEqual({
            reason: "unmappable",
            at: 2,
            char: "한",
            charset: "windows-1252",
        });
        expect(written("😀", "euc-kr")).toMatchObject({ reason: "unmappable", charset: "EUC-KR" });
    });
});

describe("reading", () => {
    it("reads a charset by its name or a label, and says when it cannot", () => {
        expect(charsets.decode(Uint8Array.of(0xb0, 0xa1), "euc-kr")).toEqual({ ok: true, value: "가" });
        expect(charsets.decodeLabelled(Uint8Array.of(0x82, 0xa0), "Shift-JIS")).toEqual({ ok: true, value: "あ" });
        expect(charsets.decodeLabelled(Uint8Array.of(0x41), "x-no-such-charset")).toEqual({
            ok: false,
            failure: { reason: "unsupported", charset: "x-no-such-charset" },
        });
        expect(charsets.decode(Uint8Array.of(0xb0), "euc-kr")).toEqual({
            ok: false,
            failure: { reason: "not-text", charset: "EUC-KR" },
        });
    });

    it("reads back every character it writes, in each multi-byte charset", () => {
        const samples: [LegacyCharsetId, string][] = [
            ["shift_jis", "日本語｡ﾟ≒Ⅰⅰ纊"],
            ["euc-jp", "日本語｡≒Ⅰⅰ纊"],
            ["gbk", "中文€"],
            ["big5", "中文═卅"],
            ["euc-kr", "한국어"],
        ];
        for (const [charset, text] of samples) {
            const bytes = charsets.encode(text, charset);
            expect(bytes.ok && charsets.decode(bytes.value, charset), charset).toEqual({ ok: true, value: text });
        }
    });
});
