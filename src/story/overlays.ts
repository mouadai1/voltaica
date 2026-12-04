import type { Overlay } from './types'

/* Hand-written scenes layered on the lesson chapters: arrivals, the
   instructor's asides, small choices, and the bridges that carry the story
   from one discovery to the next. Facts stay in the lessons; this file is
   the voice. */

export const OVERLAYS: Record<string, Overlay> = {
  'org-01': {
    intro: [
      { who: 'narrator', text: 'A market town, late in the eighteenth century. Dusk comes early and stays. Shutters close; a few windows glow the colour of weak tea. Somewhere a mill wheel turns on the river, and the only machines are the ones within earshot of it.' },
      { who: 'mentor', text: 'Look around you, {name}. Everything you will learn exists to solve what you can see from here.' },
    ],
    ask: {
      need: { prompt: 'The instructor gestures at the darkening street.', options: [
        { text: '“Light. Everyone here stops working when the sun does.”', reply: [{ who: 'mentor', text: 'Light was the first thing people paid for. A tallow candle stinks, smokes, and gives about a hundredth of what a cheap modern lamp gives. Lighting was the first market.' }] },
        { text: '“Power. All the machines are tied to that river.”', trust: 1, reply: [{ who: 'mentor', text: 'Yes. Power that cannot travel is power you must go to. Every factory in this age is a prisoner of its wheel or its engine. Remember that sentence.' }] },
        { text: '“News. They’re cut off from everything beyond a day’s ride.”', reply: [{ who: 'mentor', text: 'Information was the first thing electricity moved — decades before it moved power. A good instinct.' }] },
      ] },
    },
    outro: [
      { who: 'mentor', text: 'So: a need, enormous and everywhere. And an answer nobody could see, because it had been sitting in plain sight for two thousand years as a party trick.' },
      { who: 'mentor', text: 'Come further back. To a beach, a stone, and a piece of straw.' },
    ],
  },

  'org-02': {
    intro: [
      { who: 'narrator', text: 'Ionia, on the Aegean coast, around 600 BC. The sea is bright enough to hurt. A merchant polishes a lump of yellow resin on his sleeve, and dust and chaff leap to it.' },
      { who: 'mentor', text: 'Later writers credited Thales of Miletus with noticing this. Nobody wrote it down at the time. Already you meet the first rule of history: be careful whom you believe.' },
      { who: 'mentor', text: 'The Greeks called the resin *ēlektron*. You know what word came from it.' },
    ],
    ask: {
      intuition: { prompt: 'Two objects on a table: a rubbed amber rod, and a lodestone.', options: [
        { text: 'Hold each near a pile of chaff and iron filings.', trust: 1, reply: [{ who: 'mentor', text: 'Exactly what Gilbert did, two thousand years later. Amber takes almost anything light; the lodestone takes only iron. Different effects, not one.' }] },
        { text: 'Hold them near each other.', reply: [{ who: 'mentor', text: 'Very little happens, which tells you something too. It took until 1820 to see that they are cousins.' }] },
      ] },
    },
    outro: [
      { who: 'mentor', text: 'Gilbert gave the effect a name and an instrument. What he did not have was a way to make more of it on demand.' },
      { who: 'mentor', text: 'That came sixty years later, from a mayor in Magdeburg who liked spectacles.', when: 'trust>=1' },
      { who: 'mentor', text: 'That came sixty years later, in Germany.', when: 'trust<1' },
    ],
  },

  'org-03': {
    intro: [
      { who: 'narrator', text: 'Magdeburg, the 1660s. Otto von Guericke — engineer, mayor, showman — turns a ball of sulphur on an iron axle and rubs it with his dry palm. It crackles. In the dark it glows.' },
      { who: 'mentor', text: 'For the first time, a machine made electricity rather than waiting to find it. Small amounts. But on demand.' },
    ],
    ask: {
      discovery: { prompt: 'Stephen Gray, 1729, is hanging a long thread across a gallery. He asks what to hang it from.', options: [
        { text: 'Silk loops.', trust: 1, set: 'gray-silk', reply: [{ who: 'mentor', text: 'Silk. And the “electric virtue” runs the whole length of the thread. You have just discovered the difference between a conductor and an insulator.' }] },
        { text: 'Thin brass wire — it’s stronger.', reply: [{ who: 'mentor', text: 'Gray tried that too. The effect vanished: it leaked away through the brass to the building. That failure taught him more than the success.' }] },
      ] },
    },
    outro: [
      { who: 'mentor', text: 'Machines that make it. Threads that carry it. A rule that sorts it into two kinds. What they still could not do was keep it.' },
      { who: 'mentor', text: 'In 1745, two men a few hundred kilometres apart put water in a bottle, and one of them nearly regretted it.' },
    ],
  },

  'org-04': {
    intro: [
      { who: 'narrator', text: 'Leiden, the winter of 1746. A professor’s letter to the Paris Academy describes a jar of water, a brass rod, and a shock so violent that he would not repeat it “for the whole kingdom of France”.' },
      { who: 'mentor', text: 'He exaggerated a little. Showmen across Europe repeated it nightly for paying audiences. But he was right that something had changed: electricity could now be stored.' },
    ],
    outro: [
      { who: 'mentor', text: 'Stored, and released in an instant. Enormous voltages, and almost no current that lasts. Useful for showmen and for Franklin’s lightning, useless for running anything.' },
      { who: 'mentor', text: 'What was missing was a source that did not run out. It was found by accident, in a frog.' },
    ],
  },

  'org-05': {
    intro: [
      { who: 'narrator', text: 'Bologna, 1780s. Luigi Galvani’s laboratory smells of brine and anatomy. A dissected frog’s legs twitch whenever a brass hook and an iron rail complete a circuit through them.' },
      { who: 'mentor', text: 'Galvani believed he had found electricity inside living things. In Pavia, Alessandro Volta believed the frog was only a detector, and the metals were the source. Both were partly right. Volta’s half of the argument changed the world.' },
      { who: 'mentor', text: 'I was in Pavia that winter. The room was very cold, and he did not notice.', when: 'trust>=2' },
    ],
    ask: {
      discovery: { prompt: 'Volta stacks discs: zinc, brine-soaked card, copper, zinc, card, copper…', options: [
        { text: '“He’s adding the cells in series — the voltages add.”', trust: 1, reply: [{ who: 'mentor', text: 'You see it as an engineer would. He saw it as a natural philosopher: the more pairs, the stronger the effect. Same truth, different words.' }] },
        { text: '“Why not one big pair instead of many small ones?”', reply: [{ who: 'mentor', text: 'A big pair gives more current, not more voltage. The push comes from the chemistry of each junction; to get more push you need more junctions. You will meet this again in every battery pack ever built.' }] },
      ] },
    },
    outro: [
      { who: 'mentor', text: 'March 1800. A letter to the Royal Society, and for the first time in history, a current that flows steadily for as long as the chemistry lasts.' },
      { who: 'mentor', text: 'Within weeks, people were splitting water with it. Within twenty years, a professor in Copenhagen would notice it doing something to a compass that nobody expected.' },
    ],
  },

  'org-06': {
    intro: [
      { who: 'narrator', text: 'Copenhagen, spring 1820. Hans Christian Ørsted is lecturing. A wire carrying current from a pile lies near a compass, and the needle swings — not towards the wire, but across it.' },
      { who: 'mentor', text: 'Gilbert had separated electricity and magnetism in 1600. In one afternoon they were joined again, and they have never been separated since.' },
    ],
    outro: [
      { who: 'mentor', text: 'Current makes magnetism. Within weeks Ampère in Paris had turned that into a law, and wound wire into coils that behaved like magnets.' },
      { who: 'mentor', text: 'An obvious question followed, and it took eleven years to answer: if current makes magnetism, can magnetism make current?' },
    ],
  },

  'org-07': {
    intro: [
      { who: 'narrator', text: 'The Royal Institution, London, 29 August 1831. Michael Faraday winds two coils on opposite sides of an iron ring. He connects one to a battery and watches a galvanometer on the other.' },
      { who: 'mentor', text: 'Nothing happens while the current flows. The needle twitches only when he connects, and again when he disconnects. Most people would have called it a failure.' },
    ],
    ask: {
      intuition: { prompt: 'The needle moves only at the instants of switching. What does that tell Faraday?', options: [
        { text: '“It’s the change that matters, not the magnetism itself.”', trust: 1, set: 'change', reply: [{ who: 'mentor', text: 'That is the whole of it. Every generator and transformer you will ever touch is that sentence.' }] },
        { text: '“The galvanometer is faulty.”', reply: [{ who: 'mentor', text: 'That is what a careless experimenter concludes, and why careless experimenters discover nothing. Faraday repeated it until the pattern was undeniable.' }] },
      ] },
    },
    outro: [
      { who: 'mentor', text: 'Motion into electricity. The generator was now possible. And the motor — well. You already suspect the motor is the same machine, run the other way.' },
    ],
  },

  'org-08': {
    intro: [
      { who: 'mentor', text: 'Vienna, 1873, an exhibition hall. The story goes that a workman connected two Gramme dynamos together by mistake, and the second began to turn. Whether or not it happened that way, it is the right story.' },
    ],
    outro: [
      { who: 'mentor', text: 'Generators and motors, cells and coils. The phenomena are in hand. What the subject needed now was arithmetic — laws you could calculate with before you built anything.' },
    ],
  },

  'org-09': {
    intro: [
      { who: 'narrator', text: 'Cologne, 1820s. A schoolteacher named Georg Simon Ohm measures the current through wires of different lengths with a torsion balance and a thermocouple, because batteries of his day were too unsteady to trust.' },
      { who: 'mentor', text: 'Influential critics dismissed the result, and he resigned his teaching post soon after. Every circuit you will ever solve begins with his law.' },
    ],
    outro: [
      { who: 'mentor', text: 'Laws, then. Ohm’s, Kirchhoff’s, Joule’s, Faraday’s. Before we go deeper, I want you to build what they built. With your own hands.' },
    ],
  },

  'org-10': {
    intro: [
      { who: 'mentor', text: 'A kitchen table, {name}. Lemons, coins, wire, a compass, a magnet, a nail. Everything we have walked through in this first school can be rebuilt here, in an afternoon.' },
    ],
    outro: [
      { who: 'mentor', text: 'That is the first school behind you. You know where it came from, and you have seen it with your own eyes.' },
      { who: 'mentor', text: 'You still do not know what it *is*. Nobody did, until 1897. Come to Cambridge.' },
      { who: 'mentor', text: 'You have been listening well, {name}. Better than most who walked this with me.', when: 'trust>=4' },
    ],
  },

  'phys-01': {
    intro: [
      { who: 'narrator', text: 'The Cavendish Laboratory, Cambridge, 1897. A glass tube emptied of nearly all its air glows green where something invisible strikes it. J. J. Thomson bends the invisible thing with a magnet, then with charged plates.' },
      { who: 'mentor', text: 'For a century they measured what electricity did. Here, at last, someone weighs what it is made of.' },
    ],
  },

  'circ-01': {
    intro: [
      { who: 'mentor', text: 'We return to Ohm, {name}, but this time you know what moves inside his wire, and why it collides. A law means more when you know what it is a law *of*.' },
    ],
  },
}
