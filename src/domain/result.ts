// What a conversion gives: a value, or why there is none — never a thrown error. Each reason is a value the interface
// turns into a sentence; where the input is at fault, it says where.

/** Why an input could not be encoded or decoded. */
export type FailureReason =
    /** A character the encoding does not use. */
    | "char"
    /** The input's length cannot be the encoding's. */
    | "length"
    /** The padding is missing, misplaced or too long. */
    | "padding"
    /** A checksum does not match: the value was mistyped or cut. */
    | "checksum"
    /** A group's value is larger than the encoding allows. */
    | "overflow"
    /** A malformed escape sequence. */
    | "escape"
    /** A `%` not followed by two hexadecimal digits. */
    | "percent"
    /** An entity name nobody defined. */
    | "entity"
    /** The input does not have the encoding's form (a prefix, a header line, a separator is missing). */
    | "format"
    /** The bytes are not a text in the charset chosen. */
    | "not-text"
    /** A character the charset cannot write. */
    | "unmappable"
    /** The encoding takes only a whole number of groups of `size` bytes. */
    | "multiple"
    /** The input is longer than the encoding allows. */
    | "too-long"
    /** Upper and lower case mixed where the encoding forbids it. */
    | "case"
    /** An option given for encoding is not valid (an empty or malformed prefix, an alphabet too short). */
    | "option"
    /** The compressed data is damaged or cut short. */
    | "corrupt"
    /** This browser cannot do it. */
    | "unsupported"
    /** The encoding needs bytes — a file, or a step's bytes — not a typed text. */
    | "needs-bytes"
    /** The input is empty. */
    | "empty";

export interface Failure {
    readonly reason: FailureReason;
    /** Where in the input (a UTF-16 index), when the fault is at one place. */
    readonly at?: number;
    /** The character at fault, as it is in the input. */
    readonly char?: string;
    /** A number the sentence needs: a group's size, a limit. */
    readonly size?: number;
    /** A charset's name, where one is at fault. */
    readonly charset?: string;
}

export type Result<T> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly failure: Failure };

export const ok = <T>(value: T): Result<T> => ({ ok: true, value });

export const fail = (reason: FailureReason, more: Omit<Failure, "reason"> = {}): { ok: false; failure: Failure } => ({
    ok: false,
    failure: { reason, ...more },
});

/** A failure for the character of `text` at `at` — the whole character, a surrogate pair kept together. */
export function badChar(text: string, at: number, reason: FailureReason = "char"): { ok: false; failure: Failure } {
    const code = text.codePointAt(at) ?? 0;
    return fail(reason, { at, char: String.fromCodePoint(code) });
}

/** `failure`, of a part of the input that starts at `offset`, placed in the whole input. */
export function moved(failure: Failure, offset: number): { ok: false; failure: Failure } {
    return { ok: false, failure: failure.at === undefined ? failure : { ...failure, at: failure.at + offset } };
}
