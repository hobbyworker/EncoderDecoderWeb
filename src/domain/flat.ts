// A text made by adding small pieces one after another is kept by the browsers' engines as a chain of those pieces until
// something reads it whole — some 20 bytes a character, where the text itself takes one or two. A conversion keeps its
// results and the worker sends them to the page, so each long one is copied once into a single string: for a 10 MB
// file with every encoding on, the chains came to some 4.5 GB, more than a worker may have.

/** How long a text is copied in pieces of — and the shortest that is copied at all. */
const PIECE = 1 << 16;

/** `text` itself, as one string rather than a chain of the pieces it was made of. */
export function flat(text: string): string {
    if (text.length <= PIECE) return text;
    // Cutting it makes the engine put the chain into one string; joining the cuts gives a new string of its own.
    const pieces: string[] = [];
    for (let at = 0; at < text.length; at += PIECE) pieces.push(text.slice(at, at + PIECE));
    return pieces.join("");
}
