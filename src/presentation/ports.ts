// What the page asks of the outside, beyond the domain's use cases: files, the clipboard, time, the address. The data
// layer implements these by their shape — it cannot import this layer — and the composition root's compiler checks they
// fit.

import type { Direction } from "$domain";

/** What the page shows of a file — the platform's file has at least these. */
export interface FileFacts {
    readonly name: string;
    /** In bytes. */
    readonly size: number;
    /** Its type as the browser gives it; "" for none. */
    readonly type: string;
}

/** Why a file could not be taken: larger than the limit, or the browser could not read it. */
export type FileFailure = "too-large" | "unreadable";

/** Files: one chosen read whole, a result saved, an image result shown. `F` is the platform's file. */
export interface Files<F> {
    /** The bytes of `file`, or that the browser could not read it. Never rejects. */
    read(
        file: F,
    ): Promise<{ ok: true; file: { bytes: Uint8Array; type: string } } | { ok: false; failure: "unreadable" }>;
    /** Saves `content` as a file named `name`. Call it inside the press. */
    save(content: Uint8Array | string, name: string, type: string): { ok: boolean };
    /** An address that shows `bytes` as `type`, or null; `release` lets it go. */
    show(bytes: Uint8Array, type: string): string | null;
    release(url: string): void;
}

/** Puts text on the clipboard. */
export interface Clipboard {
    /**
     * Copies `text`, saying whether the browser let it. Called inside the press that asked for it, before anything is
     * awaited — browsers copy only in the turn of the user's action. It never rejects: a refusal comes back as false.
     */
    write(text: string): Promise<boolean>;
}

/** The page's own time: when a notice goes away, when typing has settled. */
export interface Timers {
    /** Runs `run` after `ms` milliseconds; gives back what stops it (harmless after it ran). */
    after(ms: number, run: () => void): () => void;
}

/** A tab: encoding, decoding, or the encodings explained. */
export type Tab = Direction | "encodings";

/** Where the address points: a tab, and on the explanations an encoding — as written, maybe one nobody knows. */
export interface AddressPlace {
    /** Null when the address names no tab, or one it does not know. */
    readonly tab: Tab | null;
    /** The encoding named with the explanations; null with any other tab, or none named. */
    readonly encoding: string | null;
}

/** The page's address — the encoder and decoder keeps its place there, in parameters of its own, and touches no other. */
export interface Address {
    read(): AddressPlace;
    /** Puts `place` in the address, without a step in the history. Never throws. */
    write(place: { readonly tab: Tab; readonly encoding: string | null }): void;
}
