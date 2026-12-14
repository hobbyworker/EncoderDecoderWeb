// Each encoding against Python's standard library — the outputs make-python.py wrote for the same inputs. Where Python's
// convention differs from the converter's, the case checks one way only, and its note says why.

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { EncodingId } from "$domain";
import { CODECS } from "../../src/domain/codecs/index";
import { ENTITIES } from "../../src/domain/codecs/entities";
import { decodeBytes, decodeText, encode, fromHex } from "../support/codecs";
import { utf8 } from "../support/ports";

interface Case {
    readonly encoding: string;
    readonly options: Readonly<Record<string, string | boolean>>;
    readonly direction: "both" | "encode" | "decode";
    readonly samples: "bytes" | "texts" | "domains" | "inline";
    /** The input (by its index among the samples, or itself) and what Python wrote for it. */
    readonly pairs: readonly (readonly [number | string, string])[];
    readonly note?: string;
}

interface Fixture {
    readonly python: string;
    readonly bytes: readonly string[];
    readonly texts: readonly string[];
    readonly domains: readonly string[];
    readonly entities: { readonly count: number; readonly sha256: string };
    readonly cases: readonly Case[];
}

const fixture = JSON.parse(readFileSync(new URL("../fixtures/python.json", import.meta.url), "utf8")) as Fixture;

/** The cases the converter's codecs answer; the compressions are checked with the browser's streams (tests/data). */
const cases = fixture.cases.filter(
    (each) => each.encoding in CODECS && CODECS[each.encoding as EncodingId].kind !== "compression",
);

function inputOf(each: Case, ref: number | string): Uint8Array | string {
    if (typeof ref === "string") return ref;
    if (each.samples === "bytes") return fromHex(fixture.bytes[ref]!);
    return (each.samples === "texts" ? fixture.texts : fixture.domains)[ref]!;
}

describe(`Python ${fixture.python}'s standard library`, () => {
    it("has every encoding of the converter but the ones it has no code for", () => {
        const checked = new Set(fixture.cases.map((each) => each.encoding));
        const unchecked = Object.keys(CODECS).filter((id) => !checked.has(id));
        expect(unchecked.sort()).toEqual(
            // No module of Python's writes these; the vector tests hold them to their specifications.
            [
                "base-custom",
                "basic-auth",
                "binary",
                "brotli",
                "c",
                "codepoints",
                "css",
                "data-uri",
                "decimal",
                "decimal-codepoints",
                "hexdump",
                "imap-utf7",
                "java",
                "javascript",
                "octal",
                "percent-u",
                "properties",
                "regex",
                "rfc2231",
                "sql",
                "url-all",
                "xxencode",
            ].sort(),
        );
    });

    for (const each of cases) {
        const id = each.encoding as EncodingId;
        const name = `${id} ${JSON.stringify(each.options)} — ${each.direction}${each.note ? ` (${each.note})` : ""}`;
        it(name, () => {
            const kind = CODECS[id].kind;
            for (const [ref, written] of each.pairs) {
                const given = inputOf(each, ref);
                const label = `${String(ref)}: ${written.slice(0, 60)}`;
                if (each.direction !== "decode") expect(encode(id, given, each.options), label).toBe(written);
                if (each.direction === "encode") continue;
                if (kind === "bytes") {
                    const bytes = typeof given === "string" ? utf8(given) : given;
                    expect(decodeBytes(id, written, each.options), label).toEqual(bytes);
                } else expect(decodeText(id, written, each.options), label).toBe(given);
            }
        });
    }

    it("has the same table of HTML's named references", () => {
        const lines = [...ENTITIES.byName].map(
            ([name, value]) => `${name}=${Array.from(value, (char) => char.codePointAt(0)!.toString(16)).join("-")}`,
        );
        const digest = createHash("sha256").update(lines.sort().join("\n")).digest("hex");
        expect(ENTITIES.byName.size).toBe(fixture.entities.count);
        expect(digest).toBe(fixture.entities.sha256);
    });
});
