import type { WrittenLesson } from './index'

export const ps14: WrittenLesson = {
  id: 'ps-14',
  sections: [
    {
      stage: 'history',
      title: 'Seeing the grid',
      blocks: [
        { kind: 'prose', text: `Early system operators knew the state of their network from telephone calls: substation attendants read meters and reported by phone, and dispatchers kept the picture on wall maps with pins. **Supervisory control** — operating remote breakers by signalling over telephone or pilot wires — began in the 1920s and 30s, and **telemetry** brought measurements back.

The 1965 Northeast blackout, where operators lacked a clear view of a cascading event, accelerated computer-based control centres. By the 1970s **SCADA** (supervisory control and data acquisition) systems polled remote terminal units every few seconds, and **energy management systems** added software. In 1970 **Fred Schweppe** at MIT published the theory of **power-system state estimation**: combining redundant, noisy measurements with a network model to compute the most likely state of the whole system — an idea now running in every major control centre.

SCADA measures magnitudes, not phase angles, and not simultaneously. In 1988 **Arun Phadke and James Thorp** at Virginia Tech built the first **phasor measurement unit** (PMU), time-stamping voltage and current phasors from GPS so that measurements from distant substations could be compared directly. After the 2003 North American blackout, whose investigation was hampered by unsynchronised records, PMUs were deployed widely; synchrophasor standards (IEEE C37.118, now IEC/IEEE 60255-118-1) followed. Smart meters, from the 2000s, extended visibility down to individual customers.` },
      ],
    },
    {
      stage: 'need',
      title: 'You cannot operate what you cannot see',
      blocks: [
        { kind: 'prose', text: `To keep a power system secure an operator must know, continuously:

- the **topology** — which breakers are open or closed;
- **flows, voltages and frequency** throughout the network;
- the **margins** to limits and the result of contingencies ([[ps-10|security]]);
- **events** — faults, trips, oscillations — as they happen.

And to control it: open and close breakers, change taps, dispatch generators, shed load — remotely and reliably.

Measurements are never complete or perfect: some buses have no instruments, some readings are wrong, some are delayed. The question **"is the network state observable from the measurements we have?"** has a precise mathematical answer, and the answer determines whether state estimation, and everything built on it, can work. At distribution level, with millions of customers and increasing DG, visibility has historically been very poor ([[ps-12|distributed generation]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The layers of monitoring',
      blocks: [
        { kind: 'prose', text: `**SCADA.** Remote terminal units (RTUs) or substation gateways collect analogue measurements (MW, Mvar, kV, A, tap positions) and status (breaker open/closed, alarms), and send them to the control centre, typically every 2–10 seconds, over protocols such as IEC 60870-5-101/104, DNP3 or, within substations, IEC 61850. Operators send controls back.

**State estimation.** Every few seconds to minutes, the EMS combines all measurements with the network model to estimate bus voltage magnitudes and angles by **weighted least squares**, detects and removes **bad data**, and checks **observability**. The estimate feeds contingency analysis and operator displays.

**Synchrophasors (PMUs).** Sample voltages and currents, compute their fundamental-frequency phasors referenced to UTC (from GPS or precision time protocol), and stream them at 25–60 (up to 100–120) frames per second. **Phasor data concentrators** align streams by time stamp; **wide-area monitoring systems** (WAMS) display angle differences across the grid, detect oscillations, and record disturbances.

**Smart meters and distribution sensing.** Energy and voltage at customers every 15–60 minutes (sometimes faster), outage notifications, line sensors and micro-PMUs on feeders.

**Disturbance recorders and relays** record high-resolution waveforms of faults ([[ps-08|protection]]).

**Time synchronisation** ties it together: SCADA to about a second, PMUs to about a microsecond.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Snapshots versus film',
      blocks: [
        { kind: 'prose', text: `SCADA is like a series of photographs taken by different people at slightly different moments, each showing only how bright something is. State estimation stitches them into one consistent picture, filling gaps from the network model, and recognises a photo that cannot be right.

PMUs are synchronised film cameras: they record not only magnitudes but **phase angles** — the quantity that, more than any other, tells how stressed a transmission corridor is ([[ps-06|load flow]]) — tens of times a second, all stamped with the same clock. Watching the angle between two regions grow, or oscillate at 0.3 Hz with shrinking damping, gives warnings that SCADA cannot.

Observability is the question of whether you have enough independent cameras, in the right places, to reconstruct the whole scene. Redundancy — more measurements than strictly needed — lets you spot a camera that is lying.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Estimating, timing and trusting',
      blocks: [
        { kind: 'prose', text: `**Weighted least squares.** With measurements $\\mathbf z = \\mathbf h(\\mathbf x) + \\mathbf e$, find the state $\\mathbf x$ (voltage magnitudes and angles) minimising $\\sum (z_i - h_i(\\mathbf x))^2/\\sigma_i^2$. Accurate meters get larger weights. The nonlinear problem is solved iteratively with the **gain matrix** $\\mathbf G = \\mathbf H^T\\mathbf W\\mathbf H$.

**Observability.** The state is observable if $\\mathbf H$ has full rank — enough independent measurements. A network of $n$ buses has $2n - 1$ states (one angle is the reference); **redundancy** (measurements per state) of about 1.7–2.2 is typical, giving the ability to detect and identify bad data. Topological observability analysis finds unobservable islands; **pseudo-measurements** (forecast loads) fill gaps, especially in distribution.

**Bad data.** Large normalised residuals ($r_i/\\sigma_{r_i}$) flag gross errors — wrong scaling, failed transducers, wrong breaker status. Topology errors are worse than analogue ones.

**Phasor estimation.** A PMU estimates the phasor over a window (typically one to a few cycles) with a DFT or similar filter. During frequency deviations and transients the estimate is approximate; standards specify accuracy as **total vector error** (TVE), typically 1 % in steady state — about 0.57° of phase, i.e. about 32 µs of time error at 50 Hz. Hence the need for microsecond-accurate time.

**Linear state estimation.** With enough PMUs, voltage and current phasors are linear in the state; estimation becomes a single non-iterative step, at the PMU rate.

**Latency and bandwidth.** SCADA: seconds. PMU streams: tens to hundreds of milliseconds end to end — enough for monitoring and some wide-area protection and control.

**Cyber security.** SCADA was designed for closed networks; today's systems are connected and are targets — the 2015 and 2016 attacks on Ukrainian distribution grids opened breakers remotely through compromised SCADA.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Estimation and synchrophasors',
      blocks: [
        { kind: 'equation',
          tex: '\\hat{\\mathbf x} = \\arg\\min_{\\mathbf x}\\,[\\mathbf z - \\mathbf h(\\mathbf x)]^T\\mathbf W[\\mathbf z - \\mathbf h(\\mathbf x)], \\qquad \\mathbf W = \\text{diag}(1/\\sigma_i^2)',
          name: 'Weighted least-squares state estimation',
          meaning: `For a linear model $\\mathbf z = \\mathbf H\\mathbf x + \\mathbf e$, the solution is $\\hat{\\mathbf x} = (\\mathbf H^T\\mathbf W\\mathbf H)^{-1}\\mathbf H^T\\mathbf W\\mathbf z$.`,
          symbols: [{ sym: '\\sigma_i', desc: 'measurement standard deviation', unit: 'varies' }] },
        { kind: 'equation',
          tex: '\\text{TVE} = \\frac{|\\hat X - X|}{|X|}, \\qquad \\Delta\\phi = 2\\pi f\\,\\Delta t',
          name: 'Total vector error and timing error',
          meaning: `A time error $\\Delta t$ appears as a phase error; at 50 Hz, 1 µs gives 0.018°.`,
          symbols: [{ sym: '\\Delta t', desc: 'time-stamp error', unit: 's' }] },
        { kind: 'equation',
          tex: '\\rho = \\frac{m}{2n - 1}',
          name: 'Measurement redundancy',
          meaning: `Number of measurements $m$ per state variable for an $n$-bus network. Must exceed 1 for observability; well above 1 to detect and identify bad data.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Estimating a line flow and catching a bad meter',
      blocks: [
        { kind: 'example',
          title: 'A two-bus DC state estimator',
          given: `Two buses joined by a line of reactance 0.1 pu; bus 1 is the angle reference. Three meters, equally accurate: line flow $P_{12} = 0.62$, injection at bus 1 $P_1 = 0.58$, injection at bus 2 $P_2 = -0.60$ pu. DC model: $P_{12} = P_1 = -10\\theta_2$, $P_2 = +10\\theta_2$.`,
          find: `The estimated angle and flow, and the residuals. Then repeat if the $P_{12}$ meter reads 0.92 because of a scaling error.`,
          steps: [
            { text: `**Model:** $\\mathbf H = [-10, -10, 10]^T$, $\\mathbf W = \\mathbf I$:`, tex: '\\hat\\theta_2 = \\frac{\\mathbf H^T\\mathbf z}{\\mathbf H^T\\mathbf H} = \\frac{-6.2 - 5.8 - 6.0}{300} = -0.060\\ \\text{rad}' },
            { text: `**Estimated flow** $\\hat P_{12} = 0.60$ pu. **Residuals:** $0.62 - 0.60 = +0.02$, $0.58 - 0.60 = -0.02$, $-0.60 + 0.60 = 0$ — all small, consistent.` },
            { text: `**With the bad reading** 0.92:`, tex: '\\hat\\theta_2 = \\frac{-9.2 - 5.8 - 6.0}{300} = -0.070, \\quad \\hat P_{12} = 0.70' },
            { text: `**Residuals:** $+0.22$, $-0.12$, $+0.10$. The largest points at the $P_{12}$ meter.` },
          ],
          answer: `With good data the estimate is 0.60 pu, smoothing ±0.02 pu of meter noise. A 0.30 pu error on one meter pulls the estimate to 0.70 pu and leaves a residual pattern with its largest value at that meter; removing it and re-estimating restores 0.59 pu from the remaining two.`,
          check: `Here all three measurements carry the same information about one state, so redundancy is 3; with only one measurement, a bad value could never be detected, and with two it could be detected but not attributed to a meter. Real estimators use normalised residuals, which account for each measurement's sensitivity; the principle is the same.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What monitoring enables',
      blocks: [
        { kind: 'prose', text: `**Control-room operation:** state estimation, contingency analysis, alarms, remote switching.

**Wide-area situational awareness:** angle differences across interconnections, frequency maps, oscillation detection and mode damping estimation from PMU data ([[ps-10|stability]]).

**Event analysis:** reconstructing disturbances from time-aligned PMU and relay records — as after the 2003 blackouts and every major event since.

**Model validation:** comparing recorded responses of generators and loads with their models.

**Wide-area protection and control:** special protection schemes triggered by PMU measurements; adaptive islanding.

**Distribution:** fault location from smart-meter outage reports; voltage monitoring for PV hosting; outage management; detecting energy theft.

**Railway power supply:** SCADA for traction substations, monitoring catenary voltage and feeder currents along lines.

**Research and data-driven methods:** PMU and smart-meter data for fault detection, classification and location with machine learning, which depend on accurate, time-aligned, labelled data.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building trustworthy observability',
      blocks: [
        { kind: 'prose', text: `**Place meters for observability and redundancy.** Optimal PMU placement: with current measurements on all branches at a bus, one PMU observes it and its neighbours; roughly a quarter to a third of buses suffice for full observability.

**Keep the model and topology right.** Many estimation failures come from wrong breaker status or parameters, not from meters ([[ps-05|network modelling]]).

**Synchronise time robustly.** GPS can be lost or spoofed; precision time protocol (IEEE 1588) over substation networks, holdover oscillators and monitoring of time quality are needed.

**Validate data streams.** Missing frames, duplicated time stamps, stale values and wrong scaling corrupt analysis; data-quality flags must be respected.

**Secure the system.** Network segregation, authentication, encryption where possible, monitoring for intrusion, and defence in depth (IEC 62351, NERC CIP).

**Store and label data.** Archived PMU and event data, with their context, are what later analysis and learning methods depend on.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What we still cannot see',
      blocks: [
        { kind: 'prose', text: `**Distribution is largely unobservable.** Few measurements per feeder, behind-the-meter generation, and pseudo-measurements of uncertain quality.

**Phasors assume steady state.** During faults and fast transients a phasor is an approximation; point-on-wave data are needed for some analyses.

**Data volume.** Thousands of PMUs at 50 frames per second generate terabytes; extracting useful information is a challenge.

**Latency limits control.** Wide-area control must tolerate communication delays and failures.

**Trust.** Cyber attacks can inject false data designed to pass bad-data detection; estimators and operators must be robust to deliberately misleading measurements.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's14q1', type: 'numeric',
      prompt: `A PMU's time stamp is off by 10 µs. What phase error, in degrees, does this cause at 50 Hz?`,
      answer: 0.18, unit: '°', tolerance: 0.01,
      solution: `$$\\Delta\\phi = 360° \\times f \\times \\Delta t = 360 \\times 50 \\times 10\\times10^{-6} = 0.18°$$`,
      hint: `One period (20 ms) is 360°.`,
    },
    {
      id: 's14q2', type: 'numeric',
      prompt: `A 30-bus network has 120 measurements. What is the measurement redundancy?`,
      answer: 2.034, unit: '—', tolerance: 0.01,
      solution: `States: $2 \\times 30 - 1 = 59$ (one reference angle). Redundancy $= 120/59 = 2.03$.`,
      hint: `States = 2n − 1.`,
    },
    {
      id: 's14q3', type: 'mcq',
      prompt: `What can a PMU measure that conventional SCADA cannot?`,
      choices: [
        { text: `Voltage and current phase angles synchronised to a common time reference`, correct: true, why: 'Correct.' },
        { text: `Breaker status`, why: 'SCADA measures status.' },
        { text: `Real power`, why: 'SCADA measures MW.' },
        { text: `Voltage magnitude`, why: 'SCADA measures kV.' },
      ],
      solution: `PMUs time-stamp phasors against UTC to microsecond accuracy, so angles at different substations can be compared directly. They also report frequency and its rate of change, at tens of frames per second compared with SCADA's seconds.`,
    },
    {
      id: 's14q4', type: 'mcq',
      prompt: `Why is measurement redundancy needed in state estimation?`,
      choices: [
        { text: `To filter noise and to detect and identify bad measurements`, correct: true, why: 'Correct.' },
        { text: `To make the estimation faster`, why: 'More measurements make it slightly slower.' },
        { text: `Because each measurement is used only once a day`, why: 'Measurements are used every cycle.' },
        { text: `Redundancy is not needed`, why: 'Without it, bad data cannot be detected.' },
      ],
      solution: `With exactly as many measurements as states, the estimator reproduces every measurement, right or wrong. Extra measurements make the system overdetermined, so inconsistent data produce residuals that reveal errors and can be traced to the faulty measurement.`,
    },
    {
      id: 's14q5', type: 'mcq',
      prompt: `Who built the first phasor measurement unit, in 1988?`,
      choices: [
        { text: `Arun Phadke and James Thorp`, correct: true, why: 'Correct, at Virginia Tech.' },
        { text: `Fred Schweppe`, why: 'Schweppe founded power-system state estimation around 1970.' },
        { text: `Merz and Price`, why: 'They devised differential protection in 1904.' },
        { text: `Robert Lasseter`, why: 'Lasseter is associated with the CERTS microgrid concept.' },
      ],
      solution: `Phadke and Thorp's work on symmetrical-component distance relaying led them to synchronised phasor measurement; their first PMU prototypes at Virginia Tech used GPS for time synchronisation.`,
    },
  ],

  problems: [
    {
      id: 's14p1', level: 1,
      statement: `Total vector error is limited to 1 % in steady state. If the magnitude is perfect, what phase error does 1 % TVE allow, and what timing error is that at 50 Hz?`,
      solution: `With perfect magnitude, TVE $\\approx |e^{j\\Delta\\phi} - 1| \\approx \\Delta\\phi$ (radians):

$$\\Delta\\phi = 0.01\\ \\text{rad} = 0.573°$$

$$\\Delta t = \\frac{0.573}{360 \\times 50} = 31.8\\ \\mu\\text{s}$$

So the whole budget — time source, sampling, filtering — must keep timing well below about 30 µs; in practice clocks of about 1 µs are used to leave margin for the rest.`,
      answer: `0.573° (0.01 rad), equivalent to about 32 µs at 50 Hz.`,
    },
    {
      id: 's14p2', level: 2,
      statement: `In the worked example, the measurement weights are changed: the line-flow meter is twice as accurate (σ halved, weight × 4) as the two injection meters. With the correct readings (0.62, 0.58, −0.60), find the new estimate of $P_{12}$.`,
      solution: `$\\mathbf W = \\text{diag}(4, 1, 1)$:

$$\\mathbf H^T\\mathbf W\\mathbf z = 4(-10)(0.62) + (-10)(0.58) + 10(-0.60) = -24.8 - 5.8 - 6.0 = -36.6$$

$$\\mathbf H^T\\mathbf W\\mathbf H = 4 \\times 100 + 100 + 100 = 600$$

$$\\hat\\theta_2 = -0.061, \\qquad \\hat P_{12} = 0.610\\ \\text{pu}$$

The estimate moves towards the more trusted meter (0.62), but not all the way: the other two still carry information. Wrong weights — trusting a poor meter — bias the estimate.`,
      answer: `$\\hat P_{12} = 0.610$ pu, pulled towards the more accurate line-flow reading.`,
    },
    {
      id: 's14p3', level: 3,
      statement: `A 7-bus radial chain (buses 1–2–3–4–5–6–7 joined in a line). A PMU at a bus measures its voltage phasor and the currents in all branches connected to it, which makes that bus and its immediate neighbours observable. Find the minimum number of PMUs and their placement for full observability. What happens if one of them fails, and how would you add robustness?`,
      solution: `Each PMU observes itself and its neighbours: at bus $k$ it covers $k-1, k, k+1$.

**Minimum placement:** buses 2 and 5 cover 1–3 and 4–6; bus 7 is left. Try 2, 5, 7 — or more efficiently 2 and 6 cover 1–3 and 5–7, leaving 4. Any two PMUs cover at most 6 buses, so **3 PMUs** are needed, e.g. at **2, 4, 6** (covering 1–3, 3–5, 5–7, with overlaps at 3 and 5) or 2, 5, 7.

**One failure.** With PMUs at 2, 4, 6, only buses 3 and 5 are seen twice: losing the PMU at 4 leaves bus 4 unobservable, losing 2 loses buses 1 and 2, losing 6 loses buses 6 and 7.

**Robustness.** Place PMUs so every bus is covered at least twice ("N-1 observable"). On a chain that is costly: the end buses force PMUs at 1, 2, 6 and 7, and bus 4 needs two of 3, 4, 5 — six PMUs, e.g. at 1, 2, 4, 5, 6, 7. More economically, combine PMUs with SCADA measurements and pseudo-measurements so a PMU loss degrades accuracy rather than observability. Optimal placement under such constraints is an integer programming problem solved for real networks with thousands of buses.`,
      answer: `Three PMUs (e.g. at buses 2, 4, 6). Any single failure leaves a bus unobservable; double coverage of every bus, or backup from SCADA and pseudo-measurements, provides robustness.`,
    },
  ],
}
