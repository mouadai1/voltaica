<div align="center">

# ⚡ Voltaica

**An interactive electrical engineering academy — from rubbed amber to fault diagnosis in inverter-dominated grids.**

120 mapped lessons · 11 schools · 5 interactive instruments · full prerequisite graph · progression that is earned, not clicked

</div>

---

## What this is

A single-page web application that functions as a personal university for electrical engineering. It is not a collection of articles. It is a structured curriculum with a dependency graph, an evidence-based progression system, interactive instruments built from the actual physics, and a teaching method applied consistently to every concept.

The journey starts where the subject started — an observation about rubbed amber, then Volta's pile, Ørsted's deflected needle, Faraday's ring — and ends at smart grids, digital twins and diagnosis of compound faults in converter-dominated microgrids.

## The teaching method

Every lesson answers the same ten questions, in order, and the interface labels which one it is answering:

| | Stage | The question |
|---|---|---|
| 1 | Historical context | When, where and how was this discovered? |
| 2 | The need | What problem was humanity trying to solve? |
| 3 | The discovery | Who contributed, and what did they find? |
| 4 | The intuition | How do I understand this without equations? |
| 5 | The physics | What happens at the atomic and physical level? |
| 6 | The principles | What scientific laws govern it? |
| 7 | The mathematics | How do we describe and calculate it? |
| 8 | The applications | Where and why is this used in real life? |
| 9 | The engineering | How do engineers design systems with this? |
| 10 | The limitations | What goes wrong, and what constrains us? |

Two rules are enforced by the content model itself: **no equation appears without its physical meaning and the units of every symbol**, and **no derivation step appears without a statement of why the move is legal**.

## The eleven schools

| | School | Lessons | Covers |
|---|---|---:|---|
| **0** | Origins and First Experiments | 10 | Amber, friction machines, the Leyden jar, Galvani and Volta, the coil, Faraday's ring, the motor, the first laws, and the classic experiments rebuilt |
| **I** | Fundamental Physics | 10 | Charge, Coulomb's law, field, potential, capacitance, current, power |
| **II** | Circuit Theory | 16 | Ohm, Kirchhoff, nodal and mesh, Thévenin, transients, phasors, three-phase |
| **III** | Electromagnetism | 9 | Magnetic fields, Ampère, Faraday, Lenz, inductance, Maxwell, waves, core materials |
| **IV** | Electrical Machines | 8 | Transformers, induction, DC and synchronous machines, losses, protection |
| **V** | Electronics | 9 | Semiconductors, diodes, BJTs, MOSFETs/IGBTs, op-amps, digital, sensors, MCUs |
| **VI** | Power Electronics | 12 | Rectifiers, buck/boost, inverters, PWM, multilevel, harmonics, losses, grid-tied control |
| **VII** | Electrical Power Systems | 14 | Transmission, per-unit, load flow, short circuit, protection, earthing, stability, **grid architectures**, **monitoring and PMUs** |
| **VIII** | Renewable Energy | 10 | PV physics, I–V curves, MPPT, wind, storage, hydrogen, hybrid systems, microgrids, EMS |
| **IX** | Advanced Engineering | 12 | Control, state space, numerical methods, optimisation, simulation, FDD, ML, smart grids, digital twins |
| **X** | Power Quality and Diagnosis | 10 | The six-block chain: observe → detect → classify → locate → decide → act, and where the chain breaks |

Full detail, including every prerequisite relationship, is in [`docs/CURRICULUM.md`](docs/CURRICULUM.md) — generated from the source so it cannot drift.

## Interactive instruments

Simulations are computed from first principles, not animated illustrations. Where a model is an approximation, the interface says so.

| Instrument | What it computes |
|---|---|
| **Coulomb field lab** | Field and force from `F = kq₁q₂/r²` on draggable charges, with traced field lines |
| **Voltaic pile** | Cell EMF from electrode potentials, internal resistance, terminal voltage collapse under load |
| **Ohm's law bench** | Carrier drift animated at a rate set by the current; live I–V characteristic |
| **First-order transient bench** | RC and RL side by side, with a measurement cursor and the time constant marked |
| **Induction lab** | Flux from an on-axis dipole model; EMF from its numerical derivative — a still magnet gives exactly zero |

## Progression

Eight ranks from **Apprentice** to **Grandmaster**. The rules are deliberately strict:

- XP comes from demonstrated work only — passed checks, solved problems, completed missions. Reading a lesson in full earns 15 % of its value, once.
- A lesson is **mastered** when every pedagogy stage has been read **and** its check is passed at 80 % or better.
- A lesson **unlocks** when all its prerequisites are mastered. Locked lessons stay readable: hiding the map is not teaching.
- A prerequisite that has not been written yet cannot gate anything, and becomes a real gate the moment it is written.
- Weaknesses are reported only when they have been demonstrated. The dashboard does not guess at what you do not know.

## Running it

```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve the production build
npm run typecheck  # strict TypeScript check
npm run docs       # regenerate docs/CURRICULUM.md from the data
```

Requires Node 18 or later. No backend, no accounts, no network calls. Progress is stored in the browser's local storage and can be exported as JSON from the About page.

## Deploying to GitHub Pages

The repository ships with `.github/workflows/deploy.yml`. Push to `main`, then in **Settings → Pages** set the source to **GitHub Actions**. The build uses a relative base path and a hash router, so it works under `https://<user>.github.io/<repo>/` without further configuration.

## Adding content

The curriculum map and the written content are deliberately separate, so a lesson can be written without touching the structure. See [`docs/AUTHORING.md`](docs/AUTHORING.md) for the full guide — in short, add one file under `src/curriculum/lessons/`, register it in that folder's `index.ts`, and it goes live in the place the catalogue already holds for it.

## Architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Briefly: React 18 + TypeScript (strict) + Vite, KaTeX for mathematics, hand-written CSS with design tokens, no UI framework, no state library. Simulations are lazy-loaded so the initial page does not carry them.

## Accuracy

Historical claims are limited to what is well established, and attributions are given to the people who did the work — including the ones who did it first and did not publish. Where a lesson simplifies, it says so in a Rigour or Limitation note. Where a simulation uses a model rather than exact physics, the interface labels it.

## Licence

MIT — see [`LICENSE`](LICENSE).
