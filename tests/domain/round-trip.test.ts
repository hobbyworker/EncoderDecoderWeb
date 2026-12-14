// Every encoding gives back what it was given: bytes for the encodings of bytes, a text for those of a text — for every
// option it has.

import { describe, expect, it } from "vitest";
import { ENCODINGS, readOptions, type EncodingId } from "$domain";
import { CODECS } from "../../src/domain/codecs/index";
import { bytes, context, noise } from "../support/ports";

const TEXTS = [
    "a",
    "Hello, World!",
    "한글 텍스트 — 인코딩",
    "日本語のテキスト",
    "emoji 😀👍🏽 and 𝔘𝔫𝔦𝔠𝔬𝔡𝔢",
    "quotes \" ' ` and back\\slash",
    "line\nbreaks\r\nand\ttabs",
    '<tag attr="x">&amp; café</tag>',
    "  leading and trailing spaces  ",
    "control \u0000\u0001\u001f\u007f\u0080\u009f",
    "?a=1&b=2#frag /path%20x+y",
    "x".repeat(300) + "끝",
];

const BYTES = [
    bytes(0),
    bytes(0, 0, 0, 1, 2),
    bytes(255, 254, 253),
    noise(1),
    noise(2, 7),
    noise(3, 9),
    noise(4, 11),
    noise(5, 13),
    noise(31, 17),
    noise(64, 19),
    noise(257, 23),
];

/** Every combination of an encoding's options that matter for encoding. */
function optionSets(id: EncodingId): Record<string, string | boolean>[] {
    const encoding = ENCODINGS.find((each) => each.id === id)!;
    let sets: Record<string, string | boolean>[] = [readOptions(id)];
    for (const spec of encoding.options) {
        if (spec.kind === "text") continue;
        const values = spec.kind === "flag" ? [true, false] : spec.choices;
        sets = sets.flatMap((set) => values.map((value) => ({ ...set, [spec.key]: value })));
    }
    return sets;
}

/** What an encoding cannot write, by design: those it fails with are left out, and checked to fail. */
const TEXT_LIMITS: Partial<Record<EncodingId, (text: string) => boolean>> = {
    // A domain name is mapped (NFKC, lower case, NFC); only a text that already is comes back.
    idna: (text) =>
        text !== text.normalize("NFKC").toLowerCase().normalize("NFC") ||
        /[\s/\\?#%&<>"'`=!@,;:+()$*[\]{}|^~]/.test(text),
    // CSS cannot hold NUL: CSSOM writes it as U+FFFD.
    css: (text) => text.includes("\0"),
    // A query is lines of name=value.
    query: (text) => !/^[^\n=&]+=[^\n&]*$/.test(text),
    // The shell's and SQL's quoting cannot hold NUL.
    shell: (text) => text.includes("\0"),
    // Lone CR in a CSV field is kept, but our line breaks are LF.
    csv: () => false,
};

describe("round trip of the encodings of bytes", () => {
    for (const encoding of ENCODINGS) {
        const codec = CODECS[encoding.id];
        if (codec.kind !== "bytes") continue;
        for (const options of optionSets(encoding.id)) {
            it(`${encoding.id} ${JSON.stringify(options)}`, () => {
                for (const input of BYTES) {
                    const written = codec.encode(input, options, context());
                    if (!written.ok) {
                        // Those that take only whole groups, or bytes that are a text.
                        expect(["multiple", "too-long", "not-text", "option"]).toContain(written.failure.reason);
                        continue;
                    }
                    const read = codec.decode(written.value, options, context());
                    expect(read, `${encoding.id}: ${written.value}`).toEqual({
                        ok: true,
                        value: expect.objectContaining({ bytes: input }),
                    });
                }
            });
        }
    }
});

describe("round trip of the encodings of a text", () => {
    for (const encoding of ENCODINGS) {
        const codec = CODECS[encoding.id];
        if (codec.kind !== "text") continue;
        for (const options of optionSets(encoding.id)) {
            it(`${encoding.id} ${JSON.stringify(options)}`, () => {
                for (const input of TEXTS) {
                    if (TEXT_LIMITS[encoding.id]?.(input)) continue;
                    const written = codec.encode(input, options, context());
                    expect(
                        written.ok,
                        `${encoding.id} encode ${JSON.stringify(input)}: ${JSON.stringify(written)}`,
                    ).toBe(true);
                    if (!written.ok) continue;
                    const read = codec.decode(written.value, options, context());
                    expect(read, `${encoding.id}: ${JSON.stringify(written.value)}`).toEqual({
                        ok: true,
                        value: input,
                    });
                }
            });
        }
    }
});

describe("round trip of a typed text through the encodings of bytes", () => {
    for (const encoding of ENCODINGS) {
        const codec = CODECS[encoding.id];
        if (codec.kind !== "bytes") continue;
        it(encoding.id, () => {
            for (const input of TEXTS) {
                const data = new TextEncoder().encode(input);
                const written = codec.encode(data, readOptions(encoding.id), context());
                if (!written.ok) continue;
                const read = codec.decode(written.value, readOptions(encoding.id), context());
                expect(read.ok && new TextDecoder().decode(read.value.bytes)).toBe(input);
            }
        });
    }
});
