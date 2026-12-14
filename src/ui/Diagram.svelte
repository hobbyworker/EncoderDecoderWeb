<!--
    A family's drawing, as the explanations model made it of the tool's own results: bytes cut into groups of bits
    with the letter each group became, bytes read as one number and its digits, a table of characters and what each
    encoding writes for them, a domain name's label in its pieces, or the sizes compression gives as bars. It draws
    what it is given and decides nothing. It is laid out in the direction of the page's language — its names on the
    side a line starts on — but bytes, bits, digits and code keep their order left to right, as they are written in
    every language.
-->
<script lang="ts">
    import type { BitBlock, DiagramView, EncodingId, Part } from "$presentation";
    import type { DiagramLabels } from "./explain/table";
    import { fill } from "./format";

    let {
        diagram,
        labels,
        nameOf,
    }: { diagram: DiagramView; labels: DiagramLabels; nameOf: (id: EncodingId) => string } = $props();

    /** The columns of a block: one for each bit of a full block. */
    const columnsOf = (blockBytes: number) => blockBytes * 8;

    /** A part's text, without the line break that ends it — each part is drawn in a box of its own. */
    const shownPart = (part: Part) => part.text.replace(/\n$/, "");

    /** Where a padding letter goes among a row's bits: after the block's groups, `width` columns each. */
    const paddingStart = (block: BitBlock, width: number, at: number) => 1 + (block.groups.length + at) * width;

    const largest = (values: readonly (number | null)[]) => Math.max(1, ...values.map((value) => value ?? 0));
</script>

<div class="diagram">
    {#if diagram.kind === "bits"}
        {@const width = diagram.width}
        {@const columns = columnsOf(diagram.blockBytes)}
        {#if diagram.parts}
            {@render parts(diagram.parts)}
        {/if}
        {#each diagram.blocks as block, at (block.index)}
            {#if at === 1 && block.index > 1}
                <p class="skipped">{fill(labels.skipped, { count: block.index - 1 })}</p>
            {/if}
            <div class="scroll">
                <div class="bits" style:grid-template-columns="auto repeat({columns}, minmax(0.75em, 1.25em))">
                    <span class="caption">{fill(labels.block, { index: block.index + 1, total: diagram.total })}</span>

                    <span class="head">{labels.bytes}</span>
                    <div class="cells" dir="ltr">
                        {#each block.bytes as byte, index (index)}
                            <span
                                class="byte"
                                class:odd={index % 2 === 1}
                                class:filled={byte.filled}
                                style:grid-column="{1 + index * 8} / span 8"
                            >
                                {byte.hex}
                            </span>
                        {/each}
                    </div>

                    <span class="head">{labels.bits}</span>
                    <div class="cells" dir="ltr">
                        {#each block.bytes as byte, index (index)}
                            {#each byte.bits.split("") as bit, place (place)}
                                <span
                                    class="bit"
                                    class:odd={index % 2 === 1}
                                    class:filled={byte.filled}
                                    style:grid-column={1 + index * 8 + place}
                                >
                                    {bit}
                                </span>
                            {/each}
                        {/each}
                    </div>

                    <span class="head">{fill(labels.groups, { width })}</span>
                    <div class="cells" dir="ltr">
                        {#each block.groups as group, index (index)}
                            {#each group.bits.split("") as bit, place (place)}
                                <span
                                    class="bit group"
                                    class:odd={index % 2 === 1}
                                    class:filled={place >= width - group.filled}
                                    style:grid-column={1 + index * width + place}
                                >
                                    {bit}
                                </span>
                            {/each}
                        {/each}
                    </div>

                    <span class="head">{labels.value}</span>
                    <div class="cells" dir="ltr">
                        {#each block.groups as group, index (index)}
                            <span class="value" style:grid-column="{1 + index * width} / span {width}">
                                {group.value}
                            </span>
                        {/each}
                    </div>

                    <span class="head">{labels.letter}</span>
                    <div class="cells" dir="ltr">
                        {#each block.groups as group, index (index)}
                            <span class="letter" style:grid-column="{1 + index * width} / span {width}">
                                {group.letter}
                            </span>
                        {/each}
                        {#each block.padding as letter, index (index)}
                            <span
                                class="letter pad"
                                title={labels.padding}
                                style:grid-column="{paddingStart(block, width, index)} / span {width}"
                            >
                                {letter}
                            </span>
                        {/each}
                    </div>
                </div>
            </div>
        {/each}
        <p class="legend">
            <span class="swatch filled"></span>{labels.filled}
            {#if diagram.blocks.some((block) => block.padding.length > 0)}
                <span class="swatch pad"></span>{labels.padding}
            {/if}
        </p>
    {:else if diagram.kind === "number"}
        <dl class="number">
            <div>
                <dt>
                    {diagram.whole ? fill(labels.whole, { count: diagram.bytes.length }) : labels.first}
                </dt>
                <dd class="mono"><span dir="ltr">{diagram.bytes.join(" ")}</span></dd>
            </div>
            <div>
                <dt>{labels.number}</dt>
                <dd class="mono"><span dir="ltr">{diagram.number}</span></dd>
            </div>
            <div>
                <dt>{fill(labels.digits, { base: diagram.base })}</dt>
                <dd>
                    <ol class="digits" dir="ltr">
                        {#each diagram.digits as digit, index (index)}
                            <li>
                                <span class="value">{digit.value}</span>
                                <span class="letter">{digit.letter}</span>
                            </li>
                        {/each}
                    </ol>
                </dd>
            </div>
        </dl>
    {:else if diagram.kind === "chars"}
        <div class="scroll">
            <table class="chars">
                <thead>
                    <tr>
                        <th scope="col">{labels.char}</th>
                        {#if diagram.codepoint}<th scope="col">{labels.codepoint}</th>{/if}
                        {#if diagram.utf8}<th scope="col">{labels.utf8}</th>{/if}
                        {#each diagram.columns as column (column)}
                            <th scope="col">{nameOf(column)}</th>
                        {/each}
                    </tr>
                </thead>
                <tbody>
                    {#each diagram.rows as row (row.char)}
                        <tr>
                            <th scope="row" class="char">{row.shown}</th>
                            {#if diagram.codepoint}<td class="dim"><span dir="ltr">{row.codepoint}</span></td>{/if}
                            {#if diagram.utf8}<td class="dim"><span dir="ltr">{row.utf8}</span></td>{/if}
                            {#each row.results as result, index (index)}
                                <td class:same={result === row.char}>
                                    {#if result === null}{labels.failed}{:else}<span dir="ltr">{result}</span>{/if}
                                </td>
                            {/each}
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
        {#if diagram.unchanged.length > 0}
            <p class="unchanged">
                <span class="dim">{labels.unchanged}</span>
                <span class="mono" dir="ltr">{diagram.unchanged.join(" ")}</span>
            </p>
        {/if}
    {:else if diagram.kind === "punycode"}
        <div class="pieces" dir="ltr">
            {#if diagram.basic !== ""}
                <span class="piece basic"><code>{diagram.basic}</code><small dir="auto">{labels.basic}</small></span>
            {/if}
            <span class="piece others">
                <code>{diagram.others.join("")}</code><small dir="auto">{labels.others}</small>
            </span>
        </div>
        <p class="arrow" aria-hidden="true">↓</p>
        <div class="pieces" dir="ltr">
            {#if diagram.basic !== ""}
                <span class="piece basic"><code>{diagram.basic}</code><small dir="auto">{labels.basic}</small></span>
                <span class="piece"><code>-</code><small dir="auto">{labels.delimiter}</small></span>
            {/if}
            <span class="piece others"><code>{diagram.tail}</code><small dir="auto">{labels.tail}</small></span>
        </div>
        <p class="arrow" aria-hidden="true">↓</p>
        <div class="pieces" dir="ltr">
            <span class="piece prefix">
                <code>{diagram.idna.slice(0, 4)}</code><small dir="auto">{labels.prefix}</small>
            </span>
            <span class="piece">
                <code>{diagram.idna.slice(4)}</code><small dir="auto">{nameOf("punycode")}</small>
            </span>
        </div>
    {:else}
        {#each diagram.rows as row (row.repeat)}
            {@const most = largest([row.input, ...row.outputs])}
            <div class="sizes">
                <p class="caption">
                    {row.repeat === 1
                        ? fill(labels.once, { size: row.input })
                        : fill(labels.repeated, { count: row.repeat, size: row.input })}
                </p>
                <span class="name">{labels.input}</span>
                <span class="bar input" style:width="{(row.input / most) * 100}%"></span>
                <span class="size">{fill(labels.size, { size: row.input })}</span>
                {#each diagram.encodings as id, index (id)}
                    {@const output = row.outputs[index] ?? null}
                    <span class="name">{nameOf(id)}</span>
                    {#if output === null}
                        <span class="bar none"></span>
                        <span class="size dim">{labels.unsupported}</span>
                    {:else}
                        <span class="bar" style:width="{(output / most) * 100}%"></span>
                        <span class="size">{fill(labels.size, { size: output })}</span>
                    {/if}
                {/each}
            </div>
        {/each}
    {/if}
</div>

{#snippet parts(list: readonly Part[])}
    <div class="pieces" dir="ltr">
        {#each list as part, index (index)}
            <span class="piece {part.role}">
                <code>{shownPart(part)}</code><small dir="auto">{labels.parts[part.role]}</small>
            </span>
        {/each}
    </div>
{/snippet}

<style>
    .diagram {
        display: grid;
        gap: 10px;
        min-width: 0;
        text-align: start;
    }

    .diagram p {
        margin: 0;
    }

    .mono,
    code,
    .byte,
    .bit,
    .value,
    .letter,
    .chars td,
    .chars .char {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
    }

    .dim {
        color: var(--ed-dim);
    }

    .scroll {
        min-width: 0;
        overflow-x: auto;
    }

    /* Bits: one column for each bit, narrowed to fit the room down to a bit's width; a byte spans eight, a group its
       width. A row is its name and its cells, the cells on the bits' columns left to right — the name on the side the
       page's lines start on. */
    .bits {
        display: grid;
        gap: 2px 0;
        font-size: 0.86em;
    }

    .cells {
        display: grid;
        grid-column: 2 / -1;
        grid-template-columns: subgrid;
    }

    .bits .caption {
        grid-column: 1 / -1;
        margin-block-end: 2px;
        color: var(--ed-dim);
        font-size: 0.95em;
    }

    .head {
        grid-column: 1;
        padding-inline-end: 10px;
        color: var(--ed-dim);
        font-size: 0.9em;
        white-space: nowrap;
    }

    .byte,
    .bit,
    .value,
    .letter {
        text-align: center;
    }

    .byte,
    .bit {
        background: color-mix(in srgb, var(--ed-accent) 12%, transparent);
    }

    .byte.odd,
    .bit.odd {
        background: color-mix(in srgb, var(--ed-accent) 24%, transparent);
    }

    .byte {
        border-radius: 4px 4px 0 0;
        font-weight: 600;
    }

    .bit.group {
        background: color-mix(in srgb, var(--ed-ok) 12%, transparent);
    }

    .bit.group.odd {
        background: color-mix(in srgb, var(--ed-ok) 26%, transparent);
    }

    .byte.filled,
    .bit.filled,
    .bit.group.filled,
    .swatch.filled {
        background: repeating-linear-gradient(
            -45deg,
            transparent 0 3px,
            color-mix(in srgb, var(--ed-dim) 30%, transparent) 3px 5px
        );
        color: var(--ed-dim);
    }

    .value {
        color: var(--ed-dim);
        font-size: 0.9em;
    }

    .letter {
        font-size: 1.15em;
        font-weight: 700;
    }

    .letter.pad,
    .swatch.pad {
        color: var(--ed-caution);
    }

    .swatch.pad {
        background: color-mix(in srgb, var(--ed-caution) 30%, transparent);
    }

    .skipped,
    .legend {
        color: var(--ed-dim);
        font-size: 0.88em;
    }

    .legend {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 6px;
    }

    .swatch {
        display: inline-block;
        width: 1.1em;
        height: 1.1em;
        border: 1px solid var(--ed-line);
        border-radius: 3px;
    }

    .legend .swatch:not(:first-child) {
        margin-inline-start: 8px;
    }

    /* Pieces of an encoded text, each in a box with what it is under it. */
    .pieces {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
    }

    /* Written left to right, set on the side a right-to-left line starts on. */
    .diagram:dir(rtl) .pieces,
    .diagram:dir(rtl) .digits {
        justify-content: flex-end;
    }

    .piece {
        display: inline-grid;
        gap: 2px;
        justify-items: start;
        padding: 4px 8px;
        border-radius: 6px;
        background: var(--ed-tint);
    }

    .piece code {
        font-size: 0.95em;
        white-space: pre;
    }

    .piece small {
        color: var(--ed-dim);
        font-size: 0.78em;
    }

    .piece.data,
    .piece.basic {
        background: color-mix(in srgb, var(--ed-accent) 16%, transparent);
    }

    .piece.checksum,
    .piece.others {
        background: color-mix(in srgb, var(--ed-ok) 18%, transparent);
    }

    .piece.hrp,
    .piece.header,
    .piece.prefix {
        background: color-mix(in srgb, var(--ed-caution) 16%, transparent);
    }

    .arrow {
        color: var(--ed-dim);
        line-height: 1;
    }

    /* A number and its digits. */
    .number {
        display: grid;
        gap: 6px;
        margin: 0;
    }

    .number > div {
        display: grid;
        grid-template-columns: minmax(7em, 12em) minmax(0, 1fr);
        gap: 10px;
    }

    .number dt {
        color: var(--ed-dim);
        font-size: 0.92em;
    }

    .number dd {
        margin: 0;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .digits {
        display: flex;
        flex-wrap: wrap;
        gap: 3px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .digits li {
        display: grid;
        min-width: 1.9em;
        border-radius: 5px;
        background: color-mix(in srgb, var(--ed-accent) 12%, transparent);
        text-align: center;
    }

    .digits li:nth-child(even) {
        background: color-mix(in srgb, var(--ed-accent) 24%, transparent);
    }

    .digits .value {
        font-size: 0.8em;
    }

    /* Characters. */
    .chars {
        border-collapse: collapse;
        font-size: 0.92em;
    }

    .chars th,
    .chars td {
        padding: 3px 10px;
        border-block-end: 1px solid var(--ed-line);
        text-align: start;
        white-space: pre;
    }

    .chars thead th {
        color: var(--ed-dim);
        font-size: 0.9em;
        font-weight: 600;
        white-space: nowrap;
    }

    .chars .char {
        font-size: 1.1em;
    }

    .chars td.same {
        color: var(--ed-dim);
    }

    .unchanged {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 10px;
        font-size: 0.92em;
    }

    /* Sizes as bars, the longest of a row as wide as the room; a size too long for a narrow room wraps. */
    .sizes {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr) auto;
        align-items: center;
        gap: 4px 10px;
    }

    .sizes .caption {
        grid-column: 1 / -1;
        color: var(--ed-dim);
        font-size: 0.92em;
    }

    .sizes .name {
        font-size: 0.92em;
    }

    .bar {
        justify-self: start;
        min-width: 2px;
        height: 0.9em;
        border-radius: 3px;
        background: var(--ed-accent);
    }

    .bar.input {
        background: var(--ed-dim);
    }

    .bar.none {
        width: 0;
    }

    .size {
        font-size: 0.88em;
        font-variant-numeric: tabular-nums;
    }

    @container (width < 400px) {
        .number > div {
            grid-template-columns: minmax(0, 1fr);
            gap: 2px;
        }
    }
</style>
