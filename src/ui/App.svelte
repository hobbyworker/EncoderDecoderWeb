<!--
    The encoder and decoder: three tabs — encode, decode and the encodings explained (Explain.svelte). The first two
    are over one input (a text, or a file dropped or chosen in its
    place) with how a text becomes bytes, the steps taken on it, and the results. Encoding shows a row for each encoding
    turned on; decoding tries every encoding and shows the readings found, likeliest first, with those that changed
    nothing and those that failed folded below. It draws what the model holds and tells the model what the user did;
    its words are the language's (words.svelte.ts).
    A build of its own adds a part at the end of the input's row of buttons (`buttonRowItem`) and at the bottom
    (`footer`), drawn in the same colours.
-->
<script lang="ts">
    import {
        charset,
        fitsTheBox,
        textDirection,
        type CoderModel,
        type EncodingId,
        type ExplainModel,
        type Tab,
        type TabsModel,
    } from "$presentation";
    import { reasonText } from "./describe";
    import Explain from "./Explain.svelte";
    import { SAMPLES } from "./explain/samples";
    import { Explanations } from "./explanations.svelte";
    import { hints } from "./hints";
    import { fileSize, withoutIsolates } from "./format";
    import { ENCODING_NAME } from "./labels";
    import Picker from "./Picker.svelte";
    import type { AppButtonRowItem, AppFooter } from "./props";
    import Row from "./Row.svelte";
    import type { WordKey, Words } from "./words.svelte";

    let {
        model,
        explain,
        tabs,
        words,
        buttonRowItem: ButtonRowItem = null,
        footer: Footer = null,
    }: {
        model: CoderModel<File>;
        explain: ExplainModel;
        tabs: TabsModel<File>;
        words: Words;
        buttonRowItem?: AppButtonRowItem | null;
        footer?: AppFooter | null;
    } = $props();

    // The model is a store: $model is what it holds now.
    const view = $derived($model);
    const tabsView = $derived($tabs);
    const tab: Tab = $derived(tabsView.tab);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const nameOf = (id: EncodingId) => t(ENCODING_NAME[id]);
    const charsetLabel = $derived(charset(view.settings.charset).label);

    // What is typed is kept here as it is typed; the model — new with the element, so empty — hears each change.
    let text = $state("");
    // Told to the text box, so that a long text pasted into it does not wait for the browser to find its direction.
    const inputDirection = $derived(textDirection(text));
    let dragging = $state(false);
    let fileInput: HTMLInputElement | undefined = $state();
    let picker: Picker | undefined = $state();
    let tabList: HTMLElement | undefined = $state();
    /** The rows whose options are open. */
    let optionsOpen: EncodingId[] = $state([]);
    /** The explanation of decoding every layer, opened by its button — a pointer over the button shows it as well. */
    let aboutOpen = $state(false);
    let about: HTMLElement | undefined = $state();

    const TABS: readonly { tab: Tab; label: WordKey }[] = [
        { tab: "encode", label: "tabEncode" },
        { tab: "decode", label: "tabDecode" },
        { tab: "encodings", label: "tabExplain" },
    ];

    // The explanations are loaded the first time they are shown, in the language shown — then the samples are converted.
    const explanations = new Explanations();
    $effect(() => {
        if (tab === "encodings") void explanations.show(words.language);
    });
    $effect(() => {
        if (explanations.table) explain.setSamples(SAMPLES);
    });

    /** Arrow keys (the other way round right to left), Home and End move between the tabs — the WAI-ARIA tabs. */
    function tabKey(event: KeyboardEvent, index: number): void {
        const last = TABS.length - 1;
        const forward = words.rightToLeft ? "ArrowLeft" : "ArrowRight";
        const back = words.rightToLeft ? "ArrowRight" : "ArrowLeft";
        const to =
            event.key === forward
                ? (index + 1) % TABS.length
                : event.key === back
                  ? (index + last) % TABS.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : -1;
        if (to < 0) return;
        event.preventDefault();
        const chosen = TABS[to]!.tab;
        tabs.choose(chosen);
        tabList?.querySelector<HTMLButtonElement>(`#ed-tab-${chosen}`)?.focus();
    }

    function toggleOptions(id: EncodingId): void {
        optionsOpen = optionsOpen.includes(id) ? optionsOpen.filter((each) => each !== id) : [...optionsOpen, id];
    }

    function chosen(event: Event & { currentTarget: HTMLInputElement }): void {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = "";
        if (file) model.chooseFile(file);
    }

    /** A file dropped anywhere on the encoder and decoder is converted when the tab takes files — a shortcut for the mouse; the keyboard has Choose a file. */
    function dropTarget(target: HTMLElement): () => void {
        const over = (event: DragEvent) => {
            if (!tabsView.takesFiles || !event.dataTransfer?.types.includes("Files")) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
            dragging = true;
        };
        const out = (event: DragEvent) => {
            const into = event.relatedTarget;
            if (!(into instanceof Node) || !target.contains(into)) dragging = false;
        };
        const drop = (event: DragEvent) => {
            const file = event.dataTransfer?.files[0];
            dragging = false;
            if (!file || !tabsView.takesFiles) return;
            event.preventDefault();
            tabs.drop(file);
        };
        target.addEventListener("dragover", over);
        target.addEventListener("dragleave", out);
        target.addEventListener("drop", drop);
        return () => {
            target.removeEventListener("dragover", over);
            target.removeEventListener("dragleave", out);
            target.removeEventListener("drop", drop);
        };
    }

    /**
     * A file pasted into the text field is converted. A text that would make the field's text too long to lay out goes
     * to the model before the browser lays it out: the field gives way to it.
     */
    function pasted(event: ClipboardEvent): void {
        const file = event.clipboardData?.files[0];
        if (file) {
            event.preventDefault();
            model.chooseFile(file);
            return;
        }
        const field = event.currentTarget as HTMLTextAreaElement;
        const pastedText = event.clipboardData?.getData("text/plain") ?? "";
        const next = field.value.slice(0, field.selectionStart) + pastedText + field.value.slice(field.selectionEnd);
        if (fitsTheBox(next)) return;
        event.preventDefault();
        text = next;
        model.setText(next);
    }

    /** Back to an empty text field. */
    function clearText(): void {
        text = "";
        model.setText("");
    }

    /** The step the results are shown after — none for the input itself. */
    const lastStep = $derived(view.at > 0 ? view.steps[view.at - 1] : undefined);
    const encodingsLabel = $derived(
        view.rows.length === 1 ? t("encodingsOne") : t("encodingsOther", { count: view.rows.length }),
    );
</script>

<svelte:window
    onpointerdown={(event) => {
        if (aboutOpen && about && !event.composedPath().includes(about)) aboutOpen = false;
    }}
/>

<!-- A step of the way, or the input (0): pressed, the results are shown after it; the one shown is marked. -->
{#snippet stepChip(count: number, name: string, failed: boolean)}
    {#if count === view.at}
        <span class="step current" class:problem={failed} aria-current="step">{name}</span>
    {:else}
        <button type="button" class="step" data-hint={t("stepShow")} onclick={() => model.goTo(count)}>
            {name}<span class="hidden">{t("stepShow")}</span>
        </button>
    {/if}
{/snippet}

{#if words.ready}
    <section
        class="ed"
        lang={words.language}
        dir={words.rightToLeft ? "rtl" : "ltr"}
        aria-busy={view.phase === "converting" || view.phase === "reading"}
        {@attach dropTarget}
        {@attach hints}
    >
        <div class="tabs" role="tablist" aria-label={t("tabsLabel")} bind:this={tabList}>
            {#each TABS as each, index (each.tab)}
                <button
                    type="button"
                    role="tab"
                    id="ed-tab-{each.tab}"
                    aria-selected={tab === each.tab}
                    aria-controls="ed-panel"
                    tabindex={tab === each.tab ? 0 : -1}
                    data-label={t(each.label)}
                    onclick={() => tabs.choose(each.tab)}
                    onkeydown={(event) => tabKey(event, index)}
                >
                    <span>{t(each.label)}</span>
                </button>
            {/each}
        </div>

        {#if tab === "encodings"}
            <div class="panel" id="ed-panel" role="tabpanel" aria-labelledby="ed-tab-encodings">
                {#if explanations.table}
                    <Explain {model} {explain} {words} explained={explanations.table} />
                {/if}
            </div>
        {:else}
            <div class="panel" id="ed-panel" role="tabpanel" aria-labelledby="ed-tab-{view.direction}">
                <div class="input" class:dragging>
                    {#if view.file}
                        <div class="file">
                            <svg class="file-icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 2h8l6 6v14H6z" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <path d="M14 2v6h6" fill="none" stroke="currentColor" stroke-width="1.6" />
                            </svg>
                            <span class="file-name" dir="auto">{view.file.name}</span>
                            <span class="file-size">{fileSize(view.file.size, words.locale)}</span>
                            <button
                                type="button"
                                class="icon-button remove"
                                aria-label={t("removeFile")}
                                data-hint={t("removeFile")}
                                onclick={() => model.clearFile()}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
                                </svg>
                            </button>
                        </div>
                    {:else if view.longText}
                        <div class="file long-text">
                            <svg class="file-icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 2h8l6 6v14H6z" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <path
                                    d="M14 2v6h6M9 12h8M9 15h8M9 18h5"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.6"
                                />
                            </svg>
                            <span class="long-text-facts">
                                <span class="file-name">{t("longText")}</span>
                            </span>
                            <button
                                type="button"
                                class="icon-button remove"
                                aria-label={t("clearText")}
                                data-hint={t("clearText")}
                                onclick={clearText}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
                                </svg>
                            </button>
                        </div>
                    {:else}
                        <textarea
                            bind:value={text}
                            oninput={() => model.setText(text)}
                            onpaste={pasted}
                            placeholder={view.direction === "encode" ? t("inputEncode") : t("inputDecode")}
                            aria-label={view.direction === "encode" ? t("inputEncode") : t("inputDecode")}
                            rows="5"
                            spellcheck="false"
                            autocomplete="off"
                            dir={inputDirection}></textarea>
                    {/if}
                    {#if dragging}
                        <div class="drop-hint" aria-hidden="true">{t("dropHint")}</div>
                    {/if}
                    <div class="buttons">
                        <button type="button" onclick={() => fileInput?.click()}>{t("chooseFile")}</button>
                        <label class="field" data-hint={t("charsetHint")}>
                            <span>{t("charset")}</span>
                            <select
                                value={view.settings.charset}
                                onchange={(event) =>
                                    model.setCharset(event.currentTarget.value as typeof view.settings.charset)}
                            >
                                {#each view.settings.charsets as id (id)}
                                    <option value={id}>{charset(id).label}</option>
                                {/each}
                            </select>
                        </label>
                        {#if view.settings.bomApplies}
                            <label class="check" data-hint={t("bomHint")}>
                                <input
                                    type="checkbox"
                                    checked={view.settings.bom}
                                    onchange={(event) => model.setBom(event.currentTarget.checked)}
                                />
                                {t("bom")}
                            </label>
                        {/if}
                        {#if view.settings.lineEndingApplies}
                            <label class="check" data-hint={t("crlfHint")}>
                                <input
                                    type="checkbox"
                                    checked={view.settings.lineEnding === "crlf"}
                                    onchange={(event) =>
                                        model.setLineEnding(event.currentTarget.checked ? "crlf" : "lf")}
                                />
                                {t("crlf")}
                            </label>
                        {/if}
                        {#if ButtonRowItem}<ButtonRowItem language={words.language} />{/if}
                    </div>
                    <input bind:this={fileInput} type="file" hidden onchange={chosen} />
                </div>
                <p class="privacy">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect
                            x="5"
                            y="11"
                            width="14"
                            height="10"
                            rx="2"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.6"
                        />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.6" />
                    </svg>
                    {t("privacy")}
                </p>

                <div class="status" aria-live="polite">
                    {#if view.fileFailure === "too-large"}
                        <p class="notice problem">
                            {t("fileTooLarge", { limit: fileSize(view.fileLimit, words.locale) })}
                        </p>
                    {:else if view.fileFailure === "unreadable"}
                        <p class="notice problem">{t("fileUnreadable")}</p>
                    {/if}
                    {#if view.hint}
                        <p class="notice hint">
                            <span>{t("hint", { name: nameOf(view.hint) })}</span>
                            <button type="button" onclick={() => model.useHint()}>{t("hintAction")}</button>
                        </p>
                    {/if}
                    {#if view.progress !== null}
                        <div class="progress">
                            <progress value={view.progress} max="100"></progress>
                            <span>{t("progress", { percent: view.progress })}</span>
                            {#if view.canCancel}
                                <button type="button" onclick={() => model.cancel()}>{t("cancel")}</button>
                            {/if}
                        </div>
                    {:else if view.phase === "failed"}
                        <p class="notice problem">
                            {t("engine")}
                            <button type="button" onclick={() => model.retry()}>{t("retry")}</button>
                        </p>
                    {:else if view.phase === "cancelled"}
                        <p class="notice">
                            {t("cancelled")}
                            <button type="button" onclick={() => model.retry()}>{t("retry")}</button>
                        </p>
                    {/if}
                    {#if view.copyFailed}
                        <p class="notice problem">{t("copyFailed")}</p>
                    {/if}
                </div>

                <div class="toolbar">
                    {#if view.direction === "encode"}
                        <button type="button" class="pick" aria-haspopup="dialog" onclick={() => picker?.open()}>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    d="M4 6h16M4 12h16M4 18h16"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                />
                            </svg>
                            <span>{t("pickerTitle")}</span>
                            <span class="count" dir="ltr" aria-hidden="true">
                                {view.choices.length - view.more}/{view.choices.length}
                            </span>
                            <span class="hidden">{encodingsLabel}</span>
                        </button>
                        <button
                            type="button"
                            class="end"
                            disabled={!view.canCopyAll}
                            onclick={() => model.copyAll((id) => withoutIsolates(nameOf(id)))}
                        >
                            {view.copiedAll ? t("copied") : t("copyAll")}
                        </button>
                    {:else}
                        <label class="switch">
                            <input
                                type="checkbox"
                                role="switch"
                                checked={view.settings.unwrap}
                                onchange={(event) => model.setUnwrap(event.currentTarget.checked)}
                            />
                            <span>{t("unwrap")}</span>
                        </label>
                        <span class="about" class:open={aboutOpen} bind:this={about}>
                            <button
                                type="button"
                                class="about-button"
                                aria-label={t("unwrapAbout")}
                                aria-expanded={aboutOpen}
                                aria-controls="ed-unwrap-about"
                                onclick={() => (aboutOpen = !aboutOpen)}
                                onkeydown={(event) => {
                                    if (event.key !== "Escape" || !aboutOpen) return;
                                    aboutOpen = false;
                                    event.stopPropagation();
                                }}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        d="M12 11v6M12 7.5v.01"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2.4"
                                        stroke-linecap="round"
                                    />
                                </svg>
                            </button>
                            <span class="bubble" id="ed-unwrap-about" role="note">{t("unwrapInfo")}</span>
                        </span>
                    {/if}
                </div>

                {#if view.steps.length > 0}
                    <nav class="steps" aria-label={t("steps")}>
                        <ol>
                            <li>
                                {@render stepChip(0, t("stepInput"), false)}
                            </li>
                            {#each view.steps as step, index (index)}
                                <li>
                                    <span class="arrow" aria-hidden="true">{words.rightToLeft ? "‹" : "›"}</span>
                                    {@render stepChip(index + 1, nameOf(step.id), step.failure !== null)}
                                </li>
                            {/each}
                        </ol>
                    </nav>
                    {#if lastStep?.failure}
                        <p class="notice problem">
                            {t("stepFailed", {
                                name: nameOf(lastStep.id),
                                reason: reasonText(t, lastStep.failure, charsetLabel),
                            })}
                        </p>
                    {/if}
                    {#if view.current}
                        <ul class="rows current">
                            <Row
                                {model}
                                {words}
                                row={view.current}
                                direction={view.direction}
                                {charsetLabel}
                                optionsOpen={false}
                                toggleOptions={() => {}}
                                step
                            />
                        </ul>
                    {/if}
                {/if}

                {#if view.phase === "empty"}
                    <p class="empty">
                        {view.direction === "encode" ? t("resultsEmptyEncode") : t("resultsEmptyDecode")}
                    </p>
                {:else if view.phase === "reading"}
                    <p class="empty">{t("reading")}</p>
                {:else if view.direction === "decode" && view.rows.length === 0 && view.phase === "converting"}
                    <p class="empty">{t("converting")}</p>
                {:else}
                    {#if view.rows.length > 0 || view.direction === "encode"}
                        <ul class="rows">
                            {#each view.rows as row (row.id)}
                                <Row
                                    {model}
                                    {words}
                                    {row}
                                    direction={view.direction}
                                    {charsetLabel}
                                    optionsOpen={optionsOpen.includes(row.id)}
                                    toggleOptions={() => toggleOptions(row.id)}
                                    explain={(id) => explain.explain(id, "row")}
                                />
                            {/each}
                            {#if view.direction === "encode" && view.more > 0}
                                <li class="more">
                                    <button type="button" aria-haspopup="dialog" onclick={() => picker?.open()}>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="M12 5v14M5 12h14"
                                                stroke="currentColor"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                            />
                                        </svg>
                                        {t("moreEncodings", { count: view.more })}
                                    </button>
                                </li>
                            {/if}
                        </ul>
                    {:else if view.phase === "done" && !lastStep?.failure}
                        <p class="empty">{view.at > 0 ? t("noFurther") : t("noReading")}</p>
                    {/if}
                    {#if view.direction === "decode"}
                        {#if view.weak.length > 0}
                            <details class="fold">
                                <summary>{t("weak", { count: view.weak.length })}</summary>
                                <ul class="rows">
                                    {#each view.weak as row (row.id)}
                                        <Row
                                            {model}
                                            {words}
                                            {row}
                                            direction={view.direction}
                                            {charsetLabel}
                                            optionsOpen={optionsOpen.includes(row.id)}
                                            toggleOptions={() => toggleOptions(row.id)}
                                            explain={(id) => explain.explain(id, "row")}
                                        />
                                    {/each}
                                </ul>
                            </details>
                        {/if}
                        {#if view.unchanged.length > 0}
                            <details class="fold">
                                <summary>{t("unchanged", { count: view.unchanged.length })}</summary>
                                <p class="names">{view.unchanged.map(nameOf).join(" · ")}</p>
                            </details>
                        {/if}
                        {#if view.failed.length > 0}
                            <details class="fold">
                                <summary>{t("failedList", { count: view.failed.length })}</summary>
                                <ul class="failures">
                                    {#each view.failed as each (each.id)}
                                        <li>
                                            <span class="failure-name">{nameOf(each.id)}</span>
                                            <span class="failure-reason">
                                                {reasonText(t, each.failure, charsetLabel)}
                                            </span>
                                        </li>
                                    {/each}
                                </ul>
                            </details>
                        {/if}
                    {/if}
                {/if}
            </div>
        {/if}
        {#if Footer}<Footer language={words.language} />{/if}
        <Picker bind:this={picker} {model} {words} explain={(id) => explain.explain(id, "picker")} />
    </section>
{/if}

<style>
    /* Light or dark is the CSS colour scheme the page gives the element — `encoder-decoder { color-scheme: inherit; }`
       passes the page's on — and else the device's setting. */
    :global(:host) {
        display: block;
        color-scheme: light dark;
    }
    /* The colours, for the encoder and decoder and the parts a build adds (they read the same properties). */
    .ed {
        --ed-fg: light-dark(#1d1d1f, #f5f5f7);
        --ed-dim: light-dark(#6e6e73, #a1a1a6);
        --ed-line: light-dark(#d2d2d7, #424245);
        --ed-tint: light-dark(#f5f5f7, #1c1c1e);
        --ed-raised: light-dark(#ffffff, #2c2c2e);
        --ed-field: light-dark(#ffffff, #1c1c1e);
        --ed-accent: light-dark(#0071e3, #2997ff);
        --ed-ok: light-dark(#1a7f37, #3fb950);
        --ed-ok-tint: light-dark(#e6f4ea, rgb(63 185 80 / 0.14));
        --ed-problem: light-dark(#c42b1c, #ff6b5b);
        --ed-caution: light-dark(#b45309, #ffb340);
        --ed-caution-tint: light-dark(#fff4e0, rgb(255 159 10 / 0.14));
        --ed-shadow-raised: 0 8px 28px light-dark(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.5));
        container-type: inline-size;
        display: grid;
        gap: 12px;
        color: var(--ed-fg);
        font: inherit;
        line-height: 1.6;
        text-align: start;
    }
    /* A browser without light-dark(): the light colours. */
    @supports not (color: light-dark(#000, #fff)) {
        .ed {
            --ed-fg: #1d1d1f;
            --ed-dim: #6e6e73;
            --ed-line: #d2d2d7;
            --ed-tint: #f5f5f7;
            --ed-raised: #ffffff;
            --ed-field: #ffffff;
            --ed-accent: #0071e3;
            --ed-ok: #1a7f37;
            --ed-ok-tint: #e6f4ea;
            --ed-problem: #c42b1c;
            --ed-caution: #b45309;
            --ed-caution-tint: #fff4e0;
            --ed-shadow-raised: 0 8px 28px rgb(0 0 0 / 0.14);
        }
    }
    /* A control's hint (hints.ts): drawn by the script, so styled from here; a moment after the mouse rests, at once for
       the keyboard. */
    .ed {
        position: relative;
    }
    .ed :global(.ed-hint) {
        position: absolute;
        z-index: 10;
        box-sizing: border-box;
        width: max-content;
        max-width: min(18rem, 100%);
        padding: 5px 9px;
        border-radius: 7px;
        background: var(--ed-fg);
        color: var(--ed-field);
        font-size: 0.8em;
        font-weight: 400;
        line-height: 1.4;
        white-space: normal;
        overflow-wrap: anywhere;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.12s;
    }
    .ed :global(.ed-hint.shown) {
        opacity: 1;
        transition-delay: 0.35s;
    }
    .ed :global(.ed-hint.now.shown) {
        transition-delay: 0s;
    }
    .ed:lang(ko) {
        word-break: keep-all;
    }
    p {
        margin: 0;
    }
    .ed :global(button),
    .ed :global(input),
    .ed :global(select),
    .ed :global(textarea) {
        font: inherit;
        color: inherit;
    }
    .ed :global(button) {
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--ed-line);
        background: var(--ed-field);
        cursor: pointer;
        white-space: normal;
    }
    .ed :global(button:disabled) {
        opacity: 0.5;
        cursor: default;
    }
    .ed :global(select),
    .ed :global(input[type="text"]) {
        box-sizing: border-box;
        padding: 4px 8px;
        border: 1px solid var(--ed-line);
        border-radius: 8px;
        background: var(--ed-field);
    }
    .ed :global(:focus-visible) {
        outline: 2px solid var(--ed-accent);
        outline-offset: 2px;
    }
    /* A part's round button — the trigger a build's part draws with this class. */
    :global(.icon-button) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 1px solid var(--ed-line);
        border-radius: 50%;
        background: var(--ed-field);
        color: var(--ed-fg);
        cursor: pointer;
    }
    :global(.icon-button svg) {
        width: 16px;
        height: 16px;
    }
    .ed :global(.icon-button) {
        padding: 0;
        border-radius: 50%;
    }
    /* The two tabs, as the other tools of the blog draw them: each as wide as its name in bold, so choosing one does not
       move the other. */
    .tabs {
        display: flex;
        gap: 4px;
        border-block-end: 1px solid var(--ed-line);
    }
    [role="tab"] {
        display: inline-grid;
        justify-items: center;
        min-width: 0;
        overflow-wrap: anywhere;
        margin-block-end: -1px;
        padding: 8px 16px;
        border: 0;
        border-block-end: 2px solid transparent;
        border-radius: 0;
        background: none;
        color: var(--ed-dim);
    }
    .tabs [role="tab"] {
        border: 0;
        border-block-end: 2px solid transparent;
        border-radius: 0;
        background: none;
    }
    [role="tab"]::after {
        content: attr(data-label);
        height: 0;
        overflow: hidden;
        font-weight: 700;
        visibility: hidden;
    }
    [role="tab"]:hover {
        color: var(--ed-fg);
    }
    .tabs [role="tab"][aria-selected="true"] {
        border-block-end-color: var(--ed-accent);
        color: var(--ed-fg);
        font-weight: 700;
    }
    .panel {
        display: grid;
        gap: 12px;
        min-width: 0;
    }
    .input {
        position: relative;
        display: grid;
        gap: 10px;
        padding: 12px;
        border: 2px dashed var(--ed-line);
        border-radius: 14px;
        background: var(--ed-tint);
    }
    .input.dragging {
        border-color: var(--ed-accent);
    }
    textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 8.5em;
        padding: 10px 12px;
        border: 1px solid var(--ed-line);
        border-radius: 8px;
        background: var(--ed-field);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        font-size: 0.95em;
        resize: vertical;
    }
    .file {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 8.5em;
        padding: 10px 12px;
        border: 1px solid var(--ed-line);
        border-radius: 8px;
        background: var(--ed-field);
    }
    .file-icon {
        flex: none;
        width: 28px;
        height: 28px;
        color: var(--ed-dim);
    }
    .file-name {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
        font-weight: 600;
    }
    .file-size {
        flex: none;
        color: var(--ed-dim);
        font-size: 0.9em;
    }
    .long-text-facts {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
    }
    .drop-hint {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 16px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--ed-tint) 88%, transparent);
        color: var(--ed-accent);
        font-weight: 600;
        text-align: center;
        pointer-events: none;
    }
    .toolbar {
        position: relative;
    }
    .buttons,
    .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 14px;
    }
    .check,
    .field {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
    }
    /* A long charset name gives way before the page does: the menu narrows, and its name goes above it. */
    .field {
        flex-wrap: wrap;
        min-width: 0;
        max-width: 100%;
    }
    .field select {
        min-width: 0;
        max-width: 100%;
    }
    .check input {
        margin: 0;
        accent-color: var(--ed-accent);
    }
    .privacy {
        display: flex;
        align-items: center;
        gap: 6px;
        color: var(--ed-dim);
        font-size: 0.85em;
    }
    .privacy svg {
        flex: none;
        width: 14px;
        height: 14px;
    }
    /* The way to the other encodings, or to decode every layer: in the colour of what can be pressed. */
    .pick {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    .ed .pick {
        border-color: var(--ed-accent);
        color: var(--ed-accent);
        font-weight: 600;
    }
    .pick svg {
        flex: none;
        width: 16px;
        height: 16px;
    }
    /* What decoding every layer does: a round "i" beside it, and the words under the bar while it is open — or while
       a pointer is over it. As wide as the words, never wider than the bar. */
    .about {
        display: inline-flex;
    }
    .ed .about-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border-radius: 50%;
        color: var(--ed-dim);
    }
    .ed .about-button:hover,
    .about.open .about-button {
        border-color: var(--ed-accent);
        color: var(--ed-accent);
    }
    .about-button svg {
        width: 16px;
        height: 16px;
    }
    .bubble {
        position: absolute;
        inset-block-start: calc(100% + 6px);
        inset-inline-start: 0;
        z-index: 3;
        display: none;
        box-sizing: border-box;
        width: max-content;
        max-width: min(26rem, 100%);
        padding: 10px 12px;
        border: 1px solid var(--ed-line);
        border-radius: 10px;
        background: var(--ed-field);
        box-shadow: var(--ed-shadow-raised);
        color: var(--ed-fg);
        font-size: 0.9em;
        font-weight: 400;
        line-height: 1.5;
    }
    .about.open .bubble {
        display: block;
    }
    @media (hover: hover) {
        .about:hover .bubble {
            display: block;
        }
    }
    /* Decoding every layer: a switch, on or off, kept as a setting. */
    .switch {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
        cursor: pointer;
    }
    .switch input {
        position: relative;
        flex: none;
        width: 36px;
        height: 20px;
        margin: 0;
        border-radius: 999px;
        background: var(--ed-line);
        cursor: pointer;
        transition: background-color 0.15s;
        appearance: none;
    }
    .switch input::before {
        content: "";
        position: absolute;
        inset-block-start: 2px;
        inset-inline-start: 2px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 2px rgb(0 0 0 / 0.3);
        transition: inset-inline-start 0.15s;
    }
    .switch input:checked {
        background: var(--ed-accent);
    }
    .switch input:checked::before {
        inset-inline-start: 18px;
    }
    @media (forced-colors: active) {
        .switch input {
            border: 1px solid CanvasText;
        }
        .switch input::before {
            background: CanvasText;
        }
        .switch input:checked::before {
            background: Highlight;
        }
    }
    .count {
        padding: 0 7px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--ed-accent) 14%, transparent);
        font-size: 0.85em;
        font-variant-numeric: tabular-nums;
    }
    /* Read aloud, not shown. */
    .hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    .end {
        margin-inline-start: auto;
    }
    .empty {
        padding: 18px 4px;
        color: var(--ed-dim);
        font-size: 0.9em;
        text-align: center;
    }
    .status {
        display: grid;
        gap: 6px;
    }
    .status:empty {
        display: none;
    }
    .progress {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
    }
    progress {
        flex: 1 1 160px;
        accent-color: var(--ed-accent);
    }
    .notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 12px;
    }
    .notice.hint {
        padding: 8px 12px;
        border-radius: 10px;
        background: var(--ed-caution-tint);
        color: var(--ed-caution);
    }
    .problem {
        color: var(--ed-problem);
    }
    .steps {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 12px;
    }
    .steps ol {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .steps li {
        display: inline-flex;
        align-items: center;
        gap: 4px;
    }
    .arrow {
        color: var(--ed-dim);
    }
    .ed .step {
        padding: 2px 10px;
        border-radius: 999px;
        font-size: 0.9em;
    }
    .step.current {
        border: 1px solid var(--ed-accent);
        color: var(--ed-accent);
        font-weight: 600;
    }
    .step.current.problem {
        border-color: var(--ed-problem);
        color: var(--ed-problem);
    }
    .rows {
        display: grid;
        margin: 0;
        padding: 0;
        list-style: none;
        border: 1px solid var(--ed-line);
        border-radius: 12px;
        overflow: hidden;
    }
    .rows.current {
        border-color: var(--ed-accent);
    }
    .rows > :global(li + li) {
        border-block-start: 1px solid var(--ed-line);
    }
    /* The list's last line: the encodings not on, a press away. */
    .ed .more button {
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        width: 100%;
        padding: 9px 12px;
        border: 0;
        border-radius: 0;
        background: transparent;
        color: var(--ed-accent);
        text-align: start;
    }
    .more button:hover {
        background: var(--ed-tint);
    }
    .more button:focus-visible {
        outline-offset: -2px;
    }
    .more svg {
        flex: none;
        width: 16px;
        height: 16px;
    }
    .fold summary {
        cursor: pointer;
        color: var(--ed-dim);
        font-size: 0.92em;
    }
    .fold[open] {
        display: grid;
        gap: 8px;
    }
    .names {
        color: var(--ed-dim);
        font-size: 0.9em;
    }
    .failures {
        display: grid;
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 0.9em;
    }
    .failures li {
        display: flex;
        flex-wrap: wrap;
        gap: 0 8px;
    }
    .failure-name {
        font-weight: 600;
    }
    .failure-reason {
        color: var(--ed-dim);
    }
    @container (width < 480px) {
        .end {
            margin-inline-start: 0;
        }
        .tabs [role="tab"] {
            padding-inline: 10px;
        }
    }
</style>
