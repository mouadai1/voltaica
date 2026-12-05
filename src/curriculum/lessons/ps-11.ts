import type { WrittenLesson } from './index'

export const ps11: WrittenLesson = {
  id: 'ps-11',
  sections: [
    {
      stage: 'history',
      title: 'From flickering lamps to sensitive electronics',
      blocks: [
        { kind: 'prose', text: `Power quality was first a matter of light. Early incandescent lamps showed every fluctuation of supply voltage, and customers complained when a nearby mill's motor started or an arc furnace melted scrap. By the 1920s and 30s utilities studied **flicker** systematically; experiments on how people perceive lamp fluctuations at different frequencies led, much later, to the **IEC flickermeter** (IEC 61000-4-15, standardised in the 1980s and 90s), which models the lamp, eye and brain chain to give a single severity number.

**Harmonics** came with mercury-arc rectifiers for railways and electrochemistry in the 1920s and 30s, which drew non-sinusoidal currents and caused interference in telephone lines running alongside. The telephone influence factor was an early harmonic index.

The problem changed character from the 1980s. Loads became electronic — computers, variable-speed drives, programmable controllers — and both **more sensitive** (a 100 ms dip could crash a process line) and **more polluting** (millions of rectifier front-ends). The term "power quality" spread in the late 1980s, and standards such as **EN 50160** (1994) for supply voltage characteristics, **IEC 61000** for electromagnetic compatibility and **IEEE 519** for harmonic limits defined what utilities must supply and what customers may inject.` },
      ],
    },
    {
      stage: 'need',
      title: 'Voltage that is not quite right',
      blocks: [
        { kind: 'prose', text: `An ideal supply is a perfectly sinusoidal, balanced three-phase voltage at constant magnitude and frequency, never interrupted. Real supplies depart from this in many ways, each with consequences:

- **Dips (sags)** and short interruptions: process trips, contactors dropping out, drives shutting down, computers rebooting. The most costly power-quality problem in industry.
- **Swells and overvoltages:** insulation stress, equipment damage.
- **Flicker:** visible light fluctuation, annoyance, headaches.
- **Unbalance:** extra heating and derating of motors, rectifier non-characteristic harmonics.
- **Harmonics:** heating of transformers, cables and capacitors; resonance; malfunctioning of controls and meters ([[pe-09|harmonics]]).
- **Transients:** surges from switching and lightning damaging electronics.

Power quality is shared responsibility: the network determines the voltage, but customers' currents distort it for each other.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Characterising disturbances',
      blocks: [
        { kind: 'prose', text: `**Dips** are characterised by **residual voltage** and **duration**: a dip to 70 % for 120 ms. Most are caused by faults somewhere in the network, lasting until protection clears them ([[ps-08|protection]]). Their depth at a given point follows a voltage divider: a three-phase fault at electrical distance $Z_f$ from the point of common coupling, fed through source impedance $Z_s$, leaves $V = Z_f/(Z_s + Z_f)$. Faults far away cause shallow dips over wide areas; close faults cause deep ones locally. Unbalanced faults cause unbalanced dips, transformed by transformer connections on their way to the load.

**Flicker** is measured as **short-term severity** $P_{st}$ (10-minute) and **long-term** $P_{lt}$ (2-hour); $P_{st} = 1$ is the threshold at which half of observers find the flicker irritating. Arc furnaces, welders and large motor starts are classic sources.

**Unbalance** is the ratio of negative- to positive-sequence voltage, $\\text{VUF} = V_2/V_1$ ([[ps-07|sequence components]]); EN 50160 limits it to 2 % (95 % of 10-minute values). Single-phase loads — notably 25 kV AC railways connected between two phases — are a major source: roughly, $\\text{VUF} \\approx S_{load}/S_{sc}$.

**Harmonics** are characterised by individual harmonic voltages and **THD**. Network capacitance (cables, power-factor capacitors) forms parallel resonances with source inductance at $h_r = \\sqrt{S_{sc}/Q_c}$; a resonance near a characteristic harmonic amplifies distortion dramatically.

**Slow voltage variations** stay within ±10 % in EN 50160; **frequency** within ±1 % in interconnected systems.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Everyone shares the same voltage',
      blocks: [
        { kind: 'prose', text: `Each customer connected to a network shares its voltage with everyone else on it. A customer's current, flowing through the shared source impedance, produces a voltage drop that all neighbours see. A distorted current produces distorted voltage; a fluctuating current, fluctuating voltage; a single-phase current, unbalanced voltage.

So the impact of any load depends on its size **relative to the short-circuit power** at the point of connection. A 10 MW arc furnace on a strong 2000 MVA busbar is unnoticeable; on a weak 100 MVA one, it makes lights flicker for miles. This is why connection rules assess $S_{load}/S_{sc}$, and why "strengthening" a network (raising its fault level) is often the remedy.

It also explains why sensitive loads in weak networks suffer: their voltage moves whenever anything nearby changes. Power quality and fault level are two sides of the same coin.` },
      ],
    },
    {
      stage: 'physics',
      title: 'How disturbances affect equipment',
      blocks: [
        { kind: 'prose', text: `**Dip immunity.** Equipment ride-through is expressed by curves of voltage against duration — the ITIC/CBEMA curve for IT equipment, SEMI F47 for semiconductor tools. A drive's DC-link capacitor sustains it for a few milliseconds to tens of milliseconds; contactors drop out below about 60–70 % within a cycle or two; induction motors decelerate and draw large reacceleration currents afterwards, prolonging the dip.

**Unbalance and motors.** A negative-sequence voltage drives a backward-rotating field; motors' negative-sequence impedance is about their locked-rotor impedance, small, so **a 2 % voltage unbalance can cause roughly 12–20 % current unbalance** and substantial extra rotor heating — NEMA recommends derating motors above 1 % unbalance.

**Harmonics and transformers.** Eddy-current losses rise roughly as $h^2$; triplen harmonics circulate in delta windings and sum in neutral conductors of four-wire systems.

**Capacitors** draw more current at harmonics (impedance falls with frequency) and fail from overheating and overvoltage, especially near resonance.

**Flicker** arises because lamp light output tracks voltage; the eye is most sensitive to fluctuations at about 8–9 Hz. LED lamps' sensitivity depends on their drivers — some are much less sensitive than incandescent lamps, some more.

**Transients** couple into electronics through supply and signal ports; surge protective devices divert them.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Indices and limits',
      blocks: [
        { kind: 'equation',
          tex: 'V_{dip} = \\frac{Z_f}{Z_s + Z_f}',
          name: 'Voltage divider for dips',
          meaning: `Residual voltage at the point of common coupling for a three-phase fault at impedance $Z_f$ from it, with source impedance $Z_s$ (prefault 1 pu).`,
          symbols: [{ sym: 'Z_s', desc: 'source impedance at the PCC', unit: 'pu' }] },
        { kind: 'equation',
          tex: '\\text{VUF} = \\frac{|V_2|}{|V_1|} \\approx \\frac{S_{1\\phi}}{S_{sc}}',
          name: 'Voltage unbalance factor',
          meaning: `Negative- over positive-sequence voltage. The approximation estimates unbalance from a single-phase (or phase-to-phase) load at a bus of fault level $S_{sc}$.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'h_r = \\sqrt{\\frac{S_{sc}}{Q_c}}',
          name: 'Parallel resonance order',
          meaning: `Harmonic order at which a capacitor bank of rating $Q_c$ resonates with the source inductance at a bus of fault level $S_{sc}$.`,
          symbols: [{ sym: 'Q_c', desc: 'capacitor bank rating', unit: 'var' }] },
        { kind: 'equation',
          tex: '\\frac{\\Delta V}{V} \\approx \\frac{\\Delta S}{S_{sc}}\\cos(\\theta_{sc} - \\phi)',
          name: 'Voltage change from a load step',
          meaning: `Relative voltage change for a load change $\\Delta S$ at power-factor angle $\\phi$; $\\theta_{sc}$ is the source impedance angle. For flicker and motor-start assessments.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A railway, a capacitor bank and a dip',
      blocks: [
        { kind: 'example',
          title: 'Three power-quality checks at one substation',
          given: `A 225 kV busbar with fault level 2000 MVA supplies a 25 kV traction substation drawing up to 10 MVA between two phases. At a 20 kV industrial bus (fault level 250 MVA), a 10 Mvar capacitor bank is planned for power-factor correction; the plant has six-pulse drives. At the industrial bus, $Z_s = 0.1$ pu; a three-phase fault occurs on a neighbouring feeder at 0.4 pu from the bus.`,
          find: `The voltage unbalance from the traction load; the resonance order with the capacitor; the dip depth at the industrial bus.`,
          steps: [
            { text: `**Traction unbalance:**`, tex: '\\text{VUF} \\approx \\frac{10}{2000} = 0.5\\ \\%' },
            { text: `**Resonance:**`, tex: 'h_r = \\sqrt{\\frac{250}{10}} = 5.0' },
            { text: `**Dip:**`, tex: 'V = \\frac{0.4}{0.1 + 0.4} = 0.80\\ \\text{pu}' },
          ],
          answer: `The traction load adds 0.5 % unbalance — acceptable at this strong busbar. The capacitor would resonate exactly at the 5th harmonic, the largest current harmonic of six-pulse drives: a serious problem. Customers on the industrial bus see a dip to 80 % for the fault's duration.`,
          check: `Detuning solves the resonance: a series reactor of 7 % of the capacitor's reactance tunes the branch to $1/\\sqrt{0.07} = 3.78$ (189 Hz), below the 5th, so the branch is inductive at all characteristic harmonics and cannot resonate with the network at them. At a weaker 225 kV point (say 800 MVA) the same railway would cause 1.25 %, which is why high-speed lines connect to the strongest available points and alternate phase pairs between substations.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Measuring and mitigating',
      blocks: [
        { kind: 'prose', text: `**Monitoring:** class A power-quality analysers (IEC 61000-4-30) at substations and customer sites; utilities report dip statistics and compliance with EN 50160 or national codes.

**Dip mitigation:** faster protection (shorter dips); network reconfiguration; ride-through in equipment (DC-link capacitance, contactor hold-in); UPS for critical loads; dynamic voltage restorers injecting series voltage.

**Flicker mitigation:** SVCs and STATCOMs on arc furnaces; series reactors; connecting at higher fault level.

**Unbalance mitigation:** distributing single-phase loads; Steinmetz circuits; static balancers or STATCOMs at traction substations; connection to stronger busbars.

**Harmonic mitigation:** multi-pulse rectifiers, passive and active filters, active front ends, detuned capacitor banks ([[pe-09|harmonics]]).

**Surge protection:** coordinated surge protective devices at service entrances and sensitive equipment.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Doing power-quality studies',
      blocks: [
        { kind: 'prose', text: `**Assess before connecting.** Disturbing loads (arc furnaces, large drives, traction, data centres, wind and solar plants) are assessed against emission limits apportioned from planning levels (IEC 61000-3-6, -3-7, -3-13).

**Measure the background.** Existing distortion and unbalance use up part of the allowance.

**Model frequency response.** Harmonic impedance scans of the network, including cable capacitance and all capacitor banks, under different topologies.

**Match equipment to the supply.** Specify ride-through for sensitive processes; know the site's dip statistics; it is often cheaper to harden equipment than the network.

**Investigate complaints systematically:** record, correlate events with process trips, find the source.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Hard problems',
      blocks: [
        { kind: 'prose', text: `**Dips cannot be eliminated.** Faults will always occur; network design can only reduce their number and depth.

**Attribution is difficult.** Which customer causes the distortion at a shared bus? Measuring harmonic power direction is unreliable.

**Converters interact.** Many inverters with their own controls can create resonances and new emissions (supraharmonics, 2–150 kHz) that older standards did not cover.

**Standards lag technology.** Flicker curves were based on incandescent lamps; LED and converter behaviour differ.

**Costs fall on different parties.** The utility pays for network reinforcement, the customer for lost production; incentives rarely align.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's11q1', type: 'numeric',
      prompt: `A bus has a fault level of 400 MVA. At what harmonic order does a 16 Mvar capacitor bank resonate with it?`,
      answer: 5, unit: '—', tolerance: 0.01,
      solution: `$$h_r = \\sqrt{\\frac{400}{16}} = \\sqrt{25} = 5$$

The 5th — dangerous with six-pulse rectifier loads.`,
      hint: `$h_r = \\sqrt{S_{sc}/Q_c}$.`,
    },
    {
      id: 's11q2', type: 'numeric',
      prompt: `A 20 MVA single-phase traction load is connected to a 132 kV bus of fault level 1500 MVA. Estimate the voltage unbalance factor, in per cent.`,
      answer: 1.333, unit: '%', tolerance: 0.02,
      solution: `$$\\text{VUF} \\approx \\frac{20}{1500} = 1.33\\ \\%$$

Within the 2 % EN 50160 limit, but using much of it once background unbalance is included.`,
      hint: `$S_{load}/S_{sc}$.`,
    },
    {
      id: 's11q3', type: 'mcq',
      prompt: `What usually causes voltage dips?`,
      choices: [
        { text: `Faults in the network, lasting until protection clears them`, correct: true, why: 'Correct; motor starting and transformer energisation cause some too.' },
        { text: `Harmonics`, why: 'Harmonics distort the waveform but do not cause dips.' },
        { text: `Capacitor banks`, why: 'Capacitor switching causes transients and small steps.' },
        { text: `Frequency deviations`, why: 'Frequency and voltage magnitude are largely independent.' },
      ],
      solution: `A fault draws a large current that depresses the voltage at all buses electrically near it, in proportion to their distance from the fault relative to the source. The dip lasts until the fault is cleared — 60–150 ms on transmission, longer in distribution — then voltage recovers, except for customers on the faulted feeder, who experience an interruption.`,
    },
    {
      id: 's11q4', type: 'mcq',
      prompt: `What does $P_{st} = 1$ mean?`,
      choices: [
        { text: `The flicker severity at which half of observers would find the light fluctuation irritating`, correct: true, why: 'Correct, by definition of the flickermeter scale.' },
        { text: `1 % voltage change`, why: 'The relation depends on the frequency of fluctuation.' },
        { text: `One flicker per second`, why: 'Pst is a severity, not a rate.' },
        { text: `The maximum permitted unbalance`, why: 'That is a different index.' },
      ],
      solution: `The IEC flickermeter models a 60 W incandescent lamp, the eye and brain response, and statistical evaluation over 10 minutes. It is scaled so that $P_{st} = 1$ corresponds to the irritability threshold of the average observer.`,
    },
    {
      id: 's11q5', type: 'mcq',
      prompt: `Why can a small voltage unbalance cause much larger current unbalance in induction motors?`,
      choices: [
        { text: `Because their negative-sequence impedance is about their low locked-rotor impedance`, correct: true, why: 'Correct.' },
        { text: `Because their positive-sequence impedance is zero`, why: 'It is the normal running impedance.' },
        { text: `Because motors amplify voltage`, why: 'Motors do not amplify voltage.' },
        { text: `Because of harmonics only`, why: 'This is a fundamental-frequency effect.' },
      ],
      solution: `To a negative-sequence field rotating backwards, the motor's slip is nearly 2, so it presents roughly its locked-rotor impedance — perhaps one-sixth of its running impedance. A 2 % negative-sequence voltage therefore drives about 12 % negative-sequence current, heating the rotor.`,
    },
  ],

  problems: [
    {
      id: 's11p1', level: 1,
      statement: `A bus has harmonic voltages of 4 % at the 5th, 3 % at the 7th and 1.5 % at the 11th (of fundamental). Find the voltage THD. Is it within the EN 50160 limit of 8 %?`,
      solution: `$$\\text{THD} = \\sqrt{4^2 + 3^2 + 1.5^2} = \\sqrt{16 + 9 + 2.25} = 5.22\\ \\%$$

Within 8 %. (EN 50160 also limits each harmonic: 6 % for the 5th and 5 % for the 7th, both met.)`,
      answer: `THD ≈ 5.2 %, within the 8 % limit.`,
    },
    {
      id: 's11p2', level: 2,
      statement: `In the worked example, the 10 Mvar capacitor at the 250 MVA bus is replaced by a detuned bank with a 7 % reactor. Find the tuning frequency. Then estimate how strongly the original (undetuned) bank would amplify 5th-harmonic current injected by the drives, assuming the network damping gives a resonance quality factor of about 5.`,
      solution: `**Detuned bank.** The reactor's reactance at 50 Hz is 7 % of the capacitor's; resonance where $h^2 X_L = X_C$:

$$h = \\frac{1}{\\sqrt{0.07}} = 3.78 \\;\\Rightarrow\\; f = 189\\ \\text{Hz}$$

Above 189 Hz the branch is inductive, so there is no parallel resonance with the inductive network at the 5th, 7th or higher characteristic harmonics.

**Original bank at resonance.** At a parallel resonance the impedance is roughly $Q$ times the reactance of either branch; injected harmonic current circulates between capacitor and network amplified by about $Q$. With $Q \\approx 5$, 5th-harmonic current from the drives would appear about five times larger in the capacitor and the supply, and the 5th-harmonic voltage would be correspondingly high — typically causing capacitor fuse operation, transformer overheating and voltage distortion well above limits.`,
      answer: `Tuned at 3.78 × 50 ≈ 189 Hz, below the 5th. Undetuned, the bank resonates at the 5th, amplifying the drives' 5th-harmonic current roughly Q ≈ 5 times.`,
    },
    {
      id: 's11p3', level: 3,
      statement: `A 1.5 MW motor (power factor 0.2 at starting, starting current 6 times rated, rated apparent power 1.8 MVA) is started direct-on-line at an 11 kV bus with fault level 60 MVA and source X/R of 4. Estimate the voltage dip. If the limit is 3 %, what options exist?`,
      solution: `**Starting kVA:** $\\Delta S = 6 \\times 1.8 = 10.8\\ \\text{MVA}$ at $\\phi = \\arccos 0.2 = 78.5°$.

**Source angle:** $\\theta = \\arctan 4 = 76.0°$.

$$\\frac{\\Delta V}{V} \\approx \\frac{10.8}{60}\\cos(76.0° - 78.5°) = 0.18 \\times 0.999 = 18\\ \\%$$

A dip of 18 % — six times the 3 % limit, enough to trip contactors elsewhere and visibly dim lights.

**Options.** (1) Soft starter: limits current to perhaps 3× rated → about 9 %, still too much; (2) variable-speed drive: starting current near rated → about 3 %, acceptable; (3) autotransformer starter at 50–65 % tap reduces line current by the tap squared → about 5–8 %; (4) connect at a stronger point (higher voltage or nearer the substation); (5) start only at times when the network is strongest. In practice a VSD is common for large motors on weak networks, also bringing energy savings.`,
      answer: `About 18 % dip. Only a variable-speed drive (≈3 %) or a stronger connection meets 3 %; soft starters and autotransformer starters reduce it to roughly 5–9 %.`,
    },
  ],
}
