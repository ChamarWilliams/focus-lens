interface AvatarProps {
  initials: string
  size?: number
  variant?: 'illustrated' | 'plain'
  photoUrl?: string | null
  zoom?: number
}

/** Invented avatar: an uploaded photo if set, otherwise an abstract illustration or initials. */
export function Avatar({ initials, size = 40, variant = 'plain', photoUrl, zoom = 1 }: AvatarProps) {
  if (photoUrl) {
    return (
      <div className="shrink-0 overflow-hidden rounded-full bg-chip" style={{ width: size, height: size }}>
        <img
          src={photoUrl}
          alt=""
          className="size-full object-cover"
          style={{ transform: `scale(${zoom})` }}
          draggable={false}
        />
      </div>
    )
  }
  if (variant === 'plain') {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-full bg-chip font-semibold text-ink-2"
        style={{ width: size, height: size, fontSize: size * 0.34 }}
        aria-hidden="true"
      >
        {initials}
      </div>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0 rounded-full" aria-hidden="true">
      <defs>
        <linearGradient id="fl-av-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe6d9" />
          <stop offset="1" stopColor="#dcebff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#fl-av-bg)" />
      <circle cx="32" cy="26" r="11" fill="#7c4a2d" />
      <path d="M21 25c0-8 5-13 11-13s11 5 11 13c-3-4-7-6-11-6s-8 2-11 6z" fill="#2b1b14" />
      <path d="M12 64c2-13 10-20 20-20s18 7 20 20z" fill="#ff7a45" />
    </svg>
  )
}
