import type { ItemDef, ItemId, RegionDef, RegionId } from './types'

export const ITEMS: Record<ItemId, ItemDef> = {
  flint:     { id: 'flint', name: 'Flint', kind: 'material', note: 'Knaps to a sharp edge; strikes sparks from iron-bearing stone.' },
  wood:      { id: 'wood', name: 'Wood', kind: 'material', note: 'Fuel, handles, frames.' },
  resin:     { id: 'resin', name: 'Pine resin', kind: 'material', note: 'Sticky, burns well, seals joints. Fresh amber, if you wait a few million years.' },
  reeds:     { id: 'reeds', name: 'Reeds', kind: 'material', note: 'Thatch, mats, cord.' },
  clay:      { id: 'clay', name: 'River clay', kind: 'material', note: 'Pots, moulds, crucibles once you can fire it hot enough.' },
  sand:      { id: 'sand', name: 'River sand', kind: 'material', note: 'Coarse and muddy. Not the pure sand glass needs.' },
  flatstone: { id: 'flatstone', name: 'Flat stones', kind: 'material', note: 'Hearths, grinding, weights.' },
  fish:      { id: 'fish', name: 'Fish', kind: 'food', food: 22, note: 'Eat it today.' },
  meat:      { id: 'meat', name: 'Game meat', kind: 'food', food: 35, note: 'A good day’s hunt.' },
  hide:      { id: 'hide', name: 'Hide', kind: 'material', note: 'Clothing, bellows, straps — and a good thing to rub amber with.' },
  berries:   { id: 'berries', name: 'Berries', kind: 'food', food: 10, note: 'A handful.' },
  mushrooms: { id: 'mushrooms', name: 'Mushrooms', kind: 'food', food: 12, note: 'The ones Wen says are safe.' },
  amber:     { id: 'amber', name: 'Amber', kind: 'curio', note: 'Golden fossil resin from the beach. Rubbed on hide, it picks up dust and straw. Nobody knows why.' },
  driftwood: { id: 'driftwood', name: 'Driftwood', kind: 'material', note: 'Salt-dried, burns blue at the edges.' },
  salt:      { id: 'salt', name: 'Sea salt', kind: 'material', note: 'Preserves meat. Dissolved in water it makes brine.' },
  shells:    { id: 'shells', name: 'Shells', kind: 'curio', note: 'Lime when burned. Pretty when not.' },
  brine:     { id: 'brine', name: 'Brine', kind: 'material', note: 'Salt water from the marsh pools. Conducts, though nobody here knows that word yet.' },
  peat:      { id: 'peat', name: 'Peat', kind: 'material', note: 'Slow, smoky fuel.' },
  sulphur:   { id: 'sulphur', name: 'Sulphur', kind: 'material', note: 'Yellow crust from the hot springs. Melts easily; Guericke cast a globe from it.' },
  lodestone: { id: 'lodestone', name: 'Lodestone', kind: 'curio', note: 'A dark stone that drags iron sand to itself and turns to point north when hung.' },
  copperore: { id: 'copperore', name: 'Green copper ore', kind: 'material', note: 'Malachite. The hill people trade it as a pigment.' },
}

export const REGIONS: Record<RegionId, RegionDef> = {
  village: {
    id: 'village', name: 'Kaelmar village', distance: 0,
    blurb: 'Forty people, smoke from a dozen roofs, and the black stone humming on the hill above.',
    gather: [
      { item: 'wood', weight: 3, min: 1, max: 2, skill: 'foraging' },
      { item: 'flatstone', weight: 1, min: 1, max: 2, skill: 'foraging' },
    ],
    arrive: ['You walk back between the huts. Children stop to stare at whatever you are carrying.', 'Smoke and voices. Lira is turning a pot by the kiln.'],
    explore: ['You walk the edge of the village. Old Ossa watches you from her doorway and says nothing.', 'Behind the granary you find the path down to the river, and another into the trees.'],
  },
  river: {
    id: 'river', name: 'River bend', distance: 1, foundFrom: { region: 'village', explores: 1 },
    blurb: 'Slow brown water, reed beds, clay banks the potters dig.',
    gather: [
      { item: 'clay', weight: 3, min: 1, max: 3, skill: 'foraging' },
      { item: 'reeds', weight: 3, min: 2, max: 4, skill: 'foraging' },
      { item: 'sand', weight: 2, min: 1, max: 3, skill: 'foraging' },
      { item: 'flatstone', weight: 1, min: 1, max: 2, skill: 'foraging' },
      { item: 'flint', weight: 1, min: 1, max: 1, skill: 'foraging' },
    ],
    fish: [{ item: 'fish', weight: 1, min: 1, max: 3, skill: 'fishing' }],
    arrive: ['The river is low and quiet. Herons stand in the shallows.', 'Mud sucks at your feet on the bank.'],
    explore: ['Downstream, the river widens and the air begins to smell of salt.', 'You follow a gravel bar and find knobs of flint in the shingle.'],
  },
  forest: {
    id: 'forest', name: 'Old forest', distance: 1, foundFrom: { region: 'village', explores: 2 },
    blurb: 'Pine and oak, older than the village. Game, resin, and wolves.',
    gather: [
      { item: 'wood', weight: 4, min: 2, max: 4, skill: 'foraging' },
      { item: 'resin', weight: 2, min: 1, max: 2, skill: 'foraging' },
      { item: 'berries', weight: 2, min: 1, max: 3, skill: 'foraging' },
      { item: 'mushrooms', weight: 2, min: 1, max: 2, skill: 'foraging' },
    ],
    hunt: [
      { item: 'meat', weight: 3, min: 1, max: 2, skill: 'hunting' },
      { item: 'hide', weight: 2, min: 1, max: 1, skill: 'hunting' },
    ],
    danger: { name: 'wolves', chance: 0.12, stat: 'body', hurt: 18, text: 'Grey shapes between the trees. You back away with your spear up.' },
    arrive: ['Under the pines the light goes green and the village noise drops away.', 'A woodpecker. Then nothing but wind in the crowns.'],
    explore: ['Deep in the wood, a path the hunters use runs east towards higher, wetter ground.', 'You mark a pine bleeding resin and a clearing where deer graze at dusk.'],
  },
  shore: {
    id: 'shore', name: 'Amber shore', distance: 3, foundFrom: { region: 'river', explores: 2 },
    blurb: 'Grey sea, wide sand, and after storms, lumps of gold in the wrack line.',
    gather: [
      { item: 'amber', weight: 2, min: 1, max: 2, skill: 'foraging' },
      { item: 'driftwood', weight: 3, min: 1, max: 3, skill: 'foraging' },
      { item: 'salt', weight: 2, min: 1, max: 2, skill: 'foraging' },
      { item: 'shells', weight: 2, min: 1, max: 3, skill: 'foraging' },
    ],
    fish: [{ item: 'fish', weight: 1, min: 1, max: 4, skill: 'fishing' }],
    danger: { name: 'the tide', chance: 0.08, stat: 'eye', hurt: 10, text: 'The tide comes in faster than you thought and you wade back soaked to the chest.' },
    arrive: ['The sea opens in front of you, enormous and grey. Gulls argue over the wrack.', 'Wind off the water, sand in your teeth.'],
    explore: ['North along the beach, cliffs of red rock show green streaks where water seeps out.', 'Children from the village say the amber comes after storms. They are right.'],
  },
  marsh: {
    id: 'marsh', name: 'Salt marsh', distance: 2, foundFrom: { region: 'forest', explores: 2 },
    blurb: 'Pools, peat, and springs that steam and stink of rotten eggs.',
    gather: [
      { item: 'brine', weight: 3, min: 1, max: 3, skill: 'foraging' },
      { item: 'peat', weight: 3, min: 1, max: 3, skill: 'foraging' },
      { item: 'sulphur', weight: 1, min: 1, max: 1, skill: 'foraging' },
      { item: 'reeds', weight: 2, min: 2, max: 3, skill: 'foraging' },
    ],
    danger: { name: 'sinking mud', chance: 0.1, stat: 'body', hurt: 12, text: 'The ground gives way to your thighs. It takes a long, cold time to drag yourself out.' },
    arrive: ['The marsh smells of salt and sulphur. Steam rises from a spring.', 'Every step tests the ground first.'],
    explore: ['Beyond the marsh, red hills. Smoke rises there: the hill people.', 'Yellow crystals crust the rim of the hottest spring.'],
  },
  hills: {
    id: 'hills', name: 'Red hills', distance: 4, foundFrom: { region: 'marsh', explores: 3 },
    blurb: 'Iron-red slopes, green-stained outcrops, and the camps of the hill people.',
    gather: [
      { item: 'copperore', weight: 2, min: 1, max: 2, skill: 'mining' },
      { item: 'lodestone', weight: 1, min: 1, max: 1, skill: 'mining' },
      { item: 'flint', weight: 1, min: 1, max: 2, skill: 'mining' },
    ],
    danger: { name: 'a rockfall', chance: 0.1, stat: 'eye', hurt: 15, text: 'Stones clatter down the slope. One catches your shoulder.' },
    arrive: ['The hills are bare and red. Someone is watching you from a ridge.', 'Green stains on the rock, like old bronze.'],
    explore: ['A dark stone in the scree drags iron sand into whiskers.', 'The hill people’s trader, Maro, walks out to meet you. He wants to know what you have to trade.'],
  },
}

export const REGION_ORDER: RegionId[] = ['village', 'river', 'forest', 'shore', 'marsh', 'hills']

export const VILLAGERS = [
  { id: 'ossa', name: 'Ossa', role: 'the elder', lines: ['“The stone has hummed since before my grandmother. Most people learn not to sleep near it.”', '“Winter is coming. Count your food before you count your wonders.”', '“If the stone talks to you, child, listen carefully — and tell me what it says.”'] },
  { id: 'brann', name: 'Brann', role: 'the hunter', lines: ['“Wolves took two goats last moon. If you had a way to light the pens at night…”', '“Take a spear into the forest, not just a basket.”'] },
  { id: 'lira', name: 'Lira', role: 'the potter', lines: ['“Good river clay, and a hotter fire, and I could make anything.”', '“The sand by the river is too dirty. My mother said glass needs white sand.”'] },
  { id: 'tiv', name: 'Tiv', role: 'a curious boy', lines: ['“Is it true you sleep by the stone? What’s in there?”', '“I rubbed amber on my hair and it stood up! Why does it do that?”'] },
  { id: 'wen', name: 'Wen', role: 'the healer', lines: ['“The marsh water makes the stomach sick but cleans a wound.”', '“Bring me sulphur and I can treat the itch half the village has.”'] },
]
