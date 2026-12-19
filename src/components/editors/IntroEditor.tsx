import { useState } from 'react'
import { LOCATION_SUGGESTIONS } from '../../data/suggestions'
import type { StudentProfile } from '../../types/profile'
import { Button, SelectField, TextField } from '../ui/controls'
import { Modal } from '../ui/Modal'
import { SuggestField } from '../ui/SearchInputs'

type Intro = Pick<StudentProfile, 'name' | 'pronouns' | 'headline' | 'location'>

export function IntroEditor({ intro, onSave, onClose }: { intro: Intro; onSave: (v: Intro) => void; onClose: () => void }) {
  const [v, setV] = useState(intro)
  const set = <K extends keyof Intro>(k: K) => (val: Intro[K]) => setV((p) => ({ ...p, [k]: val }))
  return (
    <Modal
      title="Edit intro"
      onClose={onClose}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            disabled={!v.name.trim()}
            onClick={() => onSave({ ...v, name: v.name.trim(), headline: v.headline.trim() })}
          >
            Save
          </Button>
        </div>
      }
    >
      <TextField label="Name" required value={v.name} onChange={set('name')} />
      <SelectField
        label="Pronouns"
        optional
        value={v.pronouns}
        onChange={set('pronouns')}
        options={['she/her', 'he/him', 'they/them', 'she/they', 'he/they']}
        placeholder="Don’t show"
      />
      <TextField label="Headline" value={v.headline} onChange={set('headline')} max={120} placeholder="What you study, focus on and work with" />
      <SuggestField label="Location" optional value={v.location} onChange={set('location')} options={LOCATION_SUGGESTIONS} />
    </Modal>
  )
}
