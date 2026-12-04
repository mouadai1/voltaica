import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import type { ItemId, Out, RegionId, SkillId, StatId, World } from '../../world/types'
import { ITEMS, REGIONS, REGION_ORDER } from '../../world/data'
import { NIGHT, act, actionsFor, season, skillLevel, travelHours } from '../../world/engine'
import { useProgress } from '../../engine/store'
import { rankFor } from '../../curriculum/ranks'
import { CHAPTER_BY_ID } from '../../story'

const STAGES = ['Initial', 'Middle', 'Late', 'Peak']
const STAT_INFO: Record<StatId, string> = {
  body: 'Stamina, carrying, dangerous places',
  hands: 'Quality of what you make',
  mind: 'Depth of what the Instructor reveals',
  eye: 'Reading results, spotting dangers',
  voice: 'Teaching, trading, leading',
}

/** The sky band: a gradient that follows the hour. */
function sky(hour: number) {
  if (hour < 8) return 'linear-gradient(90deg,#2b1d3a,#c2774a 60%,#e8b06a)'
  if (hour < 17) return 'linear-gradient(90deg,#3a6ea5,#7fb2d9 60%,#cfe3ef)'
  if (hour < 20) return 'linear-gradient(90deg,#4a2b4f,#c0583b 60%,#f0a35e)'
  return 'linear-gradient(90deg,#070a18,#141b36 60%,#25294d)'
}

function Bar({ v, tone, label }: { v: number; tone: string; label: string }) {
  return (
    <div className="wv-bar" title={`${label} ${Math.round(v)}`}>
      <span className="wv-bar-l">{label}</span>
      <span className="wv-bar-track"><span className="wv-bar-fill" style={{ width: `${v}%`, background: tone }} /></span>
    </div>
  )
}

export function WorldView({ world, name, chapter, onChange, onCross }: {
  world: World; name: string; chapter: string
  onChange: (w: World) => void; onCross: () => void
}) {
  const [menu, setMenu] = useState<null | 'status' | 'skills' | 'pack'>(null)
  const [crossing, setCrossing] = useState(false)
  const bottom = useRef<HTMLDivElement>(null)
  const { store } = useProgress()
  const region = REGIONS[world.region]
  const actions = actionsFor(world)

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [world.tick])

  const run = (id: Parameters<typeof act>[1], target?: RegionId) => {
    const { w } = act(world, id, target)
    if (id === 'sleep-stone') {
      onChange(w); setCrossing(true)
      window.setTimeout(() => { setCrossing(false); onCross() }, 1900)
      return
    }
    onChange(w)
  }

  // Keyboard: 1–9 for actions, C for the character menu.
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      if (e.key === 'c' || e.key === 'C') { setMenu(m => (m ? null : 'status')); return }
      if (e.key === 'Escape') setMenu(null)
      const n = parseInt(e.key, 10)
      if (!menu && n >= 1 && n <= actions.length) run(actions[n - 1].id)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  })

  const { rank, next, progress } = rankFor(store.xp)
  const stage = STAGES[Math.min(3, Math.floor(progress * 4))]
  const night = world.hour >= NIGHT
  const recent = world.log.slice(-12)

  return (
    <div className={`wv ${night ? 'is-night' : ''}`}>
      <div className="wv-sky" style={{ background: sky(world.hour) }}>
        <span className="wv-sun" style={{ left: `${Math.min(96, Math.max(2, ((world.hour - 6) / 15) * 94))}%` }} />
      </div>

      <header className="wv-hud">
        <div className="grow">
          <span className="wv-when mono">Day {world.day} · {season(world.day)} · {String(Math.floor(world.hour)).padStart(2, '0')}:00</span>
          <strong className="wv-where">{region.name}</strong>
        </div>
        <div className="wv-bars">
          <Bar v={world.health} tone="#f87171" label="Health" />
          <Bar v={world.stamina} tone="#fbbf24" label="Stamina" />
          <Bar v={world.food} tone="#34d399" label="Food" />
        </div>
        <button className="btn btn-sm" onClick={() => setMenu('status')} title="Character (C)">{name === 'Apprentice' ? 'Character' : name} · {rank.title}</button>
      </header>

      <div className="wv-grid">
        <section className="wv-scene">
          <p className="wv-blurb">{region.blurb}</p>
          {!recent.length && (
            <div className="wv-out wv-narr">You come down from the hill with the stone’s hum still in your bones. The village is waking. Somewhere in your head, the stranger’s voice: <em>look at your village as if you had never seen it.</em></div>
          )}
          {recent.map((o, i) => (
            <div key={world.tick - recent.length + i} className="wv-turn">
              {o.map((x, j) => <div key={j} className={`wv-out wv-${x.kind}`}>{x.text}</div>)}
            </div>
          ))}
          <div ref={bottom} />
        </section>

        <aside className="wv-side">
          <div className="wv-card">
            <span className="eyebrow">Actions</span>
            <div className="wv-actions">
              {actions.map((a, i) => (
                <button key={a.id} className={`wv-act ${a.id === 'sleep-stone' ? 'wv-act-stone' : ''}`} onClick={() => run(a.id)} title={a.hint}>
                  <span className="mono tiny dim">{i + 1}</span>
                  <span className="grow">{a.label}</span>
                  {a.hours > 0 && <span className="tiny dim">{a.hours} h</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="wv-card">
            <span className="eyebrow">Travel</span>
            <div className="wv-map">
              {REGION_ORDER.filter(r => world.found.includes(r)).map(r => (
                <button key={r} className={`wv-place ${r === world.region ? 'is-here' : ''}`} disabled={r === world.region}
                  onClick={() => run('travel', r)}>
                  <span className="grow">{REGIONS[r].name}</span>
                  {r !== world.region && <span className="tiny dim">{travelHours(world.region, r)} h</span>}
                </button>
              ))}
              {world.found.length < REGION_ORDER.length && <span className="tiny dim">Explore to find more of the valley.</span>}
            </div>
          </div>

          <div className="wv-card">
            <span className="eyebrow">In the Hall next</span>
            <p className="small" style={{ margin: '.3rem 0 0' }}>{CHAPTER_BY_ID[chapter]?.title ?? chapter}</p>
            <p className="tiny dim" style={{ margin: '.2rem 0 0' }}>Sleep by the stone in the village to continue.</p>
          </div>
        </aside>
      </div>

      {crossing && createPortal(
        <div className="wv-cross" aria-hidden="true">
          <svg viewBox="0 0 400 240" className="wv-cross-art">
            {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M200 120 L${40 + i * 64} ${i % 2 ? 20 : 220}`} className="wv-cross-line" style={{ animationDelay: `${0.2 + i * 0.08}s` }} />)}
            <circle cx="200" cy="120" r="18" className="wv-cross-core" />
          </svg>
          <span className="wv-cross-text">The Hall of Currents</span>
        </div>, document.body
      )}

      {menu && createPortal(
        <div className="wv-menu-wrap" onClick={() => setMenu(null)}>
          <div className="wv-menu" onClick={e => e.stopPropagation()} role="dialog" aria-label="Character">
            <div className="row gap-2 wrap" style={{ marginBottom: '.8rem' }}>
              {(['status', 'skills', 'pack'] as const).map(t => (
                <button key={t} className={`btn btn-sm ${menu === t ? 'btn-primary' : ''}`} onClick={() => setMenu(t)}>
                  {t === 'status' ? 'Status' : t === 'skills' ? 'Skills' : 'Pack'}
                </button>
              ))}
              <Link className="btn btn-sm" to="/tree">Knowledge</Link>
              <span className="grow" />
              <button className="btn btn-ghost btn-sm" onClick={() => setMenu(null)}>Close</button>
            </div>

            {menu === 'status' && (
              <div className="wv-status">
                <div className="wv-realm">
                  <span className="eyebrow">Realm</span>
                  <h3 style={{ margin: '.2rem 0' }}>{rank.title} · {stage}</h3>
                  <span className="wv-bar-track" style={{ display: 'block' }}><span className="wv-bar-fill" style={{ width: `${progress * 100}%`, background: 'var(--cyan)' }} /></span>
                  <span className="tiny dim">{store.xp} XP{next ? ` · ${next.xp - store.xp} to ${next.title}` : ''}</span>
                </div>
                <table className="tbl" style={{ marginTop: '.8rem' }}>
                  <tbody>
                    {(Object.keys(world.stats) as StatId[]).map(s => (
                      <tr key={s}><td style={{ textTransform: 'capitalize' }}>{s}</td><td className="mono">{world.stats[s]}</td><td className="tiny dim">{STAT_INFO[s]}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {menu === 'skills' && (
              <table className="tbl">
                <tbody>
                  {(Object.keys(world.skills) as SkillId[]).map(s => {
                    const lv = skillLevel(world.skills[s])
                    return <tr key={s}><td style={{ textTransform: 'capitalize' }}>{s}</td><td className="mono">{lv}</td>
                      <td style={{ width: '50%' }}><span className="wv-bar-track" style={{ display: 'block' }}><span className="wv-bar-fill" style={{ width: `${lv * 10}%`, background: 'var(--ember)' }} /></span></td></tr>
                  })}
                </tbody>
              </table>
            )}

            {menu === 'pack' && (
              <div className="wv-pack">
                {(Object.keys(world.inv) as ItemId[]).filter(k => (world.inv[k] ?? 0) > 0).map(k => (
                  <div key={k} className="wv-item" title={ITEMS[k].note}>
                    <strong>{ITEMS[k].name}</strong><span className="mono">×{world.inv[k]}</span>
                    <span className="tiny dim">{ITEMS[k].note}</span>
                  </div>
                ))}
                {!Object.values(world.inv).some(n => (n ?? 0) > 0) && <p className="muted small">Your pack is empty.</p>}
              </div>
            )}
          </div>
        </div>, document.body
      )}
    </div>
  )
}

export type { Out }
