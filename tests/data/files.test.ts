// Files in the browser: a file read whole (or said unreadable), a result saved through a link that is clicked and taken
// away, and an image shown through an address that is let go.

import { afterEach, describe, expect, it, vi } from "vitest";
import { BrowserFiles, type DownloadPage } from "$data";

/** A page whose links are kept, to see what was clicked. */
function page(refuse = false) {
    const links: { href: string; download: string; rel: string; clicked: boolean; removed: boolean }[] = [];
    const body = { append: vi.fn() };
    const fake = {
        createElement: () => {
            if (refuse) throw new Error("no links here");
            const link = {
                href: "",
                download: "",
                rel: "",
                style: { display: "" },
                clicked: false,
                removed: false,
                click() {
                    link.clicked = true;
                },
                remove() {
                    link.removed = true;
                },
            };
            links.push(link);
            return link;
        },
        body,
    };
    return { page: fake as unknown as DownloadPage, links, body };
}

afterEach(() => {
    vi.useRealTimers();
});

describe("files in the browser", () => {
    it("reads a file whole, with its type", async () => {
        const files = new BrowserFiles(page().page);
        const read = await files.read(new Blob([new Uint8Array([1, 2, 3])], { type: "image/png" }));
        expect(read).toEqual({ ok: true, file: { bytes: new Uint8Array([1, 2, 3]), type: "image/png" } });
    });

    it("says a file is unreadable when the browser cannot read it, and never rejects", async () => {
        const files = new BrowserFiles(page().page);
        const gone = { size: 3, type: "", arrayBuffer: () => Promise.reject(new Error("moved")) } as unknown as Blob;
        await expect(files.read(gone)).resolves.toEqual({ ok: false, failure: "unreadable" });
    });

    it("saves through a link that is clicked and taken away, and lets the address go after", async () => {
        vi.useFakeTimers();
        const { page: fake, links, body } = page();
        const files = new BrowserFiles(fake);
        expect(files.save("aGk=", "encoded-base64.txt", "text/plain;charset=utf-8")).toEqual({ ok: true, value: true });
        const [link] = links;
        expect(link).toMatchObject({ download: "encoded-base64.txt", rel: "noopener", clicked: true, removed: true });
        expect(link!.href.startsWith("blob:")).toBe(true);
        expect(body.append).toHaveBeenCalledOnce();
        const saved = await fetch(link!.href).then((response) => response.text());
        expect(saved).toBe("aGk=");
        vi.advanceTimersByTime(1000);
        await expect(fetch(link!.href)).rejects.toThrow();
    });

    it("says it could not save when the page will not make a link", () => {
        const files = new BrowserFiles(page(true).page);
        expect(files.save("x", "x.txt", "text/plain")).toMatchObject({ ok: false });
    });

    it("shows bytes through an address of their own, and lets it go", async () => {
        const files = new BrowserFiles(page().page);
        const url = files.show(new Uint8Array([0x89, 0x50]), "image/png");
        expect(url?.startsWith("blob:")).toBe(true);
        const shown = await fetch(url!).then((response) => response.blob());
        expect(shown.type).toBe("image/png");
        files.release(url!);
        await expect(fetch(url!)).rejects.toThrow();
    });
});
