import { ExternalLink, Pencil } from 'lucide-react'
import { useState } from 'react'
import type { ProfileLink } from '../../types/profile'
import { displayUrl, isValidUrl, linkKind, newId } from '../../utils/format'
import { LINK_ICON } from '../linkIcons'
import { Button, TextAreaField, TextField } from '../ui/controls'
import { Modal } from '../ui/Modal'


export function LinksListModal({
  firstName,
  links,
  onEdit,
  onAdd,
  onClose,
}: {
  firstName: string
  links: ProfileLink[]
  onEdit: (link: ProfileLink) => void
  onAdd: () => void
  onClose: () => void
}) {
  return (
    <Modal
      title={`${firstName}’s links`}
      onClose={onClose}
      footer={
        <div className="flex w-full justify-between">
          <Button onClick={onAdd}>Add link</Button>
          <Button variant="primary" onClick={onClose}>
            Done
          </Button>
        </div>
      }
    >
      <ul className="space-y-1">
        {links.map((l) => {
          const Icon = LINK_ICON[linkKind(l.url)]
          return (
            <li key={l.id} className="flex items-center gap-3 py-2.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-subtle">
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium">{l.label}</p>
                <p className="truncate text-[13px] text-ink-2">{l.description || displayUrl(l.url)}</p>
              </div>
              <button
                type="button"
                onClick={() => onEdit(l)}
                className="rounded-lg p-2 text-ink-2 hover:bg-subtle"
                aria-label={`Edit ${l.label}`}
              >
                <Pencil size={15} strokeWidth={1.75} />
              </button>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-[13px] font-semibold hover:bg-subtle"
              >
                Open <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>
          )
        })}
      </ul>
    </Modal>
  )
}

export function LinkForm({
  initial,
  onSave,
  onDelete,
  onClose,
}: {
  initial?: ProfileLink
  onSave: (link: ProfileLink) => void
  onDelete?: () => void
  onClose: () => void
}) {
  const [label, setLabel] = useState(initial?.label ?? '')
  const [url, setUrl] = useState(initial?.url ?? 'https://')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [touched, setTouched] = useState(false)

  const urlOk = isValidUrl(url.trim())
  const canSave = label.trim().length > 0 && urlOk

  return (
    <Modal
      title={initial ? 'Edit link' : 'Add a link'}
      onClose={onClose}
      footer={
        <div className="flex w-full justify-between">
          <div>{onDelete && <Button variant="danger" onClick={onDelete}>Delete</Button>}</div>
          <div className="flex gap-2">
            <Button onClick={onClose}>Cancel</Button>
            <Button
              variant="primary"
              disabled={!canSave}
              onClick={() =>
                onSave({
                  id: initial?.id ?? newId('link'),
                  label: label.trim(),
                  url: url.trim(),
                  description: description.trim() || undefined,
                })
              }
            >
              Save
            </Button>
          </div>
        </div>
      }
    >
      <TextField label="Title" required value={label} onChange={setLabel} placeholder="Portfolio, GitHub, LinkedIn…" />
      <TextField
        label="URL"
        required
        type="url"
        value={url}
        onChange={(v) => {
          setUrl(v)
          setTouched(true)
        }}
        error={touched && url.trim() !== 'https://' && !urlOk ? 'Enter a full web address, like https://example.com' : undefined}
      />
      <TextAreaField
        label="Description"
        optional
        max={200}
        rows={3}
        value={description}
        onChange={setDescription}
        placeholder="What will people find here?"
      />
    </Modal>
  )
}
