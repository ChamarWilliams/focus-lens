import {
  Briefcase,
  Building2,
  CalendarDays,
  GraduationCap,
  House,
  Inbox,
  type LucideIcon,
  Rss,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react'

export type NavTarget = 'jobs' | 'profile'

interface NavItem {
  label: string
  icon: LucideIcon
  tag?: string
  /** Pages that exist in this prototype; everything else is shown muted. */
  target?: NavTarget
}

const GROUPS: NavItem[][] = [
  [
    { label: 'Home', icon: House },
    { label: 'Jobs', icon: Briefcase, target: 'jobs' },
    { label: 'Profile', icon: UserRound, target: 'profile' },
    { label: 'Career center', icon: GraduationCap },
    { label: 'Job tools', icon: Sparkles, tag: 'Beta' },
  ],
  [
    { label: 'Inbox', icon: Inbox },
    { label: 'Events', icon: CalendarDays },
    { label: 'People', icon: Users },
    { label: 'Employers', icon: Building2 },
    { label: 'Feed', icon: Rss },
  ],
]

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="Focus Lens">
      <rect width="32" height="32" rx="8" fill="var(--fl-accent)" />
      <circle cx="14" cy="14" r="6.5" fill="none" stroke="#111827" strokeWidth="3" />
      <path d="M19 19l5.5 5.5" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function SideNav({
  onNavigate,
  active,
  onSelect,
}: {
  onNavigate?: () => void
  active?: NavTarget | null
  onSelect?: (target: NavTarget) => void
}) {
  return (
    <nav aria-label="Main" className="flex h-full flex-col px-3 pb-3 pt-3 text-[14px]">
      <div className="mb-4 px-1">
        <LogoMark />
      </div>

      <div className="flex-1 overflow-y-auto">
        {GROUPS.map((group, i) => (
          <ul key={i} className="border-b border-line py-2 first:pt-0 last:border-b-0">
            {group.map(({ label, icon: Icon, tag, target }) => (
              <li key={label}>
                {target ? (
                  <a
                    href="#"
                    aria-current={active === target ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      onSelect?.(target)
                      onNavigate?.()
                    }}
                    className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 font-medium text-ink hover:bg-subtle ${
                      active === target ? 'bg-chip' : ''
                    }`}
                  >
                    <Icon size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Not part of this prototype"
                    className="flex cursor-default items-center gap-2.5 rounded-md px-2 py-1.5 text-ink-3/70"
                  >
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{label}</span>
                    {tag && <span className="rounded bg-chip px-1.5 py-px text-[11px] text-ink-3/70">{tag}</span>}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>

    </nav>
  )
}
