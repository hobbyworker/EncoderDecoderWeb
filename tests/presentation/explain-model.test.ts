import { describe, expect, it } from "vitest";
import { ENCODINGS, FAMILIES, type ExampleView, type ExplainModel, type FamilyId } from "$presentation";
import { makeExplain, settle } from "../support/fakes";

const textOf = (example: ExampleView | undefined) => (example?.state === "text" ? example.text : null);

/** The same sample for every family, or `text` for one and the same for the rest. */
const samples = (text: string, one: Partial<Record<FamilyId, string>> = {}) =>
    Object.fromEntries(FAMILIES.map((family) => [family.id, one[family.id] ?? text])) as Record<FamilyId, string>;

/** Settles until the page shown has its examples and its drawing — one conversion after another. */
async function ready(explain: ExplainModel): Promise<void> {
    for (let turn = 0; turn < 50; turn++) {
        const view = explain.view;
        if (view.diagram !== "pending" && view.members.every((each) => each.example.state !== "pending")) return;
        await settle();
    }
}

describe("the families", () => {
    it("hold every encoding once", () => {
        const members = FAMILIES.flatMap((family) => [...family.members]);
        expect([...members].sort()).toEqual(ENCODINGS.map((each) => each.id).sort());
    });
});

describe("the address", () => {
    it("opens them when it names them, at the encoding it names", () => {
        const { explain } = makeExplain("encodings", "base64url");
        expect(explain.view.open).toBe(true);
        expect(explain.view.family).toBe("base64");
        expect(explain.view.focus).toBe("base64url");
        expect(explain.view.list.find((each) => each.current)?.id).toBe("base64");
    });

    it("opens the page about encodings in general when it names no encoding — or one nobody knows", () => {
        for (const encoding of [null, "rot13"]) {
            const { explain } = makeExplain("encodings", encoding);
            expect(explain.view.open).toBe(true);
            expect(explain.view.family).toBeNull();
            expect(explain.view.members).toEqual([]);
        }
    });

    it("leaves them closed with another tab, or none", () => {
        expect(makeExplain("decode").explain.view.open).toBe(false);
        expect(makeExplain(null).explain.view.open).toBe(false);
    });

    it("is given the page each time it changes while they are shown", () => {
        const { explain, address } = makeExplain("encode");
        explain.show();
        explain.explain("hex", "list");
        explain.explain("hex", "list");
        explain.overview();
        explain.close();
        expect(address.written).toEqual(["encodings", "encodings:hex", "encodings"]);
    });
});

describe("opening", () => {
    it("opens at the page shown last, and says so", () => {
        const { explain, events } = makeExplain("encode");
        explain.show();
        explain.explain("base32hex", "row");
        explain.close();
        expect(explain.view.open).toBe(false);
        explain.show();
        expect(explain.view.family).toBe("base32");
        expect(events).toEqual([
            { type: "explain", encoding: "none", placement: "tab" },
            { type: "explain", encoding: "base32hex", placement: "row" },
            { type: "explain", encoding: "base32hex", placement: "tab" },
        ]);
    });

    it("shows a family's first encoding at the top, and another one by itself", () => {
        const { explain } = makeExplain();
        explain.explain("gzip", "list");
        expect(explain.view.focus).toBeNull();
        expect(explain.view.members.map((each) => each.id)).toEqual(["gzip", "deflate", "deflate-raw", "brotli"]);
        explain.explain("brotli", "picker");
        expect(explain.view.focus).toBe("brotli");
    });

    it("counts nothing for the page about encodings in general opened from the list", () => {
        const { explain, events } = makeExplain("encodings", "hex");
        explain.overview();
        expect(events).toEqual([]);
    });
});

describe("the examples", () => {
    it("are each family's sample encoded by each encoding of the family, with its first options, in UTF-8", async () => {
        const { explain, converter } = makeExplain("encodings", "base64");
        explain.setSamples(samples("안녕, Hello!"));
        expect(explain.view.sample).toBe("안녕, Hello!");
        expect(explain.view.members.every((each) => each.example.state === "pending")).toBe(true);
        await settle();
        const request = converter.started[0]!.request;
        expect(request.direction).toBe("encode");
        expect(request.encodings).toEqual(["base64", "base64url", "data-uri", "basic-auth"]);
        expect(request.options).toEqual({});
        expect(request.settings.charset).toBe("utf-8");
        const examples = new Map(explain.view.members.map((each) => [each.id, each.example]));
        // 안녕, Hello! — ec 95 88 eb 85 95 2c 20 48 65 6c 6c 6f 21 in UTF-8.
        expect(textOf(examples.get("base64"))).toBe("7JWI64WVLCBIZWxsbyE=");
        expect(textOf(examples.get("base64url"))).toBe("7JWI64WVLCBIZWxsbyE");
    });

    it("are bytes in hexadecimal when they are no text", async () => {
        const { explain } = makeExplain("encodings", "gzip");
        explain.setSamples(samples("Hello"));
        await ready(explain);
        const gzip = explain.view.members[0]!.example;
        expect(gzip.state).toBe("bytes");
        if (gzip.state === "bytes") expect(gzip.hex.startsWith("1f 8b")).toBe(true);
    });

    it("say why one could not be made, with the sample's charset for a failure that names none", async () => {
        const { explain } = makeExplain("encodings", "z85");
        explain.setSamples(samples("Hello"));
        await ready(explain);
        const z85 = explain.view.members.find((each) => each.id === "z85")!.example;
        expect(z85.state).toBe("failed");
        if (z85.state === "failed") expect(z85.charset).toBe("UTF-8");
    });

    it("are made once for a family and its sample — again for another of either", async () => {
        const { explain, converter } = makeExplain("encodings", "base64");
        explain.setSamples(samples("Hi"));
        await settle();
        explain.explain("base64url", "list");
        explain.close();
        explain.show();
        explain.setSamples(samples("Hi"));
        expect(converter.started).toHaveLength(1);
        explain.explain("base32", "list");
        await settle();
        expect(converter.started).toHaveLength(2);
        explain.setSamples(samples("Hi", { base32: "Hallo" }));
        await settle();
        expect(converter.started).toHaveLength(3);
        expect(textOf(explain.view.members[0]!.example)).toBe("JBQWY3DP");
        explain.explain("base64", "list");
        await settle();
        expect(converter.started).toHaveLength(3);
    });

    it("wait for the samples, and are not made for the page about encodings in general or while closed", () => {
        const closed = makeExplain("encode");
        closed.explain.setSamples(samples("Hi"));
        expect(closed.converter.started).toHaveLength(0);
        const general = makeExplain("encodings");
        general.explain.setSamples(samples("Hi"));
        expect(general.converter.started).toHaveLength(0);
        expect(general.explain.view.sample).toBe("");
        expect(general.explain.view.diagram).toBeNull();
        const waiting = makeExplain("encodings", "hex");
        expect(waiting.converter.started).toHaveLength(0);
    });

    it("let go of what a newer page overtook, and are tried again after a failure", async () => {
        const { explain, converter } = makeExplain("encodings", "base32");
        converter.hold = true;
        explain.setSamples(samples("Hi"));
        explain.explain("base64", "list");
        expect(converter.started[0]!.cancelled).toBe(true);
        converter.started[0]!.finish({ kind: "failed" });
        converter.last.finish({ kind: "failed" });
        await settle();
        expect(explain.view.members[0]!.example.state).toBe("pending");
        explain.close();
        explain.show();
        expect(converter.started).toHaveLength(3);
    });
});

describe("the drawing", () => {
    it("is made of the examples, for a family that draws bytes", async () => {
        const { explain, converter } = makeExplain("encodings", "base64");
        explain.setSamples(samples("안녕, Hello!"));
        expect(explain.view.diagram).toBe("pending");
        await ready(explain);
        expect(converter.started).toHaveLength(1);
        const diagram = explain.view.diagram;
        expect(diagram !== "pending" && diagram?.kind).toBe("bits");
        if (diagram === null || diagram === "pending" || diagram.kind !== "bits") return;
        expect(diagram.blocks.map((block) => block.groups.map((group) => group.letter).join(""))).toEqual([
            "7JWI",
            "byE",
        ]);
        expect(diagram.blocks[1]!.padding).toEqual(["="]);
    });

    it("converts each character of the sample alone, one after another, for a table of characters", async () => {
        const { explain, converter } = makeExplain("encodings", "url");
        explain.setSamples(samples("Hi", { url: "a b&" }));
        await ready(explain);
        expect(converter.started.map((each) => each.request.input)).toEqual([
            { kind: "text", text: "a b&" },
            { kind: "text", text: "a" },
            { kind: "text", text: " " },
            { kind: "text", text: "b" },
            { kind: "text", text: "&" },
        ]);
        expect(
            converter.started.slice(1).every((each) => each.request.encodings.join() === "url,url-reserved,form"),
        ).toBe(true);
        const diagram = explain.view.diagram;
        if (diagram === null || diagram === "pending" || diagram.kind !== "chars") throw new Error("no table");
        expect(diagram.rows.map((row) => [row.shown, ...row.results])).toEqual([
            ["\u2420", "%20", "%20", "+"],
            ["&", "%26", "&", "%26"],
        ]);
        expect(diagram.unchanged).toEqual(["a", "b"]);
    });

    it("converts with the options the drawing names", async () => {
        const { explain, converter } = makeExplain("encodings", "xml");
        explain.setSamples(samples("Hi", { markup: "©" }));
        await ready(explain);
        expect(converter.started[1]!.request.options).toEqual({
            html: { range: "nonascii" },
            xml: { range: "nonascii" },
        });
        const diagram = explain.view.diagram;
        if (diagram === null || diagram === "pending" || diagram.kind !== "chars") throw new Error("no table");
        expect(diagram.rows[0]!.results).toEqual(["&copy;", "&#xA9;"]);
        // The examples keep their first options: © is left as it is.
        expect(explain.view.members.map((each) => textOf(each.example))).toEqual(["©", "©"]);
    });

    it("compresses the sample repeated too, for the sizes", async () => {
        const { explain, converter } = makeExplain("encodings", "gzip");
        explain.setSamples(samples("ab"));
        await ready(explain);
        expect(converter.started[1]!.request.input).toEqual({ kind: "text", text: "ab".repeat(50) });
        const diagram = explain.view.diagram;
        if (diagram === null || diagram === "pending" || diagram.kind !== "sizes") throw new Error("no sizes");
        expect(diagram.rows.map((row) => [row.repeat, row.input])).toEqual([
            [1, 2],
            [50, 100],
        ]);
        // gzip: a 10-byte header and an 8-byte trailer around the compressed data.
        expect(diagram.rows[0]!.outputs[0]).toBeGreaterThan(18);
    });

    it("asks again for what another page overtook, and keeps what was made", async () => {
        const { explain, converter } = makeExplain("encodings", "url");
        explain.setSamples(samples("Hi", { url: "a b" }));
        explain.explain("base64", "list");
        expect(converter.started[0]!.cancelled).toBe(true);
        await ready(explain);
        expect(textOf(explain.view.members[0]!.example)).toBe("SGk=");
        explain.explain("url", "list");
        await ready(explain);
        explain.explain("base64", "list");
        explain.explain("url", "list");
        await ready(explain);
        const texts = converter.started.map((each) =>
            each.request.input.kind === "text" ? each.request.input.text : "",
        );
        expect(texts).toEqual(["a b", "Hi", "a b", "a", " ", "b"]);
        expect(explain.view.diagram).not.toBe("pending");
    });
});

describe("leaving", () => {
    it("stops the examples under way and the converting, and tells nobody after", async () => {
        const { explain, converter } = makeExplain("encodings", "hex");
        converter.hold = true;
        const seen: unknown[] = [];
        explain.subscribe((view) => seen.push(view));
        explain.setSamples(samples("Hi"));
        const before = seen.length;
        explain.dispose();
        expect(converter.last.cancelled).toBe(true);
        expect(converter.closed).toBe(1);
        converter.last.finish({ kind: "cancelled" });
        await settle();
        expect(seen).toHaveLength(before);
    });
});
