// HTML's character references and XML's escapes. HTML is read as a browser reads a page's text: every named reference
// of the standard, the legacy ones without `;`, and numeric references with the standard's repairs (C1 controls as
// Windows-1252, nothing past Unicode). XML is read strictly: its five names and numeric references to its characters
// only — anything else is a failure, as an XML parser stops on it.

import { value, type TextCodec } from "../codec";
import { codePoints } from "../bytes";
import { fail, ok } from "../result";
import { ENTITIES } from "./entities";

/** The five characters markup must escape, and HTML's and XML's names for them. */
const SPECIAL: ReadonlyMap<number, string> = new Map([
    [0x26, "amp"],
    [0x3c, "lt"],
    [0x3e, "gt"],
    [0x22, "quot"],
    [0x27, "apos"],
]);

/** A character as a numeric reference: `&#54620;` or `&#xD55C;`. */
const numeric = (code: number, hex: boolean) => (hex ? `&#x${code.toString(16).toUpperCase()};` : `&#${code};`);

export const html: TextCodec = {
    kind: "text",
    encode: (text, options) => {
        const range = value(options, "range");
        const form = value(options, "form");
        let out = "";
        for (const code of codePoints(text)) {
            const special = SPECIAL.has(code);
            // NUL and the C1 controls have no reference that reads back as them (HTML reads those as U+FFFD and as
            // Windows-1252's characters): they stay as they are.
            const unreferable = code === 0 || (code >= 0x80 && code <= 0x9f);
            const escaped = !unreferable && (special || (range === "nonascii" && code > 0x7e) || range === "all");
            if (!escaped) out += String.fromCodePoint(code);
            else if (form === "named") {
                const name = special ? `${SPECIAL.get(code)!};` : ENTITIES.byCode.get(code);
                out += name === undefined ? numeric(code, true) : `&${name}`;
            } else out += numeric(code, form === "hex");
        }
        return ok(out);
    },
    decode: (text) => ok(decodeHtml(text)),
};

/** What a numeric reference to 0x80–0x9F reads as in HTML: the Windows-1252 character, where it has one. */
const C1: ReadonlyMap<number, number> = new Map([
    [0x80, 0x20ac],
    [0x82, 0x201a],
    [0x83, 0x0192],
    [0x84, 0x201e],
    [0x85, 0x2026],
    [0x86, 0x2020],
    [0x87, 0x2021],
    [0x88, 0x02c6],
    [0x89, 0x2030],
    [0x8a, 0x0160],
    [0x8b, 0x2039],
    [0x8c, 0x0152],
    [0x8e, 0x017d],
    [0x91, 0x2018],
    [0x92, 0x2019],
    [0x93, 0x201c],
    [0x94, 0x201d],
    [0x95, 0x2022],
    [0x96, 0x2013],
    [0x97, 0x2014],
    [0x98, 0x02dc],
    [0x99, 0x2122],
    [0x9a, 0x0161],
    [0x9b, 0x203a],
    [0x9c, 0x0153],
    [0x9e, 0x017e],
    [0x9f, 0x0178],
]);

/** The character a numeric reference to `code` reads as in HTML. */
function htmlNumeric(code: number): string {
    if (code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return "�";
    return String.fromCodePoint(C1.get(code) ?? code);
}

/** `text` with its character references read as HTML reads them in a page's text. */
export function decodeHtml(text: string): string {
    let out = "";
    let index = 0;
    while (index < text.length) {
        const amp = text.indexOf("&", index);
        if (amp < 0) {
            out += text.slice(index);
            break;
        }
        out += text.slice(index, amp);
        index = amp + 1;
        if (text[index] === "#") {
            const hex = text[index + 1] === "x" || text[index + 1] === "X";
            const digits = (hex ? /^[0-9a-fA-F]+/ : /^[0-9]+/).exec(text.slice(index + (hex ? 2 : 1)))?.[0];
            if (digits === undefined) {
                out += "&";
                continue;
            }
            // Leading zeros add nothing; past eight digits the number is past Unicode whatever they are.
            const significant = digits.replace(/^0+/, "");
            const code = significant.length > 8 ? 0x110000 : parseInt(digits, hex ? 16 : 10);
            out += htmlNumeric(code);
            index += (hex ? 2 : 1) + digits.length;
            if (text[index] === ";") index++;
            continue;
        }
        // The longest name of the table the text starts with.
        let found: string | null = null;
        const run = /^[0-9A-Za-z]*;?/.exec(text.slice(index, index + ENTITIES.longest))?.[0] ?? "";
        for (let length = run.length; length > 0; length--) {
            const candidate = run.slice(0, length);
            if (ENTITIES.byName.has(candidate)) {
                found = candidate;
                break;
            }
        }
        if (found === null) {
            out += "&";
            continue;
        }
        out += ENTITIES.byName.get(found)!;
        index += found.length;
    }
    return out;
}

/** The characters XML 1.0 allows. */
const xmlChar = (code: number) =>
    code === 0x9 ||
    code === 0xa ||
    code === 0xd ||
    (code >= 0x20 && code <= 0xd7ff) ||
    (code >= 0xe000 && code <= 0xfffd) ||
    (code >= 0x10000 && code <= 0x10ffff);

export const xml: TextCodec = {
    kind: "text",
    encode: (text, options) => {
        const nonAscii = value(options, "range") === "nonascii";
        const hex = value(options, "form") !== "decimal";
        let out = "";
        for (const code of codePoints(text)) {
            const name = SPECIAL.get(code);
            if (name !== undefined) out += `&${name};`;
            else if (nonAscii && code > 0x7e) out += numeric(code, hex);
            else out += String.fromCodePoint(code);
        }
        return ok(out);
    },
    decode: (text) => {
        let out = "";
        let index = 0;
        while (index < text.length) {
            const amp = text.indexOf("&", index);
            if (amp < 0) {
                out += text.slice(index);
                break;
            }
            out += text.slice(index, amp);
            const match = /^&(?:#x([0-9a-fA-F]+)|#([0-9]+)|([A-Za-z_:][\w.:-]*));/.exec(text.slice(amp));
            if (!match) return fail("entity", { at: amp, char: "&" });
            if (match[3] !== undefined) {
                const named = [...SPECIAL].find(([, each]) => each === match[3]);
                if (!named) return fail("entity", { at: amp, char: match[0] });
                out += String.fromCharCode(named[0]);
            } else {
                const digits = match[1] ?? match[2]!;
                const significant = digits.replace(/^0+/, "");
                const code = significant.length > 8 ? -1 : parseInt(digits, match[1] !== undefined ? 16 : 10);
                if (!xmlChar(code)) return fail("escape", { at: amp, char: match[0] });
                out += String.fromCodePoint(code);
            }
            index = amp + match[0].length;
        }
        return ok(out);
    },
};
