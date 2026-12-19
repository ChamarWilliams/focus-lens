import { ZoomIn, ZoomOut } from 'lucide-react'
import { useRef, useState } from 'react'
import { initials } from '../../utils/format'
import { Avatar } from '../Avatar'
import { Button } from '../ui/controls'
import { Modal } from '../ui/Modal'

const MAX_BYTES = 20 * 1024 * 1024
const MIN_ZOOM = 1
const MAX_ZOOM = 3

interface Props {
  name: string
  photoUrl: string | null
  zoom: number
  onSave: (photoUrl: string | null, zoom: number) => void
  onClose: () => void
}

/** Photos stay in this browser tab as object URLs; nothing is uploaded. */
export function PhotoEditor({ name, photoUrl, zoom, onSave, onClose }: Props) {
  const [url, setUrl] = useState(photoUrl)
  const [scale, setScale] = useState(zoom)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const onFile = (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Choose an image file (JPG, PNG, GIF or WebP).')
    if (file.size > MAX_BYTES) return setError('That file is over 20 MB. Choose a smaller image.')
    setError('')
    setUrl(URL.createObjectURL(file))
    setScale(1)
  }

  return (
    <Modal
      title="Profile photo"
      onClose={onClose}
      bodyClassName="!px-0"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <Button variant="danger" disabled={!url} onClick={() => setUrl(null)}>
            Remove
          </Button>
          <div className="flex gap-2">
            <Button onClick={() => fileRef.current?.click()}>{url ? 'Choose another' : 'Upload photo'}</Button>
            <Button variant="primary" onClick={() => onSave(url, scale)}>
              Save
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col items-center bg-subtle px-6 py-6">
        <Avatar initials={initials(name)} size={200} variant="illustrated" photoUrl={url} zoom={scale} />
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            disabled={!url || scale <= MIN_ZOOM}
            onClick={() => setScale((s) => Math.max(MIN_ZOOM, s - 0.25))}
            className="rounded-lg border border-line-strong bg-page p-2.5 hover:bg-subtle disabled:opacity-40"
            aria-label="Zoom out"
          >
            <ZoomOut size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            disabled={!url || scale >= MAX_ZOOM}
            onClick={() => setScale((s) => Math.min(MAX_ZOOM, s + 0.25))}
            className="rounded-lg border border-line-strong bg-page p-2.5 hover:bg-subtle disabled:opacity-40"
            aria-label="Zoom in"
          >
            <ZoomIn size={20} strokeWidth={1.75} />
          </button>
        </div>
        <p className="mt-3 text-[13px] text-ink-3">JPG, PNG, GIF or WebP · up to 20 MB</p>
        {error && (
          <p className="mt-2 text-[13px] text-red-700" role="alert">
            {error}
          </p>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            onFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      </div>
    </Modal>
  )
}
