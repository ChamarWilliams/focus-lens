import { describe, expect, it } from 'vitest'
import { mockProfile } from '../data/mockProfile'
import { allTargetRoles, mockFocusContext, mockStageReviews } from '../data/mockTargetRoles'
import type { CohortId, TargetRole } from '../types/focusLens'
import {
  applyFocusItems,
  buildFocusPlan,
  desirability,
  MIN_COHORT_SIZE,
  projectedScore,
  stageAggregates,
  tierFor,
} from './desirability'

const role = (id: string): TargetRole => allTargetRoles.find((r) => r.id === id)!
const COHORTS: CohortId[] = ['allHires', 'yourSchool', 'firstTimeInterns']

describe('tier cutoffs', () => {
  it.each([
    [100, 'Top Contender'],
    [78, 'Top Contender'],
    [77, 'Competitive'],
    [58, 'Competitive'],
    [57, 'Stretch'],
    [0, 'Stretch'],
  ])('%i → %s', (score, tier) => {
    expect(tierFor(score)).toBe(tier)
  })
})

describe('privacy gate (n < 15)', () => {
  it.each(COHORTS)('Zillow is held back in the %s cohort', (cohort) => {
    const zillow = role('zillow-ds')
    const r = desirability(mockProfile, mockFocusContext, zillow, cohort)
    expect(r.status).toBe('insufficientData')
    if (r.status === 'insufficientData') {
      expect(r.applicants).toBeLessThan(MIN_COHORT_SIZE)
      expect(r.minimum).toBe(MIN_COHORT_SIZE)
    }
    expect(buildFocusPlan(mockProfile, mockFocusContext, zillow, cohort)).toEqual([])
    expect(stageAggregates(zillow, cohort, mockStageReviews)).toEqual([])
    expect(projectedScore(mockProfile, mockFocusContext, zillow, cohort, [])).toBeNull()
  })

  it('scores a cohort that is exactly at the threshold', () => {
    const base = role('stripe-data-eng')
    const atThreshold: TargetRole = {
      ...base,
      cohorts: {
        ...base.cohorts,
        allHires: { ...base.cohorts.allHires, funnel: { ...base.cohorts.allHires.funnel, applied: MIN_COHORT_SIZE } },
      },
    }
    expect(desirability(mockProfile, mockFocusContext, atThreshold, 'allHires').status).toBe('ok')
    const below = { ...atThreshold.cohorts.allHires, funnel: { ...atThreshold.cohorts.allHires.funnel, applied: MIN_COHORT_SIZE - 1 } }
    expect(desirability(mockProfile, mockFocusContext, { ...atThreshold, cohorts: { ...atThreshold.cohorts, allHires: below } }, 'allHires').status).toBe(
      'insufficientData',
    )
  })

  it('every scored role stays within 0–100 with weights summing to 1', () => {
    for (const r of allTargetRoles) {
      for (const c of COHORTS) {
        const res = desirability(mockProfile, mockFocusContext, r, c)
        if (res.status !== 'ok') continue
        expect(res.score).toBeGreaterThanOrEqual(0)
        expect(res.score).toBeLessThanOrEqual(100)
        expect(res.signals.reduce((s, x) => s + x.weight, 0)).toBeCloseTo(1)
      }
    }
  })
})

describe('What-If math and immutability', () => {
  const stripe = role('stripe-data-eng')

  it('checked items raise the projected score without changing the profile', () => {
    const before = structuredClone(mockProfile)
    const plan = buildFocusPlan(mockProfile, mockFocusContext, stripe, 'allHires')
    expect(plan.length).toBeGreaterThan(1)

    const p = projectedScore(mockProfile, mockFocusContext, stripe, 'allHires', plan.slice(0, 2))!
    expect(p.projected).toBeGreaterThan(p.current)
    expect(p.delta).toBe(p.projected - p.current)
    expect(mockProfile).toEqual(before)
  })

  it('applying the items produces the projected score, in a new profile', () => {
    const before = structuredClone(mockProfile)
    const plan = buildFocusPlan(mockProfile, mockFocusContext, stripe, 'allHires')
    const items = plan.slice(0, 2)
    const applied = applyFocusItems(mockProfile, items)

    expect(applied).not.toBe(mockProfile)
    expect(mockProfile).toEqual(before)
    const r = desirability(applied, mockFocusContext, stripe, 'allHires')
    expect(r.status === 'ok' && r.score).toBe(projectedScore(mockProfile, mockFocusContext, stripe, 'allHires', items)!.projected)
  })

  it('plan items are ranked by impact and applying one twice adds nothing new', () => {
    const plan = buildFocusPlan(mockProfile, mockFocusContext, stripe, 'allHires')
    expect(plan.map((i) => i.impact)).toEqual([...plan.map((i) => i.impact)].sort((a, b) => b - a))
    const once = applyFocusItems(mockProfile, plan)
    const twice = applyFocusItems(once, plan)
    expect(twice.skills).toEqual(once.skills)
    expect(twice.projects).toEqual(once.projects)
  })
})
