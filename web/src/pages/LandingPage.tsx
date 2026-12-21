/**
 * @author eLeet Coderz (Team 3)
 * @description The public home page: the "Forge great projects, together." hero over the smoke background, a
 *   preview of the app, the mission statement, the six features as an index, the sign-up call to action and the
 *   footer. The hero is always dark; everything below it follows the visitor's theme.
 * @traces SE-FR-16, SE-FR-21, SE-FR-26, SE-FR-01, SE-FR-04, SE-FR-19, SE-NFR-05
 */
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthProvider';
import { SmokeBackdrop } from '../shared/SmokeBackdrop';
import { GlitchText, Icon, Logo, SectionLabel } from '../shared/ui';

const FEATURES = [
  { icon: 'folder', title: 'Project details', text: 'Keep goals, tasks and status for every project in one organized place.' },
  { icon: 'calendar', title: 'Deadlines', text: 'See what is due and when, with calendar views, soft deadlines and timely reminders.' },
  { icon: 'users', title: 'Team', text: 'Assign tasks, mention teammates and see who is working on what.' },
  { icon: 'dollar', title: 'Costs', text: 'Track bids, budgets, stage costs and expenses to the cent and stay within budget.' },
  { icon: 'chart', title: 'Charts', text: 'Understand progress and time spent at a glance with clear visual reports.' },
  { icon: 'clock', title: 'Time tracking', text: 'Start, pause and stop a timer on your tasks and compare estimated with actual hours.' },
];

const MOCK_NAV = ['Home', 'Projects', 'Tasks', 'Charts', 'Cost', 'People', 'Calendar'];
const MOCK_STATS: [string, string, number | null][] = [['Tasks done', '64%', 64], ['Time tracked', '12h 30m', null], ['Budget used', '48%', 48]];
const MOCK_DEADLINES: [string, string, string][] = [['Lab report', 'Tue', 'border-warn/50 text-warn'], ['Mockup', 'Thu', 'border-info/50 text-info'], ['Science fair', 'Done', 'border-ok/50 text-ok']];

/** Page gutter, shared by every section. */
const SHELL = 'mx-auto w-full max-w-[1760px] px-5 sm:px-10';

function AppPreview() {
  return (
    <div className="border border-line bg-surface" aria-hidden>
      <div className="mono-label flex items-center justify-between border-b border-line px-4 py-2.5 text-muted">
        <span className="flex items-center gap-2"><span className="pulse-dot h-1.5 w-1.5 bg-accent" /> Sample dashboard</span>
        <span>/home</span>
      </div>
      <div className="flex">
        <div className="hidden w-52 border-r border-line p-4 md:block">
          {MOCK_NAV.map((item, i) => (
            <div key={item} className={`mono-label flex h-9 items-center justify-between px-2 ${i === 0 ? 'bg-surface-2 text-ink' : 'text-nav'}`}>
              {item}
              <span className={i === 0 ? 'text-accent' : 'text-muted'}>0{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1 p-5 sm:p-8">
          <p className="display text-[clamp(1.6rem,4vw,3.5rem)]">Good morning, Jordan</p>
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-3">
            {MOCK_STATS.map(([label, value, pct]) => (
              <div key={label} className="bg-surface p-4 sm:p-5">
                <p className="mono-label text-muted">{label}</p>
                <p className="stat mt-3 text-3xl">{value}</p>
                {pct ? <div className="mt-4 h-1 bg-line"><div className="h-1 bg-brand" style={{ width: `${pct}%` }} /></div> : null}
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mono-label border-b border-line pb-2 text-muted">Upcoming deadlines</p>
              {MOCK_DEADLINES.map(([name, when, tone]) => (
                <div key={name} className="flex items-center justify-between border-b border-line py-2.5 text-sm text-ink">
                  {name}
                  <span className={`pill ${tone}`}>{when}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="mono-label border-b border-line pb-2 text-muted">Task progress</p>
              <div className="mt-3 flex h-28 items-end gap-2">
                {[30, 50, 100, 45, 70, 40].map((h, i) => (
                  <div key={h} className={`flex-1 ${i === 2 ? 'bg-accent' : 'bg-volt'}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Band({ id, index, path, children }: { id?: string; index: string; path: string; children: ReactNode }) {
  return (
    <section id={id} className={`${SHELL} scroll-mt-8 pt-24 md:pt-36`}>
      <SectionLabel index={index} path={path} />
      {children}
    </section>
  );
}

export function LandingPage() {
  const { user } = useAuth();
  const primaryTo = user ? '/dashboard' : '/signup';
  return (
    <div className="min-h-screen bg-canvas">
      <section className="dark relative flex min-h-[100svh] flex-col overflow-hidden bg-canvas text-body">
        <SmokeBackdrop />
        <header className={`${SHELL} relative flex h-20 items-center justify-between gap-4`}>
          <Link to="/" className="group" aria-label="ProjectForge home"><Logo className="h-9" withName nameClass="hidden text-base sm:inline-block" /></Link>
          <nav className="mono-label hidden items-center gap-9 text-ink md:flex" aria-label="Sections">
            <a href="#mission" className="group"><GlitchText>Mission</GlitchText></a>
            <a href="#features" className="group"><GlitchText>Features</GlitchText></a>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-3">
            {user ? (
              <Link to="/dashboard" className="btn-primary">Open dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="btn text-ink hover:text-accent">Log in</Link>
                <Link to="/signup" className="btn-primary">Sign up</Link>
              </>
            )}
          </div>
        </header>
        <div className={`${SHELL} relative mt-auto pb-10 pt-24`}>
          <p className="mono-label flex items-center gap-2.5 text-ink">
            <span className="pulse-dot h-1.5 w-1.5 bg-accent" aria-hidden /> Built for student &amp; team projects
          </p>
          <h1 className="display mt-5 text-[12vw] leading-[0.94] sm:text-[min(9.4vw,10.5rem)]">
            Forge <br className="sm:hidden" />great <br />projects, <br />
            <span className="chrome-text inline-block pb-[0.06em]">together.</span>
          </h1>
          <div className="mt-9 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <p className="editorial max-w-2xl text-2xl leading-[1.15] text-ink md:text-[30px]">
              ProjectForge brings project details, deadlines, team members, costs, hours and charts into one clear workspace, so your team always knows what's next.
            </p>
            <div>
              <div className="flex flex-wrap gap-3">
                <Link to={primaryTo} className="btn-primary h-[52px] px-6">{user ? 'Go to your dashboard' : 'Sign up free'}</Link>
                {user ? null : <Link to="/login" className="btn-secondary h-[52px] px-6">Log in</Link>}
              </div>
              <p className="mono-label mt-4 text-nav">No credit card required.</p>
            </div>
          </div>
        </div>
      </section>

      <Band index="01" path="/preview">
        <div className="mt-8"><AppPreview /></div>
      </Band>

      <Band id="mission" index="02" path="/mission">
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <h2 className="editorial text-[clamp(2.25rem,5vw,5rem)] leading-[1.02] lg:col-span-8">Make project management simple, visible and shared by everyone on the team.</h2>
          <p className="self-end text-[17px] leading-[1.65] text-body lg:col-span-4">
            We believe good work happens when everyone can see the plan. ProjectForge turns scattered notes, spreadsheets and chats into a single place to organize, track and deliver projects on time and on budget.
          </p>
        </div>
      </Band>

      <Band id="features" index="03" path="/features">
        <h2 className="display mt-8 text-[clamp(2.25rem,6.4vw,7rem)]">Everything your project needs</h2>
        <ol className="mt-12 border-b border-line">
          {FEATURES.map((f, i) => (
            <li key={f.title} className="group grid items-center gap-x-6 gap-y-2 border-t border-line py-6 transition-colors hover:bg-accent/5 md:grid-cols-[3.5rem_1.1fr_1fr_3rem] md:py-7">
              <span className="mono-label text-muted transition-colors group-hover:text-accent">0{i + 1}</span>
              <h3 className="display text-[clamp(1.6rem,3.4vw,3.25rem)]"><GlitchText>{f.title}</GlitchText></h3>
              <p className="max-w-md text-[15px] leading-[1.6] text-body">{f.text}</p>
              <Icon name={f.icon} className="hidden h-6 w-6 justify-self-end text-muted transition-colors group-hover:text-accent md:block" />
            </li>
          ))}
        </ol>
      </Band>

      <Band index="04" path={user ? '/dashboard' : '/signup'}>
        <h2 className="display mt-8 max-w-[16ch] text-[clamp(2.5rem,8vw,9rem)]">Ready to forge your next project?</h2>
        <div className="mt-9 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="editorial text-2xl text-ink md:text-[28px]">Create your account and set up your first project in minutes.</p>
          <div className="flex flex-wrap gap-3">
            <Link to={primaryTo} className="btn-primary h-[52px] px-6">{user ? 'Open dashboard' : 'Sign up'}</Link>
            {user ? null : <Link to="/login" className="btn-secondary h-[52px] px-6">Log in</Link>}
          </div>
        </div>
      </Band>

      <footer className="mt-24 border-t border-line md:mt-36">
        <div className={`${SHELL} py-8`}>
          <div className="mono-label flex flex-col justify-between gap-5 text-body md:flex-row md:items-center">
            <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
              <a href="#mission" className="hover:text-ink">Mission</a>
              <a href="#features" className="hover:text-ink">Features</a>
              <Link to="/login" className="hover:text-ink">Log in</Link>
              <Link to="/signup" className="hover:text-ink">Sign up</Link>
            </nav>
            <p className="text-muted">© 2026 ProjectForge · CS 3354 Team 3</p>
          </div>
          <p className="display mt-10 whitespace-nowrap text-[8.5vw] leading-[0.9] sm:text-[min(8.9vw,10rem)] dark:chrome-text" aria-hidden>ProjectForge</p>
        </div>
      </footer>
    </div>
  );
}
