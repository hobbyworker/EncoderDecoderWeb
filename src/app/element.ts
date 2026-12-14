// <encoder-decoder>: the encoder and decoder as an element of someone else's page. It draws in a shadow root of its own,
// so the page's styles and its own never meet. This file keeps the lifecycle only — compose.ts puts the parts together.
//
// Language: the element's `lang`, or the nearest ancestor's (usually <html lang>), followed when the page changes it;
// only when no element says one, the browser's; else English. Light or dark is the CSS colour scheme the page gives the
// element — `encoder-decoder { color-scheme: inherit; }` passes the page's on — and else the device's setting.
//
// Event: `encoder-decoder`, bubbling out to the page, its detail what happened (CoderEvent — kinds, ids and numbers,
// never a text, a file's name, a result or a value typed). A build of its own can subclass the element and give
// buttonRowItem() — drawn at the end of the input's row of buttons — and footer() — at the bottom — each in the encoder
// and decoder's colours and language, then define it with defineEncoderDecoder.

import type { AppButtonRowItem, AppFooter } from "$ui";
import { compose } from "./compose";
import { TAG } from "./names";

export class EncoderDecoderElement extends HTMLElement {
    #teardown: (() => void) | null = null;

    /** What the encoder and decoder draws at the end of the input's buttons; none here. A build of its own overrides it. */
    protected buttonRowItem(): AppButtonRowItem | null {
        return null;
    }

    /** What the encoder and decoder draws at its bottom; none here. A build of its own overrides it. */
    protected footer(): AppFooter | null {
        return null;
    }

    connectedCallback(): void {
        if (this.#teardown) return;
        this.#teardown = compose(this.shadowRoot ?? this.attachShadow({ mode: "open" }), this, {
            buttonRowItem: this.buttonRowItem(),
            footer: this.footer(),
        });
    }

    disconnectedCallback(): void {
        this.#teardown?.();
        this.#teardown = null;
    }
}

/** Defines `tag` as `ctor` — the encoder and decoder, or a build's subclass of it — once; a page may load the module twice. */
export function defineEncoderDecoder(tag: string = TAG, ctor: CustomElementConstructor = EncoderDecoderElement): void {
    if (!customElements.get(tag)) customElements.define(tag, ctor);
}
