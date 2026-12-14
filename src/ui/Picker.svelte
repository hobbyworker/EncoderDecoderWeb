<!--
    The encodings to show while encoding, in their groups, in a dialog over the page: Esc, a press outside it or ✕
    closes it. Each change is the model's at once — there is nothing to confirm. Beside each, a button opens its
    explanation, closing the dialog.
-->
<script lang="ts">
    import { GROUPS, type Choice, type CoderModel, type EncodingId, type GroupId } from "$presentation";
    import { ENCODING_NAME, ENCODING_NOTE, GROUP_TITLE } from "./labels";
    import type { WordKey, Words } from "./words.svelte";

    let { model, words, explain }: { model: CoderModel<File>; words: Words; explain: (id: EncodingId) => void } =
        $props();

    const view = $derived($model);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);

    let dialog: HTMLDialogElement | undefined = $state();

    const ofGroup = (group: GroupId): Choice[] => view.choices.filter((each) => each.group === group);

    export function open(): void {
        dialog?.showModal();
    }

    function close(): void {
        dialog?.close();
    }

    function explained(id: EncodingId): void {
        close();
        explain(id);
    }

    /** A press on the backdrop — outside the dialog's box — closes it. */
    function pressed(event: MouseEvent & { currentTarget: HTMLDialogElement }): void {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        const inside =
            event.clientX >= box.left &&
            event.clientX <= box.right &&
            event.clientY >= box.top &&
            event.clientY <= box.bottom;
        if (!inside) close();
    }
</script>

<dialog bind:this={dialog} class="picker" aria-labelledby="ed-picker-title" onclick={pressed}>
    <div class="top">
        <h2 id="ed-picker-title">{t("pickerTitle")}</h2>
        <button type="button" class="icon-button" aria-label={t("close")} data-hint={t("close")} onclick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
            </svg>
        </button>
    </div>
    <div class="groups">
        {#each GROUPS as group (group)}
            <fieldset>
                <legend>{t(GROUP_TITLE[group])}</legend>
                <div class="choices">
                    {#each ofGroup(group) as choice (choice.id)}
                        {@const name = t(ENCODING_NAME[choice.id])}
                        <div class="choice">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={choice.on}
                                    disabled={choice.last}
                                    onchange={(event) => model.toggle(choice.id, event.currentTarget.checked)}
                                />
                                <span class="name">{name}</span>
                                {#if ENCODING_NOTE[choice.id]}
                                    <span class="note" dir="ltr">{ENCODING_NOTE[choice.id]}</span>
                                {/if}
                            </label>
                            <button
                                type="button"
                                class="info"
                                aria-label={t("explainName", { name })}
                                data-hint={t("explainName", { name })}
                                onclick={() => explained(choice.id)}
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
                        </div>
                    {/each}
                </div>
            </fieldset>
        {/each}
    </div>
    <div class="bottom">
        <button type="button" onclick={() => model.resetEncodings()}>{t("defaults")}</button>
        <button type="button" onclick={close}>{t("close")}</button>
    </div>
</dialog>

<style>
    .picker {
        box-sizing: border-box;
        width: min(720px, calc(100vw - 2rem));
        max-height: calc(100dvh - 2rem);
        padding: 0;
        border: 1px solid var(--ed-line);
        border-radius: 14px;
        background: var(--ed-raised);
        color: var(--ed-fg);
        box-shadow: var(--ed-shadow-raised);
        text-align: start;
        line-height: 1.5;
    }
    .picker[open] {
        display: flex;
        flex-direction: column;
    }
    .picker::backdrop {
        background: rgb(0 0 0 / 0.35);
    }
    .top,
    .bottom {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 16px;
    }
    .top {
        justify-content: space-between;
        border-block-end: 1px solid var(--ed-line);
    }
    .bottom {
        justify-content: flex-end;
        flex-wrap: wrap;
        border-block-start: 1px solid var(--ed-line);
    }
    h2 {
        margin: 0;
        font-size: 1.1em;
    }
    .groups {
        overflow: auto;
        padding: 4px 16px 12px;
    }
    fieldset {
        margin: 10px 0 0;
        padding: 0;
        border: 0;
    }
    legend {
        padding: 0;
        margin-block-end: 4px;
        color: var(--ed-dim);
        font-size: 0.9em;
        font-weight: 600;
    }
    .choices {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(15em, 100%), 1fr));
        gap: 0 16px;
    }
    .choice {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
    }
    .choice label {
        display: flex;
        flex: 1;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 8px;
        min-width: 0;
        padding: 3px 0;
        cursor: pointer;
    }
    .choice input {
        margin: 0;
        accent-color: var(--ed-accent);
        align-self: center;
    }
    .name {
        font-weight: 600;
    }
    .note {
        color: var(--ed-dim);
        font-size: 0.82em;
    }
    button {
        font: inherit;
        color: inherit;
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--ed-line);
        background: var(--ed-field);
        cursor: pointer;
    }
    button.icon-button {
        padding: 0;
        border-radius: 50%;
    }
    .choice button.info {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: 50%;
        color: var(--ed-dim);
    }
    .choice button.info:hover {
        border-color: var(--ed-accent);
        color: var(--ed-accent);
    }
    .choice button.info svg {
        width: 14px;
        height: 14px;
    }
    :focus-visible {
        outline: 2px solid var(--ed-accent);
        outline-offset: 2px;
    }
</style>
