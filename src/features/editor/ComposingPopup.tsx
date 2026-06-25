import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/shared/lib/utils'
import type { KhiproPopupState } from '@/ime/useKhiproInput'

interface Props {
  state: KhiproPopupState
  onPick: (index: number) => void
}

const MAX_WIDTH = 560
const GAP = 6

export function ComposingPopup({ state, onPick }: Props) {
  const activeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [state.selection, state.suggestions])

  if (!state.visible || !state.caret || state.suggestions.length === 0) return null

  const { caret } = state
  const left = Math.max(8, Math.min(caret.left, window.innerWidth - MAX_WIDTH - 8))
  const top = caret.top + caret.height + GAP

  return createPortal(
    <div
      role="listbox"
      aria-label="ক্ষিপ্র প্রস্তাবনা"
      className={cn(
        'fixed z-50 flex items-stretch overflow-hidden rounded-lg',
        'border border-border bg-popover text-popover-foreground shadow-lg',
        'animate-in fade-in-0 zoom-in-95 duration-100'
      )}
      style={{ left, top, maxWidth: MAX_WIDTH }}
    >
      {/* Auxiliary: the raw roman keys the user typed. */}
      <div className="flex shrink-0 items-center gap-1 border-r border-border bg-muted/60 px-2.5 py-1.5">
        <span className="font-mono text-xs text-muted-foreground" dir="ltr">
          {state.auxiliary}
        </span>
      </div>

      {/* Candidate row: single line, horizontal scroll on overflow. */}
      <div className="flex items-center gap-0.5 overflow-x-auto px-1.5 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {state.suggestions.map((word, i) => {
          const active = i === state.selection
          return (
            <button
              key={`${i}-${word}`}
              ref={active ? activeRef : null}
              type="button"
              role="option"
              aria-selected={active}
              // Keep textarea focus; commit happens via onPick.
              onMouseDown={(e) => {
                e.preventDefault()
                onPick(i)
              }}
              className={cn(
                'flex shrink-0 items-center whitespace-nowrap rounded-md px-2.5 py-1 text-base transition-colors',
                active
                  ? 'bg-accent text-accent-foreground'
                  : 'text-foreground hover:bg-muted'
              )}
            >
              <span>{word}</span>
            </button>
          )
        })}
      </div>
    </div>,
    document.body
  )
}
