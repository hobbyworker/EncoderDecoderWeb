// The three tabs over the two models: the one shown — the explanations while they are open, else the way chosen —
// turning to another, and whether a file dropped on the page is taken: encoding or decoding take it, the explanations
// do not.

import type { CoderModel } from "./coder-model";
import type { ExplainModel } from "./explain-model";
import type { FileFacts, Tab } from "./ports";

export interface TabsView {
    readonly tab: Tab;
    /** A file dropped on the encoder and decoder is taken — not while the explanations are shown. */
    readonly takesFiles: boolean;
}

type Listener = (view: TabsView) => void;

export class TabsModel<F extends FileFacts> {
    readonly #coder: CoderModel<F>;
    readonly #explain: ExplainModel;

    constructor(coder: CoderModel<F>, explain: ExplainModel) {
        this.#coder = coder;
        this.#explain = explain;
    }

    get view(): TabsView {
        const tab: Tab = this.#explain.view.open ? "encodings" : this.#coder.view.direction;
        return { tab, takesFiles: tab !== "encodings" };
    }

    /** `run` now, and when the tab shown changes, until the returned function is called — the store contract. */
    subscribe(run: Listener): () => void {
        let last: TabsView | null = null;
        const tell = () => {
            const now = this.view;
            if (last !== null && last.tab === now.tab) return;
            last = now;
            run(now);
        };
        const stopCoder = this.#coder.subscribe(tell);
        const stopExplain = this.#explain.subscribe(tell);
        return () => {
            stopCoder();
            stopExplain();
        };
    }

    /** A tab chosen: the explanations open, or give way to the way chosen. */
    choose(tab: Tab): void {
        if (tab === "encodings") this.#explain.show();
        else {
            this.#explain.close();
            this.#coder.setDirection(tab);
        }
    }

    /** A file dropped on the page: converted, unless the explanations are shown. */
    drop(file: F): void {
        if (this.view.takesFiles) this.#coder.chooseFile(file);
    }
}
