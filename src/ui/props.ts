// What the encoder and decoder element gives the interface besides the model and the words: the parts a build of its
// own adds.

import type { Component } from "svelte";
import type { Language } from "$presentation";

/** What a build's part is given: the language the encoder and decoder is showing. */
export interface PartProps {
    language: Language;
}

/**
 * A component drawn at the end of the input's row of buttons — after Choose a file and the options of how a text
 * becomes bytes: a round button, say (the `icon-button` class), and what it opens.
 */
export type AppButtonRowItem = Component<PartProps>;

/** A component drawn at the bottom of the encoder and decoder, in its colours (the `--ed-*` properties). */
export type AppFooter = Component<PartProps>;
