// The compressions, by the browser's CompressionStream and DecompressionStream. Which formats a browser has differs
// (brotli is in few), so each is tried before it is offered. Damaged, cut or trailing data makes the stream fail; that
// is a failure value here, never a rejection.

import { fail, ok, type CompressionFormat as Format, type Compressor, type Direction, type Result } from "$domain";

/** The browser's streams, as far as this uses them. */
export interface CompressionStreams {
    readonly compress: (format: string) => ReadableWritablePair<Uint8Array, BufferSource>;
    readonly decompress: (format: string) => ReadableWritablePair<Uint8Array, BufferSource>;
}

export const browserStreams = (): CompressionStreams | null =>
    typeof CompressionStream === "function" && typeof DecompressionStream === "function"
        ? {
              // A format the browser's types do not list yet (brotli) is still asked for: the browser says.
              compress: (format) => new CompressionStream(format as CompressionFormat),
              decompress: (format) => new DecompressionStream(format as CompressionFormat),
          }
        : null;

export class BrowserCompressor implements Compressor {
    readonly #streams: CompressionStreams | null;

    constructor(streams: CompressionStreams | null) {
        this.#streams = streams;
    }

    supports(format: Format, direction: Direction): boolean {
        return this.#stream(format, direction) !== null;
    }

    compress(bytes: Uint8Array, format: Format): Promise<Result<Uint8Array>> {
        return this.#run(bytes, format, "encode");
    }

    decompress(bytes: Uint8Array, format: Format): Promise<Result<Uint8Array>> {
        return this.#run(bytes, format, "decode");
    }

    async #run(bytes: Uint8Array, format: Format, direction: Direction): Promise<Result<Uint8Array>> {
        const stream = this.#stream(format, direction);
        if (!stream) return fail("unsupported");
        try {
            const output = new Blob([bytes as Uint8Array<ArrayBuffer>]).stream().pipeThrough(stream);
            return ok(new Uint8Array(await new Response(output).arrayBuffer()));
        } catch {
            return fail("corrupt");
        }
    }

    #stream(format: Format, direction: Direction): ReadableWritablePair<Uint8Array, BufferSource> | null {
        if (!this.#streams) return null;
        try {
            return direction === "encode" ? this.#streams.compress(format) : this.#streams.decompress(format);
        } catch {
            // A format this browser does not have (TypeError).
            return null;
        }
    }
}
