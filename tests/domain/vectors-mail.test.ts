// Mail's encodings against their RFCs' rules and examples: Quoted-Printable (RFC 2045 §6.7), encoded-words (RFC 2047
// §8, and RFC 2231's language), UTF-7 (RFC 2152) and IMAP's modified UTF-7 (RFC 3501 §5.1.3).

import { describe, expect, it } from "vitest";
import { ascii, decodeBytes, decodeText, encode, failure, fromHex } from "../support/codecs";
import { context, noise, settings, utf8 } from "../support/ports";

describe("Quoted-Printable: RFC 2045 §6.7", () => {
    const COUNTRY = "Now's the time for all folk to come to the aid of their country.";

    it("reads the RFC's example with its soft line breaks, and writes it on one line, being short", () => {
        const broken = "Now's the time =\r\nfor all folk to come=\r\n to the aid of their country.";
        expect(decodeBytes("quoted-printable", broken)).toEqual(ascii(COUNTRY));
        expect(encode("quoted-printable", ascii(COUNTRY))).toBe(COUNTRY);
    });

    it("writes rule 1's =XX in upper case, and rule 2's characters as they are", () => {
        expect(encode("quoted-printable", fromHex("0c 3d 7f 80 ff"))).toBe("=0C=3D=7F=80=FF");
        const literal = Array.from({ length: 94 }, (_, index) => String.fromCharCode(33 + index)).join("");
        const written = encode("quoted-printable", ascii(literal)) as string;
        expect(written.replace("=\n", "")).toBe(literal.replace("=", "=3D"));
    });

    it("writes a space or tab at the end of a line by rule 1 (rule 3)", () => {
        expect(encode("quoted-printable", ascii("a \nb\t\nc d"))).toBe("a=20\nb=09\nc d");
        expect(encode("quoted-printable", ascii("end "))).toBe("end=20");
    });

    it("keeps lines to 76 characters, the soft break's = counted, never cutting an =XX (rule 5)", () => {
        const long = utf8("가".repeat(40) + " " + "x".repeat(200));
        const written = encode("quoted-printable", long) as string;
        const lines = written.split("\n");
        for (const line of lines) expect(line.length).toBeLessThanOrEqual(76);
        for (const line of lines.slice(0, -1)) expect(line).toMatch(/=$/);
        for (const line of lines) expect(line.replace(/=[0-9A-F]{2}/g, "")).not.toMatch(/=./);
        expect(decodeBytes("quoted-printable", written)).toEqual(long);
        expect(lines[0]).toHaveLength(76);
    });

    it("keeps a text's line breaks as they were, and writes binary's as =0D=0A", () => {
        expect(encode("quoted-printable", ascii("a\r\nb\nc"))).toBe("a\r\nb\nc");
        expect(encode("quoted-printable", ascii("a\r\nb"), { binary: true })).toBe("a=0D=0Ab");
        const crlf = context("utf-8", { settings: settings("utf-8", { lineEnding: "crlf" }) });
        expect(encode("quoted-printable", ascii("x".repeat(80)), {}, crlf)).toBe("x".repeat(75) + "=\r\n" + "xxxxx");
        expect(decodeBytes("quoted-printable", "a\nb", {}, crlf)).toEqual(ascii("a\r\nb"));
    });

    it("reads lower-case digits, and leaves out the whitespace a transport added at a line's end", () => {
        expect(decodeBytes("quoted-printable", "=c3=a9 \t\nx= \t\ny")).toEqual(fromHex("c3 a9 0a 78 79"));
    });

    it("refuses an = that is neither =XX nor a soft break, and a character past ASCII", () => {
        expect(decodeBytes("quoted-printable", "a=4")).toMatchObject(failure("escape", { at: 1 }));
        expect(decodeBytes("quoted-printable", "ok\nab=G1")).toMatchObject(failure("escape", { at: 5, char: "=G1" }));
        expect(decodeBytes("quoted-printable", "café")).toMatchObject(failure("char", { at: 3, char: "é" }));
    });

    it("reads back any bytes, as binary", () => {
        const data = noise(3000, 3);
        expect(decodeBytes("quoted-printable", encode("quoted-printable", data, { binary: true }) as string)).toEqual(
            data,
        );
    });
});

describe("encoded-words: RFC 2047", () => {
    it("reads §8's examples", () => {
        expect(decodeText("mime-header", "From: =?US-ASCII?Q?Keith_Moore?= <moore@cs.utk.edu>")).toBe(
            "From: Keith Moore <moore@cs.utk.edu>",
        );
        expect(decodeText("mime-header", "=?ISO-8859-1?Q?Keld_J=F8rn_Simonsen?=")).toBe("Keld Jørn Simonsen");
        expect(decodeText("mime-header", "=?ISO-8859-1?Q?Andr=E9?= Pirard")).toBe("André Pirard");
        expect(
            decodeText(
                "mime-header",
                "=?ISO-8859-1?B?SWYgeW91IGNhbiByZWFkIHRoaXMgeW8=?=\r\n =?ISO-8859-2?B?dSB1bmRlcnN0YW5kIHRoZSBleGFtcGxlLg==?=",
            ),
        ).toBe("If you can read this you understand the example.");
        expect(decodeText("mime-header", "=?ISO-8859-1?Q?Patrik_F=E4ltstr=F6m?=")).toBe("Patrik Fältström");
        expect(decodeText("mime-header", "(=?iso-8859-8?b?7eXs+SDv4SDp7Oj08A==?=)")).toBe("(םולש ןב ילטפנ)");
    });

    it("reads §8's table: whitespace between two encoded-words is left out, other whitespace kept", () => {
        const table: [string, string][] = [
            ["(=?ISO-8859-1?Q?a?=)", "(a)"],
            ["(=?ISO-8859-1?Q?a?= b)", "(a b)"],
            ["(=?ISO-8859-1?Q?a?= =?ISO-8859-1?Q?b?=)", "(ab)"],
            ["(=?ISO-8859-1?Q?a?=  =?ISO-8859-1?Q?b?=)", "(ab)"],
            ["(=?ISO-8859-1?Q?a?=\r\n    =?ISO-8859-1?Q?b?=)", "(ab)"],
            ["(=?ISO-8859-1?Q?a_b?=)", "(a b)"],
            ["(=?ISO-8859-1?Q?a?= =?ISO-8859-2?Q?_b?=)", "(a b)"],
        ];
        for (const [encoded, shown] of table) expect(decodeText("mime-header", encoded), encoded).toBe(shown);
    });

    it("reads RFC 2231's language after the charset, and either case of the encoding", () => {
        expect(decodeText("mime-header", "=?US-ASCII*EN?Q?Keith_Moore?=")).toBe("Keith Moore");
        expect(decodeText("mime-header", "=?utf-8?q?caf=C3=A9?= =?UTF-8?b?7ZWc?=")).toBe("café한");
    });

    it("refuses a text with no encoded-word, a broken one, and a charset it cannot read", () => {
        // §2: spaces cannot stand in an encoded-word, so this is none.
        expect(decodeText("mime-header", "=?iso-8859-1?q?this is some text?=")).toMatchObject(failure("format"));
        expect(decodeText("mime-header", "x =?UTF-8?Q?a=4?=")).toMatchObject(failure("escape", { at: 2 }));
        expect(decodeText("mime-header", "=?UTF-8?B?Zm9v*?=")).toMatchObject(failure("char", { at: 0 }));
        expect(decodeText("mime-header", "=?UTF-8?B?/w==?=")).toMatchObject(failure("not-text", { at: 0 }));
        expect(decodeText("mime-header", "=?x-unknown?B?QQ==?=")).toMatchObject({ charset: "x-unknown", at: 0 });
    });

    it("writes §8's Q words exactly, in the charset chosen", () => {
        const latin1 = context("iso-8859-1");
        expect(encode("mime-header", "Keld Jørn Simonsen", { encoding: "q" }, latin1)).toBe(
            "=?ISO-8859-1?Q?Keld_J=F8rn_Simonsen?=",
        );
        expect(encode("mime-header", "André", { encoding: "q" }, latin1)).toBe("=?ISO-8859-1?Q?Andr=E9?=");
        expect(encode("mime-header", "a=b?c_d", { encoding: "q" })).toBe("=?UTF-8?Q?a=3Db=3Fc=5Fd?=");
    });

    it("keeps each word to 75 characters and whole characters, and reads them back", () => {
        const text = "한국어 제목이 아주 길어서 여러 개의 인코딩된 단어로 나뉘어야 하는 경우 😀 그리고 끝.";
        for (const encoding of ["b", "q"]) {
            const written = encode("mime-header", text, { encoding }) as string;
            const words = written.split("\n ");
            expect(words.length).toBeGreaterThan(1);
            for (const word of words) {
                expect(word.length, word).toBeLessThanOrEqual(75);
                expect(decodeText("mime-header", word)).not.toMatchObject({ reason: "not-text" });
            }
            expect(decodeText("mime-header", written), encoding).toBe(text);
        }
    });
});

describe("UTF-7: RFC 2152", () => {
    it("writes the RFC's examples", () => {
        expect(encode("utf7", "A≢Α.")).toBe("A+ImIDkQ.");
        expect(encode("utf7", "Hi Mom -☺-!")).toBe("Hi Mom -+Jjo--!");
        expect(encode("utf7", "日本語")).toBe("+ZeVnLIqe-");
        // The RFC writes `+Jjo-!`; before a character outside Set B the `-` may be left out.
        expect(encode("utf7", "Hi Mom ☺!")).toBe("Hi Mom +Jjo!");
        expect(decodeText("utf7", "Hi Mom +Jjo-!")).toBe("Hi Mom ☺!");
        expect(encode("utf7", "Item 3 is £1.")).toBe("Item 3 is +AKM-1.");
        expect(encode("utf7", "1 + 1")).toBe("1 +- 1");
    });

    it("writes Set O as it is only when asked, and \\ and ~ never", () => {
        expect(encode("utf7", `"a;b"@`)).toBe(`"a;b"@`);
        expect(encode("utf7", `"`, { direct: false })).toBe("+ACI-");
        expect(encode("utf7", `;`, { direct: false })).toBe("+ADs-");
        expect(encode("utf7", "jenkins@apple.com", { direct: false })).toBe("jenkins+AEA-apple.com");
        expect(encode("utf7", "~\\")).toBe("+AH4AXA-");
    });

    it("reads the RFC's examples and appendix A's fragments", () => {
        expect(decodeText("utf7", "A+ImIDkQ.")).toBe("A≢Α.");
        expect(decodeText("utf7", "Hi Mom -+Jjo--!")).toBe("Hi Mom -☺-!");
        expect(decodeText("utf7", "+ZeVnLIqe-")).toBe("日本語");
        expect(decodeText("utf7", "(+itaKng-)")).toBe("(論語)");
        expect(decodeText("utf7", "U+-9F08")).toBe("U+9F08");
        expect(decodeText("utf7", "+TpVPXGBG-")).toBe("井作恆");
        expect(decodeText("utf7", "+2D3eAA-")).toBe("😀");
        // A shifted run ends at the first character not in Set B; only a `-` is absorbed.
        expect(decodeText("utf7", "+ZeVnLIqe.")).toBe("日本語.");
        expect(decodeText("utf7", "a+")).toBe("a");
    });

    it("refuses what the RFC calls ill-formed", () => {
        // `+` followed by neither Set B nor `-`.
        expect(decodeText("utf7", "a+!")).toMatchObject(failure("escape", { at: 1, char: "+!" }));
        // Bits left over that are not zero, and an odd number of bytes.
        expect(decodeText("utf7", "+AGF-")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("utf7", "+AGEA-")).toMatchObject(failure("escape", { at: 0 }));
        // A half of a surrogate pair alone.
        expect(decodeText("utf7", "+2D0-")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("utf7", "café")).toMatchObject(failure("char", { at: 3 }));
    });
});

describe("IMAP's modified UTF-7: RFC 3501 §5.1.3", () => {
    it("writes and reads the RFC's examples", () => {
        expect(encode("imap-utf7", "~peter/mail/台北/日本語")).toBe("~peter/mail/&U,BTFw-/&ZeVnLIqe-");
        expect(decodeText("imap-utf7", "~peter/mail/&U,BTFw-/&ZeVnLIqe-")).toBe("~peter/mail/台北/日本語");
        expect(encode("imap-utf7", "☺!")).toBe("&Jjo-!");
        expect(encode("imap-utf7", "台北日本語")).toBe("&U,BTF2XlZyyKng-");
        expect(decodeText("imap-utf7", "&U,BTF2XlZyyKng-")).toBe("台北日本語");
        expect(encode("imap-utf7", "R&D")).toBe("R&-D");
        expect(decodeText("imap-utf7", "R&-D &U,BTFw-&-")).toBe("R&D 台北&");
    });

    it("refuses the forms the RFC does not permit", () => {
        // No shift back before `!`.
        expect(decodeText("imap-utf7", "&Jjo!")).toMatchObject(failure("format"));
        // A superfluous shift.
        expect(decodeText("imap-utf7", "&U,BTFw-&ZeVnLIqe-")).toMatchObject(failure("escape", { at: 0 }));
        // Base64 for a printable ASCII character, which stands for itself.
        expect(decodeText("imap-utf7", "&AGE-")).toMatchObject(failure("escape", { at: 0 }));
        // `/` is not in its Base64; `,` is.
        expect(decodeText("imap-utf7", "&U/BTFw-")).toMatchObject(failure("char", { at: 2, char: "/" }));
        expect(decodeText("imap-utf7", "a\u0001")).toMatchObject(failure("char", { at: 1 }));
    });
});
