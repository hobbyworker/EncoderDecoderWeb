// The page's state: what is converted (a text or a file), which way, the steps taken on it, the encodings and their
// options, how a text becomes bytes — and what the page draws of it. No words, no DOM.

import {
    CHARSETS,
    charset,
    DEFAULT_ENCODINGS,
    ENCODINGS,
    encoding,
    HINT_SCORE,
    inOrder,
    readings,
    readOptions,
    savedFile,
    settled,
    sniff,
    type CharsetId,
    type Conversion,
    type ConversionJob,
    type ConversionOutcome,
    type ConversionRequest,
    type Converting,
    type Direction,
    type EncodingId,
    type Failure,
    type GroupId,
    type Input,
    type Keeping,
    type LineEnding,
    type OptionSpec,
    type Output,
    type Preferences,
    type Row as Result,
} from "$domain";
import type { CoderEvent, Flag } from "./events";
import type { Address, Clipboard, FileFacts, FileFailure, Files, Timers } from "./ports";
import { fitsTheBox } from "./text-box";

export type Phase =
    /** Nothing to convert: no text, no file. */
    | "empty"
    /** A file is being read. */
    | "reading"
    | "converting"
    | "done"
    /** Someone stopped it. */
    | "cancelled"
    /** The conversion could not run (a page whose CSP refuses its worker). */
    | "failed";

export type RowState =
    | "value"
    /** The result of what was there a moment ago, kept while the new one comes so that typing does not flicker. */
    | "stale"
    /** Being converted. */
    | "pending"
    | "failed";

/** What a result is, as the page shows it — a long one cut, the whole kept for copying and saving. */
export type OutputView =
    | {
          readonly kind: "text";
          /** The text, cut at `SHOWN_CHARACTERS`. */
          readonly text: string;
          readonly truncated: boolean;
          /** Its length in UTF-16 units — what the text box counts. */
          readonly length: number;
      }
    | {
          readonly kind: "bytes";
          readonly size: number;
          /** The bytes as a text in the charset, cut at `SHOWN_CHARACTERS`; null when they are not one. */
          readonly text: string | null;
          readonly truncated: boolean;
          /** The first bytes in hexadecimal, sixteen to a line. */
          readonly hex: string;
          readonly hexTruncated: boolean;
          readonly mime: string | null;
          /** The kind of file they are, by the extension it is saved with (`png`), when their first bytes say. */
          readonly fileKind: string | null;
          /** An address that shows them, when they are an image. */
          readonly image: string | null;
          /** The charset the encoded text named for them. */
          readonly charset: string | null;
          readonly hrp: string | null;
          readonly witness: number | null;
      };

/** An option of an encoding, with its value now. */
export interface OptionView {
    readonly spec: OptionSpec;
    readonly value: string | boolean;
    /** It is not the first value. */
    readonly changed: boolean;
}

/** One result: an encoding turned on while encoding, or a reading found while decoding. */
export interface RowView {
    readonly id: EncodingId;
    readonly group: GroupId;
    readonly state: RowState;
    readonly output: OutputView | null;
    readonly failure: Failure | null;
    /** Decoding: the likeliest reading, and likely enough to say so. */
    readonly likely: boolean;
    /** Decoding: the encodings whose reading gave the very same. */
    readonly alike: readonly EncodingId[];
    /** Its buttons to copy, save and take it further are shown: it has a result — not one being converted or failed. */
    readonly showsActions: boolean;
    readonly canCopy: boolean;
    readonly copied: boolean;
    readonly canSave: boolean;
    /** Its result can be the input of a next step. */
    readonly canContinue: boolean;
    /** The options that matter this way. */
    readonly options: readonly OptionView[];
    /** One of them is not at its first value — they can be reset. */
    readonly optionsChanged: boolean;
}

/** A step taken, and why it failed, if it did. */
export interface StepView {
    readonly id: EncodingId;
    readonly failure: Failure | null;
}

/** An encoding in the list to turn on or off. */
export interface Choice {
    readonly id: EncodingId;
    readonly group: GroupId;
    readonly on: boolean;
    /** It is the last one on — it cannot be turned off. */
    readonly last: boolean;
}

/** How a text becomes bytes. */
export interface SettingsView {
    readonly charset: CharsetId;
    readonly charsets: readonly CharsetId[];
    readonly bom: boolean;
    /** A byte order mark has something to change: a typed text is encoded in a Unicode charset. */
    readonly bomApplies: boolean;
    readonly lineEnding: LineEnding;
    /** How lines end has something to change: a typed text is encoded. */
    readonly lineEndingApplies: boolean;
    /** Decoding takes every likely layer off as soon as something is put in. */
    readonly unwrap: boolean;
}

export interface CoderView {
    readonly direction: Direction;
    /** What is converted: the text, or a file in its place. */
    readonly input: "text" | "file";
    /** The text as typed — kept while a file takes its place. */
    readonly text: string;
    readonly file: FileFacts | null;
    /** Why the file chosen last could not be taken. */
    readonly fileFailure: FileFailure | null;
    /** The largest file taken, in bytes — said when a larger one is refused. */
    readonly fileLimit: number;
    /** The text, when it is too long for the text box: the box gives way to it, shown by its length. */
    readonly longText: { readonly length: number } | null;
    readonly phase: Phase;
    /** How much is done, 0–100, while converting something big enough to take a while; null otherwise. */
    readonly progress: number | null;
    readonly canCancel: boolean;
    readonly canRetry: boolean;
    /** The steps taken on the input, in order — all of them, also those after the one shown. */
    readonly steps: readonly StepView[];
    /** How many of the steps the results are shown after: 0 for the input itself, up to every step. */
    readonly at: number;
    /** What the step shown gave — what the rows are the results of — when it is one and it worked. */
    readonly current: RowView | null;
    /** Encoding: each encoding turned on. Decoding: the readings found, likeliest first. */
    readonly rows: readonly RowView[];
    /** Decoding: readings found that look unlikely — shown apart, folded. */
    readonly weak: readonly RowView[];
    /** Decoding: the encodings whose reading gave the input back — nothing in it was encoded so. */
    readonly unchanged: readonly EncodingId[];
    /** Decoding: the encodings that could not read the input, and why. */
    readonly failed: readonly { readonly id: EncodingId; readonly failure: Failure }[];
    /** Encoding: the input looks encoded already, in this encoding. */
    readonly hint: EncodingId | null;
    /** Every encoding, in the order shown — those to turn on while encoding. */
    readonly choices: readonly Choice[];
    /** How many encodings are off. */
    readonly more: number;
    readonly settings: SettingsView;
    readonly canCopyAll: boolean;
    readonly copiedAll: boolean;
    /** The browser refused to copy, a moment ago. */
    readonly copyFailed: boolean;
}

/** How long typing must stop before it counts — the same as the blog's search. */
const SETTLE_MS = 1500;
/** How long "copied" (or "could not copy") shows. */
const NOTICE_MS = 2000;
/** How long the results before stay while new ones come. */
const STALE_MS = 150;
/** From how long a typed text the conversion waits for typing to pause. */
const LONG_INPUT = 2000;
const PAUSE_MS = 200;
/** From how many characters or bytes the conversion shows how far it has come, with a way to stop it. */
const BIG = 200_000;
/** How much of a result is shown; the whole is copied and saved. */
export const SHOWN_CHARACTERS = 20_000;
export const SHOWN_BYTES = 512;
/** How likely a reading must be to be shown with the others, not folded away. */
export const WEAK_SCORE = 0.2;

type Listener = (view: CoderView) => void;
type EventListener = (event: CoderEvent) => void;

/** The file taken, and its bytes once read. */
interface TakenFile<F> {
    readonly facts: F;
    readonly bytes: Uint8Array | null;
    readonly type: string;
}

const nothing = () => {};
const flag = (on: boolean): Flag => (on ? "true" : "false");
const ALL: readonly EncodingId[] = ENCODINGS.map((each) => each.id);
/** The failures a decoding row is left out of the list for: they say nothing of the input. */
const SILENT: ReadonlySet<Failure["reason"]> = new Set<Failure["reason"]>(["needs-bytes", "empty", "unsupported"]);

/** The page's state. `F` is the platform's file. */
export class CoderModel<F extends FileFacts> {
    readonly #converting: Converting;
    readonly #keeping: Keeping;
    readonly #files: Files<F>;
    readonly #clipboard: Clipboard;
    readonly #timers: Timers;
    readonly #address: Address;
    readonly #fileLimit: number;
    readonly #listeners = new Set<Listener>();
    readonly #eventListeners = new Set<EventListener>();
    readonly #unwatch: () => void;

    #preferences: Preferences;
    #text = "";
    #file: TakenFile<F> | null = null;
    #fileFailure: FileFailure | null = null;
    /** The steps taken on the input — a way through it, kept while someone moves along it. */
    #steps: EncodingId[] = [];
    /** How many of them the results are shown after. */
    #at = 0;

    /** The conversion of what is there now. */
    #conversion: Conversion | null = null;
    /** The conversion shown a moment ago, before the input changed. */
    #stale: Conversion | null = null;
    #phase: Phase = "empty";
    #progress: number | null = null;
    #job: ConversionJob | null = null;
    /** Counts each start, so what a newer start overtook is let go. */
    #turn = 0;
    /** The last start was to decode to the end — a retry of it does the same. */
    #following = false;
    #fileTurn = 0;
    #disposed = false;

    /** The addresses made to show images, by the bytes they show. */
    readonly #images = new Map<Uint8Array, string>();

    #copied: EncodingId | "all" | "step" | null = null;
    #copyFailed = false;
    #counted: string | null = null;

    #stopStale: () => void = nothing;
    #stopNotice: () => void = nothing;
    #stopCount: () => void = nothing;
    #stopPause: () => void = nothing;

    #view: CoderView;

    /**
     * Opens on the tab the address names, or else on the one used last. `fileLimit` is the largest file taken, in bytes:
     * what is converted is held in memory whole.
     */
    constructor(
        converting: Converting,
        keeping: Keeping,
        files: Files<F>,
        clipboard: Clipboard,
        timers: Timers,
        address: Address,
        fileLimit: number,
    ) {
        this.#converting = converting;
        this.#keeping = keeping;
        this.#files = files;
        this.#clipboard = clipboard;
        this.#timers = timers;
        this.#address = address;
        this.#fileLimit = fileLimit;
        const kept = keeping.load();
        const named = address.read().tab;
        this.#preferences = { ...kept, direction: named === "encode" || named === "decode" ? named : kept.direction };
        this.#view = this.#viewNow();
        this.#unwatch = keeping.watch((preferences) => this.#adopt(preferences));
    }

    get view(): CoderView {
        return this.#view;
    }

    /** `run` now, and at every change until the returned function is called — the store contract Svelte reads. */
    subscribe(run: Listener): () => void {
        run(this.#view);
        this.#listeners.add(run);
        return () => {
            this.#listeners.delete(run);
        };
    }

    /** `listener` hears each thing that happens, until the returned function is called. */
    onEvent(listener: EventListener): () => void {
        this.#eventListeners.add(listener);
        return () => {
            this.#eventListeners.delete(listener);
        };
    }

    /**
     * Encoding or decoding chosen in the tabs: the address says it, also when it was the way already (from the
     * explanations' tab). A way changed lets go of the steps taken: they were steps of the other way.
     */
    setDirection(direction: Direction): void {
        this.#address.write({ tab: direction, encoding: null });
        if (direction === this.#preferences.direction) return;
        this.#turnTo(direction);
        this.#emit({ type: "direction", direction });
        this.#run(this.#unwrapping());
    }

    /** The text typed — it takes the place of a file. */
    setText(text: string): void {
        if (this.#file === null && text === this.#text) return;
        this.#text = text;
        this.#file = null;
        this.#fileTurn += 1;
        this.#fileFailure = null;
        this.#newInput();
        this.#run(this.#unwrapping());
    }

    /**
     * A file chosen or dropped — it takes the place of the text, which is kept for when the file is taken away. One
     * larger than the limit is refused before it is read, and the text comes back in its place.
     */
    chooseFile(file: F): void {
        this.#fileTurn += 1;
        const turn = this.#fileTurn;
        if (file.size > this.#fileLimit) {
            this.#file = null;
            this.#fileFailure = "too-large";
            this.#newInput();
            this.#run(this.#unwrapping());
            return;
        }
        this.#file = { facts: file, bytes: null, type: file.type };
        this.#fileFailure = null;
        this.#newInput();
        this.#run();
        void this.#files.read(file).then((read) => {
            if (this.#disposed || turn !== this.#fileTurn) return;
            if (read.ok) this.#file = { facts: file, bytes: read.file.bytes, type: read.file.type };
            else {
                this.#file = null;
                this.#fileFailure = read.failure;
            }
            this.#run(this.#unwrapping());
        });
    }

    /** Back to the text. */
    clearFile(): void {
        if (this.#file === null && this.#fileFailure === null) return;
        this.#file = null;
        this.#fileTurn += 1;
        this.#fileFailure = null;
        this.#newInput();
        this.#run(this.#unwrapping());
    }

    /** Takes the result of `id` as the input of a next step — after the step shown; the steps after it are let go. */
    continueWith(id: EncodingId): void {
        const result = this.#conversion?.rows.find((row) => row.id === id)?.result;
        if (!result?.ok) return;
        this.#steps = [...this.#taken(), id];
        this.#at = this.#steps.length;
        this.#emit({
            type: "continue",
            direction: this.#preferences.direction,
            encoding: id,
            steps: this.#at,
        });
        this.#run();
    }

    /** Shows the results after the first `count` steps — 0 for the input itself. Every step is kept, to come back to. */
    goTo(count: number): void {
        if (count < 0 || count > this.#steps.length || count === this.#at) return;
        this.#at = count;
        this.#run();
    }

    /**
     * Decoding every layer at once — the likeliest reading, and the likeliest reading of that, while one is likely
     * enough — from now on, or one layer at a time. Turned on, what is there is decoded to the end now; turned off, it
     * goes back to one layer.
     */
    setUnwrap(on: boolean): void {
        if (on === this.#preferences.unwrap) return;
        this.#keep({ ...this.#preferences, unwrap: on });
        this.#emit({ type: "setting", setting: "unwrap", value: flag(on) });
        if (this.#preferences.direction !== "decode") {
            this.#show();
            return;
        }
        if (!on) this.#letGoOfSteps();
        this.#run(on);
    }

    /** Encoding, when the input looks encoded already: decodes it instead. */
    useHint(): void {
        const hint = this.#view.hint;
        if (hint === null) return;
        this.#emit({ type: "hint", encoding: hint });
        this.#turnTo("decode");
        this.#run(this.#unwrapping());
    }

    /** Turns `id` on or off for encoding — never the last one off. */
    toggle(id: EncodingId, on: boolean): void {
        const encodings = this.#preferences.encodings;
        if (on === encodings.includes(id)) return;
        const next = on ? inOrder([...encodings, id]) : encodings.filter((each) => each !== id);
        if (next.length === 0) return;
        this.#keep({ ...this.#preferences, encodings: next });
        this.#emit({ type: "encoding", encoding: id, action: on ? "on" : "off", count: next.length });
        if (this.#preferences.direction === "encode") this.#run();
        else this.#show();
    }

    /** Back to the encodings on at first. */
    resetEncodings(): void {
        const encodings = this.#preferences.encodings;
        if (encodings.length === DEFAULT_ENCODINGS.length && encodings.every((id, at) => id === DEFAULT_ENCODINGS[at]))
            return;
        this.#keep({ ...this.#preferences, encodings: DEFAULT_ENCODINGS });
        if (this.#preferences.direction === "encode") this.#run();
        else this.#show();
    }

    /** Sets an option of `id`; a value it does not take gives way to the first one. */
    setOption(id: EncodingId, key: string, value: string | boolean): void {
        const spec = encoding(id).options.find((each) => each.key === key);
        if (!spec) return;
        const current = readOptions(id, this.#preferences.options[id] ?? {});
        if (current[key] === value) return;
        const next = readOptions(id, { ...current, [key]: value });
        this.#keep({ ...this.#preferences, options: { ...this.#preferences.options, [id]: next } });
        this.#emit({
            type: "option",
            encoding: id,
            option: key,
            value: spec.kind === "text" ? "text" : String(next[key]),
        });
        this.#run();
    }

    /** Every option of `id` back to its first value. */
    resetOptions(id: EncodingId): void {
        if (this.#preferences.options[id] === undefined) return;
        const options = { ...this.#preferences.options };
        delete options[id];
        this.#keep({ ...this.#preferences, options });
        this.#run();
    }

    setCharset(id: CharsetId): void {
        if (id === this.#preferences.charset) return;
        this.#keep({ ...this.#preferences, charset: id });
        this.#emit({ type: "setting", setting: "charset", value: id });
        this.#run();
    }

    setBom(on: boolean): void {
        if (on === this.#preferences.bom) return;
        this.#keep({ ...this.#preferences, bom: on });
        this.#emit({ type: "setting", setting: "bom", value: flag(on) });
        this.#run();
    }

    setLineEnding(lineEnding: LineEnding): void {
        if (lineEnding === this.#preferences.lineEnding) return;
        this.#keep({ ...this.#preferences, lineEnding });
        this.#emit({ type: "setting", setting: "line_ending", value: lineEnding });
        this.#run();
    }

    /** Stops the conversion. */
    cancel(): void {
        if (this.#phase !== "converting") return;
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#stopPause();
        this.#phase = "cancelled";
        this.#progress = null;
        this.#dropStale();
        this.#show();
    }

    /** Converts again what was cancelled or failed, as it was started — to the end, when it was decoded so. */
    retry(): void {
        if (this.#phase !== "cancelled" && this.#phase !== "failed") return;
        this.#run(this.#following);
    }

    /** Copies the result of `id`, whole. Call it inside the press. */
    copy(id: EncodingId): void {
        const text = this.#fullText(id);
        if (text === null) return;
        this.#write(text, id);
    }

    /** Copies every result shown while encoding, each after its name. Call it inside the press. */
    copyAll(name: (id: EncodingId) => string): void {
        if (!this.#view.canCopyAll) return;
        const lines = this.#view.rows
            .filter((row) => row.state === "value")
            .map((row) => [row.id, this.#fullText(row.id)] as const)
            .filter((entry): entry is readonly [EncodingId, string] => entry[1] !== null)
            .map(([id, text]) => `${name(id)}: ${text}`);
        if (lines.length === 0) return;
        this.#write(lines.join("\n"), "all");
    }

    /** Saves the result of `id` as a file. Call it inside the press. */
    save(id: EncodingId): void {
        const row = this.#conversion?.rows.find((each) => each.id === id);
        if (!row?.result.ok) return;
        this.#saveOutput(row.result.value, id);
    }

    #saveOutput(output: Output, id: EncodingId): void {
        const direction = this.#preferences.direction;
        const file = savedFile(output);
        this.#files.save(file.content, `${direction}d-${id}.${file.extension}`, file.type);
        this.#emit({ type: "download", direction, encoding: id });
    }

    /** Copies what the step shown gave, whole. Call it inside the press. */
    copyStep(): void {
        const output = this.#stepOutput();
        if (output === null || output.text === null) return;
        this.#write(output.text, "step");
    }

    /** Saves what the step shown gave as a file. Call it inside the press. */
    saveStep(): void {
        const output = this.#stepOutput();
        const id = this.#steps[this.#at - 1];
        if (output === null || id === undefined) return;
        this.#saveOutput(output, id);
    }

    /** Stops everything: the conversion (and what it holds), the timers, the watching, the images' addresses. */
    dispose(): void {
        this.#disposed = true;
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#converting.close();
        this.#stopStale();
        this.#stopNotice();
        this.#stopCount();
        this.#stopPause();
        this.#unwatch();
        for (const url of this.#images.values()) this.#files.release(url);
        this.#images.clear();
        this.#listeners.clear();
        this.#eventListeners.clear();
    }

    /** What is converted, or how, changed: the results start over. With `follow`, decoding takes likely readings on. */
    #run(follow = false): void {
        this.#turn += 1;
        this.#following = follow;
        const turn = this.#turn;
        this.#job?.cancel();
        this.#job = null;
        this.#stopCount();
        this.#stopPause();
        this.#progress = null;
        const input = this.#input();
        if (input === null) {
            this.#conversion = null;
            this.#dropStale();
            this.#phase = this.#file !== null ? "reading" : "empty";
            this.#show();
            return;
        }
        if (this.#conversion !== null) {
            this.#stale = this.#conversion;
            this.#stopStale();
            this.#stopStale = this.#timers.after(STALE_MS, () => {
                this.#dropStale();
                this.#show();
            });
        }
        this.#conversion = null;
        this.#phase = "converting";
        const request = this.#request(input, follow);
        const big = sizeOf(input) >= BIG;
        const start = () => {
            const job = this.#converting.start(request, (done, total) => {
                if (turn !== this.#turn || !big || total === 0) return;
                this.#progress = Math.floor((done / total) * 100);
                this.#show();
            });
            this.#job = job;
            void job.outcome.then((outcome) => this.#finish(turn, outcome, follow));
        };
        if (input.kind === "text" && input.text.length > LONG_INPUT)
            this.#stopPause = this.#timers.after(PAUSE_MS, start);
        else start();
        this.#show();
    }

    #finish(turn: number, outcome: ConversionOutcome, follow: boolean): void {
        if (this.#disposed || turn !== this.#turn) return;
        this.#job = null;
        this.#progress = null;
        this.#dropStale();
        if (outcome.kind !== "done") {
            this.#phase = outcome.kind === "cancelled" ? "cancelled" : "failed";
            this.#show();
            return;
        }
        const conversion = outcome.conversion;
        if (follow) {
            this.#steps = conversion.steps.map((step) => step.id);
            this.#at = this.#steps.length;
        }
        this.#conversion = conversion;
        this.#phase = "done";
        this.#show();
        this.#releaseImages();
        this.#scheduleCount();
    }

    #request(input: Input, follow: boolean): ConversionRequest {
        const preferences = this.#preferences;
        const decoding = preferences.direction === "decode";
        return {
            input,
            direction: preferences.direction,
            steps: this.#taken(),
            encodings: decoding ? ALL : preferences.encodings,
            options: preferences.options,
            settings: { charset: preferences.charset, bom: preferences.bom, lineEnding: preferences.lineEnding },
            detect: !decoding,
            follow,
        };
    }

    #input(): Input | null {
        if (this.#file !== null)
            return this.#file.bytes === null
                ? null
                : { kind: "bytes", bytes: this.#file.bytes, mime: this.#file.type === "" ? null : this.#file.type };
        return this.#text === "" ? null : { kind: "text", text: this.#text };
    }

    #dropStale(): void {
        this.#stopStale();
        this.#stopStale = nothing;
        this.#stale = null;
    }

    /** What another tab chose — all but its way: each page stays on its own tab, as its address says. */
    #adopt(preferences: Preferences): void {
        if (this.#disposed) return;
        this.#preferences = { ...preferences, direction: this.#preferences.direction };
        this.#run();
    }

    /**
     * Something else is to be converted. Decoding, the steps are let go: they were read from what was there — the way
     * that value was encoded — and say nothing of another. Encoding, they are a way someone built, kept for what comes.
     */
    #newInput(): void {
        if (this.#preferences.direction === "decode") this.#letGoOfSteps();
    }

    #letGoOfSteps(): void {
        this.#steps = [];
        this.#at = 0;
    }

    /** The steps the results are shown after. */
    #taken(): EncodingId[] {
        return this.#steps.slice(0, this.#at);
    }

    /** Whether what starts over now is decoded to the end: decoding, with every layer to be taken off. */
    #unwrapping(): boolean {
        return this.#preferences.direction === "decode" && this.#preferences.unwrap;
    }

    /** Turns to the other tab: kept for the next time, in the address, and the steps of the way before let go. */
    #turnTo(direction: Direction): void {
        this.#keep({ ...this.#preferences, direction });
        this.#address.write({ tab: direction, encoding: null });
        this.#letGoOfSteps();
    }

    /** Keeps `preferences` as the domain makes them sound — as a later load gives them back. */
    #keep(preferences: Preferences): void {
        this.#preferences = settled(preferences);
        this.#keeping.save(this.#preferences);
    }

    /** The whole text of the result of `id`: a text, or bytes that are one; null for bytes that are not. */
    #fullText(id: EncodingId): string | null {
        const row = this.#conversion?.rows.find((each) => each.id === id);
        if (!row?.result.ok || row.unchanged) return null;
        return row.result.value.text;
    }

    /** What the step shown now gave, when it worked. */
    #stepOutput(): Output | null {
        const last = this.#conversion?.steps.at(-1);
        return last?.result.ok && this.#at > 0 ? last.result.value : null;
    }

    #write(text: string, what: EncodingId | "all" | "step"): void {
        const direction = this.#preferences.direction;
        void this.#clipboard.write(text).then((done) => {
            if (this.#disposed) return;
            this.#stopNotice();
            this.#copied = done ? what : null;
            this.#copyFailed = !done;
            if (done) this.#emit({ type: "copy", direction, encoding: what });
            this.#show();
            this.#stopNotice = this.#timers.after(NOTICE_MS, () => {
                this.#copied = null;
                this.#copyFailed = false;
                this.#show();
            });
        });
    }

    /** Counts the conversion shown, once the input stays the same a moment — a file at once. */
    #scheduleCount(): void {
        const conversion = this.#conversion;
        if (conversion === null || this.#view.rows.length === 0) return;
        const direction = this.#preferences.direction;
        const method = this.#file !== null ? "file" : "text";
        const key = JSON.stringify([direction, method, this.#file?.facts.name ?? this.#text, this.#taken()]);
        if (key === this.#counted) return;
        const top = direction === "decode" && this.#view.rows[0]?.likely ? this.#view.rows[0].id : "none";
        const event: CoderEvent = {
            type: "convert",
            direction,
            method,
            count: this.#view.rows.length,
            steps: this.#at,
            top,
        };
        const count = () => {
            this.#counted = key;
            this.#emit(event);
        };
        if (method === "file") count();
        else this.#stopCount = this.#timers.after(SETTLE_MS, count);
    }

    #emit(event: CoderEvent): void {
        for (const listener of this.#eventListeners) listener(event);
    }

    #show(): void {
        if (this.#disposed) return;
        this.#view = this.#viewNow();
        for (const listener of this.#listeners) listener(this.#view);
    }

    /** Lets go of the images' addresses no result shown holds. */
    #releaseImages(): void {
        const held = new Set<Uint8Array>();
        for (const conversion of [this.#conversion, this.#stale])
            for (const row of conversion?.rows ?? [])
                if (row.result.ok && row.result.value.kind === "bytes") held.add(row.result.value.bytes);
        for (const [bytes, url] of [...this.#images]) {
            if (held.has(bytes)) continue;
            this.#files.release(url);
            this.#images.delete(bytes);
        }
    }

    #image(bytes: Uint8Array, mime: string | null): string | null {
        const type = sniff(bytes)?.image ? sniff(bytes)!.mime : mime?.startsWith("image/") ? mime : null;
        if (type === null) return null;
        let url = this.#images.get(bytes);
        if (url === undefined) {
            const made = this.#files.show(bytes, type);
            if (made === null) return null;
            url = made;
            this.#images.set(bytes, url);
        }
        return url;
    }

    #viewNow(): CoderView {
        const preferences = this.#preferences;
        const direction = preferences.direction;
        const decoding = direction === "decode";
        const shown = this.#conversion ?? this.#stale;
        const state: RowState = this.#conversion !== null ? "value" : "stale";
        let rows: RowView[] = [];
        let weak: RowView[] = [];
        let unchanged: EncodingId[] = [];
        let failed: { id: EncodingId; failure: Failure }[] = [];
        const stepFailed = shown?.steps.some((step) => !step.result.ok) ?? false;
        if (shown !== null && !stepFailed) {
            if (decoding) {
                const read = readings(shown.rows);
                const found = read.found.map(({ row, alike }, index) =>
                    this.#row(row, state, index === 0 && row.score >= HINT_SCORE, alike),
                );
                const scores = new Map(read.found.map(({ row }) => [row.id, row.score]));
                rows = found.filter((row) => (scores.get(row.id) ?? 0) >= WEAK_SCORE);
                weak = found.filter((row) => (scores.get(row.id) ?? 0) < WEAK_SCORE);
                unchanged = [...read.unchanged];
                failed = read.failed
                    .filter((row) => !row.result.ok && !SILENT.has(row.result.failure.reason))
                    .map((row) => ({ id: row.id, failure: row.result.ok ? { reason: "format" } : row.result.failure }));
            } else rows = shown.rows.map((row) => this.#row(row, state, false, []));
        } else if (this.#phase === "converting" && !decoding)
            rows = preferences.encodings.map((id) => {
                const options = this.#options(id);
                return {
                    id,
                    group: encoding(id).group,
                    state: "pending",
                    output: null,
                    failure: null,
                    likely: false,
                    alike: [],
                    showsActions: false,
                    canCopy: false,
                    copied: false,
                    canSave: false,
                    canContinue: false,
                    options,
                    optionsChanged: options.some((each) => each.changed),
                };
            });
        const steps: StepView[] = this.#steps.map((id, index) => {
            const result = shown?.steps[index]?.result;
            return { id, failure: result && !result.ok ? result.failure : null };
        });
        const lastStep = shown?.steps.at(-1);
        const current: RowView | null =
            this.#at > 0 && lastStep?.result.ok
                ? {
                      ...this.#row(
                          { id: lastStep.id, result: lastStep.result, score: 0, unchanged: false },
                          state,
                          false,
                          [],
                      ),
                      copied: state === "value" && this.#copied === "step",
                      canContinue: false,
                      options: [],
                      optionsChanged: false,
                  }
                : null;
        const typed = this.#file === null;
        const unicode = charset(preferences.charset).unicode;
        const encodings = preferences.encodings;
        return {
            direction,
            input: typed ? "text" : "file",
            text: this.#text,
            file: this.#file?.facts ?? null,
            fileFailure: this.#fileFailure,
            fileLimit: this.#fileLimit,
            longText: typed && !fitsTheBox(this.#text) ? { length: this.#text.length } : null,
            phase: this.#phase,
            progress: this.#progress,
            canCancel: this.#phase === "converting" && this.#progress !== null,
            canRetry: this.#phase === "cancelled" || this.#phase === "failed",
            steps,
            at: this.#at,
            current,
            rows,
            weak,
            unchanged,
            failed,
            hint:
                !decoding && this.#conversion?.hint && this.#at === 0 && !stepFailed ? this.#conversion.hint.id : null,
            choices: ENCODINGS.map(({ id, group }) => ({
                id,
                group,
                on: encodings.includes(id),
                last: encodings.length === 1 && encodings[0] === id,
            })),
            more: ENCODINGS.length - encodings.length,
            settings: {
                charset: preferences.charset,
                charsets: CHARSETS.map((each) => each.id),
                bom: preferences.bom,
                bomApplies: !decoding && typed && unicode,
                lineEnding: preferences.lineEnding,
                lineEndingApplies: !decoding && typed,
                unwrap: preferences.unwrap,
            },
            canCopyAll: !decoding && rows.some((row) => row.state === "value" && row.canCopy),
            copiedAll: this.#copied === "all",
            copyFailed: this.#copyFailed,
        };
    }

    #row(row: Result, state: RowState, likely: boolean, alike: readonly EncodingId[]): RowView {
        const output = row.result.ok ? this.#output(row.result.value) : null;
        const copyable = output !== null && (output.kind === "text" || output.text !== null);
        const current = state === "value";
        const options = this.#options(row.id);
        return {
            id: row.id,
            group: encoding(row.id).group,
            state: row.result.ok ? state : "failed",
            output,
            failure: row.result.ok ? null : row.result.failure,
            likely,
            alike,
            showsActions: row.result.ok,
            canCopy: current && copyable,
            copied: current && this.#copied === row.id,
            canSave: current && output !== null,
            canContinue: current && output !== null,
            options,
            optionsChanged: options.some((each) => each.changed),
        };
    }

    #output(output: Output): OutputView {
        if (output.kind === "text")
            return {
                kind: "text",
                text: output.text.slice(0, SHOWN_CHARACTERS),
                truncated: output.text.length > SHOWN_CHARACTERS,
                length: output.text.length,
            };
        return {
            kind: "bytes",
            size: output.bytes.length,
            text: output.text === null ? null : output.text.slice(0, SHOWN_CHARACTERS),
            truncated: output.text !== null && output.text.length > SHOWN_CHARACTERS,
            hex: hexLines(output.bytes.subarray(0, SHOWN_BYTES)),
            hexTruncated: output.bytes.length > SHOWN_BYTES,
            mime: output.mime,
            fileKind: sniff(output.bytes)?.extension ?? null,
            image: this.#image(output.bytes, output.mime),
            charset: output.charset,
            hrp: output.hrp,
            witness: output.witness,
        };
    }

    /** The options of `id` that matter the way chosen: all while encoding, those that read while decoding. */
    #options(id: EncodingId): OptionView[] {
        const decoding = this.#preferences.direction === "decode";
        const values = readOptions(id, this.#preferences.options[id] ?? {});
        const initial = readOptions(id);
        return encoding(id)
            .options.filter((spec) => !decoding || spec.decode === true)
            .map((spec) => ({ spec, value: values[spec.key]!, changed: values[spec.key] !== initial[spec.key] }));
    }
}

const sizeOf = (input: Input) => (input.kind === "text" ? input.text.length : input.bytes.length);

/** Bytes in hexadecimal, sixteen to a line in pairs: `48 65 6c 6c 6f`. */
export function hexLines(bytes: Uint8Array): string {
    const lines: string[] = [];
    for (let at = 0; at < bytes.length; at += 16)
        lines.push(Array.from(bytes.subarray(at, at + 16), (byte) => byte.toString(16).padStart(2, "0")).join(" "));
    return lines.join("\n");
}
