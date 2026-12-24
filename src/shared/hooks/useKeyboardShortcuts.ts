import { useEffect } from 'react'

interface Options {
  onSave: () => void
  onNewDraft: () => void
}

/** Ctrl/Cmd+S marks the doc saved; Ctrl/Cmd+N starts a new draft. */
export function useKeyboardShortcuts({ onSave, onNewDraft }: Options) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      if (!mod) return
      const key = e.key.toLowerCase()
      if (key === 's') {
        e.preventDefault()
        onSave()
      } else if (key === 'n') {
        e.preventDefault()
        onNewDraft()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onSave, onNewDraft])
}
