// What kind of file decoded bytes are, from their first bytes — the signatures of WHATWG's MIME Sniffing standard (§6)
// and of the formats' own specifications (gzip RFC 1952, zlib RFC 1950). Only a name for showing and saving them: the
// bytes are never run or opened as what they claim.

export interface FileKind {
    readonly mime: string;
    /** The extension a file of it is saved with, without the dot. */
    readonly extension: string;
    /** A browser can show it as a picture. */
    readonly image: boolean;
}

interface Signature extends FileKind {
    /** The bytes it starts with; null for any byte at that place. */
    readonly bytes: readonly (number | null)[];
}

const ascii = (text: string) => Array.from(text, (char) => char.charCodeAt(0));
const any = (count: number) => Array.from({ length: count }, () => null);

const SIGNATURES: readonly Signature[] = [
    { bytes: [0x89, ...ascii("PNG"), 0x0d, 0x0a, 0x1a, 0x0a], mime: "image/png", extension: "png", image: true },
    { bytes: [0xff, 0xd8, 0xff], mime: "image/jpeg", extension: "jpg", image: true },
    { bytes: ascii("GIF87a"), mime: "image/gif", extension: "gif", image: true },
    { bytes: ascii("GIF89a"), mime: "image/gif", extension: "gif", image: true },
    { bytes: [...ascii("RIFF"), ...any(4), ...ascii("WEBPVP")], mime: "image/webp", extension: "webp", image: true },
    { bytes: [0x00, 0x00, 0x01, 0x00], mime: "image/x-icon", extension: "ico", image: true },
    { bytes: ascii("BM"), mime: "image/bmp", extension: "bmp", image: true },
    { bytes: ascii("%PDF-"), mime: "application/pdf", extension: "pdf", image: false },
    { bytes: [0x50, 0x4b, 0x03, 0x04], mime: "application/zip", extension: "zip", image: false },
    { bytes: [0x1f, 0x8b, 0x08], mime: "application/gzip", extension: "gz", image: false },
    { bytes: [0x28, 0xb5, 0x2f, 0xfd], mime: "application/zstd", extension: "zst", image: false },
    { bytes: [0x00, ...ascii("asm")], mime: "application/wasm", extension: "wasm", image: false },
    { bytes: ascii("ID3"), mime: "audio/mpeg", extension: "mp3", image: false },
    { bytes: [...ascii("OggS"), 0x00], mime: "application/ogg", extension: "ogg", image: false },
    { bytes: [...ascii("RIFF"), ...any(4), ...ascii("WAVE")], mime: "audio/wave", extension: "wav", image: false },
    { bytes: [...any(4), ...ascii("ftyp")], mime: "video/mp4", extension: "mp4", image: false },
    { bytes: [0x1a, 0x45, 0xdf, 0xa3], mime: "video/webm", extension: "webm", image: false },
    { bytes: ascii("wOFF"), mime: "font/woff", extension: "woff", image: false },
    { bytes: ascii("wOF2"), mime: "font/woff2", extension: "woff2", image: false },
    { bytes: [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c], mime: "application/x-7z-compressed", extension: "7z", image: false },
    { bytes: ascii("Rar!"), mime: "application/vnd.rar", extension: "rar", image: false },
];

/** The kind of file `bytes` start like, or null. */
export function sniff(bytes: Uint8Array): FileKind | null {
    const found = SIGNATURES.find(
        (each) =>
            bytes.length >= each.bytes.length &&
            each.bytes.every((byte, index) => byte === null || bytes[index] === byte),
    );
    if (found) return { mime: found.mime, extension: found.extension, image: found.image };
    if (isZlib(bytes)) return { mime: "application/zlib", extension: "zz", image: false };
    return null;
}

/** A zlib stream's header (RFC 1950): deflate (8), a window of at most 32K, no preset dictionary, and the check. */
export function isZlib(bytes: Uint8Array): boolean {
    const cmf = bytes[0];
    const flg = bytes[1];
    if (cmf === undefined || flg === undefined) return false;
    return (cmf & 0x0f) === 8 && cmf >> 4 <= 7 && ((cmf << 8) | flg) % 31 === 0 && (flg & 0x20) === 0;
}
