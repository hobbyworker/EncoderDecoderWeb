// The explanations: Korean is the draft, English is made from it, and every other language from English. Each table has
// the shape English has — the same families, paragraphs, facts, steps, rows and cells, none empty — with the same
// placeholders, and keeps every number, code and result English writes: a translation may reword a sentence, never a
// fact in it. The samples the facts are made of are one for every language.

import { describe, expect, it } from "vitest";
import { FAMILIES, isRightToLeft, LANGUAGES, type Language } from "$presentation";
import { leftToRightRuns } from "$ui";
import { en } from "../../src/ui/explain/en";
import { Explanations } from "../../src/ui/explanations.svelte";
import { SAMPLES } from "../../src/ui/explain/samples";
import type { Explanation } from "../../src/ui/explain/table";
import { factsOf, keeps } from "../support/facts";

/** Each language's table, loaded only by its own tests — one that does not load fails alone. */
const LOADERS = import.meta.glob<Record<string, Explanation>>([
    "../../src/ui/explain/*.ts",
    "!**/table.ts",
    "!**/samples.ts",
]);

async function table(language: Language): Promise<Explanation> {
    const load = LOADERS[`../../src/ui/explain/${language}.ts`];
    expect(load, `${language} has no table`).toBeDefined();
    const values = Object.values(await load!());
    expect(values, language).toHaveLength(1);
    return values[0]!;
}

type Shape = "text" | readonly Shape[] | { readonly [key: string]: Shape };

/** What a table holds, without its words: each string a "text", arrays and keys as they are. */
function shapeOf(value: unknown): Shape {
    if (typeof value === "string") return "text";
    if (Array.isArray(value)) return value.map(shapeOf);
    if (value !== null && typeof value === "object")
        return Object.fromEntries(
            Object.entries(value)
                .sort(([a], [b]) => (a < b ? -1 : 1))
                .map(([key, inner]) => [key, shapeOf(inner)]),
        );
    return String(value) as "text";
}

/** Every string of `english` with the string at the same place in `other`, by its path. */
function* pairs(english: unknown, other: unknown, path: string): Generator<[string, string, string]> {
    if (typeof english === "string") {
        yield [path, english, typeof other === "string" ? other : ""];
        return;
    }
    if (english !== null && typeof english === "object")
        for (const [key, inner] of Object.entries(english))
            yield* pairs(inner, (other as Record<string, unknown> | null)?.[key], `${path}.${key}`);
}

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe("English", () => {
    it("writes every family, its comparison and notes only of its own encodings", () => {
        for (const family of FAMILIES) {
            const { text } = en.families[family.id];
            const members: readonly string[] = family.members;
            for (const id of Object.keys(text.notes)) expect(members, family.id).toContain(id);
            if (text.compare === null) continue;
            for (const [id, cells] of Object.entries(text.compare.rows)) {
                expect(members, family.id).toContain(id);
                expect(cells, `${family.id} ${id}`).toHaveLength(text.compare.columns.length);
            }
        }
    });
});

describe("the samples", () => {
    it("are short enough for a drawing", () => {
        for (const family of FAMILIES) {
            const sample = SAMPLES[family.id];
            expect(sample.length, family.id).toBeGreaterThan(0);
            expect(new TextEncoder().encode(sample).length, family.id).toBeLessThanOrEqual(32);
            expect(new Set(sample).size, family.id).toBeLessThanOrEqual(24);
        }
    });
});

describe("the facts a translation keeps", () => {
    it("are the numbers, codes and results, not the words around them", () => {
        expect(factsOf("3 bytes (24 bits) → 4 characters, about 1.33×")).toEqual(["3", "24", "4", "1.33"]);
        expect(factsOf("A 6-bit group: f is Zg==, “48” is H.")).toEqual(["6", "Zg==", "48"]);
        expect(factsOf("Turn off “Enclose in <~ ~>”; UTF-8 and SHA-256.")).toEqual(["<~", "~>", "UTF-8", "SHA-256"]);
        expect(keeps("약 1,33배", "1.33")).toBe(true);
        expect(keeps("약 1.3배", "1.33")).toBe(false);
    });
});

describe.each(LANGUAGES)("%s explanations", (language) => {
    it("have the shape English has, none empty", async () => {
        const explained = await table(language);
        expect(shapeOf(explained)).toEqual(shapeOf(en));
        for (const [path, , text] of pairs(en, explained, language)) expect(text.trim(), path).not.toBe("");
    });

    it("keep each placeholder", async () => {
        const explained = await table(language);
        for (const [path, english, text] of pairs(en, explained, language))
            expect(placeholders(text), path).toEqual(placeholders(english));
    });

    it("keep every number, code and result English writes", async () => {
        // Korean is the draft English is made from: its facts are checked against the standards, not against English.
        if (language === "ko") return;
        const explained = await table(language);
        const lost: string[] = [];
        for (const [path, english, text] of pairs(en, explained, language))
            for (const fact of factsOf(english)) if (!keeps(text, fact)) lost.push(`${path}: ${fact}`);
        expect(lost).toEqual([]);
    });
});

describe("the tables", () => {
    it("are one for each language, and no other", () => {
        expect(
            Object.keys(LOADERS)
                .map((path) => path.replace(/^.*\/|\.ts$/g, ""))
                .sort(),
        ).toEqual([...LANGUAGES].sort());
    });
});

describe("the explanations shown", () => {
    it("are the language's own", async () => {
        for (const language of LANGUAGES.filter((language) => !isRightToLeft(language))) {
            const explanations = new Explanations();
            await explanations.show(language);
            expect(explanations.table, language).toBe(await table(language));
        }
    });

    it("have the numbers and code isolated left to right, in a language written right to left", async () => {
        for (const language of LANGUAGES.filter(isRightToLeft)) {
            const explanations = new Explanations();
            await explanations.show(language);
            const own = await table(language);
            expect(shapeOf(explanations.table), language).toEqual(shapeOf(own));
            for (const [path, written, shown] of pairs(own, explanations.table, language))
                expect(shown, path).toBe(leftToRightRuns(written));
            expect(JSON.stringify(explanations.table), language).toContain("\u2066");
        }
    });

    it("are the last language asked for, when an earlier one loads later", async () => {
        const explanations = new Explanations();
        const first = explanations.show("de");
        await explanations.show("ja");
        await first;
        expect(explanations.table).toBe(await table("ja"));
    });
});
