import type { WrittenLesson } from './index'

export const adv06: WrittenLesson = {
  id: 'adv-06',
  sections: [
    {
      stage: 'history',
      title: 'Averaging away the switching',
      blocks: [
        { kind: 'prose', text: `Switching converters are hard to analyse: their circuits change topology tens of thousands of times a second. In 1976 **R. D. Middlebrook and Slobodan Ćuk** at Caltech published **state-space averaging**: weight each switched topology's equations by the fraction of time it is active, and the switching disappears, leaving a continuous model valid at frequencies well below switching. Linearised, it gave the control-to-output transfer functions that converter control design still uses ([[pe-11|control loops]]). **Vatché Vorpérian** (1990) proposed the averaged switch model, and later work extended averaging to discontinuous conduction and to three-phase converters in rotating frames.

For power systems, two traditions grew apart. **Electromagnetic-transient** (EMT) programs, from Dommel's EMTP of 1969 onwards, resolve instantaneous waveforms with microsecond steps ([[adv-03|numerical methods]]). **Phasor-domain** (RMS) stability programs, developed through the 1960s and 70s for transient stability (e.g. PTI's PSS/E, first released in 1976), assume the network is always at fundamental-frequency quasi-steady state and integrate only machine and control dynamics, with steps of milliseconds — making continent-scale studies feasible.

Converter-dominated grids blurred the boundary. Inverter controls act in milliseconds, faster than phasor models assume, and studies of weak grids and inverter interactions increasingly need EMT models of large networks — driving **hybrid** EMT–phasor simulation, **co-simulation** through standards such as the **Functional Mock-up Interface** (FMI, 2010), and **real-time** simulators for hardware-in-the-loop testing.` },
      ],
    },
    {
      stage: 'need',
      title: 'The right model for the question',
      blocks: [
        { kind: 'prose', text: `There is no single "accurate" model of an electrical system — only models accurate *for a purpose*:

- **Device losses and EMI** need switched models with real device characteristics, nanosecond resolution.
- **Converter control design** needs averaged, linearised models.
- **Fault transients, protection, switching surges** need EMT models of the network.
- **Grid stability over seconds** across a region needs phasor models with thousands of buses.
- **Annual energy yield** needs a quasi-static model run hour by hour.

Using a too-detailed model wastes time and hides insight; a too-simple one misses the phenomenon. And any model, however detailed, is credible only once it has been **validated** against measurements. This lesson maps the choices and the validation practices.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'A hierarchy of models',
      blocks: [
        { kind: 'prose', text: `**Time scales.** Semiconductor switching: ns–µs. PWM periods: 10–100 µs. Filters and current loops: 0.1–10 ms. Fundamental cycle: 20 ms. Electromechanical swings: 0.1–10 s. Thermal and energy management: minutes to years.

**Converter models, from detailed to simple:**

1. **Device-level** (SPICE): semiconductor physics, parasitics — for switching transients, losses, EMI.
2. **Switched (ideal-switch) models:** switches as ideal or resistive; correct ripple and harmonics; step ≪ switching period.
3. **Averaged models:** switches replaced by controlled sources driven by the duty cycle; no ripple, correct low-frequency dynamics; steps up to tens of µs.
4. **Linearised small-signal models:** transfer functions for control design.
5. **Quasi-static/efficiency maps:** for energy studies.

**Network models:**

- **EMT:** instantaneous three-phase waveforms, distributed lines, saturation; steps 1–50 µs.
- **Phasor (RMS):** positive-sequence (or three-phase) phasors at fundamental frequency; network algebraic; steps of a few milliseconds; misses DC offsets, harmonics and fast control interactions.
- **Quasi-static time series:** a sequence of load flows (e.g. hourly) for planning and hosting capacity ([[ps-12|DG integration]]).

**Co-simulation** couples models in different tools or domains (e.g. a power network and a communication network, or an EMT region inside a phasor network), exchanging variables at communication steps. **Hardware-in-the-loop** runs a model in real time against a physical controller.

**Validation:** comparing simulation with measurements, using metrics (errors in key quantities, waveform RMSE, frequency responses) and acceptance criteria set in advance.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Maps at different scales',
      blocks: [
        { kind: 'prose', text: `Models are maps. A street map is useless for planning a flight; a world map useless for finding a door. A switched converter model is the street map — every PWM pulse visible; an averaged model the city map — main roads, no potholes; a phasor model of a national grid the country map — cities as dots.

Averaging works because the converter's filters are slow compared with switching: the inductor current only "sees" the average voltage across many pulses. As long as you ask about frequencies well below the switching frequency (as a rule, below a tenth of it), the averaged map is as good as the street map, and a hundred times faster to read.

Phasor models assume every voltage is a smoothly varying sinusoid. When something happens faster than a cycle — the DC offset of a fault current, an inverter's fast current limit, a harmonic resonance — the phasor map simply does not show it.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What each simplification throws away',
      blocks: [
        { kind: 'prose', text: `**Averaging** removes ripple and switching harmonics; with the duty cycle as a continuous input, it captures the converter's low-frequency poles and zeros, including the right-half-plane zero of boost-derived converters ([[pe-04|boost]]). It misses sideband effects near the switching frequency and the PWM's sampling delay unless added explicitly.

**Ideal switches** ignore switching losses, voltage overshoot from stray inductance and dv/dt-driven EMI; good for waveforms, poor for losses and stresses.

**Phasor models** assume fundamental-frequency quasi-steady state: they cannot represent DC offsets, harmonics, sub-synchronous resonance, switching surges or the fast inner loops of converters. Their converter models are simplified ("generic" models) and validated only over limited conditions.

**EMT models** carry everything but are slow; large networks are reduced to equivalents (Thevenin or frequency-dependent network equivalents) outside the area of interest.

**Co-simulation** introduces a communication delay; large exchange steps can create numerical instability — the coupled system is only as good as its interface.

**Validation evidence.** Agreement in one test does not establish validity elsewhere: models are validated over a defined range of conditions, with explicit quantities and tolerances (grid codes specify such model validation for generators). Discrepancies must be explained, not tuned away silently.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Model relations',
      blocks: [
        { kind: 'equation',
          tex: '\\dot{\\bar x} = [dA_1 + (1-d)A_2]\\bar x + [dB_1 + (1-d)B_2]\\,u',
          name: 'State-space averaging (Middlebrook–Ćuk)',
          meaning: `Topology 1 active for fraction $d$ of each period, topology 2 for $1 - d$. Valid for frequencies well below switching.`,
          symbols: [{ sym: 'd', desc: 'duty cycle', unit: '—' }] },
        { kind: 'equation',
          tex: 'G_{vd}(s) = \\frac{\\hat v_o}{\\hat d} = \\frac{V_{in}}{LCs^2 + \\frac{L}{R}s + 1}',
          name: 'Buck control-to-output transfer function',
          meaning: `From the linearised averaged model; resonant at $f_0 = 1/(2\\pi\\sqrt{LC})$ with $Q = R\\sqrt{C/L}$.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{NRMSE} = \\frac{1}{x_{ref}}\\sqrt{\\frac1N\\sum_{k=1}^N(x_{sim,k} - x_{meas,k})^2}',
          name: 'Normalised RMS error',
          meaning: `A common waveform-validation metric; together with errors in key features (peaks, settling, steady state).`,
          symbols: [{ sym: 'x_{ref}', desc: 'normalising value (e.g. rated)', unit: '—' }] },
        { kind: 'equation',
          tex: 'i_p = \\kappa\\sqrt2\\,I_{rms} \\quad \\text{(EMT)} \\qquad \\text{vs} \\qquad \\sqrt2\\,I_{rms} \\quad \\text{(phasor)}',
          name: 'What phasor models miss: the fault DC offset',
          meaning: `Phasor simulation gives symmetrical RMS currents; peak currents with DC offset need EMT or a correction factor κ ([[ps-07|short circuits]]).`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Averaging a buck converter',
      blocks: [
        { kind: 'example',
          title: 'What the averaged model keeps and loses',
          given: `A buck converter (as in the converter bench): 48 V to 12 V, $D = 0.25$, $L = 30\\ \\mu$H, $C = 100\\ \\mu$F, 100 kHz, load 1.2 Ω.`,
          find: `The inductor ripple (switched model only); the resonant frequency and Q of the averaged model; the frequency range where the averaged model is trustworthy; the speed-up from averaging.`,
          steps: [
            { text: `**Ripple** (lost by averaging):`, tex: '\\Delta I_L = \\frac{(V_{in} - V_o)D}{Lf} = \\frac{36 \\times 0.25}{30\\times10^{-6} \\times 10^5} = 3.0\\ \\text{A}' },
            { text: `**Averaged model resonance:**`, tex: 'f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = 2.91\\ \\text{kHz}, \\qquad Q = R\\sqrt{C/L} = 2.19' },
            { text: `**Validity:** dynamics up to about $f_{sw}/10 = 10$ kHz are represented well; the 2.9 kHz resonance and a control loop crossing over at 5–10 kHz can be designed with it.` },
            { text: `**Speed:** a switched model needs ~0.1 µs steps (100 per period); the averaged model, ~5–10 µs (limited by the 2.9 kHz resonance): a 50–100-fold reduction in steps.` },
          ],
          answer: `The switched model shows a 3 A peak-to-peak inductor ripple (and 37.5 mV output ripple) that the averaged model omits; the averaged model correctly reproduces the 2.9 kHz LC resonance with Q ≈ 2.2 and all dynamics up to about 10 kHz, at one-fiftieth to one-hundredth of the computational cost.`,
          check: `Average inductor current is 10 A, so ripple is 30 % of average — important for core losses and peak current ratings, which must come from the switched model. A sensible workflow uses both: averaged for control design and system studies, switched for component stresses — and checks that their averages agree.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Choosing models in practice',
      blocks: [
        { kind: 'prose', text: `**Converter design:** switched model for ripple, stresses and losses; averaged and small-signal models for control ([[pe-11|control loops]]).

**Grid connection studies:** phasor models for steady-state and stability; EMT for weak grids, fault ride-through details, harmonics and control interactions ([[pe-12|grid-connected converters]]).

**Protection:** EMT for relay testing with realistic waveforms, CT saturation and DC offset ([[ps-08|protection]]).

**Microgrids and hybrid AC/DC systems:** averaged converter models for control and stability, switched models for fault behaviour on DC buses, EMT for protection and fault-diagnosis datasets ([[ren-09|microgrid control]], [[adv-07|fault diagnosis]]).

**Railway traction networks:** multi-train simulations (quasi-static), EMT for harmonics and resonance.

**Real-time HIL:** averaged or simplified switched models fitting within fixed real-time steps.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Good simulation practice',
      blocks: [
        { kind: 'prose', text: `**Start from the question,** list the phenomena it involves and their time scales, and pick the simplest model that contains them.

**Cross-check model levels:** averaged versus switched, phasor versus EMT, at a few operating points.

**Validate against measurements** with pre-defined metrics and tolerances; document conditions and discrepancies.

**Keep model scope visible:** document what each model can and cannot represent.

**For co-simulation,** choose communication steps small relative to the fastest coupled dynamics and test sensitivity to them.

**For machine-learning datasets,** make sure the model level contains the features the classifier will rely on — a phasor model cannot produce realistic transient signatures ([[adv-08|machine learning]]).` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where models break',
      blocks: [
        { kind: 'prose', text: `**Vendor black boxes:** real inverter controls are proprietary; generic models may not reproduce actual behaviour, especially under faults.

**Parameter uncertainty:** cable and line parameters, load composition and grid impedance are rarely known precisely.

**Wide-band phenomena:** interactions spanning switching harmonics to electromechanical modes need models valid across all of them — expensive.

**Validation data are scarce:** measurements of rare events (faults, islanding) on real systems are limited.

**Computational limits:** EMT studies of whole national grids remain at the edge of feasibility.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a6q1', type: 'mcq',
      prompt: `What does an averaged converter model omit?`,
      choices: [
        { text: `Switching ripple and harmonics near the switching frequency`, correct: true, why: 'Correct.' },
        { text: `The LC filter resonance`, why: 'It keeps the resonance.' },
        { text: `The DC operating point`, why: 'It keeps it.' },
        { text: `The effect of the duty cycle`, why: 'Duty is its input.' },
      ],
      solution: `Averaging replaces the switched waveform by its moving average over one period; dynamics well below the switching frequency are kept, the ripple and switching harmonics are lost.`,
    },
    {
      id: 'a6q2', type: 'numeric',
      prompt: `A buck converter has L = 47 µH and C = 220 µF. What is the resonant frequency of its averaged model, in hertz?`,
      answer: 1564, unit: 'Hz', tolerance: 0.01,
      solution: `$$f_0 = \\frac{1}{2\\pi\\sqrt{47\\times10^{-6} \\times 220\\times10^{-6}}} = \\frac{1}{2\\pi \\times 1.017\\times10^{-4}} = 1565\\ \\text{Hz}$$`,
      hint: `$1/(2\\pi\\sqrt{LC})$.`,
    },
    {
      id: 'a6q3', type: 'mcq',
      prompt: `Which phenomenon can a fundamental-frequency phasor (RMS) simulation NOT represent?`,
      choices: [
        { text: `The DC offset of a fault current`, correct: true, why: 'Correct; it is not a fundamental-frequency phasor.' },
        { text: `Generator rotor angle swings`, why: 'That is what RMS stability programs are built for.' },
        { text: `Voltage drop on a feeder`, why: 'Phasor models handle it.' },
        { text: `Steady-state power flow`, why: 'Phasor models handle it.' },
      ],
      solution: `Phasor models describe quantities as slowly varying fundamental-frequency phasors. The decaying DC component of fault current, harmonics and switching transients lie outside that representation; EMT models capture them.`,
    },
    {
      id: 'a6q4', type: 'mcq',
      prompt: `Who introduced state-space averaging for switching converters, in 1976?`,
      choices: [
        { text: `Middlebrook and Ćuk`, correct: true, why: 'Correct, at Caltech.' },
        { text: `Dommel`, why: 'Dommel introduced EMTP methods in 1969.' },
        { text: `Moler and Little`, why: 'MATLAB and MathWorks.' },
        { text: `Fortescue`, why: 'Symmetrical components, 1918.' },
      ],
      solution: `R. D. Middlebrook and Slobodan Ćuk's 1976 paper "A general unified approach to modelling switching-converter power stages" introduced state-space averaging.`,
    },
    {
      id: 'a6q5', type: 'mcq',
      prompt: `What is the main risk in co-simulation?`,
      choices: [
        { text: `Delays and errors at the interface between models, which can cause inaccuracy or numerical instability if the communication step is too large`, correct: true, why: 'Correct.' },
        { text: `It always requires real-time hardware`, why: 'Not necessarily.' },
        { text: `It cannot couple different tools`, why: 'That is its purpose.' },
        { text: `It removes the need for validation`, why: 'Never.' },
      ],
      solution: `Each model sees the other's outputs only at communication steps; between them, values are held or extrapolated. For tightly coupled fast dynamics this delay distorts or destabilises the combined result.`,
    },
  ],

  problems: [
    {
      id: 'a6p1', level: 1,
      statement: `For the buck converter of the worked example, find the output voltage ripple (ideal capacitor) and express it as a percentage of the output. Which model level do you need to compute it?`,
      solution: `$$\\Delta V_o = \\frac{\\Delta I_L}{8fC} = \\frac{3.0}{8 \\times 10^5 \\times 10^{-4}} = 37.5\\ \\text{mV}$$

That is 0.31 % of 12 V. Ripple exists only in the switched model (or by this analytical formula derived from it); the averaged model shows a flat 12 V.`,
      answer: `37.5 mV (0.31 %), from the switched model.`,
    },
    {
      id: 'a6p2', level: 2,
      statement: `A phasor-domain study reports a symmetrical fault current of 4.37 kA RMS at a 132 kV bus with X/R = 14. A circuit breaker's making capacity is rated at 10 kA peak. Does the phasor result show any problem? What does an EMT study (or the IEC κ factor) reveal?`,
      solution: `**Phasor view:** peak of the symmetrical waveform $\\sqrt2 \\times 4.37 = 6.18$ kA, comfortably below 10 kA.

**EMT view:** the first peak with full DC offset: $\\kappa = 1.811$ for X/R = 14 ([[ps-07|short circuits]]):

$$i_p = 1.811 \\times \\sqrt2 \\times 4.37 = 11.2\\ \\text{kA} > 10\\ \\text{kA}$$

The breaker's making capacity is exceeded. A phasor model, by construction, cannot see the DC offset — the right model (or a standard correction) changes the conclusion.`,
      answer: `Phasor peak 6.2 kA looks safe; with the DC offset the first peak is 11.2 kA, exceeding the 10 kA making rating.`,
    },
    {
      id: 'a6p3', level: 3,
      statement: `A grid-forming inverter model is to be validated against laboratory measurements of a 0.5 pu load step. Measured and simulated frequency at four instants (pu): measured 1.000, 0.980, 1.030, 0.970; simulated 1.010, 0.990, 1.000, 0.990. Compute the RMS error. Propose a validation protocol: which quantities, which metrics, what acceptance limits, and what to do if the model fails.`,
      solution: `**Errors:** 0.010, 0.010, −0.030, 0.020 pu. RMS $= \\sqrt{(10^{-4} + 10^{-4} + 9\\times10^{-4} + 4\\times10^{-4})/4} = \\sqrt{3.75\\times10^{-4}} = 0.0194$ pu ≈ 1.9 % (≈ 0.97 Hz at 50 Hz).

Four samples are far too few — a real comparison uses the full waveform time-aligned at the step.

**Protocol.**

- **Quantities:** active and reactive power, frequency, voltage, current at the terminals; derived features (frequency nadir, RoCoF, settling time, current-limit activation).
- **Tests:** load steps of several sizes, grid-connected and islanded, faults if possible.
- **Metrics:** errors in features (e.g. nadir within 0.1 Hz, settling time within 20 %), waveform NRMSE over defined windows (transient and steady state, as grid-code validation methods do).
- **Acceptance limits:** agreed before testing.
- **Failure:** investigate physics first (missing current limits, measurement filters, delays, DC-link dynamics), correct the model structure, re-identify parameters on one dataset, **re-validate on another** — never tune on the validation data itself.`,
      answer: `RMS error ≈ 0.019 pu on these points; validate on full aligned waveforms with predefined feature and NRMSE limits over several tests, and fix failures by improving model structure, using separate data for tuning and validation.`,
    },
  ],
}
