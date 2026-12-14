// What someone chose that outlives the page: the encodings turned on, each one's options, and how a typed text becomes
// bytes. Never the text, a file's name or a result.

import { type CharsetId, DEFAULT_CHARSET, isCharsetId, type LineEnding } from "./charsets";
import type { OptionValues } from "./codec";
import type { Direction } from "./convert";
import { DEFAULT_ENCODINGS, type EncodingId, inOrder, isEncodingId, readOptions } from "./encodings";

export interface Preferences {
    /** The encodings shown while encoding. */
    readonly encodings: readonly EncodingId[];
    /** Each encoding's options, where they differ from the first values. */
    readonly options: Readonly<Partial<Record<EncodingId, OptionValues>>>;
    readonly charset: CharsetId;
    readonly bom: boolean;
    readonly lineEnding: LineEnding;
    /** The way last chosen: encoding or decoding. */
    readonly direction: Direction;
    /** Decoding takes every likely layer off as soon as something is put in — not one layer at a time. */
    readonly unwrap: boolean;
}

export const DEFAULT_PREFERENCES: Preferences = {
    encodings: DEFAULT_ENCODINGS,
    options: {},
    charset: DEFAULT_CHARSET,
    bom: false,
    lineEnding: "lf",
    direction: "encode",
    unwrap: false,
};

/** Where preferences are kept. It reads what it can and gives null for nothing kept or nothing it understands. */
export interface PreferencesStore {
    load(): Preferences | null;
    save(preferences: Preferences): void;
    /** Hears preferences saved elsewhere (another tab); gives back what stops it. */
    watch(listener: (preferences: Preferences | null) => void): () => void;
}

/** Keeping preferences. */
export class Keeping {
    readonly #store: PreferencesStore;

    constructor(store: PreferencesStore) {
        this.#store = store;
    }

    /** What was kept, or the defaults. */
    load(): Preferences {
        return settled(this.#store.load());
    }

    save(preferences: Preferences): void {
        this.#store.save(settled(preferences));
    }

    /** Hears preferences saved in another tab. */
    watch(listener: (preferences: Preferences) => void): () => void {
        return this.#store.watch((preferences) => listener(settled(preferences)));
    }
}

/**
 * `preferences` made sound: the encodings known, in order and each once (the defaults for none); each encoding's options
 * read against its list, kept only where they differ from the first values; a known charset; a byte order mark only for
 * a Unicode charset's.
 */
export function settled(preferences: Preferences | null): Preferences {
    if (!preferences) return DEFAULT_PREFERENCES;
    const encodings = inOrder(preferences.encodings.filter(isEncodingId));
    const options: Partial<Record<EncodingId, OptionValues>> = {};
    for (const [id, given] of Object.entries(preferences.options)) {
        if (!isEncodingId(id) || !given || typeof given !== "object") continue;
        const read = readOptions(id, given);
        const initial = readOptions(id);
        const changed = Object.entries(read).filter(([key, value]) => initial[key] !== value);
        if (changed.length) options[id] = Object.fromEntries(changed);
    }
    const charset = isCharsetId(preferences.charset) ? preferences.charset : DEFAULT_CHARSET;
    return {
        encodings: encodings.length ? encodings : DEFAULT_ENCODINGS,
        options,
        charset,
        bom: preferences.bom === true && charset.startsWith("utf-"),
        lineEnding: preferences.lineEnding === "crlf" ? "crlf" : "lf",
        direction: preferences.direction === "decode" ? "decode" : "encode",
        unwrap: preferences.unwrap === true,
    };
}
