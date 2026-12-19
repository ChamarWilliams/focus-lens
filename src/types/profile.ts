export type DemoState = 'ready' | 'loading' | 'lowData' | 'error'

export type ProfileTab = 'overview' | 'posts' | 'viewers' | 'focusLens'

/** month is 1–12; either part may be unset. */
export interface MonthYear {
  month: number | null
  year: number | null
}

export interface DateRange {
  start: MonthYear
  end: MonthYear
  current: boolean
}

export type LinkKind = 'linkedin' | 'github' | 'web'

export interface ProfileLink {
  id: string
  label: string
  url: string
  description?: string
}

export interface ProfileBadge {
  label: string
  tone: 'accent' | 'mint'
}

export interface LookingFor {
  jobTypes: string[]
  roles: string[]
  industries: string[]
  locations: string[]
}

export interface WorkItem {
  id: string
  title: string
  org: string
  type: string
  location: string
  range: DateRange
  description: string
}

export interface EducationItem {
  id: string
  school: string
  level: string
  area: string
  range: DateRange
  description: string
  primary: boolean
}

export interface CourseItem {
  id: string
  name: string
  code: string
  assistant: boolean
}

export interface OrganizationItem {
  id: string
  name: string
  position: string
  location: string
  range: DateRange
  description: string
}

export interface ProjectItem {
  id: string
  name: string
  role: string
  range: DateRange
  description: string
  url: string
  thumbnail?: 'terminal' | 'chart' | 'map'
}

export type Proficiency = 'Elementary' | 'Limited working' | 'Professional working' | 'Full professional' | 'Native or bilingual'

export interface LanguageItem {
  id: string
  name: string
  proficiency: Proficiency
}

export interface StudentProfile {
  name: string
  pronouns: string
  followers: number
  following: number
  headline: string
  location: string
  photoUrl: string | null
  photoZoom: number
  profileUrl: string
  links: ProfileLink[]
  badges: ProfileBadge[]
  lookingFor: LookingFor
  about: string
  skills: string[]
  work: WorkItem[]
  education: EducationItem[]
  courses: CourseItem[]
  organizations: OrganizationItem[]
  projects: ProjectItem[]
  languages: LanguageItem[]
}

export interface Suggestion {
  name: string
  initials: string
  subtitle: string
}

export interface ProfileViewer {
  label: string
  detail: string
  when: string
}
