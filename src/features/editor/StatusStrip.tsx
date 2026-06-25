import { Check, Loader2 } from 'lucide-react'
import { useEditorStats } from '@/features/editor/useEditorStats'
import { useSaveState, type SaveState } from '@/shared/hooks/useSaveState'
import { formatClock, toBengaliNumber } from '@/shared/lib/time'

interface Props {
  content: string
  lastModified: string | undefined
  isDirty: boolean
}

export function StatusStrip({ content, lastModified, isDirty }: Props) {
  const { words, characters } = useEditorStats(content)
  const state = useSaveState(lastModified, isDirty)

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums">
      <span>
        <span className="font-medium text-foreground">{toBengaliNumber(words)}</span> শব্দ
      </span>
      <Dot />
      <span>
        <span className="font-medium text-foreground">{toBengaliNumber(characters)}</span> অক্ষর
      </span>
      <Dot />
      <SaveBadge state={state} lastModified={lastModified} />
    </div>
  )
}

function Dot() {
  return <span aria-hidden className="text-border">·</span>
}

function SaveBadge({ state, lastModified }: { state: SaveState; lastModified?: string }) {
  if (state === 'saving') {
    return (
      <span className="inline-flex items-center gap-1">
        <Loader2 className="size-3 animate-spin" />
        সংরক্ষিত হচ্ছে…
      </span>
    )
  }
  if (state === 'saved' && lastModified) {
    return (
      <span className="inline-flex items-center gap-1 text-accent">
        <Check className="size-3" />
        সংরক্ষিত {formatClock(lastModified)}
      </span>
    )
  }
  return <span>অটো-সেভ চালু</span>
}
