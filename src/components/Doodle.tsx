/** Original line-art empty-state doodle: a magnifying lens. */
export function LensDoodle({ size = 112 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 120 74" fill="none" aria-hidden="true">
      <circle cx="52" cy="34" r="20" fill="var(--fl-accent-soft)" stroke="#111827" strokeWidth="1.6" />
      <path d="M44 28c3-4 8-6 13-5" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M66 49l14 14" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
      <path d="M88 16c3 0 5 2 5 5M92 30h6M86 10V6" stroke="var(--fl-accent)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
