import { LESSON_BY_ID, prereqChain } from '../curriculum'

/* Ask the Instructor.

   Two ways to answer, both grounded in the Codex (every section of every
   lesson, built into codex.json at build time):
     · Codex search — offline, free, instant: the passages that best match.
     · The Instructor — a Claude model, called straight from this browser
       with the player's own API key, given those same passages as its
       sources. The key never leaves this device except to go to Anthropic.
   The page has no server of its own, so there is nowhere else for a key
   to live. */

export interface CodexEntry { id: string; title: string; school: string; stage: string; head: string; text: string }

let codex: Promise<CodexEntry[]> | null = null
export function loadCodex(): Promise<CodexEntry[]> {
  if (!codex) {
    codex = fetch(`${import.meta.env.BASE_URL}codex.json`).then(r => {
      if (!r.ok) throw new Error(`codex ${r.status}`)
      return r.json() as Promise<CodexEntry[]>
    })
    codex.catch(() => { codex = null })
  }
  return codex
}

// ── search ──────────────────────────────────────────────────────

const STOP = new Set('a an and are as at be by can do does for from how i if in is it its me my of on or so that the this to was what when where which who why will with you your'.split(' '))

function tokens(s: string): string[] {
  return s.toLowerCase()
    .replace(/\\[a-z]+/g, ' ')            // TeX commands
    .replace(/[^a-z0-9α-ω\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(t => t.length > 1 && !STOP.has(t))
    .map(stem)
}
/** A very light stemmer: enough that "capacitors" finds "capacitor". */
function stem(t: string): string {
  if (t.length > 4 && t.endsWith('ies')) return t.slice(0, -3) + 'y'
  if (t.length > 4 && t.endsWith('es') && /(ss|x|ch|sh)es$/.test(t)) return t.slice(0, -2)
  if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss')) return t.slice(0, -1)
  return t
}

interface Indexed { e: CodexEntry; tf: Map<string, number>; len: number }
let index: { docs: Indexed[]; df: Map<string, number>; avg: number } | null = null

function build(entries: CodexEntry[]) {
  const df = new Map<string, number>()
  const docs = entries.map(e => {
    const tf = new Map<string, number>()
    const ts = tokens(`${e.title} ${e.head} ${e.head} ${e.text}`)
    for (const t of ts) tf.set(t, (tf.get(t) ?? 0) + 1)
    for (const t of tf.keys()) df.set(t, (df.get(t) ?? 0) + 1)
    return { e, tf, len: ts.length }
  })
  const avg = docs.reduce((a, d) => a + d.len, 0) / Math.max(1, docs.length)
  return { docs, df, avg }
}

export interface Hit { e: CodexEntry; score: number; snippet: string }

/** BM25 over sections, nudged towards the lesson in front of you and its
 *  prerequisites — the likeliest home of whatever you are asking about. */
export async function search(q: string, near?: string, k = 5): Promise<Hit[]> {
  const entries = await loadCodex()
  if (!index) index = build(entries)
  const { docs, df, avg } = index
  const qs = [...new Set(tokens(q))]
  if (!qs.length) return []
  const N = docs.length, k1 = 1.4, b = 0.7
  const nearSet = new Set(near ? [near, ...prereqChain(near)] : [])
  const scored = docs.map(d => {
    let s = 0
    for (const t of qs) {
      const f = d.tf.get(t); if (!f) continue
      const idf = Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5))
      s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / avg))
    }
    if (s > 0 && near) s *= d.e.id === near ? 1.6 : nearSet.has(d.e.id) ? 1.2 : 1
    return { d, s }
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s)
  // One section per lesson stage, so five hits are five different places.
  const seen = new Set<string>()
  const out: Hit[] = []
  for (const { d, s } of scored) {
    const key = `${d.e.id}/${d.e.stage}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push({ e: d.e, score: s, snippet: snippet(d.e.text, qs) })
    if (out.length >= k) break
  }
  return out
}

function snippet(text: string, qs: string[]): string {
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z$*])/)
  let best = 0, bi = 0
  sentences.forEach((s, i) => {
    const ts = new Set(tokens(s))
    const sc = qs.filter(q => ts.has(q)).length
    if (sc > best) { best = sc; bi = i }
  })
  const out = sentences.slice(bi, bi + 3).join(' ').replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/\[\[([^\]]+)\]\]/g, '$1')
  return out.length > 420 ? out.slice(0, 400).replace(/\s\S*$/, '') + ' …' : out
}

// ── the Instructor (Claude) ─────────────────────────────────────

const KEY = 'voltaica.ask.key'
const MODEL = 'voltaica.ask.model'
export const MODELS = [
  { id: 'claude-haiku-5-5', label: 'Haiku 5.5 — fast, inexpensive' },
  { id: 'claude-sonnet-5-5', label: 'Sonnet 5.5 — deeper answers' },
]
export function getKey(): string { try { return localStorage.getItem(KEY) ?? '' } catch { return '' } }
export function setKey(k: string) { try { k ? localStorage.setItem(KEY, k) : localStorage.removeItem(KEY) } catch { /* */ } }
export function getModel(): string { try { return localStorage.getItem(MODEL) ?? MODELS[0].id } catch { return MODELS[0].id } }
export function setModel(m: string) { try { localStorage.setItem(MODEL, m) } catch { /* */ } }

export interface Turn { role: 'user' | 'assistant'; content: string }

function system(near?: string, hint?: boolean): string {
  const l = near ? LESSON_BY_ID[near] : undefined
  return [
    'You are the Instructor of the Hall of Currents in Voltaica, an electrical-engineering course that runs from rubbed amber to fault diagnosis in modern grids.',
    'Voice: calm, warm, exact; a teacher who has stood in every laboratory of the history of electricity. Address the student as an apprentice, not with flattery.',
    'Ground every answer in the CODEX passages supplied with the question. Cite the lessons you use as [[lesson-id|lesson title]] — that exact syntax becomes a link.',
    'If the passages do not cover the question, say so in one sentence, then answer from standard engineering knowledge, clearly marked as going beyond the Codex.',
    'Accuracy first: never invent dates, names, quotations or numbers. If unsure of a historical detail, say so.',
    'Mathematics in $…$ (inline) or $$…$$ (display) LaTeX. Use SI units. Show the one or two steps that matter, not every line.',
    'Keep answers short: usually under 180 words. End with one question that checks understanding, when it helps.',
    hint ? 'HINT MODE: the student is working on a check question. Do not give the final answer or say which choice is right. Give the single idea or first step that unblocks them.' : '',
    l ? `The student is currently on lesson ${l.id}, “${l.title}”.` : '',
  ].filter(Boolean).join('\n')
}

/** Streams the Instructor's answer. Calls onText with the growing text. */
export async function askClaude(opts: {
  question: string; hits: Hit[]; history: Turn[]; near?: string; hint?: boolean
  onText: (t: string) => void; signal?: AbortSignal
}): Promise<string> {
  const key = getKey()
  if (!key) throw new Error('No API key set.')
  const sources = opts.hits.map(h => `[${h.e.id} · ${h.e.title} · ${h.e.stage}${h.e.head ? ` · ${h.e.head}` : ''}]\n${h.e.text.slice(0, 2500)}`).join('\n\n---\n\n')
  const messages: Turn[] = [
    ...opts.history.slice(-6),
    { role: 'user', content: `CODEX passages:\n\n${sources || '(no matching passages)'}\n\nQUESTION: ${opts.question}` },
  ]
  let res: Response
  try { res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    signal: opts.signal,
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model: getModel(), max_tokens: 900, system: system(opts.near, opts.hint), messages, stream: true }),
  }) } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e
    throw new Error('Could not reach the Instructor — you may be offline, or a network filter blocked api.anthropic.com. The Codex passages below still answer from the lessons.')
  }
  if (!res.ok || !res.body) {
    let msg = `${res.status}`
    try { const j = await res.json(); msg = j?.error?.message ?? msg } catch { /* */ }
    throw new Error(res.status === 401 ? 'The API key was refused. Check it in settings.' : `The Instructor could not answer: ${msg}`)
  }
  const reader = res.body.getReader()
  const dec = new TextDecoder()
  let buf = '', text = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buf += dec.decode(value, { stream: true })
    const lines = buf.split('\n'); buf = lines.pop() ?? ''
    for (const line of lines) {
      if (!line.startsWith('data:')) continue
      try {
        const ev = JSON.parse(line.slice(5))
        if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta') { text += ev.delta.text; opts.onText(text) }
        if (ev.type === 'error') throw new Error(ev.error?.message ?? 'stream error')
      } catch (e) { if (e instanceof Error && e.message !== 'Unexpected end of JSON input' && !(e instanceof SyntaxError)) throw e }
    }
  }
  return text
}

// ── where the player is ─────────────────────────────────────────

let here: string | undefined
const subs = new Set<(id?: string) => void>()
export function setAskContext(id?: string) { here = id; subs.forEach(f => f(id)) }
export function askContext() { return here }
export function onAskContext(f: (id?: string) => void) { subs.add(f); return () => { subs.delete(f) } }
