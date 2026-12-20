import { useCallback, useEffect, useMemo, useState } from 'react'
import { mockStageReviews, mockTargetRoles } from '../../data/mockTargetRoles'
import type { CohortId, FunnelStage, StageReview } from '../../types/focusLens'
import { clearDemoStorage, loadLocalReviews, loadUpvotes, saveLocalReviews, saveUpvotes } from '../../utils/storage'

export function useFocusLensState() {
  const [roleId, setRoleId] = useState(mockTargetRoles[0]!.id)
  const [cohortId, setCohortId] = useState<CohortId>('allHires')
  const [stage, setStage] = useState<FunnelStage>('applied')
  const [checked, setChecked] = useState<Set<string>>(() => new Set())
  const [localReviews, setLocalReviews] = useState<StageReview[]>(loadLocalReviews)
  const [upvoted, setUpvoted] = useState<Set<string>>(loadUpvotes)

  useEffect(() => saveLocalReviews(localReviews), [localReviews])
  useEffect(() => saveUpvotes(upvoted), [upvoted])

  const reviews = useMemo(() => [...localReviews, ...mockStageReviews], [localReviews])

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
    setRoleId(mockTargetRoles[0]!.id)
  }, [])

  return {
    roles: mockTargetRoles,
    roleId,
    setRoleId,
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
