import { describe, expect, it } from "vitest";
import { fileSize, fill, isolated, leftToRightRuns, listOf, runsIsolatedIn, withoutIsolates } from "$ui";

describe("fill", () => {
    it("fills each placeholder by name, and leaves one without a value", () => {
        expect(fill("{count} encodings", { count: 4 })).toBe("4 encodings");
        expect(fill("{a} and {b}, {a}", { a: "x", b: "y" })).toBe("x and y, x");
        expect(fill("{name} options")).toBe("{name} options");
    });
});

describe("fileSize", () => {
    it("writes a size in the unit that fits, a thousand to the next", () => {
        expect(fileSize(0, "en-u-nu-latn")).toBe("0 bytes");
        expect(fileSize(1, "en-u-nu-latn")).toBe("1 byte");
        expect(fileSize(999, "en-u-nu-latn")).toBe("999 bytes");
        expect(fileSize(1000, "en-u-nu-latn")).toBe("1 kB");
        expect(fileSize(1536, "en-u-nu-latn")).toBe("1.5 kB");
        expect(fileSize(4_200_000_000, "en-u-nu-latn")).toBe("4.2 GB");
        expect(fileSize(123_456_789, "en-u-nu-latn")).toBe("123 MB");
        expect(fileSize(5e15, "en-u-nu-latn")).toBe("5,000 TB");
    });

    it("writes it in the language, with digits 0–9", () => {
        expect(fileSize(4_200_000_000, "de-u-nu-latn")).toBe("4,2\u00a0GB");
        expect(fileSize(4_200_000_000, "ar-u-nu-latn")).toMatch(/4[.,٫]2/);
    });
});

describe("listOf", () => {
    it("joins names with and, or", () => {
        expect(listOf(["Base64", "Base64URL", "Basic"], "en", "or")).toBe("Base64, Base64URL, or Basic");
        expect(listOf(["Base64"], "en", "and")).toBe("Base64");
        expect(listOf(["A", "B"], "ko", "and")).toBe("A 및 B");
    });
});

describe("isolated", () => {
    it("isolates a value only in a sentence written right to left", () => {
        expect(isolated("Base64", false)).toBe("Base64");
        expect(isolated("Base64", true)).toBe("\u2068Base64\u2069");
    });
});

describe("leftToRightRuns", () => {
    /** The isolates written as brackets, to read. */
    const runs = (text: string) => leftToRightRuns(text).replaceAll("\u2066", "[").replaceAll("\u2069", "]");

    it("isolates numbers, code and Latin words, a run with the spaces between its words", () => {
        expect(runs("الأرقام 0–9 A–V")).toBe("الأرقام [0–9 A–V]");
        expect(runs("n بايت ← 8 × ⌈n ÷ 5⌉ حرفًا")).toBe("[n] بايت ← [8 × ⌈n ÷ 5⌉] حرفًا");
        expect(runs("السطر \\n والحرف \\uC548")).toBe("السطر [\\n] والحرف [\\uC548]");
        expect(runs("0–9 A–Z a–z")).toBe("[0–9 A–Z a–z]");
    });

    it("isolates signs together, and leaves one sign alone and words written right to left as they are", () => {
        expect(runs("\\'")).toBe("[\\']");
        expect(runs("بصيغة '\"'\"' هنا")).toBe("بصيغة ['\"'\"'] هنا");
        expect(runs("كتابة & في النص")).toBe("كتابة & في النص");
        expect(runs("نص عربي فقط")).toBe("نص عربي فقط");
        expect(runs("")).toBe("");
    });

    it("keeps the sentence's full stop and comma, and a colon after a word, outside", () => {
        expect(runs("يكتب Base64.")).toBe("يكتب [Base64].");
        expect(runs("مثل URL، و JSON")).toBe("مثل [URL]، و [JSON]");
        expect(runs("الحروف: A–Z")).toBe("الحروف: [A–Z]");
        expect(runs("النطاق .kr هنا")).toBe("النطاق [.kr] هنا");
    });

    it("keeps a mark in a quotation, and an entity's semicolon, inside", () => {
        expect(runs("النص «안녕, Hello!» هنا")).toBe("النص «[안녕, Hello!]» هنا");
        expect(runs("مثل &lt; أو &amp;.")).toBe("مثل [&lt;] أو [&amp;].");
    });

    it("keeps a parenthesis around words written right to left outside, and one around the run inside", () => {
        expect(runs("ترميز (RFC 4648) هنا")).toBe("ترميز [(RFC 4648)] هنا");
        expect(runs("في CSS (رابط data: URI) هنا")).toBe("في [CSS] (رابط [data: URI]) هنا");
        expect(runs("بدون 0 O (o و I")).toBe("بدون [0 O] ([o] و [I]");
    });

    it("keeps a sign between the run and the words around it outside", () => {
        expect(runs("السطر (32 + البايتات)")).toBe("السطر ([32] + البايتات)");
        expect(runs("أحرف / Base45: كل")).toBe("أحرف / [Base45]: كل");
        expect(runs("(بديل) · \\U0001f600 هنا")).toBe("(بديل) · [\\U0001f600] هنا");
        expect(runs("الحروف A–Z · + · /، و")).toBe("الحروف [A–Z · + · /]، و");
    });
});

describe("runsIsolatedIn", () => {
    it("isolates the runs in every text of a table, its records and arrays as they are, and keeps the table", () => {
        const table = { name: "سلسلة Java وC#", rows: [["0–9", "نص"]], nested: { cell: "تهريب %u" } };
        expect(runsIsolatedIn(table)).toEqual({
            name: leftToRightRuns("سلسلة Java وC#"),
            rows: [[leftToRightRuns("0–9"), "نص"]],
            nested: { cell: leftToRightRuns("تهريب %u") },
        });
        expect(runsIsolatedIn(table).name).toBe("سلسلة \u2066Java\u2069 و\u2066C#\u2069");
        expect(table.name).toBe("سلسلة Java وC#");
    });
});

describe("withoutIsolates", () => {
    it("gives back the text the isolates were put in", () => {
        for (const text of ["سلسلة Java وC#", "تهريب %u", "مثل &lt; أو &amp;.", "Base64"])
            expect(withoutIsolates(leftToRightRuns(text))).toBe(text);
    });
});
