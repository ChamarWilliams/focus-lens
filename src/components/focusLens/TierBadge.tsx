import type { DesirabilityTier } from '../../types/focusLens'

const STYLE: Record<DesirabilityTier, string> = {
  'Top Contender': 'bg-mint-soft text-mint-ink',
  Competitive: 'bg-sky-soft text-sky-ink',
  Stretch: 'bg-accent-soft text-accent-ink',
}

export function TierBadge({ tier, large }: { tier: DesirabilityTier; large?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-semibold ${STYLE[tier]} ${
        large ? 'px-3 py-1 text-[13px]' : 'px-2 py-0.5 text-[11px]'
      }`}
    >
      {tier}
    </span>
  )
}

export function LowDataBadge() {
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-line bg-subtle px-2 py-0.5 text-[11px] font-semibold text-ink-3">
      Low data
    </span>
  )
}
