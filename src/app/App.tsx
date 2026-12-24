import { useEffect, useState } from 'react'
import { Masthead } from '@/components/Masthead'
import { DraftsRail } from '@/features/drafts/DraftsRail'
import { MobileDrafts } from '@/features/drafts/MobileDrafts'
import { Editor } from '@/features/editor/Editor'
import { useDrafts } from '@/features/drafts/useDrafts'
import { useKhiproEnabled } from '@/ime/useKhiproEnabled'
import { useKeyboardShortcuts } from '@/shared/hooks/useKeyboardShortcuts'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/ui/alert-dialog'
import type { Draft } from '@/features/drafts/types'

export default function App() {
  const {
    drafts,
    activeDraft,
    activeId,
    updateActive,
    createDraft,
    deleteDraft,
    selectDraft,
  } = useDrafts()

  const {
    enabled: khiproEnabled,
    toggle: toggleKhipro,
    suggestions: khiproSuggestions,
    toggleSuggestions: toggleKhiproSuggestions,
  } = useKhiproEnabled()
  const [isDirty, setIsDirty] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Draft | null>(null)

  useKeyboardShortcuts({
    onSave: () => setIsDirty(false),
    onNewDraft: () => {
      createDraft()
      setIsDirty(false)
    },
  })

  useEffect(() => {
    setIsDirty(false)
  }, [activeId])

  if (!activeDraft) {
    return (
      <div className="flex h-screen items-center justify-center font-mono text-sm text-muted-foreground">
        লোড হচ্ছে…
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-col">
      <Masthead
        onOpenDrafts={() => setMobileOpen(true)}
        khiproEnabled={khiproEnabled}
        onToggleKhipro={toggleKhipro}
        khiproSuggestions={khiproSuggestions}
        onToggleSuggestions={toggleKhiproSuggestions}
      />

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden md:flex md:w-64 md:flex-col border-r border-sidebar-border bg-sidebar">
          <DraftsRail
            drafts={drafts}
            activeId={activeId}
            onSelect={selectDraft}
            onCreate={createDraft}
            onRequestDelete={setPendingDelete}
          />
        </aside>

        <Editor
          draft={activeDraft}
          isDirty={isDirty}
          khiproEnabled={khiproEnabled}
          khiproSuggestions={khiproSuggestions}
          onContentChange={(next) => {
            updateActive({ content: next })
            setIsDirty(true)
          }}
          onTitleChange={(next) => {
            updateActive({ title: next })
            setIsDirty(true)
          }}
        />
      </div>

      <MobileDrafts
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        drafts={drafts}
        activeId={activeId}
        onSelect={selectDraft}
        onCreate={createDraft}
        onRequestDelete={setPendingDelete}
      />

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => { if (!open) setPendingDelete(null) }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">এই খসড়াটি মুছবেন?</AlertDialogTitle>
            <AlertDialogDescription>
              “{pendingDelete?.title || 'শিরোনামহীন'}” স্থায়ীভাবে মুছে যাবে। এটি আর ফেরানো যাবে না।
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>বাতিল</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (pendingDelete) deleteDraft(pendingDelete.id)
                setPendingDelete(null)
              }}
            >
              মুছে ফেলুন
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
