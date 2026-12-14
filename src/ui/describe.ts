// A failure as a sentence: the reason's words, with the character, the place and the charset it names. Pure, so the
// tests read it.

import type { Failure } from "$presentation";
import { REASON } from "./labels";
import type { WordKey } from "./words.svelte";

type Translate = (key: WordKey, values?: Readonly<Record<string, string | number>>) => string;

/** A character as shown in a sentence: itself in quotes, or its code point when it cannot be seen. */
export function shownChar(char: string): string {
    const code = char.codePointAt(0) ?? 0;
    const invisible = char.length <= 2 && /^[\p{C}\p{Z}]$/u.test(char);
    return invisible ? `U+${code.toString(16).toUpperCase().padStart(4, "0")}` : `“${char}”`;
}

/** `failure` in words. `charsetLabel` names the charset chosen, for a failure that does not name its own. */
export function reasonText(t: Translate, failure: Failure, charsetLabel: string): string {
    const values = {
        char: failure.char === undefined ? "" : shownChar(failure.char),
        at: failure.at === undefined ? "" : failure.at + 1,
        size: failure.size ?? "",
        charset: failure.charset ?? charsetLabel,
    };
    if (failure.reason === "char" && (failure.at === undefined || failure.char === undefined))
        return failure.char === undefined ? t("reasonFormat") : t("reasonCharAnywhere", values);
    if (failure.reason === "percent" && failure.at === undefined) return t("reasonFormat");
    if ((failure.reason === "escape" || failure.reason === "entity") && failure.char === undefined)
        return t("reasonFormat");
    return t(REASON[failure.reason], values);
}
