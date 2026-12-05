import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LESSON_BY_ID, SCHOOL_BY_ID, STAGE_META, type SchoolId, type Stage } from '../../curriculum'
import { MODELS, askClaude, askContext, getKey, getModel, onAskContext, search, setKey, setModel, type Hit, type Turn } from '../../lib/ask'
import { Markup } from '../../lib/Markup'
import { sfx } from '../../lib/sfx'

interface Msg { role: 'user' | 'assistant'; text: string; hits?: Hit[]; error?: boolean; offline?: boolean }

/** A drawer that answers questions from the Codex, and — with the player's
 *  own Anthropic key — in the Instructor's voice. Opened with the floating
 *  button or the "/" key. */
export function AskPanel() {
  const [open, setOpen] = useState(false)
  const [near, setNear] = useState<string | undefined>(askContext())
  const [q, setQ] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [busy, setBusy] = useState(false)
  const [settings, setSettings] = useState(false)
  const [key, setK] = useState(getKey())
  const [model, setM] = useState(getModel())
  const [hint, setHint] = useState(false)
  const abort = useRef<AbortController | null>(null)
  const end = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)

  useEffect(() => onAskContext(setNear), [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); setOpen(true) }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 50) }, [open])
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [msgs])

  const lesson = near ? LESSON_BY_ID[near] : undefined
  const online = !!key

  const send = async (text = q) => {
    const question = text.trim()
    if (!question || busy) return
    setQ(''); setBusy(true); sfx.tap()
    const history: Turn[] = msgs.filter(m => !m.error && !m.offline).map(m => ({ role: m.role, content: m.text }))
    setMsgs(m => [...m, { role: 'user', text: question }])
    let hits: Hit[] = []
    try { hits = await search(question, near) } catch { /* the codex failed to load; Claude can still answer */ }
    if (!online) {
      setMsgs(m => [...m, { role: 'assistant', offline: true, hits, text: hits.length
        ? 'Here is where the Codex speaks to that:'
        : 'The Codex has nothing that matches those words. Try naming the quantity or the law — “capacitor energy”, “Thevenin”, “power factor”.' }])
      setBusy(false); return
    }
    setMsgs(m => [...m, { role: 'assistant', text: '', hits }])
    abort.current = new AbortController()
    try {
      await askClaude({
        question, hits, history, near, hint, signal: abort.current.signal,
        onText: t => setMsgs(m => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], text: t }; return c }),
      })
    } catch (e) {
      const err = e instanceof Error ? e.message : String(e)
      if (!/abort/i.test(err)) setMsgs(m => { const c = [...m]; c[c.length - 1] = { role: 'assistant', text: err, error: true, hits }; return c })
    }
    setBusy(false)
  }

  const suggestions = lesson
    ? [`Explain ${lesson.title.toLowerCase()} simply`, 'What is the most common mistake here?', 'Give me a quick example with numbers']
    : ['What is the difference between voltage and current?', 'Why does AC win over DC for transmission?', 'How does a transformer work?']

  return (
    <>
      <button className={`ask-fab ${open ? 'hide' : ''}`} onClick={() => setOpen(true)} aria-label="Ask the Instructor (/)" title="Ask the Instructor (/)">
        <span aria-hidden="true">?</span>
      </button>
      {open && <div className="ask-scrim" onClick={() => setOpen(false)} />}
      <aside className={`ask ${open ? 'ask-open' : ''}`} aria-hidden={!open} aria-label="Ask the Instructor">
        <header className="ask-head">
          <div className="grow">
            <span className="eyebrow">{online ? 'The Instructor' : 'The Codex'}</span>
            <div className="small dim">{lesson ? <>On <strong>{lesson.title}</strong></> : 'Anything in the curriculum'}</div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setSettings(s => !s)} aria-label="Settings">⚙</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </header>

        {settings && (
          <div className="ask-settings small">
            <p className="muted">Without a key, questions are answered by searching the Codex — every section of every lesson. With your own Anthropic API key, the Instructor answers in words, using those passages as sources.</p>
            <label className="ask-field">API key
              <input type="password" value={key} placeholder="sk-ant-…" autoComplete="off"
                onChange={e => setK(e.target.value.trim())} />
            </label>
            <label className="ask-field">Model
              <select value={model} onChange={e => setM(e.target.value)}>
                {MODELS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </label>
            <p className="tiny dim">The key is kept only in this browser’s storage and sent only to api.anthropic.com. Usage is billed to your account. Get one at console.anthropic.com.</p>
            <div className="row gap-2">
              <button className="btn btn-sm btn-primary" onClick={() => { setKey(key); setModel(model); setSettings(false) }}>Save</button>
              {getKey() && <button className="btn btn-sm" onClick={() => { setKey(''); setK(''); setSettings(false) }}>Forget the key</button>}
            </div>
          </div>
        )}

        <div className="ask-body">
          {!msgs.length && (
            <div className="ask-empty">
              <p className="small muted">{online
                ? 'Ask anything. The Instructor answers from the Codex and links the lessons it used.'
                : 'Ask anything — the Codex finds the passages that answer it. Add an API key in ⚙ for spoken answers.'}</p>
              <div className="stack gap-1">
                {suggestions.map(s => <button key={s} className="ask-sug small" onClick={() => void send(s)}>{s}</button>)}
              </div>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={`ask-msg ask-${m.role} ${m.error ? 'ask-err' : ''}`}>
              {m.role === 'user' ? <p>{m.text}</p> : (m.text ? <Markup text={m.text} /> : <p className="dim small">The Instructor is thinking…</p>)}
              {m.role === 'assistant' && !!m.hits?.length && (
                <div className="ask-hits">
                  {!m.offline && <span className="eyebrow">Sources in the Codex</span>}
                  {m.hits.map((h, k) => (
                    <Link key={k} to={`/lesson/${h.e.id}`} className="ask-hit" onClick={() => setOpen(false)}>
                      <span className="tiny mono" style={{ color: SCHOOL_BY_ID[h.e.school as SchoolId]?.colour }}>
                        {SCHOOL_BY_ID[h.e.school as SchoolId]?.numeral} · {STAGE_META[h.e.stage as Stage]?.label ?? h.e.stage}
                      </span>
                      <strong className="small">{h.e.title}{h.e.head ? ` — ${h.e.head}` : ''}</strong>
                      {m.offline && <Markup className="tiny muted" text={h.snippet} />}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={end} />
        </div>

        <form className="ask-form" onSubmit={e => { e.preventDefault(); void send() }}>
          {online && (
            <label className="tiny dim ask-hint">
              <input type="checkbox" checked={hint} onChange={e => setHint(e.target.checked)} /> Hint only — don’t give me the answer
            </label>
          )}
          <div className="row gap-2">
            <textarea ref={input} rows={2} value={q} placeholder={online ? 'Ask the Instructor…' : 'Search the Codex…'}
              onChange={e => setQ(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send() } }} />
            {busy && online
              ? <button type="button" className="btn btn-sm" onClick={() => abort.current?.abort()}>Stop</button>
              : <button className="btn btn-sm btn-primary" disabled={!q.trim() || busy}>Ask</button>}
          </div>
        </form>
      </aside>
    </>
  )
}
