// The page's side and the worker's side of converting, joined by a message channel in memory: results come back, a
// newer job cancels the one before, progress is heard, and a worker that cannot start or breaks fails the job alone.

import { describe, expect, it } from "vitest";
import { DEFAULT_ENCODINGS, type ConversionRequest } from "$domain";
import {
    serveConverting,
    serveInWorker,
    WorkerConverter,
    type ConvertWorker,
    type FromWorker,
    type ToWorker,
    type WorkerScope,
} from "$data";
import { settle } from "../support/fakes";
import { ports } from "../support/ports";

const request = (text: string, more: Partial<ConversionRequest> = {}): ConversionRequest => ({
    input: { kind: "text", text },
    direction: "encode",
    steps: [],
    encodings: DEFAULT_ENCODINGS,
    options: {},
    settings: { charset: "utf-8", bom: false, lineEnding: "lf" },
    detect: false,
    follow: false,
    ...more,
});

const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

/** A worker in memory: what the page posts goes to `serve` (`serveConverting` with the tests' ports), and back. */
function memoryWorker(
    serve: (scope: WorkerScope) => void = (scope) => serveConverting(scope, ports, pause),
): ConvertWorker & { terminated: boolean } {
    const toWorker = new Set<(event: MessageEvent<ToWorker>) => void>();
    const worker: ConvertWorker & { terminated: boolean } = {
        onmessage: null,
        onerror: null,
        terminated: false,
        postMessage: (message) => {
            queueMicrotask(() => {
                for (const listener of toWorker) listener({ data: message } as MessageEvent<ToWorker>);
            });
        },
        terminate: () => {
            worker.terminated = true;
        },
    };
    const scope: WorkerScope = {
        addEventListener: (_, listener) => toWorker.add(listener),
        postMessage: (message: FromWorker) => {
            queueMicrotask(() => worker.onmessage?.({ data: message } as MessageEvent<FromWorker>));
        },
    };
    serve(scope);
    return worker;
}

describe("converting through a worker", () => {
    it("converts in the browser's worker with the browser's older charsets and its compression", async () => {
        const converter = new WorkerConverter(() => memoryWorker((scope) => serveInWorker(scope, pause)));
        const job = converter.start(
            request("한글", {
                encodings: ["hex", "gzip"],
                settings: { charset: "euc-kr", bom: false, lineEnding: "lf" },
            }),
            () => {},
        );
        await settle();
        const outcome = await job.outcome;
        expect(outcome.kind).toBe("done");
        if (outcome.kind !== "done") return;
        const [hex, gzip] = outcome.conversion.rows;
        expect(hex?.result).toEqual({ ok: true, value: { kind: "text", text: "c7d1b1db" } });
        expect(gzip?.result.ok).toBe(true);
    });

    it("gives the conversion back, and the progress on the way", async () => {
        const converter = new WorkerConverter(memoryWorker);
        const heard: [number, number][] = [];
        const job = converter.start(request("hi"), (done, total) => heard.push([done, total]));
        await settle();
        const outcome = await job.outcome;
        expect(outcome.kind).toBe("done");
        if (outcome.kind !== "done") return;
        const base64 = outcome.conversion.rows.find((row) => row.id === "base64")!;
        expect(base64.result).toEqual({ ok: true, value: { kind: "text", text: "aGk=" } });
        expect(heard.at(-1)).toEqual([DEFAULT_ENCODINGS.length, DEFAULT_ENCODINGS.length]);
    });

    it("cancels the job before when a newer one starts", async () => {
        const converter = new WorkerConverter(memoryWorker);
        const first = converter.start(request("one"), () => {});
        const second = converter.start(request("two"), () => {});
        await settle();
        expect((await first.outcome).kind).toBe("cancelled");
        expect((await second.outcome).kind).toBe("done");
    });

    it("cancels a job asked to stop", async () => {
        const converter = new WorkerConverter(memoryWorker);
        const job = converter.start(request("x".repeat(1000)), () => {});
        job.cancel();
        await settle();
        expect((await job.outcome).kind).toBe("cancelled");
    });

    it("fails the job when the worker cannot be made, and tries a new one next time", async () => {
        let refuse = true;
        const converter = new WorkerConverter(() => {
            if (refuse) throw new DOMException("refused", "SecurityError");
            return memoryWorker();
        });
        expect((await converter.start(request("a"), () => {}).outcome).kind).toBe("failed");
        refuse = false;
        const job = converter.start(request("a"), () => {});
        await settle();
        expect((await job.outcome).kind).toBe("done");
    });

    it("fails the jobs under way when the worker breaks, and lets it go", async () => {
        const made: ReturnType<typeof memoryWorker>[] = [];
        const converter = new WorkerConverter(() => {
            const worker = memoryWorker();
            made.push(worker);
            return worker;
        });
        const job = converter.start(request("a"), () => {});
        made[0]!.onerror?.({} as ErrorEvent);
        expect((await job.outcome).kind).toBe("failed");
        expect(made[0]!.terminated).toBe(true);
        converter.start(request("b"), () => {});
        expect(made).toHaveLength(2);
    });

    it("cancels what is under way when closed", async () => {
        const converter = new WorkerConverter(memoryWorker);
        const job = converter.start(request("a"), () => {});
        converter.close();
        expect((await job.outcome).kind).toBe("cancelled");
    });

    it("answers a job that throws with a failure, and goes on with the next", async () => {
        const converter = new WorkerConverter(memoryWorker);
        const broken = converter.start(request("a", { encodings: ["no-such-encoding" as never] }), () => {});
        await settle();
        expect((await broken.outcome).kind).toBe("failed");
        const next = converter.start(request("a"), () => {});
        await settle();
        expect((await next.outcome).kind).toBe("done");
    });
});
