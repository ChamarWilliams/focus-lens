import { FlaskConical } from 'lucide-react'
import type { DemoState } from '../types/profile'
import { Dropdown, DropdownOption } from './ui/Dropdown'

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
  const current = STATES.find((s) => s.id === state)!.label
  return (
    <div className="sticky top-0 z-30 flex min-h-9 items-center justify-between gap-2 border-b border-line bg-subtle px-4 py-1 text-[12px] text-ink-3">
      <span className="flex items-center gap-1.5">
        <FlaskConical size={13} aria-hidden="true" />
        Prototype with made-up data
      </span>
      <Dropdown
        align="right"
        ariaLabel={`Demo state: ${current}`}
        label={
          <>
            <span className="text-ink-3">Demo state:</span> <span className="text-ink">{current}</span>
          </>
        }
        triggerClassName="flex items-center gap-1 rounded-md px-2 py-0.5 text-[12px] font-medium hover:bg-chip"
      >
        {(close) => (
          <div role="menu" aria-label="Demo state">
            {STATES.map((s) => (
              <DropdownOption
                key={s.id}
                selected={state === s.id}
                onSelect={() => {
                  onChange(s.id)
                  close()
                }}
              >
                {s.label}
              </DropdownOption>
            ))}
          </div>
        )}
      </Dropdown>
    </div>
  )
}
