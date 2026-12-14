// Converting through the port that does it — a worker in the browser, so the page never stops on a long input.

import type { Conversion, ConversionRequest } from "./convert";

/** Hears how many of the results are done. */
export type Progress = (done: number, total: number) => void;

export type ConversionOutcome =
    | { readonly kind: "done"; readonly conversion: Conversion }
    | { readonly kind: "cancelled" }
    /** The worker could not start or broke (a page whose CSP refuses it). */
    | { readonly kind: "failed" };

/** A conversion under way: what it comes to, and a way to stop it. */
export interface ConversionJob {
    readonly outcome: Promise<ConversionOutcome>;
    cancel(): void;
}

/** The port the conversion goes through. One job at a time: starting one cancels the one before. */
export interface Converter {
    start(request: ConversionRequest, progress: Progress): ConversionJob;
    /** Cancels the job under way and lets go of what converting holds; a later start takes it up again. */
    close(): void;
}

/** Converting an input. */
export class Converting {
    readonly #converter: Converter;

    constructor(converter: Converter) {
        this.#converter = converter;
    }

    /** Starts `request`; the job before, if any, is cancelled. */
    start(request: ConversionRequest, progress: Progress): ConversionJob {
        return this.#converter.start(request, progress);
    }

    /** Stops for good — the page is leaving. */
    close(): void {
        this.#converter.close();
    }
}
