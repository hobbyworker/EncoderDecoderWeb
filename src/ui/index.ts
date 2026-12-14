// The interface: Svelte components that draw the presentation's state, and the words they draw it in.

export { fileSize, fill, isolated, leftToRightRuns, listOf, runsIsolatedIn, withoutIsolates } from "./format";
export { reasonText, shownChar } from "./describe";
export { ENCODING_NAME, ENCODING_NOTE, GROUP_TITLE, optionName, REASON, valueName } from "./labels";
export type { AppButtonRowItem, AppFooter, PartProps } from "./props";
export { showApp, type AppParts, type LanguageSource } from "./show";
export { Words, type WordKey } from "./words.svelte";
