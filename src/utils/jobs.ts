// Pure helpers for the Jobs page: filtering, sorting and matching a listing's
// requirements against the student's profile.
import type { FocusContext, TargetRole } from '../types/focusLens'
import type { JobFilters, JobListing, JobShortcut, JobSort, Qualification } from '../types/jobs'
import type { StudentProfile } from '../types/profile'
import { hasSkill } from './desirability'

export const EMPTY_FILTERS: JobFilters = {
  query: '',
  location: null,
  jobType: null,
  paidOnly: false,
  remoteFriendly: false,
  trackedOnly: false,
  shortcuts: [],
}

export const SHORTCUT_LABELS: Record<JobShortcut, string> = {
  noExperience: 'No experience required',
  under10: 'Under 10 applicants',
  summer2027: 'Summer 2027 internships',
  onCampus: 'On campus',
}

export function hasActiveFilters(f: JobFilters): boolean {
  return (
    f.query.trim() !== '' ||
    f.location !== null ||
    f.jobType !== null ||
    f.paidOnly ||
    f.remoteFriendly ||
    f.trackedOnly ||
    f.shortcuts.length > 0
  )
}

/** "Remote" when the job is remote, otherwise the role's city. */
export function jobLocation(job: JobListing, role: TargetRole): string {
  return job.workMode === 'Remote' ? 'Remote' : role.location
}

function matchesShortcut(job: JobListing, role: TargetRole, s: JobShortcut): boolean {
  switch (s) {
    case 'noExperience':
      return job.noExperience
    case 'under10':
      return job.applicants < 10
    case 'summer2027':
      return job.type === 'Internship' && role.term === 'Summer 2027'
    case 'onCampus':
      return job.onCampus
  }
}

export function filterJobs(
  jobs: JobListing[],
  roleOf: (job: JobListing) => TargetRole,
  f: JobFilters,
  isTracked: (roleId: string) => boolean,
): JobListing[] {
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean)
  return jobs.filter((job) => {
    const role = roleOf(job)
    const text = [role.title, role.company, job.industry, job.type, job.workMode, role.location, ...job.description]
      .join(' ')
      .toLowerCase()
    if (words.some((w) => !text.includes(w))) return false
    if (f.location !== null && jobLocation(job, role) !== f.location) return false
    if (f.jobType !== null && job.type !== f.jobType) return false
    if (f.paidOnly && !job.paid) return false
    if (f.remoteFriendly && job.workMode === 'Onsite') return false
    if (f.trackedOnly && !isTracked(job.roleId)) return false
    return f.shortcuts.every((s) => matchesShortcut(job, role, s))
  })
}

/**
 * "relevant" keeps the listing order. "focusLens" sorts by score, highest
 * first, with roles that can't be scored (low data) at the bottom.
 */
export function sortJobs(jobs: JobListing[], sort: JobSort, scoreOf: (job: JobListing) => number | null): JobListing[] {
  if (sort === 'relevant') return jobs
  return jobs
    .map((job, i) => ({ job, i, score: scoreOf(job) }))
    .sort((a, b) => {
      if (a.score === null && b.score === null) return a.i - b.i
      if (a.score === null) return 1
      if (b.score === null) return -1
      return b.score - a.score || a.i - b.i
    })
    .map((x) => x.job)
}

export function qualificationMet(profile: StudentProfile, ctx: FocusContext, q: Qualification): boolean {
  switch (q.kind) {
    case 'degree':
      return profile.education.some((e) => q.levels.includes(e.level))
    case 'gradYear':
      return ctx.graduationYear >= q.from && ctx.graduationYear <= q.to
    case 'major':
      return profile.education.some((e) => q.areas.some((a) => a.toLowerCase() === e.area.toLowerCase()))
    case 'skill':
      return hasSkill(profile, q.skill)
  }
}

export function postedLabel(days: number): string {
  if (days <= 0) return 'Today'
  if (days === 1) return '1 day ago'
  if (days < 7) return `${days} days ago`
  const weeks = Math.round(days / 7)
  return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`
}
