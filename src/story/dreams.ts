/* The second story. Between the schools, the stone shows the apprentice
   something it was never asked for: the life of the last Keeper of the
   lightning-callers, a woman named Senna, from the amber she rubbed as a
   child to the night every light in her world went out.

   Her people are fiction. Their engineering is not: every failure in her
   story is one that real grids have suffered, and the schools teach why.
   The dreams are told out of order, the way the stone remembers — the
   cold open is her last night; the rest walk towards it. */

export interface Dream {
  n: number
  title: string
  /** Shown before the school with this id begins (its era interlude), or before the epilogue. */
  before: string
  lines: string[]
  /** One line the player keeps: shown in the Mysteries log. */
  keep: string
}

export const COLD_OPEN: string[] = [
  'A room high above a city. Three walls of glass. On the fourth, a map of light: every town, every river-wheel, every line between them, drawn in thin bright threads.',
  'A woman in a long grey coat stands in front of the map. Her name is Senna. She is the Keeper, and she has not slept in two days.',
  'In the far east of the map, a thread goes dark. Then the one beside it, glowing brighter for a moment — carrying what the first one dropped — and dark. Then three more.',
  'All night the darkness walks west, town by town, faster than anyone can run. The hum in the floor drops, falters and stops.',
  '“Start the river-wheel,” she says. Nobody moves. Nobody in the room knows how. The people who knew are dead, and the books are on machines that need the light to open.',
  'Senna puts her hand flat on the cold glass. “Then we lost it,” she says quietly, “not tonight. Forty years ago, when we stopped asking why.”',
  'She turns to the dark city. “Someone will come again. Someone always does. When they do, I want them to learn faster than we forgot.”',
]

export const DREAMS: Dream[] = [
  { n: 1, title: 'Amber', before: 'physics', keep: 'Senna was once a child who rubbed amber and asked why. The Callers began exactly where you did.',
    lines: [
      'A girl of seven sits on a beach you know. The Amber shore — the same dunes, the same grey water — but the hills behind it are lit with small steady lights, like stars that came down to live in houses.',
      'She rubs a bead of amber on her sleeve and lifts a hair with it. Her grandmother laughs. “Every child of the Callers does that first. Do you know why it works?”',
      '“No.”',
      '“Good. Neither did the first of us. Remember the feeling. Everything we have came out of people who would not leave that feeling alone.”',
      'You wake knowing two things. The girl is Senna. And her people began exactly where yours are now.',
    ] },
  { n: 2, title: 'The teacher', before: 'circuits', keep: 'Senna’s teacher, Ister, had one rule: ask why twice.',
    lines: [
      'A stone room full of students. Benches, coils, glass jars sealed with foil. Senna is sixteen and bored.',
      'The teacher is a small bald man called Ister, who walks with a stick and never raises his voice. He sets a jar on the bench and says: “Tell me what it holds.”',
      '“Charge,” says Senna.',
      '“Why?” She explains. “And why is that true?” She opens her mouth, and closes it.',
      '“There,” says Ister, delighted. “That is the edge of what you know. Everything worth having lives just past it. Ask why twice, every time, and you will never stop being useful.”',
    ] },
  { n: 3, title: 'The singing poles', before: 'em', keep: 'The Callers ran a line over the Red hills on tall poles that sang in the wind. Maro’s people still remember the sound.',
    lines: [
      'Senna, older now, walks a line of tall wooden poles across the Red hills, counting insulators. The wind in the wires makes a long, low note — the poles sing.',
      'A hill-woman leading goats watches her pass. “Our children say the poles are the voices of your dead,” she says.',
      '“They’re copper,” says Senna, “and the wind.” Then, kinder: “But they do carry something of ours. Every lamp in the lowlands burns on what the river-wheel sends over these hills.”',
      'She writes in her book: pole 212, cracked insulator, replace before winter. You notice she checks every one.',
    ] },
  { n: 4, title: 'The river-wheel', before: 'machines', keep: 'The first great machine of the Callers was a wheel at the river race. It could start itself with no help from anything else.',
    lines: [
      'The river bend, but walled in dressed stone, and in the race a wheel taller than four houses. Inside the wheel-house the air hums with the sound you know from the stone.',
      'Ister, slower now, lays his hand on the warm iron of the machine. “This one is special. It needs nothing from anyone. Open the gate, and the water turns it, and it wakes its own field, and it makes light from nothing but the river.”',
      '“All the machines do that,” says Senna.',
      '“No,” says Ister. “The big ones in the cities cannot start without power from somewhere else. Remember that, Keeper. One day it will matter.”',
      'He has called her Keeper as a joke. It is the first time.',
    ] },
  { n: 5, title: 'The vote', before: 'electronics', keep: 'The Callers’ council voted against spending on protection. Senna lost the vote.',
    lines: [
      'A council hall. Senna, thirty now, stands before forty people with a sheaf of drawings.',
      '“Every line needs a way to fail safely,” she says. “Relays that see a fault and clear it in a fraction of a second, and clear only the faulted part. Without them, one fault in the east can pull down the west.”',
      'A merchant laughs. “The lights have not failed in my lifetime.”',
      '“That,” says Senna, “is exactly what worries me.”',
      'They vote to build more lines instead. Ister, in the back row, puts on his grey coat and leaves without a word. She finds him outside, smiling. “You will lose that argument many times,” he says. “Make it anyway. Write it down.”',
    ] },
  { n: 6, title: 'The coat', before: 'power-electronics', keep: 'When Ister died he left Senna his long grey coat. The figure in the Hall wears a long coat.',
    lines: [
      'Winter. A small house above the river. Ister is in bed and very old.',
      '“They have stopped asking why,” he says. “The machines think for them now. The children can make a lamp glow, and cannot tell you what is happening inside it. That is how knowing dies — not burned. Just unused.”',
      'He points at the grey coat on its hook. “Take it. It is warm, and it has big pockets for notes.”',
      'Senna wears it to the funeral, and every day after.',
      'You wake with the Hall still around you for a heartbeat — and you are almost sure the Instructor’s long coat is grey.',
    ] },
  { n: 7, title: 'The Keeper’s house', before: 'power-systems', keep: 'Senna became Keeper of the control house that watched every line in the land.',
    lines: [
      'The room with three walls of glass, years before its last night. The map of light on the fourth wall is new and bright.',
      'Senna is Keeper now: the person who watches every line, every wheel and every town at once and keeps them turning together. A whole land of machines in step, she tells the new apprentices, is one machine. If one part shakes, all of it feels it.',
      'An apprentice asks what the old river-wheel is for, now that the cities have bigger ones.',
      '“Starting everything again,” says Senna, “if everything ever stops.” He laughs, as if she has made a joke. She writes in her book: test the river-wheel start every spring.',
    ] },
  { n: 8, title: 'The flicker', before: 'renewables', keep: 'For years before the Long Dark, small faults and flickers were ignored. Nobody knew what they meant any more.',
    lines: [
      'Small things. A lamp that blinks in the evening when the mills start. A motor that runs hot for no reason anyone can name. A relay that trips in the east on a clear day and is reset without a question.',
      'Senna keeps a list. It grows longer every winter.',
      '“Nobody knows what the flicker means any more,” she tells the council. “We are watching symptoms we cannot read.”',
      'The council asks her for a shorter report.',
    ] },
  { n: 9, title: 'The last spring test', before: 'advanced', keep: 'The river-wheel’s spring start test was cancelled to save money. It was never run again.',
    lines: [
      'A letter on Senna’s desk with the council’s seal. The yearly start test of the river-wheel is cancelled: it costs a day of power, and the wheel has never once been needed.',
      'She drives to the river bend herself. The wheel-house is quiet, the gate rusted shut. The old machine is clean only because the caretaker likes it.',
      '“Will it still start?” she asks him.',
      'He shrugs. “Nobody alive has seen it start.”',
      'She stands there a long time with her hand on the cold iron, the way Ister used to.',
    ] },
  { n: 10, title: 'The Long Dark', before: 'power-quality', keep: 'The Long Dark: one sagging line, an overload passed from line to line, machines falling out of step — and no way to start again.',
    lines: [
      'A hot, still evening. In the far east, a line loaded heavier than it was ever meant to carry warms and sags, a little lower every hour, until it touches the top of a tree.',
      'The relay sees the fault and opens the line, as it should. Its load moves onto the lines beside it. They were already heavy. One by one their own relays see an overload, and open.',
      'Machines a hundred miles apart begin to swing against each other, falling out of step. Their protection trips them to save them. The frequency sags. More machines trip.',
      'In the glass room Senna gives every order she knows. It is like trying to hold back water with your hands.',
      'By midnight the land is dark. The big machines in the cities cannot start without power. The only one that could, the river-wheel, has not been started in forty years, and it does not start now.',
      'You know the rest. You dreamed it first.',
    ] },
  { n: 11, title: 'The stone', before: 'epilogue', keep: 'Senna built the stone, and put her teaching into it — and her teacher’s, and every teacher she knew. Then she put on the grey coat.',
    lines: [
      'Months after the Long Dark. A hill above a village that has gone back to fire. Senna, thin now, and a few who stayed with her, lowering a black stone into a hollow dug into the warm hillside.',
      '“It will draw its warmth from the hill,” she says, “for longer than anything else we ever made. It will not need us.”',
      'Inside it goes everything: Ister’s lessons, her own, the old teachers’ books, the long story of how their people learned, from amber to the map of light. Not as books. As a voice.',
      '“Whose voice?” asks one of them.',
      'Senna thinks about it. “Everyone who ever taught it to us,” she says. Then she buttons the long grey coat, and steps into the light.',
    ] },
]

export const DREAM_BEFORE: Record<string, Dream> = Object.fromEntries(DREAMS.map(d => [d.before, d]))
