// Punycode (RFC 3492) and the internationalized domain names built on it: each label that is not ASCII is written as
// `xn--` and its Punycode. Before that, a label is put in Unicode's composed form (NFC) and lower case; the rest of
// UTS #46's mapping (width, compatibility forms, the characters it refuses) is not done here — a browser's address bar
// may write a few rare names differently.

import { type TextCodec } from "../codec";
import { codePoints } from "../bytes";
import { badChar, fail, ok, type Result } from "../result";

const BASE = 36;
const TMIN = 1;
const TMAX = 26;
const SKEW = 38;
const DAMP = 700;
const INITIAL_BIAS = 72;
const INITIAL_N = 128;
const MAX = 0x7fffffff;

function adapt(delta: number, points: number, first: boolean): number {
    let d = first ? Math.floor(delta / DAMP) : delta >> 1;
    d += Math.floor(d / points);
    let k = 0;
    while (d > ((BASE - TMIN) * TMAX) >> 1) {
        d = Math.floor(d / (BASE - TMIN));
        k += BASE;
    }
    return k + Math.floor(((BASE - TMIN + 1) * d) / (d + SKEW));
}

const digitOf = (d: number) => String.fromCharCode(d < 26 ? 0x61 + d : 0x16 + d);

function valueOf(code: number): number {
    if (code >= 0x30 && code <= 0x39) return code - 22;
    if (code >= 0x41 && code <= 0x5a) return code - 0x41;
    if (code >= 0x61 && code <= 0x7a) return code - 0x61;
    return BASE;
}

/** `text` in Punycode: its ASCII characters, `-` if there were any, then the rest as digits. */
export function toPunycode(text: string): Result<string> {
    const input = [...codePoints(text)];
    let n = INITIAL_N;
    let delta = 0;
    let bias = INITIAL_BIAS;
    let out = input
        .filter((code) => code < 0x80)
        .map((code) => String.fromCharCode(code))
        .join("");
    const basic = out.length;
    let handled = basic;
    if (basic > 0) out += "-";
    while (handled < input.length) {
        // The smallest code point not handled yet — found in a loop: a long text's as arguments would overflow the stack.
        let m = Infinity;
        for (const code of input) if (code >= n && code < m) m = code;
        if (m - n > Math.floor((MAX - delta) / (handled + 1))) return fail("overflow");
        delta += (m - n) * (handled + 1);
        n = m;
        for (const code of input) {
            if (code < n) {
                delta++;
                if (delta > MAX) return fail("overflow");
            }
            if (code === n) {
                let q = delta;
                for (let k = BASE; ; k += BASE) {
                    const t = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias;
                    if (q < t) break;
                    out += digitOf(t + ((q - t) % (BASE - t)));
                    q = Math.floor((q - t) / (BASE - t));
                }
                out += digitOf(q);
                bias = adapt(delta, handled + 1, handled === basic);
                delta = 0;
                handled++;
            }
        }
        delta++;
        n++;
    }
    return ok(out);
}

/** The text Punycode `text` writes. */
export function fromPunycode(text: string): Result<string> {
    // Each code point read goes in at a place in what is read so far. Where each one ends up is worked out at the end:
    // putting each into an array as it comes would take time in the square of a long text's length.
    const inserted: { readonly code: number; readonly at: number }[] = [];
    const last = text.lastIndexOf("-");
    const basic = last < 0 ? 0 : last;
    for (let index = 0; index < basic; index++) {
        const code = text.charCodeAt(index);
        if (code >= 0x80) return badChar(text, index);
        inserted.push({ code, at: index });
    }
    let n = INITIAL_N;
    let i = 0;
    let bias = INITIAL_BIAS;
    let index = basic > 0 ? basic + 1 : 0;
    while (index < text.length) {
        const oldi = i;
        let w = 1;
        for (let k = BASE; ; k += BASE) {
            if (index >= text.length) return fail("length");
            const digit = valueOf(text.charCodeAt(index));
            if (digit >= BASE) return badChar(text, index);
            index++;
            if (digit > Math.floor((MAX - i) / w)) return fail("overflow");
            i += digit * w;
            const t = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias;
            if (digit < t) break;
            if (w > Math.floor(MAX / (BASE - t))) return fail("overflow");
            w *= BASE - t;
        }
        const length = inserted.length;
        bias = adapt(i - oldi, length + 1, oldi === 0);
        if (Math.floor(i / (length + 1)) > MAX - n) return fail("overflow");
        n += Math.floor(i / (length + 1));
        i %= length + 1;
        if (n > 0x10ffff || (n >= 0xd800 && n <= 0xdfff)) return fail("overflow");
        inserted.push({ code: n, at: i });
        i++;
    }
    const output = placed(inserted);
    // In pieces: a long text's code points as arguments would overflow the stack.
    let decoded = "";
    for (let at = 0; at < output.length; at += 8192) decoded += String.fromCodePoint(...output.slice(at, at + 8192));
    return ok(decoded);
}

/**
 * The code points in the order they end up in, each put in at `at` in those before it. Taken last to first, each goes to
 * the `at`-th place still free — those after it moved it along — found in a tree of counts of free places (Fenwick).
 */
function placed(inserted: readonly { readonly code: number; readonly at: number }[]): number[] {
    const total = inserted.length;
    const out = new Array<number>(total);
    const free = new Int32Array(total + 1);
    for (let place = 1; place <= total; place++) {
        free[place]! += 1;
        const up = place + (place & -place);
        if (up <= total) free[up]! += free[place]!;
    }
    let top = 1;
    while (top * 2 <= total) top *= 2;
    for (let each = total - 1; each >= 0; each--) {
        const { code, at } = inserted[each]!;
        // The (at + 1)-th free place: down the tree, from the largest step.
        let place = 0;
        let rest = at + 1;
        for (let step = top; step > 0; step >>= 1) {
            const next = place + step;
            if (next <= total && free[next]! < rest) {
                place = next;
                rest -= free[next]!;
            }
        }
        out[place] = code;
        for (let taken = place + 1; taken <= total; taken += taken & -taken) free[taken]! -= 1;
    }
    return out;
}

export const punycode: TextCodec = {
    kind: "text",
    encode: (text) => toPunycode(text),
    // Spaces are basic code points like any other: only the line breaks a paste brings at the ends are left out.
    decode: (text) => fromPunycode(text.replace(/^[\r\n]+|[\r\n]+$/g, "")),
};

/** The dots that part a domain's labels: the full stop, and the ideographic and full-width ones UTS #46 reads as it. */
const DOTS = /[.。．｡]/;
const PREFIX = "xn--";
/** What UTS #46's table ignores: the soft hyphen, the joiners that join nothing, the variation selectors and the like. */
const IGNORED =
    /[\u00AD\u034F\u180B-\u180D\u180F\u200B\u2060\u2064\uFE00-\uFE0F\uFEFF\u{1BCA0}-\u{1BCA3}\u{E0100}-\u{E01EF}]/gu;

/**
 * A domain name as UTS #46 maps it — near enough: compatibility forms (full-width letters, ligatures, circled letters)
 * as NFKC writes them, lower case, what the table ignores left out, then NFC. The table itself and its checks are not
 * here: a name a browser refuses is written all the same.
 */
const mapped = (name: string) => name.normalize("NFKC").toLowerCase().replace(IGNORED, "").normalize("NFC");

export const idna: TextCodec = {
    kind: "text",
    encode: (text) => {
        const labels: string[] = [];
        for (const label of mapped(text.trim()).split(DOTS)) {
            if ([...label].every((char) => char.charCodeAt(0) < 0x80)) {
                labels.push(label);
                continue;
            }
            const written = toPunycode(label);
            if (!written.ok) return written;
            labels.push(PREFIX + written.value);
        }
        return ok(labels.join("."));
    },
    // Each label that starts with `xn--` is read back; the others stay as they are.
    decode: (text) => {
        const trimmed = text.trim();
        if (trimmed === "") return fail("empty");
        const labels: string[] = [];
        let at = text.indexOf(trimmed);
        for (const label of trimmed.split(".")) {
            if (label.slice(0, 4).toLowerCase() === PREFIX) {
                const read = fromPunycode(label.slice(4));
                if (!read.ok) {
                    const where = read.failure.at;
                    return where === undefined ? read : { ok: false, failure: { ...read.failure, at: at + 4 + where } };
                }
                labels.push(read.value);
            } else labels.push(label);
            at += label.length + 1;
        }
        return ok(labels.join("."));
    },
};
