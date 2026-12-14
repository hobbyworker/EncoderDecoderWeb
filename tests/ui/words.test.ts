// The word tables: every language has each key English has and no other, with the same placeholders, none empty; every
// encoding, group, reason and option the domain has a name in them.

import { describe, expect, it } from "vitest";
import { ENCODINGS, GROUPS, LANGUAGES, type Language } from "$presentation";
import {
    ENCODING_NAME,
    GROUP_TITLE,
    leftToRightRuns,
    optionName,
    REASON,
    valueName,
    type WordKey,
    Words as Shown,
} from "$ui";
import { en, type Words } from "../../src/ui/words/en";

const TABLES = import.meta.glob<Record<string, Words>>("../../src/ui/words/*.ts", { eager: true });

/** The table of `language`. */
function table(language: Language): Words {
    const module = TABLES[`../../src/ui/words/${language}.ts`];
    expect(module, language).toBeDefined();
    const values = Object.values(module!);
    expect(values, language).toHaveLength(1);
    return values[0]!;
}

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe.each(LANGUAGES)("%s", (language) => {
    const words = table(language);

    it("has each key English has, and no other", () => {
        expect(Object.keys(words)).toEqual(Object.keys(en));
    });

    it("keeps each sentence's placeholders, and leaves none empty", () => {
        for (const key of Object.keys(en) as (keyof Words)[]) {
            expect(words[key].trim(), `${language}.${key}`).not.toBe("");
            expect(placeholders(words[key]), `${language}.${key}`).toEqual(placeholders(en[key]));
        }
    });

    it("keeps the names that are not translated", () => {
        expect(words.nameBase64).toBe("Base64");
        expect(words.nameQuotedPrintable).toBe("Quoted-Printable");
        expect(words.nameGzip).toBe("gzip");
        expect(words.crlf).toContain("CRLF");
        expect(words.bom).toContain("BOM");
    });
});

describe("the tables", () => {
    it("are one for each language, and no other", () => {
        expect(
            Object.keys(TABLES)
                .map((path) => path.replace(/^.*\/|\.ts$/g, ""))
                .sort(),
        ).toEqual([...LANGUAGES].sort());
    });
});

describe("the names", () => {
    it("name every encoding, group and reason by a key the tables have", () => {
        for (const { id } of ENCODINGS) expect(en, id).toHaveProperty(ENCODING_NAME[id]);
        for (const group of GROUPS) expect(en, group).toHaveProperty(GROUP_TITLE[group]);
        for (const [reason, key] of Object.entries(REASON)) expect(en, reason).toHaveProperty(key);
    });

    it("name every option and every value of a choice", () => {
        const unnamed: string[] = [];
        for (const { id, options } of ENCODINGS) {
            for (const spec of options) {
                if (optionName(id, spec.key) === "options") unnamed.push(`${id}.${spec.key}`);
                if (spec.kind === "choice")
                    for (const value of spec.choices)
                        if (valueName(id, value) === null) unnamed.push(`${id}.${spec.key}=${value}`);
            }
        }
        expect(unnamed).toEqual([]);
    });
});

describe("the words shown", () => {
    it("are the table's, and in a language written right to left with the numbers and code isolated left to right", async () => {
        const keys = Object.keys(en) as WordKey[];
        const words = new Shown();
        await words.show("ko");
        for (const key of keys) expect(words.t(key), key).toBe(table("ko")[key]);
        await words.show("ar");
        for (const key of keys) expect(words.t(key), key).toBe(leftToRightRuns(table("ar")[key]));
        // "C#" would show as "#C", "%u" as "u%".
        expect(words.t("nameJava")).toContain("\u2066C#\u2069");
        expect(words.t("namePercentU")).toContain("\u2066%u\u2069");
    });
});
