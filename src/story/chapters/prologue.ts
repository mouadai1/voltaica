import type { Beat } from '../types'

/** Written by hand: the first night by the stone, and the bargain. */
export const PROLOGUE: Beat[] = [
  { kind: 'scene', act: 'Prologue', title: 'The Hall of Currents' },
  { kind: 'line', who: 'narrator', text: 'You lay down beside the black stone because Tiv dared you to, and because you have heard it humming every night of your life. Its warmth seeped into your back. Its hum filled your chest. Then the stars went out.' },
  { kind: 'line', who: 'narrator', text: 'You open your eyes in a hall with no walls. Galleries of pale light run away in every direction. Far off, a wheel of sulphur turns under someone’s hand; nearer, a jar of water cracks with a sound like a whip; somewhere a man in a stiff collar is winding wire around an iron ring.' },
  { kind: 'line', who: 'narrator', text: 'A figure stands in front of you who was not there a moment ago. A long coat. A face the light seems reluctant to touch.' },
  { kind: 'line', who: 'mentor', text: 'Don’t be afraid. Nothing here can hurt you. Very little here can even touch you. This is a place where things are understood, not made.' },
  { kind: 'talk', id: 'p-who', prompt: 'The figure waits.', options: [
    { text: '“Who are you? Is this the inside of the stone?”', set: 'asked-who', reply: [
      { who: 'mentor', text: 'I have stood in rooms like the ones you see down these galleries for a very long time. A workshop in Pavia. A cellar in London. A beach where a man noticed what rubbed amber does to straw.' },
      { who: 'mentor', text: 'As for the stone — it is a door. Who built it is a question you will earn the answer to.' },
    ] },
    { text: '“What do you want from me?”', trust: 1, reply: [
      { who: 'mentor', text: 'Straight to the point. Good. I want you to understand something your people have walked past for as long as they have existed — and then I want you to make it real, with your own hands, in your own valley.' },
    ] },
    { text: 'Say nothing. Watch.', set: 'silent', reply: [
      { who: 'mentor', text: 'Silence. The beginning of every good measurement.' },
    ] },
  ] },
  { kind: 'line', who: 'mentor', text: 'Tell me what you are called. I will need something to call you when you get things right — and when you don’t.' },
  { kind: 'name' },
  { kind: 'line', who: 'mentor', text: '{name}. Good.' },
  { kind: 'line', who: 'mentor', text: 'A question, {name}, and I want your honest answer. When a child in your village rubs amber on a hide and it lifts a scrap of straw — what is happening?' },
  { kind: 'talk', id: 'p-what', options: [
    { text: '“There is a spirit in the amber. Rubbing wakes it.”', reply: [
      { who: 'mentor', text: 'That is what nearly every people on every world has said first. It is not foolish. It is simply the place where looking stops. We are going to keep looking.' },
    ] },
    { text: '“Something passes from the hide into the amber.”', trust: 1, set: 'transfer', reply: [
      { who: 'mentor', text: 'Ah. Hold on to that thought. In my world it took two thousand years and a great many arguments to reach it, and you said it in a breath.' },
    ] },
    { text: '“I don’t know.”', trust: 1, set: 'honest', reply: [
      { who: 'mentor', text: 'Neither did anyone, for a very long time. They worked it out anyway, one honest experiment at a time. You are in good company.' },
    ] },
  ] },
  { kind: 'line', who: 'mentor', text: 'In my world we came to call it *electricity*. It lights our nights, carries our voices across oceans, and turns our machines. Every piece of it was discovered by someone who started where you are standing: knowing nothing, and refusing to stop looking.' },
  { kind: 'line', who: 'mentor', text: 'Here is my offer. Each time you sleep by the stone, I will show you how my world learned one more thing: why they needed it, who found it, how, what it truly is, and how to build with it. I will ask; you will answer. When you are wrong, I will tell you why.' },
  { kind: 'line', who: 'mentor', text: 'But understanding is only half. Nothing you learn here comes back with you except what is in your head. The metals, the fire, the glass, the patience — those you must find in your valley.' },
  { kind: 'line', who: 'narrator', text: 'Something heavy settles into your hands: a book bound in dark leather, warm, as though it had been sitting near a fire. The first pages are full of diagrams you do not understand yet. Most of the rest are blank.' },
  { kind: 'line', who: 'mentor', text: 'The Codex. It fills in as you earn it. When you want depth, read it. When you want to be tested, come to me.' },
  { kind: 'talk', id: 'p-ready', prompt: 'The galleries begin to dim.', options: [
    { text: '“Where do we begin?”', reply: [
      { who: 'mentor', text: 'With the question your people already live inside: what life is like without it. Come back to me tomorrow night. Tonight, go home and look at your village as if you had never seen it.' },
    ] },
    { text: '“Why me?”', set: 'why-me', reply: [
      { who: 'mentor', text: 'Because you lay down by the stone when everyone else learned not to. Curiosity is the only qualification I have ever cared about.' },
    ] },
  ] },
  { kind: 'line', who: 'narrator', text: 'The hall folds around you like a closing hand. You wake on the hillside with dew on your face and the stone cold and silent beside you. Below, smoke is rising from the village.' },
]
