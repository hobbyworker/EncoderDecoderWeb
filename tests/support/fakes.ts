// Stand-ins for the ports the presentation's model is given, made to behave as the browser's do: a converter that runs
// the real conversion (or holds it until a test says), a clock a test moves, storage in memory, files and a clipboard
// that say yes or no.

import {
    convert,
    Converting,
    Keeping,
    type ConversionJob,
    type ConversionOutcome,
    type ConversionRequest,
    type Converter,
    type Preferences,
    type PreferencesStore,
    type Progress,
} from "$domain";
import {
    CoderModel,
    ExplainModel,
    type Address,
    type AddressPlace,
    type CoderEvent,
    type Clipboard,
    type FileFacts,
    type Files,
    type Tab,
    type Timers,
} from "$presentation";
import { ports } from "./ports";

export interface FakeFile extends FileFacts {
    readonly bytes: Uint8Array;
}

/** Lets the promises settled so far run their callbacks. */
export const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

/** The conversions under way through the real domain. */
const underWay = new Set<Promise<unknown>>();

/**
 * Lets the conversions through the real domain finish, and what follows from them: until nothing has been under way for
 * a few turns. Not a fixed number of turns — the compression streams work on the platform's own threads, which a busy
 * machine makes slower than any number of turns.
 */
export async function settle(): Promise<void> {
    let quiet = 0;
    for (let turn = 0; turn < 10_000 && quiet < 20; turn++) {
        await flush();
        quiet = underWay.size === 0 ? quiet + 1 : 0;
    }
}

export interface Started {
    readonly request: ConversionRequest;
    readonly progress: Progress;
    cancelled: boolean;
    finish(outcome: ConversionOutcome): void;
}

/** Converts with the real domain, at once — or, when `hold` is set, only when the test finishes the job. */
export class FakeConverter implements Converter {
    readonly started: Started[] = [];
    hold = false;
    closed = 0;

    start(request: ConversionRequest, progress: Progress): ConversionJob {
        let resolve!: (outcome: ConversionOutcome) => void;
        const outcome = new Promise<ConversionOutcome>((done) => (resolve = done));
        const started: Started = { request, progress, cancelled: false, finish: resolve };
        this.started.push(started);
        if (!this.hold) {
            const done = convert(request, ports, progress, () => started.cancelled).then((conversion) =>
                resolve(conversion ? { kind: "done", conversion } : { kind: "cancelled" }),
            );
            underWay.add(done);
            void done.finally(() => underWay.delete(done));
        }
        return {
            outcome,
            cancel: () => {
                started.cancelled = true;
            },
        };
    }

    close(): void {
        this.closed += 1;
    }

    get last(): Started {
        return this.started.at(-1)!;
    }
}

/** A clock that moves only when the test says. */
export class FakeTimers implements Timers {
    #now = 0;
    #due: { at: number; run: () => void; stopped: boolean }[] = [];

    after(ms: number, run: () => void): () => void {
        const entry = { at: this.#now + ms, run, stopped: false };
        this.#due.push(entry);
        return () => {
            entry.stopped = true;
        };
    }

    /** Moves the clock `ms` on, running what falls due in order. */
    advance(ms: number): void {
        const end = this.#now + ms;
        for (;;) {
            const next = this.#due.filter((each) => !each.stopped && each.at <= end).sort((a, b) => a.at - b.at)[0];
            if (!next) break;
            this.#now = next.at;
            next.stopped = true;
            next.run();
        }
        this.#now = end;
    }
}

export class MemoryStore implements PreferencesStore {
    kept: Preferences | null = null;
    saves = 0;
    readonly #listeners = new Set<(preferences: Preferences | null) => void>();

    load(): Preferences | null {
        return this.kept;
    }

    save(preferences: Preferences): void {
        this.kept = preferences;
        this.saves += 1;
    }

    watch(listener: (preferences: Preferences | null) => void): () => void {
        this.#listeners.add(listener);
        return () => this.#listeners.delete(listener);
    }

    /** Another tab saved `preferences`. */
    elsewhere(preferences: Preferences | null): void {
        this.kept = preferences;
        for (const listener of this.#listeners) listener(preferences);
    }
}

export class FakeFiles implements Files<FakeFile> {
    readonly saved: { content: Uint8Array | string; name: string; type: string }[] = [];
    readonly shown: string[] = [];
    readonly released: string[] = [];
    /** What reading a file gives: its bytes, or this failure. */
    failure: "unreadable" | null = null;
    /** How many files were read. */
    reads = 0;
    #pending: (() => void)[] = [];
    /** Reading waits until `release()` is called. */
    holdReads = false;

    read(file: FakeFile) {
        this.reads += 1;
        const result =
            this.failure === null
                ? ({ ok: true, file: { bytes: file.bytes, type: file.type } } as const)
                : ({ ok: false, failure: this.failure } as const);
        if (!this.holdReads) return Promise.resolve(result);
        return new Promise<typeof result>((resolve) => this.#pending.push(() => resolve(result)));
    }

    /** Lets the reads held so far finish. */
    finishReads(): void {
        for (const run of this.#pending.splice(0)) run();
    }

    save(content: Uint8Array | string, name: string, type: string) {
        this.saved.push({ content, name, type });
        return { ok: true };
    }

    show(_bytes: Uint8Array, type: string): string {
        const url = `blob:${type}#${this.shown.length}`;
        this.shown.push(url);
        return url;
    }

    release(url: string): void {
        this.released.push(url);
    }
}

export class FakeClipboard implements Clipboard {
    readonly written: string[] = [];
    allow = true;

    write(text: string): Promise<boolean> {
        if (this.allow) this.written.push(text);
        return Promise.resolve(this.allow);
    }
}

/** The address, in memory: the tab it names, and each one written. */
/** An address in memory: it changes — and says so in `written` — only when told something else, as the browser's. */
export class MemoryAddress implements Address {
    named: Tab | null = null;
    encoding: string | null = null;
    /** Each change, as the address says it after: the tab, and `tab:encoding` with an encoding. */
    readonly written: string[] = [];

    read(): AddressPlace {
        return { tab: this.named, encoding: this.named === "encodings" ? this.encoding : null };
    }

    write(place: { readonly tab: Tab; readonly encoding: string | null }): void {
        const encoding = place.tab === "encodings" ? place.encoding : null;
        if (place.tab === this.named && encoding === this.encoding) return;
        this.named = place.tab;
        this.encoding = encoding;
        this.written.push(encoding === null ? place.tab : `${place.tab}:${encoding}`);
    }
}

/** A model with every port faked — the address naming `named`, files up to `fileLimit` taken — and the events it sent. */
export function makeModel(kept: Preferences | null = null, named: Tab | null = null, fileLimit = 10_000_000) {
    const converter = new FakeConverter();
    const timers = new FakeTimers();
    const store = new MemoryStore();
    store.kept = kept;
    const files = new FakeFiles();
    const clipboard = new FakeClipboard();
    const address = new MemoryAddress();
    address.named = named;
    const model = new CoderModel<FakeFile>(
        new Converting(converter),
        new Keeping(store),
        files,
        clipboard,
        timers,
        address,
        fileLimit,
    );
    const events: CoderEvent[] = [];
    model.onEvent((event) => events.push(event));
    return { model, converter, timers, store, files, clipboard, address, events };
}

/** The explanations with every port faked — the address naming `named`, and `encoding` with the explanations. */
export function makeExplain(named: Tab | null = null, encoding: string | null = null) {
    const converter = new FakeConverter();
    const address = new MemoryAddress();
    address.named = named;
    address.encoding = encoding;
    const explain = new ExplainModel(new Converting(converter), address);
    const events: CoderEvent[] = [];
    explain.onEvent((event) => events.push(event));
    return { explain, converter, address, events };
}

export const fakeFile = (bytes: Uint8Array, name = "picture.bin", type = ""): FakeFile => ({
    name,
    size: bytes.length,
    type,
    bytes,
});
