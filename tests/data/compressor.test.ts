// The compressions through Node's CompressionStream and DecompressionStream — the same API the browser has — checked
// against Node's zlib and against what Python's zlib wrote (tests/fixtures/python.json).

import { readFileSync } from "node:fs";
import { brotliDecompressSync, gunzipSync, inflateRawSync, inflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { BrowserCompressor, browserStreams } from "$data";
import type { CompressionFormat } from "../../src/domain/codec";
import { noise, utf8 } from "../support/ports";

const compressor = new BrowserCompressor(browserStreams());

/** Whether Node makes a stream of `format` — what `supports` must say. */
function nodeHas(format: string): boolean {
    try {
        new CompressionStream(format as never);
        return true;
    } catch {
        return false;
    }
}

/** Node's own reading of each format, a second implementation. */
const READ_BY_ZLIB: Readonly<Record<string, (bytes: Uint8Array) => Uint8Array>> = {
    gzip: gunzipSync,
    deflate: inflateSync,
    "deflate-raw": inflateRawSync,
    brotli: brotliDecompressSync,
};

const FORMATS: readonly CompressionFormat[] = ["gzip", "deflate", "deflate-raw", "brotli", "zstd"];
const SAMPLES = [new Uint8Array(), utf8("hello, 안녕 😀\n".repeat(50)), noise(100_000, 9)];

async function value(result: Promise<{ ok: boolean; value?: Uint8Array }>): Promise<Uint8Array> {
    const read = await result;
    if (!read.ok || !read.value) throw new Error("failed");
    return read.value;
}

describe("BrowserCompressor", () => {
    it("says it supports exactly the formats the streams take, both ways", () => {
        for (const format of FORMATS) {
            expect(compressor.supports(format, "encode"), format).toBe(nodeHas(format));
            expect(compressor.supports(format, "decode"), format).toBe(nodeHas(format));
        }
        // Node 24 has brotli; zstd it does not.
        expect(nodeHas("gzip") && nodeHas("deflate") && nodeHas("deflate-raw")).toBe(true);
    });

    it("compresses what zlib reads back, and reads back what it compresses", async () => {
        for (const format of FORMATS.filter(nodeHas))
            for (const data of SAMPLES) {
                const packed = await value(compressor.compress(data, format));
                expect(new Uint8Array(READ_BY_ZLIB[format]!(packed)), format).toEqual(data);
                expect(await value(compressor.decompress(packed, format)), format).toEqual(data);
            }
    });

    it("reads what Python's zlib and gzip wrote", async () => {
        const fixture = JSON.parse(readFileSync(new URL("../fixtures/python.json", import.meta.url), "utf8")) as {
            bytes: string[];
            cases: { encoding: string; pairs: [number, string][] }[];
        };
        const fromHex = (hex: string) => Uint8Array.from(Buffer.from(hex, "hex"));
        const cases = fixture.cases.filter((each) => ["gzip", "deflate", "deflate-raw"].includes(each.encoding));
        expect(cases).toHaveLength(3);
        for (const each of cases)
            for (const [index, written] of each.pairs) {
                const read = await compressor.decompress(fromHex(written), each.encoding as CompressionFormat);
                expect(read, `${each.encoding} ${index}`).toEqual({ ok: true, value: fromHex(fixture.bytes[index]!) });
            }
    });

    it("says a damaged, cut or overlong stream is corrupt, and never throws", async () => {
        const data = utf8("the same text, ".repeat(200));
        for (const format of ["gzip", "deflate", "deflate-raw"] as const) {
            const packed = await value(compressor.compress(data, format));
            const damaged = packed.slice();
            damaged[Math.floor(damaged.length / 2)]! ^= 0xff;
            const cut = packed.subarray(0, packed.length - 5);
            const trailing = Uint8Array.from([...packed, 0x01, 0x02, 0x03]);
            for (const [name, bytes] of [
                ["damaged", damaged],
                ["cut", cut],
                ["trailing", trailing],
            ] as const)
                expect(await compressor.decompress(bytes, format), `${format} ${name}`).toEqual({
                    ok: false,
                    failure: { reason: "corrupt" },
                });
        }
        expect(await compressor.decompress(utf8("not compressed"), "gzip")).toEqual({
            ok: false,
            failure: { reason: "corrupt" },
        });
    });

    it("says a format it has no stream for is unsupported", async () => {
        const none = new BrowserCompressor(null);
        expect(none.supports("gzip", "encode")).toBe(false);
        expect(await none.compress(utf8("a"), "gzip")).toEqual({ ok: false, failure: { reason: "unsupported" } });
        if (!nodeHas("zstd"))
            expect(await compressor.decompress(utf8("a"), "zstd")).toEqual({
                ok: false,
                failure: { reason: "unsupported" },
            });
    });
});
