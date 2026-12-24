import { Trash2 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { formatRelative, toBengaliNumber } from '@/shared/lib/time'
import type { Draft } from '@/features/drafts/types'

interface Props {
  draft: Draft
  index: number
  active: boolean
  canDelete: boolean
  onSelect: () => void
  onDelete: () => void
}

export function DraftIndexItem({ draft, index, active, canDelete, onSelect, onDelete }: Props) {
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      className={cn(
        'group relative flex items-start gap-3 rounded-md px-3 py-2.5 cursor-pointer transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active ? 'bg-accent/10' : 'hover:bg-muted'
      )}
    >
      {active && (
        <span
          aria-hidden
          className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-[3px] rounded-r bg-accent"
        />
      )}
      <span
        aria-hidden
        className={cn(
          'mt-0.5 w-5 shrink-0 text-right font-display text-sm tabular-nums leading-tight',
          active ? 'text-accent' : 'text-muted-foreground'
        )}
      >
        {toBengaliNumber(index)}
      </span>
      <div className="flex-1 min-w-0">
        <div className={cn(
          'truncate leading-snug',
          active ? 'font-semibold text-foreground' : 'font-medium text-foreground/90'
        )}>
          {draft.title || 'শিরোনামহীন'}
        </div>
        <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
          {formatRelative(draft.lastModified)}
        </div>
      </div>
      {canDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-opacity p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          aria-label={`${draft.title || 'খসড়া'} মুছুন`}
        >
          <Trash2 className="size-4" />
        </button>
      )}
    </div>
  )
}
