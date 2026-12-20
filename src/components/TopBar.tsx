import { Bell, Menu } from 'lucide-react'
import type { ReactNode } from 'react'
import type { StudentProfile } from '../types/profile'
import { initials } from '../utils/format'
import { Avatar } from './Avatar'

interface TopBarProps {
  profile: StudentProfile
  onOpenNav: () => void
  title: string
  /** Extra navigation shown next to the title, e.g. the Jobs sub-tabs. */
  children?: ReactNode
  onOpenProfile: () => void
  profileActive: boolean
}

export function TopBar({ profile, onOpenNav, title, children, onOpenProfile, profileActive }: TopBarProps) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-line px-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenNav}
          className="-ml-1 rounded-md p-1.5 text-ink hover:bg-subtle lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-[15px] font-medium">{title}</h1>
        {children}
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className="rounded-md p-1.5 text-ink hover:bg-subtle" aria-label="Notifications">
          <Bell size={17} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Your profile"
          aria-current={profileActive ? 'page' : undefined}
          className={`rounded-full ${profileActive ? 'ring-2 ring-ink ring-offset-2' : 'hover:opacity-90'}`}
        >
          <Avatar initials={initials(profile.name)} size={28} variant="illustrated" photoUrl={profile.photoUrl} zoom={profile.photoZoom} />
        </button>
      </div>
    </header>
  )
}
