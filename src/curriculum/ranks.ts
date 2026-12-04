import type { Rank } from './types'

/** Ranks are earned by demonstrated mastery, not by reading.
 *  XP only accrues from passed checks, solved problems and missions. */
export const RANKS: Rank[] = [
  { level: 1, title: 'Apprentice',      xp: 0,     claim: 'Knows what charge, current and voltage physically are.' },
  { level: 2, title: 'Electrician',     xp: 900,   claim: 'Analyses any DC resistive network and sizes basic protection.' },
  { level: 3, title: 'Technician',      xp: 2400,  claim: 'Handles transients, AC steady state, phasors and three-phase power.' },
  { level: 4, title: 'Engineer',        xp: 5000,  claim: 'Models transformers and machines; designs analogue and switching circuits.' },
  { level: 5, title: 'Specialist',      xp: 8600,  claim: 'Designs converters and protection schemes with defensible margins.' },
  { level: 6, title: 'Senior Engineer', xp: 13500, claim: 'Runs load flow and fault studies; designs PV and storage systems.' },
  { level: 7, title: 'Master Engineer', xp: 20000, claim: 'Builds controlled, simulated models of complete energy systems.' },
  { level: 8, title: 'Grandmaster',     xp: 28000, claim: 'Diagnoses faults in systems nobody has characterised before.' },
]

export function rankFor(xp: number): { rank: Rank; next?: Rank; progress: number } {
  let i = 0
  for (let k = 0; k < RANKS.length; k++) if (xp >= RANKS[k].xp) i = k
  const rank = RANKS[i]
  const next = RANKS[i + 1]
  const progress = next ? (xp - rank.xp) / (next.xp - rank.xp) : 1
  return { rank, next, progress: Math.max(0, Math.min(1, progress)) }
}
