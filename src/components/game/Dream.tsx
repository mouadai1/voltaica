import { useEffect, useState } from 'react'
import { sfx } from '../../lib/sfx'

/** A dream from the stone: a few cards, told slowly, skippable. */
export function DreamView({ kicker, title, lines, onDone, cta = 'Wake ▸' }: {
  kicker: string; title: string; lines: string[]; onDone: () => void; cta?: string
}) {
  const [i, setI] = useState(-1)   // -1: the title card
  const last = i >= lines.length - 1
  useEffect(() => { document.body.dataset.dream = '1'; return () => { delete document.body.dataset.dream } }, [])
  const next = () => { if (last) { onDone(); return } setI(i + 1); sfx.tap() }
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); next() }
      if (e.key === 'Escape') onDone()
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  return (
    <div className="dream" onClick={next}>
      <div className="dream-grain" aria-hidden="true" />
      {i < 0 ? (
        <div key="t" className="dream-title">
          <span className="intro-kicker dream-kicker">{kicker}</span>
          <h1>{title}</h1>
        </div>
      ) : (
        <div key={i} className="intro-card">
          <p className="intro-text dream-text">{lines[i]}</p>
          <span className="intro-dots" aria-hidden="true">{lines.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</span>
          {last && <button className="ts-btn" style={{ marginTop: '1.6rem' }} onClick={e => { e.stopPropagation(); onDone() }}>{cta}</button>}
        </div>
      )}
      <button className="intro-skip" onClick={e => { e.stopPropagation(); onDone() }}>Skip ▸▸</button>
      {!last && <span className="intro-hint tiny">click or press space</span>}
    </div>
  )
}
