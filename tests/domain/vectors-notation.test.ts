// Bytes written as numbers, against the tools and notations they come from: xxd's and hexdump -C's dumps (as the
// tools print them), Base16 of RFC 4648, the Unicode Standard's U+ notation for code points.

import { describe, expect, it } from "vitest";
import { ascii, decodeBytes, decodeText, encode, failure, fromCodes, fromHex } from "../support/codecs";

/** "The quick brown fox jumps over the lazy dog.\n|bar| <tab>\t", NUL and 0xFF. */
const SAMPLE = Uint8Array.from([...ascii("The quick brown fox jumps over the lazy dog.\n|bar| <tab>\t"), 0x00, 0xff]);

describe("hexadecimal", () => {
    it("writes each of its forms", () => {
        const data = ascii("Hel");
        expect(encode("hex", data)).toBe("48656c");
        expect(encode("hex", data, { separator: "space" })).toBe("48 65 6c");
        expect(encode("hex", data, { separator: "colon", case: "upper" })).toBe("48:65:6C");
        expect(encode("hex", data, { separator: "0x" })).toBe("0x48, 0x65, 0x6c");
        expect(encode("hex", data, { separator: "\\x" })).toBe("\\x48\\x65\\x6c");
    });

    it("reads each of them, and the ways hexadecimal is pasted from elsewhere", () => {
        for (const text of [
            "48656c",
            "48 65 6C",
            "48:65:6c",
            "0x48, 0x65, 0x6c",
            "\\x48\\x65\\x6c",
            "%48%65%6c",
            "48-65-6c",
        ])
            expect(decodeBytes("hex", text), text).toEqual(ascii("Hel"));
    });

    it("refuses an odd digit and a letter that is not one", () => {
        expect(decodeBytes("hex", "48656")).toMatchObject(failure("length"));
        expect(decodeBytes("hex", "48 6 5c")).toMatchObject(failure("length"));
        expect(decodeBytes("hex", "48g5")).toMatchObject(failure("char", { at: 2, char: "g" }));
        expect(decodeBytes("hex", "0x4g")).toMatchObject(failure("char", { at: 3 }));
    });
});

describe("a hex dump, as xxd and hexdump -C print it", () => {
    // xxd (version 2026-06-16), of SAMPLE.
    const XXD = [
        "00000000: 5468 6520 7175 6963 6b20 6272 6f77 6e20  The quick brown ",
        "00000010: 666f 7820 6a75 6d70 7320 6f76 6572 2074  fox jumps over t",
        "00000020: 6865 206c 617a 7920 646f 672e 0a7c 6261  he lazy dog..|ba",
        "00000030: 727c 203c 7461 623e 0900 ff              r| <tab>...",
    ];
    // hexdump -C, of SAMPLE.
    const HEXDUMP = [
        "00000000  54 68 65 20 71 75 69 63  6b 20 62 72 6f 77 6e 20  |The quick brown |",
        "00000010  66 6f 78 20 6a 75 6d 70  73 20 6f 76 65 72 20 74  |fox jumps over t|",
        "00000020  68 65 20 6c 61 7a 79 20  64 6f 67 2e 0a 7c 62 61  |he lazy dog..|ba|",
        "00000030  72 7c 20 3c 74 61 62 3e  09 00 ff                 |r| <tab>...|",
        "0000003b",
    ];

    it("writes what xxd writes", () => {
        expect(encode("hexdump", SAMPLE)).toBe(XXD.join("\n"));
    });

    it("reads both, the ASCII column and the offsets left out", () => {
        expect(decodeBytes("hexdump", XXD.join("\n") + "\n")).toEqual(SAMPLE);
        expect(decodeBytes("hexdump", HEXDUMP.join("\n") + "\n")).toEqual(SAMPLE);
        expect(decodeBytes("hexdump", HEXDUMP.join("\r\n"))).toEqual(SAMPLE);
    });

    it("reads the * that stands for lines repeating the one before, up to the next offset", () => {
        const repeated = ascii("abcdefghijklmnop".repeat(3) + "XYZ");
        // hexdump -C, and xxd -a (which keeps the last line of the run).
        const hexdump = [
            "00000000  61 62 63 64 65 66 67 68  69 6a 6b 6c 6d 6e 6f 70  |abcdefghijklmnop|",
            "*",
            "00000030  58 59 5a                                          |XYZ|",
            "00000033",
        ];
        expect(decodeBytes("hexdump", hexdump.join("\n"))).toEqual(repeated);
        const zeros = [
            "00000000: 0000 0000 0000 0000 0000 0000 0000 0000  ................",
            "*",
            "00000030: 0000 0000 0000 0000 0000 0000 0000 0000  ................",
        ];
        expect(decodeBytes("hexdump", zeros.join("\n"))).toEqual(new Uint8Array(64));
        // A dump that starts past 0, as xxd -s writes it.
        const skipped = [
            "00000010: 6162 6364 6566 6768 696a 6b6c 6d6e 6f70  abcdefghijklmnop",
            "*",
            "00000030: 5859 5a                                  XYZ",
        ];
        expect(decodeBytes("hexdump", skipped.join("\n"))).toEqual(ascii("abcdefghijklmnop".repeat(2) + "XYZ"));
    });

    it("refuses a * with nothing before it or no offset after it, and a line that is not a dump's", () => {
        expect(decodeBytes("hexdump", "*\n00000010")).toMatchObject(failure("format"));
        expect(decodeBytes("hexdump", HEXDUMP[0] + "\n*")).toMatchObject(failure("format"));
        expect(decodeBytes("hexdump", "hello world")).toMatchObject(failure("format"));
        expect(decodeBytes("hexdump", "00000000: 54g8")).toMatchObject(failure("format"));
    });
});

describe("binary, octal and decimal", () => {
    it("writes a byte's digits", () => {
        const data = fromHex("00 07 48 ff");
        expect(encode("binary", data)).toBe("00000000 00000111 01001000 11111111");
        expect(encode("binary", data, { separator: "none" })).toBe("00000000000001110100100011111111");
        expect(encode("octal", data)).toBe("000 007 110 377");
        expect(encode("decimal", data)).toBe("0 7 72 255");
        expect(encode("decimal", data, { separator: "comma" })).toBe("0, 7, 72, 255");
        expect(encode("decimal", data, { separator: "none" })).toBe("000007072255");
    });

    it("reads them back, numbers parted or run together", () => {
        expect(decodeBytes("binary", "00000000000001110100100011111111")).toEqual(fromHex("00 07 48 ff"));
        expect(decodeBytes("octal", "0 7 110 377")).toEqual(fromHex("00 07 48 ff"));
        expect(decodeBytes("decimal", "0,7,72,255")).toEqual(fromHex("00 07 48 ff"));
    });

    it("refuses a number past 255, a run that does not cut evenly, and a digit of another base", () => {
        expect(decodeBytes("decimal", "72 256")).toMatchObject(failure("overflow", { at: 3, size: 255 }));
        expect(decodeBytes("octal", "400")).toMatchObject(failure("overflow"));
        expect(decodeBytes("binary", "100100")).toEqual(Uint8Array.of(0x24));
        expect(decodeBytes("binary", "010010001")).toMatchObject(failure("length", { size: 8 }));
        expect(decodeBytes("octal", "108")).toMatchObject(failure("char", { at: 2, char: "8" }));
    });
});

describe("code points", () => {
    it("writes the Unicode Standard's U+ notation: at least four upper-case digits", () => {
        expect(encode("codepoints", "A한😀")).toBe("U+0041 U+D55C U+1F600");
        expect(encode("codepoints", "\u{10FFFF}", { case: "lower" })).toBe("U+10ffff");
        expect(encode("decimal-codepoints", "A한😀")).toBe("65 54620 128512");
        expect(encode("decimal-codepoints", "A한", { comma: true })).toBe("65, 54620");
    });

    it("reads it back in either case, and refuses a value past U+10FFFF", () => {
        expect(decodeText("codepoints", "u+0041, U+d55c U+1F600")).toBe("A한😀");
        expect(decodeText("codepoints", "U+110000")).toMatchObject(failure("overflow", { at: 0 }));
        expect(decodeText("codepoints", "U+0041 x")).toMatchObject(failure("char", { at: 7, char: "x" }));
        expect(decodeText("decimal-codepoints", "65 54620 128512")).toBe("A한😀");
        expect(decodeText("decimal-codepoints", "1114112")).toMatchObject(failure("overflow"));
        // A surrogate's value is kept as the half it is.
        expect(decodeText("codepoints", "U+D800")).toBe(fromCodes(0xd800));
    });
});
