import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LESSONS, SCHOOLS, SCHOOL_BY_ID, lessonsOf } from '../curriculum'
import { useProgress } from '../engine/store'
import { isMastered, isUnlocked, lessonState } from '../engine/progress'

const COL = 186
const ROW = 62
const NODE_W = 160
const NODE_H = 44
const PAD = 28

/** The whole curriculum as a dependency graph: one column per school,
 *  one row per lesson, every prerequisite drawn. Locked nodes are
 *  visible on purpose — the shape of what is ahead is motivating, and
 *  it shows why an advanced lesson is out of reach rather than hiding it. */
export function KnowledgeTree() {
  const { store } = useProgress()
  const [focus, setFocus] = useState<string | null>(null)

  const layout = useMemo(() => {
    const pos = new Map<string, { x: number; y: number }>()
    SCHOOLS.forEach((s, c) => {
      lessonsOf(s.id).forEach((l, r) => {
        pos.set(l.id, { x: PAD + c * COL, y: PAD + r * ROW })
      })
    })
    const rows = Math.max(...SCHOOLS.map(s => lessonsOf(s.id).length))
    return { pos, w: PAD * 2 + (SCHOOLS.length - 1) * COL + NODE_W, h: PAD * 2 + rows * ROW + 20 }
  }, [])

  const edges = useMemo(() => {
    const out: { from: string; to: string; d: string }[] = []
    for (const l of LESSONS) {
      for (const p of l.prereqs) {
        const a = layout.pos.get(p), b = layout.pos.get(l.id)
        if (!a || !b) continue
        const x1 = a.x + NODE_W, y1 = a.y + NODE_H / 2
        const x2 = b.x, y2 = b.y + NODE_H / 2
        const mid = x1 + Math.max(24, (x2 - x1) / 2)
        out.push({ from: p, to: l.id, d: `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}` })
      }
    }
    return out
  }, [layout])

  const related = (id: string) => {
    const l = LESSONS.find(x => x.id === id)
    return new Set([id, ...(l?.prereqs ?? []), ...LESSONS.filter(x => x.prereqs.includes(id)).map(x => x.id)])
  }
  const hot = focus ? related(focus) : null

  return (
    <div>
      <header style={{ marginBottom: '1.2rem' }}>
        <span className="eyebrow">Curriculum map</span>
        <h1>Knowledge tree</h1>
        <p className="muted" style={{ maxWidth: '68ch' }}>
          Every lesson in the curriculum and every dependency between them. A node opens when all
          of its inbound prerequisites are mastered. Hover a node to isolate what it needs and what
          it unlocks.
        </p>
        <div className="row gap-3 wrap tiny" style={{ marginTop: '.7rem' }}>
          <span><i className="swatch" style={{ background: 'var(--flux)' }} />mastered</span>
          <span><i className="swatch" style={{ background: 'var(--arc)' }} />open now</span>
          <span><i className="swatch" style={{ background: '#2a3a58' }} />locked</span>
          <span><i className="swatch" style={{ background: 'transparent', border: '1px dashed #566279' }} />not yet written</span>
        </div>
      </header>

      <div className="tree-scroll">
        <div className="tree" style={{ width: layout.w, height: layout.h }}>
          <svg width={layout.w} height={layout.h} className="tree-edges">
            {edges.map((e, i) => {
              const on = !hot || (hot.has(e.from) && hot.has(e.to))
              const done = isMastered(store, e.from)
              return (
                <path key={i} d={e.d} fill="none"
                  stroke={done ? '#2a6a58' : '#1c2740'}
                  strokeWidth={on ? 1.6 : 1}
                  opacity={on ? 1 : 0.12} />
              )
            })}
          </svg>

          {SCHOOLS.map((s, c) => (
            <div key={s.id} className="tree-col-head" style={{ left: PAD + c * COL, width: NODE_W }}>
              <span className="mono" style={{ color: s.colour }}>{s.numeral}</span>
              <span className="truncate">{s.title}</span>
            </div>
          ))}

          {LESSONS.map(l => {
            const p = layout.pos.get(l.id)!
            const sc = SCHOOL_BY_ID[l.school]
            const mastered = isMastered(store, l.id)
            const open = isUnlocked(store, l)
            const started = lessonState(store, l.id).stages.length > 0
            const dim = hot && !hot.has(l.id)
            const cls = [
              'tnode',
              mastered ? 'tn-done' : open ? 'tn-open' : 'tn-lock',
              l.status === 'complete' ? '' : 'tn-planned',
              dim ? 'tn-dim' : '',
            ].join(' ')
            return (
              <Link key={l.id} to={`/lesson/${l.id}`} className={cls}
                style={{ left: p.x, top: p.y, width: NODE_W, height: NODE_H, ['--sc' as string]: sc.colour }}
                onMouseEnter={() => setFocus(l.id)} onMouseLeave={() => setFocus(null)}
                title={`${l.title} — ${l.summary}`}>
                <span className="tnode-i mono">{l.order}</span>
                <span className="tnode-t truncate">{l.title}</span>
                {started && !mastered && <span className="tnode-dot" />}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
