// How a result is saved as a file: what goes in it, its extension and its type. A text is saved as UTF-8 text; bytes as
// the kind of file they start like (or the type the encoded text named), else as text when they are one, else as
// bytes nobody named.

import type { Output } from "./convert";
import { sniff } from "./sniff";

export interface SavedFile {
    readonly content: Uint8Array | string;
    /** Without the dot. */
    readonly extension: string;
    /** The file's MIME type. */
    readonly type: string;
}

export function savedFile(output: Output): SavedFile {
    if (output.kind === "text") return { content: output.text, extension: "txt", type: "text/plain;charset=utf-8" };
    const kind = sniff(output.bytes);
    return {
        content: output.bytes,
        extension: kind?.extension ?? (output.text !== null ? "txt" : "bin"),
        type: output.mime ?? kind?.mime ?? "application/octet-stream",
    };
}
