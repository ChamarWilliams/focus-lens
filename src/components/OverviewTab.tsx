import { Building2, Pencil, Plus, Users } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import type { EducationItem, OrganizationItem, ProjectItem, StudentProfile, WorkItem } from '../types/profile'
import { displayUrl, formatRange, monogram, monogramColor, summarize } from '../utils/format'
import { EducationForm, OrganizationForm, WorkForm } from './editors/EntryForms'
import { CoursesEditor, LanguagesEditor, ProjectsEditor } from './editors/ListEditors'
import { AboutEditor, LookingForEditor, LookingForView, SkillsEditor } from './editors/SectionEditors'
import { useToast } from './ui/toastContext'

type Update = (fn: (p: StudentProfile) => StudentProfile) => void

type Editing =
  | { kind: 'lookingForView' | 'lookingFor' | 'about' | 'skills' | 'courses' | 'languages' }
  | { kind: 'projects'; startWithNew: boolean }
  | { kind: 'work'; item?: WorkItem }
  | { kind: 'education'; item?: EducationItem }
  | { kind: 'organization'; item?: OrganizationItem }
  | null

const SKILLS_COLLAPSED = 12

function Section({
  title,
  action = 'edit',
  onAction,
  children,
}: {
  title: string
  action?: 'edit' | 'add'
  onAction: () => void
  children: ReactNode
}) {
  const Icon = action === 'edit' ? Pencil : Plus
  return (
    <section className="border-b border-line px-5 py-6 last:border-b-0">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-[18px] font-semibold">{title}</h3>
        <button
          type="button"
          onClick={onAction}
          className="rounded-md p-1.5 text-ink-2 hover:bg-subtle"
          aria-label={`${action === 'edit' ? 'Edit' : 'Add to'} ${title}`}
        >
          <Icon size={15} strokeWidth={1.75} />
        </button>
      </div>
      {children}
    </section>
  )
}

function RowEdit({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="rounded-md p-1.5 text-ink-3 hover:bg-subtle" aria-label={`Edit ${label}`}>
      <Pencil size={13} strokeWidth={1.75} />
    </button>
  )
}

function TextButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mt-3 text-[13px] font-medium hover:underline">
      {children}
    </button>
  )
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="text-[13px] text-ink-3">{children}</p>
}

function ProjectThumb({ kind }: { kind: NonNullable<ProjectItem['thumbnail']> }) {
  return (
    <div
      className="hidden h-[58px] w-[104px] shrink-0 overflow-hidden rounded-md border border-line bg-[#0f172a] sm:block"
      aria-hidden="true"
    >
      <svg viewBox="0 0 104 58" className="size-full">
        {kind === 'chart' && (
          <>
            <path d="M8 44l16-10 14 6 16-18 14 8 16-14 12 6" stroke="#ff7a45" strokeWidth="2" fill="none" />
            <path d="M8 50h88" stroke="#334155" />
          </>
        )}
        {kind === 'map' && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={10 + i * 22} y={14} width="16" height="30" rx="2" fill="#1e293b" stroke="#475569" />
            ))}
            <rect x="32" y="26" width="16" height="18" rx="2" fill="#ff7a45" />
          </>
        )}
        {kind === 'terminal' && (
          <>
            <path d="M10 16l6 5-6 5" stroke="#7dd3fc" strokeWidth="2" fill="none" />
            <path d="M22 26h20M10 36h50M10 44h34" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  )
}

/** Replace the item with a matching id, or add it at the top. */
function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  return list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list]
}

export function OverviewTab({ profile, update }: { profile: StudentProfile; update: Update }) {
  const [editing, setEditing] = useState<Editing>(null)
  const [skillsExpanded, setSkillsExpanded] = useState(false)
  const notify = useToast()
  const close = () => setEditing(null)
  const save = (fn: (p: StudentProfile) => StudentProfile, message = 'Profile updated') => {
    update(fn)
    close()
    notify(message)
  }

  const lf = profile.lookingFor
  const lookingForPills = [...lf.jobTypes, summarize(lf.roles), summarize(lf.industries), ...lf.locations].filter(
    (x): x is string => !!x,
  )
  const visibleSkills = skillsExpanded ? profile.skills : profile.skills.slice(0, SKILLS_COLLAPSED)

  return (
    <div>
      <Section title="Looking for" onAction={() => setEditing({ kind: 'lookingFor' })}>
        {lookingForPills.length ? (
          <div className="flex flex-wrap gap-2">
            {lookingForPills.map((p) => (
              <span key={p} className="rounded bg-sky-soft px-2 py-0.5 text-[12px] font-medium text-sky-ink">
                {p}
              </span>
            ))}
          </div>
        ) : (
          <Empty>Tell employers what kind of work you want.</Empty>
        )}
        <TextButton onClick={() => setEditing({ kind: 'lookingForView' })}>View all</TextButton>
      </Section>

      <Section title="About" onAction={() => setEditing({ kind: 'about' })}>
        {profile.about ? (
          <p className="whitespace-pre-line text-[13px] leading-[1.55]">{profile.about}</p>
        ) : (
          <Empty>Add a short summary about yourself.</Empty>
        )}
      </Section>

      <Section title="Skills" onAction={() => setEditing({ kind: 'skills' })}>
        {profile.skills.length ? (
          <div className="flex flex-wrap gap-2">
            {visibleSkills.map((s) => (
              <span key={s} className="rounded bg-chip px-2 py-0.5 text-[12px]">
                {s}
              </span>
            ))}
          </div>
        ) : (
          <Empty>Add skills so employers can find you.</Empty>
        )}
        {profile.skills.length > SKILLS_COLLAPSED && (
          <TextButton onClick={() => setSkillsExpanded((x) => !x)}>
            {skillsExpanded ? 'Show fewer' : `Show all ${profile.skills.length}`}
          </TextButton>
        )}
      </Section>

      <Section title="Work experience" action="add" onAction={() => setEditing({ kind: 'work' })}>
        {profile.work.length ? (
          <ul className="space-y-5">
            {profile.work.map((w) => (
              <li key={w.id} className="flex gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded border border-line text-ink-3">
                  <Building2 size={15} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[14px] font-semibold">{w.title}</p>
                      <p className="text-[12px] text-ink-3">
                        {[w.org, w.type, formatRange(w.range)].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <RowEdit label={w.title} onClick={() => setEditing({ kind: 'work', item: w })} />
                  </div>
                  {w.description && <p className="mt-1.5 whitespace-pre-line text-[13px] leading-[1.55]">{w.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>Add jobs, internships and research roles.</Empty>
        )}
      </Section>

      <Section title="Education" action="add" onAction={() => setEditing({ kind: 'education' })}>
        <ul className="space-y-5">
          {profile.education.map((e) => (
            <li key={e.id} className="flex gap-3">
              <div
                className="flex size-8 shrink-0 items-center justify-center rounded text-[11px] font-bold text-white"
                style={{ backgroundColor: monogramColor(e.school) }}
                aria-hidden="true"
              >
                {monogram(e.school)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[14px] font-semibold">{[e.level, e.area].filter(Boolean).join(', ')}</p>
                    <p className="text-[12px] text-ink-2 underline">{e.school}</p>
                    <p className="text-[12px] text-ink-3">{formatRange(e.range)}</p>
                    {e.description && <p className="mt-1 text-[13px]">{e.description}</p>}
                  </div>
                  <div className="flex items-center gap-1">
                    {e.primary && (
                      <span className="rounded border border-line bg-subtle px-1.5 py-px text-[11px] text-ink-2">Primary</span>
                    )}
                    <RowEdit label={e.school} onClick={() => setEditing({ kind: 'education', item: e })} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Courses" action={profile.courses.length ? 'edit' : 'add'} onAction={() => setEditing({ kind: 'courses' })}>
        {profile.courses.length ? (
          <ul className="flex flex-wrap gap-2">
            {profile.courses.map((c) => (
              <li key={c.id} className="flex items-center gap-1.5 rounded bg-chip px-2 py-0.5 text-[12px]">
                {c.name}
                {c.code && <span className="text-ink-3">{c.code}</span>}
                {c.assistant && <span className="rounded bg-mint-soft px-1 text-[10px] font-semibold text-mint-ink">TA</span>}
              </li>
            ))}
          </ul>
        ) : (
          <Empty>List courses that relate to the work you want.</Empty>
        )}
      </Section>

      <Section title="Organizations" action="add" onAction={() => setEditing({ kind: 'organization' })}>
        {profile.organizations.length ? (
          <ul className="space-y-5">
            {profile.organizations.map((o) => (
              <li key={o.id} className="flex gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded border border-line text-ink-3">
                  <Users size={15} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[14px] font-semibold">{o.name}</p>
                      <p className="text-[12px] text-ink-3">{[o.position, formatRange(o.range)].filter(Boolean).join(' · ')}</p>
                    </div>
                    <RowEdit label={o.name} onClick={() => setEditing({ kind: 'organization', item: o })} />
                  </div>
                  {o.description && <p className="mt-1.5 text-[13px] leading-[1.55]">{o.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>Add clubs, teams and volunteer groups.</Empty>
        )}
      </Section>

      <Section title="Projects" action="add" onAction={() => setEditing({ kind: 'projects', startWithNew: true })}>
        {profile.projects.length ? (
          <ul className="space-y-5">
            {profile.projects.map((p) => (
              <li key={p.id} className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold">{p.name}</p>
                      {(p.role || formatRange(p.range)) && (
                        <p className="text-[12px] text-ink-3">{[p.role, formatRange(p.range)].filter(Boolean).join(' · ')}</p>
                      )}
                    </div>
                    <RowEdit label={p.name} onClick={() => setEditing({ kind: 'projects', startWithNew: false })} />
                  </div>
                  {p.description && <p className="mt-1 line-clamp-2 text-[13px] leading-[1.55]">{p.description}</p>}
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[13px] font-medium underline">
                      {displayUrl(p.url)}
                    </a>
                  )}
                </div>
                {p.thumbnail && <ProjectThumb kind={p.thumbnail} />}
              </li>
            ))}
          </ul>
        ) : (
          <Empty>Show something you built.</Empty>
        )}
      </Section>

      <Section title="Languages" onAction={() => setEditing({ kind: 'languages' })}>
        {profile.languages.length ? (
          <ul className="space-y-1.5">
            {profile.languages.map((l) => (
              <li key={l.id} className="text-[13px]">
                <span className="font-medium">{l.name}</span> <span className="text-ink-3">· {l.proficiency}</span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>Add languages you speak.</Empty>
        )}
      </Section>

      {editing?.kind === 'lookingForView' && (
        <LookingForView value={lf} onEdit={() => setEditing({ kind: 'lookingFor' })} onClose={close} />
      )}
      {editing?.kind === 'lookingFor' && (
        <LookingForEditor value={lf} onClose={close} onSave={(lookingFor) => save((p) => ({ ...p, lookingFor }))} />
      )}
      {editing?.kind === 'about' && (
        <AboutEditor about={profile.about} onClose={close} onSave={(about) => save((p) => ({ ...p, about }))} />
      )}
      {editing?.kind === 'skills' && (
        <SkillsEditor skills={profile.skills} onClose={close} onSave={(skills) => save((p) => ({ ...p, skills }))} />
      )}
      {editing?.kind === 'work' && (
        <WorkForm
          initial={editing.item}
          onClose={close}
          onSave={(w) => save((p) => ({ ...p, work: upsert(p.work, w) }))}
          onDelete={editing.item && (() => save((p) => ({ ...p, work: p.work.filter((x) => x.id !== editing.item!.id) }), 'Experience removed'))}
        />
      )}
      {editing?.kind === 'education' && (
        <EducationForm
          initial={editing.item}
          onClose={close}
          onSave={(e) =>
            save((p) => ({
              ...p,
              education: upsert(
                e.primary ? p.education.map((x) => ({ ...x, primary: false })) : p.education,
                e,
              ),
            }))
          }
          onDelete={
            editing.item &&
            (() => save((p) => ({ ...p, education: p.education.filter((x) => x.id !== editing.item!.id) }), 'Education removed'))
          }
        />
      )}
      {editing?.kind === 'organization' && (
        <OrganizationForm
          initial={editing.item}
          onClose={close}
          onSave={(o) => save((p) => ({ ...p, organizations: upsert(p.organizations, o) }))}
          onDelete={
            editing.item &&
            (() =>
              save((p) => ({ ...p, organizations: p.organizations.filter((x) => x.id !== editing.item!.id) }), 'Organization removed'))
          }
        />
      )}
      {editing?.kind === 'courses' && (
        <CoursesEditor courses={profile.courses} onClose={close} onSave={(courses) => save((p) => ({ ...p, courses }))} />
      )}
      {editing?.kind === 'languages' && (
        <LanguagesEditor languages={profile.languages} onClose={close} onSave={(languages) => save((p) => ({ ...p, languages }))} />
      )}
      {editing?.kind === 'projects' && (
        <ProjectsEditor
          projects={profile.projects}
          startWithNew={editing.startWithNew}
          onClose={close}
          onSave={(projects) => save((p) => ({ ...p, projects }))}
        />
      )}
    </div>
  )
}
