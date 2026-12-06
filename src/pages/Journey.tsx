import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import type { Lesson, Question } from '../curriculum/types'
import { STAGE_META } from '../curriculum/types'
import { BlockView } from '../components/lesson/Blocks'
import { Markup } from '../lib/Markup'
import { useProgress } from '../engine/store'
import { PASS_MARK, markStage, recordQuiz, storyReward } from '../engine/progress'
import type { Beat, Line } from '../story/types'
import { roman } from '../story/adapter'
import { CHAPTERS, CHAPTER_BY_ID, buildChapter, nextChapter } from '../story'
import { type Save, fresh, loadDisk, test, writeSlot } from '../story/save'
import { WorldView } from '../components/world/WorldView'
import { wake } from '../world/engine'
import { ERAS, advanceEra } from '../story/eras'
import { setAskContext } from '../lib/ask'
import { sfx } from '../lib/sfx'
import { TitleScreen } from '../components/game/TitleScreen'
import { Intro } from '../components/game/Intro'
import { PauseMenu, Tracker, UnlockBanner, type MenuItem } from '../components/game/GameUI'
import { UNLOCKS, objective, type Unlock } from '../story/objective'
import { COLD_OPEN, DREAM_BEFORE } from '../story/dreams'
import { ALL_CLUES, MYSTERIES, solved } from '../story/mysteries'
import { DreamView } from '../components/game/Dream'
import { Mysteries } from '../components/game/Mysteries'
import { WARDENS, wardenReady } from '../engine/review'
import { rankFor } from '../curriculum/ranks'
import type { SchoolId } from '../curriculum/types'

type Screen = 'title' | 'intro' | 'path' | 'play'
const SESSION = 'voltaica.journey.screen'

const DREAM_NUM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
const fill = (t: string, s: Save) => t.replaceAll('{name}', s.name)

/* ── the speaker sigil: the instructor has no face, only a mark ── */
function Sigil() {
  return (
    <svg viewBox="0 0 32 32" className="jr-sigil" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5" />
      <path d="M17.5 5 L11 17 H16 L14.5 27 L21 14.5 H16 Z" fill="currentColor" />
    </svg>
  )
}

function Said({ line, save }: { line: Line; save: Save }) {
  const text = fill(line.text, save)
  if (line.who === 'narrator') return <div className="jr-narr"><Markup text={text} /></div>
  if (line.who === 'figure') return <div className="jr-figure"><span className="jr-figure-name">{line.name}</span><Markup text={text} /></div>
  if (line.who === 'you') return <div className="jr-you"><span className="jr-you-tag">{save.name}</span><Markup text={text} /></div>
  return (
    <div className="jr-mentor">
      <Sigil />
      <div className="grow"><span className="jr-who">The Instructor</span><Markup text={text} /></div>
    </div>
  )
}

/* ── one beat, rendered as part of the transcript ── */
function BeatView({ beat, i, save, lesson }: { beat: Beat; i: number; save: Save; lesson?: Lesson }) {
  switch (beat.kind) {
    case 'line':
      return test(beat.when, save) ? <Said line={beat} save={save} /> : null
    case 'scene':
      return (
        <div className="jr-scene">
          {beat.act && <span className="jr-scene-act">{beat.act}</span>}
          <h2>{beat.title}</h2>
          {beat.sub && <span className="jr-scene-sub">{beat.sub}</span>}
          <span className="jr-scene-rule" />
        </div>
      )
    case 'stage': {
      const m = STAGE_META[beat.stage]
      return (
        <div className="jr-stage" style={{ ['--tone' as string]: m.tone }}>
          <span className="jr-stage-num">{roman(beat.index)}</span>
          <div>
            <span className="jr-stage-label">{m.label}</span>
            <span className="jr-stage-q">{beat.title ?? m.question}</span>
          </div>
        </div>
      )
    }
    case 'block':
      return <div className="jr-block"><BlockView block={beat.block} /></div>
    case 'talk': {
      const k = save.picks[i]
      if (k === undefined) return beat.prompt ? <div className="jr-narr"><Markup text={beat.prompt} /></div> : null
      const o = beat.options[k]
      return (
        <>
          {beat.prompt && <div className="jr-narr"><Markup text={beat.prompt} /></div>}
          <Said line={{ who: 'you', text: o.text }} save={save} />
          {(o.reply ?? []).filter(l => test(l.when, save)).map((l, j) => <Said key={j} line={l} save={save} />)}
        </>
      )
    }
    case 'name':
      return save.picks[i] !== undefined ? <Said line={{ who: 'you', text: `“${save.name}.”` }} save={save} /> : null
    case 'breakthrough':
      return (
        <div className="jr-break">
          <span className="jr-break-glyph">✦</span>
          <h3>Breakthrough</h3>
          <p className="small muted">You have walked all ten stages of <strong>{lesson?.title}</strong>. The instructor will now test what you hold. Pass {Math.round(PASS_MARK * 100)} % to break through and open the road ahead. Your first answer is the one that counts.</p>
        </div>
      )
    case 'question':
      return <QuestionView beat={beat} i={i} save={save} />
  }
}

/* ── a breakthrough question: answered once, explained always ── */
function QuestionView({ beat, i, save, onAnswer }: { beat: Extract<Beat, { kind: 'question' }>; i: number; save: Save; onAnswer?: (ok: boolean, v: string) => void }) {
  const q: Question = beat.q
  const a = save.answers[i]
  const [val, setVal] = useState('')
  const answered = !!a
  return (
    <div className={`jr-q ${answered ? (a.ok ? 'jr-q-ok' : 'jr-q-no') : ''}`}>
      <span className="jr-q-n mono">Question {beat.n + 1} of {beat.of}</span>
      <Markup text={q.prompt} />
      {q.type === 'mcq' ? (
        <div className="jr-q-choices">
          {(q.choices ?? []).map((c, k) => {
            const chosen = a?.value === String(k)
            const cls = !answered ? '' : c.correct ? 'is-right' : chosen ? 'is-wrong' : 'is-dim'
            return (
              <button key={k} className={`jr-opt ${cls}`} disabled={answered} onClick={() => onAnswer?.(!!c.correct, String(k))}>
                <span className="jr-opt-k mono">{k + 1}</span><Markup text={c.text} />
                {answered && (chosen || c.correct) && <span className="jr-opt-why tiny"><Markup text={c.why} /></span>}
              </button>
            )
          })}
        </div>
      ) : (
        <form className="row gap-2 wrap" onSubmit={e => {
          e.preventDefault()
          const v = parseFloat(val.replace(',', '.'))
          if (!isFinite(v)) return
          const tol = q.tolerance ?? 0.02
          const ok = Math.abs(v - (q.answer ?? 0)) <= Math.abs(q.answer ?? 0) * tol + 1e-12
          onAnswer?.(ok, String(v))
        }}>
          <input className="jr-input mono" inputMode="decimal" disabled={answered} value={answered ? a.value : val}
            onChange={e => setVal(e.target.value)} placeholder="your value" aria-label="answer" />
          <span className="muted mono">{q.unit}</span>
          {!answered && <button className="btn btn-primary btn-sm" type="submit">Answer</button>}
          {answered && <span className="small" style={{ color: a.ok ? 'var(--flux)' : 'var(--fault)' }}>
            {a.ok ? 'Correct.' : `Not quite — the answer is ${q.answer} ${q.unit ?? ''}.`}</span>}
        </form>
      )}
      {answered && (
        <div className="jr-mentor jr-q-sol">
          <Sigil />
          <div className="grow"><span className="jr-who">The Instructor</span><Markup text={q.solution} /></div>
        </div>
      )}
    </div>
  )
}

/* ── the page ── */
export function Journey() {
  const { apply, store } = useProgress()
  const go = useNavigate()
  const [disk, setDisk] = useState(loadDisk)
  const [slot, setSlot] = useState<number>(() => disk.last)
  const [save, setSave] = useState<Save | null>(() => (disk.last >= 0 ? disk.slots[disk.last] : null))
  const [screen, setScreen] = useState<Screen>(() => (sessionStorage.getItem(SESSION) as Screen) || 'title')
  const [beats, setBeats] = useState<Beat[] | null>(null)
  const [lesson, setLesson] = useState<Lesson | undefined>()
  useEffect(() => { setAskContext(lesson?.id); return () => setAskContext(undefined) }, [lesson?.id])
  const [nameDraft, setNameDraft] = useState('')
  const bottom = useRef<HTMLDivElement>(null)

  useEffect(() => {
    sessionStorage.setItem(SESSION, screen === 'intro' ? 'play' : screen)
    document.body.dataset.screen = screen
    return () => { delete document.body.dataset.screen }
  }, [screen])

  const persist = useCallback((s: Save) => {
    const n = { ...s, updatedAt: Date.now() }
    setSave(n)
    if (slot >= 0) { writeSlot(slot, n); setDisk(loadDisk()) }
  }, [slot])

  // Waking: when the player leaves the Hall for the valley, play the dawn.
  const [waking, setWaking] = useState(false)
  const lastMode = useRef(save?.mode)
  useEffect(() => {
    if (lastMode.current === 'system' && save?.mode === 'world' && screen === 'play') {
      setWaking(true)
      window.scrollTo({ top: 0 })
      const t = window.setTimeout(() => setWaking(false), 1700)
      lastMode.current = save.mode
      return () => window.clearTimeout(t)
    }
    lastMode.current = save?.mode
  }, [save?.mode, screen])
  useEffect(() => { window.scrollTo({ top: 0 }) }, [screen])

  // Load the chapter's beats whenever the chapter changes.
  useEffect(() => {
    if (!save || screen !== 'play') return
    let live = true
    setBeats(null)
    buildChapter(save.chapter).then(r => { if (live) { setBeats(r.beats); setLesson(r.lesson) } })
    return () => { live = false }
  }, [save?.chapter, screen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Skip lines whose condition is false, and marks nothing else.
  useEffect(() => {
    if (!save || !beats) return
    const b = beats[save.beat]
    if (b && b.kind === 'line' && !test(b.when, save)) persist({ ...save, beat: save.beat + 1 })
  }, [save, beats, persist])

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [save?.beat, save?.answers, save?.picks])

  const current = beats && save ? beats[save.beat] : undefined
  const finished = !!beats && !!save && save.beat >= beats.length

  // Reading a stage counts as reading the lesson section.
  const advance = useCallback((patch: Partial<Save> = {}) => {
    if (!save || !beats) return
    const nextIdx = save.beat + 1
    const nb = beats[nextIdx]
    if (lesson && (!nb || nb.kind === 'stage' || nb.kind === 'breakthrough')) {
      for (let k = save.beat; k >= 0; k--) {
        const b = beats[k]
        if (b.kind === 'stage') { apply(markStage(lesson, b.stage)); break }
        if (b.kind === 'breakthrough') break
      }
    }
    persist({ ...save, ...patch, beat: nextIdx })
  }, [save, beats, lesson, apply, persist])

  const pickTalk = (k: number) => {
    if (!save || !current || current.kind !== 'talk') return
    const o = current.options[k]
    advance({
      picks: { ...save.picks, [save.beat]: k },
      trust: save.trust + (o.trust ?? 0),
      flags: o.set ? [...new Set([...save.flags, o.set])] : save.flags,
    })
  }

  const answer = (ok: boolean, value: string) => {
    if (!save || !current || current.kind !== 'question') return
    ok ? sfx.right() : sfx.wrong()
    persist({ ...save, answers: { ...save.answers, [save.beat]: { ok, value } } })
  }

  // Score the breakthrough once its last question is answered.
  const score = useMemo(() => {
    if (!beats || !save) return null
    const qs = beats.map((b, i) => ({ b, i })).filter(x => x.b.kind === 'question')
    if (!qs.length) return null
    const done = qs.every(x => save.answers[x.i])
    if (!done) return null
    const ok = qs.filter(x => save.answers[x.i].ok)
    return { frac: ok.length / qs.length, ok: ok.length, of: qs.length, qs }
  }, [beats, save])

  const recorded = useRef<string>('')
  useEffect(() => {
    if (!score || !lesson || !save) return
    const key = `${save.startedAt}-${lesson.id}-${JSON.stringify(save.answers)}`
    if (recorded.current === key) return
    recorded.current = key
    const ids = (ok: boolean) => score.qs.filter(x => save.answers[x.i].ok === ok).map(x => (x.b as Extract<Beat, { kind: 'question' }>).q.id)
    apply(recordQuiz(lesson, score.frac, ids(true), ids(false)))
    setTimeout(() => (score.frac >= PASS_MARK ? sfx.win() : sfx.lose()), 350)
    if (score.frac >= PASS_MARK && !save.passed.includes(lesson.id)) persist({ ...save, passed: [...save.passed, lesson.id] })
  }, [score, lesson, save, apply, persist])

  const retryBreakthrough = () => {
    if (!save || !beats) return
    const at = beats.findIndex(b => b.kind === 'breakthrough')
    const answers = { ...save.answers }
    beats.forEach((b, i) => { if (b.kind === 'question') delete answers[i] })
    persist({ ...save, answers, beat: at })
  }

  const gateHeld = !!score && score.frac < PASS_MARK && !!current && current.kind === 'question' && !!save?.answers[save.beat] && beats!.slice(save!.beat + 1).every(b => b.kind !== 'question')

  const finishChapter = () => {
    if (!save) return
    const nx = nextChapter(save.chapter)
    if (save.chapter === 'prologue') apply(storyReward('prologue', 40, 'Accepted the instructor’s bargain'))
    if (save.chapter === 'epilogue') apply(storyReward('epilogue', 500, 'Walked every gallery of the Hall'))
    const done = [...new Set([...save.done, save.chapter])]
    const here = CHAPTER_BY_ID[save.chapter]
    if (nx && nx.opensSchool && here?.school && nx.school && nx.school !== here.school && ERAS[nx.school] && !save.flags.includes(`era-seen:${nx.school}`)) {
      // An era ends: play the interlude before waking.
      persist({ ...save, done, chapter: nx.id, beat: 0, picks: {}, answers: {}, flags: [...save.flags, `pending-era:${nx.school}`] })
      return
    }
    if (nx) persist({ ...save, done, chapter: nx.id, beat: 0, picks: {}, answers: {}, mode: 'world', world: wake(save.world) })
    else { persist({ ...save, done }); setScreen('path') }
  }

  const startChapter = (id: string) => {
    if (!save) return
    persist({ ...save, chapter: id, beat: 0, picks: {}, answers: {}, mode: 'system' })
    setScreen('play')
  }

  const newJourney = (i: number) => {
    const s = { ...fresh('Apprentice', 'prologue'), flags: ['dream:0'] }
    writeSlot(i, s); setDisk(loadDisk()); setSlot(i); setSave(s); setScreen('intro')
  }
  const loadSlot = (i: number) => {
    const s = disk.slots[i]; if (!s) return
    writeSlot(i, s); setDisk(loadDisk()); setSlot(i); setSave(s); setScreen('play')
  }

  // The pause menu, the quest tracker and features the story unlocks.
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (screen !== 'play' && screen !== 'path') return
    const h = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (document.querySelector('.wv-menu-wrap, .ask-open')) return
      setPaused(p => !p)
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  }, [screen])
  const wardenAwake = WARDENS.some(w => !!store.wardens?.[w.school] || wardenReady(store, w.school).ready)
  const open = useMemo(() => new Set(save ? UNLOCKS.filter(u => u.when(save, wardenAwake)).map(u => u.id) : []), [save, wardenAwake])
  const [banner, setBanner] = useState<(Unlock & { kicker?: string }) | null>(null)
  const [mysteries, setMysteries] = useState(false)
  useEffect(() => {
    if (!save || screen !== 'play' || banner || paused || mysteries) return
    if (save.flags.some(f => f.startsWith('pending-era:'))) return
    let seen: string[] = []
    try { seen = JSON.parse(localStorage.getItem('voltaica.unlocks') ?? '[]') } catch { /* */ }
    const fresh = UNLOCKS.find(u => open.has(u.id) && !seen.includes(u.id))
    if (fresh) {
      try { localStorage.setItem('voltaica.unlocks', JSON.stringify([...seen, fresh.id])) } catch { /* */ }
      const t = window.setTimeout(() => setBanner(fresh), 600)
      return () => window.clearTimeout(t)
    }
    // A new clue: announced once per save, in the mystery's own words.
    const clue = ALL_CLUES.find(c => c.got(save, store) && !save.flags.includes(`clue:${c.id}`))
    if (!clue) return
    const t = window.setTimeout(() => {
      persist({ ...save, flags: [...save.flags, `clue:${clue.id}`] })
      const all = clue.mystery.clues.every(c => c.got(save, store))
      setBanner({ id: clue.id, kicker: all ? 'Mystery solved' : 'A new clue', title: clue.mystery.title, line: all ? clue.mystery.answer : clue.text })
    }, 900)
    return () => window.clearTimeout(t)
  }, [open, save, screen, banner, paused, mysteries, store, persist])
  const openMysteries = save ? MYSTERIES.filter(m => m.clues.some(c => c.got(save, store)) && !solved(m, save, store)).length : 0

  const lock = (id: string, why: string) => (open.has(id) ? undefined : why)
  const menuItems: MenuItem[] = save ? [
    { id: 'mysteries', label: 'Mysteries', sub: `${openMysteries} open — the questions you carry, and every clue`, go: () => { setPaused(false); setMysteries(true) } },
    { id: 'journal', label: 'Journal', sub: 'Every chapter of the path, and where you are', go: () => { setPaused(false); setScreen('path') } },
    { id: 'codex', label: 'The Codex', sub: lesson ? `Reread “${lesson.title}”` : 'Every lesson you have walked', locked: lock('codex', 'Given to you at the end of the first night'),
      go: () => go(lesson ? `/lesson/${lesson.id}` : '/tree') },
    { id: 'daily', label: 'The morning question', sub: 'Five questions a day; keeps your streak', locked: lock('daily', 'Pass your first breakthrough'), go: () => go('/daily') },
    { id: 'arena', label: 'The wardens', sub: 'Boss battles, one per school', locked: lock('arena', 'Master half of a school to wake its warden'), go: () => go('/arena') },
    { id: 'trophies', label: 'Achievements', sub: 'What you have done so far', go: () => go('/trophies') },
    { id: 'academy', label: 'The Academy', sub: 'All schools, the knowledge tree and your record', locked: lock('academy', 'Opens after the first night'), go: () => go('/dashboard') },
    { id: 'quit', label: 'Save and quit to title', sub: 'Progress is already saved', go: () => { setPaused(false); setScreen('title') } },
  ] : []
  const rankTitle = `${rankFor(store.xp).rank.title} · ${store.xp.toLocaleString()} XP`
  const gameChrome = (inHall: boolean, passed: boolean) => save && (
    <>
      <div className="gm-bar">
        <button className="gm-menu-btn" onClick={() => setPaused(true)} aria-label="Menu (Esc)" title="Menu (Esc)">☰</button>
        <Tracker o={objective(save, inHall, passed)} onOpen={() => setPaused(true)} />
        <button className="gm-myst-btn" onClick={() => setMysteries(true)} title="Mysteries">
          <span aria-hidden="true">◈</span><span className="tiny">{openMysteries}</span>
        </button>
      </div>
      {mysteries && <Mysteries save={save} store={store} onClose={() => setMysteries(false)} />}
      <PauseMenu open={paused} onClose={() => setPaused(false)} items={menuItems} name={save.name} rank={rankTitle} />
      <UnlockBanner u={banner} onClose={() => setBanner(null)} />
    </>
  )

  // Keyboard: space/enter to continue, 1–9 to choose.
  useEffect(() => {
    if (screen !== 'play') return
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return
      if (!current) return
      if ((e.key === ' ' || e.key === 'Enter') && ['line', 'scene', 'stage', 'block', 'breakthrough'].includes(current.kind)) { e.preventDefault(); advance() }
      const n = parseInt(e.key, 10)
      if (n >= 1 && n <= 9 && current.kind === 'talk' && current.options[n - 1]) pickTalk(n - 1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  })

  /* ── title screen ── */
  if (screen === 'title' || !save) {
    return (
      <TitleScreen slots={disk.slots} last={disk.last}
        onContinue={() => loadSlot(disk.last)}
        onNew={newJourney}
        onLoad={loadSlot}
        onErase={i => { writeSlot(i, null); setDisk(loadDisk()); if (slot === i) { setSlot(-1); setSave(null) } }} />
    )
  }

  /* ── the opening ── */
  if (screen === 'intro') return <Intro onDone={() => setScreen('play')} />

  /* ── the path: every chapter, in order ── */
  if (screen === 'path') {
    let lastAct = ''
    return (
      <div key="path" className="journey jr-path jr-screen">
        <div className="row gap-2 wrap" style={{ marginBottom: '1rem' }}>
          <h1 className="grow" style={{ margin: 0 }}>The path</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setScreen('play')}>Return to the story</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setPaused(true)}>Menu</button>
        </div>
        <ol className="jr-chapters">
          {CHAPTERS.map((c, i) => {
            const done = save.done.includes(c.id)
            const open = i === 0 || done || save.done.includes(CHAPTERS[i - 1].id) || save.chapter === c.id
            const head = c.act !== lastAct ? (lastAct = c.act) : null
            return (
              <li key={c.id}>
                {head && <span className="jr-path-act">{head}</span>}
                <div className={`jr-ch ${done ? 'is-done' : ''} ${save.chapter === c.id ? 'is-here' : ''} ${open ? '' : 'is-locked'}`}>
                  <span className="mono tiny dim">{String(i).padStart(2, '0')}</span>
                  <span className="grow">{c.title}{save.passed.includes(c.id) && <span className="jr-pass"> ✦ broken through</span>}</span>
                  {c.lesson && <Link className="btn btn-ghost btn-sm" to={`/lesson/${c.lesson}`}>Codex</Link>}
                  <button className="btn btn-sm" disabled={!open} onClick={() => startChapter(c.id)}>{save.chapter === c.id ? 'Resume' : done ? 'Replay' : open ? 'Enter' : 'Sealed'}</button>
                </div>
              </li>
            )
          })}
        </ol>
        <p className="tiny dim">Every chapter follows the same ten stages as its lesson. Chapters open in order as you break through.</p>
        <PauseMenu open={paused} onClose={() => setPaused(false)} items={menuItems} name={save.name} rank={rankTitle} />
      </div>
    )
  }

  /* ── a save that never saw the vision sees it now ── */
  if (!save.flags.includes('dream:0')) return (
    <DreamView kicker="A vision · long ago" title="The last night of the lightning-callers" lines={COLD_OPEN} cta="Wake ▸"
      onDone={() => persist({ ...save, flags: [...save.flags, 'dream:0'] })} />
  )

  /* ── an era ends ── */
  const pending = save.flags.find(f => f.startsWith('pending-era:'))
  if (pending) {
    const school = pending.slice('pending-era:'.length) as SchoolId
    const dr = DREAM_BEFORE[school]
    if (dr && !save.flags.includes(`dream:${dr.n}`)) return (
      <DreamView kicker={`A dream from the stone · ${DREAM_NUM[dr.n - 1]}`} title={dr.title} lines={dr.lines}
        onDone={() => persist({ ...save, flags: [...save.flags, `dream:${dr.n}`] })} />
    )
    const era = ERAS[school]!
    const lines = [...era.world, ...era.village(save.world)]
    return (
      <div key={`era-${school}`} className="journey jr-era jr-screen">
        <div className="jr-era-inner">
          <span className="jr-era-num">Era {era.numeral}</span>
          <h1 className="jr-era-title">{era.title}</h1>
          <span className="jr-era-skip">{era.skip} days pass in the valley</span>
          {lines.map((t, i) => <p key={i} className="jr-era-line" style={{ animationDelay: `${0.8 + i * 0.9}s` }}>{t}</p>)}
          <p className="jr-era-line jr-era-next" style={{ animationDelay: `${0.8 + lines.length * 0.9}s` }}>{era.next}</p>
          <button className="btn btn-primary jr-era-go" style={{ animationDelay: `${1.4 + lines.length * 0.9}s` }}
            onClick={() => persist({ ...save, mode: 'world', world: wake(advanceEra(save.world, era)), flags: [...save.flags.filter(f => f !== pending), `era-seen:${school}`] })}>
            Wake in the valley ▸
          </button>
        </div>
      </div>
    )
  }

  /* ── the last dream, before the end ── */
  if (save.chapter === 'epilogue' && save.mode === 'system' && save.beat === 0 && !save.flags.includes('dream:11')) {
    const dr = DREAM_BEFORE.epilogue
    return <DreamView kicker={`A dream from the stone · ${DREAM_NUM[dr.n - 1]}`} title={dr.title} lines={dr.lines} cta="Open your eyes ▸"
      onDone={() => persist({ ...save, flags: [...save.flags, 'dream:11'] })} />
  }

  /* ── the valley ── */
  if (save.mode !== 'system') {
    return (
      <div key="world" className="journey jr-world jr-screen">
        {gameChrome(false, false)}
        <WorldView world={save.world} name={save.name} chapter={save.chapter} known={[...new Set([...save.done, ...save.passed])]}
          onChange={w => persist({ ...save, world: w })}
          onCross={() => persist({ ...save, mode: 'system' })}
          nav={null} />
        {waking && createPortal(
          <div className="wv-wake" aria-hidden="true">
            <span className="wv-wake-sun" />
            <span className="wv-wake-text">Day {save.world.day} · you wake on the hillside</span>
          </div>, document.body
        )}
      </div>
    )
  }

  /* ── the Hall (the story) ── */
  const ref = CHAPTER_BY_ID[save.chapter]
  const stageNow = beats ? [...beats.slice(0, save.beat + 1)].reverse().find(b => b.kind === 'stage') as Extract<Beat, { kind: 'stage' }> | undefined : undefined
  const passedHere = lesson ? save.passed.includes(lesson.id) : true
  return (
    <div key={`hall-${save.chapter}`} className="journey jr-play jr-screen">
      {gameChrome(true, passedHere && !!lesson)}
      <header className="jr-hud">
        <div className="grow">
          <span className="jr-hud-act">{ref?.act}</span>
          <strong className="jr-hud-title">{ref?.title}</strong>
        </div>
        {lesson && (
          <div className="jr-pips" aria-label="Stages">
            {(lesson.sections ?? []).map((s, k) => (
              <span key={s.stage} title={STAGE_META[s.stage].label}
                className={`jr-pip ${stageNow && k < stageNow.index ? 'is-done' : stageNow && k === stageNow.index ? 'is-now' : ''}`} />
            ))}
          </div>
        )}
        <span className="jr-regard" title="The instructor’s regard">{'●'.repeat(Math.max(0, Math.min(5, save.trust)))}{'○'.repeat(Math.max(0, 5 - Math.max(0, Math.min(5, save.trust))))}</span>
        {save.chapter !== 'prologue' && <button className="btn btn-sm" onClick={() => persist({ ...save, mode: 'world', world: wake(save.world) })} title="Return to the valley; your place in the lesson is kept">Wake</button>}
      </header>

      <div className="jr-stream">
        {!beats ? <div className="jr-narr muted">The pages turn…</div> : (
          beats.slice(0, Math.min(save.beat + 1, beats.length)).map((b, i) => (
            <div key={`${save.chapter}-${i}`} className="jr-beat">
              {b.kind === 'question' && i === save.beat
                ? <QuestionView beat={b} i={i} save={save} onAnswer={answer} />
                : <BeatView beat={b} i={i} save={save} lesson={lesson} />}
            </div>
          ))
        )}

        {/* the active control */}
        {beats && current && (
          <div className="jr-act">
            {current.kind === 'talk' && (
              <div className="jr-options">
                {current.options.map((o, k) => (
                  <button key={k} className="jr-opt" onClick={() => pickTalk(k)}>
                    <span className="jr-opt-k mono">{k + 1}</span><Markup text={fill(o.text, save)} />
                  </button>
                ))}
              </div>
            )}
            {current.kind === 'name' && (
              <form className="row gap-2 wrap" onSubmit={e => {
                e.preventDefault()
                const n = nameDraft.trim().slice(0, 32) || 'Apprentice'
                advance({ name: n, picks: { ...save.picks, [save.beat]: 0 } })
              }}>
                <input className="jr-input" autoFocus value={nameDraft} onChange={e => setNameDraft(e.target.value)} placeholder="your name" aria-label="Your name" maxLength={32} />
                <button className="btn btn-primary btn-sm" type="submit">Answer</button>
              </form>
            )}
            {current.kind === 'question' && save.answers[save.beat] && !gateHeld && (
              <button className="btn btn-primary jr-next" onClick={() => advance()}>Continue ▸</button>
            )}
            {gateHeld && (
              <div className="jr-break jr-break-fail">
                <h3>The threshold holds</h3>
                <p className="small muted">{score!.ok} of {score!.of}. The instructor waits. Read the Codex if you need it, then try the breakthrough again.</p>
                <div className="row gap-2 wrap">
                  <button className="btn btn-primary btn-sm" onClick={retryBreakthrough}>Attempt the breakthrough again</button>
                  {lesson && <Link className="btn btn-sm" to={`/lesson/${lesson.id}`}>Open the Codex</Link>}
                </div>
              </div>
            )}
            {['line', 'scene', 'stage', 'block', 'breakthrough'].includes(current.kind) && (
              <button className="btn btn-primary jr-next" onClick={() => advance()}>
                {current.kind === 'breakthrough' ? 'Begin the breakthrough ▸' : 'Continue ▸'}
              </button>
            )}
          </div>
        )}

        {finished && (
          <div className="jr-end">
            {lesson && score && score.frac >= PASS_MARK && (
              <div className="jr-break jr-break-ok">
                <span className="jr-break-glyph">✦</span>
                <h3>Breakthrough</h3>
                <p className="small muted">{score.ok} of {score.of}. <strong>{lesson.title}</strong> is mastered once every stage has been read — which you just did.</p>
              </div>
            )}
            {passedHere || !lesson ? (
              <button className="btn btn-primary jr-next" onClick={finishChapter}>
                {nextChapter(save.chapter) ? `Wake in the valley ▸` : 'Return to the path'}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={retryBreakthrough}>Attempt the breakthrough again</button>
            )}
          </div>
        )}
        <div ref={bottom} />
      </div>
    </div>
  )
}
