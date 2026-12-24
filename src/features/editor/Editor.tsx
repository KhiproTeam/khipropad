import { WritingSurface } from '@/features/editor/WritingSurface'
import { StatusStrip } from '@/features/editor/StatusStrip'
import { ComposingPopup } from '@/features/editor/ComposingPopup'
import { useKhiproInput } from '@/ime/useKhiproInput'
import type { Draft } from '@/features/drafts/types'

interface Props {
  draft: Draft
  isDirty: boolean
  khiproEnabled: boolean
  khiproSuggestions: boolean
  onContentChange: (next: string) => void
  onTitleChange: (next: string) => void
}

export function Editor({
  draft,
  isDirty,
  khiproEnabled,
  khiproSuggestions,
  onContentChange,
  onTitleChange,
}: Props) {
  const titleKhipro = useKhiproInput<HTMLInputElement>({
    onChange: onTitleChange,
    enabled: khiproEnabled,
    suggestions: khiproSuggestions,
  })

  return (
    <main className="flex flex-1 flex-col min-w-0 h-full bg-background">
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border px-5 sm:px-8">
        <input
          ref={titleKhipro.ref}
          type="text"
          value={draft.title}
          onChange={(e) => onTitleChange(e.target.value)}
          onKeyDown={titleKhipro.onKeyDown}
          onBlur={titleKhipro.onBlur}
          placeholder="শিরোনামহীন"
          aria-label="নথির শিরোনাম"
          className="min-w-0 flex-1 bg-transparent font-display text-2xl sm:text-[1.7rem] leading-tight text-foreground outline-none placeholder:text-muted-foreground/60"
        />
        <div className="hidden sm:block shrink-0">
          <StatusStrip content={draft.content} lastModified={draft.lastModified} isDirty={isDirty} />
        </div>
      </div>

      <div className="margin-rule flex-1 overflow-hidden px-5 sm:px-8 py-5">
        <WritingSurface
          value={draft.content}
          onChange={onContentChange}
          khiproEnabled={khiproEnabled}
          khiproSuggestions={khiproSuggestions}
        />
      </div>

      <ComposingPopup state={titleKhipro.popup} onPick={titleKhipro.pickCandidate} />
    </main>
  )
}
