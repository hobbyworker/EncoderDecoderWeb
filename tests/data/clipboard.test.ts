// The clipboard: true when the browser copied, false — never a rejection — when there is none or it refused.

import { describe, expect, it } from "vitest";
import { BrowserClipboard } from "$data";

describe("the browser's clipboard", () => {
    it("copies and says so", async () => {
        const written: string[] = [];
        const clipboard = new BrowserClipboard({ writeText: (text) => (written.push(text), Promise.resolve()) });
        await expect(clipboard.write("aGk=")).resolves.toBe(true);
        expect(written).toEqual(["aGk="]);
    });

    it("says false outside a secure context, where there is none", async () => {
        await expect(new BrowserClipboard(undefined).write("x")).resolves.toBe(false);
    });

    it("says false when the browser refuses — by rejecting or by throwing", async () => {
        const rejecting = new BrowserClipboard({ writeText: () => Promise.reject(new Error("NotAllowedError")) });
        await expect(rejecting.write("x")).resolves.toBe(false);
        const throwing = new BrowserClipboard({
            writeText: () => {
                throw new Error("not in a press");
            },
        });
        await expect(throwing.write("x")).resolves.toBe(false);
    });
});
