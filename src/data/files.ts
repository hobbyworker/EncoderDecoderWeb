// Files in the browser: one chosen or dropped is read whole; a result is saved as a download; an image result is shown
// through an address of its own. How large a file may be taken is the presentation's rule, with this limit.

import { fail, ok, type Result } from "$domain";

/**
 * The largest file taken: 10 MB — what is converted is held in memory whole. Counted in thousands as the interface
 * writes a size, so it says "10 MB".
 */
export const FILE_LIMIT = 10_000_000;

/** A file as read: its bytes, and its type as the browser gives it ("" for none). */
export interface ReadFile {
    readonly bytes: Uint8Array;
    readonly type: string;
}

/** The parts of the page a download uses. */
export interface DownloadPage {
    createElement(tag: "a"): HTMLAnchorElement;
    readonly body: HTMLElement | null;
}

export class BrowserFiles {
    readonly #page: DownloadPage;

    constructor(page: DownloadPage) {
        this.#page = page;
    }

    /** The bytes of `file`, or that it could not be read. Never rejects. */
    async read(file: Blob): Promise<{ ok: true; file: ReadFile } | { ok: false; failure: "unreadable" }> {
        try {
            return { ok: true, file: { bytes: new Uint8Array(await file.arrayBuffer()), type: file.type } };
        } catch {
            // Moved, removed or refused since it was chosen.
            return { ok: false, failure: "unreadable" };
        }
    }

    /** Saves `content` as a file named `name`. */
    save(content: Uint8Array | string, name: string, type: string): Result<true> {
        try {
            const url = URL.createObjectURL(new Blob([content as BlobPart], { type }));
            const link = this.#page.createElement("a");
            link.href = url;
            link.download = name;
            link.rel = "noopener";
            link.style.display = "none";
            this.#page.body?.append(link);
            link.click();
            link.remove();
            // The browser has taken the file by the next turn; the address is let go after it.
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            return ok(true);
        } catch {
            return fail("unsupported");
        }
    }

    /** An address that shows `bytes` as `type` (an image), or null; `release` lets it go. */
    show(bytes: Uint8Array, type: string): string | null {
        try {
            return URL.createObjectURL(new Blob([bytes as BlobPart], { type }));
        } catch {
            return null;
        }
    }

    release(url: string): void {
        URL.revokeObjectURL(url);
    }
}
