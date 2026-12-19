import { MapPin, Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import type { ProfileLink, StudentProfile } from '../types/profile'
import { initials, linkKind, monogram, monogramColor } from '../utils/format'
import { Avatar } from './Avatar'
import { IntroEditor } from './editors/IntroEditor'
import { LinkForm, LinksListModal } from './editors/LinkEditors'
import { LINK_ICON } from './linkIcons'
import { PhotoEditor } from './editors/PhotoEditor'
import { ShareMenu } from './editors/ShareMenu'
import { useToast } from './ui/toastContext'

type Update = (fn: (p: StudentProfile) => StudentProfile) => void

type Editing =
  | { kind: 'photo' | 'intro' | 'links' }
  | { kind: 'link'; link?: ProfileLink; from: 'card' | 'list' }
  | null

export function ProfileSummary({ profile, update }: { profile: StudentProfile; update: Update }) {
  const [editing, setEditing] = useState<Editing>(null)
  const notify = useToast()
  const close = () => setEditing(null)

  const primary = profile.education.find((e) => e.primary) ?? profile.education[0]
  const [first, second, ...rest] = profile.links
  const firstName = profile.name.split(' ')[0] || profile.name

  const saveLink = (link: ProfileLink, from: 'card' | 'list') => {
    update((p) => ({
      ...p,
      links: p.links.some((l) => l.id === link.id) ? p.links.map((l) => (l.id === link.id ? link : l)) : [...p.links, link],
    }))
    setEditing(from === 'list' ? { kind: 'links' } : null)
    notify('Link saved')
  }

  return (
    <div className="px-5 py-5">
      <button
        type="button"
        onClick={() => setEditing({ kind: 'photo' })}
        className="group relative block rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        aria-label="Edit profile photo"
      >
        <Avatar initials={initials(profile.name)} size={60} variant="illustrated" photoUrl={profile.photoUrl} zoom={profile.photoZoom} />
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-ink/45 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Pencil size={16} aria-hidden="true" />
        </span>
      </button>

      <h2 className="mt-3 text-[22px] font-semibold leading-tight">{profile.name}</h2>
      <p className="mt-1.5 text-[13px] text-ink-2">
        {profile.pronouns && <span className="text-ink-3">{profile.pronouns} · </span>}
        <strong className="font-semibold text-ink">{profile.followers}</strong> followers ·{' '}
        <strong className="font-semibold text-ink">{profile.following}</strong> following
      </p>
      {profile.headline && <p className="mt-1.5 text-[13px]">{profile.headline}</p>}

      <ul className="mt-4 space-y-2 border-t border-line pt-4 text-[13px]">
        {primary && (
          <li className="flex items-center gap-2.5">
            <span
              className="flex size-4 shrink-0 items-center justify-center rounded-[3px] text-[7px] font-bold text-white"
              style={{ backgroundColor: monogramColor(primary.school) }}
              aria-hidden="true"
            >
              {monogram(primary.school)}
            </span>
            {[primary.school, primary.area].filter(Boolean).join(' · ')}
          </li>
        )}
        {profile.location && (
          <li className="flex items-center gap-2.5">
            <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
            {profile.location}
          </li>
        )}
      </ul>

      <div className="mt-4 border-t border-line pt-4">
        <h3 className="text-[14px] font-medium">Links</h3>
        <p className="text-[12px] text-ink-3">Point employers to your work</p>
        <ul className="mt-2.5 space-y-2">
          {[first, second].map((link, i) => {
            if (!link) return null
            const Icon = LINK_ICON[linkKind(link.url)]
            return (
              <li key={link.id} className="flex items-center gap-2.5 text-[13px]">
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">
                  {link.label}
                </a>
                {i === 1 && rest.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setEditing({ kind: 'links' })}
                    className="text-[12px] text-ink-3 hover:text-ink hover:underline"
                  >
                    +{rest.length} more
                  </button>
                )}
              </li>
            )
          })}
        </ul>
        <div className="mt-3 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setEditing({ kind: 'link', from: 'card' })}
            className="flex items-center gap-1.5 px-1 text-[13px] font-medium hover:underline"
          >
            <Plus size={14} aria-hidden="true" /> Add link
          </button>
          {profile.links.length > 0 && rest.length === 0 && (
            <button type="button" onClick={() => setEditing({ kind: 'links' })} className="text-[13px] text-ink-3 hover:underline">
              Manage
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
        {profile.badges.map((b) => (
          <span
            key={b.label}
            className={`rounded px-1.5 py-0.5 text-[12px] font-medium ${
              b.tone === 'accent' ? 'bg-accent-soft text-accent-ink' : 'bg-mint-soft text-mint-ink'
            }`}
          >
            ✦ {b.label}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <ShareMenu profile={profile} />
        <button
          type="button"
          onClick={() => setEditing({ kind: 'intro' })}
          className="rounded-md border border-line py-2 text-[13px] font-medium hover:bg-subtle"
        >
          Edit
        </button>
      </div>

      {editing?.kind === 'photo' && (
        <PhotoEditor
          name={profile.name}
          photoUrl={profile.photoUrl}
          zoom={profile.photoZoom}
          onClose={close}
          onSave={(photoUrl, photoZoom) => {
            update((p) => ({ ...p, photoUrl, photoZoom }))
            close()
            notify(photoUrl ? 'Photo updated' : 'Photo removed')
          }}
        />
      )}
      {editing?.kind === 'intro' && (
        <IntroEditor
          intro={{ name: profile.name, pronouns: profile.pronouns, headline: profile.headline, location: profile.location }}
          onClose={close}
          onSave={(intro) => {
            update((p) => ({ ...p, ...intro }))
            close()
            notify('Intro updated')
          }}
        />
      )}
      {editing?.kind === 'links' && (
        <LinksListModal
          firstName={firstName}
          links={profile.links}
          onClose={close}
          onAdd={() => setEditing({ kind: 'link', from: 'list' })}
          onEdit={(link) => setEditing({ kind: 'link', link, from: 'list' })}
        />
      )}
      {editing?.kind === 'link' && (
        <LinkForm
          initial={editing.link}
          onClose={() => setEditing(editing.from === 'list' ? { kind: 'links' } : null)}
          onSave={(link) => saveLink(link, editing.from)}
          onDelete={
            editing.link &&
            (() => {
              const id = editing.link!.id
              update((p) => ({ ...p, links: p.links.filter((l) => l.id !== id) }))
              setEditing(editing.from === 'list' ? { kind: 'links' } : null)
              notify('Link removed')
            })
          }
        />
      )}
    </div>
  )
}
