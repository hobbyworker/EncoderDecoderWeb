// What the page and the converting worker say to each other, and the worker's side of it. Jobs run one at a time; a new
// one cancels those before it, which stop between two results.

import { Charsets, convert, type Conversion, type ConversionPorts, type ConversionRequest } from "$domain";
import { BrowserCompressor, browserStreams } from "./compressor";
import { BrowserCharsets } from "./legacy-charsets";

export type ToWorker =
    | { readonly type: "start"; readonly id: number; readonly request: ConversionRequest }
    | { readonly type: "cancel"; readonly id: number };

export type JobResult =
    | { readonly kind: "done"; readonly conversion: Conversion }
    | { readonly kind: "cancelled" }
    | { readonly kind: "failed" };

export type FromWorker =
    | { readonly type: "progress"; readonly id: number; readonly done: number; readonly total: number }
    | { readonly type: "result"; readonly id: number; readonly result: JobResult };

/** The worker's global scope, as far as converting uses it. */
export interface WorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<ToWorker>) => void): void;
    postMessage(message: FromWorker): void;
}

/** Answers the page's jobs in `scope` with `ports`. `pause` gives the event loop a turn, in which a cancel can arrive. */
export function serveConverting(scope: WorkerScope, ports: ConversionPorts, pause: () => Promise<void>): void {
    const cancelled = new Set<number>();
    let queue = Promise.resolve();
    let newest = 0;
    scope.addEventListener("message", ({ data }) => {
        if (data.type === "cancel") {
            cancelled.add(data.id);
            return;
        }
        // Each job cancels the one before, which cancelled the one before it.
        if (newest) cancelled.add(newest);
        newest = data.id;
        const { id, request } = data;
        queue = queue.then(async () => {
            let result: JobResult;
            try {
                await pause();
                const conversion = cancelled.has(id)
                    ? null
                    : await convert(
                          request,
                          ports,
                          (done, total) => scope.postMessage({ type: "progress", id, done, total }),
                          () => cancelled.has(id),
                      );
                result = conversion ? { kind: "done", conversion } : { kind: "cancelled" };
            } catch {
                // Whatever broke, the page hears of it and the jobs after this one still run.
                result = { kind: "failed" };
            }
            cancelled.delete(id);
            scope.postMessage({ type: "result", id, result });
        });
    });
}

/**
 * The worker's side in the browser: the jobs heard in `scope` converted with the browser's older charsets and its
 * compression. `pause` gives the event loop a turn (the worker's timer).
 */
export function serveInWorker(scope: WorkerScope, pause: () => Promise<void>): void {
    serveConverting(
        scope,
        { charsets: new Charsets(new BrowserCharsets()), compressor: new BrowserCompressor(browserStreams()) },
        pause,
    );
}
