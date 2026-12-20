import type { CohortId } from '../../types/focusLens'
import type { StudentProfile } from '../../types/profile'
import { COHORT_LABELS } from '../../utils/desirability'
import { monogram, monogramColor } from '../../utils/format'
import { LowDataBadge, TierBadge } from './TierBadge'
import type { FocusLensState } from './useFocusLensState'

const COHORTS: CohortId[] = ['allHires', 'yourSchool', 'firstTimeInterns']

export function RoleSwitcher({
  profile,
  fl,
  onBrowseJobs,
}: {
  profile: StudentProfile
  fl: FocusLensState
  onBrowseJobs: () => void
}) {
  return (
    <section className="rounded-xl border border-line p-3.5" aria-labelledby="role-switcher-heading">
      <h3 id="role-switcher-heading" className="text-[14px] font-medium">
        Target roles
      </h3>
      <p className="mb-2 text-[12px] text-ink-3">Scores update as your profile changes.</p>

      {fl.roles.length === 0 && (
        <div className="rounded-lg border border-dashed border-line-strong px-3 py-4 text-center">
          <p className="text-[13px] font-medium">No tracked roles</p>
          <p className="mt-1 text-[12px] text-ink-3">Add roles from any job listing.</p>
          <button type="button" onClick={onBrowseJobs} className="mt-2 text-[12px] font-medium text-link hover:underline">
            Browse jobs
          </button>
        </div>
      )}

      <ul className="space-y-1" role="radiogroup" aria-label="Target role">
        {fl.roles.map((role) => {
          const r = fl.readout(profile, role)
          const selected = role.id === fl.roleId
          return (
            <li key={role.id}>
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  fl.setRoleId(role.id)
                  fl.setStage('applied')
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                  selected ? 'border-ink bg-subtle' : 'border-transparent hover:bg-subtle'
                }`}
              >
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-md text-[11px] font-bold text-white"
                  style={{ backgroundColor: monogramColor(role.company) }}
                  aria-hidden="true"
                >
                  {monogram(role.company)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-[13px] font-medium leading-snug">{role.title}</span>
                  <span className="block truncate text-[11px] text-ink-3">
                    {role.company} · {role.location}
                  </span>
                </span>
                {r.status === 'ok' ? (
                  <span className="flex flex-col items-end gap-0.5">
                    <span className="text-[13px] font-semibold tabular-nums">{r.score}</span>
                    <TierBadge tier={r.tier} />
                  </span>
                ) : (
                  <LowDataBadge />
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-3 border-t border-line pt-3">
        <p id="cohort-label" className="mb-1.5 text-[12px] font-medium text-ink-2">
          Compare against
        </p>
        <div role="radiogroup" aria-labelledby="cohort-label" className="grid grid-cols-3 gap-1 rounded-lg bg-subtle p-1">
          {COHORTS.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={fl.cohortId === c}
              onClick={() => fl.setCohortId(c)}
              className={`rounded-md px-1.5 py-1.5 text-[11px] font-medium leading-tight ${
                fl.cohortId === c ? 'bg-page text-ink ring-1 ring-line' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {COHORT_LABELS[c]}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
