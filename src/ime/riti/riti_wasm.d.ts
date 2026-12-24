/* tslint:disable */
/* eslint-disable */

/**
 * A Khipro input-method context.
 */
export class KhiproIme {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Apply a backspace. `ctrl` deletes the whole composing word.
     */
    backspaceEvent(ctrl: boolean): any;
    /**
     * Notify that a candidate at `index` was committed, ending the session.
     */
    candidateCommitted(index: number): void;
    /**
     * Finish any ongoing input session.
     */
    finishInputSession(): void;
    /**
     * Feed a key press. `key` is a riti VC_* keycode, `modifier` a bitmask,
     * `selection` the previously selected candidate index.
     */
    getSuggestionForKey(key: number, modifier: number, selection: number): any;
    /**
     * Create a Khipro context.
     *
     * `include_english`: append the raw typed english as a last candidate.
     * `smart_quote`: enable smart quoting of `"`/`'`.
     */
    constructor(include_english: boolean, smart_quote: boolean);
    /**
     * Whether a composing session is currently active.
     */
    ongoingInputSession(): boolean;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_khiproime_free: (a: number, b: number) => void;
    readonly khiproime_backspaceEvent: (a: number, b: number) => any;
    readonly khiproime_candidateCommitted: (a: number, b: number) => void;
    readonly khiproime_finishInputSession: (a: number) => void;
    readonly khiproime_getSuggestionForKey: (a: number, b: number, c: number, d: number) => any;
    readonly khiproime_new: (a: number, b: number) => number;
    readonly khiproime_ongoingInputSession: (a: number) => number;
    readonly riti_config_free: (a: number) => void;
    readonly riti_config_new: () => number;
    readonly riti_config_set_ansi_encoding: (a: number, b: number) => void;
    readonly riti_config_set_compositional_suggestion: (a: number, b: number) => void;
    readonly riti_config_set_database_dir: (a: number, b: number) => number;
    readonly riti_config_set_fixed_auto_chandra: (a: number, b: number) => void;
    readonly riti_config_set_fixed_auto_vowel: (a: number, b: number) => void;
    readonly riti_config_set_fixed_numpad: (a: number, b: number) => void;
    readonly riti_config_set_fixed_old_kar_order: (a: number, b: number) => void;
    readonly riti_config_set_fixed_old_reph: (a: number, b: number) => void;
    readonly riti_config_set_fixed_suggestion: (a: number, b: number) => void;
    readonly riti_config_set_fixed_traditional_kar: (a: number, b: number) => void;
    readonly riti_config_set_layout_file: (a: number, b: number) => number;
    readonly riti_config_set_phonetic_suggestion: (a: number, b: number) => void;
    readonly riti_config_set_smart_quote: (a: number, b: number) => void;
    readonly riti_config_set_suggestion_include_english: (a: number, b: number) => void;
    readonly riti_config_set_user_dir: (a: number, b: number) => number;
    readonly riti_context_backspace_event: (a: number, b: number) => number;
    readonly riti_context_candidate_committed: (a: number, b: number) => void;
    readonly riti_context_finish_input_session: (a: number) => void;
    readonly riti_context_free: (a: number) => void;
    readonly riti_context_new_with_config: (a: number) => number;
    readonly riti_context_ongoing_input_session: (a: number) => number;
    readonly riti_context_update_engine: (a: number, b: number) => void;
    readonly riti_get_suggestion_for_key: (a: number, b: number, c: number, d: number) => number;
    readonly riti_string_free: (a: number) => void;
    readonly riti_suggestion_free: (a: number) => void;
    readonly riti_suggestion_get_auxiliary_text: (a: number) => number;
    readonly riti_suggestion_get_length: (a: number) => number;
    readonly riti_suggestion_get_lonely_suggestion: (a: number) => number;
    readonly riti_suggestion_get_pre_edit_text: (a: number, b: number) => number;
    readonly riti_suggestion_get_suggestion: (a: number, b: number) => number;
    readonly riti_suggestion_is_empty: (a: number) => number;
    readonly riti_suggestion_is_lonely: (a: number) => number;
    readonly riti_suggestion_previously_selected_index: (a: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
