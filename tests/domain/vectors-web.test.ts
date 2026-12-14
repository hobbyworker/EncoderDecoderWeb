// The encodings of the web, against their standards' own examples and the second implementations Node has: RFC 3986
// and ECMAScript's encodeURIComponent and encodeURI, the WHATWG URL standard's form encoding and URLSearchParams, the
// HTML standard's character references, XML 1.0's, RFC 3492's Punycode samples, UTS #46 and the URL standard's domain
// examples (and Node's domainToASCII), RFC 2397, RFC 7617, RFC 8187 and RFC 2231.

import { domainToASCII } from "node:url";
import { describe, expect, it } from "vitest";
import { ENTITIES } from "../../src/domain/codecs/entities";
import { ascii, decodeAll, decodeBytes, decodeText, encode, failure, fromCodes, fromHex } from "../support/codecs";
import { charsets, context, utf8 } from "../support/ports";

/** Every ASCII character, and a few beyond: Latin, Hangul, an emoji. */
const ASCII_AND_MORE = [...Array.from({ length: 128 }, (_, code) => String.fromCharCode(code)), "é", "한", "😀"];

describe("percent-encoding: RFC 3986 and ECMAScript", () => {
    it("writes RFC 3986's examples in §2.5", () => {
        expect(encode("url", utf8("A"))).toBe("A");
        expect(encode("url", utf8("À"))).toBe("%C3%80");
        expect(encode("url", utf8("ア"))).toBe("%E3%82%A2");
        expect(encode("url", utf8("Laguna Beach"))).toBe("Laguna%20Beach");
    });

    it("writes what encodeURIComponent and encodeURI write, character by character", () => {
        for (const char of ASCII_AND_MORE) {
            expect(encode("url", utf8(char)), char).toBe(encodeURIComponent(char));
            expect(encode("url-reserved", utf8(char)), char).toBe(encodeURI(char));
        }
    });

    it("writes every byte as %XX when asked to, in upper-case hexadecimal", () => {
        expect(encode("url-all", ascii("Az~"))).toBe("%41%7A%7E");
        expect(encode("url-all", fromHex("00ff"))).toBe("%00%FF");
    });

    it("reads back what encodeURIComponent and encodeURI write, %xx in either case", () => {
        const text = "a b/c?d=e&f#g ~!*'() é한😀";
        expect(decodeBytes("url", encodeURIComponent(text))).toEqual(utf8(text));
        expect(decodeBytes("url-reserved", encodeURI(text))).toEqual(utf8(text));
        expect(decodeBytes("url", "%e2%82%ac")).toEqual(utf8("€"));
    });

    it("reads the URL standard's percent-decode example, and refuses a % without two digits after it", () => {
        expect(decodeBytes("url", "‽%25%2E")).toEqual(fromHex("e2 80 bd 25 2e"));
        // The URL standard keeps such a % as it is (`%25%s%1G` → `%%s%1G`); a converter says where it is instead.
        expect(decodeBytes("url", "%25%s%1G")).toMatchObject(failure("percent", { at: 3 }));
        expect(decodeBytes("url", "abc%2")).toMatchObject(failure("percent", { at: 3 }));
    });

    it("writes characters typed outside the percent signs in the charset chosen", () => {
        expect(decodeBytes("url", "한%20", {}, context("euc-kr"))).toEqual(fromHex("c7 d1 20"));
        expect(decodeBytes("url", "한", {}, context("iso-8859-1"))).toMatchObject(failure("unmappable", { at: 0 }));
    });
});

describe("form encoding: the WHATWG URL standard's application/x-www-form-urlencoded", () => {
    it("writes what URLSearchParams writes, character by character", () => {
        for (const char of ASCII_AND_MORE) {
            const written = new URLSearchParams([["a", char]]).toString().slice(2);
            expect(encode("form", utf8(char)), char).toBe(written);
        }
    });

    it("writes the standard's Shift_JIS example, up to its character Shift_JIS lacks", () => {
        const bytes = charsets.encode("1+1 ≡ 2%20", "shift_jis");
        expect(bytes.ok && encode("form", bytes.value)).toBe("1%2B1+%81%DF+2%2520");
        expect(encode("query", "1+1 ≡ 2%20", {}, context("shift_jis"))).toBe("1%2B1+%81%DF+2%2520");
        // The standard writes `‽` as `%26%238253%3B`; a converter says it cannot.
        expect(encode("query", "‽", {}, context("shift_jis"))).toMatchObject(failure("unmappable"));
    });

    it("reads + as a space and %2B as a plus, as URLSearchParams does", () => {
        for (const written of ["a+b%2Bc", "%E2%82%AC+%26+%3D", "*-._~", "x%20y+z"]) {
            const read = new URLSearchParams("v=" + written).get("v")!;
            expect(decodeBytes("form", written), written).toEqual(utf8(read));
        }
    });

    it("writes a query string's fields as URLSearchParams does, and reads one back a field a line", () => {
        const fields: [string, string][] = [
            ["q", "한국어 & more"],
            ["n", "1+1=2"],
            ["empty", ""],
        ];
        const text = fields.map(([name, value]) => `${name}=${value}`).join("\n");
        expect(encode("query", text)).toBe(new URLSearchParams(fields).toString());
        expect(decodeText("query", "https://example.com/?" + new URLSearchParams(fields).toString() + "#top")).toBe(
            text,
        );
        expect(decodeText("query", "?a&&b=")).toBe("a\nb=");
        expect(decodeText("query", "https://example.com/?#top")).toMatchObject(failure("empty"));
    });
});

describe("HTML character references", () => {
    it("has every name of the standard's table, the 106 legacy names without ; among them", () => {
        expect(ENTITIES.byName.size).toBe(2231);
        expect([...ENTITIES.byName.keys()].filter((name) => !name.endsWith(";"))).toHaveLength(106);
        expect(ENTITIES.byName.get("CounterClockwiseContourIntegral;")).toBe("∳");
        expect(ENTITIES.byName.get("NotEqualTilde;")).toBe("≂̸");
    });

    it("reads the standard's example: the longest name the text starts with", () => {
        expect(decodeText("html", "I'm &notit; I tell you")).toBe("I'm ¬it; I tell you");
        expect(decodeText("html", "I'm &notin; I tell you")).toBe("I'm ∉ I tell you");
        expect(decodeText("html", "&amp &ampx &amp; &AMP;")).toBe("& &x & &");
        expect(decodeText("html", "&unknown; & &;")).toBe("&unknown; & &;");
    });

    it("reads numeric references with the standard's repairs", () => {
        expect(decodeText("html", "&#65;&#x41;&#X41;&#65")).toBe("AAAA");
        expect(decodeText("html", "&#x0000000041;&#0000065;")).toBe("AA");
        // NUL, past Unicode, a surrogate: U+FFFD.
        expect(decodeText("html", "&#0;&#x110000;&#xD800;&#99999999999;")).toBe("�".repeat(4));
        // A noncharacter and a C0 control are kept; the C1 controls are Windows-1252's characters where it has them.
        expect(decodeText("html", "&#xFFFF;&#1;&#13;")).toBe("￿\u0001\r");
        expect(decodeText("html", "&#x80;&#x81;&#x9F;&#x8D;")).toBe("€\u0081Ÿ\u008D");
        // No digits: the text stays as it is.
        expect(decodeText("html", "&#; &#x; &#xG;")).toBe("&#; &#x; &#xG;");
    });

    it("writes the five special characters by name, and the rest as asked", () => {
        expect(encode("html", `<a href="x">&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&amp;&apos;&lt;/a&gt;");
        expect(encode("html", "é ©한𝔄", { range: "nonascii" })).toBe("&eacute;&nbsp;&copy;&#xD55C;&Afr;");
        expect(encode("html", "é한", { range: "nonascii", form: "decimal" })).toBe("&#233;&#54620;");
        expect(encode("html", "a<", { range: "all", form: "hex" })).toBe("&#x61;&#x3C;");
        // NUL and the C1 controls have no reference that reads back as them.
        expect(encode("html", "\u0000\u0085", { range: "all" })).toBe("\u0000\u0085");
    });

    it("reads back what it writes, in each form", () => {
        const text = `Tom & "Jerry" <3 — café 한국 😀 ∳ ≂̸`;
        for (const range of ["special", "nonascii", "all"])
            for (const form of ["named", "decimal", "hex"])
                expect(decodeText("html", encode("html", text, { range, form }) as string), `${range} ${form}`).toBe(
                    text,
                );
    });
});

describe("XML references: XML 1.0", () => {
    it("writes the five special characters by name, and characters past ASCII as numbers when asked", () => {
        expect(encode("xml", `<>&"'`)).toBe("&lt;&gt;&amp;&quot;&apos;");
        expect(encode("xml", "é😀", { range: "nonascii" })).toBe("&#xE9;&#x1F600;");
        expect(encode("xml", "é😀", { range: "nonascii", form: "decimal" })).toBe("&#233;&#128512;");
    });

    it("reads the five names and numeric references to XML's characters", () => {
        expect(decodeText("xml", "&#x41;&#65;&amp;&lt;&gt;&apos;&quot;&#x0000000041;")).toBe(`AA&<>'"A`);
        expect(decodeText("xml", "&#x9;&#xA;&#xD;&#x10FFFF;")).toBe("\t\n\r\u{10FFFF}");
    });

    it("refuses what an XML parser stops on", () => {
        expect(decodeText("xml", "a &nbsp;")).toMatchObject(failure("entity", { at: 2, char: "&nbsp;" }));
        expect(decodeText("xml", "&#X41;")).toMatchObject(failure("entity", { at: 0 }));
        expect(decodeText("xml", "&amp")).toMatchObject(failure("entity", { at: 0 }));
        expect(decodeText("xml", "a & b")).toMatchObject(failure("entity", { at: 2 }));
        for (const reference of ["&#0;", "&#x1;", "&#xD800;", "&#xFFFE;", "&#xFFFF;", "&#x110000;"])
            expect(decodeText("xml", reference), reference).toMatchObject(failure("escape", { at: 0 }));
    });
});

describe("Punycode: RFC 3492", () => {
    // §7.1's samples. (I) is printed with an upper-case D, a typo (erratum 3026); the digits are read in either case.
    const SAMPLES: readonly [string, string, string][] = [
        ["A", "ليهمابتكلموشعربي؟", "egbpdaj6bu4bxfgehfvwxn"],
        ["B", "他们为什么不说中文", "ihqwcrb4cv8a8dqg056pqjye"],
        ["C", "他們爲什麽不說中文", "ihqwctvzc91f659drss3x8bo0yb"],
        ["D", "Pročprostěnemluvíčesky", "Proprostnemluvesky-uyb24dma41a"],
        ["E", "למההםפשוטלאמדבריםעברית", "4dbcagdahymbxekheh6e0a7fei0b"],
        ["F", "यहलोगहिन्दीक्योंनहींबोलसकतेहैं", "i1baa7eci9glrd9b2ae1bj0hfcgg6iyaf8o0a1dig0cd"],
        ["G", "なぜみんな日本語を話してくれないのか", "n8jok5ay5dzabd5bym9f0cm5685rrjetr6pdxa"],
        [
            "H",
            "세계의모든사람들이한국어를이해한다면얼마나좋을까",
            "989aomsvi5e83db1d2a355cv1e0vak1dwrv93d5xbh15a0dt30a5jpsd879ccm6fea98c",
        ],
        ["I", "почемужеонинеговорятпорусски", "b1abfaaepdrnnbgefbaDotcwatmq2g4l"],
        ["J", "PorquénopuedensimplementehablarenEspañol", "PorqunopuedensimplementehablarenEspaol-fmd56a"],
        ["K", "TạisaohọkhôngthểchỉnóitiếngViệt", "TisaohkhngthchnitingVit-kjcr8268qyxafd2f1b9g"],
        ["L", "3年B組金八先生", "3B-ww4c5e180e575a65lsy2b"],
        ["M", "安室奈美恵-with-SUPER-MONKEYS", "-with-SUPER-MONKEYS-pc58ag80a8qai00g7n9n"],
        ["N", "Hello-Another-Way-それぞれの場所", "Hello-Another-Way--fc4qua05auwb3674vfr0b"],
        ["O", "ひとつ屋根の下2", "2-u9tlzr9756bt3uc0v"],
        ["P", "MajiでKoiする5秒前", "MajiKoi5-783gue6qz075azm5e"],
        ["Q", "パフィーdeルンバ", "de-jg4avhby1noc0d"],
        ["R", "そのスピードで", "d9juau41awczczp"],
        ["S", "-> $1.00 <-", "-> $1.00 <--"],
    ];

    it("writes each sample, its digits in lower case", () => {
        for (const [name, text, written] of SAMPLES) {
            const expected = name === "I" ? written.toLowerCase() : written;
            expect(encode("punycode", text), name).toBe(expected);
        }
    });

    it("reads each sample back, and the same in upper case (which changes only its basic letters)", () => {
        for (const [name, text, written] of SAMPLES) {
            expect(decodeText("punycode", written), name).toBe(text);
            const basicUpper = text.replace(/[a-z]/g, (char) => char.toUpperCase());
            expect(decodeText("punycode", written.toUpperCase()), name).toBe(basicUpper);
        }
    });

    it("refuses what §6.2 says a decoder must refuse", () => {
        // A code point that is not basic before the last delimiter.
        expect(decodeText("punycode", "ü-abc")).toMatchObject(failure("char", { at: 0, char: "ü" }));
        // A character that is not a digit.
        expect(decodeText("punycode", "abc-!")).toMatchObject(failure("char", { at: 4, char: "!" }));
        // The input ending inside a number.
        expect(decodeText("punycode", "a-b")).toMatchObject(failure("length"));
        // Overflow.
        expect(decodeText("punycode", "9".repeat(20))).toMatchObject(failure("overflow"));
    });
});

describe("internationalized domain names: UTS #46 and the URL standard", () => {
    // UTS #46 §1 and Table 1, and the URL standard's §3; nontransitional, as browsers are.
    const NAMES = ["Bücher.de", "öbb.at", "faß.de", "βόλος.com", "☕.example", "example.إختبار", "한국.kr"];

    it("writes the standards' examples as they and Node do", () => {
        expect(encode("idna", "Bücher.de")).toBe("xn--bcher-kva.de");
        expect(encode("idna", "faß.de")).toBe("xn--fa-hia.de");
        expect(encode("idna", "βόλος.com")).toBe("xn--nxasmm1c.com");
        expect(encode("idna", "☕.example")).toBe("xn--53h.example");
        expect(encode("idna", "example.إختبار")).toBe("example.xn--kgbechtv");
        for (const name of NAMES) expect(encode("idna", name), name).toBe(domainToASCII(name));
        // The ideographic full stop parts labels too.
        expect(encode("idna", "한국。kr")).toBe("xn--3e0b707e.kr");
    });

    it("maps compatibility forms and leaves out what UTS #46 ignores, as Node does", () => {
        const mapped = [
            "ＡＢＣ.com",
            "例え．ｊｐ",
            "ﬁ.com",
            "ⓐⓑ.com",
            "ﾃｽﾄ.jp",
            "ÉCOLE.fr",
            "İstanbul.tr",
            "ẞ.de",
            "ς.gr",
            "soft\u00ADhyphen-é.de",
            "zw\u200Bsp-é.de",
            "vs\uFE0F-é.com",
        ];
        for (const name of mapped) expect(encode("idna", name), name).toBe(domainToASCII(name));
        expect(encode("idna", "ＡＢＣ.com")).toBe("abc.com");
        expect(encode("idna", "ﬁ.com")).toBe("fi.com");
    });

    it("reads the labels written with xn-- back", () => {
        expect(decodeText("idna", "xn--tda.com")).toBe("ü.com");
        for (const name of NAMES) expect(decodeText("idna", domainToASCII(name)), name).toBe(name.toLowerCase());
        expect(decodeText("idna", "www.xn--a-!.com")).toMatchObject(failure("char", { at: 10, char: "!" }));
    });
});

describe("data URIs: RFC 2397", () => {
    it("reads the RFC's examples, the one with %fg as erratum 2009 corrects it", () => {
        expect(decodeAll("data-uri", "data:,A%20brief%20note")).toEqual({
            bytes: ascii("A brief note"),
            mime: "text/plain",
        });
        expect(decodeAll("data-uri", "data:text/plain;charset=iso-8859-7,%be%d3%be")).toEqual({
            bytes: fromHex("be d3 be"),
            mime: "text/plain",
            charset: "iso-8859-7",
        });
        const gif = [
            "data:image/gif;base64,R0lGODdhMAAwAPAAAAAAAP///ywAAAAAMAAw",
            "AAAC8IyPqcvt3wCcDkiLc7C0qwyGHhSWpjQu5yqmCYsapyuvUUlvONmOZtfzgFz",
            "ByTB10QgxOR0TqBQejhRNzOfkVJ+5YiUqrXF5Y5lKh/DeuNcP5yLWGsEbtLiOSp",
            "a/TPg7JpJHxyendzWTBfX0cxOnKPjgBzi4diinWGdkF8kjdfnycQZXZeYGejmJl",
            "ZeGl9i2icVqaNVailT6F5iJ90m6mvuTS4OK05M0vDk0Q4XUtwvKOzrcd3iq9uis",
            "F81M1OIcR7lEewwcLp7tuNNkM3uNna3F2JQFo97Vriy/Xl4/f1cf5VWzXyym7PH",
            "hhx4dbgYKAAA7",
        ].join("\n");
        const read = decodeAll("data-uri", gif);
        expect(read).toMatchObject({ mime: "image/gif" });
        const bytes = "bytes" in read ? read.bytes : new Uint8Array();
        // A 48 by 48 GIF87a, 273 bytes, ending with the trailer 0x3B.
        expect(bytes).toHaveLength(273);
        expect(bytes.subarray(0, 10)).toEqual(fromHex("47494638376130003000"));
        expect(bytes.at(-1)).toBe(0x3b);
    });

    it("writes a typed text with its charset, a file with its type", () => {
        expect(encode("data-uri", ascii("A brief note"), { base64: false })).toBe(
            "data:text/plain;charset=UTF-8,A%20brief%20note",
        );
        expect(encode("data-uri", ascii("hi"))).toBe("data:text/plain;charset=UTF-8;base64,aGk=");
        const file = context("utf-8", { fromBytes: true, mime: "image/gif" });
        expect(encode("data-uri", fromHex("474946"), {}, file)).toBe("data:image/gif;base64,R0lG");
        expect(encode("data-uri", fromHex("00"), { mime: "application/x-test" }, file)).toBe(
            "data:application/x-test;base64,AA==",
        );
    });

    it("refuses what is not a data URI, and says where its data goes wrong", () => {
        expect(decodeAll("data-uri", "text/plain,abc")).toMatchObject(failure("format"));
        expect(decodeAll("data-uri", "data:text/plain")).toMatchObject(failure("format"));
        expect(decodeAll("data-uri", "data:;base64,AB*C")).toMatchObject(failure("char", { at: 15, char: "*" }));
        expect(decodeAll("data-uri", "data:,a%zz")).toMatchObject(failure("percent", { at: 7 }));
    });
});

describe("HTTP Basic credentials: RFC 7617", () => {
    it("writes and reads the RFC's two examples", () => {
        expect(encode("basic-auth", ascii("Aladdin:open sesame"))).toBe("Basic QWxhZGRpbjpvcGVuIHNlc2FtZQ==");
        expect(encode("basic-auth", utf8("test:123£"), { prefix: false })).toBe("dGVzdDoxMjPCow==");
        expect(decodeBytes("basic-auth", "Authorization: Basic QWxhZGRpbjpvcGVuIHNlc2FtZQ==")).toEqual(
            ascii("Aladdin:open sesame"),
        );
        expect(decodeBytes("basic-auth", "dGVzdDoxMjPCow==")).toEqual(utf8("test:123£"));
    });

    it("says where the Base64 goes wrong in the whole header", () => {
        expect(decodeBytes("basic-auth", "Basic QWxh*GRp")).toMatchObject(failure("char", { at: 10, char: "*" }));
    });
});

describe("a header parameter's charset: RFC 8187 and RFC 2231", () => {
    it("reads RFC 8187's examples", () => {
        expect(decodeAll("rfc8187", "title*=utf-8'en'%C2%A3%20rates")).toEqual({
            bytes: utf8("£ rates"),
            charset: "utf-8",
        });
        expect(decodeAll("rfc8187", "UTF-8''%c2%a3%20and%20%e2%82%ac%20rates")).toEqual({
            bytes: utf8("£ and € rates"),
            charset: "UTF-8",
        });
        const header = `foo: bar; title="EURO exchange rates";\n          title*=utf-8''%e2%82%ac%20exchange%20rates`;
        expect(decodeAll("rfc8187", header)).toEqual({ bytes: utf8("€ exchange rates"), charset: "utf-8" });
    });

    it("writes attr-char as it is and the rest as %XX", () => {
        expect(encode("rfc8187", utf8("£ rates"), { language: "en" })).toBe("UTF-8'en'%C2%A3%20rates");
        const attr = "!#$&+-.^_`|~AZaz09";
        expect(encode("rfc8187", ascii(attr + " *'%{}"))).toBe(`UTF-8''${attr}%20%2A%27%25%7B%7D`);
        expect(decodeAll("rfc8187", "no quotes here")).toMatchObject(failure("format"));
    });

    it("reads RFC 2231's examples, sections in order, the third with erratum 590's semicolons", () => {
        expect(
            decodeAll("rfc2231", `URL*0="ftp://";\n URL*1="cs.utk.edu/pub/moore/bulk-mailer/bulk-mailer.tar"`),
        ).toEqual({ bytes: ascii("ftp://cs.utk.edu/pub/moore/bulk-mailer/bulk-mailer.tar") });
        expect(
            decodeAll(
                "rfc2231",
                "Content-Type: application/x-stuff;\n title*=us-ascii'en-us'This%20is%20%2A%2A%2Afun%2A%2A%2A",
            ),
        ).toEqual({ bytes: ascii("This is ***fun***"), charset: "us-ascii" });
        const sections = [
            "Content-Type: application/x-stuff;",
            " title*0*=us-ascii'en'This%20is%20even%20more%20;",
            " title*1*=%2A%2A%2Afun%2A%2A%2A%20;",
            ` title*2="isn't it!"`,
        ];
        const expected = { bytes: ascii("This is even more ***fun*** isn't it!"), charset: "us-ascii" };
        expect(decodeAll("rfc2231", sections.join("\n"))).toEqual(expected);
        expect(decodeAll("rfc2231", [sections[0], sections[3], sections[2], sections[1]].join("\n"))).toEqual(expected);
    });

    it("writes one parameter, or sections when it is long, never cutting a %XX", () => {
        expect(encode("rfc2231", ascii("This is ***fun***"), { name: "title" }, context("us-ascii"))).toBe(
            "title*=US-ASCII''This%20is%20%2A%2A%2Afun%2A%2A%2A",
        );
        const long = utf8("한국어 파일 이름이 아주 길어서 여러 조각으로 나뉘는 경우.txt");
        const written = encode("rfc2231", long);
        expect(written).toMatch(/^filename\*0\*=UTF-8''/);
        expect(typeof written === "string" && written.split(";\n ").every((part) => !/%.?$/.test(part))).toBe(true);
        expect(decodeAll("rfc2231", written as string)).toEqual({ bytes: long, charset: "UTF-8" });
        expect(encode("rfc2231", long, { name: "bad name" })).toMatchObject(failure("option"));
    });
});

describe("code points outside the Basic Multilingual Plane, through each", () => {
    it("reads back what it writes", () => {
        const text = fromCodes(0x1f600, 0x10ffff, 0x20000);
        expect(decodeText("html", encode("html", text, { range: "all" }) as string)).toBe(text);
        expect(decodeText("xml", encode("xml", text, { range: "nonascii" }) as string)).toBe(text);
        expect(decodeText("punycode", encode("punycode", text) as string)).toBe(text);
        expect(decodeBytes("url", encode("url", utf8(text)) as string)).toEqual(utf8(text));
    });
});
