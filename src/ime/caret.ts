// Caret pixel position for <textarea> and <input>, via the mirror-div technique.
//
// A hidden div is created that copies every layout-affecting style of the field.
// The text up to the caret is rendered into it, a marker span is placed at the
// caret, and the span's offset (plus the field's bounding rect, minus scroll)
// gives the caret's viewport position used to anchor the composing popup.

// Properties that affect text layout and must be mirrored.
const MIRRORED_PROPS = [
  'boxSizing',
  'width',
  'height',
  'overflowX',
  'overflowY',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderStyle',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'fontStyle',
  'fontVariant',
  'fontWeight',
  'fontStretch',
  'fontSize',
  'fontSizeAdjust',
  'lineHeight',
  'fontFamily',
  'textAlign',
  'textTransform',
  'textIndent',
  'textDecoration',
  'letterSpacing',
  'wordSpacing',
  'tabSize',
  'whiteSpace',
  'wordBreak',
  'overflowWrap',
] as const

export interface CaretRect {
  /** Viewport x of the caret. */
  left: number
  /** Viewport y of the caret top. */
  top: number
  /** Caret (line) height. */
  height: number
}

type Field = HTMLTextAreaElement | HTMLInputElement

/** Compute the caret's viewport rectangle at `position` within `field`. */
export function getCaretRect(field: Field, position: number): CaretRect {
  const isInput = field.tagName.toLowerCase() === 'input'
  const style = window.getComputedStyle(field)

  const mirror = document.createElement('div')
  const ms = mirror.style
  ms.position = 'absolute'
  ms.visibility = 'hidden'
  ms.whiteSpace = isInput ? 'pre' : 'pre-wrap'
  ms.wordWrap = isInput ? 'normal' : 'break-word'
  ms.top = '0'
  ms.left = '-9999px'

  for (const prop of MIRRORED_PROPS) {
    // Inputs are single-line: don't copy a fixed height or wrapping rules.
    if (isInput && (prop === 'height' || prop === 'whiteSpace' || prop === 'wordBreak' || prop === 'overflowWrap')) {
      continue
    }
    ms.setProperty(prop, style.getPropertyValue(prop))
  }

  const value = field.value
  mirror.textContent = value.slice(0, position)
  if (isInput) {
    // Collapse spaces would be wrong; <pre> already preserves them.
    mirror.textContent = mirror.textContent.replace(/\n$/, '\n ')
  }

  const marker = document.createElement('span')
  // A non-empty marker so it has a measurable box.
  marker.textContent = value.slice(position) || '.'
  mirror.appendChild(marker)

  document.body.appendChild(mirror)

  const fieldRect = field.getBoundingClientRect()
  const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2

  const left = fieldRect.left + marker.offsetLeft - field.scrollLeft
  const top = fieldRect.top + marker.offsetTop - field.scrollTop

  document.body.removeChild(mirror)

  return { left, top, height: lineHeight }
}
