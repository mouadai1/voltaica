import type { WrittenLesson } from './index'

export const ren04: WrittenLesson = {
  id: 'ren-04',
  sections: [
    {
      stage: 'history',
      title: 'Hill climbing on a moving hill',
      blocks: [
        { kind: 'prose', text: `Early PV systems had no tracking at all. A panel connected directly to a battery was forced to operate at the battery's voltage, wherever that fell on its I–V curve; designers chose the number of cells so that the battery voltage landed near the knee on a typical day, and accepted the loss.

As PV moved to switch-mode converters in the 1970s and 80s, notably in spacecraft power systems and then terrestrial grid-tied inverters, the converter's duty cycle could set the panel's operating voltage freely ([[pe-04|boost converter]]). That raised the question of how to find the best one when irradiance and temperature keep changing. The simplest answer — nudge the operating point, see whether power went up, and keep going if it did — is the **perturb and observe** (P&O) or hill-climbing method, used in some of the earliest MPPT implementations and still the most common. In 1995 **Hussein, Muta, Hoshino and Osakada** published the **incremental conductance** method, which uses the slope of the I–V curve to tell which side of the peak the operating point is on.

The rise of residential PV, with partial shading from chimneys and trees, exposed the weakness of local hill climbing: the P–V curve can have several peaks. From the 2000s, inverter makers added periodic global scans, and researchers proposed particle-swarm and other global-search methods. The European standard **EN 50530** (2010) defined how to test MPPT efficiency, both static and under ramps of irradiance.` },
      ],
    },
    {
      stage: 'need',
      title: 'The peak keeps moving',
      blocks: [
        { kind: 'prose', text: `The maximum power point moves continually ([[ren-02|I–V characteristics]]):

- with **irradiance**, mostly in current, over seconds as clouds pass;
- with **temperature**, mostly in voltage, over minutes;
- with **shading**, which can create several local maxima and make the global one jump;
- with **ageing** and soiling, slowly.

A converter operating even a few per cent away from the MPP wastes energy every second of every day. An MPPT algorithm must therefore:

- **find** the MPP from any starting point, including the global one under shade;
- **follow** it as conditions change, without being confused by changes it did not cause;
- **settle** with little oscillation around it;
- be **simple** and **robust** to measurement noise, running on a modest microcontroller ([[elec-09|microcontrollers]]).

These goals conflict: fast tracking needs large steps; small steady-state oscillation needs small ones.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Three families of method',
      blocks: [
        { kind: 'prose', text: `**Perturb and observe (hill climbing).** Change the operating voltage (or the converter duty cycle) by a small step. If power increased, keep stepping the same way; if it decreased, reverse. In steady state it oscillates around the MPP, typically among three points. Its step size sets the compromise between speed and oscillation.

**Incremental conductance (IncCond).** At the MPP, $dP/dV = 0$. Since $P = VI$, $dP/dV = I + V\\,dI/dV$, so the MPP satisfies

$$\\frac{dI}{dV} = -\\frac{I}{V}$$

Left of the peak, $dI/dV > -I/V$; right of it, $dI/dV < -I/V$. Comparing the incremental conductance $\\Delta I/\\Delta V$ with the instantaneous conductance $-I/V$ tells the algorithm which way to move, and in principle it can stop moving once at the MPP. In practice noise means it still dithers; its main advantage is better behaviour under changing irradiance.

**Model-based and fractional methods.** **Fractional open-circuit voltage**: $V_{mp} \\approx kV_{oc}$ with $k \\approx 0.76$–0.85 for silicon; periodically interrupt operation to measure $V_{oc}$ and set $V = kV_{oc}$. **Fractional short-circuit current**: $I_{mp} \\approx 0.9$–0.95 $I_{sc}$. Cheap, but never exactly at the MPP, and they lose energy during measurement.

**Global methods.** Under partial shading, a periodic **sweep** of the whole voltage range (every few minutes) finds the global peak, after which P&O tracks locally. Metaheuristics (particle swarm optimisation and others) and methods exploiting the known spacing of peaks (near multiples of about 80 % of a substring's $V_{oc}$) are also used.` },
        { kind: 'sim', sim: 'pv-lab', title: 'Tracking the maximum power point', caption: 'Switch on the P&O tracker: it starts at the chosen voltage and climbs with a fixed step. The chip shows the average power it settles at, relative to the true global maximum.', task: 'With no shading, compare step sizes of 0.5, 1 and 4 V. Then shade substring 3 to 50 % and start the tracker at 44 V, then at 20 V. Which peak does it find each time?' },
      ],
    },
    {
      stage: 'intuition',
      title: 'Walking up a hill in fog',
      blocks: [
        { kind: 'prose', text: `P&O is a walker in fog on a hill, able to sense only whether each step went up or down. Long strides get to the top quickly but overshoot back and forth across it; short steps settle close to the top but take ages to arrive, and lag behind if the hill itself is moving.

Two things fool the walker. If the whole hill rises while they step downhill — a cloud clearing — they feel "up" and keep going the wrong way: P&O drifts away from the MPP during fast irradiance ramps. And if there are two hills, the walker stops on whichever summit is nearest, never knowing a higher one exists — the partial-shading trap. The cure for the first is to compare changes carefully (or use incremental conductance, or a three-point check); for the second, an occasional look around the whole landscape — a global sweep.

Fractional $V_{oc}$ is a walker who knows the summit is always about four-fifths of the way along the ridge: quick and cheap, close but never exact.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Converters, step sizes and dynamics',
      blocks: [
        { kind: 'prose', text: `**The actuator.** MPPT acts through a DC–DC stage or the inverter itself. With a boost converter feeding a fixed DC bus $V_o$, $V_{pv} = V_o(1 - D)$ ([[pe-04|boost converter]]), so each duty-cycle step $\\Delta D$ moves the PV voltage by $V_o\\,\\Delta D$. Many designs instead regulate $V_{pv}$ with an inner control loop and let MPPT command its reference, giving cleaner dynamics ([[pe-11|control loops]]).

**Sampling period.** After each step, the converter and the PV capacitance must settle before power is measured; the MPPT period must exceed the settling time (milliseconds to tens of milliseconds), or the algorithm reacts to its own transients.

**Oscillation loss.** Near the peak, $P \\approx P_{mp} - \\tfrac12|P''|(V - V_{mp})^2$. With step $\\Delta V$, P&O cycles among points at about $\\pm\\Delta V$, losing on average roughly $\\tfrac13|P''|\\Delta V^2$: the loss grows with the **square** of the step.

**Adaptive steps.** Using a step proportional to $|dP/dV|$ gives large steps far from the peak and small ones near it, combining speed and accuracy.

**Noise.** Power measurements have noise and ripple (at the switching frequency and, in single-phase inverters, at twice the grid frequency); averaging and minimum-step thresholds prevent random walk.

**Irradiance ramps.** EN 50530 tests ramps from slow (a few W/m² per second) to fast (100 W/m² per second); dynamic efficiencies of good trackers stay above 99 %.` },
      ],
    },
    {
      stage: 'principles',
      title: 'MPPT relations',
      blocks: [
        { kind: 'equation',
          tex: '\\frac{dP}{dV} = I + V\\frac{dI}{dV} = 0 \\;\\Longleftrightarrow\\; \\frac{dI}{dV} = -\\frac{I}{V}',
          name: 'Incremental conductance condition',
          meaning: `At the MPP the incremental conductance equals minus the instantaneous conductance.`,
          symbols: [{ sym: 'dI/dV', desc: 'incremental conductance', unit: 'S' }] },
        { kind: 'equation',
          tex: '\\eta_{MPPT} = \\frac{\\int P_{actual}\\,dt}{\\int P_{mp}\\,dt}',
          name: 'Tracking efficiency (EN 50530)',
          meaning: `Energy extracted divided by the energy available at the true MPP, statically or over an irradiance profile.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\Delta P_{avg} \\approx \\tfrac13\\,|P\'\'|\\,\\Delta V^2',
          name: 'Average P&O oscillation loss (three-point cycle)',
          meaning: `Grows with the square of the step size; $P''$ is the curvature of the P–V curve at the peak.`,
          symbols: [{ sym: 'P\'\'', desc: 'd²P/dV² at the MPP', unit: 'W/V²' }] },
        { kind: 'equation',
          tex: 'V_{mp} \\approx k\\,V_{oc}, \\quad k \\approx 0.76\\text{–}0.85; \\qquad I_{mp} \\approx 0.9\\text{–}0.95\\,I_{sc}',
          name: 'Fractional methods',
          meaning: `Empirical proportions for crystalline silicon; $k$ varies with temperature and irradiance.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Tuning P&O on the 500 W module',
      blocks: [
        { kind: 'example',
          title: 'Step size, oscillation loss and the fractional method',
          given: `The 500 W module of the bench at STC: $V_{mp} = 40.25$ V, $V_{oc} = 49.4$ V, curvature at the peak $P'' \\approx -5.8\\ \\text{W/V}^2$ (from the model).`,
          find: `The P&O oscillation loss for steps of 1 V and 4 V; the energy lost by fractional-$V_{oc}$ tracking with a fixed $k = 0.815$ at 65 °C and at 200 W/m².`,
          steps: [
            { text: `**1 V step:**`, tex: '\\Delta P \\approx \\tfrac13 \\times 5.8 \\times 1^2 = 1.9\\ \\text{W} \\;(0.4\\ \\%)' },
            { text: `**4 V step:**`, tex: '\\Delta P \\approx \\tfrac13 \\times 5.8 \\times 16 = 31\\ \\text{W} \\;(6\\ \\%)' },
            { text: `**Simulated P&O** (the bench's algorithm): 99.7 % of $P_{mp}$ at 1 V, 95.6 % at 4 V; from 30 V it reaches within 1 % of the peak in 8 steps at 1 V, 17 steps at 0.5 V.` },
            { text: `**Fractional $V_{oc}$.** At STC $V_{mp}/V_{oc} = 0.815$ exactly. From the model: at 65 °C the true ratio is 0.789 and operating at $0.815V_{oc}$ captures 99.1 % of the maximum; at 200 W/m² the ratio is 0.853 and it captures 98.5 %.` },
          ],
          answer: `A 1 V step costs about 0.3–0.4 % in oscillation; a 4 V step about 4–6 %, since loss grows with the step squared. A fixed-fraction tracker loses 1–1.5 % away from the conditions it was tuned for, plus its measurement interruptions.`,
          check: `The quadratic estimate (6 %) is slightly pessimistic against simulation (4.4 %) because a large step does not always produce a symmetric three-point cycle. The compromise in practice: steps of about 0.5–1 % of $V_{oc}$, or an adaptive step; a 1 % loss on a 100 MW plant is about 1 MW, continuously.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where MPPT runs',
      blocks: [
        { kind: 'prose', text: `**String and central inverters:** one MPPT per input, P&O or IncCond with periodic global scans; multiple MPPT inputs for different roof orientations ([[ren-03|array design]]).

**Microinverters and DC optimisers:** module-level MPPT, removing mismatch and most shading losses.

**Off-grid charge controllers:** MPPT controllers convert panel voltage to battery voltage, gaining 10–30 % over simple PWM controllers, especially in cold weather ([[ren-06|batteries]]).

**Wind turbines:** analogous MPPT on the power–speed curve, via tip-speed-ratio or hill-climbing control ([[ren-05|wind]]).

**Curtailment and grid support:** inverters deliberately operate *off* the MPP to hold reserve power for frequency response or to respect export limits — MPPT run in reverse ([[ps-12|DG integration]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Implementing a good tracker',
      blocks: [
        { kind: 'prose', text: `**Measure cleanly:** synchronous sampling, averaging over whole switching or grid-ripple periods.

**Separate the loops:** a fast inner voltage loop and a slow MPPT outer loop, with the MPPT period longer than the inner loop's settling time.

**Use adaptive steps** or step size tied to $|\\Delta P/\\Delta V|$, with a floor to avoid stalling.

**Guard against irradiance ramps:** check whether the change in power is consistent with the change in voltage, or use a three-point comparison.

**Scan globally** every few minutes or when power drops unexpectedly; the scan itself costs energy, so keep it short.

**Handle limits:** current limits, voltage windows and thermal derating interact with MPPT; make sure the tracker recovers smoothly after a limit.

**Test to EN 50530** static and dynamic profiles.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What MPPT cannot fix',
      blocks: [
        { kind: 'prose', text: `**Mismatch within a string.** One MPPT for a whole string can only find the string's MPP, not each module's; module-level electronics address this at extra cost.

**Global search costs energy** and time; very frequent scans cancel their benefit.

**Converter limits.** If the MPP lies outside the converter's voltage window, the tracker can only operate at the window's edge.

**Models of tracking efficiency** depend on realistic irradiance variability, which is site-specific.

**Algorithm comparisons in the literature** often use idealised simulations; field performance differences between good commercial trackers are usually below 1 %.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r4q1', type: 'mcq',
      prompt: `What condition holds at the maximum power point?`,
      choices: [
        { text: `dI/dV = −I/V`, correct: true, why: 'Correct, from dP/dV = 0.' },
        { text: `dI/dV = I/V`, why: 'Sign is wrong.' },
        { text: `I = Isc`, why: 'That is short circuit.' },
        { text: `V = Voc`, why: 'That is open circuit.' },
      ],
      solution: `$P = VI$, so $dP/dV = I + V\\,dI/dV$. Setting it to zero gives $dI/dV = -I/V$: the slope of the I–V curve equals minus the ratio $I/V$.`,
    },
    {
      id: 'r4q2', type: 'numeric',
      prompt: `A boost converter feeds a 600 V DC bus from a PV string. What PV voltage, in volts, corresponds to a duty cycle of 0.4?`,
      answer: 360, unit: 'V', tolerance: 0.01,
      solution: `$$V_{pv} = V_o(1 - D) = 600 \\times 0.6 = 360\\ \\text{V}$$`,
      hint: `Boost: $V_o = V_{in}/(1 - D)$.`,
    },
    {
      id: 'r4q3', type: 'numeric',
      prompt: `Using the three-point estimate, how much larger is P&O's oscillation loss with a 3 V step than with a 1 V step?`,
      answer: 9, unit: '×', tolerance: 0.01,
      solution: `Loss scales with the step squared: $(3/1)^2 = 9$.`,
      hint: `$\\Delta P \\propto \\Delta V^2$.`,
    },
    {
      id: 'r4q4', type: 'mcq',
      prompt: `Why can perturb-and-observe move the wrong way during a rapid increase in irradiance?`,
      choices: [
        { text: `It attributes the power increase caused by the sunlight to its own last step, and keeps stepping in that direction even if it was away from the MPP`, correct: true, why: 'Correct.' },
        { text: `It cannot measure power when irradiance changes`, why: 'It measures power; it misinterprets the cause.' },
        { text: `The MPP voltage doubles`, why: 'The MPP voltage changes only a little with irradiance.' },
        { text: `It switches to fractional Voc automatically`, why: 'Not inherently.' },
      ],
      solution: `P&O compares power before and after its own perturbation. If irradiance rises during the interval, power rises regardless of direction, so a step away from the MPP looks good and is repeated. The tracker drifts until the ramp ends. Refinements check consistency or use incremental conductance.`,
    },
    {
      id: 'r4q5', type: 'mcq',
      prompt: `Under partial shading with bypass diodes, why can a P&O tracker settle at a lower power than possible?`,
      choices: [
        { text: `The P–V curve has several local maxima and hill climbing stops at the nearest one`, correct: true, why: 'Correct; a periodic global scan is the usual remedy.' },
        { text: `Shading increases Voc`, why: 'Shading slightly reduces Voc.' },
        { text: `Bypass diodes stop MPPT working`, why: 'They create the multiple peaks; MPPT still works locally.' },
        { text: `P&O cannot operate below 50 % irradiance`, why: 'It can.' },
      ],
      solution: `Each substring that is bypassed at high currents creates a separate hump on the P–V curve. Hill climbing only knows the local slope and settles on whichever hump it started near. With the bench's 50 % shading, starting at 44 V it settles near 279 W instead of the global 327 W.`,
    },
  ],

  problems: [
    {
      id: 'r4p1', level: 1,
      statement: `A string of 9 modules (STC $V_{mp} = 362$ V) feeds a boost converter to a 600 V bus. Find the duty cycle at the MPP and the PV voltage step produced by a duty-cycle step of 0.005. How many modules' worth of voltage per step is that?`,
      solution: `$$D = 1 - \\frac{362}{600} = 0.397$$

$$\\Delta V = V_o\\,\\Delta D = 600 \\times 0.005 = 3.0\\ \\text{V}$$

Per module, $3.0/9 = 0.33$ V — about 0.8 % of $V_{mp}$, a reasonable P&O step.`,
      answer: `D ≈ 0.40; each 0.005 step moves the string by 3 V (0.33 V per module).`,
    },
    {
      id: 'r4p2', level: 2,
      statement: `Write the incremental-conductance decision rules in terms of measured $\\Delta I$, $\\Delta V$, $I$ and $V$, including the case $\\Delta V = 0$. Apply them to: operating point $V = 36$ V, $I = 12.6$ A, previous point $V = 35$ V, $I = 12.65$ A. Which way should the reference move?`,
      solution: `**Rules:**

- If $\\Delta V \\neq 0$: if $\\Delta I/\\Delta V = -I/V$, hold; if $\\Delta I/\\Delta V > -I/V$, increase $V$ (left of MPP); if $<$, decrease $V$.
- If $\\Delta V = 0$: if $\\Delta I = 0$, hold; if $\\Delta I > 0$ (irradiance rose), increase $V$; if $\\Delta I < 0$, decrease $V$.

**Apply:** $\\Delta I/\\Delta V = (12.60 - 12.65)/(36 - 35) = -0.05$ S; $-I/V = -12.6/36 = -0.35$ S.

$-0.05 > -0.35$: we are **left of the MPP** — increase the voltage. (Consistent with the module's $V_{mp} \\approx 40$ V.)`,
      answer: `ΔI/ΔV = −0.05 S > −I/V = −0.35 S: left of the MPP, so increase V.`,
    },
    {
      id: 'r4p3', level: 3,
      statement: `A tracker does a global sweep from $V_{oc}$ down to 20 % of $V_{oc}$ every 5 minutes; the sweep takes 1 s, during which average output is 70 % of the MPP. Under the bench's 50 % shading, a local P&O without sweeps would sit at 279 W instead of 327 W. Estimate the energy gained by sweeping over 5 minutes of steady shading, and the cost of the sweeps on an unshaded day. Is it worth it?`,
      solution: `**Shaded, 5 minutes (300 s):**

Without sweep (trapped): $279 \\times 300 = 83.7$ kJ.

With sweep: 1 s at 70 % of 327 W (229 W) plus 299 s at 327 W: $229 + 97\\,773 = 98.0$ kJ.

Gain: $98.0 - 83.7 = 14.3$ kJ per 5 minutes — **17 %** more.

**Unshaded cost:** 1 s every 300 s at 30 % loss: $0.3/300 = 0.1$ % of energy.

**Verdict:** a 0.1 % insurance premium against losses of up to 15–20 % whenever shading creates a trap — clearly worth it where shading is possible. Smarter trackers trigger a scan only when power changes in a way consistent with shading, or scan only the voltage regions where secondary peaks can exist, reducing the cost further.`,
      answer: `About 17 % more energy under that shading (≈14 kJ per 5 min) for a cost of ≈0.1 % on unshaded days — worth it.`,
    },
  ],
}
