import { type ButtonHTMLAttributes, type ReactNode, useId } from 'react'
import type { DateRange, MonthYear } from '../../types/profile'
import { MONTHS } from '../../utils/format'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'

const VARIANTS: Record<Variant, string> = {
  primary: 'border border-ink bg-ink text-white hover:bg-ink/90',
  secondary: 'border border-line-strong bg-page text-ink hover:bg-subtle',
  danger: 'border border-red-300 bg-page text-red-700 hover:bg-red-50',
  ghost: 'text-ink hover:bg-subtle',
}

export function Button({
  variant = 'secondary',
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-[14px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${VARIANTS[variant]} ${className}`}
    />
  )
}

export const inputClass =
  'w-full rounded-lg border border-line-strong bg-page px-3 py-2.5 text-[14px] text-ink outline-none placeholder:text-ink-3 focus:border-ink focus:ring-2 focus:ring-ink/10 disabled:bg-subtle disabled:text-ink-3'

interface FieldProps {
  label: string
  htmlFor?: string
  required?: boolean
  optional?: boolean
  counter?: string
  error?: string
  children: ReactNode
}

export function Field({ label, htmlFor, required, optional, counter, error, children }: FieldProps) {
  return (
    <div className="mb-4">
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
          {label}
          {required && <span aria-hidden="true">*</span>}
          {optional && <span className="font-normal text-ink-3"> (optional)</span>}
        </label>
        {counter && <span className="text-[12px] text-ink-3">{counter}</span>}
      </div>
      {children}
      {error && (
        <p className="mt-1 text-[12px] text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

interface TextFieldProps {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  required?: boolean
  optional?: boolean
  max?: number
  type?: string
  error?: string
}

export function TextField({ label, value, onChange, placeholder, required, optional, max, type = 'text', error }: TextFieldProps) {
  const id = useId()
  return (
    <Field
      label={label}
      htmlFor={id}
      required={required}
      optional={optional}
      counter={max ? `${value.length} / ${max}` : undefined}
      error={error}
    >
      <input
        id={id}
        type={type}
        value={value}
        maxLength={max}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </Field>
  )
}

export function TextAreaField({
  label,
  value,
  onChange,
  max = 1000,
  rows = 5,
  placeholder,
  optional,
  hint,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  max?: number
  rows?: number
  placeholder?: string
  optional?: boolean
  hint?: string
}) {
  const id = useId()
  return (
    <Field label={label} htmlFor={id} optional={optional} counter={`${value.length} / ${max}`}>
      {hint && <p className="-mt-1 mb-2 text-[12px] text-ink-3">{hint}</p>}
      <textarea
        id={id}
        rows={rows}
        value={value}
        maxLength={max}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} resize-y leading-[1.5]`}
      />
    </Field>
  )
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  required,
  optional,
  placeholder = 'Select…',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
  required?: boolean
  optional?: boolean
  placeholder?: string
}) {
  const id = useId()
  return (
    <Field label={label} htmlFor={id} required={required} optional={optional}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Field>
  )
}

export function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="mb-4 flex w-fit cursor-pointer items-center gap-2.5 text-[14px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-[18px] cursor-pointer rounded accent-ink"
      />
      {label}
    </label>
  )
}

const THIS_YEAR = 2026
const YEARS = Array.from({ length: 16 }, (_, i) => THIS_YEAR + 4 - i)

function MonthYearFields({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string
  value: MonthYear
  onChange: (v: MonthYear) => void
  disabled?: boolean
}) {
  const id = useId()
  return (
    <fieldset className="mb-4" disabled={disabled}>
      <legend className={`mb-1.5 text-[13px] font-medium ${disabled ? 'text-ink-3' : 'text-ink'}`}>
        {label} <span className="font-normal text-ink-3">(optional)</span>
      </legend>
      <div className="grid grid-cols-2 gap-3">
        <select
          id={`${id}-m`}
          aria-label={`${label} month`}
          value={value.month ?? ''}
          onChange={(e) => onChange({ ...value, month: e.target.value ? Number(e.target.value) : null })}
          className={inputClass}
        >
          <option value="">Month</option>
          {MONTHS.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
        <select
          aria-label={`${label} year`}
          value={value.year ?? ''}
          onChange={(e) => onChange({ ...value, year: e.target.value ? Number(e.target.value) : null })}
          className={inputClass}
        >
          <option value="">Year</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
    </fieldset>
  )
}

export function DateRangeFields({
  value,
  onChange,
  currentLabel,
}: {
  value: DateRange
  onChange: (v: DateRange) => void
  currentLabel: string
}) {
  const startAfterEnd =
    !value.current &&
    value.start.year !== null &&
    value.end.year !== null &&
    (value.start.year > value.end.year ||
      (value.start.year === value.end.year && (value.start.month ?? 0) > (value.end.month ?? 13)))
  return (
    <>
      <Checkbox label={currentLabel} checked={value.current} onChange={(current) => onChange({ ...value, current })} />
      <MonthYearFields label="Start date" value={value.start} onChange={(start) => onChange({ ...value, start })} />
      <MonthYearFields
        label="End date"
        value={value.current ? { month: null, year: null } : value.end}
        onChange={(end) => onChange({ ...value, end })}
        disabled={value.current}
      />
      {startAfterEnd && (
        <p className="-mt-2 mb-4 text-[12px] text-red-700" role="alert">
          The end date is before the start date.
        </p>
      )}
    </>
  )
}
