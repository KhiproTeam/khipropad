interface Props {
  className?: string
}

/** Inline SVG that mirrors the composing popup look: auxiliary block + candidate pill row. */
export function SuggestionPopupIcon({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="1.5" y="8" width="21" height="9" rx="2" />
      <line x1="8" y1="9" x2="8" y2="16" />
      <rect x="3.5" y="11.5" width="3" height="2" rx="0.5" fill="currentColor" stroke="none" />
      <rect x="9.5" y="11" width="3" height="3" rx="0.75" fill="currentColor" stroke="none" />
      <rect x="13.5" y="11" width="3" height="3" rx="0.75" fill="currentColor" stroke="none" />
      <rect x="17.5" y="11" width="3" height="3" rx="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}
