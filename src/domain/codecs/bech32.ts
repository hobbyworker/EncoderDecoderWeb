// Bech32 (BIP-173) and Bech32m (BIP-350): a human-readable part, the separator `1`, the data in 5-bit letters and a
// six-letter checksum that catches mistyping. Bytes are cut into 5-bit groups to be written; read back, a Bitcoin
// address (its human-readable part bc, tb or bcrt) has a witness version first, which is not one of its bytes.

import { value, type BytesCodec, type DecodedBytes } from "../codec";
import { badChar, fail, ok, type Result } from "../result";

const CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
const GENERATOR = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
/** The constant the checksum is xored with: 1 for Bech32, 0x2bc830a3 for Bech32m. */
export type Variant = "bech32" | "bech32m";
const CONSTANT: Readonly<Record<Variant, number>> = { bech32: 1, bech32m: 0x2bc830a3 };
/** The longest a Bech32 string may be (BIP-173). */
export const BECH32_LIMIT = 90;

function polymod(values: readonly number[]): number {
    let check = 1;
    for (const value of values) {
        const top = check >>> 25;
        check = (((check & 0x1ffffff) << 5) ^ value) >>> 0;
        for (let bit = 0; bit < 5; bit++) if ((top >>> bit) & 1) check = (check ^ GENERATOR[bit]!) >>> 0;
    }
    return check;
}

const expand = (hrp: string) => [
    ...Array.from(hrp, (char) => char.charCodeAt(0) >> 5),
    0,
    ...Array.from(hrp, (char) => char.charCodeAt(0) & 31),
];

/** `data` regrouped from `from` bits to `to` bits; with `pad`, a last short group is filled with zero bits. */
function regroup(data: readonly number[], from: number, to: number, pad: boolean): number[] | null {
    let buffer = 0;
    let held = 0;
    const out: number[] = [];
    const mask = (1 << to) - 1;
    for (const value of data) {
        buffer = ((buffer << from) | value) & 0xffffff;
        held += from;
        while (held >= to) {
            held -= to;
            out.push((buffer >> held) & mask);
        }
    }
    if (pad) {
        if (held > 0) out.push((buffer << (to - held)) & mask);
    } else if (held >= from || ((buffer << (to - held)) & mask) !== 0) return null;
    return out;
}

/** A human-readable part as BIP-173 allows: 1–83 characters from `!` to `~`, written in lower case. */
function validPrefix(hrp: string): boolean {
    return hrp.length >= 1 && hrp.length <= 83 && [...hrp].every((char) => char >= "!" && char <= "~");
}

function encodeWith(bytes: Uint8Array, hrp: string, variant: Variant): Result<string> {
    const prefix = hrp.toLowerCase();
    if (!validPrefix(prefix)) return fail("option");
    // The length is known first — the prefix, "1", five bits a digit and six of checksum: a long input is refused
    // before it is regrouped.
    if (prefix.length + 1 + Math.ceil((bytes.length * 8) / 5) + 6 > BECH32_LIMIT)
        return fail("too-long", { size: BECH32_LIMIT });
    const data = regroup([...bytes], 8, 5, true)!;
    const sum = polymod([...expand(prefix), ...data, 0, 0, 0, 0, 0, 0]) ^ CONSTANT[variant];
    const check = Array.from({ length: 6 }, (_, index) => (sum >>> (5 * (5 - index))) & 31);
    const written = `${prefix}1${[...data, ...check].map((digit) => CHARSET[digit]).join("")}`;
    return written.length > BECH32_LIMIT ? fail("too-long", { size: BECH32_LIMIT }) : ok(written);
}

/** The human-readable part and the 5-bit data of `text`, its checksum checked. */
function decodeWith(text: string, variant: Variant): Result<{ hrp: string; data: number[] }> {
    const trimmed = text.trim();
    const offset = text.indexOf(trimmed);
    if (trimmed.length > BECH32_LIMIT) return fail("too-long", { size: BECH32_LIMIT });
    if (trimmed !== trimmed.toLowerCase() && trimmed !== trimmed.toUpperCase()) return fail("case");
    const lower = trimmed.toLowerCase();
    const separator = lower.lastIndexOf("1");
    if (separator < 1 || separator + 7 > lower.length) return fail("format");
    const hrp = lower.slice(0, separator);
    if (!validPrefix(hrp)) return fail("format");
    const data: number[] = [];
    for (let index = separator + 1; index < lower.length; index++) {
        const found = CHARSET.indexOf(lower[index]!);
        if (found < 0) return badChar(text, offset + index);
        data.push(found);
    }
    if (polymod([...expand(hrp), ...data]) !== CONSTANT[variant]) return fail("checksum");
    return ok({ hrp, data: data.slice(0, -6) });
}

/** The prefixes of Bitcoin's networks, whose data starts with a witness version. */
const SEGWIT: ReadonlySet<string> = new Set(["bc", "tb", "bcrt"]);

function bech32Of(variant: Variant): BytesCodec {
    return {
        kind: "bytes",
        encode: (bytes, options) => encodeWith(bytes, value(options, "hrp"), variant),
        decode: (text) => {
            const read = decodeWith(text, variant);
            if (!read.ok) return read;
            const { hrp, data } = read.value;
            // A witness version is 0 to 16 (BIP-173); data that starts otherwise is read as plain bytes.
            if (SEGWIT.has(hrp) && data.length > 0 && data[0]! <= 16) {
                const program = regroup(data.slice(1), 5, 8, false);
                if (program !== null) {
                    const decoded: DecodedBytes = { bytes: Uint8Array.from(program), hrp, witness: data[0]! };
                    return ok(decoded);
                }
            }
            const bytes = regroup(data, 5, 8, false);
            if (bytes === null) return fail("padding");
            return ok({ bytes: Uint8Array.from(bytes), hrp });
        },
    };
}

export const bech32 = bech32Of("bech32");
export const bech32m = bech32Of("bech32m");
