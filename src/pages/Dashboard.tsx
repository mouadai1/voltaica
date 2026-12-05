import { Link } from 'react-router-dom'
import {
  LESSONS, PROJECTS, SCHOOLS, SCHOOL_BY_ID, TOTAL_XP, WRITTEN_COUNT, rankFor,
} from '../curriculum'
import { useProgress } from '../engine/store'
import { gaps, nextUp, schoolStats, weakTags } from '../engine/analytics'
import { WARDENS, wardenReady } from '../engine/review'
import { BADGES, earnedIds } from '../engine/achievements'
import { isMastered, lessonState, today } from '../engine/progress'
import { Glyph } from '../components/ui/Glyph'

export function Dashboard() {
  const { store } = useProgress()
  const { rank, next, progress } = rankFor(store.xp)
  const stats = schoolStats(store)
  const up = nextUp(store)
  const weak = gaps(store)
  const tags = weakTags(store)
  const sparkDone = store.daily?.day === today()
  const awake = WARDENS.find(w => !store.wardens?.[w.school] && wardenReady(store, w.school).ready)
  const nextBadge = BADGES.map(b => ({ b, p: b.progress(store) })).filter(x => x.p[0] < x.p[1]).sort((x, y) => y.p[0] / y.p[1] - x.p[0] / x.p[1])[0]?.b
  const masteredTotal = LESSONS.filter(l => isMastered(store, l.id)).length
  const fresh = store.xp === 0 && masteredTotal === 0

  return (
    <div className="dash">
      <header className="dash-head">
        <div>
          <span className="eyebrow">Progress dashboard</span>
          <h1>{fresh ? 'Begin at the beginning' : `${rank.title}, rank ${rank.level}`}</h1>
          <p className="muted" style={{ maxWidth: '58ch' }}>
            {fresh
              ? 'The curriculum starts with an observation about rubbed amber and ends with fault diagnosis in inverter-dominated grids. Nothing is locked arbitrarily: each lesson opens when the ones it depends on are mastered.'
              : rank.claim}
          </p>
        </div>
        <div className="dash-xp panel">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="eyebrow">Experience</span>
            <span className="mono small" style={{ color: 'var(--arc)' }}>{store.xp.toLocaleString()} XP</span>
          </div>
          <div className="bar" style={{ margin: '.55rem 0 .4rem' }}><i style={{ width: `${progress * 100}%` }} /></div>
          <div className="tiny dim">
            {next ? `${Math.round(progress * 100)} % of the way to ${next.title}` : 'Top rank held'}
          </div>
          <div className="dash-xp-grid tiny">
            <div><strong className="mono">{masteredTotal}</strong><span className="dim"> lessons mastered</span></div>
            <div><strong className="mono">{store.streak.days}</strong><span className="dim"> day streak</span></div>
            <div><strong className="mono">{store.sims.length}</strong><span className="dim"> instruments used</span></div>
            <div><strong className="mono">{Object.keys(store.projects).length}</strong><span className="dim"> missions done</span></div>
          </div>
        </div>
      </header>

      <section>
        <h2 className="sec-h">Next on the bench</h2>
        {up.length ? (
          <div className="card-grid">
            {up.map(l => {
              const sc = SCHOOL_BY_ID[l.school]
              const st = lessonState(store, l.id)
              const started = st.stages.length > 0
              return (
                <Link key={l.id} to={`/lesson/${l.id}`} className="lcard reveal" style={{ ['--sc' as string]: sc.colour }}>
                  <div className="row gap-2">
                    <span className="mono tiny" style={{ color: sc.colour }}>{sc.numeral}·{l.order}</span>
                    {started && <span className="chip tiny">resume</span>}
                    <span className="grow" />
                    <span className="mono tiny dim">{l.minutes}m</span>
                  </div>
                  <strong>{l.title}</strong>
                  <span className="small muted">{l.summary}</span>
                  <span className="row gap-1 tiny" style={{ color: sc.colour }}>
                    {started ? 'Continue' : 'Start'} <Glyph name="arrow" size={12} />
                  </span>
                </Link>
              )
            })}
          </div>
        ) : (
          <p className="muted small">
            Everything currently written and unlocked is mastered. {WRITTEN_COUNT} of {LESSONS.length} lessons
            are written so far — the rest of the map is in <Link to="/tree">the knowledge tree</Link>.
          </p>
        )}
      </section>

      <section>
        <h2 className="sec-h">Today</h2>
        <div className="today-grid">
          <Link to="/daily" className="today-card">
            <span className="eyebrow" style={{ color: sparkDone ? 'var(--flux)' : 'var(--ember)' }}>Daily Spark</span>
            <strong>{sparkDone ? `Played today: ${store.daily!.ok} of ${store.daily!.of}` : 'Five questions are waiting'}</strong>
            <span className="small muted">{sparkDone ? 'Come back tomorrow to keep the streak.' : 'Missed questions return until you get them. Keeps your streak alive.'}</span>
          </Link>
          <Link to={awake ? `/arena/${awake.school}` : '/arena'} className="today-card">
            <span className="eyebrow" style={{ color: awake ? 'var(--fault)' : 'var(--ink-3)' }}>The Arena</span>
            <strong>{awake ? `${awake.name} is awake` : `${Object.keys(store.wardens ?? {}).length} of ${WARDENS.length} wardens defeated`}</strong>
            <span className="small muted">{awake ? 'A boss battle fought with its school’s questions.' : 'A warden wakes when half its school is mastered.'}</span>
          </Link>
          <Link to="/trophies" className="today-card">
            <span className="eyebrow">Achievements</span>
            <strong>{earnedIds(store).length} of {BADGES.length} earned</strong>
            <span className="small muted">{nextBadge ? `Next: ${nextBadge.title} — ${nextBadge.desc}` : 'Every achievement earned.'}</span>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="sec-h">Mastery by school</h2>
        <div className="schoolgrid">
          {SCHOOLS.map(s => {
            const st = stats.find(x => x.id === s.id)!
            const pct = (st.mastered / st.total) * 100
            return (
              <Link key={s.id} to={`/school/${s.id}`} className="scard reveal" style={{ ['--sc' as string]: s.colour }}>
                <div className="row gap-2">
                  <span className="scard-num mono">{s.numeral}</span>
                  <span className="grow">
                    <strong>{s.title}</strong>
                    <span className="tiny dim" style={{ display: 'block' }}>{s.subtitle}</span>
                  </span>
                </div>
                <div className="bar" style={{ margin: '.6rem 0 .35rem' }}>
                  <i style={{ width: `${pct}%`, background: s.colour }} />
                </div>
                <div className="row tiny dim" style={{ justifyContent: 'space-between' }}>
                  <span>{st.mastered} of {st.total} mastered</span>
                  <span>{st.available} written</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="two-col">
        <div>
          <h2 className="sec-h">Knowledge gaps</h2>
          {weak.length ? (
            <div className="gap-list">
              {weak.map(g => (
                <Link key={g.lesson.id} to={`/lesson/${g.lesson.id}`} className={`gap sev-${g.severity}`}>
                  <span className="grow">
                    <strong>{g.lesson.title}</strong>
                    <span className="tiny dim" style={{ display: 'block' }}>{g.reason}</span>
                  </span>
                  <Glyph name="arrow" size={13} />
                </Link>
              ))}
            </div>
          ) : (
            <p className="muted small">
              Nothing flagged. Gaps appear here when a check is failed, or when a lesson is read
              without its check being attempted — not before, because guessing at weaknesses you
              have not demonstrated would be useless.
            </p>
          )}
        </div>
        <div>
          <h2 className="sec-h">Weak topics</h2>
          {tags.length ? (
            <div className="row gap-2 wrap">
              {tags.map(t => (
                <span key={t.tag} className="chip" style={{ borderColor: '#4d2626', color: 'var(--fault)' }}>
                  {t.tag} · {t.wrong}
                </span>
              ))}
            </div>
          ) : (
            <p className="muted small">Tags accumulate here from questions you answer incorrectly.</p>
          )}
          <h2 className="sec-h" style={{ marginTop: '1.6rem' }}>Curriculum scale</h2>
          <ul className="mk-list small muted">
            <li>{LESSONS.length} lessons across {SCHOOLS.length} schools</li>
            <li>{PROJECTS.length} engineering missions</li>
            <li>{TOTAL_XP.toLocaleString()} XP available from lessons alone</li>
            <li>{WRITTEN_COUNT} lessons fully written so far</li>
          </ul>
        </div>
      </section>

      {!!store.log.length && (
        <section>
          <h2 className="sec-h">Recent record</h2>
          <div className="panel log">
            {store.log.slice(0, 8).map((e, i) => (
              <div key={i} className="log-row small">
                <span className="mono tiny" style={{ color: 'var(--flux)', width: '4.2rem' }}>+{e.xp} XP</span>
                <span className="grow">{e.why}</span>
                <span className="tiny dim">{new Date(e.t).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
