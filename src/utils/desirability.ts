// Pure desirability engine: no React, no I/O. Every function takes plain data
// and returns new data, so it can be tested and reused anywhere.
import type {
  CohortId,
  CohortStats,
  DesirabilityResult,
  DesirabilityTier,
  FocusContext,
  FocusPlanItem,
  FunnelStage,
  ProjectedScore,
  SignalBreakdown,
  SignalKey,
  StageAggregate,
  StageReview,
  TargetRole,
  TimingBucket,
} from '../types/focusLens'
import type { StudentProfile } from '../types/profile'

/** Below this many past applicants in a cohort, nothing is computed or shown. */
export const MIN_COHORT_SIZE = 15

export const SIGNAL_WEIGHTS: Record<SignalKey, number> = {
  skills: 0.4,
  experience: 0.3,
  classYear: 0.15,
  timing: 0.15,
}

export const SIGNAL_LABELS: Record<SignalKey, string> = {
  skills: 'Skills',
  experience: 'Projects & experience',
  classYear: 'Class year',
  timing: 'Timing',
}

export const COHORT_LABELS: Record<CohortId, string> = {
  allHires: 'All past hires',
  yourSchool: 'Your school',
  firstTimeInterns: 'First-time interns',
}

export const FUNNEL_STAGES: FunnelStage[] = ['applied', 'oa', 'technical', 'offer']

export const STAGE_LABELS: Record<FunnelStage, string> = {
  applied: 'Applied',
  oa: 'OA',
  technical: 'Technical',
  offer: 'Offer',
}

export const TIMING_LABELS: Record<TimingBucket, string> = {
  weeks1to2: 'in the first 2 weeks',
  weeks3to4: 'in weeks 3–4',
  weeks5to6: 'in weeks 5–6',
  week7plus: 'after week 6',
}

// ---------------------------------------------------------------- helpers

const norm = (s: string) => s.trim().toLowerCase()
const round1 = (n: number) => Math.round(n * 10) / 10
const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0)
const pct = (share: number) => `${Math.round(share * 100)}%`

export function tierFor(score: number): DesirabilityTier {
  if (score >= 78) return 'Top Contender'
  if (score >= 58) return 'Competitive'
  return 'Stretch'
}

export function timingBucket(week: number): TimingBucket {
  if (week <= 2) return 'weeks1to2'
  if (week <= 4) return 'weeks3to4'
  if (week <= 6) return 'weeks5to6'
  return 'week7plus'
}

export function median(values: number[]): number | null {
  if (values.length === 0) return null
  const s = [...values].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2
}

export function hasSkill(profile: StudentProfile, skill: string): boolean {
  const target = norm(skill)
  return profile.skills.some((s) => norm(s) === target)
}

/** All free text in work and projects, lowercased, for keyword matching. */
export function experienceText(profile: StudentProfile): string {
  return [
    ...profile.work.flatMap((w) => [w.title, w.org, w.description]),
    ...profile.projects.flatMap((p) => [p.name, p.role, p.description]),
    ...profile.organizations.flatMap((o) => [o.name, o.position, o.description]),
  ]
    .join(' \n ')
    .toLowerCase()
}

function textForEvidence(profile: StudentProfile): string {
  return `${profile.about}\n${experienceText(profile)}`.toLowerCase()
}

export function matchesSignal(profile: StudentProfile, signal: TargetRole['experienceSignals'][number]): boolean {
  if (signal.matchesInternship && profile.work.some((w) => w.type === 'Internship')) return true
  const text = experienceText(profile)
  return signal.keywords.some((k) => text.includes(norm(k)))
}

function shareRatio(shares: Record<string | number, number>, key: string | number): number {
  const max = Math.max(0, ...Object.values(shares))
  return max > 0 ? (shares[key] ?? 0) / max : 0
}

export function cohortSize(role: TargetRole, cohortId: CohortId): number {
  return role.cohorts[cohortId].funnel.applied
}

export function meetsPrivacyThreshold(role: TargetRole, cohortId: CohortId): boolean {
  return cohortSize(role, cohortId) >= MIN_COHORT_SIZE
}

// ---------------------------------------------------------------- signals

function scoreSkills(profile: StudentProfile, role: TargetRole, c: CohortStats): SignalBreakdown {
  const total = sum(c.skillShare)
  const matched = role.skills.filter((s) => hasSkill(profile, s))
  const got = sum(role.skills.map((s, i) => (hasSkill(profile, s) ? (c.skillShare[i] ?? 0) : 0)))
  const score = total > 0 ? (got / total) * 100 : 0
  return signal(
    'skills',
    score,
    `You list ${matched.length} of the ${role.skills.length} skills past hires most often had, weighted by how common each one was.`,
  )
}

function scoreExperience(profile: StudentProfile, role: TargetRole, c: CohortStats): SignalBreakdown {
  const signals = role.experienceSignals
  const total = sum(c.experienceShare)
  const matched = signals.filter((s) => matchesSignal(profile, s))
  const got = sum(signals.map((s, i) => (matchesSignal(profile, s) ? (c.experienceShare[i] ?? 0) : 0)))
  // A cohort where no signal applies (all shares 0) shouldn't count against anyone.
  const score = total > 0 ? (got / total) * 100 : 100
  return signal(
    'experience',
    score,
    `Your work and projects show ${matched.length} of ${signals.length} patterns common among past hires.`,
  )
}

function scoreClassYear(ctx: FocusContext, c: CohortStats): SignalBreakdown {
  const share = c.classYearShare[ctx.graduationYear] ?? 0
  return signal(
    'classYear',
    shareRatio(c.classYearShare, ctx.graduationYear) * 100,
    `${pct(share)} of past hires were graduating in ${ctx.graduationYear}, like you.`,
  )
}

function scoreTiming(ctx: FocusContext, c: CohortStats): SignalBreakdown {
  const bucket = timingBucket(ctx.plannedApplyWeek)
  const best = (Object.keys(c.timingShare) as TimingBucket[]).reduce((a, b) => (c.timingShare[b] > c.timingShare[a] ? b : a))
  const detail =
    bucket === best
      ? `You plan to apply ${TIMING_LABELS[bucket]}, when most past hires applied.`
      : `${pct(c.timingShare[best])} of past hires applied ${TIMING_LABELS[best]}; you plan to apply ${TIMING_LABELS[bucket]}.`
  return signal('timing', shareRatio(c.timingShare, bucket) * 100, detail)
}

function signal(key: SignalKey, rawScore: number, detail: string): SignalBreakdown {
  const score = Math.round(Math.min(100, Math.max(0, rawScore)))
  const weight = SIGNAL_WEIGHTS[key]
  return { key, label: SIGNAL_LABELS[key], score, weight, points: round1(score * weight), detail }
}

// ---------------------------------------------------------------- readout

export function desirability(
  profile: StudentProfile,
  ctx: FocusContext,
  role: TargetRole,
  cohortId: CohortId,
): DesirabilityResult {
  const applicants = cohortSize(role, cohortId)
  if (applicants < MIN_COHORT_SIZE) return { status: 'insufficientData', applicants, minimum: MIN_COHORT_SIZE }
  const c = role.cohorts[cohortId]
  const signals = [
    scoreSkills(profile, role, c),
    scoreExperience(profile, role, c),
    scoreClassYear(ctx, c),
    scoreTiming(ctx, c),
  ]
  const score = Math.round(sum(signals.map((s) => s.score * s.weight)))
  return { status: 'ok', applicants, score, tier: tierFor(score), signals }
}

/** The overall score only; null below the privacy threshold. */
export function desirabilityScore(
  profile: StudentProfile,
  ctx: FocusContext,
  role: TargetRole,
  cohortId: CohortId,
): number | null {
  const r = desirability(profile, ctx, role, cohortId)
  return r.status === 'ok' ? r.score : null
}

// ---------------------------------------------------------------- focus plan

/** Returns a new profile with the items' skills and projects added. */
export function applyFocusItems(profile: StudentProfile, items: FocusPlanItem[]): StudentProfile {
  const added: string[] = []
  const projects = [...profile.projects]
  for (const item of items) {
    for (const s of item.apply.addSkills ?? []) {
      if (![...added, ...profile.skills].some((x) => norm(x) === norm(s))) added.push(s)
    }
    const p = item.apply.addProject
    if (p && !projects.some((x) => x.id === p.id)) projects.unshift(p)
  }
  // New skills go first so they're visible without expanding the Skills list.
  return { ...profile, skills: [...added, ...profile.skills], projects }
}

/** Gaps between the student and past hires, ranked by how many points each adds. */
export function buildFocusPlan(
  profile: StudentProfile,
  ctx: FocusContext,
  role: TargetRole,
  cohortId: CohortId,
  limit = 6,
): FocusPlanItem[] {
  const base = desirabilityScore(profile, ctx, role, cohortId)
  if (base === null) return []
  const c = role.cohorts[cohortId]
  const evidenceText = textForEvidence(profile)
  const candidates: Omit<FocusPlanItem, 'impact'>[] = []

  role.skills.forEach((skill, i) => {
    if (hasSkill(profile, skill)) return
    const share = c.skillShare[i] ?? 0
    if (share <= 0) return
    const evidence = role.skillEvidence?.[skill]?.some((k) => evidenceText.includes(norm(k)))
    candidates.push(
      evidence
        ? {
            id: `${role.id}:highlight:${skill}`,
            kind: 'highlight',
            signal: 'skills',
            title: `Add ${skill} to your skills`,
            detail: `Your profile already shows ${skill} work, but it isn’t in your skills list. ${pct(share)} of past hires listed it.`,
            apply: { addSkills: [skill] },
          }
        : {
            id: `${role.id}:learn:${skill}`,
            kind: 'learn',
            signal: 'skills',
            title: `Learn ${skill}`,
            detail: `${pct(share)} of past hires listed ${skill}.`,
            apply: { addSkills: [skill] },
          },
    )
  })

  role.experienceSignals.forEach((sig, i) => {
    if (!sig.build || matchesSignal(profile, sig)) return
    const share = c.experienceShare[i] ?? 0
    if (share <= 0) return
    candidates.push({
      id: `${role.id}:build:${sig.id}`,
      kind: 'build',
      signal: 'experience',
      title: `Build: ${sig.build.name}`,
      detail: `${sig.label} — ${pct(share)} of past hires had this. ${sig.build.description}`,
      apply: {
        addProject: {
          id: `focus-${role.id}-${sig.id}`,
          name: sig.build.name,
          role: 'Planned project',
          range: { start: { month: null, year: null }, end: { month: null, year: null }, current: false },
          description: sig.build.description,
          url: '',
        },
      },
    })
  })

  return candidates
    .map((item) => {
      const after = desirabilityScore(applyFocusItems(profile, [item as FocusPlanItem]), ctx, role, cohortId) ?? base
      return { ...item, impact: after - base }
    })
    .filter((item) => item.impact > 0)
    .sort((a, b) => b.impact - a.impact || a.title.localeCompare(b.title))
    .slice(0, limit)
}

/** Current vs. projected score if the checked What-If items were done. */
export function projectedScore(
  profile: StudentProfile,
  ctx: FocusContext,
  role: TargetRole,
  cohortId: CohortId,
  checked: FocusPlanItem[],
): ProjectedScore | null {
  const current = desirabilityScore(profile, ctx, role, cohortId)
  if (current === null) return null
  const projected = desirabilityScore(applyFocusItems(profile, checked), ctx, role, cohortId) ?? current
  return { current, projected, delta: projected - current, currentTier: tierFor(current), projectedTier: tierFor(projected) }
}

// ---------------------------------------------------------------- peer intel

export function reviewsFor(
  reviews: StageReview[],
  roleId: string,
  cohortId: CohortId,
  stage?: FunnelStage,
): StageReview[] {
  return reviews
    .filter(
      (r) =>
        r.roleId === roleId &&
        (cohortId === 'allHires' || r.cohorts.includes(cohortId)) &&
        (stage === undefined || r.stage === stage),
    )
    .sort((a, b) => b.upvotes - a.upvotes)
}

/** Funnel counts and review averages per stage; empty below the privacy threshold. */
export function stageAggregates(
  role: TargetRole,
  cohortId: CohortId,
  reviews: StageReview[],
): StageAggregate[] {
  if (!meetsPrivacyThreshold(role, cohortId)) return []
  const funnel = role.cohorts[cohortId].funnel
  return FUNNEL_STAGES.map((stage, i) => {
    const rs = reviewsFor(reviews, role.id, cohortId, stage)
    const prev = i > 0 ? funnel[FUNNEL_STAGES[i - 1]!] : null
    const avg = (pick: (r: StageReview) => number) => (rs.length ? round1(sum(rs.map(pick)) / rs.length) : null)
    return {
      stage,
      reached: funnel[stage],
      conversion: prev ? funnel[stage] / prev : null,
      reviewCount: rs.length,
      avgProcessClarity: avg((r) => r.processClarity),
      avgPrepRelevance: avg((r) => r.prepRelevance),
      medianReplyDays: median(rs.map((r) => r.replyDays)),
    }
  })
}

/** Median days to hear back across all of a role's reviews in a cohort; null without reviews. */
export function roleMedianReplyDays(reviews: StageReview[], role: TargetRole, cohortId: CohortId): number | null {
  if (!meetsPrivacyThreshold(role, cohortId)) return null
  return median(reviewsFor(reviews, role.id, cohortId).map((r) => r.replyDays))
}
