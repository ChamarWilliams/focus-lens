import { useCallback, useEffect, useState } from 'react'
import { mockJobs } from '../../data/mockJobs'
import type { JobFilters, JobShortcut, JobSort } from '../../types/jobs'
import { EMPTY_FILTERS } from '../../utils/jobs'
import { loadSavedJobs, saveSavedJobs } from '../../utils/storage'

export type JobsTab = 'search' | 'saved'

/** Jobs page state, kept in App so it survives a trip to the Profile and back. */
export function useJobsState() {
  const [tab, setTab] = useState<JobsTab>('search')
  const [filters, setFilters] = useState<JobFilters>(EMPTY_FILTERS)
  const [sort, setSort] = useState<JobSort>('relevant')
  const [selectedId, setSelectedId] = useState<string>(mockJobs[0]!.id)
  const [saved, setSaved] = useState<Set<string>>(loadSavedJobs)
  /** On small screens the list and the detail pane take turns. */
  const [showDetailOnMobile, setShowDetailOnMobile] = useState(false)

  useEffect(() => saveSavedJobs(saved), [saved])

  const patch = useCallback((p: Partial<JobFilters>) => setFilters((f) => ({ ...f, ...p })), [])
  const toggleShortcut = useCallback(
    (s: JobShortcut) =>
      setFilters((f) => ({ ...f, shortcuts: f.shortcuts.includes(s) ? f.shortcuts.filter((x) => x !== s) : [...f.shortcuts, s] })),
    [],
  )
  const clearFilters = useCallback(() => setFilters(EMPTY_FILTERS), [])
  const toggleSaved = useCallback(
    (id: string) =>
      setSaved((prev) => {
        const next = new Set(prev)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      }),
    [],
  )
  const resetSaved = useCallback(() => setSaved(new Set()), [])

  return {
    jobs: mockJobs,
    tab,
    setTab,
    filters,
    patch,
    toggleShortcut,
    clearFilters,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    saved,
    toggleSaved,
    resetSaved,
    showDetailOnMobile,
    setShowDetailOnMobile,
  }
}

export type JobsState = ReturnType<typeof useJobsState>
