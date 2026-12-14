// The encodings explained: whether they are shown, and which page — the one about encodings in general, or a family's
// — with what each encoding of the family makes of the family's sample text and the drawing made of those results,
// converted when the page is shown, one conversion after another. It keeps the address in step while they are shown,
// and says when someone opened an explanation. No words, no DOM.

import {
    charset,
    encoding,
    isEncodingId,
    type ConversionJob,
    type ConversionOutcome,
    type ConversionRequest,
    type Converting,
    type EncodingId,
    type EncodingKind,
    type GroupId,
    type OptionValues,
} from "$domain";
import { hexLines } from "./coder-model";
import {
    diagramOf,
    diagramRequests,
    type DiagramRequest,
    type DiagramView,
    type ExampleView,
} from "./explain-diagrams";
import type { CoderEvent, ExplainPlacement } from "./events";
import { FAMILIES, familyOf, type Family, type FamilyId } from "./families";
import type { Address } from "./ports";

/** What the page about encodings in general advises, each piece with the encodings it names. */
export type AdviceId = "url" | "binary" | "address" | "html" | "code" | "people" | "size";

const ADVICE: readonly { readonly id: AdviceId; readonly encodings: readonly EncodingId[] }[] = [
    { id: "url", encodings: ["url"] },
    { id: "binary", encodings: ["base64"] },
    { id: "address", encodings: ["base64url"] },
    { id: "html", encodings: ["html"] },
    { id: "code", encodings: ["json", "javascript"] },
    { id: "people", encodings: ["hex", "hexdump"] },
    { id: "size", encodings: ["gzip", "base64"] },
];

/** An encoding of the family explained. */
export interface MemberView {
    readonly id: EncodingId;
    readonly kind: EncodingKind;
    readonly example: ExampleView;
}

/** A family in the explanations' list. */
export interface FamilyEntry {
    readonly id: FamilyId;
    readonly group: GroupId;
    /** Its page is the one shown. */
    readonly current: boolean;
    /** Its first encoding — the one its page opens at. */
    readonly first: EncodingId;
}

export interface Advice {
    readonly id: AdviceId;
    readonly encodings: readonly EncodingId[];
}

export interface ExplainView {
    /** The explanations are shown, in place of encoding and decoding. */
    readonly open: boolean;
    /** The family explained; null for the page about encodings in general. */
    readonly family: FamilyId | null;
    /** The encoding the page was opened at, when it is not the family's first — the page shows it; null otherwise. */
    readonly focus: EncodingId | null;
    /** The text the family's examples are made of; empty on the page about encodings in general. */
    readonly sample: string;
    readonly members: readonly MemberView[];
    /** The family's drawing: "pending" while it is made, null when there is none (or it cannot be made). */
    readonly diagram: DiagramView | "pending" | null;
    readonly list: readonly FamilyEntry[];
    readonly advice: readonly Advice[];
}

type Listener = (view: ExplainView) => void;
type EventListener = (event: CoderEvent) => void;

/** How the sample becomes bytes for the examples: UTF-8, as the explanations say. */
const SAMPLE_SETTINGS: ConversionRequest["settings"] = { charset: "utf-8", bom: false, lineEnding: "lf" };

/** Where a result is kept: the text, the encoding and the options it was made with. */
const resultKey = (text: string, id: EncodingId, options: OptionValues | undefined) =>
    JSON.stringify([text, id, options ?? null]);

const requestKey = (request: DiagramRequest) => JSON.stringify([request.text, request.encodings, request.options]);

export class ExplainModel {
    readonly #converting: Converting;
    readonly #address: Address;
    readonly #listeners = new Set<Listener>();
    readonly #eventListeners = new Set<EventListener>();

    #open: boolean;
    /** The encoding whose page is shown; null for the page about encodings in general. */
    #encoding: EncodingId | null;
    /** Each family's sample text — the language's; null until it is given. */
    #samples: Readonly<Record<FamilyId, string>> | null = null;
    /** The results made, by `resultKey`. */
    readonly #results = new Map<string, ExampleView>();
    /** The conversions still to make for the page shown, the one under way first. */
    #queue: DiagramRequest[] = [];
    #running: DiagramRequest | null = null;
    #job: ConversionJob | null = null;
    #turn = 0;
    #disposed = false;
    #view: ExplainView;

    /** Shown when the address names the explanations, at the encoding it names when that is one. */
    constructor(converting: Converting, address: Address) {
        this.#converting = converting;
        this.#address = address;
        const place = address.read();
        this.#open = place.tab === "encodings";
        this.#encoding = place.encoding !== null && isEncodingId(place.encoding) ? place.encoding : null;
        this.#view = this.#viewNow();
    }

    get view(): ExplainView {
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

    /** The explanations' tab chosen: they open at the page shown last. */
    show(): void {
        if (this.#open) return;
        this.#go(this.#encoding);
        this.#emit({ type: "explain", encoding: this.#encoding ?? "none", placement: "tab" });
    }

    /** Opens the page of `id`'s family, at `id`, from `placement`. */
    explain(id: EncodingId, placement: ExplainPlacement): void {
        if (this.#open && this.#encoding === id) return;
        this.#go(id);
        this.#emit({ type: "explain", encoding: id, placement });
    }

    /** Opens the page about encodings in general. */
    overview(): void {
        if (this.#open && this.#encoding === null) return;
        this.#go(null);
    }

    /** Encoding or decoding was chosen: the explanations give way, the page kept for when they are shown again. */
    close(): void {
        if (!this.#open) return;
        this.#open = false;
        this.#show();
    }

    /** The texts each family's examples are made of. */
    setSamples(samples: Readonly<Record<FamilyId, string>>): void {
        if (this.#samples !== null && FAMILIES.every((family) => samples[family.id] === this.#samples![family.id]))
            return;
        this.#samples = { ...samples };
        this.#examine();
        this.#show();
    }

    /** Stops the examples under way, and the converting. */
    dispose(): void {
        this.#disposed = true;
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#queue = [];
        this.#converting.close();
        this.#listeners.clear();
        this.#eventListeners.clear();
    }

    #go(id: EncodingId | null): void {
        this.#open = true;
        this.#encoding = id;
        this.#address.write({ tab: "encodings", encoding: id });
        this.#examine();
        this.#show();
    }

    /** The family shown, and its sample — null when there is none to convert. */
    #shown(): { readonly family: Family; readonly sample: string } | null {
        if (this.#encoding === null) return null;
        const family = familyOf(this.#encoding);
        const sample = this.#samples?.[family.id] ?? "";
        return sample === "" ? null : { family, sample };
    }

    /** Queues the conversions the page shown still needs — its examples, then its drawing's — and starts them. */
    #examine(): void {
        const shown = this.#open ? this.#shown() : null;
        if (shown === null) return;
        const { family, sample } = shown;
        const wanted = [
            { text: sample, encodings: family.members, options: {} },
            ...diagramRequests(family.id, sample, family.members),
        ].filter((request) =>
            request.encodings.some((id) => !this.#results.has(resultKey(request.text, id, request.options[id]))),
        );
        const running = this.#running === null ? null : requestKey(this.#running);
        this.#queue = wanted.filter((request) => requestKey(request) !== running);
        if (running !== null && this.#queue.length < wanted.length) return;
        // What is under way is not wanted any more (another page): it gives way.
        this.#turn += 1;
        this.#job?.cancel();
        this.#job = null;
        this.#running = null;
        this.#next();
    }

    /** Starts the next conversion queued, unless one is under way. */
    #next(): void {
        if (this.#running !== null) return;
        const request = this.#queue.shift();
        if (request === undefined) return;
        this.#turn += 1;
        const turn = this.#turn;
        this.#running = request;
        const job = this.#converting.start(
            {
                input: { kind: "text", text: request.text },
                direction: "encode",
                steps: [],
                encodings: request.encodings,
                options: request.options,
                settings: SAMPLE_SETTINGS,
                detect: false,
                follow: false,
            },
            () => {},
        );
        this.#job = job;
        void job.outcome.then((outcome) => this.#finish(turn, request, outcome));
    }

    #finish(turn: number, request: DiagramRequest, outcome: ConversionOutcome): void {
        if (this.#disposed || turn !== this.#turn) return;
        this.#job = null;
        this.#running = null;
        if (outcome.kind !== "done") {
            // Failed (a page whose CSP refuses the worker): the next time the page is shown tries again.
            this.#queue = [];
            return;
        }
        for (const row of outcome.conversion.rows) {
            const result = row.result;
            this.#results.set(
                resultKey(request.text, row.id, request.options[row.id]),
                !result.ok
                    ? { state: "failed", failure: result.failure, charset: charset(SAMPLE_SETTINGS.charset).label }
                    : result.value.kind === "text"
                      ? { state: "text", text: result.value.text }
                      : { state: "bytes", hex: hexLines(result.value.bytes), size: result.value.bytes.length },
            );
        }
        this.#show();
        this.#next();
    }

    #emit(event: CoderEvent): void {
        for (const listener of this.#eventListeners) listener(event);
    }

    #show(): void {
        if (this.#disposed) return;
        this.#view = this.#viewNow();
        for (const listener of this.#listeners) listener(this.#view);
    }

    #viewNow(): ExplainView {
        const id = this.#encoding;
        const family = id === null ? null : familyOf(id);
        const sample = family === null ? "" : (this.#samples?.[family.id] ?? "");
        const lookup = (text: string, member: EncodingId, options: OptionValues | undefined) =>
            this.#results.get(resultKey(text, member, options));
        return {
            open: this.#open,
            family: family?.id ?? null,
            focus: family !== null && id !== family.members[0] ? id : null,
            sample,
            members: (family?.members ?? []).map((member) => ({
                id: member,
                kind: encoding(member).kind,
                example: lookup(sample, member, undefined) ?? { state: "pending" },
            })),
            diagram: family === null ? null : diagramOf(family.id, sample, family.members, lookup),
            list: FAMILIES.map((each) => ({
                id: each.id,
                group: encoding(each.members[0]).group,
                current: each.id === family?.id,
                first: each.members[0],
            })),
            advice: ADVICE,
        };
    }
}
