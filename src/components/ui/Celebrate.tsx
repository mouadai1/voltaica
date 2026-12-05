import { useEffect, useRef, useState } from 'react'
import { RANKS, rankFor } from '../../curriculum'
import { useProgress } from '../../engine/store'
import { BADGES, earnedIds } from '../../engine/achievements'
import { markBadges } from '../../engine/progress'
import { sfx } from '../../lib/sfx'

/** Transient feedback for earned progress: a short XP toast for each award,
 *  and a held moment when a rank is crossed. Both are purely visual and
 *  carry no state of their own, so nothing is lost if they are missed. */
export function Celebrate() {
  const { store, apply } = useProgress()
  const [toasts, setToasts] = useState<{ id: number; xp: number; why: string; badge?: string }[]>([])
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
    if (fresh.length) sfx.xp()
  }, [store.log])

  // Achievements: the first time we look, everything already earned is
  // recorded silently; after that, each new one gets its own moment.
  useEffect(() => {
    const now = earnedIds(store)
    if (!store.badges) { apply(markBadges(now)); return }
    const fresh = now.filter(id => !store.badges!.includes(id))
    if (!fresh.length) return
    apply(markBadges(fresh))
    sfx.badge()
    for (const bid of fresh) {
      const b = BADGES.find(x => x.id === bid)!
      const id = ++seq.current
      setToasts(t => [...t, { id, xp: 0, why: b.title, badge: b.glyph }])
      setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 6200)
    }
  }, [store]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const lv = rankFor(store.xp).rank.level
    if (level.current === null) { level.current = lv; return }
    if (lv > level.current) { setRankUp(lv); sfx.rank() }
    level.current = lv
  }, [store.xp])

  const rank = rankUp ? RANKS[rankUp - 1] : null

  return (
    <>
      <div className="toasts" aria-live="polite">
        {toasts.map(t => (
          t.badge ? (
            <div key={t.id} className="toast toast-badge">
              <span className="toast-glyph">{t.badge}</span>
              <span className="small"><span className="eyebrow">Achievement</span><br /><strong>{t.why}</strong></span>
            </div>
          ) : (
            <div key={t.id} className="toast">
              <span className="toast-xp mono">+{t.xp}</span>
              <span className="small">{t.why}</span>
            </div>
          )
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
 *  Watches the DOM as well as the route, because lesson bodies and lazy
 *  pages arrive after navigation — without that, late content would
 *  stay at opacity 0. */
export function useReveal(dep: unknown) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = reduced ? null : new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io!.unobserve(e.target) }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })

    const adopt = (root: ParentNode) => {
      root.querySelectorAll('.reveal:not(.is-in)').forEach(el => {
        if (reduced) el.classList.add('is-in')
        else io!.observe(el)
      })
    }
    adopt(document)
    const mo = new MutationObserver(muts => {
      for (const m of muts) m.addedNodes.forEach(n => {
        if (!(n instanceof Element)) return
        if (n.matches('.reveal:not(.is-in)')) { reduced ? n.classList.add('is-in') : io!.observe(n) }
        adopt(n)
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io?.disconnect(); mo.disconnect() }
  }, [dep])
}
