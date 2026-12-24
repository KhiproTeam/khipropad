// Khipro IME controller for a single controlled <textarea> or <input>.
//
// It runs an inline live preedit: while a session is active the field shows the
// currently-selected candidate in place, and a caret-anchored popup shows the
// auxiliary (raw roman keys) plus the candidate list. All field writes go through
// the caller's `onChange`, so autosave/draft state stay the source of truth.
//
// Commit boundaries: Space (commits + inserts a space), Enter/Tab (commits),
// digit 1..9 quick-pick, click on a candidate, or blur. Esc keeps the composed
// text. Backspace re-converts (or deletes) within the session.

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from 'react'
import { getKhipro, type Khipro } from './khipro'
import { mapKeyEvent } from './keymap'
import { getCaretRect, type CaretRect } from './caret'

type Field = HTMLTextAreaElement | HTMLInputElement

interface Session {
  /** Text before the preedit. */
  left: string
  /** Text after the preedit. */
  right: string
  /** Caret index where the preedit begins (== left.length). */
  start: number
  /** Current preedit string shown in the field. */
  composed: string
}

export interface KhiproPopupState {
  visible: boolean
  auxiliary: string
  suggestions: string[]
  selection: number
  /** Whether the candidate row should render. False when the suggestions option is off. */
  showCandidates: boolean
  caret: CaretRect | null
}

const EMPTY_POPUP: KhiproPopupState = {
  visible: false,
  auxiliary: '',
  suggestions: [],
  selection: 0,
  showCandidates: false,
  caret: null,
}

export interface KhiproInput<E extends Field> {
  ref: RefObject<E | null>
  onKeyDown: (e: ReactKeyboardEvent<E>) => void
  onBlur: () => void
  popup: KhiproPopupState
  /** Commit the candidate at `index` (used by popup clicks). */
  pickCandidate: (index: number) => void
}

interface Options {
  onChange: (next: string) => void
  enabled: boolean
  /** Show the auxiliary + candidate popup. When false, compose inline only. */
  suggestions?: boolean
}

const NAV_KEYS = new Set(['ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'])

export function useKhiproInput<E extends Field>({
  onChange,
  enabled,
  suggestions = true,
}: Options): KhiproInput<E> {
  const fieldRef = useRef<E | null>(null)
  const engineRef = useRef<Khipro | null>(null)
  const sessionRef = useRef<Session | null>(null)
  const suggestionsRef = useRef<string[]>([])
  const selectionRef = useRef(0)
  const pendingCaretRef = useRef<number | null>(null)
  const [popup, setPopup] = useState<KhiproPopupState>(EMPTY_POPUP)
  // Bumped on every field write so the anchor effect runs even when a keystroke
  // (e.g. Khipro's `;` separator) leaves the visible text unchanged.
  const [writeSeq, setWriteSeq] = useState(0)

  // Warm the engine after first paint so the first keystroke composes.
  useEffect(() => {
    if (!enabled) return
    let alive = true
    void getKhipro().then((k) => {
      if (alive) engineRef.current = k
    })
    return () => {
      alive = false
    }
  }, [enabled])

  // Reposition the caret and recompute the popup anchor after each field write.
  useLayoutEffect(() => {
    const field = fieldRef.current
    if (!field) return
    if (pendingCaretRef.current !== null) {
      const pos = pendingCaretRef.current
      pendingCaretRef.current = null
      field.setSelectionRange(pos, pos)
    }
    const sess = sessionRef.current
    if (sess) {
      const rect = getCaretRect(field, sess.start + sess.composed.length)
      setPopup((p) => (p.visible ? { ...p, caret: rect } : p))
    }
  }, [writeSeq])

  // End any session if Khipro gets switched off.
  useEffect(() => {
    if (!enabled && sessionRef.current) {
      engineRef.current?.finish()
      sessionRef.current = null
      setPopup(EMPTY_POPUP)
    }
  }, [enabled])

  function writeField(next: string, caret: number) {
    pendingCaretRef.current = caret
    onChange(next)
    // Always advance so the anchor effect fires, even if `next` equals the
    // current value (Khipro separators keep the composed word unchanged).
    setWriteSeq((s) => s + 1)
  }

  function clearSession() {
    sessionRef.current = null
    suggestionsRef.current = []
    selectionRef.current = 0
    setPopup(EMPTY_POPUP)
  }

  function applyResult(res: { auxiliary: string; suggestions: string[]; selection: number; empty: boolean }) {
    const sess = sessionRef.current
    if (!sess) return

    if (res.empty || res.suggestions.length === 0) {
      // Backspaced to empty: drop the preedit and end the session.
      writeField(sess.left + sess.right, sess.start)
      engineRef.current?.finish()
      clearSession()
      return
    }

    const sel = res.selection >= 0 && res.selection < res.suggestions.length ? res.selection : 0
    suggestionsRef.current = res.suggestions
    selectionRef.current = sel
    const composed = res.suggestions[sel] ?? ''
    sess.composed = composed
    writeField(sess.left + composed + sess.right, sess.start + composed.length)
    // Keep the last caret until the layout effect recomputes it, so the popup
    // never blinks off between renders.
    setPopup((p) => ({
      visible: true,
      auxiliary: res.auxiliary,
      suggestions: suggestions ? res.suggestions : [],
      selection: sel,
      showCandidates: suggestions,
      caret: p.caret,
    }))
  }

  function rewritePreedit() {
    const sess = sessionRef.current
    if (!sess) return
    const composed = suggestionsRef.current[selectionRef.current] ?? ''
    sess.composed = composed
    writeField(sess.left + composed + sess.right, sess.start + composed.length)
    setPopup((p) => ({ ...p, selection: selectionRef.current }))
  }

  function moveSelection(delta: number) {
    const count = suggestionsRef.current.length
    if (count === 0) return
    selectionRef.current = (selectionRef.current + delta + count) % count
    rewritePreedit()
  }

  function commit(trailing: string) {
    const sess = sessionRef.current
    if (!sess) return
    const finalText = sess.left + sess.composed + trailing
    writeField(finalText + sess.right, finalText.length)
    engineRef.current?.commit(selectionRef.current)
    clearSession()
  }

  function endKeepComposed() {
    // Esc / navigation: keep the current preedit text as-is.
    engineRef.current?.finish()
    clearSession()
  }

  function onKeyDown(e: ReactKeyboardEvent<E>) {
    if (!enabled) return
    const field = e.currentTarget
    const engine = engineRef.current
    if (!engine) {
      // Engine still loading; trigger load and let this keystroke type as english.
      void getKhipro().then((k) => {
        engineRef.current = k
      })
      return
    }

    const composing = sessionRef.current !== null

    if (composing) {
      switch (e.key) {
        case 'Escape':
          e.preventDefault()
          endKeepComposed()
          return
        case 'Enter':
        case 'Tab':
          e.preventDefault()
          commit('')
          return
        case ' ':
          e.preventDefault()
          commit(' ')
          return
        case 'Backspace':
          e.preventDefault()
          applyResult(engine.backspace(e.ctrlKey))
          return
      }
      // Candidate navigation only when the popup is shown. (The number row is
      // reserved for typing Bengali numerals, so digits are not quick-pick keys.)
      if (suggestions) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          moveSelection(-1)
          return
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          moveSelection(1)
          return
        }
      }
      if (NAV_KEYS.has(e.key) || (!suggestions && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) {
        // Let the caret move; finish the session first.
        endKeepComposed()
        return
      }
    }

    const mapped = mapKeyEvent(e.nativeEvent)
    if (!mapped) {
      if (composing) endKeepComposed()
      return
    }

    e.preventDefault()

    if (!sessionRef.current) {
      const selStart = field.selectionStart ?? field.value.length
      const selEnd = field.selectionEnd ?? selStart
      sessionRef.current = {
        left: field.value.slice(0, selStart),
        right: field.value.slice(selEnd),
        start: selStart,
        composed: '',
      }
      engine.finish()
    }

    applyResult(engine.key(mapped.keycode, mapped.modifier))
  }

  function onBlur() {
    if (sessionRef.current) commit('')
  }

  function pickCandidate(index: number) {
    const field = fieldRef.current
    if (!sessionRef.current || !field) return
    if (index < 0 || index >= suggestionsRef.current.length) return
    selectionRef.current = index
    rewritePreedit()
    commit('')
    field.focus()
  }

  return { ref: fieldRef, onKeyDown, onBlur, popup, pickCandidate }
}
