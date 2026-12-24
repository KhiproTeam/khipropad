// Lazy async singleton wrapper around the riti Khipro wasm module.
//
// The ~2MB wasm is fetched only on first use (first keystroke in a Khipro-enabled
// field), so it never blocks first paint. A single engine instance is shared by
// every field; the controller finishes the session on blur/focus-change so the
// shared composing state never leaks between fields.

import init, { KhiproIme } from './riti/riti_wasm.js'
import wasmUrl from './riti/riti_wasm_bg.wasm?url'

export interface KhiproSuggestion {
  /** Raw roman keys typed so far (e.g. "ami"). Empty for lonely/empty results. */
  auxiliary: string
  /** Ordered candidates: composed word first, then dictionary/emoji/english. */
  suggestions: string[]
  /** Index of the candidate to pre-highlight. */
  selection: number
  /** True when riti returned a single, non-windowed suggestion. */
  lonely: boolean
  /** True when there is nothing to show. */
  empty: boolean
}

const EMPTY: KhiproSuggestion = {
  auxiliary: '',
  suggestions: [],
  selection: 0,
  lonely: true,
  empty: true,
}

/** Typed facade over the wasm `KhiproIme`. */
export class Khipro {
  private readonly ime: KhiproIme

  private constructor(ime: KhiproIme) {
    this.ime = ime
  }

  static async load(): Promise<Khipro> {
    await init({ module_or_path: wasmUrl })
    // include_english = true (typed english as last candidate), smart_quote = false.
    return new Khipro(new KhiproIme(true, false))
  }

  /** Feed a riti VC_* keycode. `modifier`/`selection` are unused by Khipro but kept for API parity. */
  key(keycode: number, modifier = 0, selection = 0): KhiproSuggestion {
    return (this.ime.getSuggestionForKey(keycode, modifier, selection) as KhiproSuggestion) ?? EMPTY
  }

  /** Apply a backspace; `ctrl` deletes the whole composing word. */
  backspace(ctrl = false): KhiproSuggestion {
    return (this.ime.backspaceEvent(ctrl) as KhiproSuggestion) ?? EMPTY
  }

  /** Mark a candidate committed, ending the session. */
  commit(index: number): void {
    this.ime.candidateCommitted(index)
  }

  /** Finish any ongoing session. */
  finish(): void {
    this.ime.finishInputSession()
  }

  /** Whether a composing session is currently active. */
  ongoing(): boolean {
    return this.ime.ongoingInputSession()
  }
}

let instance: Promise<Khipro> | null = null

/** Get (and lazily load) the shared Khipro engine. */
export function getKhipro(): Promise<Khipro> {
  if (!instance) instance = Khipro.load()
  return instance
}
