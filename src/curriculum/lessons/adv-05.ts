import type { WrittenLesson } from './index'

export const adv05: WrittenLesson = {
  id: 'adv-05',
  sections: [
    {
      stage: 'history',
      title: 'From a matrix calculator to model-based design',
      blocks: [
        { kind: 'prose', text: `In the late 1970s **Cleve Moler**, a numerical analyst at the University of New Mexico, wrote **MATLAB** ("matrix laboratory") so that his students could use the LINPACK and EISPACK linear-algebra libraries without writing Fortran. Engineers at Stanford and elsewhere picked it up for control. In 1984 **Jack Little**, **Steve Bangert** and Moler founded **MathWorks** and rewrote MATLAB in C, with toolboxes — control systems among the first — following.

Block-diagram simulation descended from analogue computers, on which engineers patched integrators and summers together. MathWorks released **SIMULAB** in 1990, renamed **Simulink** in 1992: the same block-diagram thinking, solved by numerical integrators ([[adv-03|numerical methods]]). Power-electronics and power-system blocksets followed — Hydro-Québec's **SimPowerSystems** (now Simscape Electrical's Specialized Power Systems) in the late 1990s, and the physical-modelling **Simscape** language in 2007.

From the 2000s, automotive and aerospace firms adopted **model-based design**: the model is the specification, is tested in simulation, and automatically generates the embedded code that runs on the controller. The V-model of model-, software-, processor- and hardware-in-the-loop testing became standard practice, alongside open alternatives such as Python with SciPy, Julia, Modelica-based tools and PLECS for power electronics.` },
      ],
    },
    {
      stage: 'need',
      title: 'A model you can trust and reuse',
      blocks: [
        { kind: 'prose', text: `Many projects in this field — a PV system with MPPT, a grid inverter, a microgrid controller, a fault-diagnosis study — are built in MATLAB and Simulink. A model is useful only if:

- it represents the system at the right level of detail for the question asked ([[adv-06|simulation]]);
- its numerical results are correct, not artefacts of solver settings ([[adv-03|numerical methods]]);
- it is validated against analytical results and measurements;
- others (and you, months later) can understand, rerun and extend it;
- its data — parameters, results, generated datasets for machine learning — are traceable.

Good workflow habits cost little at the start and save weeks at the end, when a reviewer asks why a result changed or a thesis chapter must be reproduced.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The workflow, step by step',
      blocks: [
        { kind: 'prose', text: `**1. Define the question.** What must the model predict, to what accuracy, over what time scale? That decides averaged versus switched models, EMT versus phasor ([[adv-06|simulation]]).

**2. Separate data from model.** Parameters in a script or data dictionary, not typed into blocks; units recorded; one source of truth.

**3. Build hierarchically.** Subsystems that mirror physical components (PV array, DC–DC, inverter, filter, grid, controller), with clear interfaces and signal names. Masked subsystems or libraries for reusable parts; referenced models for large projects.

**4. Choose the solver deliberately.**

- Continuous physical networks with switching: a stiff variable-step solver (ode23tb, ode15s) with zero-crossing detection, or a fixed-step discrete solver (powergui "Discrete") with a sample time well below the switching period.
- Controllers: discrete blocks with their real sample time, as they will run on the processor.
- Set relative and absolute tolerances relative to the signals' magnitudes.

**5. Verify components individually** against hand calculations: a filter's resonance, a converter's average output, a fault current.

**6. Validate the whole** against measurements or trusted references.

**7. Automate.** Run scenarios from scripts (parameter sweeps, Monte Carlo, fault cases), log only needed signals, and save results with the parameters and solver settings that produced them.

**8. Version-control everything** (Git with Simulink project files), and test regressions when changing the model.

**9. Move to code** when appropriate: model-in-the-loop → software-in-the-loop → processor-in-the-loop → hardware-in-the-loop with a real-time simulator.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A laboratory notebook that runs',
      blocks: [
        { kind: 'prose', text: `Treat a simulation model as a laboratory experiment that can be repeated perfectly — if, and only if, everything that affects the result is recorded. A Simulink diagram with magic numbers in blocks, run once with whatever solver was the default, is like a lab result with no record of the equipment or settings: impossible to trust or reproduce.

A good model reads like a clear circuit diagram with a parameter sheet attached; a good script reads like a test procedure. When a result surprises you, the first question is "is this physics or numerics?" — answered by changing the step or tolerance and seeing whether the surprise survives. The second is "is this my model or the system?" — answered by comparing with something independent.

Datasets generated by simulation for training machine-learning models deserve the same care: their labels, parameter ranges and noise are part of the experiment, and a classifier is only as good as the simulations behind it ([[adv-08|machine learning]]).` },
      ],
    },
    {
      stage: 'physics',
      title: 'Sample times, tolerances and quantisation',
      blocks: [
        { kind: 'prose', text: `**Discrete sample time for switched models.** With a fixed-step discrete solver, the switching instants are quantised to the step $T_s$. A PWM edge can be off by up to $T_s$, causing a duty-cycle error of up to $T_s/T_{sw}$ per edge. For 1 % resolution, $T_s \\le T_{sw}/100$.

**Tolerances.** Variable-step solvers control the local error to $\\max(\\text{RelTol}\\cdot|x|, \\text{AbsTol})$. A relative tolerance of $10^{-3}$ on a 400 V bus is 0.4 V; a millivolt-level signal in the same model needs an appropriate absolute tolerance.

**Algebraic loops** (a block's output depending instantaneously on its input around a loop) slow simulation and can fail to converge; break them with a physically justified delay or restructure.

**Controller realism.** Real controllers sample, compute and update PWM with delays (often 1–1.5 sample periods); ADCs quantise; signals saturate. A controller that works only in continuous time with infinite resolution may fail on hardware. An ADC with $N$ bits over a range $V_{FS}$ has resolution $V_{FS}/2^N$.

**Fixed-point arithmetic** on low-cost microcontrollers adds rounding and overflow; Simulink's fixed-point tools simulate it.

**Initialisation.** Starting a converter model from zero causes long start-up transients; initialise states at steady state (or run to steady state once and save it) to shorten runs and avoid spurious events.

**Data volume.** Logging every signal at every microsecond step fills memory quickly; decimate, log selectively, or log at the controller rate.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Workflow relations',
      blocks: [
        { kind: 'equation',
          tex: 'T_s \\le \\frac{T_{sw}}{N_{res}}',
          name: 'Fixed-step size for switched models',
          meaning: `For duty-cycle resolution $1/N_{res}$ (e.g. 100 for 1 %), the step must be at most $T_{sw}/N_{res}$.`,
          symbols: [{ sym: 'T_{sw}', desc: 'switching period', unit: 's' }] },
        { kind: 'equation',
          tex: '|e_{local}| \\le \\max(\\text{RelTol}\\cdot|x|,\\ \\text{AbsTol})',
          name: 'Variable-step error control',
          meaning: `Tolerances must match the magnitudes of the smallest meaningful signals.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'q = \\frac{V_{FS}}{2^N}',
          name: 'ADC resolution',
          meaning: `Quantisation step of an N-bit converter over full-scale range $V_{FS}$ (referred to the measured quantity through the sensor gain).`,
          symbols: [{ sym: 'N', desc: 'number of bits', unit: '—' }] },
        { kind: 'equation',
          tex: 'M = N_{sig}\\,\\frac{T_{sim}}{T_{log}}\\,b',
          name: 'Logged data size',
          meaning: `Signals × samples × bytes per sample (8 for double).`,
          symbols: [{ sym: 'b', desc: 'bytes per sample', unit: 'B' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Setting up a 100 kHz converter model',
      blocks: [
        { kind: 'example',
          title: 'Step size, data volume and measurement resolution',
          given: `A grid-tied PV inverter model with a 100 kHz DC–DC stage and a 10 kHz inverter; 0.5 s must be simulated with a fixed-step discrete solver. 20 signals are logged as doubles. The DC-link voltage (0–500 V) is measured by a 12-bit ADC through a sensor scaled to 0–3.3 V.`,
          find: `The step for 1 % duty resolution of the fastest converter; the number of steps; the logged data size if every step is logged, and if logging at 100 kHz; the DC-link measurement resolution.`,
          steps: [
            { text: `**Step:**`, tex: 'T_s = \\frac{10\\ \\mu\\text{s}}{100} = 0.1\\ \\mu\\text{s}' },
            { text: `**Steps:**`, tex: '\\frac{0.5}{10^{-7}} = 5\\times10^6' },
            { text: `**Logging every step:**`, tex: '20 \\times 5\\times10^6 \\times 8\\ \\text{B} = 800\\ \\text{MB}' },
            { text: `**Logging at 100 kHz** (decimation 100):`, tex: '20 \\times 5\\times10^4 \\times 8 = 8\\ \\text{MB}' },
            { text: `**ADC resolution:**`, tex: 'q = \\frac{500\\ \\text{V}}{4096} = 0.122\\ \\text{V}' },
          ],
          answer: `A 0.1 µs step gives 5 million steps for 0.5 s; logging everything would take 800 MB, logging at the switching rate 8 MB. The DC-link voltage is measured in steps of 0.12 V (0.03 % of 400 V) — fine for control, but the controller model should include it.`,
          check: `If only the average behaviour of the DC–DC stage matters (MPPT, DC-link control), replacing it with an averaged model allows a 10 µs step: 50 000 steps instead of 5 million ([[adv-06|averaged models]]). A switched model would then be kept only for studies of ripple, losses and EMI.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Typical workflows',
      blocks: [
        { kind: 'prose', text: `**Converter design:** averaged model for control design (linearise with Simulink Control Design, check margins), switched model for ripple and losses, then code generation for the DSP ([[pe-11|control loops]]).

**PV and battery systems:** MPPT algorithm development on a single-diode PV model ([[ren-04|MPPT]]), battery equivalent-circuit models with parameter estimation ([[ren-06|batteries]]).

**Microgrid studies:** grid-forming and grid-following controls, islanding and fault scenarios ([[ren-09|microgrid control]]).

**Fault-diagnosis research:** scripted generation of thousands of fault scenarios (type, location, resistance, inception angle, load and irradiance), labelled datasets exported for training classifiers ([[adv-07|fault diagnosis]], [[adv-08|machine learning]]).

**Hardware-in-the-loop:** compiled models on real-time targets testing physical controllers.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Habits that keep models trustworthy',
      blocks: [
        { kind: 'prose', text: `**One parameter script** (or data dictionary), with units and sources, loaded by the model.

**No magic numbers** in blocks; named variables instead.

**Name signals and subsystems** for what they physically are.

**Record solver, step and tolerance** with every saved result; save the Git commit hash too.

**Verify, then validate:** component checks against hand calculations; whole-system comparison with measurements or literature.

**Run a step-size or tolerance study** for every new type of study.

**Script scenarios** rather than clicking; make every figure regenerable from a script.

**Separate generated data** (datasets, results) from source (models, scripts), and document how datasets were generated, including random seeds.

**Review models** with a colleague: a second pair of eyes finds sign errors and wrong units fast.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What tools cannot guarantee',
      blocks: [
        { kind: 'prose', text: `**A smooth simulation is not a correct one.** Wrong parameters or missing physics produce clean, wrong curves.

**Library blocks have assumptions** (ideal switches, simplified devices, default parameters) that must be read and checked.

**Licences and versions:** models may not open or behave identically in other versions; proprietary tools limit sharing and reproducibility — export key results and consider open formats (FMI) for exchange.

**Simulation-generated datasets** inherit every modelling simplification; classifiers trained on them may not transfer to real measurements without validation.

**Speed:** detailed models of large systems can be prohibitively slow, forcing simplifications that must be justified.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a5q1', type: 'numeric',
      prompt: `A converter switches at 20 kHz. What maximum fixed step, in microseconds, gives 0.5 % duty-cycle resolution?`,
      answer: 0.25, unit: 'µs', tolerance: 0.01,
      solution: `$T_{sw} = 50\\ \\mu$s; 0.5 % resolution → 200 steps per period; $T_s = 50/200 = 0.25\\ \\mu$s.`,
      hint: `T_sw / N_res.`,
    },
    {
      id: 'a5q2', type: 'numeric',
      prompt: `What is the resolution, in amperes, of a 12-bit ADC measuring a current sensor whose full scale is ±50 A (100 A span)?`,
      answer: 0.0244, unit: 'A', tolerance: 0.01,
      solution: `$$q = \\frac{100}{4096} = 0.0244\\ \\text{A}$$`,
      hint: `Span / 2^N.`,
    },
    {
      id: 'a5q3', type: 'mcq',
      prompt: `A simulation shows an unexpected oscillation. What is the first check?`,
      choices: [
        { text: `Change the step size or tolerances and see whether the oscillation persists — to separate physics from numerics`, correct: true, why: 'Correct.' },
        { text: `Publish the result`, why: 'Not before checking.' },
        { text: `Increase the plot resolution`, why: 'Does not test the cause.' },
        { text: `Switch to a different computer`, why: 'Results should not depend on the machine.' },
      ],
      solution: `Numerical artefacts change with step size and method; physical oscillations converge to a fixed frequency and amplitude as the step shrinks. Only then is it worth investigating the model physics.`,
    },
    {
      id: 'a5q4', type: 'mcq',
      prompt: `Why should controller blocks in a Simulink model use discrete blocks at the real sample time?`,
      choices: [
        { text: `Because the embedded controller samples, computes and updates with delays that affect stability and performance`, correct: true, why: 'Correct.' },
        { text: `Because continuous blocks are slower`, why: 'Not the main reason.' },
        { text: `Because Simulink forbids continuous controllers`, why: 'It allows them.' },
        { text: `To save memory`, why: 'Not the purpose.' },
      ],
      solution: `Sampling and computation delays reduce phase margin; a controller designed and simulated in continuous time may oscillate on hardware. Modelling it discretely — including delays, quantisation and saturation — catches this before deployment, and the same blocks generate the code.`,
    },
    {
      id: 'a5q5', type: 'mcq',
      prompt: `Who created the original MATLAB in the late 1970s?`,
      choices: [
        { text: `Cleve Moler`, correct: true, why: 'Correct, to give students easy access to LINPACK and EISPACK.' },
        { text: `Hermann Dommel`, why: 'Dommel developed EMTP methods.' },
        { text: `Laurence Nagel`, why: 'Nagel developed SPICE.' },
        { text: `Rudolf Kálmán`, why: 'Kálmán developed state-space control and estimation.' },
      ],
      solution: `Moler wrote MATLAB in Fortran as a teaching tool; with Jack Little and Steve Bangert he founded MathWorks in 1984.`,
    },
  ],

  problems: [
    {
      id: 'a5p1', level: 1,
      statement: `A model logs 30 signals at a fixed step of 1 µs for 2 s, as doubles. How much memory does that take? Propose a logging strategy that keeps the essential information for analysing a 50 Hz grid fault.`,
      solution: `Samples per signal: $2/10^{-6} = 2\\times10^6$. Memory: $30 \\times 2\\times10^6 \\times 8 = 480$ MB.

**Strategy:** log at 10 kHz (200 samples per 50 Hz cycle — ample for fault waveforms and harmonics up to the 50th), giving $30 \\times 20\\,000 \\times 8 = 4.8$ MB; log only the signals needed (phase voltages and currents at key points, controller states); record at full rate only in a short window around the fault if switching detail matters.`,
      answer: `480 MB; logging at 10 kHz cuts it to about 4.8 MB while keeping fault waveforms intact.`,
    },
    {
      id: 'a5p2', level: 2,
      statement: `A variable-step simulation of a 400 V, 50 A inverter uses RelTol = 10⁻³ and AbsTol = 10⁻⁶ (defaults). It also models a 10 mV sensor offset. What error does the relative tolerance allow on the DC bus and on the offset signal? Is the offset resolved? What would you change?`,
      solution: `**DC bus:** $10^{-3} \\times 400 = 0.4$ V allowed local error. **Current:** $10^{-3} \\times 50 = 50$ mA.

**Offset signal:** $\\max(10^{-3} \\times 0.01,\\ 10^{-6}) = 10^{-5}$ V — fine on its own. But where the offset adds to a large signal (e.g. a 3 V sensor output), the error allowed is $3\\times10^{-3}$ V, a third of the offset: the solver may not resolve the offset's effect accurately.

**Change:** tighten RelTol to $10^{-5}$ for studies where small offsets matter (e.g. DC injection, integrator drift, fault-detection residuals), or model the offset's effect analytically; then confirm by halving the tolerance again that results do not change.`,
      answer: `0.4 V on the bus, 50 mA on currents; small effects riding on large signals may be under-resolved; tighten RelTol (e.g. 10⁻⁵) and check convergence.`,
    },
    {
      id: 'a5p3', level: 3,
      statement: `You must generate a dataset of 5000 simulated faults in a hybrid AC/DC microgrid to train a classifier. Write a plan covering parameter sampling, simulation settings, labelling, storage and validation, so that the dataset is reproducible and the classifier's results are credible.`,
      solution: `**Parameter sampling.** Define ranges for fault type (AC: LG, LL, LLG, LLL; DC: pole–pole, pole–ground), location, fault resistance (e.g. 0.01–100 Ω, log-uniform), inception angle (0–360°), irradiance and load levels, operating mode (grid-connected/islanded). Use Latin hypercube or stratified sampling with a recorded random seed; include no-fault and normal switching events (load steps, capacitor switching) as negatives.

**Simulation settings.** Fixed solver and step (justified by a step-size study), identical for all runs; initialise from steady state; simulate a pre-fault window and a post-fault window long enough for protection and control responses.

**Labelling.** Store labels (type, location, resistance, inception time) from the scenario definition, not inferred from waveforms; mark the exact inception sample.

**Storage.** Save waveforms at a realistic sensor rate (e.g. the sampling rate of the intended relay or PMU, with anti-alias filtering), plus metadata (parameters, model version/Git hash, solver settings) in a structured format (HDF5/Parquet); keep source models and generation scripts under version control.

**Validation.** Add measurement noise, sensor bandwidth and quantisation; split train/validation/test by **scenario groups** (e.g. by location or operating condition) to avoid leakage between near-identical runs; hold out conditions not seen in training; where possible, test on laboratory or field measurements ([[adv-08|machine learning]]).`,
      answer: `Seeded stratified sampling over fault and operating parameters (with non-fault events), fixed and justified solver settings, labels from scenario definitions, realistic sampling and noise, versioned storage with metadata, and grouped splits plus tests on unseen conditions and real data.`,
    },
  ],
}
