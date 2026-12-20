// Target roles for the Focus Lens tab. Company names are real; every number,
// cohort and review below is invented for this prototype.
import type { CohortStats, FocusContext, StageReview, TargetRole } from '../types/focusLens'

/** The invented student's details that the profile itself doesn't hold. */
export const mockFocusContext: FocusContext = {
  graduationYear: 2027,
  plannedApplyWeek: 4,
}

function cohort(
  funnel: [applied: number, oa: number, technical: number, offer: number],
  skillShare: number[],
  experienceShare: number[],
  classYearShare: Record<number, number>,
  timing: [weeks1to2: number, weeks3to4: number, weeks5to6: number, week7plus: number],
): CohortStats {
  return {
    funnel: { applied: funnel[0], oa: funnel[1], technical: funnel[2], offer: funnel[3] },
    skillShare,
    experienceShare,
    classYearShare,
    timingShare: { weeks1to2: timing[0], weeks3to4: timing[1], weeks5to6: timing[2], week7plus: timing[3] },
  }
}

export const mockTargetRoles: TargetRole[] = [
  {
    id: 'stripe-data-eng',
    company: 'Stripe',
    title: 'Data Engineering Intern',
    location: 'Seattle, WA',
    term: 'Summer 2027',
    skills: ['Python', 'SQL', 'Airflow', 'Docker', 'Apache Spark', 'dbt', 'AWS', 'Unit testing'],
    experienceSignals: [
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
      { id: 'pipeline', label: 'Built or ran a data pipeline', keywords: ['pipeline', 'ingestion', 'etl', 'dag'] },
      { id: 'quality', label: 'Data-quality checks or tests', keywords: ['data-quality', 'data quality', 'assertion', 'flag drifting'] },
      {
        id: 'streaming',
        label: 'Worked with streaming data',
        keywords: ['kafka', 'streaming', 'real-time', 'event stream'],
        build: {
          name: 'Live transit event stream',
          description:
            'Streams public transit arrival events through Kafka into PostgreSQL with late-event handling and a real-time delay chart.',
        },
      },
    ],
    cohorts: {
      allHires: cohort([184, 61, 22, 9], [0.95, 0.9, 0.7, 0.6, 0.55, 0.5, 0.45, 0.4], [0.6, 0.8, 0.5, 0.35], { 2026: 0.45, 2027: 0.4, 2028: 0.15 }, [0.55, 0.3, 0.1, 0.05]),
      yourSchool: cohort([31, 12, 5, 2], [1, 0.95, 0.6, 0.55, 0.4, 0.35, 0.5, 0.45], [0.5, 0.75, 0.6, 0.25], { 2026: 0.5, 2027: 0.5 }, [0.5, 0.35, 0.15, 0]),
      firstTimeInterns: cohort([96, 30, 10, 4], [0.9, 0.85, 0.55, 0.6, 0.4, 0.35, 0.3, 0.5], [0, 0.75, 0.55, 0.2], { 2026: 0.25, 2027: 0.55, 2028: 0.2 }, [0.6, 0.3, 0.1, 0]),
    },
  },
  {
    id: 'spotify-analytics-eng',
    company: 'Spotify',
    title: 'Analytics Engineer Intern',
    location: 'New York, NY',
    term: 'Summer 2027',
    skills: ['SQL', 'Python', 'dbt', 'Data modeling', 'Data visualization', 'Statistics', 'Git', 'Looker'],
    skillEvidence: { 'Data modeling': ['schema', 'data model'] },
    experienceSignals: [
      { id: 'dashboard', label: 'Shipped a dashboard people used', keywords: ['dashboard', 'charts', 'reporting'] },
      { id: 'stakeholders', label: 'Worked with non-technical teammates', keywords: ['tutor', 'workshop', 'volunteer', 'food bank'] },
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
      {
        id: 'experiment',
        label: 'Analyzed an A/B test or experiment',
        keywords: ['a/b', 'experiment', 'hypothesis'],
        build: {
          name: 'Study-habit experiment',
          description:
            'Ran a two-week A/B test of reminder timing with 60 classmates, modeled the results in dbt and wrote up the effect size and caveats.',
        },
      },
    ],
    cohorts: {
      allHires: cohort([142, 58, 25, 11], [0.98, 0.8, 0.75, 0.6, 0.7, 0.55, 0.5, 0.35], [0.7, 0.55, 0.55, 0.4], { 2026: 0.4, 2027: 0.45, 2028: 0.15 }, [0.45, 0.35, 0.15, 0.05]),
      yourSchool: cohort([22, 9, 4, 2], [1, 0.85, 0.6, 0.55, 0.75, 0.6, 0.55, 0.25], [0.75, 0.6, 0.45, 0.3], { 2026: 0.35, 2027: 0.5, 2028: 0.15 }, [0.5, 0.4, 0.1, 0]),
      firstTimeInterns: cohort([77, 30, 12, 5], [0.95, 0.75, 0.6, 0.5, 0.75, 0.6, 0.45, 0.3], [0.65, 0.6, 0, 0.35], { 2026: 0.3, 2027: 0.5, 2028: 0.2 }, [0.5, 0.3, 0.15, 0.05]),
    },
  },
  {
    id: 'pinterest-ml',
    company: 'Pinterest',
    title: 'Machine Learning Intern',
    location: 'San Francisco, CA',
    term: 'Summer 2027',
    skills: ['Python', 'Machine learning', 'PyTorch', 'Statistics', 'SQL', 'scikit-learn', 'Deep learning', 'Apache Spark'],
    skillEvidence: { 'Machine learning': ['machine learning'] },
    experienceSignals: [
      {
        id: 'trained-model',
        label: 'Trained and evaluated a model end to end',
        keywords: ['trained', 'classifier', 'recommendation', 'model evaluation'],
        build: {
          name: 'Campus event recommender',
          description:
            'Trained and evaluated a PyTorch recommendation model on two years of anonymized event RSVPs, with offline precision@k and a baseline comparison.',
        },
      },
      { id: 'research', label: 'Research experience', keywords: ['research'] },
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
      {
        id: 'competition',
        label: 'Published work or competition result',
        keywords: ['kaggle', 'competition', 'paper', 'published'],
        build: {
          name: 'Kaggle tabular competition entry',
          description: 'Placed in the top 15% of a Kaggle tabular competition; published the notebook with feature ablations.',
        },
      },
    ],
    cohorts: {
      allHires: cohort([231, 64, 19, 7], [1, 0.95, 0.95, 0.6, 0.55, 0.6, 0.9, 0.5], [0.95, 0.55, 0.5, 0.5], { 2026: 0.6, 2027: 0.25, 2028: 0.15 }, [0.6, 0.3, 0.1, 0]),
      yourSchool: cohort([18, 5, 2, 1], [1, 0.9, 0.75, 0.85, 0.75, 0.7, 0.5, 0.3], [0.85, 0.8, 0.4, 0.3], { 2026: 0.6, 2027: 0.4 }, [0.55, 0.35, 0.1, 0]),
      firstTimeInterns: cohort([118, 31, 8, 3], [1, 0.9, 0.8, 0.75, 0.65, 0.7, 0.55, 0.25], [0.9, 0.7, 0, 0.5], { 2026: 0.45, 2027: 0.4, 2028: 0.15 }, [0.65, 0.25, 0.1, 0]),
    },
  },
  {
    id: 'datadog-swe-data',
    company: 'Datadog',
    title: 'Software Engineer Intern, Data Platform',
    location: 'Boston, MA',
    term: 'Summer 2027',
    skills: ['Python', 'Go', 'Linux', 'Docker', 'SQL', 'Kubernetes', 'Unit testing', 'Kafka'],
    experienceSignals: [
      { id: 'open-source', label: 'Maintains or contributes to open source', keywords: ['open-source', 'open source', 'maintainer', 'library'] },
      { id: 'reliability', label: 'Added monitoring, retries or alerting', keywords: ['alerting', 'monitoring', 'retry', 'on-call'] },
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
      {
        id: 'distributed',
        label: 'Built something distributed or concurrent',
        keywords: ['distributed', 'concurrent', 'queue', 'goroutine'],
        build: {
          name: 'Distributed log shipper',
          description: 'A small Go service that tails logs on several hosts, batches them through a queue and retries on failure, with load tests.',
        },
      },
    ],
    cohorts: {
      allHires: cohort([167, 70, 28, 12], [0.9, 0.7, 0.8, 0.75, 0.65, 0.5, 0.6, 0.35], [0.55, 0.45, 0.6, 0.4], { 2026: 0.4, 2027: 0.45, 2028: 0.15 }, [0.5, 0.35, 0.1, 0.05]),
      yourSchool: cohort([19, 8, 3, 2], [0.95, 0.55, 0.85, 0.8, 0.7, 0.4, 0.65, 0.3], [0.5, 0.5, 0.55, 0.35], { 2026: 0.3, 2027: 0.6, 2028: 0.1 }, [0.55, 0.35, 0.1, 0]),
      firstTimeInterns: cohort([84, 33, 12, 5], [0.85, 0.65, 0.8, 0.7, 0.6, 0.45, 0.6, 0.3], [0.6, 0.4, 0, 0.35], { 2026: 0.3, 2027: 0.5, 2028: 0.2 }, [0.55, 0.3, 0.15, 0]),
    },
  },
  {
    // Deliberately below the privacy threshold in every cohort.
    id: 'zillow-ds',
    company: 'Zillow',
    title: 'Data Science Intern, Housing Economics',
    location: 'Seattle, WA',
    term: 'Summer 2027',
    skills: ['Python', 'SQL', 'Statistics', 'R', 'pandas', 'Data visualization'],
    experienceSignals: [
      { id: 'econ', label: 'Economics or housing-data project', keywords: ['housing', 'econometric', 'regression'] },
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
    ],
    cohorts: {
      allHires: cohort([12, 5, 2, 1], [1, 0.9, 0.9, 0.6, 0.8, 0.7], [0.6, 0.5], { 2026: 0.6, 2027: 0.4 }, [0.6, 0.4, 0, 0]),
      yourSchool: cohort([2, 1, 0, 0], [1, 1, 1, 0.5, 1, 0.5], [0.5, 0.5], { 2027: 1 }, [1, 0, 0, 0]),
      firstTimeInterns: cohort([7, 3, 1, 0], [1, 0.85, 0.85, 0.55, 0.7, 0.7], [0.55, 0], { 2026: 0.5, 2027: 0.5 }, [0.6, 0.4, 0, 0]),
    },
  },
]

/**
 * Roles that have job listings but aren't tracked in Focus Lens until the
 * student adds them from the Jobs page.
 */
export const extraTargetRoles: TargetRole[] = [
  {
    id: 'duolingo-ds',
    company: 'Duolingo',
    title: 'Data Science Intern, Learning',
    location: 'Pittsburgh, PA',
    term: 'Summer 2027',
    skills: ['Python', 'SQL', 'Statistics', 'pandas', 'A/B testing', 'R', 'Data visualization', 'Causal inference'],
    skillEvidence: { 'A/B testing': ['a/b test', 'experiment'] },
    experienceSignals: [
      { id: 'analysis', label: 'Turned data into a decision someone made', keywords: ['dashboard', 'report', 'insight', 'analysis'] },
      { id: 'education', label: 'Education or tutoring experience', keywords: ['tutor', 'teaching', 'workshop', 'mentor'] },
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
      {
        id: 'experiment',
        label: 'Designed or analyzed an experiment',
        keywords: ['a/b', 'experiment', 'hypothesis', 'randomized'],
        build: {
          name: 'Flashcard spacing experiment',
          description:
            'Randomized 80 classmates into two review schedules for three weeks, pre-registered the metric, and reported the effect with confidence intervals.',
        },
      },
    ],
    cohorts: {
      allHires: cohort([126, 47, 18, 8], [1, 0.9, 0.85, 0.7, 0.6, 0.45, 0.55, 0.35], [0.7, 0.45, 0.55, 0.6], { 2026: 0.45, 2027: 0.4, 2028: 0.15 }, [0.5, 0.35, 0.1, 0.05]),
      yourSchool: cohort([20, 8, 3, 1], [1, 0.95, 0.8, 0.75, 0.55, 0.4, 0.6, 0.3], [0.75, 0.6, 0.45, 0.5], { 2026: 0.4, 2027: 0.5, 2028: 0.1 }, [0.55, 0.35, 0.1, 0]),
      firstTimeInterns: cohort([64, 23, 8, 3], [0.95, 0.9, 0.8, 0.7, 0.55, 0.4, 0.5, 0.3], [0.65, 0.55, 0, 0.55], { 2026: 0.35, 2027: 0.45, 2028: 0.2 }, [0.55, 0.3, 0.15, 0]),
    },
  },
  {
    id: 'figma-product-analytics',
    company: 'Figma',
    title: 'Product Analytics Intern',
    location: 'San Francisco, CA',
    term: 'Summer 2027',
    skills: ['SQL', 'Python', 'Data visualization', 'Statistics', 'Product sense', 'dbt', 'Looker', 'Git'],
    experienceSignals: [
      { id: 'dashboard', label: 'Shipped a dashboard people used', keywords: ['dashboard', 'charts', 'reporting'] },
      { id: 'product', label: 'Worked on a product with real users', keywords: ['users', 'app', 'launched', 'shipped'] },
      { id: 'internship', label: 'A previous internship', keywords: [], matchesInternship: true },
      {
        id: 'metrics',
        label: 'Defined a product metric and tracked it',
        keywords: ['metric', 'retention', 'funnel', 'activation'],
        build: {
          name: 'Course-planner retention funnel',
          description:
            'Instrumented the class course-planner app, defined weekly active planners as the north-star metric, and built a retention funnel in SQL.',
        },
      },
    ],
    cohorts: {
      allHires: cohort([98, 38, 15, 6], [0.98, 0.75, 0.8, 0.6, 0.55, 0.4, 0.35, 0.45], [0.65, 0.7, 0.5, 0.55], { 2026: 0.5, 2027: 0.35, 2028: 0.15 }, [0.6, 0.3, 0.1, 0]),
      yourSchool: cohort([16, 6, 2, 1], [1, 0.8, 0.75, 0.55, 0.5, 0.35, 0.3, 0.5], [0.6, 0.75, 0.4, 0.5], { 2026: 0.45, 2027: 0.45, 2028: 0.1 }, [0.55, 0.35, 0.1, 0]),
      firstTimeInterns: cohort([51, 19, 7, 3], [0.95, 0.7, 0.75, 0.55, 0.6, 0.35, 0.3, 0.4], [0.6, 0.75, 0, 0.5], { 2026: 0.35, 2027: 0.45, 2028: 0.2 }, [0.6, 0.3, 0.1, 0]),
    },
  },
  {
    // An invented on-campus job with too few past applicants to score.
    id: 'ridgecrest-library-data',
    company: 'Ridgecrest State Libraries',
    title: 'Student Data Assistant',
    location: 'Tacoma, WA',
    term: 'Winter 2027',
    skills: ['Excel', 'SQL', 'Data visualization', 'Python'],
    experienceSignals: [
      { id: 'campus', label: 'An on-campus job', keywords: ['tutor', 'lab', 'library', 'campus'] },
    ],
    cohorts: {
      allHires: cohort([9, 4, 3, 2], [0.9, 0.6, 0.5, 0.4], [0.7], { 2027: 0.6, 2028: 0.4 }, [0.7, 0.3, 0, 0]),
      yourSchool: cohort([9, 4, 3, 2], [0.9, 0.6, 0.5, 0.4], [0.7], { 2027: 0.6, 2028: 0.4 }, [0.7, 0.3, 0, 0]),
      firstTimeInterns: cohort([5, 2, 2, 1], [0.9, 0.5, 0.5, 0.3], [0.6], { 2027: 0.6, 2028: 0.4 }, [0.8, 0.2, 0, 0]),
    },
  },
]

/** Every role that can be scored: tracked by default first, then the extras. */
export const allTargetRoles: TargetRole[] = [...mockTargetRoles, ...extraTargetRoles]

/** Roles tracked in Focus Lens before the student changes anything. */
export const DEFAULT_TRACKED_ROLE_IDS = mockTargetRoles.map((r) => r.id)

/** Invented, stage-verified reviews from past applicants. */
export const mockStageReviews: StageReview[] = [
  // Stripe
  { id: 'rv-s1', roleId: 'stripe-data-eng', stage: 'oa', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 4, prepRelevance: 4, replyDays: 9, upvotes: 21, body: 'Two SQL questions and one Python data-cleaning task in 90 minutes. Practicing window functions paid off more than LeetCode did.' },
  { id: 'rv-s2', roleId: 'stripe-data-eng', stage: 'technical', cohorts: ['yourSchool'], term: 'Summer 2026', processClarity: 5, prepRelevance: 4, replyDays: 6, upvotes: 17, body: 'One pairing session on designing an idempotent backfill. They cared about how I’d test it and what I’d alert on, not just the code.' },
  { id: 'rv-s3', roleId: 'stripe-data-eng', stage: 'offer', cohorts: [], term: 'Summer 2026', processClarity: 4, prepRelevance: 5, replyDays: 4, upvotes: 12, body: 'Final round included a short project deep-dive. Be ready to explain one pipeline you built, including what broke and how you found out.' },
  { id: 'rv-s4', roleId: 'stripe-data-eng', stage: 'applied', cohorts: ['firstTimeInterns', 'yourSchool'], term: 'Summer 2026', processClarity: 3, prepRelevance: 3, replyDays: 18, upvotes: 8, body: 'Applied in week five and heard back almost three weeks later. Classmates who applied in the first week got OAs much sooner.' },
  { id: 'rv-s5', roleId: 'stripe-data-eng', stage: 'technical', cohorts: ['firstTimeInterns'], term: 'Summer 2025', processClarity: 4, prepRelevance: 3, replyDays: 8, upvotes: 6, body: 'Spark came up as a follow-up question. Knowing the basics of partitioning would have helped me.' },
  // Spotify
  { id: 'rv-p1', roleId: 'spotify-analytics-eng', stage: 'oa', cohorts: ['yourSchool'], term: 'Summer 2026', processClarity: 4, prepRelevance: 5, replyDays: 7, upvotes: 19, body: 'Take-home: model a small listening-events dataset into tables and answer three questions. Clear naming and tests mattered.' },
  { id: 'rv-p2', roleId: 'spotify-analytics-eng', stage: 'technical', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 4, prepRelevance: 4, replyDays: 5, upvotes: 14, body: 'Live SQL plus a conversation about a metric that moved unexpectedly. Walk through your reasoning out loud.' },
  { id: 'rv-p3', roleId: 'spotify-analytics-eng', stage: 'offer', cohorts: ['yourSchool', 'firstTimeInterns'], term: 'Summer 2026', processClarity: 5, prepRelevance: 4, replyDays: 3, upvotes: 11, body: 'They asked how I’d explain a dashboard to someone non-technical. My tutoring stories helped here.' },
  { id: 'rv-p4', roleId: 'spotify-analytics-eng', stage: 'applied', cohorts: [], term: 'Summer 2025', processClarity: 3, prepRelevance: 3, replyDays: 14, upvotes: 4, body: 'Recruiter screen was short and friendly. They asked which dbt features I’d used, so list it if you have it.' },
  // Pinterest
  { id: 'rv-m1', roleId: 'pinterest-ml', stage: 'oa', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 3, prepRelevance: 4, replyDays: 10, upvotes: 16, body: 'Coding OA plus ML multiple-choice on evaluation metrics and overfitting. Review precision/recall trade-offs.' },
  { id: 'rv-m2', roleId: 'pinterest-ml', stage: 'technical', cohorts: ['yourSchool'], term: 'Summer 2026', processClarity: 4, prepRelevance: 5, replyDays: 7, upvotes: 13, body: 'ML design round on ranking. Having trained even a small recommender end to end gave me concrete things to say.' },
  { id: 'rv-m3', roleId: 'pinterest-ml', stage: 'offer', cohorts: [], term: 'Summer 2025', processClarity: 4, prepRelevance: 4, replyDays: 5, upvotes: 9, body: 'Research background came up a lot. Be ready to describe a result that didn’t work and what you tried next.' },
  { id: 'rv-m4', roleId: 'pinterest-ml', stage: 'applied', cohorts: ['firstTimeInterns', 'yourSchool'], term: 'Summer 2026', processClarity: 2, prepRelevance: 3, replyDays: 21, upvotes: 5, body: 'Took three weeks to hear anything. Most people I know who got OAs listed PyTorch projects on their profile.' },
  // Datadog
  { id: 'rv-d1', roleId: 'datadog-swe-data', stage: 'oa', cohorts: ['yourSchool', 'firstTimeInterns'], term: 'Summer 2026', processClarity: 5, prepRelevance: 4, replyDays: 6, upvotes: 18, body: 'Two algorithm questions, medium difficulty, 70 minutes. Language choice was flexible.' },
  { id: 'rv-d2', roleId: 'datadog-swe-data', stage: 'technical', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 4, prepRelevance: 4, replyDays: 5, upvotes: 12, body: 'System design-lite: buffer and ship metrics from many hosts. Talking through retries and back-pressure went well.' },
  { id: 'rv-d3', roleId: 'datadog-swe-data', stage: 'offer', cohorts: [], term: 'Summer 2026', processClarity: 4, prepRelevance: 5, replyDays: 3, upvotes: 10, body: 'Open-source work was a big conversation starter. Bring a PR you’re proud of.' },
  { id: 'rv-d4', roleId: 'datadog-swe-data', stage: 'applied', cohorts: ['yourSchool'], term: 'Summer 2025', processClarity: 3, prepRelevance: 3, replyDays: 12, upvotes: 3, body: 'Recruiter asked about Go experience early. Python is fine but they like seeing some Go.' },
  // Duolingo
  { id: 'rv-u1', roleId: 'duolingo-ds', stage: 'oa', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 4, prepRelevance: 5, replyDays: 8, upvotes: 15, body: 'Stats-heavy OA: interpret a messy experiment readout and spot the peeking problem. Brushing up on power analysis helped a lot.' },
  { id: 'rv-u2', roleId: 'duolingo-ds', stage: 'technical', cohorts: ['yourSchool'], term: 'Summer 2026', processClarity: 4, prepRelevance: 4, replyDays: 6, upvotes: 9, body: 'Case interview on why a lesson-completion metric dropped. They wanted a structured list of hypotheses before any SQL.' },
  { id: 'rv-u3', roleId: 'duolingo-ds', stage: 'offer', cohorts: [], term: 'Summer 2025', processClarity: 5, prepRelevance: 4, replyDays: 4, upvotes: 7, body: 'Final chat was mostly about a past project. Explaining a result I got wrong, and how I caught it, landed better than the wins.' },
  // Figma
  { id: 'rv-f1', roleId: 'figma-product-analytics', stage: 'oa', cohorts: ['yourSchool', 'firstTimeInterns'], term: 'Summer 2026', processClarity: 4, prepRelevance: 4, replyDays: 9, upvotes: 11, body: 'SQL take-home on a made-up activation funnel, about two hours. Clear instructions; they said readable queries matter more than clever ones.' },
  { id: 'rv-f2', roleId: 'figma-product-analytics', stage: 'technical', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 3, prepRelevance: 4, replyDays: 7, upvotes: 6, body: 'Product-sense round: pick a metric for a new feature and defend it. Practicing out loud with a friend was the best prep I did.' },
  // Zillow (too few applicants to show)
  { id: 'rv-z1', roleId: 'zillow-ds', stage: 'technical', cohorts: ['firstTimeInterns'], term: 'Summer 2026', processClarity: 4, prepRelevance: 4, replyDays: 8, upvotes: 2, body: 'Regression case study on home prices; explain your assumptions.' },
]
