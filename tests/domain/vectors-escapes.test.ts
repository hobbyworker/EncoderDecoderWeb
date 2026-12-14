// A text as a string of a language's source, against the language's own reading where Node has it (JSON.parse,
// JavaScript's string literals, escape() and unescape(), RegExp) and its specification's examples where it does not:
// RFC 8259, ECMAScript §12.9.4, the Python reference, the JLS and the C# specification, the C++ draft's [lex.string],
// CSS Syntax and CSSOM, RFC 4180.

import { describe, expect, it } from "vitest";
import { ascii, decodeBytes, decodeText, encode, failure, fromCodes, fromHex } from "../support/codecs";
import { context, noise, utf8 } from "../support/ports";

/** Texts with what each language escapes: quotes, backslashes, controls, characters past ASCII and past U+FFFF. */
const TEXTS = [
    "",
    "plain text",
    `quotes ' " and \` backslash \\ slash /`,
    "controls \u0000\u0001\b\t\n\u000b\f\r\u001b\u001f\u007f",
    "Latin-1 é ÿ \u0080 \u00a0, Hangul 한국어, CJK 中文",
    "astral 😀 𝄞 \u{10ffff}, separators \u2028\u2029",
    "dollar $ and braces ${x} {}",
];

/** The value of a JavaScript string literal with `body` between single quotes, as the language reads it. */
const javascriptString = (body: string): unknown => new Function(`return '${body}';`)();

describe("JSON strings: RFC 8259", () => {
    it("writes what JSON.stringify writes, save U+007F which it may also escape", () => {
        for (const text of TEXTS) {
            const written = encode("json", text, { quotes: true });
            expect(written, text).toBe(JSON.stringify(text).replace("\u007f", "\\u007f"));
            expect(JSON.parse(written as string)).toBe(text);
        }
    });

    it("writes every character past ASCII as \\u, past U+FFFF as its surrogate pair", () => {
        expect(encode("json", "é𝄞", { ascii: true })).toBe("\\u00e9\\ud834\\udd1e");
        expect(JSON.parse(`"${encode("json", TEXTS.join(), { ascii: true }) as string}"`)).toBe(TEXTS.join());
    });

    it("reads what JSON.parse reads", () => {
        for (const body of ["\\uD834\\uDD1E", "\\u005C", '\\/\\b\\f\\n\\r\\t\\"\\\\', "a\\u00e9b", "\\uDEAD"])
            expect(decodeText("json", body), body).toBe(JSON.parse(`"${body}"`));
        expect(decodeText("json", `"G clef \\uD834\\uDD1E"`)).toBe("G clef 𝄞");
    });

    it("refuses the escapes JSON does not have, where they are", () => {
        expect(decodeText("json", "a\\vb")).toMatchObject(failure("escape", { at: 1, char: "\\v" }));
        expect(decodeText("json", "\\x41")).toMatchObject(failure("escape", { at: 0, char: "\\x" }));
        expect(decodeText("json", "\\'")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("json", `"ab\\u12"`)).toMatchObject(failure("escape", { at: 3, char: "\\u12" }));
    });
});

describe("JavaScript strings: ECMAScript §12.9.4", () => {
    it("writes literals JavaScript reads back as the text, in each form", () => {
        for (const text of TEXTS)
            for (const options of [{}, { short: true }, { braces: true }, { short: true, braces: true }]) {
                const written = encode("javascript", text, options) as string;
                expect(javascriptString(written), JSON.stringify(options)).toBe(text);
                expect(written).toMatch(/^[\x20-\x7e]*$/);
            }
        expect(encode("javascript", "é😀", { short: true, braces: true })).toBe("\\xE9\\u{1F600}");
        expect(encode("javascript", "é😀")).toBe("\\u00E9\\uD83D\\uDE00");
    });

    it("reads every escape as JavaScript does, legacy octal among them", () => {
        const bodies = [
            "\\x41\\u0042\\u{43}\\u{0000000044}\\u{1F600}",
            "\\0\\08\\1\\12\\123\\377\\400\\477\\8\\9",
            "\\b\\f\\n\\r\\t\\v\\'\\\"\\\\",
            "\\q\\a\\$\\é",
            "line\\\ncontinued\\\r\\\ncontinued\\\u2028",
            "\\uD83D\\uDE00\\uDEAD",
        ];
        for (const body of bodies) expect(decodeText("javascript", body), body).toBe(javascriptString(body));
    });

    it("refuses an escape JavaScript stops on, where it is", () => {
        expect(decodeText("javascript", "ab\\x4")).toMatchObject(failure("escape", { at: 2 }));
        expect(decodeText("javascript", "\\u12G4")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("javascript", "\\u{110000}")).toMatchObject(
            failure("escape", { at: 0, char: "\\u{110000}" }),
        );
        expect(decodeText("javascript", "\\u{}")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("javascript", "\\u{41")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("javascript", "a\\")).toMatchObject(failure("escape", { at: 1 }));
        for (const body of ["\\x4", "\\u{110000}", "\\u{}"]) expect(() => javascriptString(body)).toThrow(SyntaxError);
    });
});

describe("Python strings and bytes: the language reference", () => {
    it("reads the reference's examples", () => {
        expect(decodeText("python", "'\\120'")).toBe("P");
        expect(decodeText("python", "\\x50")).toBe("P");
        expect(decodeText("python", "\\U0001f40d")).toBe("🐍");
        expect(decodeBytes("python-bytes", "b'\\x89PNG\\r\\n\\x1a\\n'")).toEqual(
            Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
        );
    });

    it("keeps an escape it does not know, and says it cannot read a name", () => {
        expect(decodeText("python", "\\q\\d")).toBe("\\q\\d");
        expect(decodeText("python", "\\N{SNAKE}")).toMatchObject(failure("unsupported", { at: 0 }));
        expect(decodeBytes("python-bytes", "\\u0041\\N")).toEqual(ascii("\\u0041\\N"));
    });

    it("refuses an escape Python stops on", () => {
        expect(decodeText("python", "'ab\\x4'")).toMatchObject(failure("escape", { at: 3 }));
        expect(decodeText("python", "\\U00110000")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeBytes("python-bytes", "b'\\777'")).toMatchObject(failure("escape", { at: 2 }));
        expect(decodeBytes("python-bytes", "b'é'")).toMatchObject(failure("char", { at: 2, char: "é" }));
        // A raw literal, its prefix written either way.
        expect(decodeBytes("python-bytes", "rb'\\x00'")).toMatchObject(failure("unsupported"));
        expect(decodeBytes("python-bytes", "Br'\\x00'")).toMatchObject(failure("unsupported"));
    });

    it("writes bytes as repr() does, its quote chosen as repr() chooses it", () => {
        expect(encode("python-bytes", fromHex("09 0a 0d 00 0b 0c 7f 80 ff 5c 20 7e"))).toBe(
            "b'\\t\\n\\r\\x00\\x0b\\x0c\\x7f\\x80\\xff\\\\ ~'",
        );
        expect(encode("python-bytes", ascii("it's"))).toBe(`b"it's"`);
        expect(encode("python-bytes", ascii(`it's "x"`))).toBe(`b'it\\'s "x"'`);
        expect(encode("python-bytes", ascii("ab"), { prefix: false })).toBe("ab");
    });
});

describe("Java and C# strings: JLS §3.3 and §3.10.7, the C# specification §6.4.5.5", () => {
    it("writes every character past ASCII as \\u, past U+FFFF as its surrogate pair", () => {
        expect(encode("java", `é😀\t"'\\`)).toBe(`\\u00E9\\uD83D\\uDE00\\t\\"\\'\\\\`);
        expect(encode("java", "\u0000\u007f")).toBe("\\u0000\\u007F");
    });

    it("reads Java's escapes: several u, \\s, octal up to \\377", () => {
        expect(decodeText("java", "\\uuuu0041\\s\\b\\t\\n\\f\\r")).toBe("A \b\t\n\f\r");
        expect(decodeText("java", "\\0\\7\\77\\377\\400")).toBe("\u0000\u0007?ÿ 0");
        expect(decodeText("java", `"\\uD83D\\uDE00"`)).toBe("😀");
    });

    it("reads C#'s escapes: \\a \\v \\e, \\x of one to four digits, \\U", () => {
        expect(decodeText("java", "\\a\\v\\e")).toBe("\u0007\u000b\u001b");
        // The specification's own example: "\x9Bad text" starts with U+9BAD.
        expect(decodeText("java", "\\x9Good text")).toBe("\tGood text");
        expect(decodeText("java", "\\x9Bad text")).toBe("\u9bad text");
        expect(decodeText("java", "\\U0001F600")).toBe("😀");
    });

    it("refuses an escape neither language has", () => {
        expect(decodeText("java", "ok\\q")).toMatchObject(failure("escape", { at: 2, char: "\\q" }));
        expect(decodeText("java", "\\u12")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("java", "\\U00110000")).toMatchObject(failure("escape", { at: 0 }));
        expect(decodeText("java", "\\x")).toMatchObject(failure("escape", { at: 0, char: "\\x" }));
    });
});

describe(".properties: native2ascii", () => {
    it("writes each character past ASCII as \\uXXXX in upper case, and reads it back", () => {
        expect(encode("properties", "key=é😀 ok")).toBe("key=\\u00E9\\uD83D\\uDE00 ok");
        for (const text of TEXTS) expect(decodeText("properties", encode("properties", text) as string)).toBe(text);
    });

    it("leaves every other backslash as it is, and refuses a broken \\u", () => {
        expect(decodeText("properties", "a\\\\u0041\\n\\uuu0042")).toBe("a\\\\u0041\\nB");
        expect(decodeText("properties", "x=\\u00G9")).toMatchObject(failure("escape", { at: 2 }));
    });
});

describe("C strings: the C++ draft's [lex.string] and [lex.ccon]", () => {
    it("closes a hexadecimal escape a hexadecimal digit would run into", () => {
        expect(encode("c", fromHex("ab 43 0a 7a"))).toBe('\\xab""C\\nz');
        expect(encode("c", fromHex("ab 43 0a 7a"), { form: "octal", quotes: true })).toBe('"\\253C\\nz"');
        expect(encode("c", ascii(`"?'\\`))).toBe(`\\"?'\\\\`);
    });

    it('reads the draft\'s example: "\\xA" "B" is two code units', () => {
        expect(decodeBytes("c", `"\\xA" "B"`)).toEqual(fromHex("0a 42"));
        expect(decodeBytes("c", `\\xab""C`)).toEqual(fromHex("ab 43"));
        expect(decodeBytes("c", `"\\'\\"\\?\\\\\\a\\b\\f\\n\\r\\t\\v\\0\\101\\x41"`)).toEqual(
            fromHex("27 22 3f 5c 07 08 0c 0a 0d 09 0b 00 41 41"),
        );
    });

    it("writes \\u and \\U as the character's bytes in the charset chosen", () => {
        expect(decodeBytes("c", "\\u00e9\\U0001F600")).toEqual(utf8("é😀"));
        expect(decodeBytes("c", "\\u00e9", {}, context("iso-8859-1"))).toEqual(fromHex("e9"));
    });

    it("refuses a value past a byte and an escape C does not have", () => {
        expect(decodeBytes("c", "\\x1ff")).toMatchObject(failure("overflow", { at: 0, size: 255 }));
        expect(decodeBytes("c", "\\x0000ff")).toEqual(fromHex("ff"));
        expect(decodeBytes("c", "ab\\400")).toMatchObject(failure("overflow", { at: 2 }));
        expect(decodeBytes("c", "\\e")).toMatchObject(failure("escape", { at: 0, char: "\\e" }));
        expect(decodeBytes("c", `"abc`)).toMatchObject(failure("format"));
    });

    it("reads back what it writes, any bytes", () => {
        const data = noise(512, 7);
        for (const form of ["hex", "octal"])
            for (const quotes of [false, true])
                expect(decodeBytes("c", encode("c", data, { form, quotes }) as string)).toEqual(data);
    });
});

describe("CSS strings: CSS Syntax §4.3.7 and CSSOM §2.1", () => {
    it("writes a code point as CSSOM does: lower-case digits and a space", () => {
        expect(encode("css", `a"b\\é😀\n`)).toBe(`a\\"b\\\\\\e9 \\1f600 \\a `);
    });

    it("reads one to six digits and the one whitespace after them", () => {
        expect(decodeText("css", "\\31 23")).toBe("123");
        expect(decodeText("css", "\\E9 dition \\0000E9x \\1F600\t!")).toBe("édition éx 😀!");
        // Digits run on as far as six: CSSOM's space is what ends them.
        expect(decodeText("css", "\\E9dition")).toBe("\u0E9Dition");
        expect(decodeText("css", "\\31\r\n2")).toBe("12");
        expect(decodeText("css", "\\31  2")).toBe("1 2");
    });

    it("reads 0, a surrogate and a value past Unicode as U+FFFD, another character after \\ as itself", () => {
        expect(decodeText("css", "\\0 \\D800 \\110000 ")).toBe("\uFFFD\uFFFD\uFFFD");
        expect(decodeText("css", `"\\"\\g\\😀"`)).toBe(`"g😀`);
        expect(decodeText("css", "a\\\nb\\")).toBe("ab");
    });

    it("reads back what it writes", () => {
        for (const text of TEXTS.slice(1, -1).map((each) => each.replace("\u0000", "")))
            expect(decodeText("css", encode("css", text) as string), text).toBe(text);
    });
});

describe("escape() and unescape(): ECMAScript Annex B.2.1", () => {
    it("writes and reads what they do, one UTF-16 unit at a time", () => {
        const texts = [...TEXTS, "lone \ud800 surrogate", "@*_+-./ ~!", "%u00e9 %E9 %zz %u12 %"];
        for (const text of texts) {
            expect(encode("percent-u", text), text).toBe(escape(text));
            expect(decodeText("percent-u", escape(text)), text).toBe(text);
            expect(decodeText("percent-u", text), text).toBe(unescape(text));
        }
    });
});

describe("a regular expression's characters", () => {
    it("writes a pattern that matches the text and nothing else, with or without the u flag", () => {
        for (const text of [...TEXTS, "^$.*+?()[]{}|/\\", "a.c", "(x)?", "[^-]"]) {
            const pattern = encode("regex", text) as string;
            for (const flags of ["", "u"]) {
                expect(new RegExp(`^(?:${pattern})$`, flags).test(text), text).toBe(true);
                expect(new RegExp(`^(?:${pattern})$`, flags).test(text + "x")).toBe(false);
            }
            expect(decodeText("regex", pattern)).toBe(text);
        }
        expect(encode("regex", "a.b*c")).toBe("a\\.b\\*c");
        expect(decodeText("regex", "\\d+\\.\\n")).toBe("\\d+.\\n");
    });
});

describe("a POSIX shell's quoting", () => {
    it("writes a word as shlex.quote does", () => {
        expect(encode("shell", "")).toBe("''");
        expect(encode("shell", "abc_@%+=:,./-1")).toBe("abc_@%+=:,./-1");
        expect(encode("shell", "a b")).toBe("'a b'");
        expect(encode("shell", "it's $HOME")).toBe(`'it'"'"'s $HOME'`);
    });

    it("reads single and double quotes, $'…' and backslashes", () => {
        expect(decodeText("shell", `'a b' "c \\$d \\x" e\\ f $'\\x41\\t\\e\\''`)).toBe("a b c $d \\x e f A\t\u001b'");
        expect(decodeText("shell", `'it'"'"'s'`)).toBe("it's");
        expect(decodeText("shell", "'open")).toMatchObject(failure("format"));
        expect(decodeText("shell", `"open`)).toMatchObject(failure("format"));
        for (const text of TEXTS.slice(1)) expect(decodeText("shell", encode("shell", text) as string)).toBe(text);
    });
});

describe("SQL strings", () => {
    it("doubles each quote, and reads N'…' and E'…' too", () => {
        expect(encode("sql", "O'Reilly")).toBe("'O''Reilly'");
        expect(encode("sql", "O'Reilly", { quotes: false })).toBe("O''Reilly");
        expect(decodeText("sql", "N'O''Reilly'")).toBe("O'Reilly");
        expect(decodeText("sql", "O''Reilly")).toBe("O'Reilly");
        expect(decodeText("sql", "'a'b'")).toMatchObject(failure("format"));
        expect(decodeText("sql", "'open")).toMatchObject(failure("format"));
    });
});

describe("CSV fields: RFC 4180 §2", () => {
    it("quotes a field with a comma, a quote or a line break, each quote doubled", () => {
        expect(encode("csv", 'b"bb')).toBe('"b""bb"');
        expect(encode("csv", "a,b")).toBe('"a,b"');
        expect(encode("csv", "line\r\nbreak")).toBe('"line\r\nbreak"');
        expect(encode("csv", "plain")).toBe("plain");
        expect(encode("csv", "plain", { always: true })).toBe('"plain"');
    });

    it("reads a quoted field back, and refuses one left open or followed by more", () => {
        expect(decodeText("csv", '"b""bb"')).toBe('b"bb');
        expect(decodeText("csv", "plain")).toBe("plain");
        expect(decodeText("csv", '"open')).toMatchObject(failure("format"));
        expect(decodeText("csv", '"a"b')).toMatchObject(failure("char", { at: 3, char: "b" }));
    });
});

describe("a literal in quotes", () => {
    it("refuses a quote of its own kind inside that is not escaped, where it is: the literal would end there", () => {
        // A CSV field pasted as JSON: its doubled quotes are not JSON's escapes.
        expect(decodeText("json", ` "{""user"":""kim"",""id"":42}"`)).toMatchObject(
            failure("char", { at: 3, char: '"' }),
        );
        expect(() => JSON.parse(`"{""user"":""kim""}"`)).toThrow(SyntaxError);
        expect(decodeText("javascript", `'it's'`)).toMatchObject(failure("char", { at: 3, char: "'" }));
        expect(decodeText("javascript", "`a`b`")).toMatchObject(failure("char", { at: 2, char: "`" }));
        expect(decodeText("python", `"say "hi""`)).toMatchObject(failure("char", { at: 5 }));
        expect(decodeText("java", `"a"+"b"`)).toMatchObject(failure("char", { at: 2 }));
        expect(decodeText("css", `'a'b'`)).toMatchObject(failure("char", { at: 2 }));
        expect(decodeBytes("python-bytes", `b'it's'`)).toMatchObject(failure("char", { at: 4, char: "'" }));
    });

    it("takes an escaped quote, the other kind of quote, and a text not in quotes as they are", () => {
        expect(decodeText("json", `"say \\"hi\\" 'there'"`)).toBe(`say "hi" 'there'`);
        expect(decodeText("javascript", `'it\\'s "x"'`)).toBe(`it's "x"`);
        expect(decodeText("json", `say "hi"`)).toBe(`say "hi"`);
        expect(decodeBytes("python-bytes", `b'it\\'s "x"'`)).toEqual(ascii(`it's "x"`));
    });

    it("reads Python's long literals, which may hold their quotes", () => {
        expect(decodeText("python", `'''it's "x"\\n'''`)).toBe(`it's "x"\n`);
        expect(decodeText("python", `"""a "b" c"""`)).toBe(`a "b" c`);
        expect(decodeBytes("python-bytes", `b'''it's'''`)).toEqual(ascii("it's"));
    });
});

describe("every escape of a text, past U+FFFF", () => {
    it("reads back what it writes", () => {
        const text = fromCodes(0x1f600, 0x10ffff, 0x20000, 0x41);
        for (const id of ["json", "javascript", "python", "java", "properties", "css", "percent-u"] as const)
            expect(decodeText(id, encode(id, text) as string), id).toBe(text);
    });
});
