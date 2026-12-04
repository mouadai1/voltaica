# Writing a lesson

The curriculum map already holds a place, prerequisites, weight and era for all 120 lessons. Writing one means supplying its content — nothing structural changes.

## The three steps

1. Create `src/curriculum/lessons/<id>.ts`, using the id exactly as it appears in `catalog.ts`.
2. Register it in `src/curriculum/lessons/index.ts`.
3. Run `npm run dev`. The lesson is live, its status flips from *planned* to *complete*, and it begins gating whatever depends on it.

## Skeleton

```ts
import type { WrittenLesson } from './index'

export const phys05: WrittenLesson = {
  id: 'phys-05',
  sections: [ /* ten stages, in order */ ],
  quiz: [ /* five questions */ ],
  problems: [ /* three, at levels 1, 2 and 3 */ ],
}
```

Anything you leave out is inherited from the catalogue entry. You may override `title`, `summary`, `minutes` or `tags` if writing the lesson changed your mind about them.

## The ten stages

Every lesson works through all ten, in this order. If a stage has nothing to say, that is usually a sign the lesson has been scoped wrongly, not that the stage should be dropped.

`history` · `need` · `discovery` · `intuition` · `physics` · `principles` · `mathematics` · `applications` · `engineering` · `limitations`

```ts
{
  stage: 'principles',
  title: 'The law, in three forms',      // optional; the stage question is shown if omitted
  blocks: [ /* … */ ],
}
```

## Blocks

### prose

Markdown-ish inline syntax: `$inline math$`, `$$display math$$`, `**bold**`, `*italic*`, `` `code` ``, `[[lesson-id|link text]]`, `- ` bullets, `1. ` numbered lists, and `|` pipe tables. Blank lines separate paragraphs.

```ts
{ kind: 'prose', text: `The field is $\\vec{E} = \\vec{F}/q$, which is why
[[phys-04|Coulomb's law]] is the entry point rather than the foundation.` }
```

Use a template literal. Escape backslashes for LaTeX: `\\vec`, `\\frac`, `\\dd` (a macro for the differential `d`).

### equation

**An equation never appears without its physical meaning and the units of every symbol.** This is enforced by the type: `meaning` is required.

```ts
{
  kind: 'equation',
  tex: 'P = VI = I^{2}R = \\frac{V^{2}}{R}',
  name: 'Power dissipated in a resistance',
  meaning: `All three forms are the same statement; which one to reach for
depends on what is held fixed…`,
  symbols: [{ sym: 'P', desc: 'power converted to heat', unit: 'W' }],
}
```

### derivation

**Every step states why the move is legal** — not what was done, which the reader can see, but why it is permitted.

```ts
{
  kind: 'derivation',
  title: 'Ohm\u2019s law from electron scattering',
  steps: [
    { tex: 'm\\frac{\\dd v}{\\dd t} = -eE - \\frac{mv}{\\tau}',
      why: 'Newton\u2019s second law with a drag term representing scattering.' },
  ],
  result: `Collecting the material constants gives conductivity…`,
}
```

Bad: *"Substituting gives…"*. Good: *"In steady state the acceleration is zero, so the two terms balance."*

### example

A worked problem with a reveal button, so the reader can attempt it first.

```ts
{
  kind: 'example',
  title: 'Voltage drop in a cable run',
  given: `A 12 V supply feeds 8 A through 25 m of $2.5\\ \\text{mm}^2$ cable…`,
  find: `The voltage at the load, and whether the installation is acceptable.`,
  steps: [{ text: `**Get the conductor length right.** Current returns…`, tex: 'L = 50\\ \\mathrm{m}' }],
  answer: `Only 9.31 V reaches the load. **The installation fails.**`,
  check: `What to do about it is instructive…`,   // optional but strongly encouraged
}
```

### sim

```ts
{ kind: 'sim', sim: 'rc-transient', title: 'First-order transient bench',
  caption: 'What the instrument computes, and from what model.',
  task: 'A specific thing to do, with a prediction to make before looking.' }
```

Registered instruments: `coulomb-field`, `voltaic-pile`, `ohm-lab`, `rc-transient`, `induction-lab`. The `task` should ask the reader to predict before observing — that is what makes a simulation teach rather than entertain.

### callout

`intuition` · `rigour` · `history` · `limit` · `warning` · `units`

Use `rigour` when simplifying, and `limit` when stating where something stops being true. Both are obligatory wherever they apply.

### table and figure

```ts
{ kind: 'table', caption: '…', head: ['Material', 'ρ [Ω·m]'], rows: [['Copper', '1.68×10⁻⁸']] }
{ kind: 'figure', figure: 'drift-velocity', caption: '…' }
```

Figures are SVG components registered in `src/components/lesson/Figures.tsx`.

## Quiz

Five questions. The check is what grants mastery, so it has to be a real test.

```ts
{
  id: 'c1q1', type: 'mcq',
  prompt: `A copper wire of resistance $R$ is drawn until its length doubles…`,
  choices: [
    { text: `$2R$`, why: 'Accounts for length but ignores that the wire must thin.' },
    { text: `$4R$`, correct: true, why: 'Correct. Length doubles and area halves.' },
  ],
  solution: `Volume is fixed, so doubling $L$ halves $A$…`,
  hint: `What must happen to the cross-section?`,     // optional
}
```

Rules that keep the checks honest:

- **Every distractor gets a `why`.** It must name the specific misconception, not say "incorrect". Distractors should be answers a competent person might actually give.
- **The `solution` teaches.** It explains the reasoning and usually adds the engineering consequence. A reader who gets it wrong should learn more from the solution than from the question.
- **Numeric questions** take `answer`, `unit` and `tolerance` (fractional, default 0.02). Use them wherever a unit trap or an order-of-magnitude check is worth drilling.

## Problems

Three, one per level: `1` drill, `2` engineering, `3` challenge.

Solutions are worked in full, with reasoning, not just a final number. A level-3 problem should require judgement — a trade-off to weigh, an assumption to justify, or a result whose practical significance has to be argued.

## Standards for the writing

- **Never invent a historical fact.** Attribute to the people who did the work, including those who did it first and did not publish. If a story is doubtful, say so.
- **Say where a model stops.** Every lesson's `limitations` stage is load-bearing. A reader who knows where a tool fails is more competent than one who has memorised the tool.
- **Units in every numerical step.** Not only in the answer.
- **Connect to engineering practice.** The `engineering` stage should contain things a practitioner actually does: how to size it, what fails, what the standard says, what the common error is.
- **Cross-reference.** Use `[[lesson-id|text]]` generously; the dependency graph is most of the value of the platform.
- **No filler.** If a sentence does not add information, cut it.

## After writing

```bash
npm run typecheck   # the content model catches structural mistakes
npm run docs        # regenerate docs/CURRICULUM.md
npm run dev         # read it on screen, check the maths renders
```

Then confirm the lesson reads correctly as a gate: anything listing it as a prerequisite should now be locked until it is mastered.
