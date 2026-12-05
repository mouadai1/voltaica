import type { WrittenLesson } from './index'

export const pe12: WrittenLesson = {
  id: 'pe-12',
  sections: [
    {
      stage: 'history',
      title: 'From followers to the backbone of the grid',
      blocks: [
        { kind: 'prose', text: `The mathematics that grid-connected converters run on is old. In 1929 **Robert H. Park** at General Electric transformed a synchronous machine's three phase quantities into a frame rotating with its rotor, where AC quantities became constants ([[mach-06|synchronous machines]]). In 1943 **Edith Clarke**, the first woman professionally employed as an electrical engineer in the United States, published the stationary two-axis (αβ) transformation in her textbook on power-system analysis. The phase-locked loop dates from **Henri de Bellescize**'s synchronous radio receiver of 1932.

For decades these served machine and network analysis. Then, from the 1990s, photovoltaic and wind inverters began feeding power into distribution networks, and they needed all three: a PLL to find the grid's phase, and Clarke and Park transforms so that grid currents could be controlled as DC quantities with simple PI controllers. Early rules treated them as nuisances to be disconnected at the first sign of trouble: the first **IEEE 1547** (2003) required distributed generators to trip quickly on abnormal voltage or frequency.

As their share grew, that rule became dangerous: a voltage dip from a single fault could disconnect gigawatts of solar and wind at once, turning a small disturbance into a blackout. From 2003, starting with German transmission operator E.ON Netz, grid codes required wind farms to **ride through** faults and to support the grid with reactive current during them. IEEE 1547-2018 brought similar requirements to distribution-connected inverters. And as synchronous machines retire, operators now ask for **grid-forming** inverters that set voltage and frequency themselves, providing the stabilising behaviour once supplied only by rotating generators ([[ps-10|stability]]).` },
      ],
    },
    {
      stage: 'need',
      title: 'Joining a system you cannot control',
      blocks: [
        { kind: 'prose', text: `A grid-connected inverter must inject current into a network whose voltage it does not set: it must know the grid's phase and frequency at every instant, produce a current of exactly the right magnitude and phase to deliver the commanded real and reactive power, keep that current clean (harmonic limits), and keep doing so through disturbances — voltage dips, phase jumps, frequency changes, distortion and changing network impedance.

It must also obey the grid's rules: support voltage with reactive power, reduce output when frequency rises, ride through faults, never energise a network that utility crews believe is dead (anti-islanding), and do all of this predictably, because the network operator plans around it.

This lesson assembles the pieces from the rest of the school — the three-phase bridge, modulation, control loops, filters — into a converter that can be trusted with a share of the grid.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Measure the grid, rotate with it, control in DC',
      blocks: [
        { kind: 'prose', text: `**Clarke transform.** Three balanced phase quantities sum to zero, so only two are independent. The Clarke transform maps them onto two perpendicular axes, α and β: a balanced three-phase set becomes a vector of constant length rotating at the grid frequency.

**Park transform.** Rotate the coordinate axes at the same speed as that vector. In this **dq frame**, aligned so that the d-axis points along the grid voltage, a balanced, steady grid voltage becomes a constant $v_d$ with $v_q = 0$. The inverter's current, too, becomes two constants: $i_d$, in phase with the voltage, carrying real power; $i_q$, at 90°, carrying reactive power.

**Phase-locked loop.** To do this the controller needs the grid voltage's angle. A **synchronous-reference-frame PLL** transforms the measured voltage with its own estimated angle, and uses a PI controller to drive the resulting $v_q$ to zero; when $v_q = 0$ its angle is locked to the grid's. Its bandwidth (tens of hertz) trades tracking speed against noise rejection.

**Current control in dq.** Two PI controllers regulate $i_d$ and $i_q$ to their references — constants in steady state, so the integrators give zero error. Their outputs, with decoupling terms for the cross-coupling caused by the filter inductance ($\\omega L$), are transformed back to three phases and passed to the PWM modulator ([[pe-07|modulation]]).

**Outer loops.** A DC-link voltage loop sets $i_d$ so that the power drawn from the PV array or battery is passed on; a reactive-power or AC-voltage loop sets $i_q$.

**The LCL filter.** An L–C–L filter between the bridge and the grid attenuates switching ripple at 60 dB/decade with much less inductance than a single inductor — but introduces a resonance that the control must damp.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Riding alongside a carousel',
      blocks: [
        { kind: 'prose', text: `Watching a carousel from the ground, the horses whirl past: positions change constantly. Step onto the carousel and the horses stand still. A grid-connected inverter steps onto the carousel: in the rotating dq frame, the grid's voltage and the inverter's currents become steady numbers, and keeping steady numbers at steady values is the easiest control problem there is.

The PLL is how the inverter finds the carousel's speed and position: it keeps adjusting its own rotation until the grid voltage seems to stand still along one axis.

Real power is current along the voltage — pushing the carousel in its direction of motion. Reactive power is current at right angles — pushing sideways, which delivers no energy but changes the voltage (in inductive networks, reactive current raises or lowers the voltage at the point of connection).

**Grid-following** inverters ride the carousel: they need it to be turning, and they push in step. **Grid-forming** inverters *are* a carousel: they generate their own voltage and frequency, behaving like a synchronous machine, and others can lock to them. A grid made only of followers has nothing to follow.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Filters, weak grids and faults',
      blocks: [
        { kind: 'prose', text: `**LCL filter design.** The converter-side inductor limits ripple current in the bridge; the capacitor shunts the ripple; the grid-side inductor blocks what remains from the grid. The resonance $f_{res}$ is placed between about ten times the grid frequency and half the switching frequency — high enough not to disturb the current control, low enough that the filter attenuates the switching harmonics. Above resonance the attenuation falls at 60 dB per decade. Without damping the resonance amplifies any disturbance near it; **passive damping** (a resistor in series with the capacitor) wastes power, **active damping** (feedback of capacitor current or voltage) does not.

**Weak grids.** The network has impedance. The **short-circuit ratio** (SCR) — the grid's short-circuit power at the connection point divided by the inverter's rating — measures its strength: below about 3 the grid is weak. On a weak grid the inverter's own current moves the voltage it is trying to lock to; the PLL and the current loop interact with the grid impedance and can oscillate. Grid-following control becomes fragile; grid-forming control copes better.

**Fault ride-through.** A fault elsewhere collapses the voltage at the inverter to perhaps 20 % for a few hundred milliseconds. The inverter must not trip; it must limit its own current (power electronics cannot supply the many-times-rated currents a synchronous machine can — typically 1.1–1.5 per unit at most), keep its PLL locked through a phase jump, inject reactive current to support the voltage, and recover active power quickly afterwards. Unbalanced faults add a negative-sequence voltage, which appears in the dq frame as a 100 Hz oscillation; controllers separate positive and negative sequences.

**Anti-islanding.** If the utility disconnects a section of network for maintenance while local inverters keep it energised, workers are endangered. Inverters detect islanding (frequency and voltage drift, impedance probing) and disconnect within seconds.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Transforms, power and the filter',
      blocks: [
        { kind: 'equation',
          tex: '\\begin{bmatrix} x_d \\\\ x_q \\end{bmatrix} = \\frac23\\begin{bmatrix} \\cos\\theta & \\cos(\\theta - \\tfrac{2\\pi}{3}) & \\cos(\\theta + \\tfrac{2\\pi}{3}) \\\\ -\\sin\\theta & -\\sin(\\theta - \\tfrac{2\\pi}{3}) & -\\sin(\\theta + \\tfrac{2\\pi}{3}) \\end{bmatrix}\\begin{bmatrix} x_a \\\\ x_b \\\\ x_c \\end{bmatrix}',
          name: 'Park transform (amplitude-invariant)',
          meaning: `Projects the three phase quantities onto axes rotating at angle θ. With θ the grid voltage angle, a balanced grid voltage of phase peak $\\hat V$ gives $v_d = \\hat V$, $v_q = 0$.`,
          symbols: [{ sym: '\\theta', desc: 'reference-frame angle from the PLL', unit: 'rad' }] },
        { kind: 'equation',
          tex: 'P = \\tfrac32\\left(v_di_d + v_qi_q\\right), \\qquad Q = \\tfrac32\\left(v_qi_d - v_di_q\\right)',
          name: 'Power in the dq frame',
          meaning: `With the amplitude-invariant transform and $v_q = 0$, real power depends only on $i_d$ and reactive power only on $i_q$. (Sign conventions for Q vary; here positive $i_q$ absorbs reactive power.)`,
          symbols: [] },
        { kind: 'equation',
          tex: 'f_{res} = \\frac{1}{2\\pi}\\sqrt{\\frac{L_1 + L_2}{L_1L_2C_f}}, \\qquad 10f_g < f_{res} < \\tfrac12 f_s',
          name: 'LCL resonance and its placement',
          meaning: `The filter's resonance must sit well above the grid frequency and below half the switching frequency.`,
          symbols: [
            { sym: 'L_1, L_2', desc: 'converter- and grid-side inductances', unit: 'H' },
            { sym: 'C_f', desc: 'filter capacitance', unit: 'F' },
          ] },
        { kind: 'equation',
          tex: '\\text{SCR} = \\frac{S_{sc}}{P_n}, \\qquad \\Delta i_q = k\\,\\Delta v \\quad (k \\approx 2)',
          name: 'Grid strength and reactive current during faults',
          meaning: `Short-circuit ratio at the connection point. During a dip, many grid codes require additional reactive current proportional to the voltage drop, commonly $k = 2$ per unit of current per unit of voltage, up to the converter's current limit.`,
          symbols: [{ sym: 'k', desc: 'reactive current gain', unit: 'pu/pu' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 10 kW three-phase inverter',
      blocks: [
        { kind: 'example',
          title: 'Currents in dq, the LCL filter, and a fault',
          given: `A 10 kW inverter on a 400 V, 50 Hz grid, switching at 20 kHz from a 700 V link. LCL filter: $L_1 = 2\\ \\text{mH}$, $L_2 = 0.5\\ \\text{mH}$, $C_f = 10\\ \\mu\\text{F}$ (per phase, star).`,
          find: `$v_d$ and the $i_d$ for 10 kW; the $i_q$ for 5 kvar; the filter resonance, its damping resistor, and the grid-side attenuation at 20 kHz; the reactive current required during a dip to 0.3 per unit.`,
          steps: [
            { text: `**Grid voltage in dq:**`, tex: 'v_d = \\frac{400\\sqrt2}{\\sqrt3} = 326.6\\ \\text{V}, \\qquad v_q = 0' },
            { text: `**Active current:**`, tex: 'i_d = \\frac{P}{1.5\\,v_d} = \\frac{10\\,000}{1.5 \\times 326.6} = 20.4\\ \\text{A (peak)}' },
            { text: `**Reactive current** for 5 kvar:`, tex: '|i_q| = \\frac{5000}{1.5 \\times 326.6} = 10.2\\ \\text{A}' },
            { text: `**Filter resonance:**`, tex: 'f_{res} = \\frac{1}{2\\pi}\\sqrt{\\frac{2.5\\times10^{-3}}{2\\times10^{-3} \\times 0.5\\times10^{-3} \\times 10\\times10^{-6}}} = 2.52\\ \\text{kHz}' },
            { text: `**Passive damping resistor** (a common rule, $R_d = 1/(3\\omega_{res}C_f)$):`, tex: 'R_d = \\frac{1}{3 \\times 2\\pi \\times 2516 \\times 10\\times10^{-6}} = 2.1\\ \\Omega' },
            { text: `**Grid-side attenuation at 20 kHz** relative to the converter-side ripple:`, tex: '\\left|\\frac{i_2}{i_1}\\right| = \\frac{1}{|1 - \\omega^2L_2C_f|} = \\frac{1}{|1 - 79.0|} = 0.0128 \\;(-38\\ \\text{dB})' },
            { text: `**Fault:** dip to 0.3 pu, $k = 2$:`, tex: '\\Delta i_q = 2 \\times (1 - 0.3) = 1.4\\ \\text{pu} \\;\\Rightarrow\\; \\text{limited to } \\approx 1.0\\ \\text{pu (all reactive)}' },
          ],
          answer: `$v_d = 326.6\\ \\text{V}$; 10 kW needs $i_d = 20.4\\ \\text{A}$ peak; 5 kvar needs $i_q = 10.2\\ \\text{A}$. The LCL filter resonates at 2.5 kHz (between 500 Hz and 10 kHz, as required), needs about 2.1 Ω of damping, and passes only 1.3 % of the converter-side ripple at 20 kHz. During a dip to 0.3 pu the code asks for 1.4 pu of reactive current: the converter supplies its full current limit, all of it reactive, and active power falls to zero until the voltage recovers.`,
          check: `Phase RMS current at 10 kW is $20.4/\\sqrt2 = 14.4\\ \\text{A}$, and $\\sqrt3 \\times 400 \\times 14.4 = 10.0\\ \\text{kVA}$. ✓ The filter capacitor draws about 0.5 kvar of reactive power at 50 Hz, which the control must account for. During the dip, the inverter's limited current — about 1 pu, against several pu from a synchronous machine — is the fundamental reason grids dominated by inverters have lower fault currents, which challenges protection ([[ps-12|DG integration]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where grid-connected converters work',
      blocks: [
        { kind: 'prose', text: `**Solar PV**: from 300 W microinverters to multi-megawatt central inverters, all grid-following today, increasingly with grid-supporting functions (volt–var, frequency–watt).

**Wind**: full-converter turbines and the rotor-side converters of doubly-fed induction generators ([[ren-05|wind]]).

**Battery storage**: the fastest-growing segment, and the first to adopt **grid-forming** control at scale — providing synthetic inertia, fast frequency response and black-start capability.

**EV chargers**: bidirectional chargers able to feed back to the grid (vehicle-to-grid).

**STATCOMs** and **HVDC VSC** terminals: grid-connected converters whose purpose is grid support itself ([[pe-08|MMC]]).

**Microgrids**: where grid-forming inverters must share load among themselves through droop control when disconnected from the main grid ([[ren-09|microgrids]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Connecting safely and compliantly',
      blocks: [
        { kind: 'prose', text: `**Know the code.** IEEE 1547-2018 (North America), EN 50549 and the EU's Requirements for Generators (RfG), national grid codes for transmission connection: ride-through curves, reactive power capability, frequency response, power quality, anti-islanding. Certification testing is part of product design.

**Design the PLL for the grid you will meet.** Bandwidth of a few tens of hertz; sequence separation for unbalanced faults; robustness to phase jumps and harmonics.

**Design the current loop for the weakest grid.** Check stability across the full range of grid impedance (SCR from perhaps 1.5 to infinity), including grid-side resonances from cables and capacitors. Impedance-based stability analysis — comparing the inverter's output impedance with the grid's — is now standard.

**Damp the LCL resonance** actively where efficiency matters, or passively with an RC branch.

**Limit current gracefully.** During faults, prioritise reactive current as the code requires, saturate cleanly, and prevent integrator wind-up so recovery is smooth.

**Plan the plant, not just the inverter.** Large solar or wind plants combine hundreds of inverters, transformers and cables; their collective behaviour (resonances, control interactions, voltage regulation) needs plant-level studies.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'The open problems',
      blocks: [
        { kind: 'prose', text: `**Limited fault current.** Inverters cannot deliver the 5–10 per-unit fault currents that synchronous machines do; protection schemes designed around high fault currents struggle in inverter-dominated networks.

**No inherent inertia.** Grid-following inverters provide no natural inertia; system frequency changes faster after disturbances. Grid-forming control can provide synthetic inertia, but only within its current and energy limits.

**Weak-grid instability.** Control interactions between many inverters and the network have caused sub-synchronous and harmonic oscillations in real systems; understanding and preventing them is an active field.

**Standardisation of grid-forming.** What exactly a grid-forming inverter must do, and how to test it, is still being written into codes.

**Cybersecurity.** Millions of networked inverters can be updated and commanded remotely; a coordinated malicious command could affect grid stability.

These are the frontier of power electronics today, and the subject of the power-systems and renewable-energy schools that follow.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p12q1', type: 'mcq',
      prompt: `Why do grid-connected inverters control current in the dq (rotating) frame?`,
      choices: [
        { text: `Because the grid is DC`, why: 'The grid is AC; the transform makes balanced AC quantities appear as DC.' },
        { text: `Because in a frame rotating with the grid voltage, balanced sinusoidal currents become constants, which PI controllers can regulate with zero steady-state error, and real and reactive power separate into $i_d$ and $i_q$`, correct: true, why: 'Correct. Integrators eliminate error on constant references but not on sinusoidal ones.' },
        { text: `Because it removes the need for a PLL`, why: 'The dq frame needs the grid angle, which the PLL supplies.' },
        { text: `Because it eliminates harmonics`, why: 'Harmonics appear as oscillations in dq; they are not removed by the transform.' },
      ],
      solution: `A PI controller's integrator drives steady-state error to zero for constant references, but a sinusoidal reference at 50 Hz is never constant, so a stationary-frame PI controller would always lag. Transforming to a frame rotating at the grid frequency, aligned with the grid voltage, turns balanced 50 Hz currents into constants: two PI controllers then regulate them exactly, and the d and q currents map directly onto real and reactive power. (Proportional-resonant controllers achieve the same in the stationary frame.)`,
    },
    {
      id: 'p12q2', type: 'numeric',
      prompt: `On a 400 V grid ($v_d = 326.6\\ \\text{V}$, $v_q = 0$), what d-axis current, in amperes (peak), delivers 20 kW?`,
      answer: 40.8, unit: 'A', tolerance: 0.01,
      solution: `$$i_d = \\frac{P}{1.5v_d} = \\frac{20\\,000}{1.5 \\times 326.6} = 40.8\\ \\text{A}$$

That is the peak phase current; its RMS value is 28.9 A.`,
      hint: `$P = 1.5\\,v_d i_d$.`,
    },
    {
      id: 'p12q3', type: 'numeric',
      prompt: `An LCL filter has $L_1 = 1\\ \\text{mH}$, $L_2 = 1\\ \\text{mH}$, $C_f = 20\\ \\mu\\text{F}$. What is its resonant frequency, in Hz?`,
      answer: 1592, unit: 'Hz', tolerance: 0.01,
      solution: `$$f_{res} = \\frac{1}{2\\pi}\\sqrt{\\frac{2\\times10^{-3}}{10^{-3} \\times 10^{-3} \\times 20\\times10^{-6}}} = \\frac{1}{2\\pi}\\sqrt{10^8} = \\frac{10^4}{2\\pi} = 1592\\ \\text{Hz}$$`,
      hint: `Use $f = \\frac{1}{2\\pi}\\sqrt{(L_1 + L_2)/(L_1L_2C)}$.`,
    },
    {
      id: 'p12q4', type: 'mcq',
      prompt: `Why did grid codes change from requiring inverters to disconnect during voltage dips to requiring them to ride through and inject reactive current?`,
      choices: [
        { text: `Because inverters became cheaper`, why: 'Cost was not the reason; system security was.' },
        { text: `Because with high renewable penetration, mass disconnection during a single fault could remove gigawatts of generation and turn a local disturbance into a system-wide collapse; staying connected and supporting voltage helps the system recover`, correct: true, why: 'Correct. What was harmless at 1 % penetration became dangerous at 20 %.' },
        { text: `Because anti-islanding was abolished`, why: 'Anti-islanding requirements remain.' },
        { text: `Because synchronous machines were banned`, why: 'They were not; their share declined.' },
      ],
      solution: `When distributed generation was a small fraction, tripping it during any abnormal condition was a safe default. As wind and solar grew, a single transmission fault — which depresses voltage over a wide area for a fraction of a second — would have tripped large amounts of generation simultaneously, causing a frequency collapse. Fault ride-through and reactive-current injection, first required for wind farms in Germany from 2003, keep generation online and help hold up voltage during the fault.`,
    },
    {
      id: 'p12q5', type: 'mcq',
      prompt: `What is the essential difference between grid-following and grid-forming inverters?`,
      choices: [
        { text: `Grid-forming inverters are larger`, why: 'Size is not the distinction; control is.' },
        { text: `A grid-following inverter measures the grid's voltage and injects a controlled current in step with it (a current source); a grid-forming inverter sets its own voltage magnitude and frequency (a voltage source) that others can synchronise to`, correct: true, why: 'Correct. Followers need an existing grid; formers can create one and provide inertia-like behaviour.' },
        { text: `Grid-forming inverters have no PWM`, why: 'Both use PWM; the difference is the control objective.' },
        { text: `Grid-following inverters cannot supply reactive power`, why: 'They can, by controlling $i_q$.' },
      ],
      solution: `Grid-following control relies on a PLL to lock to an existing voltage and regulates current; without a stiff grid to follow it becomes unstable, and a network of followers alone has nothing to follow. Grid-forming control regulates voltage and frequency directly — emulating a synchronous machine through droop or virtual-inertia control — so it can operate on weak grids, in islands and for black start.`,
    },
  ],

  problems: [
    {
      id: 'p12p1', level: 1,
      statement: `Apply the Park transform at θ = 0 to the balanced phase voltages $v_a = 326.6$, $v_b = -163.3$, $v_c = -163.3$ V. Then at θ = 30° to $v_a = 282.8$, $v_b = 0$, $v_c = -282.8$ V (the same set, 30° later). Confirm that $v_d$ and $v_q$ are unchanged.`,
      solution: `**At θ = 0:**

$$v_d = \\tfrac23\\left[326.6\\cos 0 + (-163.3)\\cos(-120°) + (-163.3)\\cos 120°\\right] = \\tfrac23[326.6 + 81.65 + 81.65] = 326.6\\ \\text{V}$$

$$v_q = -\\tfrac23\\left[326.6\\sin 0 + (-163.3)\\sin(-120°) + (-163.3)\\sin 120°\\right] = -\\tfrac23[0 + 141.4 - 141.4] = 0$$

**At θ = 30°:**

$$v_d = \\tfrac23\\left[282.8\\cos 30° + 0 + (-282.8)\\cos 150°\\right] = \\tfrac23[244.9 + 244.9] = 326.6\\ \\text{V}$$

$$v_q = -\\tfrac23\\left[282.8\\sin 30° + 0 + (-282.8)\\sin 150°\\right] = -\\tfrac23[141.4 - 141.4] = 0$$

The phase voltages have changed completely; in the frame rotating with them, $v_d = 326.6\\ \\text{V}$ and $v_q = 0$ throughout. That constancy is the whole point of the transform.`,
      answer: `Both give $v_d = 326.6\\ \\text{V}$, $v_q = 0$: balanced rotating quantities become constants in the synchronous frame.`,
    },
    {
      id: 'p12p2', level: 2,
      statement: `For the LCL filter of the worked example, the converter-side ripple current at 20 kHz has an amplitude of about 2.2 A. What ripple reaches the grid? If IEEE 1547 limits individual harmonics above the 35th to 0.3 % of rated current, is this acceptable for the 10 kW inverter?`,
      solution: `**Grid-side ripple:** $2.2 \\times 0.0128 = 0.028\\ \\text{A}$ (peak, at 20 kHz).

**Rated current:** $14.4\\ \\text{A}$ RMS, i.e. 20.4 A peak.

**As a fraction:** $0.028/20.4 = 0.14\\ \\%$ — below the 0.3 % limit, with about a factor of two in hand.

(The actual switching spectrum consists of several sideband components around 20 kHz and 40 kHz rather than one line; each must meet the individual limit, and the 40 kHz components are attenuated a further 18 dB or so.)

If the margin were insufficient, options are a larger $C_f$ (lower resonance, more reactive power drawn), a larger $L_2$, a higher switching frequency, or interleaved bridges. Note that adding grid-side inductance also lowers the resonance — the three components must be chosen together.`,
      answer: `About 28 mA at 20 kHz — 0.14 % of rated current, within the 0.3 % limit.`,
    },
    {
      id: 'p12p3', level: 3,
      statement: `A 2 MW PV plant connects at a point where the grid's short-circuit power is 5 MVA, with an X/R ratio of 5. Find the SCR and comment. Estimate the voltage rise at the point of connection when the plant exports 2 MW at unity power factor, using $\\Delta V/V \\approx (PR + QX)/V^2$ in per unit on the short-circuit base. What reactive power would cancel it, and what are the implications for the inverter control?`,
      solution: `**SCR:** $5/2 = 2.5$ — a **weak** grid (below about 3). Grid-following control will need careful tuning or a grid-forming mode; PLL–grid interactions are a real risk.

**Grid impedance on the plant's base.** On a 2 MVA base, the grid's per-unit impedance is $Z = 1/\\text{SCR} = 0.4\\ \\text{pu}$. With X/R = 5:

$$R = \\frac{0.4}{\\sqrt{26}} = 0.078\\ \\text{pu}, \\qquad X = 5R = 0.392\\ \\text{pu}$$

**Voltage rise** at $P = 1\\ \\text{pu}$, $Q = 0$:

$$\\frac{\\Delta V}{V} \\approx PR + QX = 1 \\times 0.078 = 7.8\\ \\%$$

— beyond typical limits of ±5 % or so at the connection point (the approximation neglects second-order terms, but the order of magnitude is right).

**Cancelling it with reactive power:** $PR + QX = 0 \\Rightarrow Q = -PR/X = -1/5 = -0.2\\ \\text{pu}$, i.e. the plant **absorbs** 0.4 Mvar (operating at a power factor of about 0.98, inductive).

**Implications.**
- The inverters must be rated in MVA for the extra current: $\\sqrt{1 + 0.2^2} = 1.02\\ \\text{pu}$ — a small cost.
- The reactive power control (volt–var or a fixed power factor) must be coordinated with the network operator, because absorbing reactive power raises network losses and affects voltage elsewhere.
- On so weak a grid, the reactive-power loop and the PLL interact strongly with the plant's own current; the plant controller's bandwidth must be modest, and stability must be checked with impedance-based studies.
- Many operators would require the connection at a stronger point, network reinforcement, or grid-forming inverters for such a site ([[ps-12|hosting capacity]]).`,
      answer: `SCR = 2.5 (weak). Voltage rise ≈ 7.8 % at unity power factor; absorbing about 0.2 pu (0.4 Mvar) cancels it. Expect weak-grid control challenges; reinforcement or grid-forming control may be required.`,
    },
  ],
}
