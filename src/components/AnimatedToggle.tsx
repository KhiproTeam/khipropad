import { cn } from '@/shared/lib/utils'

interface Props {
  on: boolean
  className?: string
}

/** Sliding-knob switch visual, sized to match a 20px icon footprint. */
export function AnimatedToggle({ on, className }: Props) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors duration-200',
        on ? 'bg-accent' : 'bg-muted-foreground/50',
        className,
      )}
    >
      <span
        className={cn(
          'absolute left-0.5 top-0.5 size-3 rounded-full bg-background shadow-sm transition-transform duration-200',
          on && 'translate-x-3',
        )}
      />
    </span>
  )
}
