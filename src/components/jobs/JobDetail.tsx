import {
  ArrowLeft,
  Banknote,
  Bookmark,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  Circle,
  FileCheck,
  Link2,
  Mail,
  MapPin,
  Plus,
  Share2,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import type { TargetRole } from '../../types/focusLens'
import type { JobListing } from '../../types/jobs'
import type { StudentProfile } from '../../types/profile'
import { mockFocusContext } from '../../data/mockTargetRoles'
import { postedLabel, qualificationMet } from '../../utils/jobs'
import { Dropdown, DropdownOption } from '../ui/Dropdown'
import { useToast } from '../ui/toastContext'
import { CompanyMark } from './JobList'

interface JobDetailProps {
  job: JobListing
  role: TargetRole
  profile: StudentProfile
  saved: boolean
  onToggleSaved: () => void
  tracked: boolean
  onToggleTracked: () => void
  onUpdateProfile: () => void
  onBack: () => void
  quickCard: React.ReactNode
}

export function JobDetail({
  job,
  role,
  profile,
  saved,
  onToggleSaved,
  tracked,
  onToggleTracked,
  onUpdateProfile,
  onBack,
  quickCard,
}: JobDetailProps) {
  const notify = useToast()
  const [expanded, setExpanded] = useState(false)
  const quals = job.qualifications.map((q) => ({ q, met: qualificationMet(profile, mockFocusContext, q) }))
  const metCount = quals.filter((x) => x.met).length
  const paragraphs = expanded ? job.description : job.description.slice(0, 1)

  return (
    <article className="mx-auto max-w-[680px] px-5 py-6" aria-labelledby="job-title">
      <button
        type="button"
        onClick={onBack}
        className="-ml-1 mb-4 flex items-center gap-1 rounded-md px-1 py-1 text-[13px] font-medium text-ink-2 hover:bg-subtle lg:hidden"
      >
        <ArrowLeft size={15} aria-hidden="true" /> All jobs
      </button>

      <div className="flex items-center gap-3">
        <CompanyMark company={role.company} size={44} />
        <div>
          <p className="text-[15px] font-semibold">{role.company}</p>
          <p className="text-[12px] text-ink-3">{job.industry}</p>
        </div>
      </div>

      <h2 id="job-title" className="mt-4 text-[24px] font-semibold leading-tight">
        {role.title}
      </h2>
      <p className="mt-1 text-[12px] text-ink-3">
        Posted {postedLabel(job.postedDaysAgo).toLowerCase()} · Apply by {job.applyBy}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => {
            onToggleSaved()
            notify(saved ? 'Removed from saved jobs' : 'Saved')
          }}
          className="flex items-center gap-1.5 rounded-md border border-line-strong px-3 py-1.5 text-[13px] font-medium hover:bg-subtle"
        >
          <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          {saved ? 'Saved' : 'Save'}
        </button>

        <Dropdown
          label="Share"
          icon={<Share2 size={14} aria-hidden="true" />}
          triggerClassName="flex items-center gap-1.5 rounded-md border border-line-strong px-3 py-1.5 text-[13px] font-medium hover:bg-subtle"
        >
          {(close) => (
            <div role="menu" aria-label="Share job">
              <DropdownOption
                role="menuitem"
                onSelect={() => {
                  close()
                  notify('Link copied (prototype: nothing was copied)')
                }}
              >
                <span className="flex items-center gap-2">
                  <Link2 size={14} aria-hidden="true" /> Copy link
                </span>
              </DropdownOption>
              <DropdownOption
                role="menuitem"
                onSelect={() => {
                  close()
                  notify('Prototype: no email was sent')
                }}
              >
                <span className="flex items-center gap-2">
                  <Mail size={14} aria-hidden="true" /> Share via email
                </span>
              </DropdownOption>
            </div>
          )}
        </Dropdown>

        <button
          type="button"
          onClick={() => notify('Prototype: applications aren’t sent')}
          className="rounded-md bg-ink px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-ink/90"
        >
          Apply
        </button>

        <button
          type="button"
          onClick={() => notify('Prototype: resume tailoring isn’t part of this demo')}
          className="flex items-center gap-1.5 rounded-md border border-line-strong px-3 py-1.5 text-[13px] font-medium hover:bg-subtle"
        >
          <Sparkles size={14} aria-hidden="true" /> Tailor resume
        </button>

        <button
          type="button"
          aria-pressed={tracked}
          onClick={() => {
            onToggleTracked()
            notify(tracked ? 'Removed from Focus Lens' : 'Added to Focus Lens')
          }}
          className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium ${
            tracked ? 'border-mint-ink/30 bg-mint-soft text-mint-ink hover:bg-mint-soft/70' : 'border-line-strong hover:bg-subtle'
          }`}
        >
          {tracked ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
          {tracked ? 'In Focus Lens' : 'Add to Focus Lens'}
        </button>
      </div>

      <section className="mt-7 border-t border-line pt-5" aria-labelledby="glance-heading">
        <h3 id="glance-heading" className="text-[17px] font-semibold">
          At a glance
        </h3>
        <dl className="mt-3 space-y-3 text-[13px]">
          <GlanceRow icon={<Banknote size={16} aria-hidden="true" />} label="Pay">
            <span className="font-medium">{job.pay}</span>
          </GlanceRow>
          <GlanceRow icon={<MapPin size={16} aria-hidden="true" />} label="Location">
            <span className="font-medium">{job.workMode === 'Remote' ? 'Remote · United States' : role.location}</span>
            <span className="block text-ink-3">{job.workMode}</span>
          </GlanceRow>
          <GlanceRow icon={<Briefcase size={16} aria-hidden="true" />} label="Job type">
            <span className="font-medium">{job.type}</span>
            <span className="block text-ink-3">{job.dates}</span>
          </GlanceRow>
          <GlanceRow icon={<FileCheck size={16} aria-hidden="true" />} label="Work authorization">
            <span className="font-medium">{job.workAuth}</span>
          </GlanceRow>
        </dl>
      </section>

      <section className="mt-7 border-t border-line pt-5" aria-labelledby="desc-heading">
        <h3 id="desc-heading" className="text-[17px] font-semibold">
          Job description
        </h3>
        <div className="mt-2 space-y-2.5 text-[13px] leading-[1.6] text-ink-2">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {expanded && (
            <div>
              <p className="font-medium text-ink">What this job offers</p>
              <ul className="mt-1 list-disc pl-5">
                {job.offers.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((e) => !e)}
          className="mt-2 flex items-center gap-1 text-[13px] font-medium text-ink hover:underline"
        >
          {expanded ? 'Less' : 'More'}
          {expanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
        </button>
      </section>

      <section className="mt-7 border-t border-line pt-5" aria-labelledby="quals-heading">
        <h3 id="quals-heading" className="text-[17px] font-semibold">
          What they’re looking for
        </h3>
        <p className="mt-1 text-[13px] text-ink-2">
          {metCount === quals.length ? 'You match every qualification.' : `You match ${metCount} of ${quals.length} qualifications.`}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {quals.map(({ q, met }) => (
            <li
              key={q.label}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] ${
                met ? 'border-transparent bg-mint-soft font-medium text-mint-ink' : 'border-line text-ink-2'
              }`}
            >
              {met ? <CircleCheck size={13} aria-hidden="true" /> : <Circle size={13} aria-hidden="true" />}
              {q.label}
              <span className="sr-only">{met ? '(you match)' : '(not on your profile)'}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12px] text-ink-3">
          Matching is based on your profile.{' '}
          <button type="button" onClick={onUpdateProfile} className="font-medium text-link hover:underline">
            Update profile
          </button>
        </p>
      </section>

      <div className="mt-6">{quickCard}</div>
    </article>
  )
}

function GlanceRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <dt className="mt-px text-ink-2">
        {icon}
        <span className="sr-only">{label}</span>
      </dt>
      <dd>{children}</dd>
    </div>
  )
}
