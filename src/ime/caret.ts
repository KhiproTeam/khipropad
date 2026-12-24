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
  if (!isInput) ms.wordWrap = 'break-word'
  ms.top = '0'
  ms.left = '-9999px'

  // Copy properties
  for (const prop of MIRRORED_PROPS) {
    if (isInput && prop === 'lineHeight') {
      ms.lineHeight = style.height
    } else {
      // Use bracket notation because MIRRORED_PROPS are camelCase.
      // style.getPropertyValue() expects kebab-case and will fail.
      ;(ms as any)[prop] = (style as any)[prop]
    }
  }

  // Handle Chrome scrollbar behavior
  const isFirefox = window.navigator.userAgent.toLowerCase().includes('firefox')
  if (isFirefox) {
    if (field.scrollHeight > parseInt(style.height || '0')) ms.overflowY = 'scroll'
  } else {
    ms.overflow = 'hidden' // Chrome doesn't need to render a scrollbar to wrap correctly if width is exact
  }

  const value = field.value
  mirror.textContent = value.slice(0, position)
  if (isInput) {
    mirror.textContent = mirror.textContent.replace(/\s/g, '\u00a0')
  }

  const marker = document.createElement('span')
  marker.textContent = value.slice(position) || '.'
  mirror.appendChild(marker)

  document.body.appendChild(mirror)

  const fieldRect = field.getBoundingClientRect()
  const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2

  // marker.offsetTop is relative to the inner padding edge.
  // Add border widths to get the position relative to the border box.
  const borderTop = parseFloat(style.borderTopWidth) || 0
  const borderLeft = parseFloat(style.borderLeftWidth) || 0

  const left = fieldRect.left + marker.offsetLeft + borderLeft - field.scrollLeft
  const top = fieldRect.top + marker.offsetTop + borderTop - field.scrollTop

  document.body.removeChild(mirror)

  return { left, top, height: lineHeight }
}
