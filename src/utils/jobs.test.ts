import { describe, expect, it } from 'vitest'
import { mockJobs } from '../data/mockJobs'
import { mockProfile } from '../data/mockProfile'
import { allTargetRoles, mockFocusContext } from '../data/mockTargetRoles'
import type { JobListing } from '../types/jobs'
import { desirabilityScore } from './desirability'
import { EMPTY_FILTERS, filterJobs, sortJobs } from './jobs'

const job = (id: string) => ({ id }) as JobListing
const roleOf = (j: JobListing) => allTargetRoles.find((r) => r.id === j.roleId)!

describe('Focus Lens match sorting', () => {
  it('orders by score, highest first, and pins unscored jobs to the bottom in listing order', () => {
    const jobs = ['a', 'low1', 'b', 'low2', 'c'].map(job)
    const scores: Record<string, number | null> = { a: 70, low1: null, b: 82, low2: null, c: 75 }
    const sorted = sortJobs(jobs, 'focusLens', (j) => scores[j.id]!)
    expect(sorted.map((j) => j.id)).toEqual(['b', 'c', 'a', 'low1', 'low2'])
  })

  it('keeps listing order for ties and for Most relevant', () => {
    const jobs = ['x', 'y', 'z'].map(job)
    expect(sortJobs(jobs, 'focusLens', () => 60).map((j) => j.id)).toEqual(['x', 'y', 'z'])
    expect(sortJobs(jobs, 'relevant', () => 60)).toBe(jobs)
  })

  it('puts both low-data mock jobs last with real scores', () => {
    const score = (j: JobListing) => desirabilityScore(mockProfile, mockFocusContext, roleOf(j), 'allHires')
    const sorted = sortJobs(mockJobs, 'focusLens', score).map(score)
    const firstNull = sorted.indexOf(null)
    expect(firstNull).toBe(sorted.length - 2)
    const scored = sorted.slice(0, firstNull) as number[]
    expect(scored).toEqual([...scored].sort((a, b) => b - a))
  })
})

describe('filters', () => {
  const run = (f: Partial<typeof EMPTY_FILTERS>) => filterJobs(mockJobs, roleOf, { ...EMPTY_FILTERS, ...f }, () => false)

  it('returns every job with no filters', () => {
    expect(run({})).toHaveLength(mockJobs.length)
  })

  it('applies shortcuts together', () => {
    expect(run({ shortcuts: ['under10'] }).every((j) => j.applicants < 10)).toBe(true)
    expect(run({ shortcuts: ['under10', 'onCampus'] }).map((j) => j.id)).toEqual(['job-ridgecrest-library-data'])
  })

  it('needs every search word to match', () => {
    expect(run({ query: 'stripe pipeline' }).map((j) => j.id)).toEqual(['job-stripe-data-eng'])
    expect(run({ query: 'stripe kubernetes-nonexistent' })).toEqual([])
  })
})
