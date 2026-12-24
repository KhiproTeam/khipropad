import { cn } from '@/shared/lib/utils'
import { useKhiproInput } from '@/ime/useKhiproInput'
import { ComposingPopup } from '@/features/editor/ComposingPopup'

interface Props {
  value: string
  onChange: (next: string) => void
  khiproEnabled: boolean
  khiproSuggestions: boolean
}

export function WritingSurface({ value, onChange, khiproEnabled, khiproSuggestions }: Props) {
  const khipro = useKhiproInput<HTMLTextAreaElement>({
    onChange,
    enabled: khiproEnabled,
    suggestions: khiproSuggestions,
  })

  return (
    <>
      <textarea
        ref={khipro.ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={khipro.onKeyDown}
        onBlur={khipro.onBlur}
        placeholder="এখানে লিখুন…"
        spellCheck={false}
        aria-label="লেখার জায়গা"
        className={cn(
          'h-full w-full resize-none border-none bg-transparent outline-none',
          'font-sans text-lg sm:text-xl leading-[2] tracking-[0.01em]',
          'text-foreground placeholder:text-muted-foreground/55 caret-accent'
        )}
      />
      <ComposingPopup state={khipro.popup} onPick={khipro.pickCandidate} />
    </>
  )
}
