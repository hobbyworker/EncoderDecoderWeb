// The text each family's examples and drawing are made of, the same in every language: the explanations write out
// facts these samples give (sizes, results), so a language that changed one would have to compute its text again. Short:
// a drawing shows up to 32 bytes, 24 characters. In the module, not in a language's chunk — a chunk imports nothing.

import type { FamilyId } from "$presentation";

export const SAMPLES: Readonly<Record<FamilyId, string>> = {
    base64: "안녕, Hello!",
    base32: "안녕, Hello!",
    radix: "안녕, Hello!",
    base85: "안녕, Hello!",
    bech32: "안녕, Hello!",
    uu: "안녕, Hello!",
    numbers: "안녕, Hello!",
    codepoints: "안녕, Hi! 😀",
    url: "a=1&b=안녕 Hi/?",
    markup: '<b title="안녕">A & B\'s ©</b>',
    punycode: "hello한국어",
    escapes: '"안녕"\tC:\\temp\n끝',
    mail: "Café=안녕",
    compression: "안녕, Hello!",
};
