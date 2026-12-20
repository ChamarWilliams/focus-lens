import { ChevronDown } from 'lucide-react'
import { type ReactNode, useEffect, useId, useRef, useState } from 'react'

interface DropdownProps {
  label: ReactNode
  /** Highlights the trigger when a value is chosen. */
  active?: boolean
  icon?: ReactNode
  align?: 'left' | 'right'
  /** Hides the chevron, e.g. for icon-only triggers. */
  bare?: boolean
  triggerClassName?: string
  ariaLabel?: string
  children: (close: () => void) => ReactNode
}

/** A trigger button with a small popover panel that closes on Esc or an outside click. */
export function Dropdown({ label, active, icon, align = 'left', bare, triggerClassName, ariaLabel, children }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        className={
          triggerClassName ??
          `flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-[13px] font-medium ${
            active ? 'border-ink bg-subtle text-ink' : 'border-line text-ink hover:bg-subtle'
          }`
        }
      >
        {icon}
        {label}
        {!bare && <ChevronDown size={14} aria-hidden="true" className="text-ink-3" />}
      </button>
      {open && (
        <div
          id={panelId}
          className={`absolute top-full z-30 mt-1 min-w-[200px] rounded-lg border border-line bg-page p-1 shadow-[0_8px_24px_rgba(17,24,39,0.08)] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  )
}

/** A selectable row inside a Dropdown panel. */
export function DropdownOption({
  selected,
  onSelect,
  children,
  role = 'menuitemradio',
}: {
  selected?: boolean
  onSelect: () => void
  children: ReactNode
  role?: 'menuitemradio' | 'menuitemcheckbox' | 'menuitem'
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={role === 'menuitem' ? undefined : !!selected}
      onClick={onSelect}
      className={`flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-left text-[13px] hover:bg-subtle ${
        selected ? 'font-medium text-ink' : 'text-ink-2'
      }`}
    >
      <span>{children}</span>
      {selected && <span aria-hidden="true">✓</span>}
    </button>
  )
}
