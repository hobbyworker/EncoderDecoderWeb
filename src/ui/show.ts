import { mount, unmount } from "svelte";
import {
    pickLanguage,
    TabsModel,
    type CoderEvent,
    type CoderModel,
    type ExplainModel,
    type PageReading,
} from "$presentation";
import App from "./App.svelte";
import type { AppButtonRowItem, AppFooter } from "./props";
import { Words } from "./words.svelte";

/** What says the page's language, and hears it change. */
export interface LanguageSource {
    read(): PageReading;
    watch(run: (reading: PageReading) => void): () => void;
}

/** What the interface is given to draw. */
export interface AppParts {
    readonly model: CoderModel<File>;
    readonly explain: ExplainModel;
    readonly page: LanguageSource;
    /** Hears each thing that happened — the element sends it to the page. */
    readonly send: (event: CoderEvent) => void;
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Draws the encoder and decoder in `target`, in the page's language, and gives back what takes it all away. */
export function showApp(target: ShadowRoot, parts: AppParts): () => void {
    const words = new Words();
    const follow = (reading: PageReading) => void words.show(pickLanguage(reading));
    follow(parts.page.read());
    const stopFollowing = parts.page.watch(follow);
    const stopSending = parts.model.onEvent(parts.send);
    const stopSendingExplained = parts.explain.onEvent(parts.send);
    const app = mount(App, {
        target,
        props: {
            model: parts.model,
            explain: parts.explain,
            tabs: new TabsModel(parts.model, parts.explain),
            words,
            buttonRowItem: parts.buttonRowItem,
            footer: parts.footer,
        },
    });
    return () => {
        stopFollowing();
        stopSending();
        stopSendingExplained();
        void unmount(app);
        parts.explain.dispose();
        parts.model.dispose();
    };
}
