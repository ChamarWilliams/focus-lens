import { ArrowRight, Clock3 } from 'lucide-react'
import type { DesirabilityResult, FocusPlanItem } from '../../types/focusLens'
import { LogoMark } from '../SideNav'
import { TierBadge } from '../focusLens/TierBadge'

const KIND_LABEL: Record<FocusPlanItem['kind'], string> = {
  learn: 'Learn',
  build: 'Build',
  highlight: 'Highlight',
}

interface QuickCardProps {
  result: DesirabilityResult
  gaps: FocusPlanItem[]
  medianReplyDays: number | null
  cohortLabel: string
  tracked: boolean
  onOpen: () => void
}

/** A compact Focus Lens readout for one job, linking to the full tab. */
export function FocusLensQuickCard({ result, gaps, medianReplyDays, cohortLabel, tracked, onOpen }: QuickCardProps) {
  return (
    <section className="rounded-xl border border-line p-4" aria-labelledby="quick-card-heading">
      <div className="flex items-center gap-2">
        <LogoMark size={20} />
        <h3 id="quick-card-heading" className="text-[15px] font-semibold">
          Focus Lens
        </h3>
        <span className="text-[12px] text-ink-3">vs. {cohortLabel.toLowerCase()}</span>
      </div>

      {result.status === 'ok' ? (
        <>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-[32px] font-semibold leading-none tabular-nums">{result.score}</span>
            <span className="text-[12px] text-ink-3">/ 100</span>
            <TierBadge tier={result.tier} />
          </div>
          <div className="relative mt-2.5 h-1.5 rounded-full bg-chip" aria-hidden="true">
            <div className="absolute inset-y-0 left-0 rounded-full bg-ink" style={{ width: `${result.score}%` }} />
          </div>
          <p className="mt-1.5 text-[12px] text-ink-3">Based on {result.applicants} anonymized past applicants</p>

          {gaps.length > 0 ? (
            <div className="mt-4">
              <p className="text-[12px] font-medium text-ink-2">Top gaps</p>
              <ul className="mt-1.5 space-y-2">
                {gaps.map((g) => (
                  <li key={g.id} className="flex items-start gap-2 text-[13px]">
                    <span className="mt-px shrink-0 rounded bg-chip px-1.5 py-px text-[11px] font-medium text-ink-2">
                      {KIND_LABEL[g.kind]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-medium">{g.title}</span>
                      <span className="block text-[12px] text-ink-3">{g.detail}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent-ink">
                      +{g.impact} pts
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-4 text-[13px] text-ink-2">No major gaps: your profile already covers what past hires had.</p>
          )}
        </>
      ) : (
        <div className="mt-3 rounded-lg bg-subtle px-3 py-3">
          <p className="text-[13px] font-medium">Not enough data yet</p>
          <p className="mt-1 text-[12px] leading-[1.5] text-ink-2">
            Only {result.applicants} past {result.applicants === 1 ? 'applicant' : 'applicants'} so far. Focus Lens shows a score
            once at least {result.minimum} have applied, so no one can be identified.
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
        <span className="flex items-center gap-1.5 text-[12px] text-ink-2">
          <Clock3 size={13} aria-hidden="true" />
          {medianReplyDays === null ? 'Reply time not reported yet' : `Median reply: ${medianReplyDays} days`}
        </span>
        <button
          type="button"
          onClick={onOpen}
          className="flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-[13px] font-medium text-white hover:bg-ink/90"
        >
          {tracked ? 'Open in Focus Lens' : 'Add and open in Focus Lens'}
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
