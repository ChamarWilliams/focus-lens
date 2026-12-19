import type { ProfileTab } from '../types/profile'

interface ProfileTabsProps {
  active: ProfileTab
  onChange: (tab: ProfileTab) => void
  postCount: number
}

export function ProfileTabs({ active, onChange, postCount }: ProfileTabsProps) {
  const tabs: { id: ProfileTab; label: string; extra?: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview' },
    {
      id: 'posts',
      label: 'Posts',
      extra: <span className="rounded bg-chip px-1.5 text-[11px] text-ink-2">{postCount}</span>,
    },
    { id: 'viewers', label: 'Profile viewers' },
    {
      id: 'focusLens',
      label: 'Focus Lens',
      extra: (
        <span className="rounded-full bg-accent-soft px-1.5 text-[11px] font-semibold text-accent-ink">New</span>
      ),
    },
  ]

  return (
    <div role="tablist" aria-label="Profile sections" className="flex gap-5 overflow-x-auto overflow-y-hidden px-5 shadow-[inset_0_-1px_0_var(--fl-border)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map((t) => {
        const selected = active === t.id
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={selected}
            aria-controls={`panel-${t.id}`}
            onClick={() => onChange(t.id)}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 py-3 text-[14px] font-medium ${
              selected ? 'border-ink text-ink' : 'border-transparent text-ink-2 hover:text-ink'
            }`}
          >
            {t.label}
            {t.extra}
          </button>
        )
      })}
    </div>
  )
}
