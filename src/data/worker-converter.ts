// The converting port in the browser: jobs go to a worker, made the first time one is asked for. If the worker cannot
// be made or fails (a page whose CSP refuses it), the job fails and the next one tries a new worker.

import type { ConversionJob, ConversionOutcome, ConversionRequest, Converter, Progress } from "$domain";
import type { FromWorker, ToWorker } from "./converting-protocol";

/** A worker, as far as the converter uses it. */
export interface ConvertWorker {
    onmessage: ((event: MessageEvent<FromWorker>) => void) | null;
    onerror: ((event: ErrorEvent) => void) | null;
    postMessage(message: ToWorker): void;
    terminate(): void;
}

/** The converting worker, a piece built beside the module and found from it. */
export const spawnConvertWorker = (): ConvertWorker =>
    new Worker(new URL("./worker.ts", import.meta.url), { type: "module", name: "encoder-decoder" });

interface Waiting {
    readonly resolve: (outcome: ConversionOutcome) => void;
    readonly progress: Progress;
}

export class WorkerConverter implements Converter {
    readonly #spawn: () => ConvertWorker;
    #worker: ConvertWorker | null = null;
    #next = 1;
    readonly #waiting = new Map<number, Waiting>();

    constructor(spawn: () => ConvertWorker) {
        this.#spawn = spawn;
    }

    start(request: ConversionRequest, progress: Progress): ConversionJob {
        const id = this.#next++;
        const outcome = new Promise<ConversionOutcome>((resolve) => this.#waiting.set(id, { resolve, progress }));
        const worker = this.#open();
        if (!worker) this.#settle(id, { kind: "failed" });
        else worker.postMessage({ type: "start", id, request });
        return { outcome, cancel: () => this.#worker?.postMessage({ type: "cancel", id }) };
    }

    /** Stops the worker; jobs under way are cancelled. */
    close(): void {
        this.#worker?.terminate();
        this.#worker = null;
        for (const id of [...this.#waiting.keys()]) this.#settle(id, { kind: "cancelled" });
    }

    #open(): ConvertWorker | null {
        if (this.#worker) return this.#worker;
        let worker: ConvertWorker;
        try {
            worker = this.#spawn();
        } catch {
            // The page's CSP (worker-src) refused it.
            return null;
        }
        worker.onmessage = ({ data }) => {
            if (data.type === "progress") this.#waiting.get(data.id)?.progress(data.done, data.total);
            else this.#settle(data.id, data.result);
        };
        worker.onerror = () => {
            worker.terminate();
            if (this.#worker === worker) this.#worker = null;
            for (const id of [...this.#waiting.keys()]) this.#settle(id, { kind: "failed" });
        };
        this.#worker = worker;
        return worker;
    }

    #settle(id: number, result: ConversionOutcome): void {
        this.#waiting.get(id)?.resolve(result);
        this.#waiting.delete(id);
    }
}
