import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CHAPTERS, CHAPTER_BY_ID } from '../../story'
import type { Save } from '../../story/save'
import { onSound, setSound, sfx, soundOn } from '../../lib/sfx'

/* The title screen: a night sky, the valley's hill, and the stone humming
   on top of it. A plain game menu — continue, new game, load — and the
   Academy for anyone who only wants to study. */

type Panel = 'menu' | 'load' | 'new' | 'settings' | 'credits'

export function TitleScreen({ slots, last, onContinue, onNew, onLoad, onErase }: {
  slots: (Save | null)[]
  last: number
  onContinue: () => void
  onNew: (slot: number) => void
  onLoad: (slot: number) => void
  onErase: (slot: number) => void
}) {
  const nav = useNavigate()
  const [panel, setPanel] = useState<Panel>('menu')
  const [sound, setS] = useState(soundOn())
  const [armed, setArmed] = useState(-1)
  const [focus, setFocus] = useState(0)
  useEffect(() => onSound(setS), [])

  const has = slots.some(Boolean)
  const lastSave = last >= 0 ? slots[last] : null
  const empty = slots.findIndex(s => !s)

  const items: { label: string; sub?: string; go: () => void; primary?: boolean }[] = [
    ...(lastSave ? [{ label: 'Continue', sub: `${lastSave.name} · ${CHAPTER_BY_ID[lastSave.chapter]?.title ?? ''}`, go: onContinue, primary: true }] : []),
    { label: 'New game', go: () => (empty >= 0 && !has ? onNew(empty) : setPanel('new')), primary: !lastSave },
    ...(has ? [{ label: 'Load game', go: () => setPanel('load') }] : []),
    { label: 'The Academy', sub: 'Study freely, outside the story', go: () => nav('/dashboard') },
    { label: 'Settings', go: () => setPanel('settings') },
    { label: 'Credits', go: () => setPanel('credits') },
  ]

  useEffect(() => {
    if (panel !== 'menu') {
      const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setPanel('menu') }
      window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
    }
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setFocus(f => (f + 1) % items.length); sfx.tap() }
      if (e.key === 'ArrowUp') { e.preventDefault(); setFocus(f => (f - 1 + items.length) % items.length); sfx.tap() }
      if (e.key === 'Enter') { e.preventDefault(); items[focus]?.go() }
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })

  const slotRow = (s: Save | null, i: number, mode: 'load' | 'new') => (
    <div key={i} className={`ts-slot ${s ? '' : 'is-empty'}`}>
      <span className="ts-slot-n mono">{i + 1}</span>
      <div className="grow">
        {s ? (
          <>
            <strong>{s.name}</strong>
            <span className="tiny dim">
              {CHAPTER_BY_ID[s.chapter]?.act} · {CHAPTER_BY_ID[s.chapter]?.title} · chapter {Math.max(0, CHAPTERS.findIndex(c => c.id === s.chapter))} of {CHAPTERS.length - 1} · day {s.world.day} · {new Date(s.updatedAt).toLocaleDateString()}
            </span>
          </>
        ) : <span className="dim">Empty</span>}
      </div>
      {mode === 'load' && s && <button className="ts-btn-sm" onClick={() => onLoad(i)}>Load</button>}
      {mode === 'load' && s && <button className="ts-btn-sm ts-ghost" onClick={() => { if (armed === i) { onErase(i); setArmed(-1) } else setArmed(i) }}>{armed === i ? 'Sure?' : 'Erase'}</button>}
      {mode === 'new' && <button className="ts-btn-sm" onClick={() => { if (!s || armed === i) { onNew(i); setArmed(-1) } else setArmed(i) }}>{s ? (armed === i ? 'Overwrite?' : 'Overwrite') : 'Start here'}</button>}
    </div>
  )

  return (
    <div className="ts">
      <div className="ts-sky" aria-hidden="true"><i className="ts-stars" /><i className="ts-stars ts-stars-2" /></div>
      <svg className="ts-land" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 300 Q200 230 380 260 T720 210 T1200 250 V400 H0Z" fill="#0b1422" />
        <path d="M0 340 Q300 270 600 300 T1200 310 V400 H0Z" fill="#070d17" />
      </svg>
      <div className="ts-stone" aria-hidden="true">
        <i className="ts-ring" /><i className="ts-ring ts-ring-2" /><i className="ts-ring ts-ring-3" />
        <span className="ts-rock" />
      </div>

      <div className="ts-inner">
        <span className="ts-kicker">An electrical engineering adventure</span>
        <h1 className="ts-logo">VOLTAICA</h1>
        <span className="ts-sub">The Lightning-Callers</span>

        {panel === 'menu' && (
          <nav className="ts-menu" aria-label="Main menu">
            {items.map((it, k) => (
              <button key={it.label} className={`ts-item ${k === focus ? 'is-focus' : ''} ${it.primary ? 'is-primary' : ''}`}
                onMouseEnter={() => setFocus(k)} onClick={() => { sfx.tap(); it.go() }}>
                <span className="ts-item-label">{it.label}</span>
                {it.sub && <span className="ts-item-sub">{it.sub}</span>}
              </button>
            ))}
          </nav>
        )}

        {panel === 'load' && (
          <div className="ts-panel">
            <h2>Load game</h2>
            {slots.map((s, i) => slotRow(s, i, 'load'))}
            <button className="ts-back" onClick={() => setPanel('menu')}>◂ Back</button>
          </div>
        )}

        {panel === 'new' && (
          <div className="ts-panel">
            <h2>New game</h2>
            <p className="small dim">Choose a slot. Lessons mastered and XP are shared by every save; the story, the valley and your choices belong to the slot.</p>
            {slots.map((s, i) => slotRow(s, i, 'new'))}
            <button className="ts-back" onClick={() => setPanel('menu')}>◂ Back</button>
          </div>
        )}

        {panel === 'settings' && (
          <div className="ts-panel">
            <h2>Settings</h2>
            <label className="ts-toggle"><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> Sound effects</label>
            <p className="small dim">Progress is saved automatically after every step, in this browser. To move it to another device, use Export and Import in the Academy’s About page.</p>
            <button className="ts-back" onClick={() => setPanel('menu')}>◂ Back</button>
          </div>
        )}

        {panel === 'credits' && (
          <div className="ts-panel">
            <h2>Credits</h2>
            <p className="small">Voltaica teaches electrical engineering from rubbed amber to fault diagnosis in modern grids: 120 lessons in eleven schools, each following the same ten stages.</p>
            <p className="small dim">The valley of Kaelmar, its people, the stone and the Instructor are fiction. Everything taught in the Hall — the physics, the mathematics, the history and the people who discovered it — is not: dates, names and numbers follow the historical and technical record, and no quotation is invented.</p>
            <button className="ts-back" onClick={() => setPanel('menu')}>◂ Back</button>
          </div>
        )}
      </div>
      <span className="ts-hint tiny">↑ ↓ to choose · Enter to select</span>
    </div>
  )
}
