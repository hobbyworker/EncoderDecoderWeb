// The page's address, through the browser's history — the shape of the presentation's Address port. The encoder and
// decoder's place is two query parameters of its own: `?tab=encode` or `?tab=decode` opens that tab, `?tab=encodings`
// the encodings explained — with `&encoding=base64`, at that encoding's page. With no `tab` — or a value it does not
// know — the page opens the tab used last. It is read, and written when someone changes the tab or the page explained,
// without a step in the history: every other parameter (the redirects' utm_* among them), the path and the fragment
// kept. A page that will not let it (a sandboxed frame, a document with an opaque origin) throws; the address is then
// left as it is.

type Tab = "encode" | "decode" | "encodings";

const TAB = "tab";
const ENCODING = "encoding";
const TABS: readonly Tab[] = ["encode", "decode", "encodings"];

/** The parts of the browser's location and history this uses. */
export interface PageLocation {
    readonly pathname: string;
    readonly search: string;
    readonly hash: string;
}

export interface PageHistory {
    readonly state: unknown;
    replaceState(state: unknown, unused: string, url: string): void;
}

/** The address of the page. */
export class BrowserAddress {
    readonly #location: PageLocation;
    readonly #history: PageHistory;

    constructor(location: PageLocation, history: PageHistory) {
        this.#location = location;
        this.#history = history;
    }

    read(): { tab: Tab | null; encoding: string | null } {
        const params = new URLSearchParams(this.#location.search);
        const named = params.get(TAB);
        const tab = TABS.find((each) => each === named) ?? null;
        return { tab, encoding: tab === "encodings" ? params.get(ENCODING) : null };
    }

    write(place: { readonly tab: Tab; readonly encoding: string | null }): void {
        const params = new URLSearchParams(this.#location.search);
        params.set(TAB, place.tab);
        if (place.tab === "encodings" && place.encoding !== null) params.set(ENCODING, place.encoding);
        else params.delete(ENCODING);
        const search = `?${params.toString()}`;
        if (search === this.#location.search) return;
        try {
            // The page's own state is kept: a router of the page may keep something there.
            this.#history.replaceState(
                this.#history.state,
                "",
                `${this.#location.pathname}${search}${this.#location.hash}`,
            );
        } catch {
            // The page will not let the address change: the tab still turns, only the address stays.
        }
    }
}
