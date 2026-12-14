// The tabs over the two models: the one shown, turning to another, and a file dropped taken only by encoding and
// decoding.

import { describe, expect, it } from "vitest";
import { TabsModel, type Tab } from "$presentation";
import { fakeFile, makeExplain, makeModel, settle } from "../support/fakes";
import { utf8 } from "../support/ports";

function makeTabs(named: Tab | null = null) {
    const coder = makeModel(null, named);
    const explained = makeExplain(named);
    return { tabs: new TabsModel(coder.model, explained.explain), ...coder, explain: explained.explain };
}

describe("the tabs", () => {
    it("shows the way chosen, and the explanations while they are open", () => {
        const { tabs, model } = makeTabs();
        expect(tabs.view).toEqual({ tab: "encode", takesFiles: true });
        tabs.choose("decode");
        expect(tabs.view).toEqual({ tab: "decode", takesFiles: true });
        expect(model.view.direction).toBe("decode");
        tabs.choose("encodings");
        expect(tabs.view).toEqual({ tab: "encodings", takesFiles: false });
        tabs.choose("encode");
        expect(tabs.view.tab).toBe("encode");
        expect(model.view.direction).toBe("encode");
    });

    it("opens on the explanations when the address names them", () => {
        expect(makeTabs("encodings").tabs.view.tab).toBe("encodings");
    });

    it("takes a dropped file on encoding and decoding, not on the explanations", async () => {
        const { tabs, model, files } = makeTabs();
        tabs.choose("encodings");
        tabs.drop(fakeFile(utf8("dropped"), "away.txt"));
        await settle();
        expect(files.reads).toBe(0);
        expect(model.view.file).toBeNull();
        tabs.choose("decode");
        tabs.drop(fakeFile(utf8("dropped"), "taken.txt"));
        await settle();
        expect(model.view.file?.name).toBe("taken.txt");
    });

    it("tells its listener now, and when the tab shown changes", () => {
        const { tabs, model } = makeTabs();
        const heard: Tab[] = [];
        const stop = tabs.subscribe((view) => heard.push(view.tab));
        model.setText("abc");
        tabs.choose("decode");
        tabs.choose("encodings");
        tabs.choose("encodings");
        stop();
        tabs.choose("encode");
        expect(heard).toEqual(["encode", "decode", "encodings"]);
    });
});
