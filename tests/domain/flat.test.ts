// A long text made of many small pieces, copied into one string: the same text, a surrogate pair cut between two
// pieces joined back.

import { describe, expect, it } from "vitest";
import { flat } from "../../src/domain/flat";

describe("flat", () => {
    it("gives the same text, short or long", () => {
        expect(flat("")).toBe("");
        expect(flat("안녕 😀")).toBe("안녕 😀");
        let chained = "";
        for (let index = 0; index < 300_000; index++)
            chained += index % 7 === 0 ? "😀" : String.fromCharCode(0x41 + (index % 26));
        const whole = flat(chained);
        expect(whole).toBe(chained);
        expect(whole.length).toBe(chained.length);
        // A pair cut between two pieces is joined back.
        const pairs = "😀".repeat(40_000);
        expect(flat(pairs)).toBe(pairs);
    });
});
