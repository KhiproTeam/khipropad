import { useEffect, useState } from 'react'

export type SaveState = 'idle' | 'saving' | 'saved'

/** Reflects autosave progress: flips to "saving" on edits, settles to "saved". */
export function useSaveState(lastModified: string | undefined, isDirty: boolean): SaveState {
  const [state, setState] = useState<SaveState>('idle')

  useEffect(() => {
    if (!isDirty) return
    setState('saving')
    const t = setTimeout(() => setState('saved'), 600)
    return () => clearTimeout(t)
  }, [isDirty, lastModified])

  return state
}
