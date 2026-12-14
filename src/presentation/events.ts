// What happened, for a page that counts it — the events the encoder and decoder sends out. Kinds and numbers, never a
// text, a file's name, a result or a value typed into an option.

import type { CharsetId, Direction, EncodingId } from "$domain";

/** A yes or no, as counted. */
export type Flag = "true" | "false";

/** Where an explanation was opened from: its tab, the explanations' own list, a result's name, or the list of encodings to show. */
export type ExplainPlacement = "tab" | "list" | "row" | "picker";

/** A setting: how a text becomes bytes, or whether decoding takes every layer off. */
export type SettingName = "charset" | "bom" | "line_ending" | "unwrap";

/**
 * What happened, for a page that counts it. `type` says what; the other keys are plain values, ready to be counted —
 * kinds, ids and numbers, never a text, a file's name, a result or a value typed.
 */
export type CoderEvent =
    /**
     * Results were shown, once the input stayed the same a moment (a file at once). `count` is how many results came
     * out; `steps` how many steps were taken before; `top` the likeliest reading when decoding ("none" for none). The
     * same input is not counted twice in a row.
     */
    | {
          readonly type: "convert";
          readonly direction: Direction;
          readonly method: "text" | "file";
          readonly count: number;
          readonly steps: number;
          readonly top: EncodingId | "none";
      }
    /** A result — or all of them, or what the last step gave — was copied. */
    | { readonly type: "copy"; readonly direction: Direction; readonly encoding: EncodingId | "all" | "step" }
    /** A result was saved as a file. */
    | { readonly type: "download"; readonly direction: Direction; readonly encoding: EncodingId }
    /** A result was taken as the input of a next step; `steps` is how many there are after. */
    | {
          readonly type: "continue";
          readonly direction: Direction;
          readonly encoding: EncodingId;
          readonly steps: number;
      }
    /** The way was chosen: encoding or decoding. */
    | { readonly type: "direction"; readonly direction: Direction }
    /** While encoding, the input looked encoded already and was decoded instead. */
    | { readonly type: "hint"; readonly encoding: EncodingId }
    /** An encoding was turned on or off; `count` is how many are on after. */
    | {
          readonly type: "encoding";
          readonly encoding: EncodingId;
          readonly action: "on" | "off";
          readonly count: number;
      }
    /** An encoding's option was changed — a choice or a switch; for an option typed, `value` is "text". */
    | { readonly type: "option"; readonly encoding: EncodingId; readonly option: string; readonly value: string }
    /**
     * An explanation was opened, from `placement`: the encoding's ("none" for the page about encodings in general —
     * the tab opens at the page shown last).
     */
    | { readonly type: "explain"; readonly encoding: EncodingId | "none"; readonly placement: ExplainPlacement }
    /** A setting was changed: how a text becomes bytes, or decoding every layer at once. */
    | { readonly type: "setting"; readonly setting: "charset"; readonly value: CharsetId }
    | { readonly type: "setting"; readonly setting: "bom"; readonly value: Flag }
    | { readonly type: "setting"; readonly setting: "line_ending"; readonly value: "lf" | "crlf" }
    | { readonly type: "setting"; readonly setting: "unwrap"; readonly value: Flag };
