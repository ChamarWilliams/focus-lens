import { FlaskConical } from 'lucide-react'
import type { DemoState } from '../types/profile'

const STATES: { id: DemoState; label: string }[] = [
  { id: 'ready', label: 'Ready' },
  { id: 'loading', label: 'Loading' },
  { id: 'lowData', label: 'Low Data' },
  { id: 'error', label: 'Error' },
]

interface PrototypeBarProps {
  state: DemoState
  onChange: (state: DemoState) => void
}

export function PrototypeBar({ state, onChange }: PrototypeBarProps) {
  return (
    <div className="sticky top-0 z-30 flex min-h-9 flex-wrap items-center justify-between gap-2 border-b border-line bg-subtle px-4 py-1.5 text-[12px] text-ink-3">
      <span className="flex items-center gap-1.5">
        <FlaskConical size={13} aria-hidden="true" />
        Prototype with made-up data
      </span>
      <div className="flex items-center gap-2">
        <span id="demo-state-label">Demo state</span>
        <div
          role="radiogroup"
          aria-labelledby="demo-state-label"
          className="flex rounded-md border border-line bg-page p-0.5"
        >
          {STATES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={state === s.id}
              onClick={() => onChange(s.id)}
              className={`rounded px-2 py-0.5 font-medium transition-colors ${
                state === s.id ? 'bg-ink text-white' : 'text-ink-2 hover:bg-chip'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
