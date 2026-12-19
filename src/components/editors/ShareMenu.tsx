import { ChevronDown, Link2, Mail, PenLine } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { StudentProfile } from '../../types/profile'
import { Button } from '../ui/controls'
import { Modal } from '../ui/Modal'
import { useToast } from '../ui/toastContext'

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export function ShareMenu({ profile }: { profile: StudentProfile }) {
  const [open, setOpen] = useState(false)
  const [signature, setSignature] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const notify = useToast()

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const items = [
    {
      label: 'Copy profile link',
      icon: Link2,
      run: async () => notify((await copy(profile.profileUrl)) ? 'Profile link copied' : 'Couldn’t copy the link'),
    },
    {
      label: 'Share by email',
      icon: Mail,
      run: () => {
        const subject = encodeURIComponent(`${profile.name}’s profile`)
        const body = encodeURIComponent(`Here’s my profile: ${profile.profileUrl}`)
        window.location.href = `mailto:?subject=${subject}&body=${body}`
      },
    },
    { label: 'Make an email signature', icon: PenLine, run: () => setSignature(true) },
  ]

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-center gap-1 rounded-md border border-line py-2 text-[13px] font-medium hover:bg-subtle"
      >
        Share <ChevronDown size={14} className={open ? 'rotate-180' : ''} aria-hidden="true" />
      </button>
      {open && (
        <ul
          role="menu"
          className="absolute bottom-full left-0 z-20 mb-2 w-60 rounded-xl border border-line bg-page py-1.5"
        >
          {items.map(({ label, icon: Icon, run }) => (
            <li key={label} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false)
                  void run()
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] hover:bg-subtle"
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
      {signature && <SignatureModal profile={profile} onClose={() => setSignature(false)} />}
    </div>
  )
}

function SignatureModal({ profile, onClose }: { profile: StudentProfile; onClose: () => void }) {
  const notify = useToast()
  const text = `${profile.name} (${profile.pronouns})\n${profile.headline}\n${profile.profileUrl}`
  return (
    <Modal
      title="Email signature"
      size="sm"
      onClose={onClose}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button onClick={onClose}>Close</Button>
          <Button
            variant="primary"
            onClick={async () => notify((await copy(text)) ? 'Signature copied' : 'Couldn’t copy the signature')}
          >
            Copy signature
          </Button>
        </div>
      }
    >
      <p className="mb-3 text-[13px] text-ink-2">Paste this at the bottom of your emails so recruiters can find your profile.</p>
      <div className="rounded-lg border border-line p-4 text-[13px] leading-[1.6]">
        <p className="font-semibold">
          {profile.name} <span className="font-normal text-ink-3">({profile.pronouns})</span>
        </p>
        <p className="text-ink-2">{profile.headline}</p>
        <p className="text-link">{profile.profileUrl.replace(/^https:\/\//, '')}</p>
      </div>
    </Modal>
  )
}
