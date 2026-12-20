import { useCallback, useEffect, useMemo, useState } from 'react'
import { allTargetRoles, DEFAULT_TRACKED_ROLE_IDS, mockFocusContext, mockStageReviews } from '../../data/mockTargetRoles'
import type { CohortId, DesirabilityResult, FunnelStage, StageReview, TargetRole } from '../../types/focusLens'
import type { StudentProfile } from '../../types/profile'
import { cohortSize, desirability, MIN_COHORT_SIZE } from '../../utils/desirability'
import {
  clearDemoStorage,
  loadLocalReviews,
  loadTrackedRoles,
  loadUpvotes,
  saveLocalReviews,
  saveTrackedRoles,
  saveUpvotes,
} from '../../utils/storage'

const KNOWN_IDS = allTargetRoles.map((r) => r.id)

/**
 * Focus Lens state shared by the Jobs page and the Profile's Focus Lens tab.
 * `lowData` is the prototype bar's "Low Data" demo state: every readout then
 * behaves as if too few people had applied.
 */
export function useFocusLensState(lowData = false) {
  const [trackedIds, setTrackedIds] = useState<string[]>(() => loadTrackedRoles(KNOWN_IDS) ?? DEFAULT_TRACKED_ROLE_IDS)
  const [selectedId, setRoleId] = useState<string | null>(DEFAULT_TRACKED_ROLE_IDS[0] ?? null)
  const [cohortId, setCohortId] = useState<CohortId>('allHires')
  const [stage, setStage] = useState<FunnelStage>('applied')
  const [checked, setChecked] = useState<Set<string>>(() => new Set())
  const [localReviews, setLocalReviews] = useState<StageReview[]>(loadLocalReviews)
  const [upvoted, setUpvoted] = useState<Set<string>>(loadUpvotes)

  useEffect(() => saveLocalReviews(localReviews), [localReviews])
  useEffect(() => saveUpvotes(upvoted), [upvoted])
  useEffect(() => saveTrackedRoles(trackedIds), [trackedIds])

  const reviews = useMemo(() => [...localReviews, ...mockStageReviews], [localReviews])

  /** Tracked roles, in the order they were added. */
  const roles = useMemo(
    () => trackedIds.map((id) => allTargetRoles.find((r) => r.id === id)).filter((r): r is TargetRole => r !== undefined),
    [trackedIds],
  )
  // If the selected role was removed, fall back to the first tracked one.
  const activeRole = roles.find((r) => r.id === selectedId) ?? roles[0] ?? null
  const roleId = activeRole?.id ?? null

  const isTracked = useCallback((id: string) => trackedIds.includes(id), [trackedIds])
  const track = useCallback((id: string) => setTrackedIds((ids) => (ids.includes(id) ? ids : [...ids, id])), [])
  const untrack = useCallback((id: string) => setTrackedIds((ids) => ids.filter((x) => x !== id)), [])

  const readout = useCallback(
    (profile: StudentProfile, role: TargetRole): DesirabilityResult => {
      if (lowData) {
        // Demo only: simulate a sparse dataset for every role.
        return { status: 'insufficientData', applicants: Math.min(cohortSize(role, cohortId), MIN_COHORT_SIZE - 4), minimum: MIN_COHORT_SIZE }
      }
      return desirability(profile, mockFocusContext, role, cohortId)
    },
    [lowData, cohortId],
  )

  const toggleChecked = useCallback((id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const toggleUpvote = useCallback((id: string) => {
    setUpvoted((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const addReview = useCallback((review: StageReview) => setLocalReviews((rs) => [{ ...review, local: true }, ...rs]), [])

  const resetDemo = useCallback(() => {
    clearDemoStorage()
    setLocalReviews([])
    setUpvoted(new Set())
    setChecked(new Set())
    setStage('applied')
    setCohortId('allHires')
    setTrackedIds(DEFAULT_TRACKED_ROLE_IDS)
    setRoleId(DEFAULT_TRACKED_ROLE_IDS[0] ?? null)
  }, [])

  return {
    allRoles: allTargetRoles,
    roles,
    activeRole,
    roleId,
    setRoleId,
    isTracked,
    track,
    untrack,
    readout,
    cohortId,
    setCohortId,
    stage,
    setStage,
    checked,
    setChecked,
    toggleChecked,
    reviews,
    upvoted,
    toggleUpvote,
    addReview,
    resetDemo,
  }
}

export type FocusLensState = ReturnType<typeof useFocusLensState>
