/* Small synthesised sound effects. No audio files: every sound is a few
   oscillator notes, so nothing extra is downloaded. Off by default only if
   the player turned it off; the choice is remembered on this device. */

const KEY = 'voltaica.sound'
let ctx: AudioContext | null = null
const listeners = new Set<(on: boolean) => void>()

export function soundOn(): boolean {
  try { return localStorage.getItem(KEY) !== 'off' } catch { return true }
}
export function setSound(on: boolean) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off') } catch { /* private mode */ }
  listeners.forEach(f => f(on))
}
export function onSound(f: (on: boolean) => void) { listeners.add(f); return () => { listeners.delete(f) } }

function ac(): AudioContext | null {
  if (!soundOn()) return null
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch { return null }
}

type Note = [freq: number, start: number, dur: number, type?: OscillatorType, gain?: number]

function play(notes: Note[]) {
  const a = ac(); if (!a) return
  const t0 = a.currentTime + 0.01
  for (const [f, s, d, type = 'triangle', g = 0.09] of notes) {
    const o = a.createOscillator(), v = a.createGain()
    o.type = type; o.frequency.setValueAtTime(f, t0 + s)
    v.gain.setValueAtTime(0, t0 + s)
    v.gain.linearRampToValueAtTime(g, t0 + s + 0.012)
    v.gain.exponentialRampToValueAtTime(0.0001, t0 + s + d)
    o.connect(v).connect(a.destination)
    o.start(t0 + s); o.stop(t0 + s + d + 0.02)
  }
}

export const sfx = {
  tap: () => play([[660, 0, 0.06, 'sine', 0.04]]),
  right: () => play([[523, 0, 0.12], [784, 0.07, 0.18]]),
  wrong: () => play([[220, 0, 0.18, 'sawtooth', 0.05], [174, 0.09, 0.22, 'sawtooth', 0.05]]),
  xp: () => play([[880, 0, 0.08, 'sine', 0.05], [1175, 0.06, 0.12, 'sine', 0.05]]),
  combo: (n: number) => play([[440 * Math.pow(2, Math.min(n, 12) / 12), 0, 0.1, 'square', 0.035]]),
  hit: () => play([[140, 0, 0.12, 'square', 0.07], [90, 0.03, 0.2, 'sawtooth', 0.05]]),
  hurt: () => play([[300, 0, 0.1, 'sawtooth', 0.06], [150, 0.08, 0.25, 'sawtooth', 0.05]]),
  win: () => play([[523, 0, 0.15], [659, 0.12, 0.15], [784, 0.24, 0.15], [1047, 0.36, 0.4]]),
  lose: () => play([[392, 0, 0.2], [330, 0.18, 0.2], [262, 0.36, 0.45]]),
  badge: () => play([[784, 0, 0.1, 'sine'], [988, 0.08, 0.1, 'sine'], [1319, 0.16, 0.3, 'sine']]),
  quest: () => play([[392, 0, 0.25, 'sine', 0.06], [587, 0.18, 0.25, 'sine', 0.06], [784, 0.36, 0.6, 'sine', 0.06]]),
  unlock: () => play([[659, 0, 0.12, 'sine'], [880, 0.1, 0.12, 'sine'], [1319, 0.2, 0.4, 'sine', 0.05]]),
  rank: () => play([[392, 0, 0.18], [523, 0.15, 0.18], [659, 0.3, 0.18], [784, 0.45, 0.5], [1047, 0.6, 0.6, 'sine', 0.05]]),
}

/** A low rumble and a rising tone: the stone door. */
export function doorSound() {
  const a = ac(); if (!a) return
  const t0 = a.currentTime + 0.01
  const o = a.createOscillator(), v = a.createGain(), f = a.createBiquadFilter()
  o.type = 'sawtooth'; o.frequency.setValueAtTime(42, t0); o.frequency.linearRampToValueAtTime(55, t0 + 2.4)
  f.type = 'lowpass'; f.frequency.value = 220
  v.gain.setValueAtTime(0, t0); v.gain.linearRampToValueAtTime(0.12, t0 + 0.4); v.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.8)
  o.connect(f).connect(v).connect(a.destination); o.start(t0); o.stop(t0 + 2.9)
  play([[220, 1.6, 1.8, 'sine', 0.04], [330, 1.9, 1.6, 'sine', 0.03], [440, 2.2, 1.6, 'sine', 0.025]])
}
