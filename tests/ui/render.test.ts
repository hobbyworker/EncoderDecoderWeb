// What the encoder and decoder shows in a state — Svelte drawn once on the server, read as text. The rules are the
// presentation's (tested there); this checks the interface draws them, in the words of the language shown.

import { render } from "svelte/server";
import { describe, expect, it } from "vitest";
import { FILE_LIMIT } from "$data";
import { DEFAULT_PREFERENCES } from "$domain";
import { TabsModel, type CoderModel, type EncodingId, type ExplainModel } from "$presentation";
import { fill, Words } from "$ui";
import App from "../../src/ui/App.svelte";
import Explain from "../../src/ui/Explain.svelte";
import { ko as koExplained } from "../../src/ui/explain/ko";
import { SAMPLES } from "../../src/ui/explain/samples";
import { en } from "../../src/ui/words/en";
import { ko } from "../../src/ui/words/ko";
import { fakeFile, makeExplain, makeModel, settle } from "../support/fakes";
import Part from "../support/Part.svelte";
import { utf8 } from "../support/ports";

/** The model a test sets up, as the interface takes it: its files are the browser's. */
const asDrawn = (model: unknown) => model as CoderModel<File>;

async function wordsIn(language: "en" | "ko" | "ar"): Promise<Words> {
    const words = new Words();
    await words.show(language);
    return words;
}

/** `html` as text, its tags, comments and styles taken out. */
const textOf = (html: string) =>
    html
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<style[\s\S]*?<\/style>/g, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/\s+/g, " ")
        .trim();

async function shown(
    model: unknown,
    language: "en" | "ko" | "ar" = "ko",
    parts = false,
    explain: ExplainModel = makeExplain().explain,
) {
    const { body } = render(App, {
        props: {
            model: asDrawn(model),
            explain,
            tabs: new TabsModel(asDrawn(model), explain),
            words: await wordsIn(language),
            ...(parts ? { buttonRowItem: Part, footer: Part } : {}),
        },
    });
    return { html: body, text: textOf(body) };
}

describe("App", () => {
    it("draws nothing until the words of the page's language are there", () => {
        const { model } = makeModel();
        const { body } = render(App, {
            props: {
                model: asDrawn(model),
                explain: makeExplain().explain,
                tabs: new TabsModel(asDrawn(model), makeExplain().explain),
                words: new Words(),
            },
        });
        expect(body.replace(/<!--[\s\S]*?-->/g, "").trim()).toBe("");
    });

    it("shows the two ways, the input, the note that nothing leaves the device and what to do first", async () => {
        const { model } = makeModel();
        const { html, text } = await shown(model);
        expect(text).toContain(ko.tabEncode);
        expect(text).toContain(ko.tabDecode);
        expect(text).toContain(ko.tabExplain);
        expect(html).toContain(`placeholder="${ko.inputEncode}"`);
        expect(text).toContain(ko.privacy);
        expect(text).toContain(ko.resultsEmptyEncode);
        expect(html).toMatch(/id="ed-tab-encode"[^>]*aria-selected="true"/);
        expect(html).toMatch(/id="ed-tab-encodings"[^>]*aria-selected="false"/);
        expect(text).toContain(ko.bom);
        expect(text).toContain(ko.crlf);
    });

    it("shows each encoding's name and value while encoding, and how many more there are", async () => {
        const { model } = makeModel();
        model.setText("Hello");
        await settle();
        const { text } = await shown(model, "en");
        expect(text).toContain(`${en.nameBase64} RFC 4648`);
        expect(text).toContain("SGVsbG8=");
        expect(text).toContain(`${en.nameHex} Base16`);
        expect(text).toContain("48656c6c6f");
        expect(text).toContain(fill(en.moreEncodings, { count: 55 }));
        expect(text).toContain(en.copyAll);
    });

    it("shows the likeliest reading first while decoding, with the readings that came out the same", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" });
        model.setText("SGVsbG8sIOyEuOqzhCE=");
        await settle();
        const { html, text } = await shown(model);
        expect(html).toMatch(/id="ed-tab-decode"[^>]*aria-selected="true"/);
        expect(text).toContain(ko.likely);
        expect(text).toContain("Hello, 세계!");
        expect(text.indexOf(ko.nameBase64)).toBeLessThan(text.indexOf("Hello, 세계!"));
        expect(text).toContain(ko.unwrap);
        expect(text).not.toContain(ko.bom);
    });

    it("gives the buttons drawn as pictures a hint of their own, not the browser's title", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" });
        model.setText("SGVsbG8sIOyEuOqzhCE=");
        await settle();
        const { html } = await shown(model);
        expect(html).toContain(`data-hint="${fill(ko.copyName, { name: ko.nameBase64 })}"`);
        expect(html).toContain(`data-hint="${fill(ko.saveName, { name: ko.nameBase64 })}"`);
        expect(html).toContain(`data-hint="${ko.continueDecode}"`);
        expect(html).not.toMatch(/<(?:button|label)[^>]* title="/);
    });

    it("draws decoding every layer as a switch, off at first and on when kept so", async () => {
        const off = await shown(makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" }).model);
        expect(off.html).toMatch(/<input type="checkbox" role="switch"(?![^>]*checked)[^>]*>/);
        expect(off.text).toContain(ko.unwrap);
        const on = await shown(makeModel({ ...DEFAULT_PREFERENCES, direction: "decode", unwrap: true }).model);
        expect(on.html).toMatch(/<input type="checkbox" role="switch"[^>]*checked/);
    });

    it("explains decoding every layer behind a button of its own, closed at first", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" });
        const { html, text } = await shown(model);
        expect(html).toMatch(
            /aria-label="끝까지 풀기 설명"[^>]*aria-expanded="false"[^>]*aria-controls="ed-unwrap-about"/,
        );
        expect(html).toMatch(/id="ed-unwrap-about"[^>]*role="note"/);
        expect(text).toContain(ko.unwrapInfo);
    });

    it("folds the encodings that could not read it, each with why", async () => {
        const { model } = makeModel({ ...DEFAULT_PREFERENCES, direction: "decode" });
        model.setText("100%zz");
        await settle();
        const { text } = await shown(model, "en");
        expect(text).toMatch(new RegExp(fill(en.failedList, { count: "\\d+" }).replace(/[()]/g, "\\$&")));
        expect(text).toContain(fill(en.reasonPercent, { at: 4 }));
    });

    it("says the input looks encoded already, while encoding", async () => {
        const { model } = makeModel();
        model.setText("SGVsbG8sIOyEuOqzhCE=");
        await settle();
        const { text } = await shown(model);
        expect(text).toContain(fill(ko.hint, { name: ko.nameBase64 }));
        expect(text).toContain(ko.hintAction);
    });

    it("shows the steps taken and what the last one gave", async () => {
        const { model } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("base64");
        await settle();
        const { text } = await shown(model);
        expect(text).toContain(ko.stepInput);
        expect(text).toContain(fill(ko.stepResult, { name: ko.nameBase64 }));
        expect(text).toContain("aGk=");
    });

    it("marks the step shown, and lets every other step be shown — the input as well", async () => {
        const { model } = makeModel();
        model.setText("hi");
        await settle();
        model.continueWith("base64");
        await settle();
        model.continueWith("hex");
        await settle();
        model.goTo(1);
        await settle();
        const { html } = await shown(model);
        expect(html).toMatch(
            new RegExp(`<span class="step current[^"]*"[^>]*aria-current="step"[^>]*>${ko.nameBase64}</span>`),
        );
        expect(html.match(new RegExp(`data-hint="${ko.stepShow}"`, "g"))).toHaveLength(2);
    });

    it("shows a file in place of the text, with its size", async () => {
        const { model } = makeModel();
        model.chooseFile(fakeFile(utf8("hello"), "notes.txt", "text/plain"));
        await settle();
        const { html, text } = await shown(model, "en");
        expect(text).toContain("notes.txt");
        expect(text).toContain("5 bytes");
        expect(html).not.toContain("<textarea");
        expect(text).not.toContain(en.crlf);
    });

    it("says a file is too large, with the limit", async () => {
        const { model } = makeModel(null, null, FILE_LIMIT);
        model.chooseFile({ ...fakeFile(new Uint8Array(1)), size: FILE_LIMIT + 1 });
        await settle();
        const { text } = await shown(model, "en");
        expect(text).toContain(fill(en.fileTooLarge, { limit: "10 MB" }));
    });

    it("links each result's name to its explanation — not what the last step gave", async () => {
        const { model } = makeModel();
        model.setText("Hello");
        await settle();
        const { html } = await shown(model);
        const hint = fill(ko.explainName, { name: ko.nameBase64 });
        expect(html).toMatch(new RegExp(`<button[^>]*class="name link[^"]*"[^>]*data-hint="${hint}"`));
        model.continueWith("base64");
        await settle();
        const after = await shown(model);
        const step = fill(ko.stepResult, { name: ko.nameBase64 });
        expect(after.html).toMatch(new RegExp(`<span class="name[^"]*">${step}</span>`));
        expect(after.html.match(/class="name link/g)).toHaveLength(model.view.rows.length);
    });

    it("shows the explanations' tab in place of encoding and decoding while they are open", async () => {
        const { model } = makeModel();
        const { html } = await shown(model, "ko", false, makeExplain("encodings", "base64").explain);
        expect(html).toMatch(/id="ed-tab-encodings"[^>]*aria-selected="true"/);
        expect(html).toMatch(/id="ed-tab-encode"[^>]*aria-selected="false"/);
        expect(html).toMatch(/role="tabpanel"[^>]*aria-labelledby="ed-tab-encodings"/);
        expect(html).not.toContain("<textarea");
    });

    it("draws a build's parts, in the language shown", async () => {
        const { model } = makeModel();
        const { html } = await shown(model, "ko", true);
        expect(html.match(/data-part="ko"/g)).toHaveLength(2);
    });

    it("is drawn right to left in Arabic", async () => {
        const { model } = makeModel();
        const { html } = await shown(model, "ar");
        expect(html).toMatch(/<section[^>]*dir="rtl"/);
        expect(html).toMatch(/<section[^>]*lang="ar"/);
    });
});

describe("Explain", () => {
    async function explained(explain: ExplainModel) {
        const { model } = makeModel();
        const { body } = render(Explain, {
            props: { model: asDrawn(model), explain, words: await wordsIn("ko"), explained: koExplained },
        });
        return { html: body, text: textOf(body) };
    }

    it("shows what an encoding is and which to choose, with the encodings it names", async () => {
        const { html, text } = await explained(makeExplain("encodings").explain);
        const overview = koExplained.overview;
        expect(text).toContain(overview.title);
        expect(text).toContain(overview.advice.address.title);
        expect(text).toContain(ko.nameBase64url);
        expect(text).toContain(koExplained.families.compression.title);
        expect(html).toMatch(/<button[^>]*aria-current="page"[^>]*>\s*인코딩이란/);
    });

    /** The explanations at `encoding`'s family, its examples and drawing made. */
    async function at(encoding: EncodingId) {
        const { explain } = makeExplain("encodings", encoding);
        explain.setSamples(SAMPLES);
        for (let turn = 0; turn < 60; turn++) {
            const view = explain.view;
            if (view.diagram !== "pending" && view.members.every((each) => each.example.state !== "pending")) break;
            await settle();
        }
        return explained(explain);
    }

    it("shows a family's page: its facts, how it works, and each encoding with what it makes of the sample", async () => {
        const { html, text } = await at("base64url");
        const family = koExplained.families.base64.text;
        expect(text).toContain(family.facts[0]!.value);
        expect(text).toContain(family.how[0]!.title);
        expect(text).toContain(family.notes["basic-auth"]!);
        expect(text).toContain(koExplained.labels.compare);
        expect(text).toContain(family.compare!.columns[0]!);
        expect(text).toContain("RFC 4648 §5");
        expect(text).toContain("7JWI64WVLCBIZWxsbyE=");
        expect(text).toContain("Basic 7JWI64WVLCBIZWxsbyE=");
        expect(text).toContain("data:text/plain;charset=UTF-8;base64,7JWI64WVLCBIZWxsbyE=");
        expect(html).toMatch(/class="member[^"]*focus" id="ed-member-base64url"/);
        expect(html.match(new RegExp(koExplained.labels.useIt, "g"))).toHaveLength(4);
    });

    it("lays the drawing out in the page's direction, its bytes, bits, letters and code left to right", async () => {
        const bits = (await at("base64")).html;
        expect(bits).toMatch(/<div class="diagram[^"]*">/);
        // The first block and the last, each a row of cells for the bytes, the bits, the groups, the values, the letters.
        expect(bits.match(/<div class="cells[^"]*" dir="ltr">/g)).toHaveLength(10);
        const chars = (await at("codepoints")).html;
        expect(chars).toMatch(/<span dir="ltr">U\+C548<\/span>/);
        expect(chars).toMatch(/<span dir="ltr">\\uC548<\/span>/);
        expect((await at("punycode")).html).toMatch(/<div class="pieces[^"]*" dir="ltr">/);
    });

    it("draws the sample's bytes cut into the letters, with the sample and what the drawing shows", async () => {
        const { html, text } = await at("base64");
        const drawing = koExplained.labels.drawing;
        expect(text).toContain(koExplained.labels.diagram);
        expect(text).toContain(SAMPLES.base64);
        expect(text).toContain(koExplained.families.base64.text.diagram);
        expect(text).toContain(fill(drawing.block, { index: 1, total: 5 }));
        expect(text).toContain(fill(drawing.skipped, { count: 3 }));
        expect(text).toContain(fill(drawing.groups, { width: 6 }));
        // ec 95 88 → 111011 001001 010110 001000 → 59 9 22 8 → 7JWI; the last block, 6f 21, ends with "=".
        expect(html).toMatch(/class="byte[^"]*"[^>]*>ec</);
        expect(html).toMatch(/class="value svelte-[^"]*"[^>]*>59</);
        expect(html).toMatch(/class="letter svelte-[^"]*"[^>]*>7</);
        expect(html).toMatch(/class="letter pad svelte-[^"]*"[^>]*>=</);
    });

    it("draws the whole input as one number and its digits", async () => {
        const { text } = await at("base58");
        expect(text).toContain(fill(koExplained.labels.drawing.digits, { base: 58 }));
        expect(text).toContain("4798496037366149405429774886399777");
        expect(text).toContain("ec 95 88 eb 85 95 2c 20 48 65 6c 6c 6f 21");
    });

    it("draws a table of the characters each encoding changes, and those none changes", async () => {
        const { text } = await at("url");
        expect(text).toContain(ko.nameUrlReserved);
        expect(text).toContain("%EC%95%88");
        expect(text).toContain("EC 95 88");
        expect(text).toContain(koExplained.labels.drawing.unchanged);
        expect(text).toContain("a 1 b H i");
    });

    it("draws a domain name's label in its pieces", async () => {
        const { text } = await at("idna");
        expect(text).toContain(koExplained.labels.drawing.tail);
        expect(text).toContain("e30tl23kcg0a");
        expect(text).toContain("xn--");
    });

    it("draws the sizes compression gives, the sample once and repeated", async () => {
        const { text } = await at("gzip");
        const drawing = koExplained.labels.drawing;
        expect(text).toContain(fill(drawing.once, { size: 14 }));
        expect(text).toContain(fill(drawing.repeated, { count: 50, size: 700 }));
        expect(text).toContain(fill(drawing.size, { size: 34 }));
        expect(text).toContain(fill(koExplained.labels.bytes, { size: 34 }));
        expect(text).toContain("1f 8b");
    });
});
