import type { Beat } from '../types'

/** Written by hand: the last night by the stone. The question asked in the
    prologue — who built it — is answered, and the apprentice chooses what
    happens to the Hall. Valley achievements colour the scene through
    "world:" conditions. Everything here is the story's own fiction; the
    history the player learned stays in the lessons. */
export const EPILOGUE: Beat[] = [
  { kind: 'scene', act: 'Epilogue', title: 'The Lightning-Callers' },
  { kind: 'line', who: 'narrator', text: 'You lie down by the stone one more time. It is the end of the dark months; frost on the grass, smoke from every roof. The hum fills your chest as it did the first night — and you realise, for the first time, that you know its pitch.' },
  { kind: 'line', who: 'narrator', text: 'Below the hill, the long houses glow along the street. You made that.', when: 'world:grid:lit' },
  { kind: 'line', who: 'narrator', text: 'Up on the pass, the windmill turns against the stars.', when: 'world:windmill:turning' },
  { kind: 'line', who: 'narrator', text: 'Below the hill the village is dark, as it has always been. You know now exactly what it would take to light it.', when: '!world:grid:lit' },
  { kind: 'line', who: 'narrator', text: 'The Hall opens around you. But the galleries are different tonight: every room you have stood in is lit at once — Gilbert’s study, the cellar in Leiden, Volta’s table, Faraday’s ring, the dynamo room at Pearl Street — and between them, a path of light runs back to where you are standing.' },
  { kind: 'line', who: 'mentor', text: 'You have walked all of it, {name}. Every school. There is nothing left in these galleries I can show you that you could not now work out for yourself.' },
  { kind: 'talk', id: 'e-ask', prompt: 'The Instructor waits, as on the first night.', options: [
    { text: '“You said I would earn the answer. Who built the stone?”', set: 'e-asked', trust: 1, reply: [
      { who: 'mentor', text: 'Listen to it. You know what a hum at a steady pitch means now.' },
    ] },
    { text: '“The stone hums at a fixed frequency. It’s a machine.”', set: 'e-guessed', trust: 2, reply: [
      { who: 'mentor', text: 'Yes. Say the rest.' },
    ] },
  ] },
  { kind: 'line', who: 'narrator', text: 'You put your hand flat against the stone in the Hall, and this time you feel it as an engineer: warm on the side that sinks into the hill, cool on the side that faces the sky. A temperature difference across junctions of two metals — Seebeck’s effect, the steady source Ohm trusted when batteries would not hold still — stacked a thousand times over. A steady current; and somewhere inside, switches that chop it into alternation, and an iron core that hums at the rate they switch.' },
  { kind: 'line', who: 'mentor', text: 'You already know who built it. You have been dreaming her since the first night. Senna, the last Keeper of the lightning-callers, and the few who stayed with her, the winter after the Long Dark. They had wires on poles across the Red hills, a wheel at the river race, lights in every house in this valley — everything you have rebuilt, and far more besides.' },
  { kind: 'line', who: 'mentor', text: 'They did not lose it to a flood or a war. They lost it the way Ister warned her: one generation at a time, by no longer asking why — until one hot evening a single line touched a tree, and nobody left alive knew how to start the river-wheel. So she built one thing that would last without them: a stone that draws its power from the warmth of the hill, and holds everything they understood, waiting for someone curious enough to lie down beside it.' },
  { kind: 'talk', id: 'e-who', prompt: 'You look at the figure in the long coat.', options: [
    { text: '“And you? Are you one of them?”', reply: [
      { who: 'mentor', text: 'You have seen the coat. It was Ister’s, and then hers. I am what she put into the stone: not Senna — an echo of everyone who ever taught her, and everyone who taught them, from a beach in Ionia to a lecture hall in Copenhagen. I have had a great many faces in these galleries. I have never had a student who finished.' },
    ] },
    { text: '“Why did nobody come before me?”', reply: [
      { who: 'mentor', text: 'Many came. They lay down once, heard a voice in the dark, and were afraid. Some came back twice. You came back every night, and then you went home and built what you had heard about. That is the part nobody else did.' },
    ] },
  ] },
  { kind: 'line', who: 'mentor', text: 'Now the choice is yours, as it was theirs. The stone will keep humming whatever you decide. What should happen to the Hall?' },
  { kind: 'talk', id: 'e-choice', prompt: 'The galleries wait.', options: [
    { text: '“Tiv lies down here tomorrow. I will teach him — the way you taught me.”', set: 'end:teacher', trust: 1, reply: [
      { who: 'mentor', text: 'Then the echo gains one more voice. It always did go one apprentice at a time.' },
      { who: 'narrator', text: 'In the morning you find Tiv waiting at the foot of the hill, as if he knew. You hand him the Codex. Most of its pages are full now. Some, at the back, are still blank — and you realise they are meant for him to fill.' },
    ] },
    { text: '“Everyone in Kaelmar should be able to come. Not one apprentice — all of them.”', set: 'end:open', trust: 1, reply: [
      { who: 'mentor', text: 'A school, then, instead of a secret. The lightning-callers argued about that for a generation. I think the ones who wanted a school were right.' },
      { who: 'narrator', text: 'By spring, Ossa has given the old granary to “the stone-school”. Lira teaches kilns and glass; Wen teaches what the lead cell does in the dark; Brann, to his own surprise, teaches the wheel. Every night, someone different lies down by the stone.' },
    ] },
    { text: '“Let it sleep. What we have built is ours now; we will remember it ourselves.”', set: 'end:sleep', reply: [
      { who: 'mentor', text: 'Brave, and a little dangerous. That is what they hoped for, and what they feared. Write everything down, {name}. Then write it down again.' },
      { who: 'narrator', text: 'You wake on the hillside. The stone is still warm, still humming — but you do not lie down by it again. That winter you begin a book of your own, in your own words, with your own diagrams of the wheel, the line and the lamps.' },
    ] },
  ] },
  { kind: 'line', who: 'narrator', text: 'Down in the village the lights are on, and they are steady.', when: 'world:governor:steady' },
  { kind: 'line', who: 'narrator', text: 'And when they blink, someone now knows how to find out why.', when: 'world:done:ossa-flicker' },
  { kind: 'line', who: 'mentor', text: 'You arrived knowing nothing, {name}, and you said so. You leave knowing how a great deal of it works — and, more importantly, how anyone finds out. Everything else follows from that.' },
  { kind: 'line', who: 'mentor', text: 'Go home. Look at your village as if you had never seen it.', when: 'trust>=6' },
  { kind: 'line', who: 'narrator', text: 'The Hall folds away for the last time — or for the first time in a long line of first times. Below, smoke rises from the village, and the lamps go out one by one as the sun comes up.' },
]
