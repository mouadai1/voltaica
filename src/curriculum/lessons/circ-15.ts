import type { WrittenLesson } from './index'

export const circ15: WrittenLesson = {
  id: 'circ-15',
  story: 'An inductive load needs reactive energy; a capacitor can supply it. Put the two side by side and they trade energy between themselves, and the cables upstream fall quiet. It is one of the cheapest efficiency gains in electrical engineering — and, done carelessly, one of the most effective ways to blow up a capacitor bank.',
  sections: [
    {
      stage: 'history',
      title: 'From synchronous condensers to switched banks',
      blocks: [
        { kind: 'prose', text: `As induction motors spread through industry in the early twentieth century, utilities found their generators and lines loaded with reactive current. Two remedies emerged. **Synchronous condensers** — synchronous motors running without mechanical load and over-excited — supplied reactive power that could be adjusted continuously; they were installed at substations from the 1910s onward. **Static capacitors** were cheaper and had no moving parts, but early paper-and-oil capacitors were bulky and unreliable.

Improvements in capacitor dielectrics after the Second World War — and later the switch to polypropylene film and self-healing metallised designs — made static capacitors the standard choice. Utilities introduced tariffs that penalised low power factor, and industrial sites installed banks at their incoming switchboards, often with automatic controllers switching steps in and out as load varied.

Power electronics added a third option from the 1970s: static var compensators (thyristor-controlled reactors and switched capacitors) and later STATCOMs, voltage-source converters that generate or absorb vars continuously. Synchronous condensers, meanwhile, are returning in grids with high renewable shares, because they also provide inertia and fault current.` },
      ],
    },
    {
      stage: 'need',
      title: 'What a low power factor costs',
      blocks: [
        { kind: 'prose', text: `From [[circ-14|the previous lesson]], a load with power factor $\\cos\\phi$ draws $1/\\cos\\phi$ times the current it would at unity. That excess current has three costs:

- **Losses.** $I^2R$ losses in cables, transformers and the utility network rise with the square of current: at PF 0.7, twice the losses of unity.
- **Capacity.** Every transformer, cable and switchgear item is sized by current. A plant at PF 0.7 uses 43 % more of its transformer's capacity than necessary; adding load may require a larger transformer that compensation would have avoided.
- **Voltage drop.** Reactive current through inductive network impedance causes voltage drop (the $XQ/V$ term), which may push remote equipment below its voltage tolerance.
- **Tariffs.** Utilities charge for reactive energy or for low monthly power factor, to recover the network costs it causes.

Compensating locally removes all four at once.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Cancel the quadrature current',
      blocks: [
        { kind: 'prose', text: `An inductive load's current has an in-phase part (which carries power) and a lagging quadrature part. A capacitor connected in parallel draws a purely leading quadrature current. The two quadrature currents are opposite in direction, so they cancel in the supply conductors, leaving the in-phase current to flow from the source. The load itself is unchanged: same voltage, same current, same power. Only the supply side sees less current.

In terms of power: the load absorbs $Q_L$ vars; the capacitor supplies $Q_C$; the supply provides only $Q_L - Q_C$. Real power is untouched.

**How much?** To move from a power factor $\\cos\\phi_1$ to $\\cos\\phi_2$ at constant real power $P$, the reactive power must fall from $P\\tan\\phi_1$ to $P\\tan\\phi_2$. The capacitor must therefore supply the difference.

**Why not go all the way to unity?** The last few hundredths of power factor need disproportionate capacitance (the tangent curve flattens near zero angle), and with varying loads, aiming for unity risks over-compensation at light load. Targets of 0.95 to 0.98 are typical.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Watch the supply current fall',
      blocks: [
        { kind: 'sim', sim: 'phasor-lab', title: 'Compensating a lagging load', caption: 'The shunt-capacitor slider adds a capacitor bank in parallel with the load. Load current and supply current are read out separately.', task: 'Start at R = 8 Ω, X = +6 Ω (PF 0.8, 23 A). Add capacitors slowly. The supply current falls and the current arrow swings towards the voltage, while the load current and P stay fixed. At about 3.2 kvar the power factor reaches 1.00 and the supply current bottoms out at 18.4 A. Keep going to 6 kvar: the power factor falls again — now leading — and the supply current rises. Over-compensation is as bad as under-compensation.' },
        { kind: 'callout', tone: 'intuition', title: 'Local trade, quiet network', text: `The capacitor and the motor are two tanks of reactive energy, sloshing in opposite phase. Placed next to each other, they pass the energy back and forth directly, a hundred times a second. The network upstream stops carrying that traffic. That is why compensation is most effective close to the load: the closer it is, the more cable is relieved.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What the capacitor sees',
      blocks: [
        { kind: 'prose', text: `A capacitor's reactive output depends on voltage squared and on frequency: $Q_C = V^2\\omega C$. A 10 % voltage drop cuts its output by 19 % — exactly when voltage support is most needed. Synchronous condensers and STATCOMs do better here: a STATCOM's output depends on its current rating, not on voltage squared.

**Harmonics.** A capacitor's impedance falls with frequency, so it draws harmonic currents from any distorted voltage, and it can form a resonant circuit with the network's inductance near a harmonic order ([[circ-10|RLC resonance]]). In installations with significant non-linear loads, banks are **detuned** with series reactors, or replaced by filters.

**Switching.** Energising a capacitor produces an inrush transient: a high-frequency oscillation between the capacitor and the network inductance, with currents many times the rated value and voltage overshoot. Switching a second bank in parallel with one already energised (back-to-back switching) is worse, because the energised bank discharges into the new one through very little inductance. Inrush-limiting reactors, special contactors with pre-insertion resistors, or controlled switching at voltage zero address it.

**Discharge.** A disconnected capacitor stays charged. Discharge resistors bring the voltage down to a safe level within a specified time (IEC 60831 requires 75 V or less within 3 minutes for LV power capacitors), and controllers wait before reconnecting a step.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Sizing the bank',
      blocks: [
        { kind: 'equation',
          tex: 'Q_C = P\\,(\\tan\\phi_1 - \\tan\\phi_2)',
          name: 'Required compensation',
          meaning: `The reactive power a capacitor bank must supply to raise the power factor from $\\cos\\phi_1$ to $\\cos\\phi_2$ at constant real power $P$. Tables of $(\\tan\\phi_1 - \\tan\\phi_2)$ ("multiplying factors") are printed in every capacitor catalogue.`,
          symbols: [
            { sym: 'Q_C', desc: 'capacitor reactive power', unit: 'var' },
            { sym: 'P', desc: 'real power of the load', unit: 'W' },
          ] },
        { kind: 'equation',
          tex: 'C = \\frac{Q_C}{\\omega V^2} \\quad\\text{(single-phase)}, \\qquad C_{\\Delta} = \\frac{Q_C}{3\\omega V_L^2}',
          name: 'Capacitance from reactive power',
          meaning: `For a single-phase capacitor across voltage $V$. In a three-phase bank connected in delta, each of the three capacitors sees the line voltage and supplies a third of the total. Banks are specified by kvar at rated voltage and frequency, rarely by microfarads.`,
          symbols: [{ sym: 'C', desc: 'capacitance', unit: 'F' }] },
        { kind: 'derivation',
          title: 'Why loss reduction is so large',
          steps: [
            { tex: 'I \\propto \\frac{P}{V\\cos\\phi}', why: 'For fixed real power and voltage, current is inversely proportional to power factor.' },
            { tex: '\\frac{P_{\\text{loss},2}}{P_{\\text{loss},1}} = \\left(\\frac{\\cos\\phi_1}{\\cos\\phi_2}\\right)^2', why: 'Losses go as current squared.' },
            { tex: '\\cos\\phi_1 = 0.75 \\to \\cos\\phi_2 = 0.95: \\quad (0.75/0.95)^2 = 0.62', why: 'A typical improvement: losses upstream of the bank fall by 38 %.' },
          ],
          result: `Raising power factor from 0.75 to 0.95 cuts upstream $I^2R$ losses by about 38 % and frees about 21 % of the transformer’s current capacity, at the cost of a capacitor bank — one of the best returns available in an electrical installation.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A plant compensated',
      blocks: [
        { kind: 'example',
          title: '400 kW at power factor 0.75',
          given: `A plant on a 400 V three-phase supply draws 400 kW at a power factor of 0.75 lagging. The target is 0.95.`,
          find: `The bank size, the apparent power and current before and after, and the reduction in upstream losses.`,
          steps: [
            { text: `**Angles and tangents:**`, tex: '\\phi_1 = 41.41°,\\ \\tan\\phi_1 = 0.882; \\quad \\phi_2 = 18.19°,\\ \\tan\\phi_2 = 0.329' },
            { text: `**Bank size:**`, tex: 'Q_C = 400\\times(0.882 - 0.329) = 221\\ \\mathrm{kvar}' },
            { text: `**Before:** $S = 400/0.75 = 533$ kVA,`, tex: 'I = \\frac{533\\,000}{\\sqrt3\\times400} = 770\\ \\mathrm{A}' },
            { text: `**After:** $S = 400/0.95 = 421$ kVA,`, tex: 'I = \\frac{421\\,000}{\\sqrt3\\times400} = 608\\ \\mathrm{A}' },
            { text: `**Upstream loss ratio:**`, tex: '\\left(\\frac{608}{770}\\right)^2 = 0.62' },
          ],
          answer: `A 221 kvar bank (in practice 225 or 250 kvar in standard steps) cuts the supply current from 770 A to 608 A and the upstream losses by 38 %, while the plant’s own equipment is unaffected.`,
          check: `Going to unity would need $400 \\times 0.882 = 353$ kvar — 60 % more capacitance for a further reduction of current from 608 A to 577 A. The diminishing return is why 0.95–0.98 is the usual target. (Three-phase formulas are developed in [[circ-16|the next lesson]].)` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where to put the capacitors',
      blocks: [
        { kind: 'prose', text: `**Individual compensation** at each large motor, switched with it. Relieves all the cabling up to the motor; no controller needed. The capacitor must be sized below the motor's no-load magnetising requirement to avoid self-excitation (see engineering).

**Group compensation** at a sub-distribution board serving several loads.

**Central compensation** at the main switchboard, in automatically switched steps controlled by a power-factor relay. Cheapest per kvar and follows varying load, but relieves only the supply transformer and the network beyond it.

**Utility compensation.** Shunt banks at substations and along distribution feeders support voltage and reduce network losses; switched banks follow daily load cycles.

**Active compensation.** STATCOMs and inverters provide continuously variable, fast reactive power; many solar and battery inverters now include it as a standard function, and grid codes ask for it.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Getting it right in practice',
      blocks: [
        { kind: 'prose', text: `**Measure first.** Log power factor, real and reactive power and harmonic content over at least a full production cycle. Size from the measured reactive demand profile, not from nameplates.

**Check harmonics.** If total harmonic distortion is significant or there are large drives, check the resonant order $h \\approx \\sqrt{S_{\\text{sc}}/Q_C}$ for every step combination, and use detuned (reactor-equipped) banks where necessary. Capacitors in detuned banks must be rated for the voltage rise caused by the reactor.

**Avoid over-compensation.** At light load (nights, weekends) a fixed bank can make the power factor leading, raise the voltage, and incur penalties for exported vars. Use automatic stepped banks, or keep fixed compensation below the minimum reactive load.

**Self-excitation of motors.** A capacitor permanently connected across an induction motor can keep the motor magnetised after the supply is disconnected, while it coasts down. The motor then acts as a generator, producing voltage at its terminals — a hazard to anyone working on it, and a risk of damaging overvoltage. Individual capacitors are therefore limited to about 90 % of the motor's no-load magnetising kvar.

**Ventilation and temperature.** Capacitor life falls rapidly with temperature; banks need ventilation and are usually derated for high ambient temperatures.

**Wait before reconnecting.** Steps must discharge (typically to under 10 % of rated voltage) before being switched in again, or the inrush is far worse.` },
        { kind: 'trial', trial: 'pf-contracts', note: 'Three sites to compensate. Each check you meet in this lesson — the tangent formula, the night-time load, the transformer rating, the resonant order — is one line of the acceptance list.' },
      ],
    },
    {
      stage: 'limitations',
      title: 'What capacitors cannot do',
      blocks: [
        { kind: 'prose', text: `**Distortion is not displacement.** Capacitors correct only the fundamental phase angle. A low power factor caused by harmonic currents ([[circ-14|distortion factor]]) cannot be fixed this way, and capacitors can make it worse through resonance.

**Voltage-dependent output.** Capacitor output falls with the square of voltage, so it collapses when support is most needed during voltage dips.

**Stepped, not smooth.** Switched banks change in steps and react in seconds; they cannot follow fast-changing loads such as welders or arc furnaces, which need thyristor-switched or STATCOM compensation.

**Unbalance.** A balanced three-phase bank cannot correct unbalanced reactive demand between phases; that needs per-phase or active compensation.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c15q1', type: 'numeric',
      prompt: `A 100 kW load runs at power factor 0.80 lagging. How many kvar of capacitors raise it to 0.95?`,
      answer: 42.1, unit: 'kvar', tolerance: 0.02,
      solution: `$\\tan(\\cos^{-1}0.80) = 0.750$; $\\tan(\\cos^{-1}0.95) = 0.329$. $Q_C = 100 \\times (0.750 - 0.329) = 42.1$ kvar. In practice a 40 or 45 kvar standard rating.`,
      hint: `$Q_C = P(\\tan\\phi_1 - \\tan\\phi_2)$.`,
    },
    {
      id: 'c15q2', type: 'mcq',
      prompt: `After a capacitor bank is connected in parallel with a motor, what happens to the motor’s own current?`,
      choices: [
        { text: `It falls`, why: 'The motor sees the same voltage and draws the same current.' },
        { text: `It is unchanged; only the supply current upstream of the capacitor falls`, correct: true, why: 'Correct.' },
        { text: `It rises`, why: 'Nothing about the motor has changed.' },
        { text: `It becomes leading`, why: 'The motor’s current still lags its voltage.' },
      ],
      solution: `The capacitor is in parallel: the motor sees the same voltage and draws exactly the same current, power and reactive power as before. What changes is the current in the conductors upstream of the connection point, where the capacitor's leading current cancels the motor's lagging quadrature component.`,
    },
    {
      id: 'c15q3', type: 'mcq',
      prompt: `Why is compensation to exactly unity power factor rarely specified?`,
      choices: [
        { text: `Because unity power factor is impossible`, why: 'It is achievable at a given load.' },
        { text: `Because the last increments need disproportionate capacitance, and with varying load a unity target risks over-compensation`, correct: true, why: 'Correct.' },
        { text: `Because utilities forbid it`, why: 'They generally welcome it, but penalise leading power factor.' },
        { text: `Because capacitors cannot supply that much`, why: 'Size is not the constraint.' },
      ],
      solution: `$\\tan\\phi$ is flat near zero: going from 0.95 to 1.00 needs as much capacitance again as from 0.80 to 0.95 for a small gain in current. And loads vary; a bank sized for unity at full load leaves the site leading at light load, raising voltage and possibly attracting penalties. Targets of 0.95–0.98 with automatic steps are standard.`,
    },
    {
      id: 'c15q4', type: 'mcq',
      prompt: `What hazard is created by connecting a capacitor larger than the motor’s no-load magnetising reactive power directly across an induction motor?`,
      choices: [
        { text: `The motor runs backwards`, why: 'Direction is unaffected.' },
        { text: `Self-excitation: after disconnection, the coasting motor can act as a generator and produce dangerous voltage at its terminals`, correct: true, why: 'Correct.' },
        { text: `The motor draws more real power`, why: 'Real power is unaffected.' },
        { text: `The power factor becomes zero`, why: 'No.' },
      ],
      solution: `With enough capacitance, the capacitor supplies the motor's magnetising current even after the supply is disconnected, so the motor stays magnetised while it coasts and generates voltage. That voltage can exceed the rated value and appears on terminals assumed to be dead. Individual compensation is therefore limited to about 90 % of no-load magnetising kvar.`,
    },
    {
      id: 'c15q5', type: 'mcq',
      prompt: `During a 15 % voltage dip, how much does a fixed capacitor bank’s reactive output fall?`,
      choices: [
        { text: `15 %`, why: 'Output depends on voltage squared.' },
        { text: `About 28 %`, correct: true, why: 'Correct. $0.85^2 = 0.72$.' },
        { text: `It does not change`, why: 'It depends strongly on voltage.' },
        { text: `It doubles`, why: 'It falls.' },
      ],
      solution: `$Q_C = V^2\\omega C$. At 85 % voltage the output is $0.85^2 = 72$ % of rated: a 28 % reduction, just when voltage support is most needed. STATCOMs and synchronous condensers maintain their output much better during dips, which is one reason they are used for dynamic voltage support.`,
    },
  ],

  problems: [
    {
      id: 'c15p1', level: 1,
      statement: `A single-phase 230 V, 50 Hz load draws 4.2 kW at PF 0.70 lagging. Find the capacitance needed to raise the PF to 0.95, and the supply current before and after.`,
      solution: `$\\tan(\\cos^{-1}0.70) = 1.020$; $\\tan(\\cos^{-1}0.95) = 0.329$.

$Q_C = 4200 \\times (1.020 - 0.329) = 2.90$ kvar.

$C = Q_C/(\\omega V^2) = 2900/(314.2 \\times 52\\,900) = 174\\ \\mu$F.

Current before: $4200/(230 \\times 0.70) = 26.1$ A. After: $4200/(230 \\times 0.95) = 19.2$ A.

Upstream losses fall by $1 - (19.2/26.1)^2 = 46$ %.`,
      answer: `2.90 kvar, about 174 µF; current falls from 26.1 A to 19.2 A.`,
    },
    {
      id: 'c15p2', level: 2,
      statement: `A plant’s 1000 kVA transformer is fully loaded at 0.72 PF. Management wants to add 150 kW of new load (PF 0.85) without replacing the transformer. Is it possible with compensation, and how many kvar are needed to keep the transformer at or below 1000 kVA?`,
      solution: `**Existing load:** $P_1 = 1000 \\times 0.72 = 720$ kW; $Q_1 = 1000 \\times \\sin(\\cos^{-1}0.72) = 694$ kvar.

**New load:** $P_2 = 150$ kW; $Q_2 = 150 \\times \\tan(\\cos^{-1}0.85) = 150 \\times 0.620 = 93$ kvar.

**Total uncompensated:** $P = 870$ kW, $Q = 787$ kvar, $S = \\sqrt{870^2 + 787^2} = 1173$ kVA — 17 % over the rating.

**Allowed reactive power** at 1000 kVA with 870 kW: $Q_{\\max} = \\sqrt{1000^2 - 870^2} = 493$ kvar.

**Compensation required:** $Q_C \\ge 787 - 493 = 294$ kvar. The resulting PF is $870/1000 = 0.87$.

With, say, 350 kvar: $Q = 437$ kvar, $S = 974$ kVA, PF 0.89 — 2.6 % headroom. With 450 kvar: $Q = 337$, $S = 933$ kVA, PF 0.93.

**Yes**, it is possible, and a capacitor bank of roughly 350–450 kvar is far cheaper than a new transformer. Before committing: verify harmonics (a large bank on a 1000 kVA transformer may resonate near the 5th or 7th: $h \\approx \\sqrt{S_{\\text{sc}}/Q_C}$), check the transformer's actual thermal margin, and confirm the cables between transformer and bank can carry the current.`,
      answer: `Uncompensated: 1173 kVA (17 % overload). At least ~294 kvar of compensation brings it to 1000 kVA (PF 0.87); 350–450 kvar gives margin (PF 0.89–0.93). Check harmonic resonance before installing.`,
    },
    {
      id: 'c15p3', level: 3,
      statement: `A factory’s reactive demand varies from 60 kvar at night to 380 kvar on the day shift, with a 400 kVA-equivalent of six-pulse drives among the loads. The supply transformer is 1600 kVA, 6 % impedance, 400 V.

Design a compensation scheme: choose central or distributed, fixed or stepped, detuned or not, and the step sizes. Justify each choice, and describe what the controller should do at night.`,
      solution: `**Central, automatic, stepped.** Demand varies by a factor of six over the day; a fixed bank sized for the day shift (≈ 300 kvar to reach about 0.95) would leave the plant at $60 - 300 = -240$ kvar at night — heavily leading, raising voltage and attracting penalties. An automatically switched bank at the main switchboard tracks the variation. (Individual compensation at the largest constant-speed motors can complement it, but not on motors fed by drives, whose input power factor is set by the drive.)

**Detuned.** Short-circuit level at the busbar: $S_{\\text{sc}} \\approx 1.6/0.06 = 26.7$ MVA. Resonant order for various bank sizes:

| Bank in service | $h = \\sqrt{S_{\\text{sc}}/Q_C}$ |
|---|---|
| 300 kvar | 9.4 |
| 150 kvar | 13.3 |
| 50 kvar | 23 |
| 450 kvar | 7.7 |

With large drives producing 5th, 7th, 11th and 13th harmonics, the resonance will pass close to the 7th, 11th or 13th as steps switch. An undetuned bank is unsafe here. Use a **7 % detuned bank** (tuning frequency 189 Hz), which makes every step inductive at all characteristic harmonics, with capacitors rated for the reactor voltage rise (e.g. 480 V or 525 V rated units on a 400 V system).

**Step sizes.** Total about 350 kvar (effective, at 400 V, including the reactor effect), to reach PF 0.95 at peak with margin. Steps of 25, 50, 50, 75, 75, 75 kvar give a resolution of 25 kvar — fine enough to follow the night-time 60 kvar without overshoot, with enough large steps to keep the number of switching operations reasonable. A binary pattern (25, 50, 100, 200) gives finer control with fewer steps but switches large steps more often.

**Controller behaviour.**
- Target PF 0.95–0.98 lagging, never leading.
- *At night* (60 kvar demand): switch in at most 25–50 kvar; if no step fits without going leading, run uncompensated — a slightly lagging PF at light load costs little.
- Switching delays (tens of seconds) to avoid hunting with fluctuating loads, and a minimum discharge time before a step is reconnected.
- Rotate steps of equal size to equalise wear.
- Alarms: over-temperature, harmonic overcurrent, step failure (measured kvar of a step below expected — a sign of capacitor ageing), and THD above a set limit, disconnecting the bank if resonance develops despite detuning.

**Verify** after commissioning by measuring PF, harmonic currents in the bank and busbar voltage distortion over a full week of production.`,
      answer: `Central automatic bank of ~350 kvar in steps (e.g. 25, 50, 50, 75, 75, 75), 7 % detuned because the resonant order ($\\sqrt{26.7/Q_C}$ ≈ 8–23) sweeps through the drives’ harmonics; capacitors rated for the reactor voltage rise. At night, switch at most 25–50 kvar and never go leading; use delays, discharge times, step rotation and harmonic/temperature alarms.`,
    },
  ],
}
