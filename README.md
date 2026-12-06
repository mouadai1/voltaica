<div align="center">

# ⚡ Voltaica

**An interactive electrical engineering academy — from rubbed amber to fault diagnosis in inverter-dominated grids.**

120 mapped lessons · 120 fully written · 11 schools · 17 instruments · 5 playable trials · works offline · progression that is earned, not clicked

</div>

---

## What this is

A single-page web application that functions as a personal university for electrical engineering. It is not a collection of articles. It is a structured curriculum with a dependency graph, an evidence-based progression system, interactive instruments built from the actual physics, and a teaching method applied consistently to every concept.

The journey starts where the subject started — an observation about rubbed amber, then Volta's pile, Ørsted's deflected needle, Faraday's ring — and ends at smart grids, digital twins and diagnosis of compound faults in converter-dominated microgrids.

## Play

- **Daily Spark**: five questions a day from lessons you have met, missed ones first, until you get them right. Pays once a day and keeps your streak.
- **The Arena**: eleven wardens, one per school. Boss battles fought with that school's questions: combos strike harder, wrong answers cost hearts, and a defeat lists exactly which lessons to revisit. A warden wakes once half its school is mastered.
- **Achievements**: 35 trophies, each tied to something you actually did.
- **Ask the Instructor** (`?` button or `/`): searches every section of every lesson offline. With your own Anthropic API key (kept only in your browser) the Instructor answers in words and links the lessons it used.
- Sound effects (toggle in the top bar), a level bar, and progress import/export that carries Journey saves between devices.

## The Journey

The front door is a game in two worlds. You are a villager in **Kaelmar**, a stone-age valley in a world that never discovered electricity: explore, gather, hunt, fish, talk, survive. Sleeping beside a humming black stone takes you to the **Hall of Currents**, where the lessons are taught. What you learn there must still be built by hand in the valley. The Hall gives you **keys**: what a thing needs, what to look for, where. The valley is where you make it.

- **Workshop** (W): survival craft (cord, knife, spear, line, basket, pots, kiln, charcoal), then the shortcuts the Hall unlocks chapter by chapter: versorium (org-02), sulphur globe (org-03), lime, soda ash, glass, smelted copper and foil (org-04), floating compass (em-01). Sealed recipes say which chapter will open them.
- **Experiments**: try something and see what happens. If you have learned the chapter, the result comes with the explanation, an Insight and Pioneer XP; if not, you only see the effect.
- **Design bench**: apparatus whose behaviour depends on numbers you choose. The Leyden jar uses C = ε₀εᵣA/d, the field V/d against the glass's breakdown, and W = ½CV². Too thin and it punctures; too many jars and the discharge injures you. Write your predicted C and W first: within 10 % strengthens Mind. Without the Capacitance chapter the bench's readouts stay hidden — you build blind.
- **Journal** (J): every build, failure and insight with its numbers and a link back to the lesson.
- **Voltaic pile** (second design): cells and disc area set the EMF and the internal resistance r = ρt/A; the current into a cup of water is I = (NE − 1.8 V)/(Nr + R). Too few cells and nothing happens; small discs strangle the current; a column taller than 40 squeezes its own brine out. Zinc must first be distilled in a sealed retort.
- **People and quests** (Q): Ossa, Brann, Lira, Tiv, Wen and Maro, the hill trader. Later requests appear only once the Hall has taught the idea behind them — explain amber to Tiv, demonstrate a jar to the village as Nollet did in 1746, split water for Wen as Nicholson and Carlisle did in 1800.
- **Five more benches** for the later schools: a glowing wire (circ-01), a water-wheel dynamo (em-04), a line to the houses (ps-02), a windmill on the pass (ren-05) and a speed governor (adv-01). Each asks you to predict the key number before you build.
- **Memory scenes**: at the discovery stage of fifteen chapters the Instructor offers to take you into the room — Gilbert, Guericke, Musschenbroek, Volta, Ørsted, Faraday, Coulomb, Ohm, Stanley, Bardeen and Brattain, Edison, the Bell Labs solar-cell team, Black, Fourier. Only documented events; no invented quotes.
- **Bridges**: the Instructor opens and closes every school, and remembers what you built in the valley.
- **The second story**: a cold open shows the last night of the lightning-callers; between every school the stone sends a dream of Senna, their last Keeper, walking towards that night (eleven dreams in all).
- **Mysteries of Kaelmar**: six open questions — the stone, the callers, the Long Dark, the figure in the coat, the singing poles, the wardens — answered clue by clue by the dreams, the valley and the Hall.
- **Epilogue**: after the last chapter of School X, one more night by the stone answers the question from the first night — who built it — and asks what should happen to the Hall.
- **Eras**: when a school ends, an interlude plays, time in the valley skips ahead, and Kaelmar changes with what you built.
- Injury only, never death. `npm run world` plays 300 random lives of 400 actions and checks the jar physics against hand-worked values.

Inside the Hall, the course is a story. An unnamed instructor finds you in a control room the night the grid goes dark and offers a bargain: relearn how the light was made, from the first spark to the grid you were running. Every written lesson is a chapter, walking the same ten stages in the same order, spoken as dialogue you advance through, with the lesson's equations, worked examples, instruments and trials appearing in the scene where they belong. Small choices change how the instructor regards you and what he lets slip about himself. Each chapter ends in a **breakthrough**: the lesson's own check, posed in person; pass it and the road ahead opens, fail it and the threshold holds until you try again. Three save slots, autosaved at every step; mastery and XP are shared with the rest of the academy, and the full lesson is always one click away as the **Codex**.

## Written so far

- **School 0 · Origins** — all ten lessons: why the world needed electricity, amber and lodestone, friction machines, the Leyden jar, Galvani and Volta's pile, Ørsted and Ampère's coil, Faraday's ring and disc, the motor as the generator reversed, the laws that made it a science, and ten classic experiments to build.
- **School I · Physics of electricity** — all ten lessons: the electron, charge, bands and dielectrics, Coulomb, the field, Gauss and shielding, potential, capacitance, drift and resistance, Joule heating.
- **School II · Circuits** — all sixteen lessons: Ohm, Kirchhoff, series–parallel, nodal and mesh analysis, superposition, Thévenin–Norton, maximum power transfer, RC/RL transients, RLC resonance, the sinusoid, phasors, impedance, P–Q–S, power-factor compensation and three-phase systems.
- **School III · Electromagnetism** — all nine lessons: the Lorentz force, Ampère's law, magnetic circuits, Faraday's law, Lenz's law and load, self and mutual inductance, Maxwell's equations, electromagnetic waves and surges, magnetic materials and core loss.
- **School IV · Machines** — all eight lessons: the transformer and its equivalent circuit and tests, the rotating field and induction motor, torque–speed, DC machines, synchronous machines, losses and thermal limits, control and protection.
- **School V · Electronics** — all nine lessons: semiconductor physics, the pn junction, bipolar transistors, MOSFETs and IGBTs, op-amps, signal conditioning, digital logic, sensors and instrumentation, microcontrollers.
- **School VI · Power electronics** — all twelve lessons: switching as a principle, rectifiers, buck, boost and isolated converters, inverters, PWM, three-phase and multilevel converters, harmonics, losses and thermal design, control loops, grid-connected converters.
- **School VII · Power systems** — all fourteen lessons: generation and grid structure, lines, per unit, substations, network modelling, load flow, short circuits, protection, earthing, stability and reliability, power quality, distributed generation, macro- to nanogrids, and SCADA, PMUs and observability.
- **School VIII · Renewables** — all ten lessons: PV cell physics, I–V and P–V characteristics, array design and sizing, MPPT, wind energy conversion, batteries, hydrogen, hybrid systems, microgrid control, and energy management.
- **School IX · Advanced engineering** — all twelve lessons: automatic control, state space and the Kalman filter, numerical methods, optimisation, the MATLAB/Simulink workflow, simulation of electrical systems, fault detection and diagnosis, machine learning, smart grids, predictive maintenance, digital twins, and network-aware model predictive energy management.
- **School X · Power quality and diagnosis** — all ten lessons: events and variations, measurement and standards, then the six-block diagnostic chain — estimators, detectors, classifiers, locators, decision and supervision, actuators — where the chain breaks at its interfaces, and compound events in converter-dominated grids.

Every lesson in all eleven schools is now written; each sits on the knowledge tree with its prerequisites.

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
| **Coulomb field lab** | Field and force from `F = kq₁q₂/r²` on draggable charges, with traced field lines, and a potential view with a live voltage readout |
| **Voltaic pile** | Cell EMF from electrode potentials, internal resistance, terminal voltage collapse under load |
| **Ohm's law bench** | Carrier drift animated at a rate set by the current; live I–V characteristic |
| **First-order transient bench** | RC and RL side by side, with a measurement cursor and the time constant marked |
| **Induction lab** | Flux from an on-axis dipole model; EMF from its numerical derivative — a still magnet gives exactly zero |
| **Capacitor bench** | Parallel plates with real dielectrics — breakdown strength, energy density, and the DC-bias collapse of X7R ceramic |
| **Series RLC bench** | Closed-form step response and resonance curve from ω₀ and ζ — overshoot, Q, half-power bandwidth |
| **Phasor and waveform bench** | A 230 V load of R and ±X with shunt capacitors: rotating phasors, v(t), i(t), p(t), and live P, Q, S and power factor |
| **Torque–speed bench** | A 4-pole induction motor from its per-phase equivalent circuit (Thevenin-reduced stator): torque, current and efficiency at every speed against a fan or constant-torque load, with rotor resistance, voltage and V/f frequency control — stalls when the load passes breakdown |
| **Diode bench** | A silicon junction from the Shockley equation with the SPICE temperature law for Iₛ, against a resistor load line: operating point, 59 mV per decade on a log axis, the −1.7 mV/K drift, and the ideality factor |
| **Converter bench** | Ideal buck and boost converters in steady state, CCM or DCM from the conduction parameter K = 2L/RT: exact inductor-current triangle and output ripple integrated from the capacitor current |
| **Swing lab** | A generator on an infinite bus through a fault and its clearing: the swing equation integrated with RK4 against the equal-area criterion — critical clearing angle and time, first-swing peak, and pole slip when protection is too slow |
| **PV module bench** | A 72-cell module from the single-diode model with three bypassed substrings: irradiance, temperature and partial shading reshape the I–V and P–V curves, and a perturb-and-observe tracker shows when it climbs the wrong peak |
| **Control loop bench** | A PID loop on a plant with two lags and a dead time: step response and open-loop Bode plot side by side, with overshoot, settling, gain and phase margins — add delay until the loop goes unstable |
| **Residual lab** | Observer-based fault detection: a sensor bias or actuator loss at 12 s, a fixed threshold or a CUSUM test, false alarms against detection delay — and the observer quietly absorbing the fault it should reveal |
| **Dip measurement bench** | A voltage dip with chosen depth, duration, point-on-wave, phase jump and harmonic content, measured with the IEC 61000-4-30 half-cycle RMS method and placed on the magnitude–duration map against ITIC and SEMI F47 — see how short dips are reported shallower and longer |
| **Inside a copper wire** | Electrons scattering at the Fermi speed with a field-driven drift; mean free time, mobility and resistivity from the Drude model as temperature changes |

## Trials

A trial is not a quiz. There is no multiple choice and nothing to recognise: you are put in a situation and have to act in it, using what the lessons taught. Each is gated on mastery of the lessons it depends on, pays XP per stage, and explains what went wrong rather than marking it wrong.

| Trial | School | What you actually do |
|---|---|---|
| **The Workbench of 1800** | 0 · Origins | Six objectives in the order history met them — detect charge, store it, make it last, do chemistry with it, link it to magnetism, run it backwards. Choose apparatus from a period inventory; wrong choices are explained, usually with the name of someone who tried exactly that. |
| **The Capacitor Bench** | I · Physics | Three design briefs — choose a dielectric and geometry to meet capacitance, voltage, energy and temperature requirements, with real breakdown margins and bias derating. |
| **Power-Factor Contracts** | II · Circuits | Three sites to compensate: bank size, fixed or automatic switching, step size and detuning. Passing needs the power factor by day, no leading at night, the transformer within rating and no resonance near a drive harmonic. |
| **The Circuit Forge** | II · Circuits | Four contracts, each a specification rather than a question. Pick real E12 components and meet the target within tolerance, inside every part's rating, across the supply range you are given. A design that hits the number and cooks a resistor is rejected. |
| **Fault Hunt** | VII · Power systems | A radial feeder with a fault and a limited number of probes. Commit to a diagnosis — what and where. The skill being tested is choosing the measurement that separates the hypotheses, not taking measurements. |

The fifth call-out in Fault Hunt is the one the first four exist to set up: low end-of-feeder voltage with two possible causes, two probes, and only the *current* can tell them apart.

## The campaign layer

The curriculum is framed as an expedition rather than a syllabus, without becoming a cartoon.

- **Chapter prologues** open each school with what is at stake and what you will be able to do by the end.
- **In-world framing** on lessons that carry a story — a line of narration before the material begins.
- **Page transitions and scroll reveals**, so moving through the curriculum feels like moving rather than loading.
- **XP toasts** when work is recorded, and a held **rank-up moment** when a threshold is crossed.
- **Trials embedded at the point of need**, at the end of the lesson whose material they test.
- **A next-step card** at the end of every lesson: what remains to master it, any trial it has just opened, and the next written lesson on the road — with what still blocks it.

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

The curriculum map and the written content are deliberately separate, so a lesson can be written without touching the structure. See [`docs/AUTHORING.md`](docs/AUTHORING.md) for the full guide — in short, add one file under `src/curriculum/lessons/` and run `npm run content`: the validator checks it (stages, LaTeX, cross-references, quiz integrity) and it goes live in the place the catalogue already holds for it.

## Architecture

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Briefly: React 18 + TypeScript (strict) + Vite, KaTeX for mathematics, hand-written CSS with design tokens, no UI framework, no state library. Every page, simulation, trial and lesson body is lazy-loaded; an installable PWA with a build-generated service worker makes the whole academy available offline.

## Accuracy

Historical claims are limited to what is well established, and attributions are given to the people who did the work — including the ones who did it first and did not publish. Where a lesson simplifies, it says so in a Rigour or Limitation note. Where a simulation uses a model rather than exact physics, the interface labels it.

## Licence

MIT — see [`LICENSE`](LICENSE).
