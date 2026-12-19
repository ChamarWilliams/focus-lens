import type { DateRange, LinkKind, MonthYear } from '../types/profile'

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function formatMonthYear(m: MonthYear): string {
  if (!m.year) return ''
  return m.month ? `${MONTHS[m.month - 1]} ${m.year}` : String(m.year)
}

export function formatRange(r: DateRange): string {
  const start = formatMonthYear(r.start)
  const end = r.current ? 'Present' : formatMonthYear(r.end)
  if (!start && !end) return ''
  if (!start) return end
  if (!end) return start
  return `${start} – ${end}`
}

export function emptyRange(): DateRange {
  return { start: { month: null, year: null }, end: { month: null, year: null }, current: false }
}

export function range(
  startMonth: number,
  startYear: number,
  end: [number, number] | 'present',
): DateRange {
  return {
    start: { month: startMonth, year: startYear },
    end: end === 'present' ? { month: null, year: null } : { month: end[0], year: end[1] },
    current: end === 'present',
  }
}

const SMALL_WORDS = new Set(['of', 'the', 'and', 'at', 'for', '&'])

export function monogram(name: string): string {
  const words = name.split(/\s+/).filter((w) => w && !SMALL_WORDS.has(w.toLowerCase()))
  return words
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')
}

export function initials(name: string): string {
  return monogram(name) || '?'
}

const MONOGRAM_COLORS = ['#1e3a8a', '#0f766e', '#7c2d12', '#4c1d95', '#334155', '#9d174d']

export function monogramColor(name: string): string {
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return MONOGRAM_COLORS[h % MONOGRAM_COLORS.length]!
}

export function newId(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

/** "First item + 2 more" */
export function summarize(items: string[]): string | null {
  if (items.length === 0) return null
  return items.length === 1 ? items[0]! : `${items[0]} + ${items.length - 1} more`
}

export function linkKind(url: string): LinkKind {
  const u = url.toLowerCase()
  if (u.includes('linkedin.com')) return 'linkedin'
  if (u.includes('github.com')) return 'github'
  return 'web'
}

export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '')
}

export function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url)
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname.includes('.')
  } catch {
    return false
  }
}

export function rangeIsValid(r: DateRange): boolean {
  if (r.current || r.start.year === null || r.end.year === null) return true
  if (r.start.year !== r.end.year) return r.start.year < r.end.year
  return (r.start.month ?? 0) <= (r.end.month ?? 13)
}
