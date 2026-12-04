# Architecture

## Principles

**Content is data.** Nothing about a lesson is hard-coded in a component. A lesson is a typed object of blocks, each tagged with the pedagogy stage it serves, so the renderer, the progress tracker and the dashboard all work from the same structure. Adding a lesson is adding a data file.

**Structure and content are separate.** `catalog.ts` declares every lesson the curriculum will ever contain — its place, its prerequisites, its weight, its era. `lessons/*.ts` supplies the written content for the ones that exist. A build-time manifest says which lessons are written and summarises them; the lesson bodies themselves are loaded on demand. This is what lets the knowledge tree, the unlock logic and the progress dashboard be complete from day one while the writing proceeds one lesson at a time.

**No dependency unless it earns its place.** React, React Router and KaTeX. No UI framework, no CSS framework, no state library, no charting library, no icon package. Styling is hand-written CSS with design tokens; icons are an inline path set; plots are drawn on canvas with about 150 lines of helpers. The whole thing is auditable.

**No backend.** Progress lives in `localStorage`. There is nothing to deploy beyond static files, nothing to pay for, and nothing that can go down.

## Layout

```
src/
├── curriculum/              the subject matter, as data
│   ├── types.ts             Lesson, Section, Block, Question, School, Rank…
│   ├── catalog.ts           every lesson node: place, prerequisites, weight
│   ├── schools.ts           the eleven schools
│   ├── ranks.ts             eight ranks and their XP thresholds
│   ├── maths.ts             mathematics track, each tool tied to the lesson that needs it
│   ├── projects.ts          one engineering mission per school
│   ├── timeline.ts          the historical spine
│   ├── lessons/             written lessons, one file each, discovered by glob
│   ├── manifest.generated.ts  written by scripts/content.ts — do not edit
│   └── index.ts             catalog + manifest merge, loadLesson(), graph helpers, search
│
├── registry.ts              the typed ids of every sim, figure and trial
├── trials/                  trial definitions: requirements, stages, XP
│
├── engine/                  progression
│   ├── progress.ts          state shape, persistence, XP and mastery rules
│   ├── store.tsx            React context over that state
│   └── analytics.ts         next-up, knowledge gaps, weak topics, daily challenge
│
├── components/
│   ├── layout/              shell, rail, command palette
│   ├── lesson/              block renderers, SVG figures, quiz, problems, campaign card
│   ├── sims/                the instruments, each lazy-loaded
│   ├── trials/              the playable trials
│   └── ui/                  sliders, readouts, celebrations, update prompt, icons
│
├── pages/                   dashboard, knowledge tree, school, lesson, timeline,
│                            mathematics, missions, about
├── lib/                     KaTeX macros, markup parser, plotting, dielectric data, service worker
└── styles/                  design tokens and one stylesheet

scripts/
├── content.ts               the content validator and manifest generator
├── run-content.mjs          bundles and runs it with esbuild
└── sw-plugin.ts             Vite plugin that writes the service worker at build time
```

## The content pipeline

```
lessons/*.ts ──► scripts/content.ts ──► manifest.generated.ts ──► app (eager)
      │              (validate)        docs/CURRICULUM.md
      └──────────── import.meta.glob ──► one chunk per lesson ──► app (on demand)
```

The validator runs before `dev`, before `build` and first in CI, so a broken equation or a dangling cross-reference never reaches the site. The manifest gives the dashboard, tree, search and progress engine everything they need — stage lists, question counts, prompts for the daily challenge — without loading any lesson body. `loadLesson(id)` fetches and caches a body when the lesson page opens.

## The content model

A `Lesson` holds `sections`, each with a `stage` (one of the ten) and a list of `Block`s:

| Block | Purpose |
|---|---|
| `prose` | Running text with inline `$math$`, emphasis, code and `[[lesson-id]]` cross-references |
| `equation` | An equation that cannot appear bare — it carries its meaning and the units of every symbol |
| `derivation` | Numbered steps, each with a statement of *why* that move is legal |
| `example` | A worked problem with a reveal, full reasoning and a sanity check |
| `sim` | An interactive instrument embedded at the point of need, with a task |
| `callout` | An aside: intuition, rigour, history, limitation, units, caution |
| `table` | Reference data |
| `figure` | A registered SVG illustration |
| `story` | A narrative interlude in the campaign's voice |
| `trial` | An embedded, mastery-gated playable challenge |

The quiz and problem set are separate arrays, so a lesson can be written before its assessment or the other way round.

## The progression engine

State is a single serialisable object persisted to `localStorage` under one key, with a version field so future migrations are possible. Updates are pure functions `Store → Store`, applied through the context's `apply`, which makes every rule testable in isolation.

The rules:

- **Stage tracking.** An `IntersectionObserver` marks a stage read when it has been on screen, so the dashboard can distinguish "read the intuition, skipped the mathematics".
- **XP.** Reading every stage of a lesson pays 15 % of its value once. A passed check pays proportionally to the score, and only the improvement over the previous best, so repeating a check cannot farm XP.
- **Mastery.** All stages read, *and* the check passed at ≥ 80 %.
- **Unlocking.** All prerequisites mastered — except that a lesson which has not been written yet is transparent, since it carries no check and could never be mastered. It becomes a real gate the moment it is written.
- **Gaps.** Reported only from demonstrated evidence: a failed check, or a lesson read without its check attempted.
- **Trials and problems.** Trials pay XP per cleared stage; problems pay 15 / 30 / 50 % of a lesson's value by level, once each.
- **The campaign.** At the end of every lesson a card states what remains to master it, offers any trial it has just opened, and points to the next written lesson in curriculum order — saying plainly what still blocks it, and never pointing at an unwritten lesson.

## Routing and deployment

`HashRouter`, deliberately. The site is deployed as static files on GitHub Pages, where a path-based router returns 404 on refresh or on a shared deep link. Vite's `base` is `'./'`, so the same build works under a repository subpath, on a custom domain, and from the filesystem.

## Performance

The dashboard is the only page in the initial bundle; every other page, every simulation, every trial and every lesson body is a lazy chunk. React and KaTeX are split into long-lived vendor chunks so that content updates do not invalidate them. A first visit downloads roughly 165 kB gzipped; each lesson adds 9–13 kB when opened. Canvas plots redraw only on parameter change, except the animated instruments, which run an animation-frame loop and stop it when unmounted.

## Offline

The build writes a service worker that precaches every emitted file (only the woff2 KaTeX fonts, not the legacy formats). Assets are served cache-first, since their names are content-hashed; the HTML shell is network-first, so a new deployment is noticed. When one is, a banner offers to reload. After the first visit the whole academy works without a connection, including lessons never opened. The worker is not registered in development, inside iframes, or on insecure origins.

## Accessibility

Semantic landmarks, labelled form controls, visible focus rings, and `prefers-reduced-motion` honoured globally. The dark palette is the only theme; contrast ratios for body text and the signal colours were chosen against the panel backgrounds rather than against pure black.
