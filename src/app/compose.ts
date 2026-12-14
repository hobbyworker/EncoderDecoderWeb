// The composition root — the one file that knows every layer. It only wires: the browser's side (data) behind the
// domain's ports and the presentation's, handed to the presentation's models — the encoder and decoder, and the
// encodings explained, each with a worker of its own (made when it first converts) — which the interface draws.

import { Converting, Keeping } from "$domain";
import {
    BrowserAddress,
    BrowserClipboard,
    BrowserFiles,
    BrowserTimers,
    BUILD_VERSION,
    FILE_LIMIT,
    LocalPreferences,
    observeLanguage,
    PageLanguage,
    spawnConvertWorker,
    WorkerConverter,
} from "$data";
import { CoderModel, ExplainModel } from "$presentation";
import { showApp, type AppButtonRowItem, type AppFooter } from "$ui";
import { EVENT } from "./names";

/** The parts a build of its own adds. */
export interface Slots {
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Puts the encoder and decoder together in `root` for the element `host`, and gives back what takes it apart. */
export const compose = (root: ShadowRoot, host: HTMLElement, slots: Slots): (() => void) =>
    showApp(root, {
        model: new CoderModel<File>(
            new Converting(new WorkerConverter(spawnConvertWorker)),
            new Keeping(new LocalPreferences(() => localStorage, window, BUILD_VERSION)),
            new BrowserFiles(document),
            new BrowserClipboard(navigator.clipboard),
            new BrowserTimers(),
            new BrowserAddress(location, history),
            FILE_LIMIT,
        ),
        explain: new ExplainModel(
            new Converting(new WorkerConverter(spawnConvertWorker)),
            new BrowserAddress(location, history),
        ),
        page: new PageLanguage({
            host,
            root: document.documentElement,
            languages: navigator.languages,
            observe: observeLanguage,
        }),
        send: (detail) => host.dispatchEvent(new CustomEvent(EVENT, { detail, bubbles: true, composed: true })),
        ...slots,
    });
