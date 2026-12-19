import type { Suggestion } from '../types/profile'
import { Avatar } from './Avatar'

export function PeopleCard({ people }: { people: Suggestion[] }) {
  return (
    <section className="rounded-xl border border-line p-3.5" aria-labelledby="pymk-heading">
      <h3 id="pymk-heading" className="mb-2 text-[14px] font-medium">
        People you might know
      </h3>
      <ul className="space-y-1">
        {people.map((p) => (
          <li key={p.name} className="flex items-center gap-2.5 py-1.5">
            <Avatar initials={p.initials} size={36} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium">{p.name}</p>
              <p className="truncate text-[11px] text-ink-3">{p.subtitle}</p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-md border border-line px-3 py-1 text-[11px] font-medium hover:bg-subtle"
            >
              Message
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="mt-2 w-full rounded-md bg-subtle py-2 text-[13px] font-medium hover:bg-chip">
        See more
      </button>
    </section>
  )
}
