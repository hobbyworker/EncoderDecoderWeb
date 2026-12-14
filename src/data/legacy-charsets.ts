// The older charsets in the browser: its TextDecoder reads them all; to write them, each one's table is made once, the
// first time it is asked for, by reading every byte sequence it has — then the WHATWG Encoding standard's rules for
// its encoder are applied (which of two sequences for one character is written, what is never written). The tables so
// made are exactly the browser's own reading turned around.

import { charset as charsetOf, fail, ok, type LegacyCharsetId, type LegacyCharsets, type Result } from "$domain";

/** A charset's encoder: the bytes of each character it writes. */
type Table = ReadonlyMap<number, readonly number[]>;

/** The decoder of a charset, as far as this uses it — TextDecoder in a browser. */
export type DecoderFactory = (label: string, fatal: boolean) => { decode(bytes: Uint8Array): string };

export const browserDecoder: DecoderFactory = (label, fatal) => new TextDecoder(label, { fatal, ignoreBOM: true });

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

const SINGLE_BYTE: ReadonlySet<LegacyCharsetId> = new Set<LegacyCharsetId>([
    "windows-1252",
    "windows-1250",
    "windows-1251",
    "windows-1253",
    "windows-1254",
    "windows-1255",
    "windows-1256",
    "windows-1257",
    "windows-1258",
    "windows-874",
    "koi8-r",
    "koi8-u",
    "iso-8859-2",
    "iso-8859-5",
    "iso-8859-7",
    "iso-8859-15",
    "ibm866",
]);

export class BrowserCharsets implements LegacyCharsets {
    readonly #decoder: DecoderFactory;
    readonly #tables = new Map<LegacyCharsetId, Table>();

    constructor(decoder: DecoderFactory = browserDecoder) {
        this.#decoder = decoder;
    }

    encode(text: string, charset: LegacyCharsetId): Result<Uint8Array> {
        const table = this.#table(charset);
        const out: number[] = [];
        let at = 0;
        for (const char of text) {
            const code = char.codePointAt(0)!;
            const bytes = code < 0x80 ? [code] : this.#special(charset, code, table);
            if (!bytes) return fail("unmappable", { at, char, charset: charsetOf(charset).label });
            out.push(...bytes);
            at += char.length;
        }
        return ok(Uint8Array.from(out));
    }

    decode(bytes: Uint8Array, charset: LegacyCharsetId): Result<string> {
        return this.#read(bytes, charset, charsetOf(charset).label);
    }

    decodeLabelled(bytes: Uint8Array, label: string): Result<string> {
        return this.#read(bytes, label, label);
    }

    #read(bytes: Uint8Array, label: string, name: string): Result<string> {
        let decoder;
        try {
            decoder = this.#decoder(label, true);
        } catch {
            // A label the browser does not know (RangeError).
            return fail("unsupported", { charset: name });
        }
        try {
            return ok(decoder.decode(bytes));
        } catch {
            // Bytes that are not a text in it (TypeError).
            return fail("not-text", { charset: name });
        }
    }

    /** The bytes of a character beyond ASCII, by the WHATWG encoder of `charset`. */
    #special(charset: LegacyCharsetId, code: number, table: Table): readonly number[] | null {
        switch (charset) {
            case "shift_jis":
                if (code === 0x80) return [0x80];
                if (code === 0xa5) return [0x5c];
                if (code === 0x203e) return [0x7e];
                if (code >= 0xff61 && code <= 0xff9f) return [code - 0xff61 + 0xa1];
                return table.get(code === 0x2212 ? 0xff0d : code) ?? null;
            case "euc-jp":
                if (code === 0xa5) return [0x5c];
                if (code === 0x203e) return [0x7e];
                if (code >= 0xff61 && code <= 0xff9f) return [0x8e, code - 0xff61 + 0xa1];
                return table.get(code === 0x2212 ? 0xff0d : code) ?? null;
            case "gbk":
                if (code === 0x20ac) return [0x80];
                return GB18030_PRIVATE.get(code) ?? table.get(code) ?? null;
            case "gb18030":
                if (code === 0xe5e5) return null;
                // U+FFFD has four bytes of its own, which the table cannot learn: reading gives it for errors too.
                if (code === 0xfffd) return [0x84, 0x31, 0xa4, 0x37];
                return GB18030_PRIVATE.get(code) ?? table.get(code) ?? gb18030Four(code, table);
            default:
                return table.get(code) ?? null;
        }
    }

    #table(charset: LegacyCharsetId): Table {
        let table = this.#tables.get(charset);
        if (!table) {
            table = this.#build(charset);
            this.#tables.set(charset, table);
        }
        return table;
    }

    #build(charset: LegacyCharsetId): Table {
        if (SINGLE_BYTE.has(charset))
            return this.#readAll(
                charset,
                range(0x80, 0xff).map((byte) => [byte]),
            );
        switch (charset) {
            case "euc-kr":
                return this.#readAll(charset, pairs(range(0x81, 0xfe), range(0x41, 0xfe)));
            case "shift_jis":
                // The pointers 8272 to 8835 are left out (they repeat characters of other pointers), and the private
                // use area the decoder gives the user-defined rows is not written.
                return this.#readAll(
                    charset,
                    pairs([...range(0x81, 0x9f), ...range(0xe0, 0xfc)], [...range(0x40, 0x7e), ...range(0x80, 0xfc)]),
                    (sequence, code) => {
                        const lead = sequence[0]!;
                        const trail = sequence[1]!;
                        const pointer =
                            (lead - (lead < 0xa0 ? 0x81 : 0xc1)) * 188 + trail - (trail < 0x7f ? 0x40 : 0x41);
                        return !(pointer >= 8272 && pointer <= 8835) && !(code >= 0xe000 && code <= 0xf8ff);
                    },
                );
            case "euc-jp":
                return this.#readAll(charset, pairs(range(0xa1, 0xfe), range(0xa1, 0xfe)));
            case "gbk":
            case "gb18030": {
                const two = pairs(range(0x81, 0xfe), [...range(0x40, 0x7e), ...range(0x80, 0xfe)]);
                if (charset === "gbk") return this.#readAll(charset, two);
                // The four-byte sequences of the Basic Multilingual Plane: their pointers, 0 to 39419, are read too
                // (pointer by pointer, not by range, which comes to the same).
                const four: number[][] = [];
                for (let pointer = 0; pointer <= 39419; pointer++) four.push(fourBytes(pointer));
                return this.#readAll(charset, [...two, ...four]);
            }
            case "big5":
                // Only the pointers from 5024 on are written (lead 0xA1 on — HKSCS's are read only), and for six
                // characters that two pointers give, the last pointer.
                return this.#readAll(
                    charset,
                    pairs(range(0xa1, 0xfe), [...range(0x40, 0x7e), ...range(0xa1, 0xfe)]),
                    () => true,
                    new Set([0x2550, 0x255e, 0x2561, 0x256a, 0x5341, 0x5345]),
                );
            default:
                return new Map();
        }
    }

    /**
     * The table of `charset` made by reading each of `sequences` (in the order of their pointers): a sequence read as
     * one character gives that character's bytes — the first such sequence, or the last for the characters of `last`.
     * All are read at once, each followed by a space so that one read as an error cannot run into the next.
     */
    #readAll(
        charset: LegacyCharsetId,
        sequences: readonly (readonly number[])[],
        keep: (sequence: readonly number[], code: number) => boolean = () => true,
        last: ReadonlySet<number> = new Set(),
    ): Table {
        const joined = new Uint8Array(sequences.reduce((size, each) => size + each.length + 1, 0));
        let at = 0;
        for (const sequence of sequences) {
            joined.set(sequence, at);
            joined[at + sequence.length] = 0x20;
            at += sequence.length + 1;
        }
        const read = this.#decoder(charset, false).decode(joined).split(" ");
        const table = new Map<number, readonly number[]>();
        sequences.forEach((sequence, index) => {
            const text = read[index] ?? "";
            const code = text.codePointAt(0) ?? 0xfffd;
            if (code === 0xfffd || String.fromCodePoint(code) !== text || !keep(sequence, code)) return;
            if (!table.has(code) || last.has(code)) table.set(code, sequence);
        });
        return table;
    }
}

/**
 * The private use characters GB18030-2022 gave their own code points to: no sequence reads as them any more, but the
 * encoder still writes them as the two bytes they had (the WHATWG encoder's table, for GB18030-2005's sake).
 */
const GB18030_PRIVATE: ReadonlyMap<number, readonly number[]> = new Map(
    (
        [
            [0xe78d, 0xa6d9],
            [0xe78e, 0xa6da],
            [0xe78f, 0xa6db],
            [0xe790, 0xa6dc],
            [0xe791, 0xa6dd],
            [0xe792, 0xa6de],
            [0xe793, 0xa6df],
            [0xe794, 0xa6ec],
            [0xe795, 0xa6ed],
            [0xe796, 0xa6f3],
            [0xe81e, 0xfe59],
            [0xe826, 0xfe61],
            [0xe82b, 0xfe66],
            [0xe82c, 0xfe67],
            [0xe832, 0xfe6d],
            [0xe843, 0xfe7e],
            [0xe854, 0xfe90],
            [0xe864, 0xfea0],
        ] as const
    ).map(([code, bytes]) => [code, [bytes >> 8, bytes & 0xff]]),
);

/** Every sequence of a byte of `leads` and a byte of `trails`, lead by lead. */
function pairs(leads: readonly number[], trails: readonly number[]): number[][] {
    return leads.flatMap((lead) => trails.map((trail) => [lead, trail]));
}

/** The four bytes of a gb18030 four-byte pointer. */
function fourBytes(pointer: number): number[] {
    const first = Math.floor(pointer / (10 * 126 * 10));
    const second = Math.floor(pointer / (126 * 10)) % 10;
    const third = Math.floor(pointer / 10) % 126;
    const fourth = pointer % 10;
    return [first + 0x81, second + 0x30, third + 0x81, fourth + 0x30];
}

/** A character beyond the Basic Multilingual Plane in gb18030: its four bytes, by the pointer the standard computes. */
function gb18030Four(code: number, table: Table): readonly number[] | null {
    if (code < 0x10000) return table.get(code) ?? null;
    return fourBytes(189000 + code - 0x10000);
}
