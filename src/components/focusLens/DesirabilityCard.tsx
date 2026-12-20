import { ArrowRight } from 'lucide-react'
import type { DesirabilityResult, ProjectedScore } from '../../types/focusLens'
import { TierBadge } from './TierBadge'

type Ok = Extract<DesirabilityResult, { status: 'ok' }>

function Meter({ score, projected }: { score: number; projected: number | null }) {
  return (
    <div className="mt-4">
      <div
        className="relative h-2.5 rounded-full bg-chip"
        role="meter"
        aria-label="Desirability score"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={score}
      >
        {projected !== null && projected > score && (
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-accent/45 transition-[width] duration-300"
            style={{ width: `${projected}%` }}
          />
        )}
        <div className="absolute inset-y-0 left-0 rounded-full bg-ink transition-[width] duration-300" style={{ width: `${score}%` }} />
        {[58, 78].map((t) => (
          <div key={t} className="absolute -inset-y-1 w-px bg-ink-3/60" style={{ left: `${t}%` }} aria-hidden="true" />
        ))}
      </div>
      <div className="relative mt-1.5 h-4 text-[11px] text-ink-3" aria-hidden="true">
        <span className="absolute left-0">Stretch</span>
        <span className="absolute -translate-x-1/2" style={{ left: '58%' }}>
          58
        </span>
        <span className="absolute -translate-x-1/2" style={{ left: '78%' }}>
          78
        </span>
        <span className="absolute right-0">100</span>
      </div>
    </div>
  )
}

export function DesirabilityCard({
  result,
  projection,
  cohortLabel,
}: {
  result: Ok
  projection: ProjectedScore | null
  cohortLabel: string
}) {
  const showDelta = projection !== null && projection.delta > 0
  return (
    <section className="rounded-xl border border-line p-5" aria-labelledby="desirability-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id="desirability-heading" className="text-[13px] font-medium text-ink-2">
            Your desirability
          </h3>
          <div className="mt-1 flex items-end gap-2">
            <span className="text-[44px] font-semibold leading-none tabular-nums" aria-live="polite">
              {result.score}
            </span>
            <span className="mb-1 text-[14px] text-ink-3">/ 100</span>
            <span className="mb-1.5 ml-1">
              <TierBadge tier={result.tier} large />
            </span>
          </div>
        </div>
        <div aria-live="polite" className="min-h-8">
          {showDelta && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[13px] font-semibold text-accent-ink">
              +{projection.delta} pts if completed
              <ArrowRight size={13} aria-hidden="true" />
              {projection.projected}
              {projection.projectedTier !== projection.currentTier && ` · ${projection.projectedTier}`}
            </span>
          )}
        </div>
      </div>

      <Meter score={result.score} projected={showDelta ? projection.projected : null} />

      <p className="mt-2 text-[12px] text-ink-3">
        Based on {result.applicants} anonymized past applicants · {cohortLabel}
      </p>

      <ul className="mt-4 divide-y divide-line border-t border-line">
        {result.signals.map((s) => (
          <li key={s.key} className="py-3">
            <div className="flex items-baseline justify-between gap-2 text-[13px]">
              <span className="font-medium">
                {s.label} <span className="font-normal text-ink-3">· {Math.round(s.weight * 100)}%</span>
              </span>
              <span className="tabular-nums text-ink-2">
                {s.score}
                <span className="text-ink-3">/100</span>
              </span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-chip" aria-hidden="true">
              <div className="h-full rounded-full bg-ink-2 transition-[width] duration-300" style={{ width: `${s.score}%` }} />
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.5] text-ink-2">{s.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
