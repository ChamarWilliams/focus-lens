import { Briefcase, Building, CalendarRange, MapPin, Search, SlidersHorizontal, Sprout, Users, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { JobShortcut, JobType } from '../../types/jobs'
import { hasActiveFilters, SHORTCUT_LABELS } from '../../utils/jobs'
import { Dropdown, DropdownOption } from '../ui/Dropdown'
import type { JobsState } from './useJobsState'

const JOB_TYPES: JobType[] = ['Internship', 'Full-time', 'Part-time']

const SHORTCUT_ICONS: Record<JobShortcut, LucideIcon> = {
  noExperience: Sprout,
  under10: Users,
  summer2027: CalendarRange,
  onCampus: Building,
}

export function JobFilterBar({ js, locations }: { js: JobsState; locations: string[] }) {
  const f = js.filters
  const moreCount = [f.paidOnly, f.remoteFriendly, f.trackedOnly].filter(Boolean).length

  return (
    <div className="border-b border-line px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-0 flex-1 basis-full sm:basis-[260px] sm:flex-none">
          <span className="sr-only">Search jobs</span>
          <Search size={15} aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="search"
            value={f.query}
            onChange={(e) => js.patch({ query: e.target.value })}
            placeholder="Describe a job you want"
            className="w-full rounded-md border border-line-strong py-1.5 pl-8 pr-2.5 text-[13px] outline-none placeholder:text-ink-3 focus:border-ink"
          />
        </label>

        <Dropdown label={f.location ?? 'Location'} active={f.location !== null} icon={<MapPin size={14} aria-hidden="true" />}>
          {(close) => (
            <div role="menu" aria-label="Location">
              <DropdownOption selected={f.location === null} onSelect={() => (js.patch({ location: null }), close())}>
                Any location
              </DropdownOption>
              {locations.map((loc) => (
                <DropdownOption key={loc} selected={f.location === loc} onSelect={() => (js.patch({ location: loc }), close())}>
                  {loc}
                </DropdownOption>
              ))}
            </div>
          )}
        </Dropdown>

        <Dropdown label={f.jobType ?? 'Job type'} active={f.jobType !== null} icon={<Briefcase size={14} aria-hidden="true" />}>
          {(close) => (
            <div role="menu" aria-label="Job type">
              <DropdownOption selected={f.jobType === null} onSelect={() => (js.patch({ jobType: null }), close())}>
                Any type
              </DropdownOption>
              {JOB_TYPES.map((t) => (
                <DropdownOption key={t} selected={f.jobType === t} onSelect={() => (js.patch({ jobType: t }), close())}>
                  {t}
                </DropdownOption>
              ))}
            </div>
          )}
        </Dropdown>

        <Dropdown
          label={moreCount ? `Filters · ${moreCount}` : 'Filters'}
          active={moreCount > 0}
          icon={<SlidersHorizontal size={14} aria-hidden="true" />}
        >
          {() => (
            <div role="menu" aria-label="More filters">
              <DropdownOption role="menuitemcheckbox" selected={f.paidOnly} onSelect={() => js.patch({ paidOnly: !f.paidOnly })}>
                Paid only
              </DropdownOption>
              <DropdownOption
                role="menuitemcheckbox"
                selected={f.remoteFriendly}
                onSelect={() => js.patch({ remoteFriendly: !f.remoteFriendly })}
              >
                Remote or hybrid
              </DropdownOption>
              <DropdownOption role="menuitemcheckbox" selected={f.trackedOnly} onSelect={() => js.patch({ trackedOnly: !f.trackedOnly })}>
                In my Focus Lens
              </DropdownOption>
            </div>
          )}
        </Dropdown>

        {hasActiveFilters(f) && (
          <button
            type="button"
            onClick={js.clearFilters}
            className="ml-auto flex items-center gap-1 rounded-md px-2 py-1.5 text-[13px] font-medium text-ink hover:bg-subtle"
          >
            <X size={14} aria-hidden="true" /> Clear all
          </button>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="shrink-0 text-[12px] text-ink-3">Shortcuts</span>
        {(Object.keys(SHORTCUT_LABELS) as JobShortcut[]).map((s) => {
          const on = f.shortcuts.includes(s)
          const Icon = SHORTCUT_ICONS[s]
          return (
            <button
              key={s}
              type="button"
              aria-pressed={on}
              onClick={() => js.toggleShortcut(s)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium ${
                on ? 'border-ink bg-ink text-white' : 'border-line text-ink-2 hover:bg-subtle'
              }`}
            >
              <Icon size={13} aria-hidden="true" />
              {SHORTCUT_LABELS[s]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
