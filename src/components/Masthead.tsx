import { Button } from '@/shared/ui/button'
import { AnimatedToggle } from '@/components/AnimatedToggle'
import { MenuIcon } from '@/components/icons'
import { SuggestionPopupIcon } from '@/components/SuggestionPopupIcon'
import { ThemeMenu } from '@/components/ThemeMenu'
import { cn } from '@/shared/lib/utils'

const WEBSITE_URL = 'https://khipro.khiproteam.com/'

const ICON_BASE =
  'bg-muted text-header-foreground hover:shadow-2 transition-all duration-150'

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
            className={cn('md:hidden', ICON_BASE)}
            aria-label="সূচি খুলুন"
          >
            <MenuIcon className="size-5" />
          </Button>
          <div className="flex items-baseline gap-2.5 rise-in">
            <span className="font-display text-2xl leading-none text-accent">ক্ষিপ্রপ্যাড</span>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              বাংলা টেক্সট এডিটর
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {khiproEnabled && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSuggestions}
              aria-pressed={khiproSuggestions}
              aria-label={
                khiproSuggestions
                  ? 'সাজেশন চালু (বন্ধ করতে চাপুন)'
                  : 'সাজেশন বন্ধ (চালু করতে চাপুন)'
              }
              title={khiproSuggestions ? 'সাজেশন: চালু' : 'সাজেশন: বন্ধ'}
              className={cn(
                ICON_BASE,
                khiproSuggestions
                  ? 'text-accent'
                  : 'text-muted-foreground',
              )}
            >
              <SuggestionPopupIcon className="size-5" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleKhipro}
            aria-pressed={khiproEnabled}
            aria-label={khiproEnabled ? 'ক্ষিপ্র চালু (বন্ধ করতে চাপুন)' : 'ক্ষিপ্র বন্ধ (চালু করতে চাপুন)'}
            title={khiproEnabled ? 'ক্ষিপ্র: চালু' : 'ক্ষিপ্র: বন্ধ'}
            className={ICON_BASE}
          >
            <AnimatedToggle on={khiproEnabled} />
          </Button>
          <ThemeMenu />
          <Button
            asChild
            variant="ghost"
            size="icon"
            className={ICON_BASE}
          >
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="মূল ওয়েবসাইট (নতুন উইন্ডোতে)"
              title="মূল ওয়েবসাইট"
            >
              <img
                src="/khipro-logo-64.webp"
                alt=""
                width="20"
                height="20"
                className="size-5 rounded-[3px] object-cover"
              />
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
