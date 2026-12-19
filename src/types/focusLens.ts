import type { ProjectItem } from './profile'

/** Which slice of anonymized past applicants a readout is computed from. */
export type CohortId = 'allHires' | 'yourSchool' | 'firstTimeInterns'

export type SignalKey = 'skills' | 'experience' | 'classYear' | 'timing'

export type FunnelStage = 'applied' | 'oa' | 'technical' | 'offer'

export type DesirabilityTier = 'Top Contender' | 'Competitive' | 'Stretch'

export type FocusItemKind = 'learn' | 'build' | 'highlight'

/** Weeks between a posting opening and the application being sent. */
export type TimingBucket = 'weeks1to2' | 'weeks3to4' | 'weeks5to6' | 'week7plus'

/** A project/experience pattern common among past hires. */
export interface ExperienceSignal {
  id: string
  label: string
  /** Matched case-insensitively against work and project text. */
  keywords: string[]
  /** Also satisfied by any work entry whose type is Internship. */
  matchesInternship?: boolean
  /** The project a student could build to close this gap. */
  build?: { name: string; description: string }
}

export interface CohortStats {
  /** Past applicants in this slice. Below MIN_COHORT_SIZE nothing is shown. */
  funnel: Record<FunnelStage, number>
  /** Share of past hires with each skill, aligned with TargetRole.skills. */
  skillShare: number[]
  /** Share of past hires showing each signal, aligned with TargetRole.experienceSignals. */
  experienceShare: number[]
  /** Share of past hires by graduation year. */
  classYearShare: Record<number, number>
  /** Share of past hires by how soon they applied. */
  timingShare: Record<TimingBucket, number>
}

export interface TargetRole {
  id: string
  company: string
  title: string
  location: string
  term: string
  /** Skills past hires listed, most common first. */
  skills: string[]
  /** Words in a profile that show a skill the student hasn't listed yet. */
  skillEvidence?: Record<string, string[]>
  experienceSignals: ExperienceSignal[]
  cohorts: Record<CohortId, CohortStats>
}

/** Everything the engine needs about the student beyond the editable profile. */
export interface FocusContext {
  graduationYear: number
  /** Planned weeks after a posting opens before applying. */
  plannedApplyWeek: number
}

export interface StageReview {
  id: string
  roleId: string
  /** Furthest stage the reviewer verifiably reached. */
  stage: FunnelStage
  /** Cohorts the reviewer belongs to (allHires is implied). */
  cohorts: Exclude<CohortId, 'allHires'>[]
  term: string
  /** 1–5 */
  processClarity: number
  /** 1–5 */
  prepRelevance: number
  replyDays: number
  body: string
  upvotes: number
  /** Written on this device through "Share your experience". */
  local?: boolean
}

export interface SignalBreakdown {
  key: SignalKey
  label: string
  /** 0–100 for this signal alone. */
  score: number
  /** Share of the overall score, 0–1. */
  weight: number
  /** score × weight, rounded to one decimal. */
  points: number
  detail: string
}

export type DesirabilityResult =
  | {
      status: 'ok'
      applicants: number
      score: number
      tier: DesirabilityTier
      signals: SignalBreakdown[]
    }
  | { status: 'insufficientData'; applicants: number; minimum: number }

export interface FocusPlanItem {
  id: string
  kind: FocusItemKind
  signal: SignalKey
  title: string
  detail: string
  /** Points the overall score gains from this item alone. */
  impact: number
  /** What "Add to mock profile" changes. */
  apply: { addSkills?: string[]; addProject?: ProjectItem }
}

export interface ProjectedScore {
  current: number
  projected: number
  delta: number
  currentTier: DesirabilityTier
  projectedTier: DesirabilityTier
}

export interface StageAggregate {
  stage: FunnelStage
  /** Past applicants who reached this stage. */
  reached: number
  /** Share of the previous stage that reached this one; null for Applied. */
  conversion: number | null
  reviewCount: number
  avgProcessClarity: number | null
  avgPrepRelevance: number | null
  medianReplyDays: number | null
}
