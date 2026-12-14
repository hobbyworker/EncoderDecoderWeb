<!--
    One result: the encoding's name and standard, what came out — a text, or bytes as a text, an image or their first
    bytes in hexadecimal — and the buttons to copy it, save it, take it on as the input of a next step and set the
    encoding's options, which open under it.
-->
<script lang="ts">
    import { textDirection, type CoderModel, type Direction, type EncodingId, type RowView } from "$presentation";
    import { reasonText } from "./describe";
    import { fileSize, isolated, listOf } from "./format";
    import { ENCODING_NAME, ENCODING_NOTE, optionName, valueName } from "./labels";
    import type { WordKey, Words } from "./words.svelte";

    let {
        model,
        words,
        row,
        direction,
        charsetLabel,
        optionsOpen,
        toggleOptions,
        explain = null,
        step = false,
    }: {
        model: CoderModel<File>;
        words: Words;
        row: RowView;
        direction: Direction;
        /** The charset chosen, by its name. */
        charsetLabel: string;
        optionsOpen: boolean;
        toggleOptions: () => void;
        /** Opens the encoding's explanation, from its name; none for what the last step gave. */
        explain?: ((id: EncodingId) => void) | null;
        /** It is what the last step gave, not one of the results after it. */
        step?: boolean;
    } = $props();

    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const nameOf = (id: EncodingId) => t(ENCODING_NAME[id]);
    const name = $derived(nameOf(row.id));
    const note = $derived(ENCODING_NOTE[row.id]);
    const output = $derived(row.output);
    const shownText = $derived(output === null ? null : output.text);
</script>

<li class="row" class:stale={row.state === "stale"} class:likely={row.likely} class:failed={row.state === "failed"}>
    <div class="head">
        {#if step}
            <span class="name">{t("stepResult", { name })}</span>
        {:else}
            {#if explain}
                <button
                    type="button"
                    class="name link"
                    data-hint={t("explainName", { name })}
                    onclick={() => explain(row.id)}
                >
                    {name}
                </button>
            {:else}
                <span class="name">{name}</span>
            {/if}
            {#if note}<span class="note" dir="ltr">{note}</span>{/if}
        {/if}
        {#if row.likely}<span class="badge ok">{t("likely")}</span>{/if}
        {#if row.alike.length > 0}
            <span class="alike">
                {t("sameAs", {
                    names: isolated(listOf(row.alike.map(nameOf), words.locale, "and"), words.rightToLeft),
                })}
            </span>
        {/if}
        <span class="actions">
            {#if row.options.length > 0}
                <button
                    type="button"
                    class="icon-button"
                    class:on={optionsOpen || row.optionsChanged}
                    aria-expanded={optionsOpen}
                    aria-label={t("optionsName", { name })}
                    data-hint={t("optionsName", { name })}
                    onclick={toggleOptions}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M4 7h10M18 7h2M4 17h4M12 17h8"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                        />
                        <circle cx="16" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="1.8" />
                        <circle cx="10" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="1.8" />
                    </svg>
                </button>
            {/if}
            {#if row.showsActions}
                <button
                    type="button"
                    class="icon-button"
                    class:copied={row.copied}
                    aria-label={row.copied ? t("copied") : t("copyName", { name })}
                    data-hint={row.copied ? t("copied") : t("copyName", { name })}
                    disabled={!row.canCopy}
                    onclick={() => (step ? model.copyStep() : model.copy(row.id))}
                >
                    {#if row.copied}
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M5 12.5l4.5 4.5L19 7.5"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    {:else}
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect
                                x="9"
                                y="9"
                                width="11"
                                height="11"
                                rx="2"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                            />
                            <path d="M5 15V6a2 2 0 0 1 2-2h8" fill="none" stroke="currentColor" stroke-width="1.8" />
                        </svg>
                    {/if}
                </button>
                <button
                    type="button"
                    class="icon-button"
                    aria-label={t("saveName", { name })}
                    data-hint={t("saveName", { name })}
                    disabled={!row.canSave}
                    onclick={() => (step ? model.saveStep() : model.save(row.id))}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 4v11M7 10l5 5 5-5M5 20h14"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </button>
                {#if !step}
                    <button
                        type="button"
                        class="icon-button"
                        aria-label={direction === "encode" ? t("continueEncode") : t("continueDecode")}
                        data-hint={direction === "encode" ? t("continueEncode") : t("continueDecode")}
                        disabled={!row.canContinue}
                        onclick={() => model.continueWith(row.id)}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M6 4v8a4 4 0 0 0 4 4h9M15 12l4 4-4 4"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </button>
                {/if}
            {/if}
        </span>
    </div>
    {#if row.state === "pending"}
        <p class="quiet">{t("converting")}</p>
    {:else if row.state === "failed" && row.failure}
        <p class="problem">
            {direction === "encode"
                ? t("cannot", { reason: reasonText(t, row.failure, charsetLabel) })
                : reasonText(t, row.failure, charsetLabel)}
        </p>
    {:else if output}
        {#if output.kind === "bytes"}
            <p class="facts">
                {#if output.text !== null}
                    {t("textIn", { charset: output.charset ?? charsetLabel })}
                {:else if output.fileKind !== null}
                    {t("fileOf", { kind: output.fileKind.toUpperCase() })}
                {:else}
                    {t("binary")}
                {/if}
                · {fileSize(output.size, words.locale)}
                {#if output.hrp !== null}· {t("hrp", { hrp: output.hrp })}{/if}
                {#if output.witness !== null}· {t("witness", { version: output.witness })}{/if}
            </p>
            {#if output.image !== null}
                <img class="image" src={output.image} alt={t("image")} />
            {/if}
        {/if}
        {#if shownText !== null}
            <pre class="value" dir={direction === "encode" ? "ltr" : textDirection(shownText)}>{shownText}</pre>
            {#if output.truncated}
                <p class="quiet">{t("truncated", { count: shownText.length })}</p>
            {/if}
        {:else if output.kind === "bytes"}
            <pre class="value hex" dir="ltr" aria-label={t("hexStart")}>{output.hex}{output.hexTruncated
                    ? "\n…"
                    : ""}</pre>
        {/if}
    {/if}
    {#if optionsOpen && row.options.length > 0}
        <div class="options">
            {#each row.options as option (option.spec.key)}
                {@const label = t(optionName(row.id, option.spec.key))}
                {#if option.spec.kind === "flag"}
                    <label class="check">
                        <input
                            type="checkbox"
                            checked={option.value === true}
                            onchange={(event) => model.setOption(row.id, option.spec.key, event.currentTarget.checked)}
                        />
                        {label}
                    </label>
                {:else if option.spec.kind === "choice"}
                    <label class="field">
                        <span>{label}</span>
                        <select
                            value={option.value}
                            onchange={(event) => model.setOption(row.id, option.spec.key, event.currentTarget.value)}
                        >
                            {#each option.spec.choices as choice (choice)}
                                {@const named = valueName(row.id, choice)}
                                <option value={choice}>{named ? t(named) : choice}</option>
                            {/each}
                        </select>
                    </label>
                {:else}
                    <label class="field">
                        <span>{label}</span>
                        <input
                            type="text"
                            value={option.value}
                            maxlength={option.spec.max}
                            spellcheck="false"
                            autocomplete="off"
                            dir="ltr"
                            oninput={(event) => model.setOption(row.id, option.spec.key, event.currentTarget.value)}
                        />
                    </label>
                {/if}
            {/each}
            {#if row.optionsChanged}
                <button type="button" class="link" onclick={() => model.resetOptions(row.id)}>
                    {t("resetOptions")}
                </button>
            {/if}
        </div>
    {/if}
</li>

<style>
    .row {
        display: grid;
        gap: 6px;
        min-width: 0;
        padding: 10px 12px;
    }
    .row.likely {
        background: var(--ed-ok-tint);
    }
    .head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px 8px;
        min-width: 0;
    }
    .name {
        font-weight: 600;
    }
    .name.link {
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        font-weight: 600;
        text-align: start;
        text-decoration: underline dotted color-mix(in srgb, currentColor 45%, transparent);
        text-underline-offset: 3px;
        cursor: pointer;
    }
    .name.link:hover {
        color: var(--ed-accent);
        text-decoration-color: currentColor;
    }
    .note {
        color: var(--ed-dim);
        font-size: 0.85em;
    }
    .alike {
        color: var(--ed-dim);
        font-size: 0.85em;
    }
    .actions {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-inline-start: auto;
    }
    .icon-button {
        width: 32px;
        height: 32px;
        padding: 0;
        border-radius: 50%;
    }
    .icon-button.on {
        border-color: var(--ed-accent);
        color: var(--ed-accent);
    }
    .icon-button.copied {
        border-color: var(--ed-ok);
        color: var(--ed-ok);
    }
    .badge {
        padding: 0 6px;
        border-radius: 6px;
        font-size: 0.78em;
        line-height: 1.6;
    }
    .badge.ok {
        background: var(--ed-ok);
        color: #fff;
    }
    p {
        margin: 0;
    }
    .facts,
    .quiet {
        color: var(--ed-dim);
        font-size: 0.88em;
    }
    .problem {
        color: var(--ed-problem);
        font-size: 0.92em;
    }
    .value {
        box-sizing: border-box;
        max-height: 16em;
        margin: 0;
        padding: 8px 10px;
        overflow: auto;
        border: 1px solid var(--ed-line);
        border-radius: 8px;
        background: var(--ed-field);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        font-size: 0.9em;
        line-height: 1.5;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        text-align: start;
    }
    .value.hex {
        color: var(--ed-dim);
    }
    .row.stale .value {
        opacity: 0.55;
    }
    .image {
        display: block;
        max-width: 100%;
        max-height: 240px;
        border: 1px solid var(--ed-line);
        border-radius: 8px;
        background: repeating-conic-gradient(var(--ed-tint) 0 25%, var(--ed-field) 0 50%) 0 0 / 16px 16px;
    }
    .options {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 16px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--ed-tint);
    }
    .check,
    .field {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.92em;
    }
    .check input {
        margin: 0;
        accent-color: var(--ed-accent);
    }
    .field input {
        width: 12em;
    }
    .link {
        padding: 0;
        border: 0;
        background: none;
        color: var(--ed-accent);
        font-size: 0.92em;
    }
</style>
