import { useState } from 'react'
import {
  AREA_SUGGESTIONS,
  EDUCATION_LEVELS,
  EMPLOYMENT_TYPES,
  LOCATION_SUGGESTIONS,
  SCHOOL_SUGGESTIONS,
} from '../../data/suggestions'
import type { EducationItem, OrganizationItem, WorkItem } from '../../types/profile'
import { emptyRange, newId, rangeIsValid } from '../../utils/format'
import { Button, Checkbox, DateRangeFields, SelectField, TextAreaField, TextField } from '../ui/controls'
import { Modal } from '../ui/Modal'
import { SuggestField } from '../ui/SearchInputs'

interface FormProps<T> {
  initial?: T
  onSave: (v: T) => void
  onDelete?: () => void
  onClose: () => void
}

function FormFooter({
  onDelete,
  onClose,
  onSave,
  canSave,
}: {
  onDelete?: () => void
  onClose: () => void
  onSave: () => void
  canSave: boolean
}) {
  return (
    <div className="flex w-full justify-between">
      <div>
        {onDelete && (
          <Button variant="danger" onClick={onDelete}>
            Delete
          </Button>
        )}
      </div>
      <div className="flex gap-2">
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="primary" disabled={!canSave} onClick={onSave}>
          Save
        </Button>
      </div>
    </div>
  )
}

export function WorkForm({ initial, onSave, onDelete, onClose }: FormProps<WorkItem>) {
  const [v, setV] = useState<WorkItem>(
    initial ?? { id: newId('work'), title: '', org: '', type: '', location: '', range: emptyRange(), description: '' },
  )
  const set = <K extends keyof WorkItem>(k: K) => (val: WorkItem[K]) => setV((p) => ({ ...p, [k]: val }))
  const canSave = !!v.title.trim() && !!v.org.trim() && rangeIsValid(v.range)
  return (
    <Modal
      title={initial ? 'Edit experience' : 'Add experience'}
      onClose={onClose}
      footer={<FormFooter onDelete={onDelete} onClose={onClose} onSave={() => onSave(v)} canSave={canSave} />}
    >
      <TextField label="Job title" required value={v.title} onChange={set('title')} />
      <TextField label="Employer" required value={v.org} onChange={set('org')} />
      <SelectField label="Employment type" optional value={v.type} onChange={set('type')} options={EMPLOYMENT_TYPES} />
      <DateRangeFields value={v.range} onChange={set('range')} currentLabel="I work here now" />
      <SuggestField label="Location" optional value={v.location} onChange={set('location')} options={LOCATION_SUGGESTIONS} />
      <TextAreaField label="Description" optional value={v.description} onChange={set('description')} />
    </Modal>
  )
}

export function EducationForm({ initial, onSave, onDelete, onClose }: FormProps<EducationItem>) {
  const [v, setV] = useState<EducationItem>(
    initial ?? {
      id: newId('edu'),
      school: '',
      level: '',
      area: '',
      range: emptyRange(),
      description: '',
      primary: false,
    },
  )
  const set = <K extends keyof EducationItem>(k: K) => (val: EducationItem[K]) => setV((p) => ({ ...p, [k]: val }))
  const canSave = !!v.school.trim() && !!v.level && rangeIsValid(v.range)
  return (
    <Modal
      title={initial ? 'Edit education' : 'Add education'}
      onClose={onClose}
      footer={<FormFooter onDelete={onDelete} onClose={onClose} onSave={() => onSave(v)} canSave={canSave} />}
    >
      <SuggestField label="School" required value={v.school} onChange={set('school')} options={SCHOOL_SUGGESTIONS} />
      <SelectField label="Level" required value={v.level} onChange={set('level')} options={EDUCATION_LEVELS} />
      <DateRangeFields value={v.range} onChange={set('range')} currentLabel="I’m enrolled here now" />
      <SuggestField label="Area of study" optional value={v.area} onChange={set('area')} options={AREA_SUGGESTIONS} />
      <TextAreaField label="Description" optional value={v.description} onChange={set('description')} rows={4} />
      <Checkbox label="Show this school on my profile card" checked={v.primary} onChange={set('primary')} />
    </Modal>
  )
}

export function OrganizationForm({ initial, onSave, onDelete, onClose }: FormProps<OrganizationItem>) {
  const [v, setV] = useState<OrganizationItem>(
    initial ?? { id: newId('org'), name: '', position: '', location: '', range: emptyRange(), description: '' },
  )
  const set = <K extends keyof OrganizationItem>(k: K) => (val: OrganizationItem[K]) => setV((p) => ({ ...p, [k]: val }))
  const canSave = !!v.name.trim() && rangeIsValid(v.range)
  return (
    <Modal
      title={initial ? 'Edit organization' : 'Add organization'}
      onClose={onClose}
      footer={<FormFooter onDelete={onDelete} onClose={onClose} onSave={() => onSave(v)} canSave={canSave} />}
    >
      <TextField label="Organization" required value={v.name} onChange={set('name')} placeholder="Club, team, society or volunteer group" />
      <TextField label="Your role" optional value={v.position} onChange={set('position')} />
      <DateRangeFields value={v.range} onChange={set('range')} currentLabel="I’m still involved" />
      <SuggestField label="Location" optional value={v.location} onChange={set('location')} options={LOCATION_SUGGESTIONS} />
      <TextAreaField label="Description" optional value={v.description} onChange={set('description')} rows={4} />
    </Modal>
  )
}
