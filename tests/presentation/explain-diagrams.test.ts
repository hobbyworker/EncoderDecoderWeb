import { describe, expect, it } from "vitest";
import { FAMILIES, type DiagramView, type EncodingId, type ExampleView, type FamilyId } from "$presentation";
import { diagramOf, diagramRequests, type Lookup } from "../../src/presentation/explain-diagrams";

const membersOf = (family: FamilyId) => FAMILIES.find((each) => each.id === family)!.members;

/** A lookup that knows `known` — text and encoding to what it made — and nothing else. */
function lookupOf(known: Readonly<Record<string, ExampleView>>): Lookup {
    return (text, id, options) => known[`${text}|${id}${options ? `|${JSON.stringify(options)}` : ""}`];
}

const text = (value: string): ExampleView => ({ state: "text", text: value });

function drawn(family: FamilyId, sample: string, known: Readonly<Record<string, ExampleView>>): DiagramView {
    const diagram = diagramOf(family, sample, membersOf(family), lookupOf(known));
    if (diagram === null || diagram === "pending") throw new Error(`no drawing: ${String(diagram)}`);
    return diagram;
}

describe("bits", () => {
    it("cuts a block's bits into the letters, the bits added to fill marked, the padding after", () => {
        // RFC 4648 §10: BASE64("f") = "Zg==".
        const diagram = drawn("base64", "f", { "f|base64": text("Zg==") });
        if (diagram.kind !== "bits") throw new Error(diagram.kind);
        expect(diagram.total).toBe(1);
        const [block] = diagram.blocks;
        expect(block!.bytes).toEqual([{ hex: "66", bits: "01100110", filled: false }]);
        expect(block!.groups).toEqual([
            { bits: "011001", filled: 0, value: 25, letter: "Z" },
            { bits: "100000", filled: 4, value: 32, letter: "g" },
        ]);
        expect(block!.padding).toEqual(["=", "="]);
    });

    it("draws the first block and the last, and says how many there are", () => {
        // RFC 4648 §10: BASE32("foobar") = "MZXW6YTBOI======".
        const diagram = drawn("base32", "foobar", { "foobar|base32": text("MZXW6YTBOI======") });
        if (diagram.kind !== "bits") throw new Error(diagram.kind);
        expect(diagram.total).toBe(2);
        expect(diagram.blocks.map((block) => block.index)).toEqual([0, 1]);
        expect(diagram.blocks[1]!.groups.map((group) => group.letter).join("")).toBe("OI");
        expect(diagram.blocks[1]!.padding).toHaveLength(6);
    });

    it("fills uuencode's last block with zero bytes, and splits what it wrote into its parts", () => {
        const written = "begin 644 data\n!9@``\n`\nend";
        const diagram = drawn("uu", "f", { "f|uuencode": text(written) });
        if (diagram.kind !== "bits") throw new Error(diagram.kind);
        const [block] = diagram.blocks;
        expect(block!.bytes.map((byte) => [byte.hex, byte.filled])).toEqual([
            ["66", false],
            ["00", true],
            ["00", true],
        ]);
        expect(block!.groups.map((group) => [group.letter, group.filled])).toEqual([
            ["9", 0],
            ["@", 4],
            ["`", 6],
            ["`", 6],
        ]);
        expect(diagram.parts!.map((part) => part.text).join("")).toBe(written);
        expect(diagram.parts!.map((part) => part.role)).toEqual(["header", "length", "data", "end"]);
    });

    it("finds Bech32's data between the separator and the checksum", () => {
        const diagram = drawn("bech32", "f", { "f|bech32": text("data1vc7xmuhf") });
        if (diagram.kind !== "bits") throw new Error(diagram.kind);
        expect(diagram.parts).toEqual([
            { role: "hrp", text: "data" },
            { role: "separator", text: "1" },
            { role: "data", text: "vc" },
            { role: "checksum", text: "7xmuhf" },
        ]);
        expect(diagram.blocks[0]!.padding).toEqual([]);
    });

    it("draws nothing when the letters do not line up with the bytes", () => {
        expect(diagramOf("base64", "f", membersOf("base64"), lookupOf({ "f|base64": text("Zg=") }))).toBeNull();
        expect(diagramOf("uu", "f", membersOf("uu"), lookupOf({ "f|uuencode": text("!9@``") }))).toBeNull();
    });
});

describe("a number", () => {
    it("reads the whole input as one number, the zero bytes in front written apart", () => {
        // 00 00 00 28 7f: three zero bytes, then 0x287f = 10367 = 3 × 58² + 4 × 58 + 43 — "4", "5", "k".
        const sample = "\u0000\u0000\u0000(\u007f";
        const diagram = drawn("radix", sample, { [`${sample}|base58`]: text("11145k") });
        if (diagram.kind !== "number") throw new Error(diagram.kind);
        expect(diagram.zeros).toBe(3);
        expect(diagram.bytes).toEqual(["00", "00", "00", "28", "7f"]);
        expect(diagram.number).toBe("10367");
        expect(diagram.digits).toEqual([
            { value: 3, letter: "4" },
            { value: 4, letter: "5" },
            { value: 43, letter: "k" },
        ]);
    });

    it("reads Ascii85's first four bytes, and checks each letter is 33 more than its digit", () => {
        // Wikipedia's example: "Man " → 9jqo^.
        const good = drawn("base85", "Man ", { "Man |ascii85": text("<~9jqo^~>") });
        if (good.kind !== "number") throw new Error(good.kind);
        expect(good.whole).toBe(false);
        expect(good.bytes).toEqual(["4d", "61", "6e", "20"]);
        expect(good.digits.map((digit) => digit.letter).join("")).toBe("9jqo^");
        expect(good.digits.every((digit) => digit.letter.charCodeAt(0) - 33 === digit.value)).toBe(true);
        const lookup = lookupOf({ "Man |ascii85": text("<~9jqo_~>") });
        expect(diagramOf("base85", "Man ", membersOf("base85"), lookup)).toBeNull();
    });
});

describe("characters", () => {
    it("asks for each character once, as many as a table shows", () => {
        const requests = diagramRequests("escapes", "aab", membersOf("escapes"));
        expect(requests.map((request) => request.text)).toEqual(["a", "b"]);
        expect(diagramRequests("escapes", "x".repeat(10) + "abcdefghijklmnopqrstuvwxyz", []).length).toBe(24);
        expect(diagramRequests("base64", "aab", membersOf("base64"))).toEqual([]);
    });

    it("puts the characters some column changes in rows, the rest aside, as they can be seen", () => {
        const known: Record<string, ExampleView> = {};
        for (const [char, json, javascript, c] of [
            ["a", "a", "a", "a"],
            ["\t", "\\t", "\\t", "\\t"],
            ["안", "안", "\\uC548", "\\xec\\x95\\x88"],
        ] as const) {
            known[`${char}|json`] = text(json);
            known[`${char}|javascript`] = text(javascript);
            known[`${char}|c`] = text(c);
        }
        const diagram = drawn("escapes", "a\t안", known);
        if (diagram.kind !== "chars") throw new Error(diagram.kind);
        expect(diagram.unchanged).toEqual(["a"]);
        expect(diagram.rows.map((row) => [row.shown, row.codepoint, row.utf8, ...row.results])).toEqual([
            ["␉", "U+0009", "09", "\\t", "\\t", "\\t"],
            ["안", "U+C548", "EC 95 88", "안", "\\uC548", "\\xec\\x95\\x88"],
        ]);
    });

    it("waits for every character, and shows where a column could not write one", () => {
        const pending = diagramOf("mail", "é", membersOf("mail"), lookupOf({ "é|quoted-printable": text("=C3=A9") }));
        expect(pending).toBe("pending");
        const diagram = drawn("mail", "é", {
            "é|quoted-printable": text("=C3=A9"),
            "é|utf7": { state: "failed", failure: { reason: "unmappable" }, charset: "UTF-8" },
        });
        if (diagram.kind !== "chars") throw new Error(diagram.kind);
        expect(diagram.rows[0]!.results).toEqual(["=C3=A9", null]);
    });

    it("converts the markup with the range that shows names and numbers", () => {
        const [request] = diagramRequests("markup", "©", membersOf("markup"));
        expect(request!.options).toEqual({ html: { range: "nonascii" }, xml: { range: "nonascii" } });
    });
});

describe("Punycode", () => {
    it("splits a label into its ASCII, the hyphen and the rest — RFC 3492 §7.1's example", () => {
        // (L) 3年B組金八先生 → 3B-ww4c5e180e575a65lsy2b.
        const sample = "3年B組金八先生";
        const diagram = drawn("punycode", sample, {
            [`${sample}|punycode`]: text("3B-ww4c5e180e575a65lsy2b"),
            [`${sample}|idna`]: text("xn--3b-ww4c5e180e575a65lsy2b"),
        });
        if (diagram.kind !== "punycode") throw new Error(diagram.kind);
        expect(diagram.basic).toBe("3B");
        expect(diagram.others).toEqual(["年", "組", "金", "八", "先", "生"]);
        expect(diagram.tail).toBe("ww4c5e180e575a65lsy2b");
    });

    it("has no hyphen to look for when nothing is ASCII, and draws nothing when the ASCII is not first", () => {
        const all = drawn("punycode", "한국어", {
            "한국어|punycode": text("3e0bk47br7k"),
            "한국어|idna": text("xn--3e0bk47br7k"),
        });
        if (all.kind !== "punycode") throw new Error(all.kind);
        expect(all.tail).toBe("3e0bk47br7k");
        const lookup = lookupOf({ "a한|punycode": text("xyz"), "a한|idna": text("xn--xyz") });
        expect(diagramOf("punycode", "a한", membersOf("punycode"), lookup)).toBeNull();
    });
});

describe("sizes", () => {
    it("asks for the sample repeated, and leaves out what the browser could not do", () => {
        expect(diagramRequests("compression", "ab", membersOf("compression"))).toEqual([
            { text: "ab".repeat(50), encodings: membersOf("compression"), options: {} },
        ]);
        const bytes = (size: number): ExampleView => ({ state: "bytes", hex: "", size });
        const unsupported: ExampleView = { state: "failed", failure: { reason: "unsupported" }, charset: "UTF-8" };
        const known: Record<string, ExampleView> = {};
        for (const [sample, sizes] of [
            ["ab", [22, 10, 4]],
            ["ab".repeat(50), [25, 13, 7]],
        ] as const) {
            membersOf("compression").forEach((id: EncodingId, at) => {
                known[`${sample}|${id}`] = id === "brotli" ? unsupported : bytes(sizes[at]!);
            });
        }
        const diagram = drawn("compression", "ab", known);
        if (diagram.kind !== "sizes") throw new Error(diagram.kind);
        expect(diagram.rows).toEqual([
            { repeat: 1, input: 2, outputs: [22, 10, 4, null] },
            { repeat: 50, input: 100, outputs: [25, 13, 7, null] },
        ]);
    });
});

it("draws nothing without a sample", () => {
    for (const family of FAMILIES) expect(diagramOf(family.id, "", family.members, () => undefined)).toBeNull();
});
