// The page's state and the values the interface draws — no words, no DOM. The interface imports this alone, so the
// domain's values and types it needs are passed on from here.

export {
    CoderModel,
    hexLines,
    SHOWN_BYTES,
    SHOWN_CHARACTERS,
    WEAK_SCORE,
    type Choice,
    type CoderView,
    type OptionView,
    type OutputView,
    type Phase,
    type RowState,
    type RowView,
    type SettingsView,
    type StepView,
} from "./coder-model";
export type { CoderEvent, ExplainPlacement, Flag, SettingName } from "./events";
export {
    ExplainModel,
    type Advice,
    type AdviceId,
    type ExplainView,
    type FamilyEntry,
    type MemberView,
} from "./explain-model";
export {
    SHOWN_CHARS,
    type BitBlock,
    type BitByte,
    type BitGroup,
    type CharRow,
    type DiagramView,
    type Digit,
    type ExampleView,
    type Part,
    type PartRole,
    type SizeRow,
} from "./explain-diagrams";
export { FAMILIES, type FamilyId } from "./families";
export { TabsModel, type TabsView } from "./tabs-model";
export {
    intlLocale,
    isRightToLeft,
    languageOf,
    LANGUAGES,
    pickLanguage,
    type Language,
    type PageReading,
} from "./language";
export { textDirection, type TextDirection } from "./direction";
export { BOX_HOLDS_UP_TO, fitsTheBox } from "./text-box";
export type { Address, AddressPlace, Clipboard, FileFacts, FileFailure, Files, Tab, Timers } from "./ports";
export { CHARSETS, charset, ENCODINGS, encoding, GROUPS } from "$domain";
export type {
    CharsetId,
    Direction,
    EncodingId,
    EncodingKind,
    Failure,
    FailureReason,
    GroupId,
    LineEnding,
    OptionSpec,
} from "$domain";
