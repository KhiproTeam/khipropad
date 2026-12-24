import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Draft } from '@/features/drafts/types'
import { loadDrafts, makeDraft, saveDrafts } from '@/features/drafts/storage'

const SAVE_DELAY_MS = 800

export function useDrafts() {
  const [drafts, setDrafts] = useState<Draft[]>(loadDrafts)
  const [activeId, setActiveId] = useState<string | null>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (drafts.length > 0 && !activeId) {
      setActiveId(drafts[0]!.id)
    }
    if (drafts.length === 0) {
      const initial = makeDraft('খসড়া ১')
      setDrafts([initial])
      setActiveId(initial.id)
    }
  }, [drafts, activeId])

  const activeDraft = useMemo(
    () => drafts.find((d) => d.id === activeId) ?? null,
    [drafts, activeId]
  )

  const schedulePersist = useCallback((next: Draft[]) => {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => saveDrafts(next), SAVE_DELAY_MS)
  }, [])

  useEffect(() => {
    if (drafts.length > 0) schedulePersist(drafts)
  }, [drafts, schedulePersist])

  useEffect(() => {
    const flush = () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current)
        saveTimer.current = null
      }
      saveDrafts(drafts)
    }
    window.addEventListener('beforeunload', flush)
    return () => window.removeEventListener('beforeunload', flush)
  }, [drafts])

  const updateActive = useCallback((patch: Partial<Pick<Draft, 'title' | 'content'>>) => {
    setDrafts((prev) => prev.map((d) =>
      d.id === activeId
        ? { ...d, ...patch, lastModified: new Date().toISOString() }
        : d
    ))
  }, [activeId])

  const createDraft = useCallback(() => {
    const draft = makeDraft(`খসড়া ${drafts.length + 1}`)
    setDrafts((prev) => [...prev, draft])
    setActiveId(draft.id)
    return draft.id
  }, [drafts.length])

  const deleteDraft = useCallback((id: string) => {
    setDrafts((prev) => {
      if (prev.length <= 1) return prev
      const idx = prev.findIndex((d) => d.id === id)
      if (idx === -1) return prev
      const next = prev.filter((d) => d.id !== id)
      if (id === activeId) {
        const fallback = next[idx] ?? next[idx - 1] ?? null
        if (fallback) setActiveId(fallback.id)
      }
      return next
    })
  }, [activeId])

  const selectDraft = useCallback((id: string) => {
    setActiveId(id)
  }, [])

  return {
    drafts,
    activeDraft,
    activeId,
    updateActive,
    createDraft,
    deleteDraft,
    selectDraft,
  }
}
