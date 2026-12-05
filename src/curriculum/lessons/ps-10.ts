import type { WrittenLesson } from './index'

export const ps10: WrittenLesson = {
  id: 'ps-10',
  sections: [
    {
      stage: 'history',
      title: 'Machines that fall out of step',
      blocks: [
        { kind: 'prose', text: `When AC generators were first run in parallel in the 1880s and 1890s, engineers found they sometimes "hunted" — oscillated against each other — or, after a disturbance, slipped out of synchronism altogether, with violent current and torque pulsations. As networks grew and long lines connected distant hydro plants to cities, these **stability** problems began to limit how much power could be sent.

In the 1920s, engineers at General Electric and Westinghouse, among them **R. D. Evans, C. F. Wagner, R. H. Park** and **Edith Clarke**, built the theory: the **swing equation** for a rotor's motion, the **power–angle curve**, and the **equal-area criterion** for whether a machine survives a fault. In 1926 Evans and Wagner, and in the following years Park with his transformation of synchronous-machine equations, laid the foundations; Clarke's step-by-step calculations by hand and on network analysers made studies of real systems possible.

The large blackouts of the late twentieth and early twenty-first centuries — the US Northeast in **1965**, New York in **1977**, the US–Canada blackout of **14 August 2003** (about 50 million people), Italy in **September 2003**, India in **2012** (over 600 million people) and the Iberian Peninsula on **28 April 2025** — each taught lessons about angle, voltage and frequency stability, protection and operating practice. Today, with less spinning inertia and more converters, stability is being re-studied from the ground up.` },
      ],
    },
    {
      stage: 'need',
      title: 'Staying together after a disturbance',
      blocks: [
        { kind: 'prose', text: `A power system is constantly disturbed: faults, line trips, generator trips, load changes. **Stability** is its ability to return to an acceptable operating state afterwards, with nearly all of it still intact. **Reliability** is the broader probability of supplying customers adequately over time.

Stability is classified (IEEE/CIGRE) as:

- **Rotor-angle stability:** synchronous machines remaining in synchronism — *transient* (large disturbances, first swing within ~1 s) and *small-signal* (damping of oscillations).
- **Voltage stability:** maintaining acceptable voltages at all buses — collapse when reactive support is insufficient.
- **Frequency stability:** keeping frequency within limits after a large imbalance between generation and load.
- And, newly recognised, **converter-driven** and **resonance** stability.

Operators run the system so that any single credible contingency leaves it stable and within limits: the **N-1 criterion**.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The swing equation and equal areas',
      blocks: [
        { kind: 'prose', text: `A generator's rotor is driven by mechanical power $P_m$ from its turbine and braked by the electrical power $P_e$ it delivers. Any difference accelerates or decelerates it, changing its angle $\\delta$ relative to the synchronously rotating reference:

$$\\frac{2H}{\\omega_s}\\frac{d^2\\delta}{dt^2} = P_m - P_e$$

with $H$ the **inertia constant** — kinetic energy at synchronous speed divided by rating, typically 2–10 s.

For a generator connected to a large system through reactance $X$, $P_e = P_{max}\\sin\\delta$ with $P_{max} = EV/X$ ([[ps-06|load flow]]).

**A fault** reduces $P_e$ (to zero for a three-phase fault at the terminals). The rotor accelerates, gaining kinetic energy proportional to the **accelerating area** between $P_m$ and the during-fault curve. When the fault is cleared, $P_e$ returns along the post-fault curve — lower if a line has been lost. Above $P_m$, it decelerates the rotor, which must give back all the gained energy (the **decelerating area**) before $\\delta$ reaches the point where the post-fault curve falls back to $P_m$. If it cannot, the machine **loses synchronism**.

That is the **equal-area criterion**. It gives a **critical clearing angle**, and from the swing equation, a **critical clearing time**: the fault must be cleared before it.` },
        { kind: 'sim', sim: 'swing-lab', title: 'Swing lab', caption: 'One generator on an infinite bus. A three-phase fault drops its electrical output; clearing it removes a line. Watch the rotor angle and the equal areas.', task: 'With the defaults, find the clearing time at which the machine just loses synchronism and compare it with the critical time from the equal-area criterion. Then lower H to 3 s: how much faster must protection act?' },
      ],
    },
    {
      stage: 'intuition',
      title: 'A ball rolling in a bowl',
      blocks: [
        { kind: 'prose', text: `Picture the rotor angle as a ball resting in a bowl whose shape is set by the power–angle curve. A fault tilts the bowl and the ball starts rolling uphill, gaining speed. Clear the fault and the bowl tilts back — but the ball has momentum. If it reaches the rim before stopping, it rolls over into the next bowl: the machine slips a pole. If not, it rolls back and oscillates, its swings damped by damper windings and controls.

Inertia is the ball's mass: heavier balls start moving more slowly, giving protection more time. Faster clearing gives the ball less speed. A stronger post-fault network (more lines remaining) makes the bowl deeper.

Frequency behaves similarly at the scale of the whole system. When a large generator trips, the remaining machines' kinetic energy is drawn on to supply the deficit, so frequency falls at a rate set by total inertia — the **RoCoF** — until governors, reserves and fast-acting converters arrest it ([[ps-01|frequency response]]). Less inertia, steeper fall.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Voltage collapse, oscillations and low inertia',
      blocks: [
        { kind: 'prose', text: `**Voltage stability.** Transfer to a load area is limited by the nose of the P–V curve ([[ps-06|load flow]]). Approaching it, voltages fall, constant-power loads draw more current, and tap changers restore distribution voltages — raising demand again — over tens of seconds to minutes. Generators hit reactive limits. The result can be a slow slide ending in sudden **collapse**. Reactive reserves, undervoltage load shedding and tap-changer blocking are defences ([[ps-05|load models]]).

**Small-signal (oscillatory) stability.** Groups of generators swing against each other: local modes at 1–2 Hz, inter-area modes at 0.1–1 Hz across large interconnections. Fast excitation systems can reduce damping; **power system stabilisers** add damping by modulating excitation with speed or power signals. Poorly damped inter-area modes have caused major events and are watched with PMUs ([[ps-14|PMUs]]).

**Frequency stability.** After losing generation $\\Delta P$, initial RoCoF $= \\Delta P f_0/(2 H_{sys} S_{sys})$. Under-frequency load shedding disconnects blocks of load (e.g. from 49.0 Hz in Europe) as a last resort.

**Low inertia.** Inverter-based generation contributes no inherent inertia. **Grid-forming** converters and synthetic inertia, synchronous condensers and fast frequency response are being deployed to compensate ([[pe-12|grid-connected converters]]).

**Reliability.** Planning standards use indices such as **loss-of-load expectation** (LOLE, e.g. 3 hours/year in Great Britain) for generation adequacy, and **SAIDI/SAIFI** (average interruption duration and frequency per customer) for distribution performance.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Stability relations',
      blocks: [
        { kind: 'equation',
          tex: '\\frac{2H}{\\omega_s}\\frac{d^2\\delta}{dt^2} = P_m - P_{max}\\sin\\delta',
          name: 'Swing equation (per unit, classical model)',
          meaning: `Rotor acceleration from the power imbalance. $H = \\tfrac12 J\\omega_m^2/S_{rated}$.`,
          symbols: [
            { sym: 'H', desc: 'inertia constant', unit: 's' },
            { sym: '\\delta', desc: 'rotor angle', unit: 'rad' },
          ] },
        { kind: 'equation',
          tex: '\\int_{\\delta_0}^{\\delta_c}(P_m - P_{e,fault})\\,d\\delta = \\int_{\\delta_c}^{\\delta_{max}}(P_{e,post} - P_m)\\,d\\delta',
          name: 'Equal-area criterion',
          meaning: `Accelerating area must be matched by decelerating area before $\\delta_{max} = \\pi - \\arcsin(P_m/P_{max,post})$.`,
          symbols: [{ sym: '\\delta_c', desc: 'clearing angle', unit: 'rad' }] },
        { kind: 'equation',
          tex: '\\cos\\delta_{cr} = \\frac{P_m(\\delta_{max} - \\delta_0) + P_3\\cos\\delta_{max} - P_2\\cos\\delta_0}{P_3 - P_2}',
          name: 'Critical clearing angle',
          meaning: `$P_2$ and $P_3$ are the amplitudes of the during-fault and post-fault power–angle curves.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{RoCoF} = \\frac{\\Delta P\\,f_0}{2\\sum H_iS_i}',
          name: 'Initial rate of change of frequency',
          meaning: `System-wide, before any control responds.`,
          symbols: [{ sym: '\\Delta P', desc: 'power deficit', unit: 'W' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Critical clearing of a three-phase fault',
      blocks: [
        { kind: 'example',
          title: 'Equal areas and the time protection has',
          given: `A generator ($H = 5$ s, 50 Hz) delivers $P_m = 0.8$ pu to an infinite bus over two parallel lines: $P_{max} = 2.0$ pu. A three-phase fault at the generator end of one line makes $P_e = 0$ during the fault; clearing it trips the line, leaving $P_{max} = 1.6$ pu.`,
          find: `The initial angle, the critical clearing angle and the critical clearing time.`,
          steps: [
            { text: `**Initial and maximum angles:**`, tex: '\\delta_0 = \\arcsin\\frac{0.8}{2.0} = 23.6°, \\qquad \\delta_{max} = 180° - \\arcsin\\frac{0.8}{1.6} = 150°' },
            { text: `**Critical clearing angle** ($P_2 = 0$, $P_3 = 1.6$; angles in radians 0.4115 and 2.618):`, tex: '\\cos\\delta_{cr} = \\frac{0.8(2.618 - 0.4115) + 1.6\\cos 150°}{1.6} = \\frac{1.765 - 1.386}{1.6} = 0.237 \\;\\Rightarrow\\; \\delta_{cr} = 76.3°' },
            { text: `**During the fault** $P_e = 0$, so acceleration is constant:`, tex: '\\frac{d^2\\delta}{dt^2} = \\frac{\\omega_s P_m}{2H} = \\frac{314.16 \\times 0.8}{10} = 25.1\\ \\text{rad/s}^2' },
            { text: `**Critical clearing time:**`, tex: 't_{cr} = \\sqrt{\\frac{2(\\delta_{cr} - \\delta_0)}{25.1}} = \\sqrt{\\frac{2 \\times 0.920}{25.1}} = 0.271\\ \\text{s}' },
          ],
          answer: `$\\delta_0 = 23.6°$; the fault must be cleared before the rotor reaches 76.3°, i.e. within about 270 ms. Cleared at 200 ms the machine survives with a first swing of about 87°; at 280 ms it slips a pole.`,
          check: `Numerical integration of the swing equation (the lab above) confirms it: clearing at 270 ms gives a first swing of about 145°, just inside the 150° limit; 280 ms is lost. Main protection plus breaker typically clears in 80–120 ms, leaving a comfortable margin — but breaker-failure backup at 250–300 ms would not. With $H = 3.5$ s the critical time drops to about 226 ms: lower inertia means less time.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Keeping the system secure',
      blocks: [
        { kind: 'prose', text: `**Fast protection and breakers**: two-cycle breakers and fast unit protection directly buy stability margin ([[ps-08|protection]]).

**Single-pole tripping and auto-reclosing** keep two phases transferring power during single-phase faults.

**Excitation systems and power system stabilisers** boost and damp ([[mach-06|synchronous machines]]).

**Series compensation and FACTS** raise transfer capability; **HVDC** links can modulate power to damp oscillations ([[pe-08|HVDC]]).

**Special protection schemes** (remedial action schemes): pre-planned generator tripping or load shedding triggered by specific contingencies.

**Under-frequency and under-voltage load shedding** as last-resort defences.

**Inertia and fast frequency response markets**, synchronous condensers and grid-forming batteries in low-inertia grids such as Great Britain, Ireland and Australia.

**Dynamic security assessment** in control rooms: online simulation of contingencies every few minutes.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Doing stability studies',
      blocks: [
        { kind: 'prose', text: `**Model what matters.** Generator, exciter, governor and stabiliser models validated against tests; loads with dynamic motor components; converters with vendor-validated models.

**Study credible contingencies.** Faults on every major line with normal and backup clearing times; loss of the largest infeed; loss of a double circuit where common.

**Check all forms.** First-swing angle stability, damping of oscillations (eigenvalue analysis), voltage recovery after faults (including motor stalling), frequency nadir and RoCoF.

**Respect limits in operation.** Transfer limits from studies become operating constraints, updated with system conditions.

**Learn from events.** PMU records of real disturbances validate models and reveal unmodelled behaviour.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the simple picture misses',
      blocks: [
        { kind: 'prose', text: `**The classical model is crude.** Constant EMF behind transient reactance ignores flux decay, excitation and governor action; it suits first-swing screening only.

**Multi-machine systems** have no simple equal-area construction (except for two-machine equivalents); time-domain simulation is needed.

**Blackouts are cascades.** Major events usually combine an initial disturbance with hidden failures, inadequate situational awareness, and protection acting on stressed conditions — beyond any single stability analysis.

**Converter-dominated grids** bring new phenomena: control interactions, weak-grid instability and sub-synchronous oscillations, which phasor models cannot capture.

**Reliability indices average.** A good SAIDI can hide a few customers with very poor supply; indices also weigh outages of all sizes alike.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's10q1', type: 'numeric',
      prompt: `A generator delivers 0.9 pu with $P_{max} = 1.8$ pu. What is its steady-state rotor angle, in degrees?`,
      answer: 30, unit: '°', tolerance: 0.01,
      solution: `$$\\delta_0 = \\arcsin\\frac{0.9}{1.8} = \\arcsin 0.5 = 30°$$`,
      hint: `$P = P_{max}\\sin\\delta$.`,
    },
    {
      id: 's10q2', type: 'mcq',
      prompt: `What does the equal-area criterion compare?`,
      choices: [
        { text: `The kinetic energy gained by the rotor during the fault with the energy the post-fault system can remove before the angle passes its limit`, correct: true, why: 'Correct; areas on the P–δ diagram are energies.' },
        { text: `Generation and load in MW`, why: 'That is power balance, relevant to frequency.' },
        { text: `The areas of two transmission corridors`, why: 'The areas are on the power–angle diagram.' },
        { text: `Fault current before and after clearing`, why: 'Currents are not compared.' },
      ],
      solution: `$\\int (P_m - P_e)d\\delta$ is proportional to the change in the rotor's kinetic energy. During the fault $P_e < P_m$ and the rotor gains energy (accelerating area); afterwards $P_e > P_m$ removes it (decelerating area). Stability requires the second to equal the first before $\\delta$ reaches the unstable equilibrium.`,
    },
    {
      id: 's10q3', type: 'numeric',
      prompt: `A 1000 MW generator trips in a system with total rated capacity 40 GW and average inertia constant 4 s. What is the initial RoCoF, in Hz/s, at 50 Hz?`,
      answer: 0.156, unit: 'Hz/s', tolerance: 0.02,
      solution: `$$\\text{RoCoF} = \\frac{\\Delta P f_0}{2HS} = \\frac{1000 \\times 50}{2 \\times 4 \\times 40\\,000} = \\frac{50\\,000}{320\\,000} = 0.156\\ \\text{Hz/s}$$

(Strictly, the tripped unit's own inertia should be removed from the system total; here it is a 2.5 % correction.)`,
      hint: `$\\Delta P f_0/(2HS)$.`,
    },
    {
      id: 's10q4', type: 'mcq',
      prompt: `Which of these improves transient stability?`,
      choices: [
        { text: `Faster fault clearing`, correct: true, why: 'Correct: it reduces the accelerating area.' },
        { text: `Lower generator inertia`, why: 'Less inertia means faster acceleration — worse.' },
        { text: `Higher line reactance`, why: 'That lowers Pmax — worse.' },
        { text: `Operating at a larger initial angle`, why: 'Less margin to the unstable point — worse.' },
      ],
      solution: `Clearing the fault sooner limits the angle and speed the rotor reaches, shrinking the accelerating area. Higher inertia, stronger networks (lower reactance, more lines), lighter loading (smaller initial angle), fast excitation and fast valving also help.`,
    },
    {
      id: 's10q5', type: 'mcq',
      prompt: `What is the typical frequency range of inter-area oscillations in large interconnections?`,
      choices: [
        { text: `About 0.1–1 Hz`, correct: true, why: 'Correct; groups of machines swing against each other slowly.' },
        { text: `50 Hz`, why: 'That is the system frequency.' },
        { text: `1–5 kHz`, why: 'That range concerns harmonics and converter control.' },
        { text: `They do not oscillate`, why: 'They do; damping is a concern.' },
      ],
      solution: `Large groups of generators in different regions, coupled through relatively weak tie-lines, swing against each other at a few tenths of a hertz. Local plant modes are faster, around 1–2 Hz. Inter-area modes are watched with PMUs and damped by stabilisers and HVDC or FACTS modulation.`,
    },
  ],

  problems: [
    {
      id: 's10p1', level: 1,
      statement: `A 500 MVA generator has $H = 5$ s. What kinetic energy is stored in its rotor at synchronous speed? If its turbine power suddenly exceeds its electrical output by 0.1 pu, what is the initial acceleration of the rotor angle at 50 Hz?`,
      solution: `**Stored energy:** $W = HS = 5 \\times 500 = 2500\\ \\text{MJ}$.

**Acceleration:**

$$\\frac{d^2\\delta}{dt^2} = \\frac{\\omega_s}{2H}(P_m - P_e) = \\frac{314.16}{10} \\times 0.1 = 3.14\\ \\text{rad/s}^2$$

Equivalently, the frequency of this machine would initially rise at $\\Delta P f_0/(2H) = 0.1 \\times 50/10 = 0.5$ Hz/s if it were alone.`,
      answer: `2500 MJ; 3.14 rad/s² (0.5 Hz/s if isolated).`,
    },
    {
      id: 's10p2', level: 2,
      statement: `In the worked example, the fault is instead an unbalanced one during which the generator can still deliver up to $P_{max} = 0.5$ pu. Find the new critical clearing angle. Is the critical clearing time longer or shorter, and why?`,
      solution: `$$\\cos\\delta_{cr} = \\frac{0.8(2.618 - 0.4115) + 1.6\\cos 150° - 0.5\\cos 23.6°}{1.6 - 0.5} = \\frac{1.765 - 1.386 - 0.458}{1.1} = -0.0718$$

$$\\delta_{cr} = 94.1°$$

The critical angle is larger, and the rotor also accelerates more slowly during the fault because some power still flows out ($0.8 - 0.5\\sin\\delta$ instead of 0.8). Both effects lengthen the critical clearing time — the swing lab gives about 0.4 s. This is why unbalanced faults (the large majority) are less onerous for stability than three-phase faults, and why studies use the three-phase fault as the severe case.`,
      answer: `δcr ≈ 94°; the critical clearing time is longer, both because the critical angle is larger and because the rotor accelerates more slowly.`,
    },
    {
      id: 's10p3', level: 3,
      statement: `A distribution network serves 50 000 customers. In a year it suffers three outages: 5000 customers for 90 min, 12 000 customers for 40 min, and 800 customers for 6 h. Compute SAIFI, SAIDI and CAIDI. Comment on what each index hides.`,
      solution: `**Customer interruptions:** $5000 + 12\\,000 + 800 = 17\\,800$.

$$\\text{SAIFI} = \\frac{17\\,800}{50\\,000} = 0.356\\ \\text{interruptions/customer/year}$$

**Customer-minutes:** $5000 \\times 90 + 12\\,000 \\times 40 + 800 \\times 360 = 450\\,000 + 480\\,000 + 288\\,000 = 1\\,218\\,000$.

$$\\text{SAIDI} = \\frac{1\\,218\\,000}{50\\,000} = 24.4\\ \\text{min/customer/year}$$

$$\\text{CAIDI} = \\frac{\\text{SAIDI}}{\\text{SAIFI}} = \\frac{24.4}{0.356} = 68.4\\ \\text{min per interruption}$$

**What they hide.** SAIDI averages over all customers: the 800 who were out for six hours had a very poor year, invisible in a 24-minute average. The 32 200 customers with no outage pull the average down. Indices also usually exclude short interruptions (under 1–3 minutes, counted separately as MAIFI) and "major event days", so a severe storm may not appear at all. And they weigh a hospital and a holiday home equally.`,
      answer: `SAIFI ≈ 0.356, SAIDI ≈ 24.4 min, CAIDI ≈ 68 min; averages hide the worst-served customers, momentary interruptions and excluded major events.`,
    },
  ],
}
