import { CircleX, Search, X } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { inputClass } from './controls'

function rank(options: string[], query: string, exclude: string[]): string[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const taken = new Set(exclude.map((e) => e.toLowerCase()))
  const starts: string[] = []
  const contains: string[] = []
  for (const o of options) {
    const l = o.toLowerCase()
    if (taken.has(l)) continue
    if (l.startsWith(q)) starts.push(o)
    else if (l.includes(q)) contains.push(o)
  }
  return [...starts, ...contains].slice(0, 8)
}

interface ComboProps {
  label: string
  options: string[]
  exclude?: string[]
  placeholder?: string
  value: string
  onValueChange: (v: string) => void
  onPick: (v: string) => void
  allowCustom?: boolean
  required?: boolean
}

/** Search box with a suggestion list (ARIA combobox). */
function Combo({ label, options, exclude = [], placeholder, value, onValueChange, onPick, allowCustom = true }: ComboProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const matches = useMemo(() => rank(options, value, exclude), [options, value, exclude])
  const custom = value.trim()
  const showCustom =
    allowCustom && custom.length > 0 && !matches.some((m) => m.toLowerCase() === custom.toLowerCase())
  const items = showCustom ? [...matches, custom] : matches
  const expanded = open && items.length > 0

  const pick = (v: string) => {
    onPick(v)
    setActive(0)
  }

  return (
    <div className="relative">
      <input
        id={id}
        role="combobox"
        aria-label={label}
        aria-expanded={expanded}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={expanded ? `${id}-opt-${active}` : undefined}
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          onValueChange(e.target.value)
          setOpen(true)
          setActive(0)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setOpen(true)
            setActive((a) => Math.min(a + 1, items.length - 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActive((a) => Math.max(a - 1, 0))
          } else if (e.key === 'Enter') {
            e.preventDefault()
            const choice = items[active]
            if (expanded && choice) pick(choice)
          } else if (e.key === 'Escape' && expanded) {
            e.stopPropagation()
            setOpen(false)
          }
        }}
        className={`${inputClass} pr-16`}
      />
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center gap-1.5 text-ink-2">
        {value && (
          <button
            type="button"
            className="pointer-events-auto rounded-full p-0.5 hover:bg-subtle"
            aria-label={`Clear ${label}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onValueChange('')}
          >
            <CircleX size={17} strokeWidth={1.5} />
          </button>
        )}
        <Search size={18} strokeWidth={1.75} aria-hidden="true" />
      </div>
      {expanded && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute inset-x-0 top-full z-10 mt-1 max-h-64 overflow-y-auto rounded-lg border border-line bg-page py-1"
        >
          {items.map((item, i) => (
            <li
              key={item + i}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(item)}
              className={`cursor-pointer px-4 py-2.5 text-[14px] ${i === active ? 'bg-subtle' : ''}`}
            >
              {showCustom && i === items.length - 1 ? (
                <>
                  Add “<strong className="font-semibold">{item}</strong>”
                </>
              ) : (
                item
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Single-value search field, e.g. School or Area of study. */
export function SuggestField({
  label,
  value,
  onChange,
  options,
  required,
  optional,
  placeholder = 'Search',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
  required?: boolean
  optional?: boolean
  placeholder?: string
}) {
  return (
    <div className="mb-4">
      <p className="mb-1.5 text-[13px] font-medium">
        {label}
        {required && <span aria-hidden="true">*</span>}
        {optional && <span className="font-normal text-ink-3"> (optional)</span>}
      </p>
      <Combo label={label} options={options} placeholder={placeholder} value={value} onValueChange={onChange} onPick={onChange} />
    </div>
  )
}

/** Multi-value search with removable chips, e.g. Skills or Roles. */
export function ChipSearch({
  label,
  values,
  onChange,
  options,
  placeholder = 'Search',
  hideLabel,
}: {
  label: string
  values: string[]
  onChange: (v: string[]) => void
  options: string[]
  placeholder?: string
  hideLabel?: boolean
}) {
  const [query, setQuery] = useState('')
  return (
    <div className="mb-5">
      {!hideLabel && <p className="mb-1.5 text-[13px] font-medium">{label}</p>}
      <Combo
        label={label}
        options={options}
        exclude={values}
        placeholder={placeholder}
        value={query}
        onValueChange={setQuery}
        onPick={(v) => {
          if (!values.some((x) => x.toLowerCase() === v.toLowerCase())) onChange([...values, v])
          setQuery('')
        }}
      />
      {values.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`Selected ${label.toLowerCase()}`}>
          {values.map((v) => (
            <li
              key={v}
              className="flex items-center gap-1 rounded-md border border-line py-1 pl-2.5 pr-1 text-[13px]"
            >
              {v}
              <button
                type="button"
                onClick={() => onChange(values.filter((x) => x !== v))}
                className="rounded p-0.5 hover:bg-subtle"
                aria-label={`Remove ${v}`}
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
