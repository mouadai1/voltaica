import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Objective, Unlock } from '../../story/objective'
import { onSound, setSound, sfx, soundOn } from '../../lib/sfx'

/** The quest tracker: the one line that always says what to do next. */
export function Tracker({ o }: { o: Objective; onOpen?: () => void }) {
  const [min, setMin] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches)
  return (
    <div className={`trk ${min ? 'is-min' : ''}`}>
      <button className="trk-head" onClick={() => setMin(m => !m)} aria-expanded={!min} title={min ? 'Show details' : 'Hide details'}>
        <span className="trk-kicker">◆ Main quest · {o.arc}</span>
        <strong className="trk-main">{o.main}</strong>
        <span className="trk-n mono tiny">{o.chapter}/{o.total - 1} {min ? '▾' : '▴'}</span>
      </button>
      {!min && (
        <>
          <p className="trk-detail">{o.detail}</p>
          {o.side.map(s => (
            <div key={s.title} className={`trk-side ${s.ready ? 'is-ready' : ''}`}>
              <span>◇ {s.title}</span><span className="tiny dim">{s.ready ? `ready — return to ${s.who}` : s.who}</span>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export interface MenuItem { id: string; label: string; sub?: string; locked?: string; go: () => void }

/** The pause menu: the game's own doors to everything else. */
export function PauseMenu({ open, onClose, items, name, rank }: {
  open: boolean; onClose: () => void; items: MenuItem[]; name: string; rank: string
}) {
  const [sound, setS] = useState(soundOn())
  useEffect(() => onSound(setS), [])
  if (!open) return null
  return (
    <div className="pm" onClick={onClose}>
      <div className="pm-box" onClick={e => e.stopPropagation()}>
        <span className="pm-kicker">Paused</span>
        <h2 className="pm-name">{name}</h2>
        <span className="tiny dim">{rank}</span>
        <nav className="pm-list">
          {items.map(it => (
            <button key={it.id} className={`pm-item ${it.locked ? 'is-locked' : ''}`} disabled={!!it.locked}
              onClick={() => { sfx.tap(); it.go() }}>
              <span>{it.locked ? '🔒 ' : ''}{it.label}</span>
              <span className="tiny dim">{it.locked ?? it.sub}</span>
            </button>
          ))}
          <button className="pm-item" onClick={() => setSound(!sound)}>
            <span>Sound: {sound ? 'on' : 'off'}</span><span className="tiny dim">effects for answers, combos and quests</span>
          </button>
        </nav>
        <button className="ts-btn" onClick={onClose}>Resume ▸</button>
      </div>
    </div>
  )
}

/** A feature that the story has just opened. */
export function UnlockBanner({ u, onClose }: { u: (Unlock & { kicker?: string }) | null; onClose: () => void }) {
  useEffect(() => { if (u) sfx.unlock() }, [u])
  if (!u) return null
  return (
    <div className="unl" role="status" onClick={onClose}>
      <span className="unl-kicker">{u.kicker ?? 'New in your menu'}</span>
      <strong>{u.title}</strong>
      <p className="small">{u.line}</p>
      <span className="tiny dim">Esc opens the menu · click to dismiss</span>
    </div>
  )
}

export function useGo() { return useNavigate() }
