import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/shared/ui/sheet'
import { DraftsRail } from '@/features/drafts/DraftsRail'
import type { Draft } from '@/features/drafts/types'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  drafts: Draft[]
  activeId: string | null
  onSelect: (id: string) => void
  onCreate: () => void
  onRequestDelete: (draft: Draft) => void
}

export function MobileDrafts({
  open,
  onOpenChange,
  drafts,
  activeId,
  onSelect,
  onCreate,
  onRequestDelete,
}: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="flex w-72 flex-col gap-0 p-0">
        <SheetHeader className="shrink-0 px-4 py-4 border-b border-sidebar-border text-left">
          <SheetTitle className="font-display text-lg text-accent">ক্ষিপ্রপ্যাড</SheetTitle>
        </SheetHeader>
        <div className="min-h-0 flex-1">
          <DraftsRail
            drafts={drafts}
            activeId={activeId}
            onSelect={(id) => {
              onSelect(id)
              onOpenChange(false)
            }}
            onCreate={() => {
              onCreate()
              onOpenChange(false)
            }}
            onRequestDelete={onRequestDelete}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
