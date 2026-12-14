// What one language's explanations hold — every language's table has this shape. The facts in them (sizes, alphabets,
// standards, the examples written out) are checked against the standards and the tool's own results: an example the
// page computes is computed, not written here.

import type { AdviceId, EncodingId, EncodingKind, FamilyId, PartRole } from "$presentation";

/** A heading and what is under it. */
export interface Step {
    readonly title: string;
    readonly text: string;
}

/** A fact and its name, in the short table at the top of a family's page. */
export interface Fact {
    readonly label: string;
    readonly value: string;
}

/** The family's encodings set side by side: a cell for each column, in its order, under the encoding's name. */
export interface Compare {
    readonly columns: readonly string[];
    readonly rows: Readonly<Partial<Record<EncodingId, readonly string[]>>>;
}

/** A family explained. */
export interface FamilyText {
    /** What the family is — a paragraph each. */
    readonly summary: readonly string[];
    readonly facts: readonly Fact[];
    /** Under the drawing: what it shows. */
    readonly diagram: string;
    /** How it turns bytes or characters into its text, step by step. */
    readonly how: readonly Step[];
    readonly compare: Compare | null;
    /** Where it is used. */
    readonly uses: string;
    /** What is often mistaken about it. */
    readonly pitfalls: readonly string[];
    /** A line for each of its encodings, under its name. */
    readonly notes: Readonly<Partial<Record<EncodingId, string>>>;
}

export interface Family {
    /** Its name in the list and over its page. */
    readonly title: string;
    readonly text: FamilyText;
}

/** The words of the drawings. A `{…}` is filled in. */
export interface DiagramLabels {
    /** Over the sample the family's drawing and examples are made of. */
    readonly sample: string;
    readonly bytes: string;
    readonly bits: string;
    /** The bits regrouped: `{width}`. */
    readonly groups: string;
    readonly value: string;
    readonly letter: string;
    /** Over a block: `{index}` of `{total}`. */
    readonly block: string;
    /** Between the first block and the last: `{count}` blocks left out. */
    readonly skipped: string;
    readonly filled: string;
    readonly padding: string;
    readonly parts: Readonly<Record<PartRole, string>>;
    /** The input read as a number: `{count}` bytes. */
    readonly whole: string;
    /** Its first block read as a number. */
    readonly first: string;
    readonly number: string;
    /** The number's digits: `{base}`. */
    readonly digits: string;
    readonly char: string;
    readonly codepoint: string;
    readonly utf8: string;
    readonly unchanged: string;
    /** Where an encoding could not write the character. */
    readonly failed: string;
    readonly basic: string;
    readonly others: string;
    readonly delimiter: string;
    readonly tail: string;
    readonly prefix: string;
    /** Before compressing, beside the sizes. */
    readonly input: string;
    /** The sample once, and repeated: `{count}` times, `{size}` bytes. */
    readonly once: string;
    readonly repeated: string;
    /** A size: `{size}` bytes. */
    readonly size: string;
    /** A compression the browser does not have. */
    readonly unsupported: string;
}

export interface Explanation {
    readonly labels: {
        /** The list of the pages, as it is named to screen readers. */
        readonly list: string;
        readonly how: string;
        readonly uses: string;
        readonly pitfalls: string;
        /** The short table of facts, as it is named to screen readers. */
        readonly facts: string;
        readonly diagram: string;
        readonly compare: string;
        /** Over the encodings' names in the table that sets them side by side. */
        readonly encoding: string;
        readonly members: string;
        /** Under the members' heading: what the examples are. */
        readonly examples: string;
        /** Bytes that are no text, by their size: `{size}`. */
        readonly bytes: string;
        /** The switch that shows the encoding while encoding. */
        readonly useIt: string;
        readonly kinds: Readonly<Record<EncodingKind, string>>;
        readonly drawing: DiagramLabels;
    };
    readonly overview: {
        readonly title: string;
        readonly intro: readonly string[];
        readonly kindsTitle: string;
        readonly kinds: Readonly<Record<EncodingKind, string>>;
        readonly adviceTitle: string;
        readonly advice: Readonly<Record<AdviceId, Step>>;
        readonly notTitle: string;
        readonly not: readonly string[];
    };
    readonly families: Readonly<Record<FamilyId, Family>>;
}
