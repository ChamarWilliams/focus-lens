import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadLocalReviews, loadSavedJobs, loadTrackedRoles, loadUpvotes, saveLocalReviews } from './storage'

function memoryStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    clear: () => data.clear(),
  }
}

const valid = {
  id: 'r1',
  roleId: 'stripe-data-eng',
  stage: 'oa',
  cohorts: ['yourSchool'],
  term: 'Summer 2026',
  processClarity: 4,
  prepRelevance: 3,
  replyDays: 7,
  body: 'A long enough review body for the test.',
  upvotes: 0,
}

beforeEach(() => vi.stubGlobal('localStorage', memoryStorage()))
afterEach(() => vi.unstubAllGlobals())

describe('malformed localStorage', () => {
  it.each(['{not json', '"a string"', '42', 'null', '{"id":"r1"}'])('ignores %s instead of throwing', (raw) => {
    for (const key of ['focus-lens:reviews:v1', 'focus-lens:upvotes:v1', 'focus-lens:tracked-roles:v1', 'focus-lens:saved-jobs:v1']) {
      localStorage.setItem(key, raw)
    }
    expect(loadLocalReviews()).toEqual([])
    expect(loadUpvotes()).toEqual(new Set())
    expect(loadTrackedRoles(['stripe-data-eng'])).toBeNull()
    expect(loadSavedJobs()).toEqual(new Set())
  })

  it('keeps valid reviews and drops invalid ones', () => {
    const bad = [{ ...valid, id: 'r2', processClarity: 9 }, { ...valid, id: 'r3', stage: 'final' }, { ...valid, id: 'r4', cohorts: ['nope'] }, null, 'x']
    localStorage.setItem('focus-lens:reviews:v1', JSON.stringify([valid, ...bad]))
    expect(loadLocalReviews().map((r) => r.id)).toEqual(['r1'])
    expect(loadLocalReviews()[0]!.local).toBe(true)
  })

  it('drops unknown and duplicate tracked role ids, and non-string ids', () => {
    localStorage.setItem('focus-lens:tracked-roles:v1', JSON.stringify(['stripe-data-eng', 'gone', 7, 'stripe-data-eng']))
    expect(loadTrackedRoles(['stripe-data-eng'])).toEqual(['stripe-data-eng'])
    localStorage.setItem('focus-lens:upvotes:v1', JSON.stringify(['a', 1, null]))
    expect(loadUpvotes()).toEqual(new Set(['a']))
  })

  it('survives storage that throws on every call', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {
        throw new Error('quota')
      },
    })
    expect(loadLocalReviews()).toEqual([])
    expect(loadTrackedRoles(['stripe-data-eng'])).toBeNull()
    expect(() => saveLocalReviews([])).not.toThrow()
  })
})
