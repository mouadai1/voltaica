import type { WrittenLesson } from './index'

export const pq08: WrittenLesson = {
  id: 'pq-08',
  sections: [
    {
      stage: 'history',
      title: 'From tuned circuits to converters that cancel',
      blocks: [
        { kind: 'prose', text: `The first power-quality actuators were passive: **tuned LC filters** installed beside large rectifiers and arc furnaces from the mid-twentieth century, offering a low-impedance path to the dominant harmonics, and shunt capacitor banks for power factor. HVDC converter stations of the 1950s–70s carried large tuned and damped filter banks ([[pe-08|HVDC]]).

In 1976 **Gyugyi and Strycula** at Westinghouse described the principle of the **active power filter**: a converter that injects currents equal and opposite to the load's harmonics. **Hirofumi Akagi, Kanazawa and Nabae** published in 1983–84 the **instantaneous reactive power ("p–q") theory** that made active filter control practical; commercial units followed from the late 1980s. **Narain Hingorani**, who had proposed FACTS for transmission in 1988, introduced **custom power** in 1995 — power-electronic devices for distribution quality — including the **dynamic voltage restorer** (DVR), which injects a series voltage to compensate dips, and the **distribution STATCOM** for flicker and voltage support.

By the 2010s every grid-connected inverter — PV, wind, battery, EV charger — was itself a fast, controllable current source. Grid codes began to ask them to support voltage and frequency, and research explored using their spare capacity as distributed power-quality actuators: the last block of the chain had become ubiquitous.` },
      ],
    },
    {
      stage: 'need',
      title: 'B6: doing something about it',
      blocks: [
        { kind: 'prose', text: `All the observing, detecting, classifying, locating and deciding ([[pq-01|the chain]]) is worthless without the ability to act:

- **remove** harmonics before they reach the network or sensitive loads;
- **support voltage** during dips, swells and fluctuations;
- **balance** unbalanced loads;
- **isolate** faults and reconfigure;
- **ride through** disturbances (keep equipment running).

Each actuator has a **response time**, a **rating** (current, voltage, energy), a **bandwidth** (which frequencies it can affect) and **side effects** (resonances, losses, interactions with other controls). Choosing and sizing it is engineering in the classic sense: matching a device to a requirement with margins.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The actuator toolbox',
      blocks: [
        { kind: 'prose', text: `**Passive filters.** **Single-tuned** LC branches resonant near a harmonic (usually tuned slightly below, e.g. 4.7th for the 5th, to allow for detuning by tolerances and temperature), offering a low-impedance path; **high-pass** (damped) filters for higher orders; **detuned capacitor banks** (with series reactors) for power-factor correction without resonance ([[ps-11|resonance]]). They also supply fundamental reactive power. Cheap and robust, but fixed, and they create a parallel resonance with the network below their tuning frequency.

**Active power filters (APF).** Voltage-source converters controlled to inject the negative of measured harmonic currents (**shunt APF**) or to insert series voltages blocking harmonics (**series APF**). Adaptive across harmonics and load changes; limited by switching frequency (bandwidth) and current rating. **Hybrid filters** combine passive and active parts to reduce converter rating.

**Custom power devices.**

- **DVR:** series converter with energy storage, injecting the missing voltage during dips within a few milliseconds; rated for depth × duration.
- **D-STATCOM:** shunt converter injecting reactive current for voltage support, flicker mitigation and load balancing.
- **UPQC:** combined series and shunt.
- **Static transfer switches** and **UPS** systems for critical loads.

**Inverters as PQ actuators.** PV, battery and EV inverters with spare current capacity can supply reactive power, harmonic compensation and unbalance correction, under grid-code functions (volt–var) or coordinated control ([[ps-12|DG integration]], [[pe-12|grid-connected converters]]).

**Protection and reconfiguration.** Breakers, reclosers and switches: the coarsest but most decisive actuators ([[ps-08|protection]]).

**Fault-tolerant control.** After a sensor or switch fault in a converter, reconfigure control (switch to an estimated signal, use redundant legs) to keep operating, perhaps derated ([[adv-07|FDD]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Plugs, pumps and spare hands',
      blocks: [
        { kind: 'prose', text: `A passive filter is a drain cut into a channel at the right point: it carries away one particular unwanted flow very well, costs little and never breaks, but it is fixed — move the source of the flow, or change the channel, and it drains the wrong thing or even floods a neighbour (resonance).

An active filter is a pump that pushes back exactly the unwanted flow it measures, whatever its shape: adaptable, but it needs power, control and a rating large enough for the worst case, and it can only pump as fast as its switching allows.

A DVR is a lifeguard holding a boat level when the water suddenly drops: it adds just the missing height, for just as long as its stored energy lasts. And every grid inverter is a pair of spare hands: if it is not using all its current capacity for active power, it can help with reactive power or harmonics — if someone asks it to.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Ratings, bandwidth and side effects',
      blocks: [
        { kind: 'prose', text: `**Passive filter design.** A single-tuned branch with capacitor reactance $X_C$ and inductor reactance $X_L = X_C/h_t^2$ is resonant at $h_t$; at the fundamental it supplies $Q = V^2/(X_C - X_L)$. Its quality factor $Q_f = X_n/R$ with $X_n = \\sqrt{L/C}$ sets sharpness; typical 20–100. The capacitor must be rated for fundamental plus harmonic voltage and current. A parallel resonance with the source inductance appears below $h_t$ — harmless if no harmonic source lies there.

**APF rating and bandwidth.** The converter must carry the RMS harmonic current to compensate (plus any reactive current), and track harmonics up to a fraction of its switching frequency: a 20 kHz converter can compensate up to roughly the 25th–50th harmonic with good control. Control delay limits accuracy at high orders.

**DVR rating.** Series voltage = dip depth × nominal voltage; power during a dip ≈ depth × load power (for in-phase compensation); energy = power × duration. Phase-jump compensation needs more energy or a different injection strategy. Storage — capacitors, supercapacitors, batteries, or energy from the grid itself through a rectifier — sets the maximum duration.

**STATCOM** current is limited by semiconductors: its voltage support falls proportionally with voltage (unlike capacitors, whose output falls with voltage squared), which makes it effective during dips.

**Inverter capacity.** Available reactive power $\\sqrt{S^2 - P^2}$ shrinks as active power rises; harmonic compensation further uses current capacity.

**Interactions.** Multiple active devices with overlapping bandwidths can fight; passive filters can resonate with network changes; controller–network interactions can create new oscillations ([[pq-09|interfaces]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Actuator relations',
      blocks: [
        { kind: 'equation',
          tex: 'X_L = \\frac{X_C}{h_t^2}, \\qquad Q_{50} = \\frac{V^2}{X_C - X_L}, \\qquad R = \\frac{1}{Q_f}\\sqrt{\\frac{L}{C}}',
          name: 'Single-tuned filter',
          meaning: `Tuning order $h_t$, fundamental reactive output $Q_{50}$ (three-phase with line voltage V and star-equivalent reactances), and resistance for quality factor $Q_f$.`,
          symbols: [{ sym: 'h_t', desc: 'tuning harmonic order', unit: '—' }] },
        { kind: 'equation',
          tex: 'I_{APF} = I_1\\sqrt{\\sum_{h>1}\\left(\\frac{I_h}{I_1}\\right)^2}',
          name: 'Harmonic current an APF must supply',
          meaning: `RMS of all compensated harmonics; add margin and any reactive current.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'P_{DVR} \\approx (1 - U_{res})\\,P_{load}, \\qquad E_{DVR} = P_{DVR}\\,T_{dip}',
          name: 'DVR power and energy (in-phase injection)',
          meaning: `For a balanced dip to residual voltage $U_{res}$ (pu) lasting $T_{dip}$.`,
          symbols: [{ sym: 'U_{res}', desc: 'residual voltage', unit: 'pu' }] },
        { kind: 'equation',
          tex: 'Q_{avail} = \\sqrt{S_{rated}^2 - P^2}',
          name: 'Inverter reactive headroom',
          meaning: `Reactive (or harmonic) capability left at a given active output.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Sizing three actuators',
      blocks: [
        { kind: 'example',
          title: 'A tuned filter, an active filter and a DVR',
          given: `(a) An 11 kV single-tuned filter providing 1 Mvar at 50 Hz, tuned to the 4.7th harmonic, quality factor 30. (b) A 400 V load drawing 100 A fundamental with 20 % 5th, 14 % 7th, 9 % 11th and 7 % 13th harmonic currents. (c) A 500 kW sensitive load protected against balanced dips to 60 % lasting up to 0.5 s.`,
          find: `(a) C, L, R and the actual tuning frequency; (b) the APF current rating; (c) the DVR power and energy, and the capacitance needed if storage is a DC capacitor discharging from 800 to 600 V.`,
          steps: [
            { text: `**(a)** $X_C(1 - 1/4.7^2) = 121/1$ → $X_C = 126.7\\ \\Omega$; $C = 1/(314.16 \\times 126.7) = 25.1\\ \\mu$F; $X_L = 126.7/22.09 = 5.74\\ \\Omega$ → $L = 18.3$ mH; $\\sqrt{L/C} = 27.0\\ \\Omega$ → $R = 0.90\\ \\Omega$; tuned at $1/(2\\pi\\sqrt{LC}) = 235$ Hz.` },
            { text: `**(b)**`, tex: 'I_{APF} = 100\\sqrt{0.20^2 + 0.14^2 + 0.09^2 + 0.07^2} = 26.9\\ \\text{A}' },
            { text: `**(c)** Power $0.4 \\times 500 = 200$ kW; energy $200 \\times 0.5 = 100$ kJ; capacitor:`, tex: 'C = \\frac{2E}{V_1^2 - V_2^2} = \\frac{2 \\times 10^5}{800^2 - 600^2} = 0.71\\ \\text{F}' },
          ],
          answer: `(a) 25.1 µF per phase, 18.3 mH, 0.9 Ω, tuned at 235 Hz (4.7th), supplying 1 Mvar at 50 Hz. (b) The APF must supply about 27 A of harmonic current — plus margin, about 30–35 A. (c) The DVR needs 200 kW for 0.5 s (100 kJ); a 0.71 F DC capacitor bank at 800 V is impractical, so supercapacitors, batteries or a grid-fed rectifier supply are used.`,
          check: `Tuning at 4.7 rather than 5.0 leaves margin for capacitor ageing (capacitance loss raises the tuning frequency) and keeps the filter's parallel resonance with the network below the 5th; but the filter now also absorbs some 5th-harmonic current from the rest of the network — its capacitor rating must include that. The DVR's energy grows linearly with duration and depth: covering dips to 30 % for 1 s needs 350 kJ — 3.5 times more.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Actuators in service',
      blocks: [
        { kind: 'prose', text: `**Industrial plants** with drives and furnaces: passive or hybrid filters, SVC/STATCOM for flicker.

**Data centres and semiconductor fabs:** UPS, DVRs, static transfer switches for ride-through ([[pq-01|SEMI F47]]).

**Railways:** STATCOMs and static balancers at traction substations for unbalance and voltage support; filters for traction converter harmonics.

**Renewable plants:** inverters providing reactive power and voltage control; harmonic filters at the point of connection.

**Distribution networks:** detuned capacitor banks, D-STATCOMs on weak feeders, coordinated smart-inverter functions ([[adv-09|smart grids]]).

**Microgrids:** grid-forming inverters as voltage sources that absorb disturbances; fault-tolerant converter control ([[ren-09|microgrid control]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Choosing and sizing actuators',
      blocks: [
        { kind: 'prose', text: `**Quantify the problem first** with measurements: harmonic spectra and their statistics, dip statistics on the magnitude–duration map ([[pq-02|measurement]]).

**Match actuator to phenomenon:** variations (harmonics, unbalance) → continuous compensators; events (dips) → fast series devices or ride-through.

**Size for the worst case you choose to cover,** state what is not covered.

**Check resonances** with the network in all configurations (impedance scans).

**Coordinate controls:** bandwidths, priorities and deadbands among multiple devices.

**Plan for failure:** fail-safe bypasses for series devices; protection of filters.

**Verify after commissioning** by measurement against the original problem.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What actuators cannot fix',
      blocks: [
        { kind: 'prose', text: `**Ratings are finite:** deep, long dips exceed affordable DVR energy; interruptions need UPS or alternative supply.

**Passive filters are fixed** and can shift resonances to new frequencies as networks change.

**Active devices have bandwidth limits** and can themselves inject switching harmonics and supraharmonics.

**Distributed inverter support** depends on availability (no sun, no PV support), ownership and incentives.

**Acting on wrong information** — misclassified or mislocated events — can make things worse ([[pq-09|interfaces]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q8q1', type: 'numeric',
      prompt: `A single-tuned filter has C = 50 µF and is to be tuned to 240 Hz. What inductance, in mH, is needed?`,
      answer: 8.8, unit: 'mH', tolerance: 0.01,
      solution: `$L = 1/[(2\\pi \\times 240)^2 \\times 50\\times10^{-6}] = 1/(2.274\\times10^6 \\times 5\\times10^{-5}) = 1/113.7 = 8.80$ mH.`,
      hint: `L = 1/(ω²C).`,
    },
    {
      id: 'q8q2', type: 'numeric',
      prompt: `A 100 kVA inverter delivers 80 kW. How much reactive power, in kvar, can it still provide?`,
      answer: 60, unit: 'kvar', tolerance: 0.01,
      solution: `$\\sqrt{100^2 - 80^2} = 60$ kvar.`,
      hint: `√(S² − P²).`,
    },
    {
      id: 'q8q3', type: 'numeric',
      prompt: `A DVR protects a 300 kW load against dips to 70 % for 0.2 s (in-phase injection). How much energy, in kJ, must it deliver?`,
      answer: 18, unit: 'kJ', tolerance: 0.01,
      solution: `Power $0.3 \\times 300 = 90$ kW; energy $90 \\times 0.2 = 18$ kJ.`,
      hint: `(1 − U_res)·P·T.`,
    },
    {
      id: 'q8q4', type: 'mcq',
      prompt: `Why are single-tuned 5th-harmonic filters usually tuned slightly below the 5th (e.g. 4.7)?`,
      choices: [
        { text: `To allow for capacitance loss and tolerances, which raise the tuning frequency, and to keep the filter's parallel resonance away from the 5th`, correct: true, why: 'Correct.' },
        { text: `To absorb the 4th harmonic`, why: 'Not the aim.' },
        { text: `Because 4.7 is a standard number`, why: 'It is a design choice.' },
        { text: `To increase fundamental losses`, why: 'Not desired.' },
      ],
      solution: `If tuning drifted above the 5th, the filter's parallel resonance with the source could approach the 5th, amplifying it. Tuning slightly below keeps a safe margin.`,
    },
    {
      id: 'q8q5', type: 'mcq',
      prompt: `Who formulated the instantaneous reactive power (p–q) theory used to control active filters?`,
      choices: [
        { text: `Akagi, Kanazawa and Nabae`, correct: true, why: 'Correct (1983–84).' },
        { text: `Gyugyi and Strycula`, why: 'They described active filter principles in 1976.' },
        { text: `Hingorani`, why: 'He proposed custom power and FACTS.' },
        { text: `Steinmetz`, why: 'He developed classical AC analysis.' },
      ],
      solution: `Akagi, Kanazawa and Nabae's p–q theory defined instantaneous real and imaginary powers in three-phase systems, giving a direct way to compute compensating currents.`,
    },
  ],

  problems: [
    {
      id: 'q8p1', level: 1,
      statement: `For the filter of the worked example, find the fundamental current per phase at 11 kV and the filter's impedance at the 5th harmonic (ignoring R). Is it inductive or capacitive at 250 Hz?`,
      solution: `Fundamental current $= 1\\times10^6/(\\sqrt3 \\times 11\\,000) = 52.5$ A.

At $h = 5$: $X_L(5) = 5 \\times 5.74 = 28.7\\ \\Omega$; $X_C(5) = 126.7/5 = 25.3\\ \\Omega$; net $+3.4\\ \\Omega$ — **inductive** (above the 4.7 tuning point), a low impedance that absorbs 5th-harmonic current.`,
      answer: `≈ 52.5 A fundamental; at 250 Hz the branch is +j3.4 Ω — inductive and low-impedance.`,
    },
    {
      id: 'q8p2', level: 2,
      statement: `A 100 kVA PV inverter is asked to compensate 30 A RMS of harmonic current at a 400 V point while producing active power. Its rated current is 144 A. At what active power does it reach its current limit? What does this imply for coordinating PQ support with generation?`,
      solution: `Total RMS current: $I^2 = I_P^2 + I_h^2 \\le 144^2$ (harmonic and fundamental currents add in RMS). $I_P \\le \\sqrt{144^2 - 30^2} = 140.8$ A → $P = \\sqrt3 \\times 400 \\times 140.8 = 97.6$ kW.

So above about 97.6 kW (97.6 % of rating) harmonic compensation must be reduced. At midday the PV inverter has least headroom precisely when it might be asked to help; coordination (priority rules, oversizing inverters by a few per cent, or assigning PQ duties to batteries) is needed.`,
      answer: `Limit reached at ≈ 97.6 kW; PQ support from PV inverters competes with generation at peak output, requiring priority rules or oversizing.`,
    },
    {
      id: 'q8p3', level: 3,
      statement: `A site suffers frequent dips (mostly 60–85 % for 60–200 ms) that trip drives, and has 5th-harmonic distortion of 6 %. Compare three solutions: (a) a DVR plus a passive 4.7th filter, (b) a UPQC, (c) improving drive ride-through (DC-link capacitance, kinetic buffering) plus an active filter. Discuss rating, response, risks and which you would choose.`,
      solution: `**(a) DVR + passive filter.** DVR sized for 40 % depth × 0.2 s × load (e.g. for 1 MW: 400 kW, 80 kJ) — moderate storage; response in a few ms. The passive filter cheaply removes much of the 5th but risks resonance if the network changes. Two separate devices, clear functions.

**(b) UPQC (series + shunt converters on a common DC link).** Handles both dips (series) and harmonics (shunt) in one unit; flexible; highest cost and complexity; shunt converter rated for harmonics and DC-link recharging.

**(c) Ride-through + active filter.** Drives often trip because the DC link falls below undervoltage limits; extra capacitance or kinetic buffering (using the motor's inertia to feed the DC link) can make them ride through 60–85 % dips of 200 ms at low cost, without series hardware. Active filter adapts to harmonics without resonance risk.

**Choice:** start with **(c)** if the drives are the only victims — cheapest, fixes the cause of tripping, adds no series device in the supply path; add (a)'s DVR only if other sensitive loads remain unprotected. Verify by measuring dip statistics against the new immunity curve after the change ([[pq-02|magnitude–duration map]]).`,
      answer: `Prefer improved drive ride-through plus an active filter when drives are the victims (cheap, no series device, no resonance risk); DVR + passive filter or a UPQC when broader protection is needed, at higher cost and complexity.`,
    },
  ],
}
