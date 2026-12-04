import { useEffect, useRef, useState } from 'react'
import { RANKS, rankFor } from '../../curriculum'
import { useProgress } from '../../engine/store'

/** Transient feedback for earned progress: a short XP toast for each award,
 *  and a held moment when a rank is crossed. Both are purely visual and
 *  carry no state of their own, so nothing is lost if they are missed. */
export function Celebrate() {
  const { store } = useProgress()
  const [toasts, setToasts] = useState<{ id: number; xp: number; why: string }[]>([])
  const [rankUp, setRankUp] = useState<number | null>(null)
  const seen = useRef<number | null>(null)
  const level = useRef<number | null>(null)
  const seq = useRef(0)

  useEffect(() => {
    const newest = store.log[0]
    if (!newest) { seen.current = -1; return }
    if (seen.current === null) { seen.current = newest.t; return }   // first mount: no backlog
    if (newest.t === seen.current) return
    const fresh = store.log.filter(e => e.t > (seen.current ?? 0)).slice(0, 3).reverse()
    seen.current = newest.t
    for (const f of fresh) {
      const id = ++seq.current
      setToasts(t => [...t, { id, xp: f.xp, why: f.why }])
      setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 5200)
    }
  }, [store.log])

  useEffect(() => {
    const lv = rankFor(store.xp).rank.level
    if (level.current === null) { level.current = lv; return }
    if (lv > level.current) setRankUp(lv)
    level.current = lv
  }, [store.xp])

  const rank = rankUp ? RANKS[rankUp - 1] : null

  return (
    <>
      <div className="toasts" aria-live="polite">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <span className="toast-xp mono">+{t.xp}</span>
            <span className="small">{t.why}</span>
          </div>
        ))}
      </div>

      {rank && (
        <div className="rankup" role="dialog" aria-label={`Promoted to ${rank.title}`}
          onClick={() => setRankUp(null)}>
          <div className="rankup-card" onClick={e => e.stopPropagation()}>
            <div className="rankup-arc" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, i) => <i key={i} style={{ ['--i' as string]: i }} />)}
            </div>
            <span className="eyebrow">Rank {rank.level}</span>
            <h2>{rank.title}</h2>
            <p className="muted">{rank.claim}</p>
            <button className="btn btn-primary" onClick={() => setRankUp(null)}>Back to the bench</button>
          </div>
        </div>
      )}
    </>
  )
}

/** Adds `is-in` to every `.reveal` element as it enters the viewport.
 *  Re-runs on navigation. Elements already on screen are revealed at once. */
export function useReveal(dep: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!els.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(e => e.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [dep])
}
