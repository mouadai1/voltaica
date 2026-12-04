import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SCHOOL_BY_ID, searchLessons } from '../../curriculum'
import { Glyph } from '../ui/Glyph'

/** Command palette: the fastest route to any lesson. ⌘K / Ctrl-K. */
export function Palette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const nav = useNavigate()
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => { input.current?.focus() }, [])

  const hits = useMemo(() => searchLessons(q), [q])
  useEffect(() => { setSel(0) }, [q])

  const go = (id: string) => { nav(`/lesson/${id}`); onClose() }

  return (
    <div className="palette-scrim" onClick={onClose}>
      <div className="palette" onClick={e => e.stopPropagation()} role="dialog" aria-label="Search the curriculum">
        <div className="palette-input">
          <Glyph name="search" />
          <input ref={input} value={q} placeholder="Search lessons, topics, tags…"
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, hits.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
              if (e.key === 'Enter' && hits[sel]) go(hits[sel].id)
            }} />
          <kbd className="mono tiny">esc</kbd>
        </div>
        <div className="palette-list">
          {!q && <div className="palette-empty small dim">Type to search 98 lessons across nine schools.</div>}
          {q && !hits.length && <div className="palette-empty small dim">Nothing matches “{q}”.</div>}
          {hits.map((l, i) => {
            const sc = SCHOOL_BY_ID[l.school]
            return (
              <button key={l.id} className={`palette-hit ${i === sel ? 'on' : ''}`}
                onMouseEnter={() => setSel(i)} onClick={() => go(l.id)}>
                <span className="mono tiny" style={{ color: sc.colour, width: '1.6rem' }}>{sc.numeral}</span>
                <span className="grow">
                  <span className="palette-title truncate">{l.title}</span>
                  <span className="tiny dim truncate" style={{ display: 'block' }}>{l.summary}</span>
                </span>
                {l.status !== 'complete' && <span className="chip tiny">planned</span>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
