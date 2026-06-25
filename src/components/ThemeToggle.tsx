import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Monitor, Moon, Sun } from 'lucide-react'
import { Button } from '@/shared/ui/button'

type Mode = 'light' | 'dark' | 'system'

const ORDER: Mode[] = ['light', 'dark', 'system']
const LABEL: Record<Mode, string> = {
  light: 'দিন',
  dark: 'রাত',
  system: 'সিস্টেম',
}
const ICON: Record<Mode, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const current = (theme as Mode) ?? 'system'
  const Icon = ICON[current] ?? Monitor

  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]!
    setTheme(next)
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={cycle}
      className="text-header-foreground hover:bg-muted hover:text-header-foreground"
      aria-label={`থিম: ${LABEL[current]} (বদলাতে চাপুন)`}
      title={`থিম: ${LABEL[current]}`}
    >
      {mounted && <Icon className="size-5" />}
    </Button>
  )
}
