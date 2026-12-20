import { useState } from 'react'
import { mockFocusContext } from '../../data/mockTargetRoles'
import type { StudentProfile } from '../../types/profile'
import {
  applyFocusItems,
  buildFocusPlan,
  COHORT_LABELS,
  FUNNEL_STAGES,
  projectedScore,
  reviewsFor,
  stageAggregates,
} from '../../utils/desirability'
import { LensDoodle } from '../Doodle'
import { useToast } from '../ui/toastContext'
import { DesirabilityCard } from './DesirabilityCard'
import { FocusPlan } from './FocusPlan'
import { PeerIntel } from './PeerIntel'
import { ShareExperienceModal } from './ShareExperienceModal'
import { StageFunnel } from './StageFunnel'
import type { FocusLensState } from './useFocusLensState'

type Update = (fn: (p: StudentProfile) => StudentProfile) => void

export function FocusLensTab({
  profile,
  update,
  fl,
  onGoToOverview,
  onResetProfile,
  onBrowseJobs,
}: {
  profile: StudentProfile
  update: Update
  fl: FocusLensState
  onGoToOverview: () => void
  onResetProfile: () => void
  onBrowseJobs: () => void
}) {
  const [sharing, setSharing] = useState(false)
  const notify = useToast()
  const ctx = mockFocusContext
  const role = fl.activeRole
  const cohortLabel = COHORT_LABELS[fl.cohortId]

  if (!role) {
    return (
      <div className="px-5 py-6">
        <div className="flex flex-col items-center rounded-xl border border-line px-6 py-10 text-center">
          <LensDoodle />
          <p className="mt-4 text-[16px] font-semibold">No roles in Focus Lens yet</p>
          <p className="mt-2 max-w-md text-[13px] leading-[1.55] text-ink-2">
            Add a job from the Jobs page to see how you compare with past applicants and what to work on next.
          </p>
          <button
            type="button"
            onClick={onBrowseJobs}
            className="mt-4 rounded-md bg-ink px-3.5 py-2 text-[13px] font-medium text-white hover:bg-ink/90"
          >
            Browse jobs
          </button>
        </div>
      </div>
    )
  }

  const result = fl.readout(profile, role)

  const header = (
    <div className="mb-4">
      <p className="text-[12px] font-medium uppercase tracking-wide text-ink-3">Focus Lens</p>
      <h2 className="text-[20px] font-semibold leading-tight">
        {role.title} <span className="font-normal text-ink-2">at {role.company}</span>
      </h2>
      <p className="text-[12px] text-ink-3">
        {role.location} · {role.term}
      </p>
    </div>
  )

  if (result.status === 'insufficientData') {
    return (
      <div className="px-5 py-6">
        {header}
        <div className="flex flex-col items-center rounded-xl border border-line px-6 py-10 text-center">
          <LensDoodle />
          <p className="mt-4 text-[16px] font-semibold">Not enough data to show yet</p>
          <p className="mt-2 max-w-md text-[13px] leading-[1.55] text-ink-2">
            Only {result.applicants} {result.applicants === 1 ? 'person' : 'people'} in “{cohortLabel}” have applied to this role
            so far. Focus Lens waits until at least {result.minimum} have, so no one’s results can be traced back to them.
          </p>
          <p className="mt-3 rounded-full bg-accent-soft px-3 py-1 text-[12px] font-semibold text-accent-ink">
            Try another role or cohort
          </p>
        </div>
      </div>
    )
  }

  const plan = buildFocusPlan(profile, ctx, role, fl.cohortId)
  const checkedItems = plan.filter((i) => fl.checked.has(i.id))
  const projection = projectedScore(profile, ctx, role, fl.cohortId, checkedItems)
  const aggregates = stageAggregates(role, fl.cohortId, fl.reviews)
  const stageIndex = FUNNEL_STAGES.indexOf(fl.stage)
  const aggregate = aggregates[stageIndex]!

  return (
    <div className="space-y-6 px-5 py-6">
      {header}
      <DesirabilityCard result={result} projection={projection} cohortLabel={cohortLabel} />
      <StageFunnel aggregates={aggregates} stage={fl.stage} onSelect={fl.setStage} />

      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${fl.stage}`}>
        {fl.stage === 'applied' ? (
          <FocusPlan
            key={`${role.id}-${fl.cohortId}`}
            items={plan}
            checked={fl.checked}
            onToggle={fl.toggleChecked}
            onClear={() => fl.setChecked(new Set())}
            firstName={profile.name.split(' ')[0] ?? profile.name}
            onGoToOverview={onGoToOverview}
            onApply={(items) => {
              update((p) => applyFocusItems(p, items))
              fl.setChecked((prev) => {
                const next = new Set(prev)
                for (const i of items) next.delete(i.id)
                return next
              })
              notify(`Added ${items.length} item${items.length === 1 ? '' : 's'} to your profile`)
            }}
          />
        ) : (
          <PeerIntel
            stage={fl.stage}
            cohortId={fl.cohortId}
            aggregate={aggregate}
            previousReached={stageIndex > 0 ? aggregates[stageIndex - 1]!.reached : null}
            reviews={reviewsFor(fl.reviews, role.id, fl.cohortId, fl.stage)}
            upvoted={fl.upvoted}
            onToggleUpvote={fl.toggleUpvote}
            onShare={() => setSharing(true)}
            onReset={() => {
              fl.resetDemo()
              onResetProfile()
              notify('Demo data reset')
            }}
          />
        )}
      </div>

      {sharing && (
        <ShareExperienceModal
          role={role}
          initialStage={fl.stage}
          onClose={() => setSharing(false)}
          onSubmit={(review) => {
            fl.addReview(review)
            fl.setStage(review.stage)
            setSharing(false)
            notify('Thanks — your review is posted')
          }}
        />
      )}
    </div>
  )
}
