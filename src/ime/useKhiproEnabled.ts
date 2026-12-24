import { useCallback, useEffect, useState } from 'react'

const ENABLED_KEY = 'khipropad:khipro-enabled'
const SUGGESTIONS_KEY = 'khipropad:khipro-suggestions'

function readFlag(key: string): boolean {
  try {
    // Default on: only an explicit "false" disables it.
    return localStorage.getItem(key) !== 'false'
  } catch {
    return true
  }
}

function writeFlag(key: string, value: boolean) {
  try {
    localStorage.setItem(key, String(value))
  } catch {
    // Ignore storage failures (private mode, etc.).
  }
}

/**
 * Persisted Khipro preferences (both default on):
 * - `enabled`: Khipro compositional typing on/off.
 * - `suggestions`: show the auxiliary + candidate popup. When off, Khipro still
 *   composes and shows its output inline, but no popup is displayed.
 */
export function useKhiproEnabled() {
  const [enabled, setEnabled] = useState(() => readFlag(ENABLED_KEY))
  const [suggestions, setSuggestions] = useState(() => readFlag(SUGGESTIONS_KEY))

  useEffect(() => writeFlag(ENABLED_KEY, enabled), [enabled])
  useEffect(() => writeFlag(SUGGESTIONS_KEY, suggestions), [suggestions])

  const toggle = useCallback(() => setEnabled((v) => !v), [])
  const toggleSuggestions = useCallback(() => setSuggestions((v) => !v), [])

  return { enabled, toggle, suggestions, toggleSuggestions }
}
