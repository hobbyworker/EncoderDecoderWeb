<!--
    The encodings explained: the list of the families in their groups — beside the page when there is room, a drop-down
    above it when not — and the page of the one chosen, or, with none, what an encoding is and which to choose. A
    family's page has its facts, a drawing made of the family's sample text (Diagram.svelte), how it works, its
    encodings side by side, and ends with each of its encodings: its standard, a line on it, what it makes of the sample
    (computed as the page opens) and the switch that shows it while encoding. What the page shows is the explanations
    model's; the words are the language's explanations, loaded with the tab.
-->
<script lang="ts">
    import {
        GROUPS,
        type CoderModel,
        type EncodingId,
        type ExplainModel,
        type FamilyEntry,
        type GroupId,
    } from "$presentation";
    import { reasonText } from "./describe";
    import Diagram from "./Diagram.svelte";
    import type { Explanation } from "./explain/table";
    import { fill } from "./format";
    import { ENCODING_NAME, ENCODING_NOTE, GROUP_TITLE } from "./labels";
    import type { WordKey, Words } from "./words.svelte";

    let {
        model,
        explain,
        words,
        explained,
    }: { model: CoderModel<File>; explain: ExplainModel; words: Words; explained: Explanation } = $props();

    const view = $derived($explain);
    const coderView = $derived($model);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const nameOf = (id: EncodingId) => t(ENCODING_NAME[id]);
    const labels = $derived(explained.labels);
    const current = $derived(view.list.find((each) => each.current) ?? null);

    const ofGroup = (group: GroupId): FamilyEntry[] => view.list.filter((each) => each.group === group);
    const choiceOf = (id: EncodingId) => coderView.choices.find((each) => each.id === id);

    function chosen(value: string): void {
        const entry = view.list.find((each) => each.id === value);
        if (entry) explain.explain(entry.first, "list");
        else explain.overview();
    }

    let page: HTMLElement | undefined = $state();

    // The encoding the page was opened at, when it is not the family's first, is brought into view.
    $effect(() => {
        const focus = view.focus;
        if (focus === null || !page) return;
        page.querySelector(`#ed-member-${focus}`)?.scrollIntoView({ block: "nearest" });
    });
</script>

<div class="explain">
    <nav class="list" aria-label={labels.list}>
        <button
            type="button"
            class="entry"
            aria-current={view.family === null ? "page" : undefined}
            onclick={() => explain.overview()}
        >
            {explained.overview.title}
        </button>
        {#each GROUPS as group (group)}
            {#if ofGroup(group).length > 0}
                <p class="group">{t(GROUP_TITLE[group])}</p>
                <ul>
                    {#each ofGroup(group) as entry (entry.id)}
                        <li>
                            <button
                                type="button"
                                class="entry"
                                aria-current={entry.current ? "page" : undefined}
                                onclick={() => explain.explain(entry.first, "list")}
                            >
                                {explained.families[entry.id].title}
                            </button>
                        </li>
                    {/each}
                </ul>
            {/if}
        {/each}
    </nav>

    <select
        class="narrow"
        aria-label={labels.list}
        value={current?.id ?? ""}
        onchange={(event) => chosen(event.currentTarget.value)}
    >
        <option value="">{explained.overview.title}</option>
        {#each GROUPS as group (group)}
            {#if ofGroup(group).length > 0}
                <optgroup label={t(GROUP_TITLE[group])}>
                    {#each ofGroup(group) as entry (entry.id)}
                        <option value={entry.id}>{explained.families[entry.id].title}</option>
                    {/each}
                </optgroup>
            {/if}
        {/each}
    </select>

    <article class="page" bind:this={page}>
        {#if view.family !== null}
            {@const family = explained.families[view.family]}
            {@const text = family.text}
            <h2>{family.title}</h2>
            {#each text.summary as paragraph, index (index)}
                <p>{paragraph}</p>
            {/each}
            <dl class="facts" aria-label={labels.facts}>
                {#each text.facts as fact, index (index)}
                    <div>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                    </div>
                {/each}
            </dl>
            {#if view.diagram !== null}
                <h3>{labels.diagram}</h3>
                <figure class="figure">
                    <p class="sample">
                        <span class="dim">{labels.drawing.sample}</span>
                        <code dir="auto">{view.sample}</code>
                    </p>
                    {#if view.diagram === "pending"}
                        <p class="dim" aria-hidden="true">…</p>
                    {:else}
                        <Diagram diagram={view.diagram} labels={labels.drawing} {nameOf} />
                    {/if}
                    <figcaption>{text.diagram}</figcaption>
                </figure>
            {/if}
            <h3>{labels.how}</h3>
            <ol class="steps">
                {#each text.how as step, index (index)}
                    <li><strong>{step.title}</strong> — {step.text}</li>
                {/each}
            </ol>
            {#if text.compare}
                {@const compare = text.compare}
                <h3>{labels.compare}</h3>
                <div class="scroll">
                    <table class="compare">
                        <thead>
                            <tr>
                                <th scope="col">{labels.encoding}</th>
                                {#each compare.columns as column, index (index)}
                                    <th scope="col">{column}</th>
                                {/each}
                            </tr>
                        </thead>
                        <tbody>
                            {#each view.members as member (member.id)}
                                {@const cells = compare.rows[member.id]}
                                {#if cells}
                                    <tr>
                                        <th scope="row">{nameOf(member.id)}</th>
                                        {#each cells as cell, index (index)}
                                            <td>{cell}</td>
                                        {/each}
                                    </tr>
                                {/if}
                            {/each}
                        </tbody>
                    </table>
                </div>
            {/if}
            <h3>{labels.uses}</h3>
            <p>{text.uses}</p>
            <h3>{labels.pitfalls}</h3>
            <ul class="pitfalls">
                {#each text.pitfalls as pitfall, index (index)}
                    <li>{pitfall}</li>
                {/each}
            </ul>
            <h3>{labels.members}</h3>
            <p class="dim">{labels.examples}</p>
            <ul class="members">
                {#each view.members as member (member.id)}
                    {@const choice = choiceOf(member.id)}
                    {@const memberNote = text.notes[member.id]}
                    <li class="member" id="ed-member-{member.id}" class:focus={view.focus === member.id}>
                        <div class="member-head">
                            <h4>{nameOf(member.id)}</h4>
                            {#if ENCODING_NOTE[member.id]}
                                <span class="spec" dir="ltr">{ENCODING_NOTE[member.id]}</span>
                            {/if}
                            <span class="badge">{labels.kinds[member.kind]}</span>
                        </div>
                        {#if memberNote}<p>{memberNote}</p>{/if}
                        {#if member.example.state === "text"}
                            <pre class="example" dir="ltr">{member.example.text}</pre>
                        {:else if member.example.state === "bytes"}
                            <p class="dim">{fill(labels.bytes, { size: member.example.size })}</p>
                            <pre class="example" dir="ltr">{member.example.hex}</pre>
                        {:else if member.example.state === "failed"}
                            <p class="dim">{reasonText(t, member.example.failure, member.example.charset)}</p>
                        {:else}
                            <pre class="example pending" aria-hidden="true">…</pre>
                        {/if}
                        {#if choice}
                            <label class="check">
                                <input
                                    type="checkbox"
                                    checked={choice.on}
                                    disabled={choice.last}
                                    onchange={(event) => model.toggle(member.id, event.currentTarget.checked)}
                                />
                                {labels.useIt}
                            </label>
                        {/if}
                    </li>
                {/each}
            </ul>
        {:else}
            {@const overview = explained.overview}
            <h2>{overview.title}</h2>
            {#each overview.intro as paragraph, index (index)}
                <p>{paragraph}</p>
            {/each}
            <h3>{overview.kindsTitle}</h3>
            <dl class="kinds">
                <div>
                    <dt>{labels.kinds.bytes}</dt>
                    <dd>{overview.kinds.bytes}</dd>
                </div>
                <div>
                    <dt>{labels.kinds.text}</dt>
                    <dd>{overview.kinds.text}</dd>
                </div>
                <div>
                    <dt>{labels.kinds.compression}</dt>
                    <dd>{overview.kinds.compression}</dd>
                </div>
            </dl>
            <h3>{overview.adviceTitle}</h3>
            <ul class="advice">
                {#each view.advice as advice (advice.id)}
                    <li>
                        <strong>{overview.advice[advice.id].title}</strong>
                        <span>{overview.advice[advice.id].text}</span>
                        <span class="chips">
                            {#each advice.encodings as id (id)}
                                <button type="button" class="chip" onclick={() => explain.explain(id, "list")}>
                                    {nameOf(id)}
                                </button>
                            {/each}
                        </span>
                    </li>
                {/each}
            </ul>
            <h3>{overview.notTitle}</h3>
            <ul class="pitfalls">
                {#each overview.not as each, index (index)}
                    <li>{each}</li>
                {/each}
            </ul>
        {/if}
    </article>
</div>

<style>
    .explain {
        display: grid;
        grid-template-columns: minmax(10em, 13em) minmax(0, 1fr);
        align-items: start;
        gap: 20px;
    }

    .list {
        display: grid;
        gap: 2px;
    }

    .list ul {
        display: grid;
        gap: 1px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .group {
        margin: 10px 0 2px;
        padding-inline: 8px;
        color: var(--ed-dim);
        font-size: 0.82em;
        font-weight: 600;
    }

    /* Each rule on a button or the drop-down starts at .explain, to be stronger than the encoder and decoder's own
       rule for every button and field. */
    .explain .entry {
        box-sizing: border-box;
        width: 100%;
        padding: 3px 8px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        text-align: start;
        font-size: 0.94em;
        cursor: pointer;
    }

    .explain .entry:hover {
        background: var(--ed-tint);
    }

    .explain .entry[aria-current="page"] {
        background: color-mix(in srgb, var(--ed-accent) 14%, transparent);
        color: var(--ed-accent);
        font-weight: 600;
    }

    .explain .narrow {
        display: none;
        box-sizing: border-box;
        width: 100%;
        padding: 7px 10px;
        border: 1px solid var(--ed-line);
        border-radius: 8px;
        background: var(--ed-field);
        color: inherit;
        font: inherit;
    }

    /* A word with no place to break — an alphabet, an encoded word — breaks anywhere rather than widening the page;
       the comparison table scrolls instead. */
    .page {
        display: grid;
        gap: 10px;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .page p {
        margin: 0;
    }

    h2,
    h3,
    h4 {
        margin: 0;
        line-height: 1.3;
    }

    h2 {
        font-size: 1.35em;
    }

    h3 {
        margin-block-start: 8px;
        font-size: 1.05em;
    }

    h4 {
        font-size: 1em;
    }

    .dim {
        color: var(--ed-dim);
        font-size: 0.92em;
    }

    .facts {
        display: grid;
        margin: 0;
        padding: 4px 12px;
        border-radius: 10px;
        background: var(--ed-tint);
    }

    .facts > div {
        display: grid;
        grid-template-columns: minmax(6em, 10em) minmax(0, 1fr);
        gap: 12px;
        padding: 4px 0;
    }

    .facts > div + div {
        border-block-start: 1px solid var(--ed-line);
    }

    .facts dt {
        color: var(--ed-dim);
        font-weight: 600;
    }

    .figure {
        display: grid;
        gap: 10px;
        min-width: 0;
        margin: 0;
        padding: 12px;
        border: 1px solid var(--ed-line);
        border-radius: 10px;
    }

    .sample {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 10px;
    }

    .sample code {
        padding: 1px 8px;
        border-radius: 5px;
        background: var(--ed-tint);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        white-space: pre-wrap;
    }

    figcaption {
        color: var(--ed-dim);
        font-size: 0.92em;
    }

    .scroll {
        min-width: 0;
        overflow-x: auto;
    }

    .compare {
        border-collapse: collapse;
        font-size: 0.92em;
        overflow-wrap: normal;
    }

    .compare th,
    .compare td {
        padding: 5px 10px;
        border-block-end: 1px solid var(--ed-line);
        text-align: start;
        vertical-align: top;
    }

    .compare thead th {
        color: var(--ed-dim);
        font-size: 0.92em;
        white-space: nowrap;
    }

    .compare tbody th {
        white-space: nowrap;
    }

    .steps,
    .pitfalls,
    .advice {
        display: grid;
        gap: 6px;
        margin: 0;
        padding-inline-start: 1.5em;
    }

    .advice {
        gap: 10px;
        padding-inline-start: 1.2em;
    }

    .advice li > strong {
        display: block;
    }

    .kinds {
        display: grid;
        margin: 0;
        border: 1px solid var(--ed-line);
        border-radius: 10px;
        overflow: hidden;
    }

    .kinds > div {
        display: grid;
        grid-template-columns: minmax(7em, 11em) minmax(0, 1fr);
        gap: 12px;
        padding: 6px 12px;
    }

    .kinds > div + div {
        border-block-start: 1px solid var(--ed-line);
    }

    dt {
        font-weight: 600;
    }

    dd {
        margin: 0;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .members {
        display: grid;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .member {
        display: grid;
        gap: 6px;
        min-width: 0;
        padding: 10px 12px;
        border: 1px solid var(--ed-line);
        border-radius: 10px;
        scroll-margin: 12px;
    }

    .member.focus {
        border-color: var(--ed-accent);
        box-shadow: 0 0 0 1px var(--ed-accent);
    }

    .member-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 2px 8px;
    }

    .spec {
        color: var(--ed-dim);
        font-size: 0.85em;
    }

    .badge {
        padding: 0 6px;
        border: 1px solid var(--ed-line);
        border-radius: 6px;
        color: var(--ed-dim);
        font-size: 0.8em;
    }

    .example {
        margin: 0;
        padding: 6px 10px;
        border-radius: 6px;
        background: var(--ed-tint);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        font-size: 0.9em;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        text-align: start;
    }

    .example.pending {
        color: var(--ed-dim);
    }

    .check {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        justify-self: start;
        color: var(--ed-dim);
        font-size: 0.92em;
    }

    .chips {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-inline-start: 4px;
        vertical-align: middle;
    }

    .explain .chip {
        padding: 1px 10px;
        border: 1px solid var(--ed-accent);
        border-radius: 999px;
        background: transparent;
        color: var(--ed-accent);
        font-size: 0.92em;
    }

    .explain .chip:hover {
        background: color-mix(in srgb, var(--ed-accent) 10%, transparent);
    }

    /* Narrow: the drop-down above the page in place of the list beside it, and each kind's name above its text. */
    @container (width < 600px) {
        .explain {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
        }

        .list {
            display: none;
        }

        .explain .narrow {
            display: block;
        }
    }

    @container (width < 400px) {
        .kinds > div,
        .facts > div {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
        }
    }
</style>
