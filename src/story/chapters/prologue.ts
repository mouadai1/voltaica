import type { Beat } from '../types'

/** Written by hand: the night the grid went dark, and the bargain. */
export const PROLOGUE: Beat[] = [
    { kind: 'scene', act: 'Prologue', title: 'The night the grid went dark' },
    { kind: 'line', who: 'narrator', text: 'It happens at 21:47. The monitors in the control room flicker, steady, then die all at once. The hum you had stopped hearing years ago — transformers, fans, the building itself — is suddenly, enormously absent.' },
    { kind: 'line', who: 'narrator', text: 'Through the window, the city goes out district by district, like a tide running out. Then the window is black too.' },
    { kind: 'line', who: 'narrator', text: 'You reach for your phone. Its light finds a figure standing between the dead consoles who was not there a moment ago. A long coat. A face the light seems reluctant to touch.' },
    { kind: 'line', who: 'mentor', text: 'Don’t be alarmed. The dark is not dangerous. It is only honest. It shows you how much you had forgotten you depended on.' },
    { kind: 'talk', id: 'p-who', prompt: 'The figure waits.', options: [
      { text: '“Who are you? How did you get in here?”', set: 'asked-who', reply: [
        { who: 'mentor', text: 'I have been in rooms like this one for a very long time. Before this one, a workshop in Pavia. Before that, a cellar in London. Before that, a beach where a man noticed what rubbed amber does to straw.' },
        { who: 'mentor', text: 'Names are for people who expect to be forgotten. I do not intend to be.' },
      ] },
      { text: '“The grid is down. I need to get to work.”', trust: 1, reply: [
        { who: 'mentor', text: 'Good. The instinct of an engineer: the system first, the stranger second.' },
        { who: 'mentor', text: 'But you will not fix this tonight, and not from this room. You will fix it by understanding it — all of it, from the first spark.' },
      ] },
      { text: 'Say nothing. Watch.', set: 'silent', reply: [
        { who: 'mentor', text: 'Silence. The beginning of every good measurement.' },
      ] },
    ] },
    { kind: 'line', who: 'mentor', text: 'Tell me what you are called. I will need something to call you when you get things right — and when you don’t.' },
    { kind: 'name' },
    { kind: 'line', who: 'mentor', text: '{name}. Good.' },
    { kind: 'line', who: 'mentor', text: 'Now a question, {name}, and I want your honest answer, not your textbook one. What is electricity?' },
    { kind: 'talk', id: 'p-what', options: [
      { text: '“The flow of electrons through a conductor.”', reply: [
        { who: 'mentor', text: 'That is what happens in a copper wire. It is not what electricity *is*. Electrons drift through copper at a fraction of a millimetre per second; your city’s light arrived at nearly the speed of light. Something else was carrying it.' },
        { who: 'mentor', text: 'Keep the answer. We will find out together how much of it survives.' },
      ] },
      { text: '“Energy you can send anywhere and cut into any size.”', trust: 1, set: 'energy-view', reply: [
        { who: 'mentor', text: 'Now that is an engineer’s answer. Not what it is made of — what it is *for*. Hold on to it; it explains why the world rebuilt itself around a curiosity.' },
      ] },
      { text: '“I don’t really know.”', trust: 1, set: 'honest', reply: [
        { who: 'mentor', text: 'Neither did anyone, for two and a half thousand years. They built it anyway, one honest measurement at a time. You are in excellent company.' },
      ] },
    ] },
    { kind: 'line', who: 'mentor', text: 'Here is my offer. I will take you back to where it began, and walk you forward, discovery by discovery, to this room. I will ask; you will answer. When you are wrong, I will tell you why, and you will try again. Nothing is lost by being wrong with me except a little of my patience.' },
    { kind: 'line', who: 'mentor', text: 'When I want you to see more than I can say, I will hand you the Codex.' },
    { kind: 'line', who: 'narrator', text: 'Something heavy lands in your hands — a book bound in dark leather, warm, as though it had been sitting near a machine. Its pages are full: diagrams, equations, worked problems. The first chapters are legible. Most of the rest are blank.' },
    { kind: 'line', who: 'mentor', text: 'It fills in as you earn it. Read it when you want depth. The road does not require it — but the road is easier with it.' },
    { kind: 'talk', id: 'p-ready', prompt: 'The figure turns towards a door you are fairly sure was not there before.', options: [
      { text: '“Where are we going?”', reply: [
        { who: 'mentor', text: 'Back. To a world with no electricity at all, so you can feel what was missing. You cannot value an answer until you have felt the question.' },
      ] },
      { text: '“And if I refuse?”', reply: [
        { who: 'mentor', text: 'Then you will wait in the dark for someone else who understands it to turn the lights back on. Most people do. You are not most people, or I would not be here.' },
      ] },
    ] },
    { kind: 'line', who: 'narrator', text: 'The door opens on wood smoke, the smell of tallow, and a sky so full of stars it looks like noise.' },
  ]
