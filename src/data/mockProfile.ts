// Every person, school, project and employer below is invented for this
// prototype. None of it describes a real student.
import type { ProfileViewer, StudentProfile, Suggestion } from '../types/profile'
import { range } from '../utils/format'

export const mockProfile: StudentProfile = {
  name: 'Nadia Velasquez',
  pronouns: 'she/her',
  followers: 3,
  following: 7,
  headline: 'CS @ Ridgecrest State ’27 | Data & ML Engineering | Python, TypeScript, SQL',
  location: 'Tacoma, WA',
  photoUrl: null,
  photoZoom: 1,
  profileUrl: 'https://focus-lens.example/u/nadia-velasquez',
  links: [
    { id: 'l1', label: 'LinkedIn', url: 'https://www.linkedin.com/in/example-nadia-v' },
    { id: 'l2', label: 'GitHub', url: 'https://github.com/example-nadia-v' },
    { id: 'l3', label: 'Portfolio', url: 'https://nadia-v.example.dev', description: 'Project write-ups and demos' },
  ],
  badges: [
    { label: 'Hackathon finalist', tone: 'accent' },
    { label: 'Peer mentor', tone: 'mint' },
  ],
  lookingFor: {
    jobTypes: ['Internship'],
    roles: ['Data Engineer Intern', 'Analytics Engineer Intern', 'Machine Learning Intern'],
    industries: ['Analytics & Data', 'Internet & Software'],
    locations: ['Seattle, WA'],
  },
  about:
    'Computer science junior at Ridgecrest State focused on data engineering and applied machine learning. ' +
    'I like building tools that make messy data easy to trust: TideTrack, a dashboard that cleans and charts ' +
    'local water-quality readings; Shelfwise, a barcode-scanning pantry app for my campus food bank; and a ' +
    'small library for testing data pipelines. I also tutor intro Python for first-year students. Looking for ' +
    'Summer 2027 data engineering or ML internships.',
  skills: [
    'Python',
    'SQL',
    'TypeScript',
    'React',
    'pandas',
    'PostgreSQL',
    'Airflow',
    'Docker',
    'Git',
    'scikit-learn',
    'Data visualization',
    'REST APIs',
    'Unit testing',
    'Linux',
    'FastAPI',
    'Statistics',
  ],
  work: [
    {
      id: 'w1',
      title: 'Data Engineering Intern',
      org: 'Northfork Analytics',
      type: 'Internship',
      location: 'Seattle, WA',
      range: range(6, 2026, [9, 2026]),
      description:
        'Rebuilt three nightly ingestion jobs as Airflow DAGs with retry and alerting, cutting failed loads from ' +
        'about weekly to zero over the summer. Wrote data-quality checks that caught a duplicated vendor feed ' +
        'before it reached reporting.',
    },
    {
      id: 'w2',
      title: 'Undergraduate Research Assistant',
      org: 'Ridgecrest State Coastal Lab',
      type: 'Part-time',
      location: 'Tacoma, WA',
      range: range(1, 2026, 'present'),
      description:
        'Clean and merge sensor exports from six field stations into one PostgreSQL schema. Built a small ' +
        'Python package the lab now uses to flag drifting sensors.',
    },
    {
      id: 'w3',
      title: 'Python Tutor',
      org: 'Ridgecrest State Learning Commons',
      type: 'Part-time',
      location: 'Tacoma, WA',
      range: range(9, 2025, 'present'),
      description:
        'Run weekly drop-in sessions for intro programming. Wrote practice sets on loops, dictionaries and ' +
        'debugging that the course now links from its syllabus.',
    },
    {
      id: 'w4',
      title: 'Barista',
      org: 'Harbor Bean Coffee',
      type: 'Part-time',
      location: 'Tacoma, WA',
      range: range(5, 2023, [8, 2025]),
      description:
        'Trained four new hires and kept the morning rush moving. Built the shop a shared spreadsheet for weekly ' +
        'inventory counts.',
    },
  ],
  education: [
    {
      id: 'e1',
      school: 'Ridgecrest State University',
      level: 'Bachelor’s',
      area: 'Computer Science',
      range: range(8, 2025, 'present'),
      description: 'School of Computing and Data Science · Junior',
      primary: true,
    },
    {
      id: 'e2',
      school: 'Puget Bay Community College',
      level: 'Associate’s',
      area: 'Computer Science',
      range: range(9, 2023, [6, 2025]),
      description: '',
      primary: false,
    },
  ],
  courses: [
    { id: 'c1', name: 'Data Structures', code: 'CSC 2210', assistant: false },
    { id: 'c2', name: 'Database Systems', code: 'CSC 3420', assistant: false },
    { id: 'c3', name: 'Intro to Programming in Python', code: 'CSC 1110', assistant: true },
  ],
  organizations: [
    {
      id: 'o1',
      name: 'Ridgecrest Data Science Club',
      position: 'Workshop lead',
      location: 'Tacoma, WA',
      range: range(9, 2025, 'present'),
      description: 'Plan and teach monthly hands-on workshops on pandas, SQL and dashboards for 30–40 members.',
    },
  ],
  projects: [
    {
      id: 'p1',
      name: 'TideTrack',
      role: 'Developer',
      range: range(1, 2026, 'present'),
      description:
        'Dashboard that pulls public water-quality readings, cleans gaps and outliers, and charts trends by beach. ' +
        'Built with Python, FastAPI and React; deployed on a free tier with a nightly refresh job.',
      url: 'https://tidetrack-demo.example.app',
      thumbnail: 'chart',
    },
    {
      id: 'p2',
      name: 'Shelfwise',
      role: 'Developer',
      range: range(10, 2025, [12, 2025]),
      description:
        'Barcode-scanning pantry inventory app for the campus food bank. Volunteers scan donations in and out, ' +
        'and the app suggests restocks from two years of logs.',
      url: '',
      thumbnail: 'map',
    },
    {
      id: 'p3',
      name: 'pipecheck',
      role: 'Maintainer',
      range: range(3, 2026, 'present'),
      description:
        'Tiny open-source library for writing readable assertions about pandas DataFrames in data-pipeline tests.',
      url: 'https://github.com/example-nadia-v/pipecheck',
      thumbnail: 'terminal',
    },
    {
      id: 'p4',
      name: 'Course Planner',
      role: 'Team project',
      range: range(9, 2025, [12, 2025]),
      description:
        'Four-person class project that turns a degree audit into a semester-by-semester plan. I owned the ' +
        'prerequisite graph and the scheduling algorithm.',
      url: '',
    },
  ],
  languages: [
    { id: 'g1', name: 'English', proficiency: 'Native or bilingual' },
    { id: 'g2', name: 'Spanish', proficiency: 'Full professional' },
  ],
}

export const peopleYouMightKnow: Suggestion[] = [
  { name: 'Theo Marchetti', initials: 'TM', subtitle: 'Ridgecrest Alum · Computer Science' },
  { name: 'Amara Osei', initials: 'AO', subtitle: 'Ridgecrest Alum · Data Science' },
  { name: 'Felix Brandt', initials: 'FB', subtitle: 'Ridgecrest Alum · Computer Science' },
  { name: 'Lena Park', initials: 'LP', subtitle: 'Ridgecrest ’27 · Computer Science' },
  { name: 'Jonah Whitaker', initials: 'JW', subtitle: 'Ridgecrest ’28 · Statistics' },
]

export const profileViewers: ProfileViewer[] = [
  { label: 'Recruiter at a data infrastructure company', detail: 'Seattle, WA', when: '2 days ago' },
  { label: 'Ridgecrest State student', detail: 'Computer Science ’26', when: '4 days ago' },
  { label: 'Hiring team at a health-tech startup', detail: 'Remote', when: '1 week ago' },
]
