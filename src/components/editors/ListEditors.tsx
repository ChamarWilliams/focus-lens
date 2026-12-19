import { Plus, Trash2 } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { COURSE_SUGGESTIONS, LANGUAGE_SUGGESTIONS, PROFICIENCIES } from '../../data/suggestions'
import type { CourseItem, LanguageItem, ProjectItem, Proficiency } from '../../types/profile'
import { emptyRange, isValidUrl, newId, rangeIsValid } from '../../utils/format'
import { Button, Checkbox, DateRangeFields, inputClass, TextAreaField, TextField } from '../ui/controls'
import { Modal } from '../ui/Modal'
import { SuggestField } from '../ui/SearchInputs'

function ListModal({
  title,
  addLabel,
  onAdd,
  onClose,
  onSave,
  canSave,
  children,
}: {
  title: string
  addLabel: string
  onAdd: () => void
  onClose: () => void
  onSave: () => void
  canSave: boolean
  children: ReactNode
}) {
  return (
    <Modal
      title={title}
      onClose={onClose}
      size="lg"
      footer={
        <div className="flex w-full justify-between">
          <Button variant="ghost" onClick={onAdd}>
            <Plus size={15} aria-hidden="true" /> {addLabel}
          </Button>
          <div className="flex gap-2">
            <Button onClick={onClose}>Cancel</Button>
            <Button variant="primary" disabled={!canSave} onClick={onSave}>
              Save
            </Button>
          </div>
        </div>
      }
    >
      {children}
    </Modal>
  )
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="rounded-lg p-2 text-red-700 hover:bg-red-50" aria-label={label}>
      <Trash2 size={16} strokeWidth={1.75} />
    </button>
  )
}

function useRows<T extends { id: string }>(initial: T[]) {
  const [rows, setRows] = useState(initial)
  const update = (id: string, patch: Partial<T>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  const remove = (id: string) => setRows((rs) => rs.filter((r) => r.id !== id))
  return { rows, setRows, update, remove }
}

export function CoursesEditor({ courses, onSave, onClose }: { courses: CourseItem[]; onSave: (v: CourseItem[]) => void; onClose: () => void }) {
  const blank = (): CourseItem => ({ id: newId('course'), name: '', code: '', assistant: false })
  const { rows, setRows, update, remove } = useRows(courses.length ? courses : [blank()])
  const filled = rows.filter((r) => r.name.trim() || r.code.trim())
  const canSave = filled.every((r) => r.name.trim())
  return (
    <ListModal
      title="Courses"
      addLabel="Add course"
      onAdd={() => setRows((r) => [...r, blank()])}
      onClose={onClose}
      onSave={() => onSave(filled.map((r) => ({ ...r, name: r.name.trim(), code: r.code.trim() })))}
      canSave={canSave}
    >
      <ul className="space-y-2">
        {rows.map((r, i) => (
          <li key={r.id} className="border-b border-line pb-2 last:border-b-0">
            <div className="grid grid-cols-[1fr_auto] items-start gap-2 sm:grid-cols-[1fr_180px_auto]">
              <SuggestField label={`Course ${i + 1} name`} required value={r.name} onChange={(name) => update(r.id, { name })} options={COURSE_SUGGESTIONS} placeholder="Course name" />
              <div className="order-3 col-span-2 sm:order-none sm:col-span-1">
                <TextField label="Code" optional value={r.code} onChange={(code) => update(r.id, { code })} placeholder="e.g. CSC 2210" />
              </div>
              <div className="pt-7">
                <RemoveButton label={`Remove course ${i + 1}`} onClick={() => remove(r.id)} />
              </div>
            </div>
            <Checkbox label="I was a TA or grader for this course" checked={r.assistant} onChange={(assistant) => update(r.id, { assistant })} />
          </li>
        ))}
      </ul>
    </ListModal>
  )
}

export function LanguagesEditor({
  languages,
  onSave,
  onClose,
}: {
  languages: LanguageItem[]
  onSave: (v: LanguageItem[]) => void
  onClose: () => void
}) {
  const blank = (): LanguageItem => ({ id: newId('lang'), name: '', proficiency: 'Professional working' })
  const { rows, setRows, update, remove } = useRows(languages.length ? languages : [blank()])
  const filled = rows.filter((r) => r.name.trim())
  return (
    <ListModal
      title="Languages"
      addLabel="Add language"
      onAdd={() => setRows((r) => [...r, blank()])}
      onClose={onClose}
      onSave={() => onSave(filled.map((r) => ({ ...r, name: r.name.trim() })))}
      canSave
    >
      <ul>
        {rows.map((r, i) => (
          <li key={r.id} className="grid grid-cols-[1fr_auto] items-start gap-2 sm:grid-cols-[1fr_220px_auto]">
            <SuggestField label={`Language ${i + 1}`} required value={r.name} onChange={(name) => update(r.id, { name })} options={LANGUAGE_SUGGESTIONS} />
            <div className="order-3 col-span-2 mb-4 sm:order-none sm:col-span-1">
              <p className="mb-1.5 text-[13px] font-medium">Proficiency</p>
              <select
                aria-label={`Language ${i + 1} proficiency`}
                value={r.proficiency}
                onChange={(e) => update(r.id, { proficiency: e.target.value as Proficiency })}
                className={inputClass}
              >
                {PROFICIENCIES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="pt-7">
              <RemoveButton label={`Remove language ${i + 1}`} onClick={() => remove(r.id)} />
            </div>
          </li>
        ))}
      </ul>
    </ListModal>
  )
}

export function ProjectsEditor({
  projects,
  startWithNew,
  onSave,
  onClose,
}: {
  projects: ProjectItem[]
  startWithNew?: boolean
  onSave: (v: ProjectItem[]) => void
  onClose: () => void
}) {
  const blank = (): ProjectItem => ({ id: newId('proj'), name: '', role: '', range: emptyRange(), description: '', url: '' })
  const { rows, setRows, update, remove } = useRows(startWithNew || projects.length === 0 ? [blank(), ...projects] : projects)
  const filled = rows.filter((r) => r.name.trim() || r.description.trim() || r.url.trim())
  const canSave = filled.every((r) => r.name.trim() && rangeIsValid(r.range) && (!r.url.trim() || isValidUrl(r.url.trim())))
  return (
    <ListModal
      title="Projects"
      addLabel="Add project"
      onAdd={() => setRows((r) => [blank(), ...r])}
      onClose={onClose}
      onSave={() => onSave(filled.map((r) => ({ ...r, name: r.name.trim(), url: r.url.trim() })))}
      canSave={canSave}
    >
      <ul className="space-y-3">
        {rows.map((r, i) => (
          <li key={r.id} className="rounded-xl bg-subtle p-4">
            <div className="mb-1 flex items-center justify-between">
              <p className="text-[13px] font-semibold text-ink-2">{r.name.trim() || 'New project'}</p>
              <RemoveButton label={`Remove project ${r.name || i + 1}`} onClick={() => remove(r.id)} />
            </div>
            <TextField label="Project title" required value={r.name} onChange={(name) => update(r.id, { name })} />
            <TextField label="Your role" optional value={r.role} onChange={(role) => update(r.id, { role })} placeholder="Developer, designer, team lead…" />
            <DateRangeFields value={r.range} onChange={(range) => update(r.id, { range })} currentLabel="I’m still working on this" />
            <TextAreaField label="Description" optional value={r.description} onChange={(description) => update(r.id, { description })} rows={3} />
            <TextField
              label="Project link"
              optional
              type="url"
              value={r.url}
              onChange={(url) => update(r.id, { url })}
              placeholder="https://"
              error={r.url.trim() && !isValidUrl(r.url.trim()) ? 'Enter a full web address, like https://example.com' : undefined}
            />
          </li>
        ))}
      </ul>
    </ListModal>
  )
}
