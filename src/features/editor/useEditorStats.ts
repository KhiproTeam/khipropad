import { useMemo } from 'react'

export function useEditorStats(content: string) {
  return useMemo(() => {
    const trimmed = content.trim()
    const words = trimmed ? trimmed.split(/\s+/).length : 0
    const characters = content.length
    return { words, characters }
  }, [content])
}
