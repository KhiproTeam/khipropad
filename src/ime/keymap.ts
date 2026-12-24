// Maps a browser `KeyboardEvent` to a riti `VC_*` keycode + modifier byte.
//
// Khipro composes from the *character* a key produces (riti's `keycode_to_char`
// only ever reads the keycode, ignoring the modifier), so the table is keyed by
// the resulting character. Boundary/navigation keys (Space, Enter, Tab, arrows,
// Backspace, etc.) and any key pressed with Ctrl/Alt/Meta return `null` — the
// controller treats those as session boundaries or browser shortcuts.

/** riti modifier bitmask (see context.rs). */
export const MODIFIER_SHIFT = 1 << 0

export interface MappedKey {
  keycode: number
  modifier: number
}

// Lowercase a..z are sequential from VC_A; uppercase A..Z from VC_A_SHIFT.
const VC_A = 0xa096
const VC_A_SHIFT = 0xa0b4

const CHAR_TO_VC: Record<string, number> = {
  // Digits.
  '1': 0x0002,
  '2': 0x0003,
  '3': 0x0004,
  '4': 0x0005,
  '5': 0x0006,
  '6': 0x0007,
  '7': 0x0008,
  '8': 0x0009,
  '9': 0x000a,
  '0': 0x000b,
  // Shifted number row + symbols.
  '`': 0x0029,
  '~': 0x0001,
  '!': 0x003b,
  '@': 0x003c,
  '#': 0x003d,
  $: 0x003e,
  '%': 0x003f,
  '^': 0x0040,
  '&': 0x0041,
  '*': 0x0042,
  '(': 0x0043,
  ')': 0x0044,
  _: 0x0057,
  '+': 0x0058,
  '-': 0x000c,
  '=': 0x000d,
  '[': 0x001a,
  ']': 0x001b,
  '\\': 0x002b,
  '{': 0x005b,
  '}': 0x005c,
  '|': 0x005d,
  ';': 0x0027,
  "'": 0x0028,
  ',': 0x0033,
  '.': 0x0034,
  '/': 0x0035,
  ':': 0x0063,
  '"': 0x0064,
  '<': 0x0065,
  '>': 0x0066,
  '?': 0x0067,
}

// Fill in the alphabet programmatically (a..z and A..Z are contiguous ranges).
for (let i = 0; i < 26; i++) {
  CHAR_TO_VC[String.fromCharCode(97 + i)] = VC_A + i
  CHAR_TO_VC[String.fromCharCode(65 + i)] = VC_A_SHIFT + i
}

/**
 * Resolve a key event to a riti keycode, or `null` if it is not composing input.
 * Space is intentionally excluded so the controller can treat it as a commit
 * boundary.
 */
export function mapKeyEvent(e: KeyboardEvent): MappedKey | null {
  // Let browser/editor shortcuts and AltGr combos through untouched.
  if (e.ctrlKey || e.metaKey || e.altKey) return null

  // Multi-char `key` values (Enter, Tab, Backspace, ArrowLeft, ...) are boundaries.
  if (e.key.length !== 1) return null

  const keycode = CHAR_TO_VC[e.key]
  if (keycode === undefined) return null

  return { keycode, modifier: e.shiftKey ? MODIFIER_SHIFT : 0 }
}
