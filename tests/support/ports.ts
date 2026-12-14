// The ports as the tests use them: the browser's charsets and compression, which Node has too.

import { BrowserCharsets, BrowserCompressor, browserStreams } from "$data";
import { Charsets, charset, type CharsetId, type ConversionPorts, type TextSettings } from "$domain";
import type { Context } from "../../src/domain/codec";

export const charsets = new Charsets(new BrowserCharsets());

export const ports: ConversionPorts = { charsets, compressor: new BrowserCompressor(browserStreams()) };

export const settings = (id: CharsetId = "utf-8", more: Partial<TextSettings> = {}): TextSettings => ({
    charset: id,
    bom: false,
    lineEnding: "lf",
    ...more,
});

/** What a codec is given, for a typed text in `id`. */
export const context = (id: CharsetId = "utf-8", more: Partial<Context> = {}): Context => ({
    charsets,
    settings: settings(id),
    charset: charset(id),
    fromBytes: false,
    mime: null,
    ...more,
});

export const bytes = (...values: number[]) => Uint8Array.from(values);
export const text = (value: Uint8Array) => new TextDecoder().decode(value);
export const utf8 = (value: string) => new TextEncoder().encode(value);

/** Deterministic bytes for a test: a simple generator, so a failure repeats. */
export function noise(length: number, seed = 1): Uint8Array {
    const out = new Uint8Array(length);
    let state = seed;
    for (let at = 0; at < length; at++) {
        state = (state * 1103515245 + 12345) >>> 0;
        out[at] = state >>> 24;
    }
    return out;
}
