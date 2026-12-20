// localStorage persistence for reviews written on this device and helpful votes.
// Reads are validated so stale or hand-edited data can't break the page.
import type { FunnelStage, StageReview } from '../types/focusLens'

const REVIEWS_KEY = 'focus-lens:reviews:v1'
const UPVOTES_KEY = 'focus-lens:upvotes:v1'
const TRACKED_KEY = 'focus-lens:tracked-roles:v1'
const SAVED_JOBS_KEY = 'focus-lens:saved-jobs:v1'

const STAGES: FunnelStage[] = ['applied', 'oa', 'technical', 'offer']
const COHORTS = ['yourSchool', 'firstTimeInterns']

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as unknown) : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or blocked (private mode): the app keeps working in memory.
  }
}

const isRating = (n: unknown) => typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 5

function isReview(v: unknown): v is StageReview {
  if (typeof v !== 'object' || v === null) return false
  const r = v as Record<string, unknown>
  return (
    typeof r.id === 'string' &&
    typeof r.roleId === 'string' &&
    STAGES.includes(r.stage as FunnelStage) &&
    Array.isArray(r.cohorts) &&
    r.cohorts.every((c) => COHORTS.includes(c as string)) &&
    typeof r.term === 'string' &&
    isRating(r.processClarity) &&
    isRating(r.prepRelevance) &&
    typeof r.replyDays === 'number' &&
    r.replyDays >= 0 &&
    typeof r.body === 'string' &&
    typeof r.upvotes === 'number'
  )
}

export function loadLocalReviews(): StageReview[] {
  const v = read(REVIEWS_KEY)
  return Array.isArray(v) ? v.filter(isReview).map((r) => ({ ...r, local: true })) : []
}

export function saveLocalReviews(reviews: StageReview[]) {
  write(REVIEWS_KEY, reviews)
}

export function loadUpvotes(): Set<string> {
  const v = read(UPVOTES_KEY)
  return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
}

export function saveUpvotes(ids: Set<string>) {
  write(UPVOTES_KEY, [...ids])
}

function readStrings(key: string): string[] | null {
  const v = read(key)
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : null
}

/** Tracked Focus Lens role ids, or null if never saved (use the defaults). */
export function loadTrackedRoles(known: string[]): string[] | null {
  const ids = readStrings(TRACKED_KEY)
  return ids ? [...new Set(ids.filter((id) => known.includes(id)))] : null
}

export function saveTrackedRoles(ids: string[]) {
  write(TRACKED_KEY, ids)
}

export function loadSavedJobs(): Set<string> {
  return new Set(readStrings(SAVED_JOBS_KEY) ?? [])
}

export function saveSavedJobs(ids: Set<string>) {
  write(SAVED_JOBS_KEY, [...ids])
}

export function clearDemoStorage() {
  try {
    localStorage.removeItem(REVIEWS_KEY)
    localStorage.removeItem(UPVOTES_KEY)
    localStorage.removeItem(TRACKED_KEY)
    localStorage.removeItem(SAVED_JOBS_KEY)
  } catch {
    // ignore
  }
}
