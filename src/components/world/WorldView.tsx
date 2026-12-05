import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import type { ItemId, Out, RegionId, SkillId, StatId, World } from '../../world/types'
import { ITEMS, REGIONS, REGION_ORDER } from '../../world/data'
import { NIGHT, act, actionsFor, season, skillLevel, travelHours } from '../../world/engine'
import {
  EXPERIMENTS, JAR, RECIPES, SOURCE, buildJars, canCraft, canTry, craft, foilFor, jarNeeds, jarPhysics, tryExperiment,
  type JarPlan, type Recipe,
} from '../../world/crafting'
import { PILE, buildPile, pileNeeds, pilePhysics, type PilePlan } from '../../world/crafting'
import { BENCHES, benchReady, buildBench, initPlan, type BenchDef, type Plan } from '../../world/benches'
import { PEOPLE, QUESTS, accept, complete, questsOf, questState, type PersonId } from '../../world/quests'
import { VILLAGERS } from '../../world/data'
import { useProgress } from '../../engine/store'
import { storyReward } from '../../engine/progress'
import { rankFor } from '../../curriculum/ranks'
import { CHAPTER_BY_ID } from '../../story'
import { Markup } from '../../lib/Markup'

const STAGES = ['Initial', 'Middle', 'Late', 'Peak']
const STAT_INFO: Record<StatId, string> = {
  body: 'Stamina, carrying, dangerous places',
  hands: 'Quality of what you make',
  mind: 'Grows when your predictions hold and your insights land',
  eye: 'Reading results, spotting dangers',
  voice: 'Teaching, trading, leading',
}
type Tab = 'status' | 'skills' | 'pack' | 'people' | 'workshop' | 'design' | 'journal'
const TABS: { id: Tab; label: string; key?: string }[] = [
  { id: 'status', label: 'Status', key: 'C' }, { id: 'skills', label: 'Skills' }, { id: 'pack', label: 'Pack' }, { id: 'people', label: 'Quests', key: 'Q' },
  { id: 'workshop', label: 'Workshop', key: 'W' }, { id: 'design', label: 'Design bench' }, { id: 'journal', label: 'Journal', key: 'J' },
]

/** The sky band: a gradient that follows the hour. */
function sky(hour: number) {
  if (hour < 8) return 'linear-gradient(90deg,#2b1d3a,#c2774a 60%,#e8b06a)'
  if (hour < 17) return 'linear-gradient(90deg,#3a6ea5,#7fb2d9 60%,#cfe3ef)'
  if (hour < 20) return 'linear-gradient(90deg,#4a2b4f,#c0583b 60%,#f0a35e)'
  return 'linear-gradient(90deg,#070a18,#141b36 60%,#25294d)'
}

function Bar({ v, tone, label }: { v: number; tone: string; label: string }) {
  return (
    <div className={`wv-bar ${v < 25 ? 'is-low' : ''}`} title={`${label} ${Math.round(v)}`}>
      <span className="wv-bar-l">{label}</span>
      <span className="wv-bar-track"><span className="wv-bar-fill" style={{ width: `${v}%`, background: tone }} /></span>
    </div>
  )
}

function Sigil() {
  return (
    <svg viewBox="0 0 32 32" className="wv-sigil" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5" />
      <path d="M17.5 5 L11 17 H16 L14.5 27 L21 14.5 H16 Z" fill="currentColor" />
    </svg>
  )
}

interface Toast { id: number; kind: Out['kind'] | 'xp'; text: string }

export function WorldView({ world, name, chapter, known, onChange, onCross, nav }: {
  world: World; name: string; chapter: string; known: string[]
  onChange: (w: World) => void; onCross: () => void; nav?: ReactNode
}) {
  const [menu, setMenu] = useState<Tab | null>(null)
  const [person, setPerson] = useState<PersonId>('ossa')
  const [crossing, setCrossing] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const bottom = useRef<HTMLDivElement>(null)
  const toastId = useRef(0)
  const { store, apply } = useProgress()
  const region = REGIONS[world.region]
  const actions = actionsFor(world)

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [world.tick])

  const toast = (items: { kind: Toast['kind']; text: string }[]) => {
    const add = items.map(x => ({ ...x, id: ++toastId.current }))
    if (!add.length) return
    setToasts(t => [...t, ...add].slice(-4))
    window.setTimeout(() => setToasts(t => t.filter(x => !add.some(a => a.id === x.id))), 3800)
  }
  const surface = (out: Out[]) => toast(out.filter(o => o.kind === 'skill' || (o.kind === 'event' && o.text.length < 90)))
  const reward = (key: string, xp: number, why: string) => {
    if ((store.story ?? []).includes(key)) return
    apply(storyReward(key, xp, why))
    toast([{ kind: 'xp', text: `+${xp} XP · ${why}` }])
  }

  const run = (id: Parameters<typeof act>[1], target?: RegionId) => {
    const { w, out } = act(world, id, target)
    if (id === 'sleep-stone') {
      onChange(w); setCrossing(true)
      window.setTimeout(() => { setCrossing(false); onCross() }, 1900)
      return
    }
    surface(out)
    onChange(w)
  }

  const doCraft = (r: Recipe) => {
    const { w, out } = craft(world, r.id, known)
    surface(out)
    if (w !== world && r.know) reward(`craft:${r.id}`, 20, `Made ${r.name.toLowerCase()} from the Hall’s key`)
    onChange(w)
  }

  const doTry = (id: string) => {
    const res = tryExperiment(world, id, known)
    surface(res.out)
    const e = EXPERIMENTS.find(x => x.id === id)!
    if (res.understood) reward(`exp:${id}`, e.xp, `Insight — ${e.insight}`)
    onChange(res.w)
    setMenu(null)
  }

  // Keyboard: 1–9 actions, C character, W workshop, J journal, Esc closes.
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      if (crossing) return
      const k = e.key.toLowerCase()
      if (k === 'c') { setMenu(m => (m === 'status' ? null : 'status')); return }
      if (k === 'w') { setMenu(m => (m === 'workshop' ? null : 'workshop')); return }
      if (k === 'j') { setMenu(m => (m === 'journal' ? null : 'journal')); return }
      if (k === 'q') { setMenu(m => (m === 'people' ? null : 'people')); return }
      if (e.key === 'Escape') { setMenu(null); return }
      if (menu && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const i = TABS.findIndex(x => x.id === menu)
        setMenu(TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length].id)
        return
      }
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
  const ready = RECIPES.filter(r => canCraft(world, r, known).ok).length
  const nextUnlocks = RECIPES.filter(r => r.know === chapter)
  const here = (Object.keys(PEOPLE) as PersonId[]).filter(id => PEOPLE[id].where === world.region)
  const questReady = QUESTS.filter(q => questState(world, q, known) === 'ready').length
  const doQuest = (id: string, how: 'accept' | 'complete') => {
    if (how === 'accept') { onChange(accept(world, id)); toast([{ kind: 'event', text: `Quest: ${QUESTS.find(q => q.id === id)!.title}` }]); return }
    const { w, out } = complete(world, id)
    surface(out)
    const q = QUESTS.find(x => x.id === id)!
    if (w !== world) reward(`quest:${id}`, q.xp, `Quest — ${q.title}`)
    onChange(w)
  }

  return (
    <div className={`wv ${night ? 'is-night' : ''}`}>
      <div className="wv-sky" style={{ background: sky(world.hour) }}>
        <span className="wv-sun" style={{ left: `${Math.min(96, Math.max(2, ((world.hour - 6) / 15) * 94))}%` }} />
      </div>

      <header className="wv-hud">
        <div className="grow">
          <span className="wv-when mono">Day {world.day} · {season(world.day)} · {String(Math.floor(world.hour)).padStart(2, '0')}:00</span>
          <strong key={world.region} className="wv-where">{region.name}</strong>
        </div>
        <div className="wv-bars">
          <Bar v={world.health} tone="#f87171" label="Health" />
          <Bar v={world.stamina} tone="#fbbf24" label="Stamina" />
          <Bar v={world.food} tone="#34d399" label="Food" />
        </div>
        <nav className="wv-nav" aria-label="Valley">
          <button className="btn btn-sm" onClick={() => setMenu('status')} title="Character (C)">{name === 'Apprentice' ? 'Character' : name} · {rank.title}</button>
          <button className="btn btn-sm" onClick={() => setMenu('workshop')} title="Workshop (W)">Workshop{ready > 0 && <span className="wv-dot">{ready}</span>}</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setMenu('people')} title="Quests (Q)">Quests{questReady > 0 && <span className="wv-dot">{questReady}</span>}</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setMenu('journal')} title="Journal (J)">Journal</button>
          {nav}
        </nav>
      </header>

      <div className="wv-grid">
        <section className="wv-scene">
          <p key={world.region} className="wv-blurb">{region.blurb}</p>
          {!recent.length && (
            <div className="wv-out wv-narr">You come down from the hill with the stone’s hum still in your bones. The village is waking. Somewhere in your head, the stranger’s voice: <em>look at your village as if you had never seen it.</em></div>
          )}
          {recent.map((o, i) => (
            <div key={world.tick - recent.length + i} className={`wv-turn ${i === recent.length - 1 ? 'is-new' : ''}`}>
              {o.map((x, j) => <div key={j} className={`wv-out wv-${x.kind}`}><Markup text={x.text} /></div>)}
            </div>
          ))}
          <div ref={bottom} />
        </section>

        <aside className="wv-side">
          <div className="wv-card wv-actions-card">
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

          {here.length > 0 && (
            <div className="wv-card">
              <span className="eyebrow">People</span>
              <div className="wv-people">
                {here.map(id => {
                  const qs = questsOf(world, id, known)
                  const mark = qs.some(x => x.s === 'ready') ? 'ready' : qs.some(x => x.s === 'offered') ? 'offered' : ''
                  return (
                    <button key={id} className={`wv-person ${mark ? `is-${mark}` : ''}`} onClick={() => { setPerson(id); setMenu('people') }} title={PEOPLE[id].role}>
                      <span className="wv-face">{PEOPLE[id].name[0]}</span>
                      <span className="grow">{PEOPLE[id].name}<span className="tiny dim" style={{ display: 'block' }}>{PEOPLE[id].role}</span></span>
                      {mark === 'ready' && <span className="wv-mark ready" title="Ready to hand in">✓</span>}
                      {mark === 'offered' && <span className="wv-mark" title="Has something to ask">!</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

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

          <div className="wv-card wv-hall-card">
            <span className="eyebrow">In the Hall next</span>
            <p className="small" style={{ margin: '.3rem 0 0' }}>{CHAPTER_BY_ID[chapter]?.title ?? chapter}</p>
            {nextUnlocks.length > 0 && <p className="tiny" style={{ margin: '.3rem 0 0', color: '#a5f3fc' }}>Will reveal: {nextUnlocks.map(r => r.name).join(', ')}</p>}
            <p className="tiny dim" style={{ margin: '.2rem 0 0' }}>Sleep by the stone in the village to continue.</p>
          </div>
        </aside>
      </div>

      {createPortal(
        <div className="wv-toasts" aria-live="polite">
          {toasts.map(t => <div key={t.id} className={`wv-toast wv-toast-${t.kind}`}>{t.text}</div>)}
        </div>, document.body
      )}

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
            <div className="wv-tabs" role="tablist">
              {TABS.map(t => (
                <button key={t.id} role="tab" aria-selected={menu === t.id} className={`wv-tab ${menu === t.id ? 'is-on' : ''}`} onClick={() => setMenu(t.id)}>
                  {t.label}{t.key && <span className="wv-key">{t.key}</span>}
                </button>
              ))}
              <span className="grow" />
              <button className="btn btn-ghost btn-sm" onClick={() => setMenu(null)} aria-label="Close">Esc ✕</button>
            </div>

            <div key={menu} className="wv-pane">
              {menu === 'status' && (
                <div className="wv-status">
                  <div className="wv-realm">
                    <span className="eyebrow">Realm</span>
                    <h3 style={{ margin: '.2rem 0' }}>{rank.title} · {stage}</h3>
                    <span className="wv-bar-track" style={{ display: 'block' }}><span className="wv-bar-fill" style={{ width: `${progress * 100}%`, background: 'var(--cyan)' }} /></span>
                    <span className="tiny dim">{store.xp} XP{next ? ` · ${next.xp - store.xp} to ${next.title}` : ''} · {known.filter(k => k !== 'prologue').length} chapters learned in the Hall</span>
                  </div>
                  <table className="tbl" style={{ marginTop: '.8rem' }}>
                    <tbody>
                      {(Object.keys(world.stats) as StatId[]).map(s => (
                        <tr key={s}><td style={{ textTransform: 'capitalize' }}>{s}</td><td className="mono">{world.stats[s]}</td><td className="tiny dim">{STAT_INFO[s]}</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="row gap-2 wrap" style={{ marginTop: '.8rem' }}>
                    <Link className="btn btn-sm" to="/tree">Knowledge tree</Link>
                    <Link className="btn btn-ghost btn-sm" to="/dashboard">Dashboard</Link>
                  </div>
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
                    <div key={k} className={`wv-item wv-item-${ITEMS[k].kind}`} title={ITEMS[k].note}>
                      <strong>{ITEMS[k].name}</strong><span className="mono">×{world.inv[k]}</span>
                      <span className="tiny dim">{ITEMS[k].note}</span>
                    </div>
                  ))}
                  {!Object.values(world.inv).some(n => (n ?? 0) > 0) && <p className="muted small">Your pack is empty.</p>}
                </div>
              )}

              {menu === 'people' && <People world={world} known={known} person={person} setPerson={setPerson} here={here} onQuest={doQuest} />}
              {menu === 'workshop' && <Workshop world={world} known={known} onCraft={doCraft} onTry={doTry} onDesign={() => setMenu('design')} />}
              {menu === 'design' && <Benches world={world} known={known}
                onJar={(w, good, outcome) => {
                  if (good) reward('jar-plan', 50, 'Predicted the jar before building it')
                  if (outcome === 'sound') reward('jar-built', 60, 'Built and fired a working Leyden jar')
                  onChange(w)
                }}
                onPile={(w, good, outcome) => {
                  if (good) reward('pile-plan', 60, 'Predicted the pile’s current before building it')
                  if (outcome === 'sound') reward('pile-built', 70, 'Split water with a Voltaic pile')
                  onChange(w)
                }}
                onBench={(b, w, predicted, built) => {
                  if (predicted) reward(`${b.id}-plan`, 60, `Predicted it before building: ${b.title.toLowerCase()}`)
                  if (built) reward(`${b.id}-built`, 80, `Built: ${b.title.toLowerCase()}`)
                  onChange(w)
                }} />}
              {menu === 'journal' && <Journal world={world} />}
            </div>
          </div>
        </div>, document.body
      )}
    </div>
  )
}

/* ── the workshop ───────────────────────────────────────────────── */

function Needs({ world, r }: { world: World; r: Recipe }) {
  return (
    <span className="wv-needs">
      {(Object.entries(r.needs) as [ItemId, number][]).map(([k, n]) => {
        const have = world.inv[k] ?? 0
        return <span key={k} className={`wv-chip ${have >= n ? 'ok' : 'no'}`} title={SOURCE[k] ? `Found: ${SOURCE[k]}` : ITEMS[k].note}>{ITEMS[k].name} {Math.min(have, n)}/{n}</span>
      })}
      {(r.tools ?? []).map(t => <span key={t} className={`wv-chip tool ${(world.inv[t] ?? 0) ? 'ok' : 'no'}`}>uses {ITEMS[t].name.toLowerCase()}</span>)}
      {r.at && <span className={`wv-chip tool ${world.flags.includes(`built:${r.at}`) ? 'ok' : 'no'}`}>at the {r.at}</span>}
    </span>
  )
}

function Workshop({ world, known, onCraft, onTry, onDesign }: {
  world: World; known: string[]; onCraft: (r: Recipe) => void; onTry: (id: string) => void; onDesign: () => void
}) {
  const rows = RECIPES.map(r => ({ r, s: canCraft(world, r, known) }))
  const order = (x: typeof rows[number]) => (x.s.ok ? 0 : x.s.sealed ? 2 : 1)
  rows.sort((a, b) => order(a) - order(b))
  const jarOpen = known.includes('org-04')
  return (
    <div className="wv-shop">
      <span className="eyebrow">Make</span>
      <div className="wv-recipes">
        {rows.map(({ r, s }) => {
          if (!s.ok && s.sealed) {
            return (
              <div key={r.id} className="wv-recipe is-sealed">
                <div className="row gap-2"><strong className="grow">{r.name}</strong><span className="tiny dim">sealed</span></div>
                <span className="tiny dim">The Hall will teach this in “{CHAPTER_BY_ID[s.sealed]?.title ?? s.sealed}”.</span>
              </div>
            )
          }
          return (
            <div key={r.id} className={`wv-recipe ${s.ok ? 'is-ready' : ''}`}>
              <div className="row gap-2">
                <strong className="grow">{r.name}</strong>
                <span className="tiny dim">{r.hours} h · {r.skill}{r.min ? ` ${r.min}+` : ''}</span>
                <button className="btn btn-sm btn-primary" disabled={!s.ok} onClick={() => onCraft(r)}>{r.builds ? 'Build' : 'Make'}</button>
              </div>
              <Needs world={world} r={r} />
              {r.key && <div className="wv-key-quote"><Sigil /><span>{r.key}</span></div>}
              {!s.ok && <span className="tiny" style={{ color: '#fca5a5' }}>Still needed: {s.missing.join(', ')}</span>}
            </div>
          )
        })}
      </div>

      <span className="eyebrow" style={{ marginTop: '1rem' }}>Design</span>
      <div className={`wv-recipe ${jarOpen ? '' : 'is-sealed'}`}>
        <div className="row gap-2">
          <strong className="grow">Leyden jar</strong>
          {jarOpen ? <button className="btn btn-sm" onClick={onDesign}>Open the bench ▸</button> : <span className="tiny dim">sealed</span>}
        </div>
        <span className="tiny dim">{jarOpen ? 'Choose the foil area, the glass thickness, and how many jars. The numbers decide whether it sparks, cracks, or knocks you down.' : `The Hall will teach this in “${CHAPTER_BY_ID['org-04']?.title ?? 'org-04'}”.`}</span>
      </div>

      <span className="eyebrow" style={{ marginTop: '1rem' }}>Try</span>
      <div className="wv-recipes">
        {EXPERIMENTS.map(e => {
          const can = canTry(world, e)
          const done = world.flags.includes(`insight:${e.id}`)
          return (
            <div key={e.id} className={`wv-recipe ${can ? 'is-ready' : ''}`}>
              <div className="row gap-2">
                <strong className="grow">{e.name}{done && <span className="wv-insight-mark"> ✦</span>}</strong>
                <button className="btn btn-sm" disabled={!can} onClick={() => onTry(e.id)}>Try</button>
              </div>
              <span className="tiny dim">Needs {e.needs.map(k => ITEMS[k].name.toLowerCase()).join(', ')}, in the village.{!known.includes(e.lesson) && ' You will see the effect; the Hall explains it.'}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── the design bench: numbers before materials ─────────────────── */

const fmt = (x: number, d = 3) => (Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 1 ? x.toFixed(2) : x.toPrecision(d))

function DesignBench({ world, known, onBuilt }: {
  world: World; known: string[]
  onBuilt: (w: World, out: Out[], predictedWell: boolean, outcome: string) => void
}) {
  const [plan, setPlan] = useState<JarPlan>({ area: 0.05, thick: 3, n: 1 })
  const [pc, setPc] = useState('')
  const [pw, setPw] = useState('')
  const [last, setLast] = useState<Out[] | null>(null)
  const ph = useMemo(() => jarPhysics(plan), [plan])
  const theory = known.includes('phys-08')
  const needs = jarNeeds(plan)
  const enough = (Object.entries(needs) as [ItemId, number][]).every(([k, n]) => (world.inv[k] ?? 0) >= n) && (world.inv.globe ?? 0) > 0
  const pcN = parseFloat(pc), pwN = parseFloat(pw)
  const planned = Number.isFinite(pcN) && Number.isFinite(pwN) && pcN > 0 && pwN > 0

  if (!known.includes('org-04')) return <p className="muted small">The bench is empty. The Hall has not yet told you what a Leyden jar is.</p>

  const build = () => {
    const res = buildJars(world, plan, planned ? { C: pcN, energy: pwN } : null)
    setLast(res.out)
    onBuilt(res.w, res.out, res.predictedWell, res.outcome)
  }

  return (
    <div className="wv-bench">
      <div className="wv-bench-head">
        <JarSketch plan={plan} hot={ph.field > JAR.breakdown} />
        <div className="grow">
          <h3 style={{ margin: 0 }}>Leyden jar</h3>
          <p className="tiny dim" style={{ margin: '.3rem 0' }}>
            Glass εᵣ ≈ {JAR.epsr} · your glass fails near {JAR.breakdown / 1e6} kV/mm · the globe charges to about {JAR.volts / 1000} kV · one foil sheet covers {JAR.foilArea * 1e4} cm²
          </p>
          {theory
            ? <div className="wv-formula"><Markup text={'$C = \\dfrac{\\varepsilon_0 \\varepsilon_r A}{d}$, $\\quad E = \\dfrac{V}{d}$, $\\quad W = \\tfrac12 C V^2$'} /></div>
            : <p className="tiny" style={{ color: '#fcd34d' }}>You have not yet learned how to compute this (the Hall teaches it in “{CHAPTER_BY_ID['phys-08']?.title ?? 'phys-08'}”). You can still build — blind.</p>}
        </div>
      </div>

      <div className="wv-sliders">
        <label>Foil area per side <span className="mono">{(plan.area * 1e4).toFixed(0)} cm²</span>
          <input type="range" min={100} max={1500} step={50} value={plan.area * 1e4} onChange={e => setPlan({ ...plan, area: +e.target.value / 1e4 })} />
        </label>
        <label>Glass thickness <span className="mono">{plan.thick.toFixed(1)} mm</span>
          <input type="range" min={1} max={6} step={0.5} value={plan.thick} onChange={e => setPlan({ ...plan, thick: +e.target.value })} />
        </label>
        <label>Jars in parallel <span className="mono">{plan.n}</span>
          <input type="range" min={1} max={12} step={1} value={plan.n} onChange={e => setPlan({ ...plan, n: +e.target.value })} />
        </label>
      </div>

      <div className="wv-calc">
        <div>
          <span className="eyebrow">Your plan</span>
          <p className="tiny dim" style={{ margin: '.2rem 0 .5rem' }}>Work it out before you spend the glass. Predictions within 10 % strengthen Mind.</p>
          <div className="row gap-2 wrap">
            <label className="wv-in">C total <input inputMode="decimal" value={pc} onChange={e => setPc(e.target.value)} placeholder="?" /> nF</label>
            <label className="wv-in">Energy at {JAR.volts / 1000} kV <input inputMode="decimal" value={pw} onChange={e => setPw(e.target.value)} placeholder="?" /> J</label>
          </div>
        </div>
        <div>
          <span className="eyebrow">{theory ? 'The bench’s numbers' : 'What you can see'}</span>
          <table className="tbl wv-calc-tbl"><tbody>
            <tr><td>Field in the glass</td><td className="mono">{theory ? `${fmt(ph.field / 1e6)} MV/m` : '?'}</td>
              <td>{theory && <span className={`wv-chip ${ph.field > JAR.breakdown ? 'no' : ph.field > 0.85 * JAR.breakdown ? 'warn' : 'ok'}`}>{ph.field > JAR.breakdown ? 'punctures' : ph.field > 0.85 * JAR.breakdown ? 'marginal' : 'holds'}</span>}</td></tr>
            <tr><td>Capacitance</td><td className="mono">{theory && planned ? `${fmt(ph.C * 1e9)} nF` : '?'}</td><td className="tiny dim">{theory && !planned ? 'write your plan first' : ''}</td></tr>
            <tr><td>Stored energy</td><td className="mono">{theory && planned ? `${fmt(ph.energy)} J` : '?'}</td>
              <td>{theory && planned && <span className={`wv-chip ${ph.energy > 5 ? 'no' : ph.energy < 0.05 ? 'warn' : 'ok'}`}>{ph.energy > 5 ? 'dangerous' : ph.energy < 0.05 ? 'feeble' : 'good'}</span>}</td></tr>
          </tbody></table>
        </div>
      </div>

      <div className="row gap-2 wrap" style={{ alignItems: 'center' }}>
        <span className="wv-needs">
          {(Object.entries(needs) as [ItemId, number][]).map(([k, n]) => <span key={k} className={`wv-chip ${(world.inv[k] ?? 0) >= n ? 'ok' : 'no'}`}>{ITEMS[k].name} {Math.min(world.inv[k] ?? 0, n)}/{n}</span>)}
          <span className={`wv-chip tool ${(world.inv.globe ?? 0) ? 'ok' : 'no'}`}>charge with the sulphur globe</span>
        </span>
        <span className="grow" />
        <button className="btn btn-primary" disabled={!enough || world.region !== 'village'} onClick={build}>{planned ? 'Build and charge' : 'Build without a plan'}</button>
      </div>
      <p className="tiny dim">Foil needed: {foilFor(plan)} sheets (inside and outside of every jar). Thinner glass stores more, until it fails. More jars store more, until it hurts.</p>

      {last && (
        <div className="wv-turn is-new" style={{ marginTop: '.6rem' }}>
          {last.map((x, j) => <div key={j} className={`wv-out wv-${x.kind}`}>{x.text}</div>)}
        </div>
      )}
    </div>
  )
}

/** A cut-away jar that changes with the plan: foil height, wall thickness, jar count. */
function JarSketch({ plan, hot }: { plan: JarPlan; hot: boolean }) {
  const foilH = 20 + (plan.area / 0.15) * 60
  const wall = 1 + plan.thick * 1.3
  return (
    <svg viewBox="0 0 120 120" className={`wv-jar ${hot ? 'is-hot' : ''}`} aria-hidden="true">
      <rect x="30" y="18" width="60" height="92" rx="8" className="wv-jar-glass" strokeWidth={wall} />
      <rect x={30 - wall / 2 - 2} y={110 - foilH} width="3" height={foilH} className="wv-jar-foil" />
      <rect x={90 + wall / 2 - 1} y={110 - foilH} width="3" height={foilH} className="wv-jar-foil" />
      <rect x={30 + wall / 2 + 1} y={110 - foilH} width="3" height={foilH - 4} className="wv-jar-foil" />
      <rect x={90 - wall / 2 - 4} y={110 - foilH} width="3" height={foilH - 4} className="wv-jar-foil" />
      <line x1="60" y1="4" x2="60" y2="96" className="wv-jar-rod" />
      <circle cx="60" cy="6" r="5" className="wv-jar-knob" />
      {hot && <path d="M88 60 l6 -6 -4 8 6 -4" className="wv-jar-spark" />}
      <text x="112" y="116" textAnchor="end" className="wv-jar-n">×{plan.n}</text>
    </svg>
  )
}

/* ── benches ─────────────────────────────────────────────────────── */

function Benches({ world, known, onJar, onPile, onBench }: {
  world: World; known: string[]
  onJar: (w: World, good: boolean, outcome: string) => void
  onPile: (w: World, good: boolean, outcome: string) => void
  onBench: (b: BenchDef, w: World, predictedWell: boolean, good: boolean) => void
}) {
  const open = BENCHES.filter(b => known.includes(b.know))
  const latest = open.length ? open[open.length - 1].id : known.includes('org-05') ? 'pile' : 'jar'
  const [which, setWhich] = useState<string>(latest)
  const sealedNext = BENCHES.find(b => !known.includes(b.know))
  const bench = BENCHES.find(b => b.id === which)
  return (
    <div>
      <div className="row gap-2 wrap" style={{ marginBottom: '.8rem' }}>
        <button className={`btn btn-sm ${which === 'jar' ? 'btn-primary' : ''}`} onClick={() => setWhich('jar')}>Leyden jar</button>
        <button className={`btn btn-sm ${which === 'pile' ? 'btn-primary' : ''}`} onClick={() => setWhich('pile')} disabled={!known.includes('org-05')}>Voltaic pile{!known.includes('org-05') && ' · sealed'}</button>
        {open.map(b => <button key={b.id} className={`btn btn-sm ${which === b.id ? 'btn-primary' : ''}`} onClick={() => setWhich(b.id)}>{b.title}</button>)}
        {sealedNext && <button className="btn btn-sm" disabled title={`Opens with “${CHAPTER_BY_ID[sealedNext.know]?.title ?? sealedNext.know}”`}>{sealedNext.title} · sealed</button>}
      </div>
      <div key={which} className="wv-pane">
        {which === 'jar'
          ? <DesignBench world={world} known={known} onBuilt={(w, _o, good, outcome) => onJar(w, good, outcome)} />
          : which === 'pile'
            ? <PileBench world={world} known={known} onBuilt={onPile} />
            : bench && <GenericBench bench={bench} world={world} known={known} onBuilt={(w, pw, good) => onBench(bench, w, pw, good)} />}
      </div>
    </div>
  )
}

function GenericBench({ bench, world, known, onBuilt }: { bench: BenchDef; world: World; known: string[]; onBuilt: (w: World, predictedWell: boolean, good: boolean) => void }) {
  const [plan, setPlan] = useState<Plan>(() => initPlan(bench))
  const [guess, setGuess] = useState('')
  const [last, setLast] = useState<Out[] | null>(null)
  const ph = useMemo(() => bench.physics(plan), [bench, plan])
  const theory = known.includes(bench.theory)
  const needs = bench.needs(plan)
  const ready = benchReady(world, bench, plan, known)
  const g = parseFloat(guess)
  const planned = Number.isFinite(g)
  const build = () => {
    const res = buildBench(world, bench, plan, planned ? g : null, known)
    setLast(res.out)
    onBuilt(res.w, res.predictedWell, res.good)
  }
  return (
    <div className="wv-bench">
      <div className="wv-bench-head">
        <div className="grow">
          <h3 style={{ margin: 0 }}>{bench.title}</h3>
          <p className="tiny dim" style={{ margin: '.3rem 0' }}>{bench.note}</p>
          {theory
            ? <div className="wv-formula"><Markup text={bench.formula} /></div>
            : <p className="tiny" style={{ color: '#fcd34d' }}>You have not yet learned the theory (“{CHAPTER_BY_ID[bench.theory]?.title ?? bench.theory}”). You can still build — blind.</p>}
        </div>
      </div>
      <div className="wv-sliders">
        {bench.params.map(pr => pr.options
          ? <label key={pr.key}>{pr.label}
              <span className="row gap-1">{pr.options.map((o, i) => <button key={o} className={`btn btn-sm ${plan[pr.key] === i ? 'btn-primary' : ''}`} onClick={() => setPlan({ ...plan, [pr.key]: i })}>{o}</button>)}</span>
            </label>
          : <label key={pr.key}>{pr.label} <span className="mono">{plan[pr.key]}{pr.unit ? ` ${pr.unit}` : ''}</span>
              <input type="range" min={pr.min} max={pr.max} step={pr.step} value={plan[pr.key]} onChange={e => setPlan({ ...plan, [pr.key]: +e.target.value })} />
            </label>)}
      </div>
      <div className="wv-calc">
        <div>
          <span className="eyebrow">Your plan</span>
          <p className="tiny dim" style={{ margin: '.2rem 0 .5rem' }}>Predict it before you build. Within {Math.round(bench.predict.tol * 100)} % strengthens Mind.</p>
          <label className="wv-in">{bench.predict.label} <input inputMode="decimal" value={guess} onChange={e => setGuess(e.target.value)} placeholder="?" /> {bench.predict.unit}</label>
        </div>
        <div>
          <span className="eyebrow">{theory ? 'The bench’s numbers' : 'What you can see'}</span>
          <table className="tbl wv-calc-tbl"><tbody>
            {bench.rows(plan, ph).map(r => (
              <tr key={r.label}><td>{r.label}</td><td className="mono">{theory && planned ? r.value : '?'}</td><td>{theory && planned && r.warn && <span className="wv-chip no">{r.warn}</span>}</td></tr>
            ))}
          </tbody></table>
          {theory && !planned && <p className="tiny dim">Write your prediction first; then the bench shows its working.</p>}
        </div>
      </div>
      <div className="row gap-2 wrap" style={{ alignItems: 'center' }}>
        <span className="wv-needs">
          {(Object.entries(needs) as [ItemId, number][]).map(([k, n]) => <span key={k} className={`wv-chip ${(world.inv[k] ?? 0) >= n ? 'ok' : 'no'}`} title={SOURCE[k] ? `Found: ${SOURCE[k]}` : ''}>{ITEMS[k].name} {Math.min(world.inv[k] ?? 0, n)}/{n}</span>)}
          {(bench.tools ?? []).map(t => <span key={t} className={`wv-chip tool ${(world.inv[t] ?? 0) ? 'ok' : 'no'}`}>{ITEMS[t].name.toLowerCase()}</span>)}
          {(bench.requires ?? []).map(r => <span key={r.flag} className={`wv-chip tool ${world.flags.includes(r.flag) ? 'ok' : 'no'}`}>{r.label}</span>)}
        </span>
        <span className="grow" />
        <button className="btn btn-primary" disabled={!ready.ok} title={ready.ok ? '' : ready.missing.join(', ')} onClick={build}>{planned ? 'Build and test' : 'Build without a plan'}</button>
      </div>
      {last && <div className="wv-turn is-new" style={{ marginTop: '.6rem' }}>{last.map((x, j) => <div key={j} className={`wv-out wv-${x.kind}`}>{x.text}</div>)}</div>}
    </div>
  )
}

function PileBench({ world, known, onBuilt }: { world: World; known: string[]; onBuilt: (w: World, good: boolean, outcome: string) => void }) {
  const [plan, setPlan] = useState<PilePlan>({ n: 6, area: 20 })
  const [pi, setPi] = useState('')
  const [last, setLast] = useState<Out[] | null>(null)
  const ph = useMemo(() => pilePhysics(plan), [plan])
  const theory = known.includes('circ-01')
  const needs = pileNeeds(plan)
  const enough = (Object.entries(needs) as [ItemId, number][]).every(([k, n]) => (world.inv[k] ?? 0) >= n) && (world.inv.pot ?? 0) > 0
  const piN = parseFloat(pi)
  const planned = Number.isFinite(piN) && piN >= 0
  const build = () => {
    const res = buildPile(world, plan, planned ? piN : null)
    setLast(res.out)
    onBuilt(res.w, res.predictedWell, res.outcome)
  }
  return (
    <div className="wv-bench">
      <div className="wv-bench-head">
        <PileSketch plan={plan} />
        <div className="grow">
          <h3 style={{ margin: 0 }}>Voltaic pile → a cup of water</h3>
          <p className="tiny dim" style={{ margin: '.3rem 0' }}>
            Each zinc–copper pair in brine ≈ {PILE.emf} V · wet hide ≈ {PILE.rho} Ω·m, {PILE.t * 1000} mm thick · the water cell ≈ {PILE.rWater} Ω and pushes back ≈ {PILE.back} V · more than {PILE.squeeze} layers in one column squeezes the brine out
          </p>
          {theory
            ? <div className="wv-formula"><Markup text={'$r = \\dfrac{\\rho t}{A}$, $\\quad I = \\dfrac{N\\mathcal{E} - V_{back}}{N r + R_{water}}$'} /></div>
            : <p className="tiny" style={{ color: '#fcd34d' }}>You have not yet learned to calculate a circuit (the Hall teaches it in “{CHAPTER_BY_ID['circ-01']?.title ?? 'circ-01'}”). You can still build — blind.</p>}
        </div>
      </div>
      <div className="wv-sliders">
        <label>Cells (pairs) <span className="mono">{plan.n}</span>
          <input type="range" min={1} max={60} step={1} value={plan.n} onChange={e => setPlan({ ...plan, n: +e.target.value })} />
        </label>
        <label>Disc area <span className="mono">{plan.area} cm²</span>
          <input type="range" min={5} max={100} step={5} value={plan.area} onChange={e => setPlan({ ...plan, area: +e.target.value })} />
        </label>
      </div>
      <div className="wv-calc">
        <div>
          <span className="eyebrow">Your plan</span>
          <p className="tiny dim" style={{ margin: '.2rem 0 .5rem' }}>Predict the current through the water. Within 10 % strengthens Mind.</p>
          <label className="wv-in">I <input inputMode="decimal" value={pi} onChange={e => setPi(e.target.value)} placeholder="?" /> mA</label>
        </div>
        <div>
          <span className="eyebrow">{theory ? 'The bench’s numbers' : 'What you can see'}</span>
          <table className="tbl wv-calc-tbl"><tbody>
            <tr><td>Total EMF</td><td className="mono">{(plan.n * PILE.emf).toFixed(1)} V</td><td>{ph.E <= PILE.back && <span className="wv-chip no">too low to split water</span>}</td></tr>
            <tr><td>Internal resistance</td><td className="mono">{theory ? `${ph.R.toFixed(1)} Ω` : '?'}</td><td>{plan.n > PILE.squeeze && <span className="wv-chip no">column too tall</span>}</td></tr>
            <tr><td>Current in the water</td><td className="mono">{theory && planned ? `${(ph.I * 1000).toFixed(1)} mA` : '?'}</td><td className="tiny dim">{theory && !planned ? 'write your plan first' : ''}</td></tr>
          </tbody></table>
        </div>
      </div>
      <div className="row gap-2 wrap" style={{ alignItems: 'center' }}>
        <span className="wv-needs">
          {(Object.entries(needs) as [ItemId, number][]).map(([k, n]) => <span key={k} className={`wv-chip ${(world.inv[k] ?? 0) >= n ? 'ok' : 'no'}`} title={SOURCE[k] ? `Found: ${SOURCE[k]}` : ''}>{ITEMS[k].name} {Math.min(world.inv[k] ?? 0, n)}/{n}</span>)}
          <span className={`wv-chip tool ${(world.inv.pot ?? 0) ? 'ok' : 'no'}`}>a pot of water</span>
        </span>
        <span className="grow" />
        <button className="btn btn-primary" disabled={!enough || world.region !== 'village'} onClick={build}>{planned ? 'Build and test' : 'Build without a plan'}</button>
      </div>
      <p className="tiny dim">Each copper or zinc bead gives {PILE.discsPer} discs. More cells raise the voltage; bigger discs lower the resistance.</p>
      {last && <div className="wv-turn is-new" style={{ marginTop: '.6rem' }}>{last.map((x, j) => <div key={j} className={`wv-out wv-${x.kind}`}>{x.text}</div>)}</div>}
    </div>
  )
}

function PileSketch({ plan }: { plan: PilePlan }) {
  const shown = Math.min(plan.n, 24)
  const w = 20 + Math.sqrt(plan.area) * 5
  const h = 96 / Math.max(8, shown)
  return (
    <svg viewBox="0 0 120 120" className="wv-jar" aria-hidden="true">
      {Array.from({ length: shown }, (_, i) => {
        const y = 108 - (i + 1) * h
        return (
          <g key={i}>
            <rect x={60 - w / 2} y={y} width={w} height={h * 0.34} fill="#c97a45" />
            <rect x={60 - w / 2} y={y + h * 0.34} width={w} height={h * 0.33} fill="#9aa6b2" />
            <rect x={60 - w / 2 + 2} y={y + h * 0.67} width={w - 4} height={h * 0.33} fill="#5b4a33" />
          </g>
        )
      })}
      {plan.n > PILE.squeeze && <text x="60" y="116" textAnchor="middle" className="wv-jar-n" style={{ fill: '#fca5a5' }}>brine leaking</text>}
      <text x="118" y="116" textAnchor="end" className="wv-jar-n">{plan.n > PILE.squeeze ? "" : `${plan.n} cells`}</text>
    </svg>
  )
}

/* ── people and quests ───────────────────────────────────────────── */

function People({ world, known, person, setPerson, here, onQuest }: {
  world: World; known: string[]; person: PersonId; setPerson: (p: PersonId) => void; here: PersonId[]
  onQuest: (id: string, how: 'accept' | 'complete') => void
}) {
  const all = (Object.keys(PEOPLE) as PersonId[])
  const cur = PEOPLE[person]
  const qs = questsOf(world, person, known)
  const present = here.includes(person)
  const v = VILLAGERS.find(x => x.id === person)
  const said = v ? v.lines[world.day % v.lines.length] : '“You came a long way. What do you have to trade?”'
  return (
    <div className="wv-people-pane">
      <div className="row gap-2 wrap" style={{ marginBottom: '.8rem' }}>
        {all.map(id => {
          const mark = questsOf(world, id, known).some(x => x.s === 'ready') ? ' ✓' : questsOf(world, id, known).some(x => x.s === 'offered') ? ' !' : ''
          return <button key={id} className={`btn btn-sm ${person === id ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setPerson(id)}>{PEOPLE[id].name}{mark}</button>
        })}
      </div>
      <div className="wv-talker">
        <span className="wv-face wv-face-lg">{cur.name[0]}</span>
        <div className="grow">
          <strong>{cur.name}</strong> <span className="tiny dim">{cur.role} · {cur.where === 'village' ? 'Kaelmar' : 'the red hills'}</span>
          <p className="small" style={{ margin: '.3rem 0 0' }}>{present ? said : `${cur.name} is not here. Find them in ${cur.where === 'village' ? 'the village' : 'the red hills'}.`}</p>
        </div>
      </div>
      <div className="wv-recipes">
        {qs.length === 0 && <p className="muted small">{cur.name} has nothing to ask of you yet. Some requests only come once the Hall has taught you enough to answer them.</p>}
        {qs.map(({ q, s }) => (
          <div key={q.id} className={`wv-recipe wv-quest is-${s}`}>
            <div className="row gap-2">
              <strong className="grow">{q.title}</strong>
              <span className={`wv-chip ${s === 'ready' ? 'ok' : s === 'done' ? '' : 'warn'}`}>{s === 'offered' ? 'new' : s === 'active' ? 'in progress' : s === 'ready' ? 'ready' : 'done'}</span>
            </div>
            {s === 'offered' && <p className="small" style={{ margin: 0 }}><em>{q.offer}</em></p>}
            {s !== 'done' && <span className="tiny">Goal: {q.goal}</span>}
            {s === 'offered' && <button className="btn btn-sm btn-primary" style={{ alignSelf: 'flex-start' }} disabled={!present} onClick={() => onQuest(q.id, 'accept')}>Accept</button>}
            {s === 'ready' && <button className="btn btn-sm btn-primary" style={{ alignSelf: 'flex-start' }} disabled={!present} onClick={() => onQuest(q.id, 'complete')}>{q.id === 'nollet-line' ? 'Gather the village' : 'Hand it over'}</button>}
            {(s === 'offered' || s === 'ready') && !present && <span className="tiny dim">Go to {cur.name} to do this.</span>}
            {s === 'done' && <span className="tiny dim">{q.xp} XP earned.</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── the journal ────────────────────────────────────────────────── */

function Journal({ world }: { world: World }) {
  const j = [...(world.journal ?? [])].reverse()
  if (!j.length) return <p className="muted small">Empty pages. What you build and test will be written here — with the numbers.</p>
  return (
    <ol className="wv-journal">
      {j.map((e, i) => (
        <li key={i} className={`wv-entry wv-entry-${e.kind}`}>
          <span className="tiny dim mono">Day {e.day} · {e.kind}</span>
          <strong>{e.title}</strong>
          <span className="small">{e.text}</span>
          {e.numbers && <span className="mono tiny wv-nums">{e.numbers}</span>}
          {e.lesson && <Link className="tiny" to={`/lesson/${e.lesson}`}>Codex: {CHAPTER_BY_ID[e.lesson]?.title ?? e.lesson} ▸</Link>}
        </li>
      ))}
    </ol>
  )
}

export type { Out }
