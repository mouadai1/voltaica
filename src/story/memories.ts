import type { Stage } from '../curriculum/types'
import type { Line } from './types'

/* Memory scenes: at the history stage of some chapters the Instructor
   offers to take you into the room where it happened. You stand unseen
   and watch. Everything said here is either documented or paraphrased
   from the person's own published account; nothing is invented about what
   they found. Where a famous line is quoted, it is a translation of their
   own words. */

export interface Memory {
  stage: Stage
  who: string
  place: string
  lines: Line[]
}

const f = (who: string, text: string): Line => ({ who: 'figure', name: who, text })
const n = (text: string): Line => ({ who: 'narrator', text })
const m = (text: string): Line => ({ who: 'mentor', text })

export const MEMORIES: Record<string, Memory> = {
  'org-02': {
    stage: 'discovery', who: 'William Gilbert', place: 'London, 1600',
    lines: [
      n('A physician’s study near the river. A table crowded with stones, gems, lumps of glass and sulphur, sealing wax. A thin metal needle balances on a point at its centre.'),
      f('Gilbert', 'Rub it. No — on the wool. Now bring it near the needle. There. It turns. Now the diamond. It turns. Now this lump of iron, rubbed as hard as you like.'),
      n('The needle does not move.'),
      f('Gilbert', 'So it is not the amber alone. Glass, sulphur, wax, many gems: these I call *electrica*, things that attract as amber does. Metals do not, rub them as you will.'),
      m('He is right about what he sees and wrong about why. Metals do take charge — but they conduct it straight through your hand into the ground. Nobody will understand that for another century.'),
      f('Gilbert', 'And the lodestone is another thing entirely. It pulls only iron, and the whole Earth, I think, is one great lodestone.'),
    ],
  },
  'org-03': {
    stage: 'discovery', who: 'Otto von Guericke', place: 'Magdeburg, 1660s',
    lines: [
      n('A big man in a fine coat — the city’s mayor, who once had teams of horses fail to pull apart two hemispheres held together by nothing but air. Today a yellow globe the size of a child’s head turns on an iron axle.'),
      f('Guericke', 'Sulphur, melted into a glass flask, the flask broken away. Now: my dry hand against it, and turn.'),
      n('A faint crackle. In the dimness, a glow follows his palm across the sulphur.'),
      f('Guericke', 'Watch the feather. It flies to the globe — touches — and is thrown off again. And now it hangs in the air below the globe, and I can chase it round the room with the globe and it will not touch.'),
      m('He has seen repulsion after contact: charge shared, then like pushing like. He built the globe to model the Earth’s cosmic “virtues”, not to study electricity — and still made the first machine for producing charge.'),
    ],
  },
  'org-04': {
    stage: 'discovery', who: 'Pieter van Musschenbroek', place: 'Leiden, January 1746',
    lines: [
      n('A professor’s laboratory. A glass bowl of water stands on a table; a brass wire runs from a friction machine down into it. A man holds the bowl in his right hand.'),
      m('It was a visitor, the lawyer Andreas Cunaeus, who first did this, the year before. Musschenbroek repeated it. In Pomerania, Ewald von Kleist had found it independently. The Leiden name stuck.'),
      n('An assistant turns the machine. The professor reaches with his left hand to draw a spark from the wire.'),
      n('He is thrown back as if struck.'),
      f('Musschenbroek', '(writing, afterwards, to Réaumur in Paris) My arm and my whole body were struck in a terrible way I cannot describe. I thought I was done for. I would not take another such shock for the whole kingdom of France.'),
      m('He had made the first capacitor: water inside, his own hand outside, glass between. Within months, people across Europe were queueing to be shocked.'),
    ],
  },
  'org-05': {
    stage: 'discovery', who: 'Alessandro Volta', place: 'Como, early 1800',
    lines: [
      n('A long table. Discs of zinc, discs of copper and silver, a stack of cardboard soaked in salt water. A column as tall as a forearm leans against a glass support.'),
      f('Volta', 'Galvani says the frog’s leg holds its own electricity. I say the frog is only a very sensitive detector. The electricity is in the contact of two different metals.'),
      f('Volta', 'So: no frog. Zinc, copper, wet card. Zinc, copper, wet card. Twenty times, thirty, sixty.'),
      n('He wets his fingers and touches the top and bottom of the column. He flinches — and then does it again, and again, and the shock is there every time.'),
      f('Volta', 'It does not run down like a Leyden jar. It renews itself. A perpetual charge, from metals and brine.'),
      m('Not perpetual: the zinc is slowly eaten away, and that chemistry is the real source. But a steady current, on demand, for the first time in history. He described it in a letter to the Royal Society in London, dated the twentieth of March 1800.'),
    ],
  },
  'org-06': {
    stage: 'discovery', who: 'Hans Christian Ørsted', place: 'Copenhagen, spring 1820',
    lines: [
      n('A lecture room. A battery on the bench, a platinum wire, and nearby, a compass needle on its pin.'),
      f('Ørsted', 'I have suspected for years that electricity and magnetism must be related. A wire across the needle, at right angles, showed nothing. Tonight I lay the wire along the needle, parallel to it —'),
      n('He closes the circuit. The needle swings — not towards the wire, but sideways, to stand across it.'),
      n('A few people in the room notice. Most do not. The effect is small, and he does not chase it until July.'),
      m('A force at right angles to the cause. Nobody had seen anything like it. His four-page Latin paper went out in July 1820 and within weeks the whole of European physics was repeating it.'),
    ],
  },
  'org-08': {
    stage: 'discovery', who: 'Michael Faraday', place: 'Royal Institution, London, 3 September 1821',
    lines: [
      n('A basement laboratory. A young assistant — not yet thirty, a bookbinder’s apprentice once — stands over a cup of mercury with a bar magnet standing upright in it.'),
      f('Faraday', 'If the wire pushes the needle round, the needle must push the wire round. Hang a wire from above, its end dipping in the mercury, free to move. Current down the wire, out through the mercury —'),
      n('He connects the battery. The hanging wire begins to circle the magnet, round and round, as long as the current flows.'),
      n('His brother-in-law George, who is watching, said later that Faraday danced around the table.'),
      m('Continuous motion from electricity and magnetism. Every electric motor in the world is a descendant of this cup of mercury.'),
    ],
  },
}
