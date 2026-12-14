// The data layer: the domain's ports in the browser — the conversion in a worker (the browser's older charsets and its
// compression inside it), files, storage, the clipboard, the address.

export { BrowserCharsets, browserDecoder, type DecoderFactory } from "./legacy-charsets";
export { BrowserCompressor, browserStreams, type CompressionStreams } from "./compressor";
export {
    serveConverting,
    serveInWorker,
    type FromWorker,
    type JobResult,
    type ToWorker,
    type WorkerScope,
} from "./converting-protocol";
export { spawnConvertWorker, WorkerConverter, type ConvertWorker } from "./worker-converter";
export { BrowserFiles, FILE_LIMIT, type DownloadPage, type ReadFile } from "./files";
export { BUILD_VERSION } from "./build";
export {
    LocalPreferences,
    PREFERENCES_KEY,
    readPreferences,
    writePreferences,
    type KeyValues,
    type StorageEvents,
} from "./preferences-store";
export { BrowserClipboard, type TextClipboard } from "./clipboard";
export { observeLanguage, PageLanguage, type LanguagePage, type LanguageReading } from "./page-language";
export { BrowserTimers } from "./timers";
export { BrowserAddress, type PageHistory, type PageLocation } from "./address";
