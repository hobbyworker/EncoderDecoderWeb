import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, type Preferences } from "$domain";
import { LocalPreferences, PREFERENCES_KEY, readPreferences, writePreferences, type StorageEvents } from "$data";

const chosen: Preferences = {
    encodings: ["base64", "base32", "hex"],
    options: { base64: { padding: false }, hex: { case: "upper" } },
    charset: "euc-kr",
    bom: false,
    lineEnding: "crlf",
    direction: "decode",
    unwrap: true,
};

describe("what is kept", () => {
    it("is an envelope of the app, its form and the version that wrote it — and only the choices", () => {
        expect(JSON.parse(writePreferences(chosen, "1.2.3"))).toEqual({
            app: "encoder-decoder",
            schema: 1,
            version: "1.2.3",
            encodings: ["base64", "base32", "hex"],
            options: { base64: { padding: false }, hex: { case: "upper" } },
            charset: "euc-kr",
            bom: false,
            lineEnding: "crlf",
            direction: "decode",
            unwrap: true,
        });
    });

    it("reads back as written", () => {
        expect(readPreferences(writePreferences(chosen, "1.2.3"))).toEqual(chosen);
    });

    it.each([
        [null, "nothing"],
        ["", "an empty value"],
        ["{", "not JSON"],
        ["[]", "not an object"],
        [JSON.stringify({ app: "another-tool", schema: 1 }), "another app's"],
        [JSON.stringify({ app: "encoder-decoder", schema: 2 }), "a form not known"],
    ])("is nothing when it is %s (%s)", (text, _what) => {
        expect(readPreferences(text)).toBeNull();
    });

    it("leaves out what it does not know and takes the defaults for fields it cannot read", () => {
        const text = JSON.stringify({
            app: "encoder-decoder",
            schema: 1,
            encodings: ["hex", "base999", 5, "base64"],
            options: {
                base64: { padding: "no", wrap: "pem" },
                base32: { wrap: "76" },
                nothing: { a: 1 },
                hex: "upper",
            },
            charset: "klingon",
            bom: "yes",
            lineEnding: "cr",
            direction: "sideways",
            unwrap: "yes",
        });
        expect(readPreferences(text)).toEqual({
            encodings: ["base64", "hex"],
            options: { base64: { wrap: "pem" } },
            charset: DEFAULT_PREFERENCES.charset,
            bom: false,
            lineEnding: "lf",
            direction: "encode",
            unwrap: false,
        });
    });

    it("keeps a byte order mark only with a Unicode charset", () => {
        const kept = (charset: string) =>
            readPreferences(JSON.stringify({ app: "encoder-decoder", schema: 1, charset, bom: true }))?.bom;
        expect(kept("utf-16le")).toBe(true);
        expect(kept("shift_jis")).toBe(false);
    });
});

describe("LocalPreferences", () => {
    it("keeps under its key and reads it back", () => {
        const values = new Map<string, string>();
        const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: values.set.bind(values) };
        const store = new LocalPreferences(() => storage, null, "1.0.0");
        store.save(chosen);
        expect([...values.keys()]).toEqual([PREFERENCES_KEY]);
        expect(PREFERENCES_KEY).toBe("encoder-decoder:preferences");
        expect(store.load()).toEqual(chosen);
    });

    it("never throws when the storage refuses — a private window, a sandboxed frame", () => {
        const refused = () => {
            throw new DOMException("denied", "SecurityError");
        };
        const store = new LocalPreferences(refused, null, "1.0.0");
        expect(store.load()).toBeNull();
        expect(() => store.save(chosen)).not.toThrow();
        const full = new LocalPreferences(() => ({ getItem: () => null, setItem: () => refused() }), null, "1.0.0");
        expect(() => full.save(chosen)).not.toThrow();
    });

    it("hears another tab write its key, and only its key, until stopped", () => {
        const listeners = new Set<(event: StorageEvent) => void>();
        const events: StorageEvents = {
            addEventListener: (_, listener) => listeners.add(listener),
            removeEventListener: (_, listener) => listeners.delete(listener),
        };
        const store = new LocalPreferences(() => ({ getItem: () => null, setItem: () => {} }), events, "1.0.0");
        const heard: (Preferences | null)[] = [];
        const stop = store.watch((preferences) => heard.push(preferences));
        const fire = (key: string, newValue: string | null) => {
            for (const listener of listeners) listener({ key, newValue } as StorageEvent);
        };
        fire("another-tool:options", "{}");
        fire(PREFERENCES_KEY, writePreferences(chosen, "1.0.0"));
        fire(PREFERENCES_KEY, null);
        stop();
        fire(PREFERENCES_KEY, writePreferences(chosen, "1.0.0"));
        expect(heard).toEqual([chosen, null]);
    });
});
