import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'
import { Button } from '@/shared/ui/button'
import { MonitorIcon, MoonIcon, SunIcon } from '@/components/icons'
import { cn } from '@/shared/lib/utils'

type Mode = 'light' | 'dark' | 'system'

const MODES: Mode[] = ['light', 'dark', 'system']
const LABEL: Record<Mode, string> = { light: 'দিন', dark: 'রাত', system: 'সিস্টেম' }

function iconFor(mode: Mode) {
  return mode === 'light' ? SunIcon : mode === 'dark' ? MoonIcon : MonitorIcon
}

export function ThemeMenu() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => setMounted(true), [])

  const current = (theme as Mode) ?? 'system'
  const CurrentIcon = iconFor(current)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="bg-muted text-header-foreground hover:shadow-2 transition-all duration-150"
          aria-label={`থিম: ${LABEL[current]} (বদলাতে চাপুন)`}
          title={`থিম: ${LABEL[current]}`}
        >
          {mounted && <CurrentIcon className="size-5" />}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-36">
        {MODES.map((mode) => {
          const ItemIcon = iconFor(mode)
          const active = mode === current
          return (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setTheme(mode)
                setOpen(false)
              }}
              aria-pressed={active}
              className={cn(
                'flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors',
                active
                  ? 'bg-accent/10 text-accent'
                  : 'text-popover-foreground hover:bg-muted',
              )}
            >
              <ItemIcon className="size-4" />
              <span className="font-display">{LABEL[mode]}</span>
            </button>
          )
        })}
      </PopoverContent>
    </Popover>
  )
}
