import type { Draft } from '@/features/drafts/types'

const STORAGE_KEY = 'bn-editor-drafts'

export function loadDrafts(): Draft[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((d): d is Draft =>
      typeof d?.id === 'string' &&
      typeof d?.title === 'string' &&
      typeof d?.content === 'string' &&
      typeof d?.createdAt === 'string' &&
      typeof d?.lastModified === 'string'
    )
  } catch {
    return []
  }
}

export function saveDrafts(drafts: Draft[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts))
  } catch (e) {
    console.error('খসড়া সংরক্ষণে সমস্যা হয়েছে:', e)
  }
}

export function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function makeDraft(title: string): Draft {
  const now = new Date().toISOString()
  return {
    id: createId(),
    title,
    content: '',
    createdAt: now,
    lastModified: now,
  }
}
