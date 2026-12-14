// The page's state, with the real conversion behind it: what is shown, kept, copied, saved and counted as someone types,
// chooses a file, switches the way, takes steps and changes encodings, options and charsets.

import { describe, expect, it } from "vitest";
import { DEFAULT_ENCODINGS, DEFAULT_PREFERENCES, type EncodingId } from "$domain";
import type { CoderView, OutputView, RowView } from "$presentation";
import { fakeFile, makeModel, settle } from "../support/fakes";
import { utf8 } from "../support/ports";

const PNG_BASE64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

const row = (view: CoderView, id: EncodingId): RowView => {
    const found = view.rows.find((each) => each.id === id);
    expect(found, id).toBeDefined();
    return found!;
};

/** What a row shows as text: the text itself, or bytes read as text. */
const shown = (output: OutputView | null): string | null => {
    if (output === null) return null;
    return output.kind === "text" ? output.text : output.text;
};

describe("at first", () => {
    it("shows nothing to convert, encoding, with the encodings on at first", () => {
        const { model } = makeModel();
        expect(model.view.phase).toBe("empty");
        expect(model.view.direction).toBe("encode");
        expect(model.view.rows).toEqual([]);
        expect(model.view.choices.filter((each) => each.on).map((each) => each.id)).toEqual([...DEFAULT_ENCODINGS]);
        expect(model.view.more).toBe(model.view.choices.length - DEFAULT_ENCODINGS.length);
    });

    it("takes the way and the encodings kept from before", () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode", encodings: ["base32"] });
        expect(model.view.direction).toBe("decode");
        expect(model.view.choices.filter((each) => each.on).map((each) => each.id)).toEqual(["base32"]);
        expect(model.view.choices.find((each) => each.id === "base32")!.last).toBe(true);
    });
});

describe("the address", () => {
    it("opens the tab it names, over the one used last — and keeps that for later only when the tab is changed", () => {
        const { model, store, address } = makeModel({ ...DEFAULT_PREFERENCES, direction: "encode" }, "decode");
        expect(model.view.direction).toBe("decode");
        expect(store.kept?.direction).toBe("encode");
        expect(address.written).toEqual([]);
    });

    it("opens the tab used last when it names none", () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" }, null);
        expect(model.view.direction).toBe("decode");
    });

    it("is given the tab each time it changes, and kept for the next time", () => {
        const { model, store, address } = makeModel();
        model.setDirection("decode");
        model.setDirection("decode");
        model.setDirection("encode");
        expect(address.written).toEqual(["decode", "encode"]);
        expect(store.kept?.direction).toBe("encode");
    });

    it("opens the tab used last when it names the explanations — and names the way again when it is chosen", () => {
        const { model, store, address, events } = makeModel(
            { ...DEFAULT_PREFERENCES, direction: "decode" },
            "encodings",
        );
        expect(model.view.direction).toBe("decode");
        model.setDirection("decode");
        expect(address.written).toEqual(["decode"]);
        expect(store.saves).toBe(0);
        expect(events).toEqual([]);
    });

    it("stays on its own tab when another tab of the browser changes its own", async () => {
        const { model, store } = makeModel(null, "decode");
        model.setText("SGk=");
        await settle();
        store.elsewhere({ ...DEFAULT_PREFERENCES, direction: "encode", encodings: ["hex"] });
        await settle();
        expect(model.view.direction).toBe("decode");
        expect(model.view.rows[0]!.id).toBe("base64");
    });
});

describe("encoding a text", () => {
    it("shows each encoding turned on, pending and then with its value", async () => {
        const { model } = makeModel();
        model.setText("Hello, 세계!");
        expect(model.view.phase).toBe("converting");
        expect(model.view.rows.map((each) => each.state)).toEqual(DEFAULT_ENCODINGS.map(() => "pending"));
        await settle();
        const view = model.view;
        expect(view.phase).toBe("done");
        expect(view.rows.map((each) => each.id)).toEqual([...DEFAULT_ENCODINGS]);
        expect(shown(row(view, "base64").output)).toBe("SGVsbG8sIOyEuOqzhCE=");
        expect(shown(row(view, "base64url").output)).toBe("SGVsbG8sIOyEuOqzhCE");
        expect(shown(row(view, "hex").output)).toBe("48656c6c6f2c20ec84b8eab38421");
        expect(shown(row(view, "url").output)).toBe("Hello%2C%20%EC%84%B8%EA%B3%84!");
        expect(shown(row(view, "javascript").output)).toBe("Hello, \\uC138\\uACC4!");
        expect(view.rows.every((each) => each.canCopy && each.canSave && each.canContinue)).toBe(true);
        expect(view.canCopyAll).toBe(true);
    });

    it("keeps the results before, as stale, a moment while the new ones come", async () => {
        const { model, converter, timers } = makeModel();
        model.setText("a");
        await settle();
        converter.hold = true;
        model.setText("ab");
        expect(model.view.rows.every((each) => each.state === "stale")).toBe(true);
        expect(model.view.rows.every((each) => !each.canCopy)).toBe(true);
        timers.advance(150);
        expect(model.view.rows.every((each) => each.state === "pending")).toBe(true);
    });

    it("waits for typing to pause before converting a long text", () => {
        const { model, converter, timers } = makeModel();
        model.setText("x".repeat(2001));
        expect(converter.started).toHaveLength(0);
        timers.advance(200);
        expect(converter.started).toHaveLength(1);
    });

    it("goes back to nothing when the text is cleared", async () => {
        const { model } = makeModel();
        model.setText("a");
        await settle();
        model.setText("");
        expect(model.view.phase).toBe("empty");
        expect(model.view.rows).toEqual([]);
    });
});

describe("decoding", () => {
    it("shows the readings found, the likeliest first and said to be likely", async () => {
        const { model, store } = makeModel();
        model.setDirection("decode");
        expect(store.kept?.direction).toBe("decode");
        model.setText("SGVsbG8sIOyEuOqzhCE=");
        await settle();
        const [top] = model.view.rows;
        expect(top!.id).toBe("base64");
        expect(top!.likely).toBe(true);
        expect(shown(top!.output)).toBe("Hello, 세계!");
        expect(top!.alike).toContain("base64url");
        expect(model.view.rows.slice(1).every((each) => !each.likely)).toBe(true);
        expect(model.view.steps).toEqual([]);
        expect(model.view.canCopyAll).toBe(false);
    });

    it("lists the encodings that could not read it and why, leaving out those that say nothing of the input", async () => {
        const { model } = makeModel();
        model.setDirection("decode");
        model.setText("100%zz");
        await settle();
        const url = model.view.failed.find((each) => each.id === "url");
        expect(url?.failure.reason).toBe("percent");
        expect(model.view.failed.map((each) => each.failure.reason)).not.toContain("needs-bytes");
        expect(model.view.failed.map((each) => each.failure.reason)).not.toContain("empty");
    });

    it("says which encodings gave the input back unchanged", async () => {
        const { model } = makeModel();
        model.setDirection("decode");
        model.setText("plain words");
        await settle();
        expect(model.view.unchanged).toContain("url");
        expect(model.view.rows.map((each) => each.id)).not.toContain("url");
    });

    it("shows bytes that are an image with a preview, and lets the address go when they are no longer shown", async () => {
        const { model, files } = makeModel();
        model.setDirection("decode");
        model.setText(PNG_BASE64);
        await settle();
        const output = row(model.view, "base64").output;
        expect(output?.kind).toBe("bytes");
        if (output?.kind !== "bytes") return;
        expect(output.fileKind).toBe("png");
        expect(output.text).toBeNull();
        expect(output.image).toMatch(/^blob:image\/png/);
        expect(output.hex.startsWith("89 50 4e 47")).toBe(true);
        expect(row(model.view, "base64").canCopy).toBe(false);
        expect(row(model.view, "base64").canSave).toBe(true);
        model.setText("aGk=");
        await settle();
        expect(files.released).toContain(output.image);
    });

    it("saves bytes under the extension of the kind of file they are", async () => {
        const { model, files } = makeModel();
        model.setDirection("decode");
        model.setText(PNG_BASE64);
        await settle();
        model.save("base64");
        expect(files.saved.at(-1)).toMatchObject({ name: "decoded-base64.png", type: "image/png" });
    });
});

describe("steps", () => {
    it("takes a result as the input of the next step, shows what it gave, and goes back — keeping the step", async () => {
        const { model, events } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("base64");
        await settle();
        expect(model.view.steps).toEqual([{ id: "base64", failure: null }]);
        expect(model.view.at).toBe(1);
        expect(shown(model.view.current!.output)).toBe("aGk=");
        expect(model.view.current!.canContinue).toBe(false);
        expect(shown(row(model.view, "base64").output)).toBe("YUdrPQ==");
        expect(events).toContainEqual({ type: "continue", direction: "encode", encoding: "base64", steps: 1 });
        model.goTo(0);
        await settle();
        expect(model.view.steps).toEqual([{ id: "base64", failure: null }]);
        expect(model.view.at).toBe(0);
        expect(model.view.current).toBeNull();
        expect(shown(row(model.view, "base64").output)).toBe("aGk=");
        model.goTo(1);
        await settle();
        expect(model.view.at).toBe(1);
        expect(shown(model.view.current!.output)).toBe("aGk=");
    });

    it("moves back and forth along the steps, and takes a new way from the step shown", async () => {
        const { model, events } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("base64");
        await settle();
        model.continueWith("hex");
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "hex"]);
        model.goTo(1);
        await settle();
        expect(model.view.at).toBe(1);
        expect(shown(model.view.current!.output)).toBe("aGk=");
        model.goTo(2);
        await settle();
        expect(shown(model.view.current!.output)).toBe("61476b3d");
        model.goTo(1);
        await settle();
        model.continueWith("url");
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "url"]);
        expect(model.view.at).toBe(2);
        expect(events).toContainEqual({ type: "continue", direction: "encode", encoding: "url", steps: 2 });
        model.goTo(5);
        model.goTo(-1);
        expect(model.view.at).toBe(2);
    });

    it("decodes one layer at first; with every layer on, takes the likely readings one after another", async () => {
        const { model, events, store } = makeModel();
        model.setDirection("decode");
        expect(model.view.settings.unwrap).toBe(false);
        // "<b>Hello, layers</b>" in Base64, then URL-encoded.
        model.setText(encodeURIComponent(btoa("<b>Hello, layers</b>")));
        await settle();
        expect(model.view.steps).toEqual([]);
        expect(model.view.rows[0]!.id).toBe("url");
        model.setUnwrap(true);
        expect(store.kept?.unwrap).toBe(true);
        expect(events).toContainEqual({ type: "setting", setting: "unwrap", value: "true" });
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["url", "base64"]);
        expect(shown(model.view.current!.output)).toBe("<b>Hello, layers</b>");
    });

    it("goes back to one layer when every layer is turned off", async () => {
        const { model, events } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode", unwrap: true });
        model.setText(encodeURIComponent(btoa("<b>Hello, layers</b>")));
        await settle();
        expect(model.view.steps).toHaveLength(2);
        model.setUnwrap(false);
        expect(events).toContainEqual({ type: "setting", setting: "unwrap", value: "false" });
        await settle();
        expect(model.view.steps).toEqual([]);
        expect(model.view.rows[0]!.id).toBe("url");
    });

    it("with every layer on, decodes each new input to the end, starting over", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode", unwrap: true });
        model.setText(encodeURIComponent(btoa("<b>Hello, layers</b>")));
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["url", "base64"]);
        model.setText(btoa(btoa(btoa("Encoder/Decoder"))));
        expect(model.view.steps).toEqual([]);
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "base64", "base64"]);
        expect(shown(model.view.current!.output)).toBe("Encoder/Decoder");
        model.chooseFile(fakeFile(utf8(btoa("from a file")), "value.txt", "text/plain"));
        expect(model.view.steps).toEqual([]);
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64"]);
        expect(shown(model.view.current!.output)).toBe("from a file");
        model.clearFile();
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "base64", "base64"]);
    });

    it("with every layer on, decodes to the end what comes from the encoding tab — and stays where a step goes back", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, unwrap: true });
        model.setText(btoa(btoa("two layers here")));
        await settle();
        expect(model.view.steps).toEqual([]);
        model.setDirection("decode");
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "base64"]);
        model.goTo(1);
        await settle();
        expect(model.view.at).toBe(1);
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "base64"]);
        model.setCharset("euc-kr");
        await settle();
        expect(model.view.at).toBe(1);
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "base64"]);
    });

    it("takes up to eight layers at once; the next is a step away", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode", unwrap: true });
        let nine = "Encoder/Decoder";
        for (let layer = 0; layer < 9; layer++) nine = btoa(nine);
        model.setText(nine);
        await settle();
        expect(model.view.steps).toHaveLength(8);
        expect(model.view.rows[0]!.likely).toBe(true);
        model.continueWith(model.view.rows[0]!.id);
        await settle();
        expect(model.view.steps).toHaveLength(9);
        expect(shown(model.view.current!.output)).toBe("Encoder/Decoder");
    });

    it("starts over, decoding, when something else is put in — the steps were read from the value before", async () => {
        const { model } = makeModel();
        model.setDirection("decode");
        model.setText(encodeURIComponent(btoa("<b>Hello, layers</b>")));
        await settle();
        model.continueWith("url");
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["url"]);
        model.setText(btoa(btoa(btoa("Encoder/Decoder"))));
        expect(model.view.steps).toEqual([]);
        await settle();
        model.continueWith("base64");
        await settle();
        model.chooseFile(fakeFile(utf8("SGk="), "value.txt", "text/plain"));
        expect(model.view.steps).toEqual([]);
        await settle();
        model.continueWith("base64");
        await settle();
        model.clearFile();
        expect(model.view.steps).toEqual([]);
    });

    it("keeps the steps someone built, encoding, while the text changes", async () => {
        const { model } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("base64");
        await settle();
        model.setText("hello");
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64"]);
        expect(shown(row(model.view, "base64").output)).toBe(btoa(btoa("hello")));
    });

    it("lets go of the steps when the way changes", async () => {
        const { model } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("hex");
        model.setDirection("decode");
        expect(model.view.steps).toEqual([]);
    });

    it("copies and saves what the last step gave", async () => {
        const { model, clipboard, files, events } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("base64");
        await settle();
        model.copyStep();
        await settle();
        expect(clipboard.written.at(-1)).toBe("aGk=");
        expect(model.view.current!.copied).toBe(true);
        expect(events).toContainEqual({ type: "copy", direction: "encode", encoding: "step" });
        model.saveStep();
        expect(files.saved.at(-1)).toMatchObject({ content: "aGk=", name: "encoded-base64.txt" });
    });
});

describe("the hint while encoding", () => {
    it("says the input looks encoded already, and decodes it when asked", async () => {
        const { model, events, address } = makeModel();
        model.setText("SGVsbG8sIOyEuOqzhCE=");
        await settle();
        expect(model.view.hint).toBe("base64");
        model.useHint();
        expect(model.view.direction).toBe("decode");
        expect(address.written).toEqual(["decode"]);
        expect(events).toContainEqual({ type: "hint", encoding: "base64" });
        await settle();
        expect(model.view.hint).toBeNull();
        expect(model.view.rows[0]!.id).toBe("base64");
    });

    it("gives none for a plain text", async () => {
        const { model } = makeModel();
        model.setText("Just some words.");
        await settle();
        expect(model.view.hint).toBeNull();
    });
});

describe("encodings and options", () => {
    it("turns an encoding on and off, keeps the choice, and never turns the last one off", async () => {
        const { model, store, events } = makeModel();
        model.setText("hi");
        model.toggle("base32", true);
        await settle();
        expect(model.view.rows.map((each) => each.id)).toContain("base32");
        expect(shown(row(model.view, "base32").output)).toBe("NBUQ====");
        expect(store.kept?.encodings).toContain("base32");
        expect(events).toContainEqual({ type: "encoding", encoding: "base32", action: "on", count: 7 });
        for (const id of [...DEFAULT_ENCODINGS, "base32" as const]) model.toggle(id, false);
        expect(store.kept?.encodings).toEqual(["base32"]);
        model.resetEncodings();
        expect(store.kept?.encodings).toEqual([...DEFAULT_ENCODINGS]);
    });

    it("changes an option, keeps it, and resets it", async () => {
        const { model, store, events } = makeModel();
        model.setText("hi");
        model.setOption("base64", "padding", false);
        await settle();
        expect(shown(row(model.view, "base64").output)).toBe("aGk");
        expect(store.kept?.options.base64).toEqual({ padding: false });
        expect(row(model.view, "base64").options.find((each) => each.spec.key === "padding")?.changed).toBe(true);
        expect(events).toContainEqual({ type: "option", encoding: "base64", option: "padding", value: "false" });
        model.resetOptions("base64");
        await settle();
        expect(shown(row(model.view, "base64").output)).toBe("aGk=");
        expect(store.kept?.options.base64).toBeUndefined();
    });

    it("shows a row's buttons only with a result, and says when its options are not the first ones", async () => {
        const { model, converter } = makeModel({ ...DEFAULT_PREFERENCES, encodings: ["base64", "z85"] });
        converter.hold = true;
        model.setText("hi");
        expect(row(model.view, "base64").showsActions).toBe(false);
        converter.hold = false;
        model.setText("hi!");
        await settle();
        expect(row(model.view, "base64").showsActions).toBe(true);
        expect(row(model.view, "z85").state).toBe("failed");
        expect(row(model.view, "z85").showsActions).toBe(false);
        expect(row(model.view, "base64").optionsChanged).toBe(false);
        model.setOption("base64", "padding", false);
        await settle();
        expect(row(model.view, "base64").optionsChanged).toBe(true);
    });

    it("sends no typed value in the event of a text option", () => {
        const { model, events } = makeModel();
        model.setOption("bech32", "hrp", "secret-part");
        expect(events.at(-1)).toEqual({ type: "option", encoding: "bech32", option: "hrp", value: "text" });
    });
});

describe("how a text becomes bytes", () => {
    it("encodes in the charset chosen", async () => {
        const { model, events } = makeModel();
        model.setText("한");
        model.setCharset("euc-kr");
        await settle();
        expect(shown(row(model.view, "hex").output)).toBe("c7d1");
        expect(events).toContainEqual({ type: "setting", setting: "charset", value: "euc-kr" });
        expect(model.view.settings.bomApplies).toBe(false);
    });

    it("writes a byte order mark and Windows line endings when asked", async () => {
        const { model } = makeModel();
        model.setText("a\nb");
        model.setBom(true);
        model.setLineEnding("crlf");
        await settle();
        expect(shown(row(model.view, "hex").output)).toBe("efbbbf610d0a62");
        expect(model.view.settings).toMatchObject({ bom: true, bomApplies: true, lineEnding: "crlf" });
    });

    it("has no byte order mark or line endings to change while decoding", () => {
        const { model } = makeModel();
        model.setDirection("decode");
        expect(model.view.settings.bomApplies).toBe(false);
        expect(model.view.settings.lineEndingApplies).toBe(false);
    });

    it("takes what another tab chose", async () => {
        const { model, store } = makeModel();
        model.setText("hi");
        store.elsewhere({ ...DEFAULT_PREFERENCES, encodings: ["hex"] });
        await settle();
        expect(model.view.rows.map((each) => each.id)).toEqual(["hex"]);
    });
});

describe("files", () => {
    it("reads a file in place of the text, and goes back to the text when it is taken away", async () => {
        const { model, files } = makeModel();
        model.setText("typed");
        files.holdReads = true;
        model.chooseFile(fakeFile(utf8("from a file"), "notes.txt", "text/plain"));
        expect(model.view.input).toBe("file");
        expect(model.view.phase).toBe("reading");
        expect(model.view.text).toBe("typed");
        files.finishReads();
        await settle();
        expect(shown(row(model.view, "base64").output)).toBe("ZnJvbSBhIGZpbGU=");
        expect(model.view.settings.lineEndingApplies).toBe(false);
        model.clearFile();
        await settle();
        expect(model.view.input).toBe("text");
        expect(shown(row(model.view, "base64").output)).toBe("dHlwZWQ=");
    });

    it("says why a file could not be taken", async () => {
        const { model, files } = makeModel();
        files.failure = "unreadable";
        model.chooseFile(fakeFile(new Uint8Array(4)));
        await settle();
        expect(model.view.fileFailure).toBe("unreadable");
        expect(model.view.input).toBe("text");
    });

    it("takes a file of the limit, and refuses a larger one without reading it", async () => {
        const { model, files } = makeModel(null, null, 4);
        model.setText("typed");
        model.chooseFile(fakeFile(new Uint8Array(4), "four.bin"));
        await settle();
        expect(model.view.file?.name).toBe("four.bin");
        expect(model.view.fileFailure).toBeNull();
        expect(files.reads).toBe(1);
        model.chooseFile(fakeFile(new Uint8Array(5), "five.bin"));
        await settle();
        expect(files.reads).toBe(1);
        expect(model.view.fileFailure).toBe("too-large");
        expect(model.view.fileLimit).toBe(4);
        expect(model.view.file).toBeNull();
        expect(model.view.input).toBe("text");
        expect(shown(row(model.view, "base64").output)).toBe("dHlwZWQ=");
    });

    it("lets a file read late give way to the text typed since", async () => {
        const { model, files } = makeModel();
        files.holdReads = true;
        model.chooseFile(fakeFile(utf8("late")));
        model.setText("now");
        files.finishReads();
        await settle();
        expect(model.view.input).toBe("text");
        expect(shown(row(model.view, "base64").output)).toBe("bm93");
    });
});

describe("copying and saving", () => {
    it("copies a result whole, says so a moment, and counts it", async () => {
        const { model, clipboard, timers, events } = makeModel();
        model.setText("hi");
        await settle();
        model.copy("hex");
        await settle();
        expect(clipboard.written).toEqual(["6869"]);
        expect(row(model.view, "hex").copied).toBe(true);
        expect(events).toContainEqual({ type: "copy", direction: "encode", encoding: "hex" });
        timers.advance(2000);
        expect(row(model.view, "hex").copied).toBe(false);
    });

    it("says when the browser refused to copy", async () => {
        const { model, clipboard, timers } = makeModel();
        clipboard.allow = false;
        model.setText("hi");
        await settle();
        model.copy("hex");
        await settle();
        expect(model.view.copyFailed).toBe(true);
        timers.advance(2000);
        expect(model.view.copyFailed).toBe(false);
    });

    it("copies every result, each after its name", async () => {
        const { model, clipboard } = makeModel({ ...DEFAULT_PREFERENCES, encodings: ["base64", "hex"] });
        model.setText("hi");
        await settle();
        model.copyAll((id) => id.toUpperCase());
        await settle();
        expect(clipboard.written).toEqual(["BASE64: aGk=\nHEX: 6869"]);
        expect(model.view.copiedAll).toBe(true);
    });

    it("saves a text result as a text file", async () => {
        const { model, files, events } = makeModel();
        model.setText("hi");
        await settle();
        model.save("hex");
        expect(files.saved).toEqual([{ content: "6869", name: "encoded-hex.txt", type: "text/plain;charset=utf-8" }]);
        expect(events).toContainEqual({ type: "download", direction: "encode", encoding: "hex" });
    });
});

describe("counting", () => {
    it("counts results once the text stays the same a moment, and the same input once", async () => {
        const { model, timers, events } = makeModel();
        model.setText("h");
        await settle();
        model.setText("hi");
        await settle();
        timers.advance(1500);
        const counted = events.filter((each) => each.type === "convert");
        expect(counted).toEqual([
            { type: "convert", direction: "encode", method: "text", count: 6, steps: 0, top: "none" },
        ]);
        model.setBom(true);
        await settle();
        timers.advance(1500);
        expect(events.filter((each) => each.type === "convert")).toHaveLength(1);
    });

    it("counts a file at once, and names the likeliest reading when decoding", async () => {
        const { model, events } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" });
        model.chooseFile(fakeFile(utf8("SGVsbG8sIOyEuOqzhCE="), "encoded.txt", "text/plain"));
        await settle();
        expect(events.find((each) => each.type === "convert")).toMatchObject({
            direction: "decode",
            method: "file",
            top: "base64",
        });
    });

    it("never puts the text, a file's name or a result in an event", async () => {
        const { model, timers, events } = makeModel();
        model.setText("secret-token-value");
        await settle();
        model.copy("base64");
        model.save("base64");
        await settle();
        timers.advance(1500);
        model.chooseFile(fakeFile(utf8("x"), "private-name.txt"));
        await settle();
        const sent = JSON.stringify(events);
        expect(sent).not.toContain("secret");
        expect(sent).not.toContain("private-name");
        expect(sent).not.toContain(btoa("secret-token-value"));
    });
});

describe("a long conversion", () => {
    it("shows how far it has come, and can be cancelled and tried again", () => {
        const { model, converter, timers } = makeModel();
        converter.hold = true;
        model.chooseFile(fakeFile(new Uint8Array(300_000)));
        return settle().then(() => {
            expect(model.view.phase).toBe("converting");
            converter.last.progress(3, 6);
            expect(model.view.progress).toBe(50);
            expect(model.view.canCancel).toBe(true);
            model.cancel();
            expect(converter.last.cancelled).toBe(true);
            expect(model.view.phase).toBe("cancelled");
            expect(model.view.canRetry).toBe(true);
            model.retry();
            expect(converter.started).toHaveLength(2);
            timers.advance(0);
        });
    });

    it("decodes to the end again when what was decoded to the end is tried again", async () => {
        const { model, converter } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode", unwrap: true });
        converter.hold = true;
        model.setText("YSUyMGI=");
        expect(converter.last.request.follow).toBe(true);
        model.cancel();
        model.retry();
        expect(converter.last.request.follow).toBe(true);
        converter.last.finish({ kind: "failed" });
        await settle();
        model.retry();
        expect(converter.last.request.follow).toBe(true);
        converter.hold = false;
        model.retry();
        converter.last.finish({ kind: "failed" });
        await settle();
        model.retry();
        await settle();
        expect(model.view.steps.map((each) => each.id)).toEqual(["base64", "url"]);
    });

    it("says so when converting could not run", async () => {
        const { model, converter } = makeModel();
        converter.hold = true;
        model.setText("hi");
        converter.last.finish({ kind: "failed" });
        await settle();
        expect(model.view.phase).toBe("failed");
        expect(model.view.canRetry).toBe(true);
    });

    it("lets go of a result a newer input overtook", async () => {
        const { model, converter } = makeModel();
        converter.hold = true;
        model.setText("old");
        const first = converter.last;
        converter.hold = false;
        model.setText("new");
        await settle();
        first.finish({ kind: "cancelled" });
        await settle();
        expect(model.view.phase).toBe("done");
        expect(shown(row(model.view, "base64").output)).toBe("bmV3");
    });
});

describe("dispose", () => {
    it("stops converting, watching and the images' addresses", async () => {
        const { model, converter, files, store } = makeModel();
        model.setDirection("decode");
        model.setText(PNG_BASE64);
        await settle();
        const image = files.shown[0]!;
        model.dispose();
        expect(converter.closed).toBe(1);
        expect(files.released).toContain(image);
        const before = model.view;
        store.elsewhere({ ...DEFAULT_PREFERENCES, encodings: ["hex"] });
        expect(model.view).toBe(before);
    });
});
