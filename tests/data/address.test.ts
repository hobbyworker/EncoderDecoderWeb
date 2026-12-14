import { describe, expect, it } from "vitest";
import { BrowserAddress, type PageHistory, type PageLocation } from "$data";

/** A location and history in memory: replaceState moves the location, as the browser's does. */
function page(search: string, hash = "", refuse = false) {
    const location: PageLocation & { search: string } = { pathname: "/ko/services/encoder-decoder", search, hash };
    const written: string[] = [];
    const history: PageHistory = {
        state: { router: 1 },
        replaceState(state, _unused, url) {
            if (refuse) throw new DOMException("The operation is insecure.", "SecurityError");
            expect(state).toEqual({ router: 1 });
            written.push(url);
            location.search = new URL(url, "https://example.test").search;
        },
    };
    return { address: new BrowserAddress(location, history), written };
}

const at = (tab: "encode" | "decode" | "encodings", encoding: string | null = null) => ({ tab, encoding });

describe("reading", () => {
    it("names the tab of its parameter", () => {
        expect(page("?tab=decode").address.read()).toEqual(at("decode"));
        expect(page("?utm_source=x&tab=encode").address.read()).toEqual(at("encode"));
        expect(page("?tab=encodings").address.read()).toEqual(at("encodings"));
    });

    it("names none without it, or with a value it does not know", () => {
        expect(page("").address.read()).toEqual({ tab: null, encoding: null });
        expect(page("?tab=Decode").address.read()).toEqual({ tab: null, encoding: null });
        expect(page("?tab=files&encoding=base64").address.read()).toEqual({ tab: null, encoding: null });
    });

    it("names the encoding explained only with the explanations, as written", () => {
        expect(page("?tab=encodings&encoding=base64url").address.read()).toEqual(at("encodings", "base64url"));
        expect(page("?tab=encodings&encoding=nothing").address.read()).toEqual(at("encodings", "nothing"));
        expect(page("?tab=decode&encoding=base64").address.read()).toEqual(at("decode"));
    });
});

describe("writing", () => {
    it("puts the tab in its parameter, keeping the path, every other parameter and the fragment", () => {
        const { address, written } = page("?utm_source=blog&utm_medium=post", "#top");
        address.write(at("decode"));
        expect(written).toEqual(["/ko/services/encoder-decoder?utm_source=blog&utm_medium=post&tab=decode#top"]);
        expect(address.read()).toEqual(at("decode"));
        address.write(at("encode"));
        expect(written.at(-1)).toBe("/ko/services/encoder-decoder?utm_source=blog&utm_medium=post&tab=encode#top");
    });

    it("puts the encoding explained beside the tab, and takes it away with another tab", () => {
        const { address, written } = page("?utm_source=blog");
        address.write(at("encodings", "base32"));
        expect(written.at(-1)).toBe("/ko/services/encoder-decoder?utm_source=blog&tab=encodings&encoding=base32");
        address.write(at("encodings"));
        expect(written.at(-1)).toBe("/ko/services/encoder-decoder?utm_source=blog&tab=encodings");
        address.write(at("encodings", "hex"));
        address.write(at("decode", "hex"));
        expect(written.at(-1)).toBe("/ko/services/encoder-decoder?utm_source=blog&tab=decode");
    });

    it("leaves the address alone when it already says so", () => {
        const { address, written } = page("?tab=decode");
        address.write(at("decode"));
        expect(written).toEqual([]);
    });

    it("does not throw where the page will not let the address change", () => {
        const { address } = page("", "", true);
        expect(() => address.write(at("decode"))).not.toThrow();
    });
});
