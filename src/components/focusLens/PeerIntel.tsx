import { BadgeCheck, MessageSquarePlus, RotateCcw, ThumbsUp } from 'lucide-react'
import { useState } from 'react'
import type { CohortId, FunnelStage, StageAggregate, StageReview } from '../../types/focusLens'
import { COHORT_LABELS, STAGE_LABELS } from '../../utils/desirability'
import { Button } from '../ui/controls'

function Metric({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="rounded-xl border border-line p-3">
      <p className="text-[12px] text-ink-3">{label}</p>
      <p className="mt-0.5 text-[20px] font-semibold tabular-nums">
        {value}
        {unit && <span className="text-[13px] font-normal text-ink-3"> {unit}</span>}
      </p>
    </div>
  )
}

const COHORT_TAG: Record<Exclude<CohortId, 'allHires'>, string> = {
  yourSchool: 'Your school',
  firstTimeInterns: 'First-time intern',
}

export function PeerIntel({
  stage,
  aggregate,
  previousReached,
  reviews,
  upvoted,
  onToggleUpvote,
  onShare,
  onReset,
  cohortId,
}: {
  stage: FunnelStage
  aggregate: StageAggregate
  previousReached: number | null
  reviews: StageReview[]
  upvoted: Set<string>
  onToggleUpvote: (id: string) => void
  onShare: () => void
  onReset: () => void
  cohortId: CohortId
}) {
  const [confirmReset, setConfirmReset] = useState(false)
  const fmt = (n: number | null) => (n === null ? '—' : String(n))

  return (
    <section aria-labelledby="intel-heading">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 id="intel-heading" className="text-[16px] font-semibold">
            Peer intel · {STAGE_LABELS[stage]}
          </h3>
          <p className="text-[12px] text-ink-3">
            {previousReached !== null &&
              `${aggregate.reached} of ${previousReached} past applicants reached this stage. `}
            Reviews from {COHORT_LABELS[cohortId].toLowerCase()} who verifiably got this far.
          </p>
        </div>
        <Button onClick={onShare} className="!px-3 !py-1.5 !text-[13px]">
          <MessageSquarePlus size={15} aria-hidden="true" /> Share your experience
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Metric label="Process clarity" value={fmt(aggregate.avgProcessClarity)} unit="/ 5" />
        <Metric label="Prep relevance" value={fmt(aggregate.avgPrepRelevance)} unit="/ 5" />
        <Metric label="Median reply" value={fmt(aggregate.medianReplyDays)} unit="days" />
      </div>

      {reviews.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-line-strong px-4 py-6 text-center text-[13px] text-ink-2">
          No reviews from this cohort at this stage yet. If you’ve been through it, share what helped.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {reviews.map((r) => {
            const voted = upvoted.has(r.id)
            return (
              <li key={r.id} className="rounded-xl border border-line p-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
                  <span className="inline-flex items-center gap-1 font-semibold text-mint-ink">
                    <BadgeCheck size={14} aria-hidden="true" /> Reached {STAGE_LABELS[r.stage]}
                  </span>
                  <span className="text-ink-3">· {r.term}</span>
                  {r.cohorts.map((c) => (
                    <span key={c} className="rounded bg-chip px-1.5 py-px text-[11px] text-ink-2">
                      {COHORT_TAG[c]}
                    </span>
                  ))}
                  {r.local && (
                    <span className="rounded bg-accent-soft px-1.5 py-px text-[11px] font-semibold text-accent-ink">Your review</span>
                  )}
                </div>
                <p className="mt-2 text-[13px] leading-[1.55]">{r.body}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[12px] text-ink-3">
                    Clarity {r.processClarity}/5 · Prep {r.prepRelevance}/5 · Replied in {r.replyDays} day
                    {r.replyDays === 1 ? '' : 's'}
                  </p>
                  <button
                    type="button"
                    aria-pressed={voted}
                    onClick={() => onToggleUpvote(r.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium ${
                      voted ? 'border-ink bg-ink text-white' : 'border-line-strong hover:bg-subtle'
                    }`}
                  >
                    <ThumbsUp size={13} aria-hidden="true" /> Helpful · {r.upvotes + (voted ? 1 : 0)}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-end gap-2 text-[12px] text-ink-3">
        {confirmReset ? (
          <>
            <span>Remove your reviews and votes, and undo profile changes?</span>
            <button type="button" onClick={() => setConfirmReset(false)} className="font-medium text-ink-2 underline">
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmReset(false)
                onReset()
              }}
              className="font-semibold text-red-700 underline"
            >
              Reset
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)} className="inline-flex items-center gap-1 hover:text-ink hover:underline">
            <RotateCcw size={12} aria-hidden="true" /> Reset demo data
          </button>
        )}
      </div>
    </section>
  )
}
