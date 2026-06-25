import { Plus } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { DraftIndexItem } from '@/features/drafts/DraftIndexItem'
import { toBengaliNumber } from '@/shared/lib/time'
import type { Draft } from '@/features/drafts/types'

interface Props {
  drafts: Draft[]
  activeId: string | null
  onSelect: (id: string) => void
  onCreate: () => void
  onRequestDelete: (draft: Draft) => void
}

export function DraftsRail({ drafts, activeId, onSelect, onCreate, onRequestDelete }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex h-16 shrink-0 items-center justify-between px-4 border-b border-sidebar-border">
        <h2 className="flex items-baseline gap-2">
          <span className="font-display text-base text-foreground">সূচি</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Index
          </span>
        </h2>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {toBengaliNumber(drafts.length)}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {drafts.length === 0 ? (
          <p className="px-3 py-6 text-sm text-muted-foreground">
            এখনো কোনো খসড়া নেই। নিচ থেকে নতুন একটি শুরু করুন।
          </p>
        ) : (
          <div className="space-y-0.5">
            {drafts.map((draft, i) => (
              <DraftIndexItem
                key={draft.id}
                draft={draft}
                index={i + 1}
                active={draft.id === activeId}
                canDelete={drafts.length > 1}
                onSelect={() => onSelect(draft.id)}
                onDelete={() => onRequestDelete(draft)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-sidebar-border">
        <Button onClick={onCreate} className="w-full">
          <Plus className="size-4" />
          নতুন খসড়া
        </Button>
      </div>
    </div>
  )
}
