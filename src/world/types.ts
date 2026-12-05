/* The World half of the game: the valley of Kaelmar. Everything here is
   plain data and pure functions, like the curriculum and the progress
   engine, so a day in the village can be replayed and tested exactly. */

export type StatId = 'body' | 'hands' | 'mind' | 'eye' | 'voice'
export type SkillId = 'foraging' | 'hunting' | 'fishing' | 'woodwork' | 'pottery' | 'mining'
export type RegionId = 'village' | 'river' | 'forest' | 'shore' | 'marsh' | 'hills'
export type ItemId =
  | 'flint' | 'wood' | 'resin' | 'reeds' | 'clay' | 'sand' | 'flatstone'
  | 'fish' | 'meat' | 'hide' | 'berries' | 'mushrooms'
  | 'amber' | 'driftwood' | 'salt' | 'shells' | 'brine' | 'peat' | 'sulphur'
  | 'lodestone' | 'copperore'
  | 'whitesand' | 'saltwort' | 'plantash' | 'lime' | 'charcoal' | 'copper' | 'foil' | 'glassjar'
  | 'cord' | 'knife' | 'spear' | 'line' | 'basket' | 'rawpot' | 'pot'
  | 'versorium' | 'globe' | 'compass' | 'leyden'
  | 'calamine' | 'zinc' | 'pile'
  | 'galena' | 'pyrite' | 'iron' | 'wire' | 'ironwire' | 'galvanometer' | 'lamp' | 'detector' | 'rectifier'
  | 'vitriol' | 'lead' | 'leadcell' | 'dynamo'

export interface ItemDef { id: ItemId; name: string; kind: 'food' | 'material' | 'curio' | 'tool' | 'apparatus'; food?: number; note: string }

export interface Yield { item: ItemId; weight: number; min: number; max: number; skill: SkillId }

export interface RegionDef {
  id: RegionId
  name: string
  blurb: string
  /** Hours to walk here from the village. */
  distance: number
  /** Revealed by exploring this region this many times. */
  foundFrom?: { region: RegionId; explores: number }
  gather: Yield[]
  hunt?: Yield[]
  fish?: Yield[]
  danger?: { name: string; chance: number; stat: StatId; hurt: number; text: string }
  arrive: string[]
  explore: string[]
}

export type ActionId = 'explore' | 'gather' | 'hunt' | 'fish' | 'eat' | 'rest' | 'talk' | 'travel' | 'sleep-stone' | 'sleep' | 'camp'

export interface Out { kind: 'narr' | 'gain' | 'loss' | 'warn' | 'event' | 'skill'; text: string }

export interface World {
  seed: number
  tick: number
  day: number
  hour: number
  region: RegionId
  health: number      // 0..100
  stamina: number     // 0..100
  food: number        // satiety 0..100
  stats: Record<StatId, number>
  skills: Record<SkillId, number>   // xp
  inv: Partial<Record<ItemId, number>>
  found: RegionId[]
  explores: Partial<Record<RegionId, number>>
  log: Out[][]          // recent action results, newest last
  flags: string[]
  /** The lab journal: what was built, tried and measured, newest last. Optional for old saves. */
  journal?: JournalEntry[]
  /** Leyden jars built, with their measured values. */
  jars?: JarSpec[]
}

export interface JournalEntry { day: number; title: string; text: string; numbers?: string; lesson?: string; kind: 'build' | 'experiment' | 'failure' | 'insight' }

export interface JarSpec { area: number; thick: number; n: number; C: number; vmax: number; energy: number; quality: 'crude' | 'sound' | 'fine' }
