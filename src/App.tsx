import { RotateCw, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import { OverviewTab } from './components/OverviewTab'
import { JobsPage } from './components/jobs/JobsPage'
import { useJobsState } from './components/jobs/useJobsState'
import { FocusLensTab } from './components/focusLens/FocusLensTab'
import { RoleSwitcher } from './components/focusLens/RoleSwitcher'
import { useFocusLensState } from './components/focusLens/useFocusLensState'
import { PostsTab, ViewersTab } from './components/OtherTabs'
import { PeopleCard } from './components/PeopleCard'
import { ProfileSummary } from './components/ProfileSummary'
import { ProfileTabs } from './components/ProfileTabs'
import { PrototypeBar } from './components/PrototypeBar'
import { SideNav } from './components/SideNav'
import { TopBar } from './components/TopBar'
import { ToastProvider } from './components/ui/toast'
import { mockProfile, peopleYouMightKnow, profileViewers } from './data/mockProfile'
import type { DemoState, ProfileTab, StudentProfile } from './types/profile'

function LoadingBlock() {
  return (
    <div className="space-y-6 px-5 py-6" aria-busy="true" aria-label="Loading profile">
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-2.5">
          <div className="h-4 w-32 animate-pulse rounded bg-chip" />
          <div className="h-3 w-full animate-pulse rounded bg-chip" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-chip" />
        </div>
      ))}
    </div>
  )
}

function ErrorBlock({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center px-5 py-12 text-center" role="alert">
      <p className="text-[16px] font-semibold">We couldn’t load this profile</p>
      <p className="mt-2 text-[13px] text-ink-2">Check your connection and try again.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-[13px] font-medium text-white"
      >
        <RotateCw size={14} aria-hidden="true" /> Try again
      </button>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <ProfilePage />
    </ToastProvider>
  )
}

type View = 'jobs' | 'profile'

function ProfilePage() {
  const [demoState, setDemoState] = useState<DemoState>('ready')
  // Jobs is the landing view so the Jobs → Focus Lens flow is visible right away.
  const [view, setView] = useState<View>('jobs')
  const [tab, setTab] = useState<ProfileTab>('overview')
  const [navOpen, setNavOpen] = useState(false)
  const [profile, setProfile] = useState<StudentProfile>(mockProfile)
  const update = useCallback((fn: (p: StudentProfile) => StudentProfile) => setProfile(fn), [])
  const fl = useFocusLensState(demoState === 'lowData')
  const js = useJobsState()
  const onFocusLens = tab === 'focusLens'

  const goTo = (next: View, nextTab?: ProfileTab) => {
    setView(next)
    if (nextTab) setTab(nextTab)
    window.scrollTo({ top: 0 })
  }
  const openFocusLens = (roleId: string) => {
    fl.track(roleId)
    fl.setRoleId(roleId)
    fl.setStage('applied')
    fl.setChecked(new Set())
    goTo('profile', 'focusLens')
  }
  const browseJobs = () => goTo('jobs')

  let panel
  if (demoState === 'loading') panel = <LoadingBlock />
  else if (demoState === 'error') panel = <ErrorBlock onRetry={() => setDemoState('ready')} />
  else if (tab === 'overview') panel = <OverviewTab profile={profile} update={update} />
  else if (tab === 'posts') panel = <PostsTab profile={profile} />
  else if (tab === 'viewers') panel = <ViewersTab viewers={profileViewers} />
  else
    panel = (
      <FocusLensTab
        profile={profile}
        update={update}
        fl={fl}
        onGoToOverview={() => {
          setTab('overview')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        onResetProfile={() => {
          setProfile(mockProfile)
          js.resetSaved()
        }}
        onBrowseJobs={browseJobs}
      />
    )

  return (
    <div className="flex min-h-screen flex-col">
      <PrototypeBar state={demoState} onChange={setDemoState} />

      <div className="flex flex-1">
        <aside className="sticky top-9 hidden h-[calc(100vh-2.25rem)] w-[212px] shrink-0 border-r border-line lg:block">
          <SideNav active={view === 'jobs' ? 'Jobs' : null} onSelect={() => goTo('jobs')} />
        </aside>

        {navOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-ink/30"
              aria-label="Close navigation"
              onClick={() => setNavOpen(false)}
            />
            <aside className="relative h-full w-[240px] bg-page shadow-sm">
              <button
                type="button"
                onClick={() => setNavOpen(false)}
                className="absolute right-2 top-2 rounded-md p-1.5 hover:bg-subtle"
                aria-label="Close navigation"
              >
                <X size={16} />
              </button>
              <SideNav active={view === 'jobs' ? 'Jobs' : null} onSelect={() => goTo('jobs')} onNavigate={() => setNavOpen(false)} />
            </aside>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar
            profile={profile}
            onOpenNav={() => setNavOpen(true)}
            title={view === 'jobs' ? 'Jobs' : 'Profile'}
            onOpenProfile={() => goTo('profile')}
            profileActive={view === 'profile'}
          >
            {view === 'jobs' && (
              <div role="tablist" aria-label="Jobs" className="ml-3 flex gap-1">
                {(['search', 'saved'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={js.tab === t}
                    onClick={() => {
                      js.setTab(t)
                      js.setShowDetailOnMobile(false)
                    }}
                    className={`rounded-md px-2 py-1 text-[13px] font-medium ${
                      js.tab === t ? 'bg-chip text-ink' : 'text-ink-2 hover:bg-subtle'
                    }`}
                  >
                    {t === 'search' ? 'Search' : 'Saved'}
                    {t === 'saved' && js.saved.size > 0 && <span className="ml-1 text-ink-3">{js.saved.size}</span>}
                  </button>
                ))}
              </div>
            )}
          </TopBar>

          {view === 'jobs' ? (
            <JobsPage
              js={js}
              fl={fl}
              profile={profile}
              demoState={demoState}
              onRetry={() => setDemoState('ready')}
              onOpenFocusLens={openFocusLens}
              onOpenProfile={() => goTo('profile', 'overview')}
            />
          ) : (
            <div className="grid flex-1 grid-cols-1 lg:grid-cols-[minmax(260px,1fr)_minmax(0,2fr)_minmax(260px,1fr)]">
              <div className="order-1 border-b border-line lg:order-none lg:border-b-0 lg:border-r">
                <div className="lg:sticky lg:top-9">
                  <ProfileSummary profile={profile} update={update} />
                </div>
              </div>

              <main className="order-3 min-w-0 lg:order-none lg:border-r lg:border-line">
                <ProfileTabs active={tab} onChange={setTab} postCount={0} />
                <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
                  {panel}
                </div>
              </main>

              {/* On small screens the role switcher sits above the Focus Lens content. */}
              <div className={`p-5 lg:order-none lg:pl-3 lg:pr-4 ${onFocusLens ? 'order-2 border-b border-line lg:border-b-0' : 'order-4'}`}>
                <div className="lg:sticky lg:top-14">
                  {onFocusLens && demoState !== 'loading' && demoState !== 'error' ? (
                    <RoleSwitcher profile={profile} fl={fl} onBrowseJobs={browseJobs} />
                  ) : (
                    <PeopleCard people={peopleYouMightKnow} />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
