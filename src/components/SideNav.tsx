import {
  Briefcase,
  Building2,
  CalendarDays,
  Compass,
  GraduationCap,
  House,
  Inbox,
  type LucideIcon,
  QrCode,
  Rss,
  Sparkles,
  Users,
  Wand2,
} from 'lucide-react'

interface NavItem {
  label: string
  icon: LucideIcon
  tag?: string
  dot?: boolean
}

const GROUPS: NavItem[][] = [
  [
    { label: 'Home', icon: House },
    { label: 'Jobs', icon: Briefcase },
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
  [
    { label: 'Skills lab', icon: Wand2, dot: true },
    { label: 'Portfolio', icon: Compass },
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

export type NavTarget = 'jobs'

export function SideNav({
  onNavigate,
  active,
  onSelect,
}: {
  onNavigate?: () => void
  active?: string | null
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
            {group.map(({ label, icon: Icon, tag, dot }) => (
              <li key={label}>
                <a
                  href="#"
                  aria-current={active === label ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    if (label === 'Jobs') onSelect?.('jobs')
                    onNavigate?.()
                  }}
                  className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 text-ink hover:bg-subtle ${
                    active === label ? 'bg-chip font-medium' : ''
                  }`}
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                  {tag && (
                    <span className="rounded bg-chip px-1.5 py-px text-[11px] text-ink-2">{tag}</span>
                  )}
                  {dot && <span className="size-1.5 rounded-full bg-dot" aria-label="New" />}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <button
        type="button"
        className="mt-2 flex items-center justify-center gap-2 rounded-md border border-line py-2 text-[13px] font-medium text-ink hover:bg-subtle"
      >
        <QrCode size={14} aria-hidden="true" />
        Get the app
      </button>
    </nav>
  )
}
