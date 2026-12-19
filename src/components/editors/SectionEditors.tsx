import { useState } from 'react'
import {
  INDUSTRY_SUGGESTIONS,
  JOB_TYPES,
  LOCATION_SUGGESTIONS,
  ROLE_SUGGESTIONS,
  SKILL_SUGGESTIONS,
} from '../../data/suggestions'
import type { LookingFor } from '../../types/profile'
import { Button, TextAreaField } from '../ui/controls'
import { Modal } from '../ui/Modal'
import { ChipSearch } from '../ui/SearchInputs'

function SaveCancel({ onCancel, onSave, disabled }: { onCancel: () => void; onSave: () => void; disabled?: boolean }) {
  return (
    <div className="flex w-full justify-end gap-2">
      <Button onClick={onCancel}>Cancel</Button>
      <Button variant="primary" disabled={disabled} onClick={onSave}>
        Save
      </Button>
    </div>
  )
}

const LOOKING_FOR_GROUPS: { key: keyof LookingFor; label: string }[] = [
  { key: 'jobTypes', label: 'Job type' },
  { key: 'roles', label: 'Roles' },
  { key: 'industries', label: 'Industries' },
  { key: 'locations', label: 'Locations' },
]

export function LookingForView({ value, onEdit, onClose }: { value: LookingFor; onEdit: () => void; onClose: () => void }) {
  return (
    <Modal
      title="Looking for"
      onClose={onClose}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button onClick={onEdit}>Edit</Button>
          <Button variant="primary" onClick={onClose}>
            Done
          </Button>
        </div>
      }
    >
      {LOOKING_FOR_GROUPS.map(({ key, label }) => (
        <div key={key} className="mb-4">
          <h3 className="mb-2 text-[14px] font-semibold">{label}</h3>
          {value[key].length ? (
            <div className="flex flex-wrap gap-2">
              {value[key].map((v) => (
                <span key={v} className="rounded-md bg-sky-soft px-2.5 py-1 text-[13px] text-sky-ink">
                  {v}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-ink-3">Nothing added yet</p>
          )}
        </div>
      ))}
    </Modal>
  )
}

export function LookingForEditor({
  value,
  onSave,
  onClose,
}: {
  value: LookingFor
  onSave: (v: LookingFor) => void
  onClose: () => void
}) {
  const [v, setV] = useState(value)
  const toggleType = (t: string) =>
    setV((p) => ({ ...p, jobTypes: p.jobTypes.includes(t) ? p.jobTypes.filter((x) => x !== t) : [...p.jobTypes, t] }))

  return (
    <Modal title="Looking for" onClose={onClose} footer={<SaveCancel onCancel={onClose} onSave={() => onSave(v)} />}>
      <p className="mb-5 text-[13px] text-ink-2">
        These preferences shape the roles and employers suggested to you, and what recruiters see you’re open to.
      </p>
      <fieldset className="mb-5">
        <legend className="mb-2 text-[13px] font-medium">What kind of work are you after?</legend>
        <div className="flex flex-wrap gap-2">
          {JOB_TYPES.map((t) => {
            const on = v.jobTypes.includes(t)
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => toggleType(t)}
                className={`rounded-full border px-3 py-1.5 text-[13px] ${
                  on ? 'border-ink bg-ink text-white' : 'border-line-strong hover:bg-subtle'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      </fieldset>
      <ChipSearch label="Roles" values={v.roles} onChange={(roles) => setV({ ...v, roles })} options={ROLE_SUGGESTIONS} />
      <ChipSearch
        label="Industries"
        values={v.industries}
        onChange={(industries) => setV({ ...v, industries })}
        options={INDUSTRY_SUGGESTIONS}
      />
      <ChipSearch
        label="Locations"
        values={v.locations}
        onChange={(locations) => setV({ ...v, locations })}
        options={LOCATION_SUGGESTIONS}
      />
    </Modal>
  )
}

export function SkillsEditor({ skills, onSave, onClose }: { skills: string[]; onSave: (v: string[]) => void; onClose: () => void }) {
  const [v, setV] = useState(skills)
  return (
    <Modal title="Skills" onClose={onClose} footer={<SaveCancel onCancel={onClose} onSave={() => onSave(v)} />}>
      <p className="mb-4 text-[13px] text-ink-2">
        Add the skills you’d want a recruiter to notice first. Around 10–15 keeps your profile focused.{' '}
        <span className="text-ink-3">({v.length} added)</span>
      </p>
      <ChipSearch label="Skills" hideLabel values={v} onChange={setV} options={SKILL_SUGGESTIONS} placeholder="Search skills" />
    </Modal>
  )
}

export function AboutEditor({ about, onSave, onClose }: { about: string; onSave: (v: string) => void; onClose: () => void }) {
  const [v, setV] = useState(about)
  return (
    <Modal title="About" onClose={onClose} footer={<SaveCancel onCancel={onClose} onSave={() => onSave(v.trim())} />}>
      <TextAreaField
        label="Your summary"
        hint="A few sentences on what you work on, what you’re good at and what you’re looking for."
        value={v}
        onChange={setV}
        rows={8}
      />
    </Modal>
  )
}
