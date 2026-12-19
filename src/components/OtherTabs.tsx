import { Eye } from 'lucide-react'
import type { ProfileViewer, StudentProfile } from '../types/profile'
import { initials } from '../utils/format'
import { Avatar } from './Avatar'
import { LensDoodle, NotebookDoodle } from './Doodle'

export function PostsTab({ profile }: { profile: StudentProfile }) {
  return (
    <div className="flex flex-col items-center px-5 py-6">
      <div className="flex w-full max-w-md items-center gap-3 rounded-xl border border-line px-3 py-2.5">
        <Avatar initials={initials(profile.name)} size={30} variant="illustrated" photoUrl={profile.photoUrl} zoom={profile.photoZoom} />
        <input
          type="text"
          placeholder="Share something with the community…"
          className="w-full bg-transparent text-[13px] outline-none placeholder:text-ink-3"
          aria-label="Write a post"
        />
      </div>
      <div className="mt-8">
        <NotebookDoodle />
      </div>
      <p className="mt-4 text-[16px] font-semibold">No posts yet</p>
      <p className="mt-2 text-center text-[13px] text-ink-2">
        Share what you’re building, learning or looking for.
      </p>
    </div>
  )
}

export function ViewersTab({ viewers }: { viewers: ProfileViewer[] }) {
  return (
    <div className="px-5 py-6">
      <p className="text-[13px] text-ink-2">
        <strong className="font-semibold text-ink">{viewers.length} people</strong> viewed your profile in the last 2
        weeks.
      </p>
      <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
        {viewers.map((v) => (
          <li key={v.label} className="flex items-center gap-3 px-4 py-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-chip text-ink-3">
              <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-medium">{v.label}</p>
              <p className="text-[12px] text-ink-3">{v.detail}</p>
            </div>
            <span className="shrink-0 text-[12px] text-ink-3">{v.when}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FocusLensPlaceholder() {
  return (
    <div className="flex flex-col items-center px-5 py-12 text-center">
      <LensDoodle />
      <p className="mt-4 text-[16px] font-semibold">Focus Lens is coming in Phase 3</p>
      <p className="mt-2 max-w-sm text-[13px] text-ink-2">
        See how you stack up for a target role, what to work on next, and what past applicants say about each stage.
      </p>
    </div>
  )
}
