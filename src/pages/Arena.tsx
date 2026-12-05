import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SCHOOL_BY_ID, type SchoolId } from '../curriculum'
import { useProgress } from '../engine/store'
import { WARDENS, WARDEN_BY_SCHOOL, WARDEN_XP, wardenCards, wardenReady, type Card } from '../engine/review'
import { defeatWarden, recordReview } from '../engine/progress'
import { QuestionCard } from '../components/play/QuestionCard'
import { sfx } from '../lib/sfx'

const HEARTS = 3
const BASE = 14

/* Each school has a warden: a battle fought with that school's questions.
   A right answer strikes; a streak of right answers strikes harder; a wrong
   answer costs a heart. Lose, and you are told exactly which lessons to
   revisit. Win once, and the school's door is marked as yours. */
export function Arena() {
  const { school } = useParams()
  return school && SCHOOL_BY_ID[school as SchoolId] ? <Battle school={school as SchoolId} /> : <Gallery />
}

function Gallery() {
  const { store } = useProgress()
  const beaten = Object.keys(store.wardens ?? {}).length
  return (
    <div className="play-page">
      <header className="play-head">
        <span className="eyebrow">The Arena · {beaten} of {WARDENS.length} wardens defeated</span>
        <h1>The wardens of the Hall</h1>
        <p className="muted">One guardian stands at the door of each school. It fights with that school’s questions, mixed from every lesson you have mastered there. A warden wakes once half of its school is mastered. Defeat it for {WARDEN_XP} XP and its sigil.</p>
      </header>
      <div className="warden-grid">
        {WARDENS.map(w => {
          const sc = SCHOOL_BY_ID[w.school]
          const r = wardenReady(store, w.school)
          const won = !!store.wardens?.[w.school]
          return (
            <Link key={w.school} to={r.ready ? `/arena/${w.school}` : `/school/${w.school}`}
              className={`warden-card ${won ? 'won' : r.ready ? 'ready' : 'sleeping'}`} style={{ ['--sc' as string]: sc.colour }}>
              <span className="warden-glyph" aria-hidden="true">{w.glyph}</span>
              <span className="mono tiny" style={{ color: sc.colour }}>School {sc.numeral} · {sc.title}</span>
              <strong>{w.name}</strong>
              <span className="small muted">{w.epithet}</span>
              <span className="tiny" style={{ marginTop: 'auto' }}>
                {won ? '✦ Defeated — fight again for practice' : r.ready ? '⚔ Awake. Challenge it.' : `Sleeping · master ${r.need - r.mastered} more lesson${r.need - r.mastered === 1 ? '' : 's'}`}
              </span>
              <span className="bar"><i style={{ width: `${Math.min(1, r.mastered / Math.max(1, r.need)) * 100}%`, background: sc.colour }} /></span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function Battle({ school }: { school: SchoolId }) {
  const { store, apply } = useProgress()
  const w = WARDEN_BY_SCHOOL[school]
  const sc = SCHOOL_BY_ID[school]
  const ready = wardenReady(store, school)
  const [cards, setCards] = useState<Card[] | null>(null)
  const [i, setI] = useState(0)
  const [hp, setHp] = useState(100)
  const [hearts, setHearts] = useState(HEARTS)
  const [combo, setCombo] = useState(0)
  const [res, setRes] = useState<{ lesson: string; q: string; ok: boolean }[]>([])
  const [fx, setFx] = useState<'' | 'hit' | 'hurt'>('')
  const [dmg, setDmg] = useState<number | null>(null)
  const [state, setState] = useState<'intro' | 'fight' | 'won' | 'lost'>('intro')
  const [firstWin, setFirstWin] = useState(false)

  useEffect(() => { void wardenCards(store, school).then(setCards) }, [school]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!ready.ready) return (
    <div className="play-page">
      <div className="panel play-box">
        <h2>{w.name} is sleeping</h2>
        <p className="muted">Master {ready.need - ready.mastered} more lesson{ready.need - ready.mastered === 1 ? '' : 's'} in School {sc.numeral} to wake it.</p>
        <Link className="btn btn-primary" to={`/school/${school}`}>Go to School {sc.numeral}</Link>
      </div>
    </div>
  )

  const answered = (ok: boolean) => {
    const c = cards![i % cards!.length]
    setRes(r => [...r, { lesson: c.lesson.id, q: c.q.id, ok }])
    if (ok) {
      const n = combo + 1
      const d = Math.round(BASE * (1 + 0.25 * Math.min(n - 1, 4)))
      setCombo(n); setDmg(d); setFx('hit'); sfx.hit(); if (n > 1) setTimeout(() => sfx.combo(n), 120)
      setHp(h => Math.max(0, h - d))
    } else {
      setCombo(0); setDmg(null); setFx('hurt'); sfx.hurt()
      setHearts(h => h - 1)
    }
    setTimeout(() => setFx(''), 450)
  }

  const next = () => {
    const all = res
    if (hp <= 0) {
      setFirstWin(!store.wardens?.[school])
      apply(defeatWarden(school, w.name, WARDEN_XP, all)); setState('won'); sfx.win(); return
    }
    if (hearts <= 0) { apply(recordReview(all)); setState('lost'); sfx.lose(); return }
    setI(i + 1); setDmg(null)
  }

  const restart = () => {
    setI(0); setHp(100); setHearts(HEARTS); setCombo(0); setRes([]); setDmg(null); setState('fight'); setCards(null)
    void wardenCards(store, school).then(setCards)
  }

  const missed = [...new Set(res.filter(r => !r.ok).map(r => r.lesson))]
  const card = cards?.length ? cards[i % cards.length] : null

  return (
    <div className="play-page">
      <Link to="/arena" className="small dim">← All wardens</Link>
      <div className={`boss panel ${fx}`} style={{ ['--sc' as string]: sc.colour }}>
        <div className="boss-glyph" aria-hidden="true">{w.glyph}{dmg && fx === 'hit' && <span className="boss-dmg mono">−{dmg}</span>}</div>
        <div className="grow">
          <span className="mono tiny" style={{ color: sc.colour }}>Warden of School {sc.numeral}</span>
          <h2 style={{ margin: '.1rem 0 .4rem' }}>{w.name}</h2>
          <div className="hp"><i style={{ width: `${hp}%` }} /><span className="mono tiny">{hp} / 100</span></div>
          <div className="row gap-3 tiny" style={{ marginTop: '.45rem' }}>
            <span className="hearts" aria-label={`${hearts} hearts left`}>{Array.from({ length: HEARTS }, (_, k) => <b key={k} className={k < hearts ? 'on' : ''}>♥</b>)}</span>
            {combo > 1 && <span className="combo mono">×{combo} combo · {Math.round(BASE * (1 + 0.25 * Math.min(combo - 1, 4)))} dmg</span>}
          </div>
        </div>
      </div>

      {state === 'intro' && (
        <div className="panel play-box">
          <p className="boss-taunt">“{w.taunt}”</p>
          <p className="small muted">A right answer strikes for {BASE}; each answer in a streak strikes harder, up to double. A wrong answer costs a heart. You have {HEARTS}.</p>
          <button className="btn btn-primary" disabled={!cards?.length} onClick={() => { setState('fight'); sfx.tap() }}>
            {cards ? (cards.length ? 'Fight ▸' : 'No questions found') : 'The warden stirs…'}
          </button>
        </div>
      )}

      {state === 'fight' && card && (
        <div className="panel play-box">
          <QuestionCard card={card} onAnswer={answered} onNext={next}
            nextLabel={hp <= 0 ? 'Finish it ▸' : hearts <= 0 ? 'Fall back ▸' : 'Next strike ▸'} />
        </div>
      )}

      {state === 'won' && (
        <div className="panel play-box play-result">
          <div className="big-score">✦</div>
          <h2>{w.name} is defeated</h2>
          <p className="muted">{w.fall}</p>
          <p className="small">{firstWin ? `+${WARDEN_XP} XP and the sigil of School ${sc.numeral}.` : 'Already defeated before: this victory was practice, and it counts as practice.'} {res.filter(r => r.ok).length} of {res.length} answered right.</p>
          <div className="row gap-2 wrap">
            <Link className="btn btn-primary" to="/arena">Back to the wardens</Link>
            <Link className="btn" to="/daily">Daily Spark</Link>
          </div>
        </div>
      )}

      {state === 'lost' && (
        <div className="panel play-box play-result">
          <div className="big-score">✕</div>
          <h2>You fall back</h2>
          <p className="muted">“{w.win}”</p>
          <p className="small">The warden took {100 - hp} damage before you retreated. Revisit these, then return:</p>
          <ul className="mk-list small">
            {missed.map(id => <li key={id}><Link to={`/lesson/${id}`}>{cards!.find(c => c.lesson.id === id)?.lesson.title}</Link></li>)}
          </ul>
          <div className="row gap-2 wrap">
            <button className="btn btn-primary" onClick={restart}>Fight again</button>
            <Link className="btn" to="/arena">Back to the wardens</Link>
          </div>
        </div>
      )}
    </div>
  )
}

