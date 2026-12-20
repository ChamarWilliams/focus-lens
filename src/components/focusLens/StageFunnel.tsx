import { ChevronRight } from 'lucide-react'
import type { FunnelStage, StageAggregate } from '../../types/focusLens'
import { STAGE_LABELS } from '../../utils/desirability'

export function StageFunnel({
  aggregates,
  stage,
  onSelect,
}: {
  aggregates: StageAggregate[]
  stage: FunnelStage
  onSelect: (s: FunnelStage) => void
}) {
  return (
    <section aria-labelledby="funnel-heading">
      <h3 id="funnel-heading" className="mb-1 text-[16px] font-semibold">
        Application stages
      </h3>
      <p className="mb-3 text-[12px] text-ink-3">
        Pick <strong className="font-medium text-ink-2">Applied</strong> for your focus plan, or a later stage to read what
        past applicants said about it.
      </p>
      <div role="tablist" aria-label="Application stages" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {aggregates.map((a, i) => {
          const selected = a.stage === stage
          return (
            <button
              key={a.stage}
              type="button"
              role="tab"
              id={`stage-tab-${a.stage}`}
              aria-selected={selected}
              aria-controls="stage-panel"
              onClick={() => onSelect(a.stage)}
              className={`relative rounded-xl border p-3 text-left transition-colors ${
                selected ? 'border-ink bg-subtle' : 'border-line hover:bg-subtle'
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="text-[13px] font-semibold">{STAGE_LABELS[a.stage]}</span>
                {i < aggregates.length - 1 && (
                  <ChevronRight size={14} className="hidden text-ink-3 sm:block" aria-hidden="true" />
                )}
              </span>
              <span className="mt-1 block text-[22px] font-semibold leading-tight tabular-nums">{a.reached}</span>
              <span className="block text-[11px] text-ink-3">
                {a.conversion === null ? 'past applicants' : `${Math.round(a.conversion * 100)}% moved on`}
              </span>
              <span className={`mt-2 block text-[11px] font-medium ${selected ? 'text-ink' : 'text-ink-2'}`}>
                {a.stage === 'applied' ? 'Your focus plan' : `${a.reviewCount} review${a.reviewCount === 1 ? '' : 's'}`}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
