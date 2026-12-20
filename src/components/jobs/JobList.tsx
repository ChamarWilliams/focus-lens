import { Bookmark, SearchX } from 'lucide-react'
import type { DesirabilityResult, TargetRole } from '../../types/focusLens'
import type { JobListing, JobSort } from '../../types/jobs'
import { monogram, monogramColor } from '../../utils/format'
import { jobLocation, postedLabel } from '../../utils/jobs'
import { LowDataBadge, TierBadge } from '../focusLens/TierBadge'
import { Dropdown, DropdownOption } from '../ui/Dropdown'

const SORT_LABELS: Record<JobSort, string> = {
  relevant: 'Most relevant',
  focusLens: 'Focus Lens match',
}

export function CompanyMark({ company, size = 36 }: { company: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-lg font-bold text-white"
      style={{ backgroundColor: monogramColor(company), width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {monogram(company)}
    </span>
  )
}

export function MatchPill({ result }: { result: DesirabilityResult }) {
  if (result.status !== 'ok') return <LowDataBadge />
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="text-[12px] font-semibold tabular-nums text-ink">{result.score}%</span>
      <TierBadge tier={result.tier} />
    </span>
  )
}

interface JobListProps {
  jobs: JobListing[]
  total: number
  roleOf: (job: JobListing) => TargetRole
  readoutOf: (job: JobListing) => DesirabilityResult
  selectedId: string
  onSelect: (id: string) => void
  saved: Set<string>
  onToggleSaved: (id: string) => void
  sort: JobSort
  onSort: (s: JobSort) => void
  emptyText: string
  onClear?: () => void
}

export function JobList({
  jobs,
  total,
  roleOf,
  readoutOf,
  selectedId,
  onSelect,
  saved,
  onToggleSaved,
  sort,
  onSort,
  emptyText,
  onClear,
}: JobListProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2.5 text-[12px] text-ink-3">
        <span aria-live="polite">
          {jobs.length === total ? `${total} jobs` : `${jobs.length} of ${total} jobs`}
        </span>
        <span className="flex items-center gap-1">
          Sort by
          <Dropdown
            label={SORT_LABELS[sort]}
            align="right"
            triggerClassName="flex items-center gap-1 rounded-md px-1.5 py-1 text-[12px] font-medium text-ink hover:bg-subtle"
          >
            {(close) => (
              <div role="menu" aria-label="Sort jobs">
                {(Object.keys(SORT_LABELS) as JobSort[]).map((s) => (
                  <DropdownOption key={s} selected={sort === s} onSelect={() => (onSort(s), close())}>
                    {SORT_LABELS[s]}
                  </DropdownOption>
                ))}
              </div>
            )}
          </Dropdown>
        </span>
      </div>

      {jobs.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-12 text-center">
          <SearchX size={28} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
          <p className="mt-3 text-[14px] font-medium">{emptyText}</p>
          {onClear && (
            <button type="button" onClick={onClear} className="mt-2 text-[13px] font-medium text-link hover:underline">
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <ul className="flex-1 space-y-2 overflow-y-auto p-3" aria-label="Job results">
          {jobs.map((job) => {
            const role = roleOf(job)
            const active = job.id === selectedId
            const isSaved = saved.has(job.id)
            return (
              <li key={job.id} className="relative">
                <button
                  type="button"
                  aria-current={active ? 'true' : undefined}
                  onClick={() => onSelect(job.id)}
                  className={`flex w-full gap-3 rounded-lg p-3 pr-10 text-left ${
                    active ? 'border-[1.5px] border-ink bg-page' : 'border-[1.5px] border-transparent hover:bg-subtle'
                  }`}
                >
                  <CompanyMark company={role.company} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] text-ink-2">{role.company}</span>
                    <span className="block text-[14px] font-semibold leading-snug">{role.title}</span>
                    <span className="mt-0.5 block text-[12px] text-ink-2">
                      {job.pay} · {job.type}
                    </span>
                    <span className="block text-[12px] text-ink-3">
                      {jobLocation(job, role)} · {postedLabel(job.postedDaysAgo)}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5">
                      <span className="text-[11px] text-ink-3">Focus Lens</span>
                      <MatchPill result={readoutOf(job)} />
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={isSaved}
                  aria-label={isSaved ? `Unsave ${role.title}` : `Save ${role.title}`}
                  onClick={() => onToggleSaved(job.id)}
                  className="absolute right-2 top-2.5 rounded-md p-1.5 text-ink-2 hover:bg-chip"
                >
                  <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
