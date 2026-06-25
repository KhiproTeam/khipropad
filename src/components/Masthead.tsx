import { ExternalLink, Keyboard, Lightbulb, Menu } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { ThemeToggle } from '@/components/ThemeToggle'
import { cn } from '@/shared/lib/utils'

const WEBSITE_URL = 'https://khipro.khiproteam.com/'

interface Props {
  onOpenDrafts: () => void
  khiproEnabled: boolean
  onToggleKhipro: () => void
  khiproSuggestions: boolean
  onToggleSuggestions: () => void
}

export function Masthead({
  onOpenDrafts,
  khiproEnabled,
  onToggleKhipro,
  khiproSuggestions,
  onToggleSuggestions,
}: Props) {
  return (
    <header className="bg-header text-header-foreground border-b border-header-border">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenDrafts}
            className="md:hidden text-header-foreground hover:bg-muted hover:text-header-foreground"
            aria-label="সূচি খুলুন"
          >
            <Menu className="size-5" />
          </Button>
          <div className="flex items-baseline gap-2.5 rise-in">
            <span className="font-display text-2xl leading-none text-accent">ক্ষিপ্রপ্যাড</span>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              বাংলা টেক্সট এডিটর
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleKhipro}
            aria-pressed={khiproEnabled}
            aria-label={khiproEnabled ? 'ক্ষিপ্র চালু (বন্ধ করতে চাপুন)' : 'ক্ষিপ্র বন্ধ (চালু করতে চাপুন)'}
            title={khiproEnabled ? 'ক্ষিপ্র: চালু' : 'ক্ষিপ্র: বন্ধ'}
            className={cn(
              'hover:bg-muted',
              khiproEnabled
                ? 'text-accent hover:text-accent'
                : 'text-muted-foreground hover:text-header-foreground'
            )}
          >
            <Keyboard className="size-5" />
          </Button>
          {khiproEnabled && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSuggestions}
              aria-pressed={khiproSuggestions}
              aria-label={
                khiproSuggestions
                  ? 'প্রস্তাবনা চালু (বন্ধ করতে চাপুন)'
                  : 'প্রস্তাবনা বন্ধ (চালু করতে চাপুন)'
              }
              title={khiproSuggestions ? 'প্রস্তাবনা: চালু' : 'প্রস্তাবনা: বন্ধ'}
              className={cn(
                'hover:bg-muted',
                khiproSuggestions
                  ? 'text-accent hover:text-accent'
                  : 'text-muted-foreground hover:text-header-foreground'
              )}
            >
              <Lightbulb className="size-5" />
            </Button>
          )}
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="text-header-foreground hover:bg-muted hover:text-header-foreground"
          >
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="মূল ওয়েবসাইট (নতুন উইন্ডোতে)"
              title="মূল ওয়েবসাইট"
            >
              <ExternalLink className="size-5" />
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
