import { useId, useState } from 'react'
import type { FunnelStage, StageReview, TargetRole } from '../../types/focusLens'
import { STAGE_LABELS } from '../../utils/desirability'
import { newId } from '../../utils/format'
import { Button, Checkbox, SelectField, TextAreaField, inputClass } from '../ui/controls'
import { Modal } from '../ui/Modal'

const TERMS = ['Summer 2026', 'Summer 2025', 'Summer 2024']
const MIN_BODY = 40

function Rating({ label, hint, value, onChange }: { label: string; hint: string; value: number; onChange: (v: number) => void }) {
  const id = useId()
  return (
    <fieldset className="mb-4">
      <legend id={id} className="text-[13px] font-medium">
        {label}*
      </legend>
      <p className="mb-1.5 text-[12px] text-ink-3">{hint}</p>
      <div role="radiogroup" aria-labelledby={id} className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} of 5`}
            onClick={() => onChange(n)}
            className={`size-10 rounded-lg border text-[14px] font-semibold ${
              value === n ? 'border-ink bg-ink text-white' : 'border-line-strong hover:bg-subtle'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function ShareExperienceModal({
  role,
  initialStage,
  onSubmit,
  onClose,
}: {
  role: TargetRole
  initialStage: FunnelStage
  onSubmit: (r: StageReview) => void
  onClose: () => void
}) {
  const [stage, setStage] = useState<FunnelStage>(initialStage === 'applied' ? 'oa' : initialStage)
  const [term, setTerm] = useState(TERMS[0]!)
  const [clarity, setClarity] = useState(0)
  const [prep, setPrep] = useState(0)
  const [replyDays, setReplyDays] = useState('')
  const [body, setBody] = useState('')
  const [yourSchool, setYourSchool] = useState(false)
  const [firstTime, setFirstTime] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const daysId = useId()

  const days = Number(replyDays)
  const daysOk = replyDays.trim() !== '' && Number.isInteger(days) && days >= 0 && days <= 120
  const canSubmit = clarity > 0 && prep > 0 && daysOk && body.trim().length >= MIN_BODY && confirmed && !!term

  return (
    <Modal
      title="Share your experience"
      onClose={onClose}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            disabled={!canSubmit}
            onClick={() =>
              onSubmit({
                id: newId('rv'),
                roleId: role.id,
                stage,
                cohorts: [...(yourSchool ? (['yourSchool'] as const) : []), ...(firstTime ? (['firstTimeInterns'] as const) : [])],
                term,
                processClarity: clarity,
                prepRelevance: prep,
                replyDays: days,
                body: body.trim(),
                upvotes: 0,
                local: true,
              })
            }
          >
            Post review
          </Button>
        </div>
      }
    >
      <p className="mb-4 text-[13px] text-ink-2">
        {role.company} · {role.title}. Keep it constructive: what the step involved and how to prepare. Leave out names and
        specific interview questions.
      </p>
      <div className="grid gap-x-3 sm:grid-cols-2">
        <SelectField
          label="Furthest stage you reached"
          required
          value={stage}
          onChange={(v) => v && setStage(v as FunnelStage)}
          options={['oa', 'technical', 'offer']}
          placeholder="Select…"
        />
        <SelectField label="Term" required value={term} onChange={setTerm} options={TERMS} />
      </div>
      <p className="-mt-3 mb-4 text-[12px] text-ink-3">Stage: {STAGE_LABELS[stage]}</p>
      <Rating label="Process clarity" hint="How clearly were the steps and timeline explained?" value={clarity} onChange={setClarity} />
      <Rating label="Prep relevance" hint="How well did your preparation match what was asked?" value={prep} onChange={setPrep} />
      <div className="mb-4">
        <label htmlFor={daysId} className="mb-1.5 block text-[13px] font-medium">
          Days until they replied*
        </label>
        <input
          id={daysId}
          type="number"
          inputMode="numeric"
          min={0}
          max={120}
          value={replyDays}
          onChange={(e) => setReplyDays(e.target.value)}
          className={`${inputClass} max-w-32`}
        />
      </div>
      <TextAreaField
        label="What should the next applicant know?"
        value={body}
        onChange={setBody}
        max={600}
        rows={4}
        hint={body.trim().length < MIN_BODY ? `At least ${MIN_BODY} characters.` : undefined}
      />
      <Checkbox label="I’m from Ridgecrest State" checked={yourSchool} onChange={setYourSchool} />
      <Checkbox label="This was my first internship" checked={firstTime} onChange={setFirstTime} />
      <div className="rounded-lg bg-subtle p-3">
        <Checkbox label="I reached this stage myself" checked={confirmed} onChange={setConfirmed} />
        <p className="-mt-3 text-[12px] text-ink-3">
          In the real product this is checked against your application history. Here it’s saved only in this browser.
        </p>
      </div>
    </Modal>
  )
}
