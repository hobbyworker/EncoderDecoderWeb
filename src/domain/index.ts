// The domain: what an encoder and decoder is — the encodings and how each writes and reads, the charsets a text becomes
// bytes in, finding which encoding a pasted value is in — with the ports it needs from outside.

export { hexOf, sameBytes, utf8 } from "./bytes";
export {
    charset,
    CHARSETS,
    Charsets,
    DEFAULT_CHARSET,
    isCharsetId,
    withLineEnding,
    type Charset,
    type CharsetId,
    type LegacyCharsetId,
    type LegacyCharsets,
    type LineEnding,
    type TextSettings,
} from "./charsets";
export type { CompressionFormat, OptionValues } from "./codec";
export {
    convert,
    FOLLOW_LIMIT,
    FOLLOW_SCORE,
    HINT_SCORE,
    inputOf,
    readings,
    type Compressor,
    type Conversion,
    type ConversionPorts,
    type ConversionRequest,
    type Direction,
    type Input,
    type Output,
    type Reading,
    type Readings,
    type Row,
    type Step,
} from "./convert";
export { Converting, type ConversionJob, type ConversionOutcome, type Converter, type Progress } from "./converting";
export {
    DEFAULT_ENCODINGS,
    encoding,
    ENCODINGS,
    GROUPS,
    inOrder,
    isEncodingId,
    readOptions,
    type Encoding,
    type EncodingId,
    type EncodingKind,
    type GroupId,
    type OptionSpec,
} from "./encodings";
export { DEFAULT_PREFERENCES, Keeping, settled, type Preferences, type PreferencesStore } from "./preferences";
export { fail, ok, type Failure, type FailureReason, type Result } from "./result";
export { isZlib, sniff, type FileKind } from "./sniff";
export { savedFile, type SavedFile } from "./saving";
