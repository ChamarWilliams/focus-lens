import { BookOpen, Check, Hammer, Highlighter, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import type { FocusItemKind, FocusPlanItem } from '../../types/focusLens'
import { Button } from '../ui/controls'

const KIND: Record<FocusItemKind, { label: string; icon: LucideIcon }> = {
  learn: { label: 'Learn', icon: BookOpen },
  build: { label: 'Build', icon: Hammer },
  highlight: { label: 'Highlight', icon: Highlighter },
}

export function FocusPlan({
  items,
  checked,
  onToggle,
  onClear,
  onApply,
  onGoToOverview,
  firstName,
}: {
  items: FocusPlanItem[]
  checked: Set<string>
  onToggle: (id: string) => void
  onClear: () => void
  onApply: (items: FocusPlanItem[]) => void
  onGoToOverview: () => void
  firstName: string
}) {
  const [added, setAdded] = useState<string[] | null>(null)
  const selected = items.filter((i) => checked.has(i.id))

  return (
    <section aria-labelledby="plan-heading">
      <h3 id="plan-heading" className="text-[16px] font-semibold">
        Your focus plan
      </h3>
      <p className="mb-3 text-[12px] text-ink-3">
        Gaps between your profile and past hires, ranked by how many points each one adds. Check items to see what-if.
      </p>

      {added && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-mint-soft px-3 py-2.5 text-[13px] text-mint-ink" role="status">
          <span className="flex items-center gap-1.5">
            <Check size={15} aria-hidden="true" /> Added to {firstName}’s mock profile: {added.join(', ')}
          </span>
          <button type="button" onClick={onGoToOverview} className="font-semibold underline">
            View on Overview
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line-strong px-4 py-6 text-center text-[13px] text-ink-2">
          Nothing left to close here. Your profile covers every gap tracked for this role and cohort.
        </p>
      ) : (
        <ol className="space-y-2">
          {items.map((item, i) => {
            const { label, icon: Icon } = KIND[item.kind]
            const on = checked.has(item.id)
            return (
              <li key={item.id}>
                <label
                  className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition-colors ${
                    on ? 'border-ink bg-subtle' : 'border-line hover:bg-subtle'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => onToggle(item.id)}
                    className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-ink"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] tabular-nums text-ink-3">{i + 1}.</span>
                      <span className="inline-flex items-center gap-1 rounded bg-chip px-1.5 py-px text-[11px] font-semibold text-ink-2">
                        <Icon size={12} aria-hidden="true" /> {label}
                      </span>
                      <span className="text-[14px] font-semibold">{item.title}</span>
                    </span>
                    <span className="mt-1 block text-[12px] leading-[1.5] text-ink-2">{item.detail}</span>
                  </span>
                  <span className="shrink-0 self-start rounded-full bg-accent-soft px-2 py-0.5 text-[12px] font-semibold tabular-nums text-accent-ink">
                    +{item.impact} pts
                  </span>
                </label>
              </li>
            )
          })}
        </ol>
      )}

      {items.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] text-ink-3">
            {selected.length} of {items.length} selected
            {selected.length > 0 && (
              <>
                {' · '}
                <button type="button" onClick={onClear} className="underline hover:text-ink">
                  Clear
                </button>
              </>
            )}
          </span>
          <Button
            variant="primary"
            disabled={selected.length === 0}
            onClick={() => {
              setAdded(selected.map((s) => s.title.replace(/^(Learn|Build): /, '').replace(/^Add (.+) to your skills$/, '$1')))
              onApply(selected)
            }}
          >
            Add to Mock Profile
          </Button>
        </div>
      )}
    </section>
  )
}
