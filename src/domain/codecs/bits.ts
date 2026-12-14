// The encodings that cut bytes into groups of bits — 4 for Base16, 5 for Base32, 6 for Base64 — and write each group as
// a letter of an alphabet (RFC 4648). A last group shorter than the others is filled with zero bits; padding letters
// (`=`) can follow to a whole block.

import { badChar, fail, ok, type Result } from "../result";

export interface BitAlphabet {
    /** One letter for each value of a group, in order. */
    readonly letters: string;
    /** How many bits each letter writes. */
    readonly bits: 4 | 5 | 6;
    /** The letters are read whatever their case. */
    readonly anyCase?: boolean;
    /** Other letters read as one of the alphabet's (Crockford's O for 0). */
    readonly aliases?: Readonly<Record<string, string>>;
    /** Characters left out when reading (Crockford's hyphens). Whitespace is always left out. */
    readonly skip?: string;
}

/** How many letters make a block, and how many bytes it holds: 8 letters and 5 bytes for Base32. */
const BLOCK = { 4: { letters: 2, bytes: 1 }, 5: { letters: 8, bytes: 5 }, 6: { letters: 4, bytes: 3 } } as const;

/** `bytes` in `alphabet`, with padding letters to a whole block when `pad` is given. */
export function encodeBits(bytes: Uint8Array, alphabet: BitAlphabet, pad: string | null): string {
    const { letters, bits } = alphabet;
    const mask = (1 << bits) - 1;
    const out: string[] = [];
    let buffer = 0;
    let held = 0;
    for (const byte of bytes) {
        buffer = ((buffer << 8) | byte) & 0xffff;
        held += 8;
        while (held >= bits) {
            held -= bits;
            out.push(letters[(buffer >> held) & mask]!);
        }
    }
    if (held > 0) out.push(letters[(buffer << (bits - held)) & mask]!);
    if (pad !== null) {
        const block = BLOCK[bits].letters;
        while (out.length % block !== 0) out.push(pad);
    }
    return out.join("");
}

/** Whitespace, which every reader leaves out — line breaks of MIME and PEM among it. */
export const isSpace = (char: string): boolean =>
    char === " " || char === "\t" || char === "\n" || char === "\r" || char === "\f" || char === "\v";

/** The letters a last block can end with, by how many it has: 1 letter of Base64 holds no whole byte. */
function partialIsWhole(count: number, bits: 4 | 5 | 6): boolean {
    const used = (count * bits) % 8;
    // The bits past the last whole byte must be fewer than a letter's.
    return count === 0 || used < bits;
}

export interface BitsReading {
    readonly bytes: Uint8Array;
    /** The bits past the last whole byte were all zero, and the padding was whole — the form an encoder writes. */
    readonly canonical: boolean;
}

/**
 * The bytes `text` holds in `alphabet`. Whitespace is left out; padding (`pad`) may be there or not, but only at the
 * end and only to a whole block. A letter outside the alphabet is a failure where it is.
 */
export function decodeBits(text: string, alphabet: BitAlphabet, pad: string | null): Result<BitsReading> {
    const { letters, bits } = alphabet;
    const values = new Map<string, number>();
    for (let index = 0; index < letters.length; index++) {
        const letter = letters[index]!;
        values.set(letter, index);
        if (alphabet.anyCase) {
            values.set(letter.toLowerCase(), index);
            values.set(letter.toUpperCase(), index);
        }
    }
    for (const [alias, letter] of Object.entries(alphabet.aliases ?? {})) values.set(alias, values.get(letter)!);
    const out: number[] = [];
    let buffer = 0;
    let held = 0;
    let count = 0;
    let padding = 0;
    let paddingAt = -1;
    for (let index = 0; index < text.length; index++) {
        const char = text[index]!;
        if (isSpace(char) || alphabet.skip?.includes(char)) continue;
        if (pad !== null && char === pad) {
            if (padding === 0) paddingAt = index;
            padding += 1;
            continue;
        }
        const found = values.get(char);
        if (found === undefined) return badChar(text, index);
        // A letter after padding: the padding was not at the end.
        if (padding > 0) return fail("padding", { at: paddingAt });
        buffer = ((buffer << bits) | found) & 0xffff;
        held += bits;
        count += 1;
        if (held >= 8) {
            held -= 8;
            out.push((buffer >> held) & 0xff);
        }
    }
    const block = BLOCK[bits].letters;
    const partial = count % block;
    if (!partialIsWhole(partial, bits)) return fail("length", { size: block });
    if (padding > 0 && ((count + padding) % block !== 0 || partial === 0)) return fail("padding", { at: paddingAt });
    const zeroTail = (buffer & ((1 << held) - 1)) === 0;
    const wholePadding = pad === null || padding > 0 || partial === 0;
    return ok({ bytes: Uint8Array.from(out), canonical: zeroTail && wholePadding });
}
