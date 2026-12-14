// Preferences in the browser's localStorage, which every service of the site shares — so under a key of this one's
// (encoder-decoder:preferences), in an envelope that says whose and which form it is. Reading never throws: a private
// window, a full or refused storage, a sandboxed frame just keep nothing.

import { DEFAULT_PREFERENCES, settled, type Preferences, type PreferencesStore } from "$domain";

export const PREFERENCES_KEY = "encoder-decoder:preferences";
const APP = "encoder-decoder";
/** The form of what is kept; raised only when it changes. */
const SCHEMA = 1;

/** The storage, as far as preferences use it. */
export interface KeyValues {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}

/** Where another tab's writes are heard (the window's storage event). */
export interface StorageEvents {
    addEventListener(type: "storage", listener: (event: StorageEvent) => void): void;
    removeEventListener(type: "storage", listener: (event: StorageEvent) => void): void;
}

/** What preferences are kept as. */
export function writePreferences(preferences: Preferences, version: string): string {
    return JSON.stringify({
        app: APP,
        schema: SCHEMA,
        version,
        encodings: preferences.encodings,
        options: preferences.options,
        charset: preferences.charset,
        bom: preferences.bom,
        lineEnding: preferences.lineEnding,
        direction: preferences.direction,
        unwrap: preferences.unwrap,
    });
}

/**
 * The preferences kept as `text`, or null for nothing, another app's, another form's or what is not JSON. What is
 * there is read value by value — one not understood gives way to the default — and made sound by the domain.
 */
export function readPreferences(text: string | null): Preferences | null {
    if (!text) return null;
    const kept = parsed(text);
    if (!isRecord(kept) || kept["app"] !== APP || kept["schema"] !== SCHEMA) return null;
    const encodings = Array.isArray(kept["encodings"])
        ? kept["encodings"].filter((id): id is string => typeof id === "string")
        : DEFAULT_PREFERENCES.encodings;
    const options = isRecord(kept["options"]) ? kept["options"] : {};
    const string = (name: string, otherwise: string) => {
        const found = kept[name];
        return typeof found === "string" ? found : otherwise;
    };
    return settled({
        // The domain keeps only the encodings and values it knows.
        encodings: encodings as Preferences["encodings"],
        options: Object.fromEntries(
            Object.entries(options).filter(([, each]) => isRecord(each)),
        ) as Preferences["options"],
        charset: string("charset", DEFAULT_PREFERENCES.charset) as Preferences["charset"],
        bom: kept["bom"] === true,
        lineEnding: string("lineEnding", DEFAULT_PREFERENCES.lineEnding) as Preferences["lineEnding"],
        direction: string("direction", DEFAULT_PREFERENCES.direction) as Preferences["direction"],
        unwrap: kept["unwrap"] === true,
    });
}

export class LocalPreferences implements PreferencesStore {
    readonly #storage: () => KeyValues;
    readonly #events: StorageEvents | null;
    readonly #version: string;

    /** `storage` is a getter: reading `localStorage` itself throws in a sandboxed frame. */
    constructor(storage: () => KeyValues, events: StorageEvents | null, version: string) {
        this.#storage = storage;
        this.#events = events;
        this.#version = version;
    }

    load(): Preferences | null {
        try {
            return readPreferences(this.#storage().getItem(PREFERENCES_KEY));
        } catch {
            return null;
        }
    }

    save(preferences: Preferences): void {
        try {
            this.#storage().setItem(PREFERENCES_KEY, writePreferences(preferences, this.#version));
        } catch {
            // Nothing kept this time — a private window or a full storage. The page goes on as it is.
        }
    }

    watch(listener: (preferences: Preferences | null) => void): () => void {
        const events = this.#events;
        if (!events) return () => {};
        const heard = (event: StorageEvent) => {
            if (event.key === PREFERENCES_KEY) listener(readPreferences(event.newValue));
        };
        events.addEventListener("storage", heard);
        return () => events.removeEventListener("storage", heard);
    }
}

function parsed(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
