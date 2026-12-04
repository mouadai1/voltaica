import { Link } from 'react-router-dom'
import {
  LESSONS, PROJECTS, SCHOOLS, SCHOOL_BY_ID, TOTAL_XP, WRITTEN_COUNT, rankFor,
} from '../curriculum'
import { useProgress } from '../engine/store'
import { dailyChallenge, gaps, nextUp, schoolStats, weakTags } from '../engine/analytics'
import { isMastered, lessonState } from '../engine/progress'
import { Glyph } from '../components/ui/Glyph'
import { Markup } from '../lib/Markup'

export function Dashboard() {
  const { store } = useProgress()
  const { rank, next, progress } = rankFor(store.xp)
  const stats = schoolStats(store)
  const up = nextUp(store)
  const weak = gaps(store)
  const tags = weakTags(store)
  const daily = dailyChallenge(store)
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

      {!!daily.length && (
        <section>
          <h2 className="sec-h">Daily challenge</h2>
          <div className="panel daily">
            <p className="small muted" style={{ marginBottom: '.7rem' }}>
              Three questions drawn from what you have unlocked. The set changes each day.
            </p>
            {daily.map(({ lesson, qIndex }, i) => (
              <Link key={i} to={`/lesson/${lesson.id}#check`} className="daily-row">
                <span className="mono tiny dim">{i + 1}</span>
                <Markup className="grow daily-q" text={lesson.quiz?.[qIndex]?.prompt ?? lesson.title} />
                <span className="tiny" style={{ color: SCHOOL_BY_ID[lesson.school].colour }}>{lesson.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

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
