import { useMemo } from 'react'
import { mockFocusContext } from '../../data/mockTargetRoles'
import type { TargetRole } from '../../types/focusLens'
import type { JobListing } from '../../types/jobs'
import type { DemoState, StudentProfile } from '../../types/profile'
import { buildFocusPlan, COHORT_LABELS, roleMedianReplyDays } from '../../utils/desirability'
import { filterJobs, hasActiveFilters, jobLocation, sortJobs } from '../../utils/jobs'
import type { FocusLensState } from '../focusLens/useFocusLensState'
import { FocusLensQuickCard } from './FocusLensQuickCard'
import { JobDetail } from './JobDetail'
import { JobFilterBar } from './JobFilterBar'
import { JobList } from './JobList'
import type { JobsState } from './useJobsState'

interface JobsPageProps {
  js: JobsState
  fl: FocusLensState
  profile: StudentProfile
  demoState: DemoState
  onRetry: () => void
  onOpenFocusLens: (roleId: string) => void
  onOpenProfile: () => void
}

export function JobsPage({ js, fl, profile, demoState, onRetry, onOpenFocusLens, onOpenProfile }: JobsPageProps) {
  const roleById = useMemo(() => new Map(fl.allRoles.map((r) => [r.id, r])), [fl.allRoles])
  const roleOf = (job: JobListing): TargetRole => roleById.get(job.roleId)!
  const readoutOf = (job: JobListing) => fl.readout(profile, roleOf(job))

  const locations = useMemo(
    () => [...new Set(js.jobs.map((j) => jobLocation(j, roleById.get(j.roleId)!)))].sort((a, b) => a.localeCompare(b)),
    [js.jobs, roleById],
  )

  const pool = js.tab === 'saved' ? js.jobs.filter((j) => js.saved.has(j.id)) : js.jobs
  const filtered = filterJobs(pool, roleOf, js.filters, fl.isTracked)
  const visible = sortJobs(filtered, js.sort, (job) => {
    const r = readoutOf(job)
    return r.status === 'ok' ? r.score : null
  })
  const selected = visible.find((j) => j.id === js.selectedId) ?? visible[0] ?? null

  if (demoState === 'loading') return <JobsSkeleton />
  if (demoState === 'error') return <JobsError onRetry={onRetry} />

  const emptyText =
    js.tab === 'saved' && pool.length === 0
      ? 'No saved jobs yet. Use the bookmark on any job to save it.'
      : 'No jobs match these filters'

  let detail = null
  if (selected) {
    const role = roleOf(selected)
    const result = fl.readout(profile, role)
    const gaps = result.status === 'ok' ? buildFocusPlan(profile, mockFocusContext, role, fl.cohortId).slice(0, 2) : []
    const tracked = fl.isTracked(role.id)
    detail = (
      <JobDetail
        key={selected.id}
        job={selected}
        role={role}
        profile={profile}
        saved={js.saved.has(selected.id)}
        onToggleSaved={() => js.toggleSaved(selected.id)}
        tracked={tracked}
        onToggleTracked={() => (tracked ? fl.untrack(role.id) : fl.track(role.id))}
        onUpdateProfile={onOpenProfile}
        onBack={() => js.setShowDetailOnMobile(false)}
        quickCard={
          <FocusLensQuickCard
            result={result}
            gaps={gaps}
            medianReplyDays={result.status === 'ok' ? roleMedianReplyDays(fl.reviews, role, fl.cohortId) : null}
            cohortLabel={COHORT_LABELS[fl.cohortId]}
            tracked={tracked}
            onOpen={() => onOpenFocusLens(role.id)}
          />
        }
      />
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <JobFilterBar js={js} locations={locations} />
      <div className="flex min-h-0 flex-1">
        <div
          className={`w-full shrink-0 border-line lg:block lg:w-[320px] lg:border-r ${js.showDetailOnMobile ? 'hidden' : 'block'}`}
        >
          <div className="lg:sticky lg:top-9 lg:h-[calc(100vh-2.25rem)]">
            <JobList
              jobs={visible}
              total={pool.length}
              roleOf={roleOf}
              readoutOf={readoutOf}
              selectedId={selected?.id ?? ''}
              onSelect={(id) => {
                js.setSelectedId(id)
                js.setShowDetailOnMobile(true)
                window.scrollTo({ top: 0 })
              }}
              saved={js.saved}
              onToggleSaved={js.toggleSaved}
              sort={js.sort}
              onSort={js.setSort}
              emptyText={emptyText}
              onClear={hasActiveFilters(js.filters) ? js.clearFilters : undefined}
            />
          </div>
        </div>
        <div className={`min-w-0 flex-1 lg:block ${js.showDetailOnMobile ? 'block' : 'hidden'}`}>
          {detail ?? (
            <p className="px-6 py-16 text-center text-[13px] text-ink-3">Pick a job to see the details.</p>
          )}
        </div>
      </div>
    </div>
  )
}

function JobsSkeleton() {
  return (
    <div className="flex flex-1" aria-busy="true" aria-label="Loading jobs">
      <div className="w-full space-y-3 p-4 lg:w-[320px] lg:border-r lg:border-line">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex gap-3 rounded-lg p-3">
            <div className="size-9 animate-pulse rounded-lg bg-chip" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-24 animate-pulse rounded bg-chip" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-chip" />
              <div className="h-3 w-3/5 animate-pulse rounded bg-chip" />
            </div>
          </div>
        ))}
      </div>
      <div className="hidden flex-1 space-y-4 px-8 py-8 lg:block">
        <div className="h-6 w-2/3 animate-pulse rounded bg-chip" />
        <div className="h-3 w-1/3 animate-pulse rounded bg-chip" />
        <div className="h-24 w-full animate-pulse rounded-lg bg-chip" />
        <div className="h-32 w-full animate-pulse rounded-lg bg-chip" />
      </div>
    </div>
  )
}

function JobsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center px-5 py-16 text-center" role="alert">
      <p className="text-[16px] font-semibold">We couldn’t load jobs</p>
      <p className="mt-2 text-[13px] text-ink-2">Check your connection and try again.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-md bg-ink px-3 py-1.5 text-[13px] font-medium text-white hover:bg-ink/90"
      >
        Try again
      </button>
    </div>
  )
}
