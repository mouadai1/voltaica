import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../engine/store'
import { dailyCards, type Card } from '../engine/review'
import { finishDaily, today } from '../engine/progress'
import { QuestionCard } from '../components/play/QuestionCard'
import { sfx } from '../lib/sfx'

/* The Daily Spark: five questions a day from what you have already met,
   missed ones first. Spaced retrieval is the single most reliable way to
   keep what you learn; here it is a streak and a score. */
export function Daily() {
  const { store, apply } = useProgress()
  const [cards, setCards] = useState<Card[] | null>(null)
  const [i, setI] = useState(0)
  const [res, setRes] = useState<{ lesson: string; q: string; ok: boolean }[]>([])
  const [combo, setCombo] = useState(0)
  const [started, setStarted] = useState(false)
  const playedToday = store.daily?.day === today()

  useEffect(() => { void dailyCards(store).then(setCards) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const answered = (ok: boolean) => {
    const c = cards![i]
    setRes(r => [...r, { lesson: c.lesson.id, q: c.q.id, ok }])
    if (ok) { const n = combo + 1; setCombo(n); n > 1 ? sfx.combo(n) : sfx.right() } else { setCombo(0); sfx.wrong() }
  }
  const next = () => {
    if (!cards) return
    if (i + 1 < cards.length) { setI(i + 1); return }
    const all = res
    apply(finishDaily(all))
    setI(cards.length)
    all.filter(r => r.ok).length >= 4 ? sfx.win() : sfx.xp()
  }

  const finished = cards && i >= cards.length
  const ok = res.filter(r => r.ok).length

  return (
    <div className="play-page">
      <header className="play-head">
        <span className="eyebrow">Daily Spark · {today()}</span>
        <h1>Five sparks a day</h1>
        <p className="muted">Questions from lessons you have already met, the ones you missed first. Answer from memory: recalling is what makes it stick.</p>
        <div className="row gap-3 wrap tiny dim">
          <span>🔥 streak {store.streak.days} day{store.streak.days === 1 ? '' : 's'}</span>
          <span>✦ sparks played {store.daily?.count ?? 0}</span>
          {store.daily?.best !== undefined && <span>best {store.daily.best} of 5</span>}
        </div>
      </header>

      {!cards && <div className="panel play-box"><p className="muted">Gathering today’s questions…</p></div>}

      {cards && !cards.length && (
        <div className="panel play-box">
          <p>No questions yet. Open a lesson and try its check first — the Spark draws on what you have met.</p>
          <Link className="btn btn-primary" to="/">Begin the Journey</Link>
        </div>
      )}

      {cards && !!cards.length && !started && !finished && (
        <div className="panel play-box">
          <p>{playedToday
            ? `You have already played today (${store.daily!.ok} of ${store.daily!.of}). Replay for practice — today’s reward is already yours.`
            : `Five questions. ${30} XP for showing up, 15 more for each right answer. Keeps your streak alive.`}</p>
          <button className="btn btn-primary" onClick={() => { setStarted(true); sfx.tap() }}>Strike the spark ▸</button>
        </div>
      )}

      {cards && started && !finished && (
        <>
          <div className="spark-track">
            {cards.map((_, k) => <i key={k} className={k < res.length ? (res[k].ok ? 'on' : 'off') : k === i ? 'now' : ''} />)}
            {combo > 1 && <span className="combo mono">×{combo} combo</span>}
          </div>
          <div className="panel play-box">
            <QuestionCard card={cards[i]} onAnswer={answered} onNext={next}
              nextLabel={i + 1 < cards.length ? 'Next spark ▸' : 'See the result ▸'} />
          </div>
        </>
      )}

      {finished && (
        <div className="panel play-box play-result">
          <div className="big-score mono">{ok}<span className="dim">/{cards!.length}</span></div>
          <h2>{ok === cards!.length ? 'Flawless.' : ok >= 3 ? 'Good sparks.' : 'Some sparks fizzled.'}</h2>
          <p className="muted">
            {ok < cards!.length ? 'The questions you missed will come back on another day until you get them.' : 'Everything you were asked, you still know.'}</p>
          {ok < cards!.length && (
            <ul className="mk-list small">
              {[...new Set(res.filter(r => !r.ok).map(r => r.lesson))].map(id => {
                const c = cards!.find(x => x.lesson.id === id)!
                return <li key={id}>Revisit <Link to={`/lesson/${id}`}>{c.lesson.title}</Link></li>
              })}
            </ul>
          )}
          <div className="row gap-2 wrap">
            <Link className="btn btn-primary" to="/arena">Challenge a warden</Link>
            <Link className="btn" to="/">Back to the Journey</Link>
          </div>
        </div>
      )}
    </div>
  )
}
