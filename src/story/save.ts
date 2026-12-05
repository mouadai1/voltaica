/* Save slots for the Journey, kept apart from lesson progress so a player
   can start over without losing mastery, and keep three journeys at once. */

import type { World } from '../world/types'
import { newWorld } from '../world/engine'

export interface Answer { ok: boolean; value: string }

export interface Save {
  name: string
  chapter: string
  beat: number
  trust: number
  flags: string[]
  done: string[]
  /** Choices and answers in the current chapter, keyed by beat index, so the transcript replays exactly. */
  picks: Record<number, number>
  answers: Record<number, Answer>
  /** Breakthroughs passed, by chapter id. */
  passed: string[]
  /** Where the player is: the valley, or the Hall. */
  mode: 'world' | 'system'
  /** The valley of Kaelmar, saved with the playthrough. */
  world: World
  startedAt: number
  updatedAt: number
}

interface Disk { version: 1; slots: (Save | null)[]; last: number }

const KEY = 'voltaica.journey.v1'
export const SLOTS = 3

export function loadDisk(): Disk {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const d = JSON.parse(raw) as Disk
      if (d.version === 1 && Array.isArray(d.slots)) {
        while (d.slots.length < SLOTS) d.slots.push(null)
        d.slots = d.slots.map(x => x && !x.world ? { ...x, world: newWorld(), mode: 'world' } : x)
        return d
      }
    }
  } catch { /* fall through */ }
  return { version: 1, slots: Array(SLOTS).fill(null), last: -1 }
}

export function writeSlot(i: number, s: Save | null) {
  const d = loadDisk()
  d.slots[i] = s
  if (s) d.last = i
  else if (d.last === i) d.last = -1
  try { localStorage.setItem(KEY, JSON.stringify(d)) } catch { /* quota, private mode */ }
}

export function fresh(name: string, chapter: string): Save {
  const now = Date.now()
  return { name, chapter, beat: 0, trust: 0, flags: [], done: [], picks: {}, answers: {}, passed: [], mode: 'system', world: newWorld(), startedAt: now, updatedAt: now }
}

export function test(cond: string | undefined, s: Save): boolean {
  if (!cond) return true
  return cond.split('&').every(c0 => {
    const c = c0.trim()
    const neg = c.startsWith('!')
    const body = neg ? c.slice(1) : c
    let r: boolean
    const m = body.match(/^trust\s*(>=|<=|>|<|=)\s*(-?\d+)$/)
    if (m) {
      const v = +m[2]
      r = m[1] === '>=' ? s.trust >= v : m[1] === '<=' ? s.trust <= v : m[1] === '>' ? s.trust > v : m[1] === '<' ? s.trust < v : s.trust === v
    } else if (body.startsWith('flag:')) r = s.flags.includes(body.slice(5))
    else if (body.startsWith('done:')) r = s.done.includes(body.slice(5))
    else if (body.startsWith('world:')) r = (s.world?.flags ?? []).includes(body.slice(6))
    else r = false
    return neg ? !r : r
  })
}
