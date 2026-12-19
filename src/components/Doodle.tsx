/** Original line-art empty-state doodle: an open notebook with a sparkle. */
export function NotebookDoodle({ size = 112 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 120 74" fill="none" aria-hidden="true">
      <path
        d="M14 60c10-3 22-3 32 2V20c-10-5-22-5-32-2z"
        fill="var(--fl-accent-soft)"
        stroke="#111827"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M78 60c-10-3-22-3-32 2V20c10-5 22-5 32-2z"
        fill="#fff"
        stroke="#111827"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M53 30h17M53 37h14M53 44h16" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M92 14l2.6 6.4L101 23l-6.4 2.6L92 32l-2.6-6.4L83 23l6.4-2.6z"
        fill="var(--fl-accent)"
        stroke="#111827"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M100 42c4 1 7 4 8 8" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="106" cy="38" r="2" fill="var(--fl-accent)" />
    </svg>
  )
}

/** Original line-art doodle for features that are still being built. */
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
