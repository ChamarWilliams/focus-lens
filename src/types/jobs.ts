import type { CohortId } from './focusLens'

export type JobType = 'Internship' | 'Full-time' | 'Part-time'
export type WorkMode = 'Onsite' | 'Remote' | 'Hybrid'

/** One requirement the detail pane checks against the student's profile. */
export type Qualification =
  | { kind: 'degree'; label: string; levels: string[] }
  | { kind: 'gradYear'; label: string; from: number; to: number }
  | { kind: 'major'; label: string; areas: string[] }
  | { kind: 'skill'; label: string; skill: string }

export interface JobListing {
  id: string
  /** The TargetRole this listing is scored against (company, title, location, term live there). */
  roleId: string
  industry: string
  pay: string
  paid: boolean
  type: JobType
  workMode: WorkMode
  dates: string
  postedDaysAgo: number
  applyBy: string
  applicants: number
  noExperience: boolean
  onCampus: boolean
  workAuth: string
  description: string[]
  offers: string[]
  qualifications: Qualification[]
}

export type JobSort = 'relevant' | 'focusLens'

export interface JobFilters {
  query: string
  location: string | null
  jobType: JobType | null
  paidOnly: boolean
  remoteFriendly: boolean
  trackedOnly: boolean
  shortcuts: JobShortcut[]
}

export type JobShortcut = 'noExperience' | 'under10' | 'summer2027' | 'onCampus'

export type { CohortId }
