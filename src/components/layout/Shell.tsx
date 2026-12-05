import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SCHOOLS, rankFor } from '../../curriculum'
import { useProgress } from '../../engine/store'
import { schoolStats } from '../../engine/analytics'
import { Palette } from './Palette'
import { Bolt, Glyph } from '../ui/Glyph'
import { Celebrate, useReveal } from '../ui/Celebrate'
import { UpdatePrompt } from '../ui/UpdatePrompt'
import { AskPanel } from '../ui/AskPanel'
import { onSound, setSound, soundOn } from '../../lib/sfx'
import { today } from '../../engine/progress'
import { WARDENS, wardenReady } from '../../engine/review'

export function Shell() {
  const { store } = useProgress()
  const { rank, next, progress } = rankFor(store.xp)
  const stats = schoolStats(store)
  const [open, setOpen] = useState(false)
  const [palette, setPalette] = useState(false)
  const loc = useLocation()
  const [sound, setS] = useState(soundOn())
  useEffect(() => onSound(setS), [])
  const sparkDue = store.daily?.day !== today()
  const wardenAwake = WARDENS.some(w => !store.wardens?.[w.school] && wardenReady(store, w.school).ready)

  useEffect(() => { setOpen(false) }, [loc.pathname])
  useReveal(loc.pathname)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(true) }
      if (e.key === 'Escape') setPalette(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // The game owns the whole screen: no sidebar, no top bar.
  if (loc.pathname === '/') return (
    <div className="game-root">
      <Outlet />
      <Celebrate />
      <UpdatePrompt />
      <AskPanel />
      {palette && <Palette onClose={() => setPalette(false)} />}
    </div>
  )

  return (
    <div className="shell">
      <aside className={`rail ${open ? 'rail-open' : ''}`}>
        <Link to="/" className="brand">
          <Bolt />
          <span>
            <strong>Voltaica</strong>
            <em>electrical engineering academy</em>
          </span>
        </Link>

        <div className="rank-card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="eyebrow">Rank {rank.level}</span>
            <span className="mono tiny" style={{ color: 'var(--arc)' }}>{store.xp.toLocaleString()} XP</span>
          </div>
          <div className="rank-title">{rank.title}</div>
          <p className="tiny dim" style={{ margin: '.1rem 0 .55rem' }}>{rank.claim}</p>
          <div className="bar"><i style={{ width: `${progress * 100}%` }} /></div>
          <div className="tiny dim" style={{ marginTop: '.35rem' }}>
            {next ? `${(next.xp - store.xp).toLocaleString()} XP to ${next.title}` : 'Highest rank held'}
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" end className="nav-item"><Glyph name="spark" /> The Journey</NavLink>
          <NavLink to="/dashboard" className="nav-item"><Glyph name="gauge" /> Dashboard</NavLink>
          <NavLink to="/tree" className="nav-item"><Glyph name="tree" /> Knowledge tree</NavLink>
          <NavLink to="/history" className="nav-item"><Glyph name="clock" /> Historical journey</NavLink>
          <NavLink to="/mathematics" className="nav-item"><Glyph name="sigma" /> Mathematics track</NavLink>
          <NavLink to="/daily" className="nav-item"><Glyph name="flame" /> Daily Spark {sparkDue && <span className="nav-dot" title="Not played today" />}</NavLink>
          <NavLink to="/arena" className="nav-item"><Glyph name="atom" /> The Arena {wardenAwake && <span className="nav-dot" title="A warden is awake" />}</NavLink>
          <NavLink to="/trophies" className="nav-item"><Glyph name="check" /> Achievements</NavLink>
          <NavLink to="/trials" className="nav-item"><Glyph name="sword" /> Trials</NavLink>
          <NavLink to="/missions" className="nav-item"><Glyph name="flag" /> Engineering missions</NavLink>
        </nav>

        <div className="nav-section">
          <span className="eyebrow">The {SCHOOLS.length} schools</span>
          {SCHOOLS.map(s => {
            const st = stats.find(x => x.id === s.id)!
            return (
              <NavLink key={s.id} to={`/school/${s.id}`} className="school-item">
                <span className="school-num mono" style={{ color: s.colour }}>{s.numeral}</span>
                <span className="grow">
                  <span className="school-name truncate">{s.title}</span>
                  <span className="bar school-bar">
                    <i style={{ width: `${(st.mastered / st.total) * 100}%`, background: s.colour }} />
                  </span>
                </span>
                <span className="mono tiny dim">{st.mastered}/{st.total}</span>
              </NavLink>
            )
          })}
        </div>

        <footer className="rail-foot tiny dim">
          <NavLink to="/about" className="nav-item" style={{ padding: '.3rem .55rem' }}>
            <Glyph name="info" /> About &amp; progress data
          </NavLink>
        </footer>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="btn btn-ghost btn-sm burger" onClick={() => setOpen(o => !o)} aria-label="Toggle navigation">
            <Glyph name="menu" />
          </button>
          <button className="searchbtn" onClick={() => setPalette(true)}>
            <Glyph name="search" />
            <span className="grow">Search the curriculum…</span>
            <kbd className="mono tiny">⌘K</kbd>
          </button>
          <Link to="/" className="btn btn-sm btn-primary back-game" title="Back to the game">◂ Game</Link>
          <div className="row gap-2 topbar-right">
            <Link to="/daily" className={`chip ${sparkDue ? 'chip-due' : ''}`} title={sparkDue ? 'Today’s Daily Spark is waiting' : 'Consecutive days with work recorded'}>
              <Glyph name="flame" /> {store.streak.days}d
            </Link>
            <Link to="/trophies" className="chip mono hud-rank" title={`${store.xp.toLocaleString()} XP`}>
              <span>Lv {rank.level}<span className="hud-title"> · {rank.title}</span></span>
              <span className="hud-bar"><i style={{ width: `${progress * 100}%` }} /></span>
            </Link>
            <button className="chip" onClick={() => setSound(!sound)} aria-label={sound ? 'Mute sounds' : 'Turn sounds on'} title={sound ? 'Sounds on' : 'Sounds off'}>
              {sound ? '♪' : '♪̸'}
            </button>
          </div>
        </header>

        <main className="content" key={loc.pathname}>
          <Outlet />
        </main>
      </div>

      <Celebrate />
      <UpdatePrompt />
      <AskPanel />
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      {palette && <Palette onClose={() => setPalette(false)} />}
    </div>
  )
}
