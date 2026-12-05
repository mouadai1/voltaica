import type { WrittenLesson } from './index'

export const pq06: WrittenLesson = {
  id: 'pq-06',
  sections: [
    {
      stage: 'history',
      title: 'Finding the fault, from patrols to picoseconds',
      blocks: [
        { kind: 'prose', text: `For decades, a fault on an overhead line was found by patrol: line crews drove or walked the route looking for a broken insulator or a burnt tree. Distance relays from the 1920s gave a rough zone ([[ps-08|distance protection]]), and from the 1950s dedicated fault locators used **travelling waves** — the surges a fault launches along the line at nearly the speed of light — timed with radar-like techniques (the "type A–D" methods described by Stringfield, Marihart and Stevens in 1957).

Digital relays made **impedance-based** location routine. **Takagi and colleagues** (1982) published a widely used one-ended method that reduced errors from fault resistance and load; two-ended methods using data from both line terminals followed. **GPS time synchronisation** in the 1990s made double-ended travelling-wave location accurate to a few hundred metres on transmission lines, and by the 2010s ultra-high-speed relays sampling at megahertz rates combined travelling-wave protection and location in one device, with errors of the order of one tower span.

Distribution networks, branched and full of laterals and DER, remained harder. Methods there combine impedance estimates with network models, fault-indicator and smart-meter data, sparse synchronised measurements and, increasingly, data-driven estimators. For power-quality events — dips, harmonics — "location" often means a coarser but crucial question: did the disturbance come from **upstream** (the network) or **downstream** (the customer)?` },
      ],
    },
    {
      stage: 'need',
      title: 'B4: deciding where it is',
      blocks: [
        { kind: 'prose', text: `Knowing what happened is not enough to act: protection must open the right breaker, crews must go to the right span, a dispute must be settled by knowing which side caused the problem. Location ranges from:

- **direction** (upstream vs downstream of a monitor);
- **zone or section** (which feeder, which branch);
- **distance** along a line (kilometres from a terminal);
- **node** in a network model.

Accuracy needs differ: protection needs a correct zone within milliseconds; maintenance needs a span within minutes to hours; dispute resolution needs a defensible direction. Every method depends on the estimates and detections passed to it ([[pq-03|estimators]], [[pq-04|detectors]]) and on knowing the network.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Four families of locators',
      blocks: [
        { kind: 'prose', text: `**1. Impedance-based.** From voltage and current phasors at one terminal, compute the apparent impedance to the fault and divide by the line's impedance per kilometre. The **simple reactance method** uses $\\text{Im}(V/I)$ to reduce the effect of fault resistance; errors remain from remote infeed with a different phase angle, load current, mutual coupling and imprecise line parameters. **Takagi's method** uses pre-fault (superimposed) currents to cancel load effects. **Two-ended methods** use synchronised (or aligned) data from both ends and eliminate fault-resistance error.

**2. Travelling-wave (TW).** A fault launches voltage and current waves travelling at $v$ (close to the speed of light on overhead lines, about half that in cables).

- **Single-ended:** time between the first wave and its reflection from the fault, $x = v\\Delta t/2$; requires distinguishing reflections from the fault from those of other discontinuities.
- **Double-ended:** arrival times $t_A$, $t_B$ at both ends with synchronised clocks: $x_A = [L + v(t_A - t_B)]/2$.

Resolution depends on sampling rate (MHz) and timing accuracy (µs).

**3. Synchronised measurement and state estimation.** With PMUs or synchronised recorders at several nodes, fit the fault location and impedance to all measurements in a network model (fault location as estimation), or compare measured dip voltages with simulated ones for each candidate location (**voltage-sag matching**) ([[ps-14|PMUs]]).

**4. Data-driven.** Learn the mapping from measured features to location (section, distance) from simulations of faults at many locations, possibly refined with measured events ([[pq-05|classifiers]]).

**Direction of disturbances.** For dips and transients, the sign of the change in active power or "disturbance energy" at the monitoring point, or the relation between changes in voltage and current (impedance trajectory), indicates whether the source is upstream or downstream.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Echoes and pressure drops',
      blocks: [
        { kind: 'prose', text: `Travelling-wave location is shouting in a canyon and timing the echo: the delay tells you how far the wall is. Two listeners at opposite ends of the canyon, with synchronised watches, can locate a single shout precisely from the difference in arrival times, without needing an echo at all.

Impedance-based location is like estimating where a pipe leaks from the pressure drop and the flow at one end: easy if you know the pipe and nothing else feeds the leak, misleading if water also flows into the leak from the far end (remote infeed) or the leak itself has resistance.

Direction finding is simpler: when a disturbance happens, does energy flow towards you or away? A dip caused downstream (a large motor starting inside the factory) draws more current through the monitor; one caused upstream (a fault on the network) makes the factory's current fall with the voltage.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Sources of location error',
      blocks: [
        { kind: 'prose', text: `**Fault resistance and remote infeed.** The apparent impedance at terminal A is $Z_{app} = xz_L + R_f(1 + I_B/I_A)$. If the remote current $I_B$ is not in phase with $I_A$ (different source angles, load flow), the fault-resistance term acquires a reactive part and the reactance method errs.

**Line parameters.** Earth-return impedance (zero sequence) varies with soil resistivity and season; errors of 10–20 % in zero-sequence impedance translate directly into location errors for earth faults.

**Non-homogeneous lines and taps** (mixed overhead and cable sections, tapped loads) break the proportionality between impedance and distance.

**Travelling-wave speed** depends on the line's geometry and frequency content; it must be calibrated (e.g. from a known event or line energisation). Cable sections slow waves significantly.

**Timing.** A 1 µs timing error moves a double-ended estimate by $v/2 \\times 1\\ \\mu s \\approx 150$ m; sampling at 1 MHz gives a similar resolution. GPS loss or spoofing degrades accuracy.

**Faults at voltage zero** launch weak waves, hard to detect; high-impedance faults launch weak waves too.

**Branched distribution networks** give multiple candidate locations at the same electrical distance; additional measurements or reasoning (fault indicators, customer outage reports) disambiguate.

**Converter-fed faults:** limited, controlled fault currents reduce the signal available for impedance methods; travelling waves are still launched by the voltage collapse.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Locator relations',
      blocks: [
        { kind: 'equation',
          tex: 'x \\approx \\frac{\\text{Im}(V_A/I_A)}{x_L}',
          name: 'Simple reactance method (one-ended)',
          meaning: `Distance from the line reactance per km $x_L$; exact for zero fault resistance or in-phase remote infeed.`,
          symbols: [{ sym: 'x_L', desc: 'line reactance per km', unit: 'Ω/km' }] },
        { kind: 'equation',
          tex: 'Z_{app} = x\\,z_L + R_f\\left(1 + \\frac{I_B}{I_A}\\right)',
          name: 'Apparent impedance with remote infeed',
          meaning: `The bracket is complex when terminal currents differ in phase, adding reactance error.`,
          symbols: [{ sym: 'R_f', desc: 'fault resistance', unit: 'Ω' }] },
        { kind: 'equation',
          tex: 'x_A = \\frac{L + v(t_A - t_B)}{2}, \\qquad x_A = \\frac{v\\,\\Delta t_{refl}}{2}',
          name: 'Double- and single-ended travelling-wave location',
          meaning: `$t_A$, $t_B$: first-wave arrival times at the two ends; $\\Delta t_{refl}$: time from first wave to the fault reflection at one end.`,
          symbols: [{ sym: 'v', desc: 'wave propagation speed', unit: 'km/s' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Locating a fault on a 100 km line',
      blocks: [
        { kind: 'example',
          title: 'Travelling waves and an impedance method side by side',
          given: `A 100 km overhead line; wave speed 2.9 × 10⁵ km/s; reactance 0.4 Ω/km. A fault occurs; the travelling wave arrives at terminal B 50 µs before terminal A ($t_A - t_B = +50\\ \\mu$s). The fault has resistance $R_f = 5\\ \\Omega$, and the remote infeed is $I_B/I_A = 0.5\\angle{-20°}$.`,
          find: `The double-ended TW location; its sensitivity to a 1 µs timing error; the reactance error caused by the fault resistance and infeed; the distance the one-ended reactance method would report.`,
          steps: [
            { text: `**TW location:**`, tex: 'x_A = \\frac{100 + 2.9\\times10^5 \\times 50\\times10^{-6}}{2} = \\frac{100 + 14.5}{2} = 57.25\\ \\text{km}' },
            { text: `**Timing sensitivity:** $v/2 \\times 1\\ \\mu$s $= 0.145$ km per microsecond.` },
            { text: `**Reactance error** from the fault-resistance term:`, tex: 'R_f(1 + 0.5\\angle{-20°}) = 5(1.470 - j0.171) = 7.35 - j0.855\\ \\Omega' },
            { text: `**Reactance method:** true reactance to the fault $57.25 \\times 0.4 = 22.9\\ \\Omega$; measured $22.9 - 0.855 = 22.05\\ \\Omega$:`, tex: 'x = \\frac{22.05}{0.4} = 55.1\\ \\text{km}' },
          ],
          answer: `The double-ended travelling-wave method places the fault at 57.25 km from A, with about 145 m of error per microsecond of timing error. The one-ended reactance method reports about 55.1 km — 2.1 km short — because fault resistance seen through an infeed 20° out of phase looks partly capacitive.`,
          check: `The 0.855 Ω reactive error scales with $R_f$ and with the sine of the infeed angle difference: 20 Ω would give about 8.6 km of error. Comparing two methods with different error sources is itself a useful check — disagreement flags high fault resistance or wrong line parameters.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Location in practice',
      blocks: [
        { kind: 'prose', text: `**Transmission lines:** double-ended TW locators and two-ended impedance methods integrated in relays; locations sent to control centres within seconds ([[ps-08|protection]]).

**Distribution:** impedance estimates combined with feeder models, fault indicators, smart-meter last-gasp messages and FLISR ([[adv-09|smart grids]]).

**Cables:** TDR (time-domain reflectometry) and bridge methods for pinpointing after a fault; online partial-discharge location.

**PQ disputes:** dip direction (upstream/downstream) at points of common coupling; harmonic source identification.

**Microgrids and DC networks:** fast location to enable selective isolation with limited fault current; TW and data-driven methods studied for DC links.

**Railways:** locating faults on catenary sections fed from traction substations.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Locating well',
      blocks: [
        { kind: 'prose', text: `**Calibrate line parameters,** especially zero-sequence impedance and wave speed, using known events and measurements.

**Synchronise clocks** for two-ended methods and monitor time quality.

**Use complementary methods** and compare: disagreement is information.

**Report uncertainty** (± km or a list of candidate sections), not a single number.

**Model the network accurately** (taps, cable sections, DER) for model-based and data-driven locators.

**Feed back** actual fault locations found by crews to improve calibration and evaluate methods.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where location remains hard',
      blocks: [
        { kind: 'prose', text: `**High-impedance faults** produce weak signals for every method.

**Branched networks** give multiple equally plausible locations without additional data.

**Parameter uncertainty** limits impedance methods to a few per cent of line length at best.

**Converter-dominated sources** change fault-current magnitude and phase in ways that impedance methods do not assume.

**Data-driven locators** depend on simulation fidelity and generalise poorly to topology changes.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q6q1', type: 'numeric',
      prompt: `On a 120 km line (v = 2.95 × 10⁵ km/s), the travelling wave reaches terminal A 80 µs after terminal B. How far from A is the fault, in km?`,
      answer: 71.8, unit: 'km', tolerance: 0.01,
      solution: `$x_A = [120 + 2.95\\times10^5 \\times 80\\times10^{-6}]/2 = (120 + 23.6)/2 = 71.8$ km.`,
      hint: `(L + vΔt)/2.`,
    },
    {
      id: 'q6q2', type: 'numeric',
      prompt: `A single-ended TW locator sees the fault reflection 400 µs after the first wave (v = 2.9 × 10⁵ km/s). What is the distance to the fault, in km?`,
      answer: 58, unit: 'km', tolerance: 0.01,
      solution: `$x = v\\Delta t/2 = 2.9\\times10^5 \\times 400\\times10^{-6}/2 = 58$ km.`,
      hint: `The wave travels to the fault and back.`,
    },
    {
      id: 'q6q3', type: 'mcq',
      prompt: `Why does fault resistance cause error in a one-ended reactance method when there is remote infeed?`,
      choices: [
        { text: `The remote current, if not in phase with the local one, makes the fault-resistance voltage appear partly reactive to the local relay`, correct: true, why: 'Correct.' },
        { text: `Fault resistance is always reactive`, why: 'It is resistive; the infeed phase makes it look reactive.' },
        { text: `Because the line has no reactance`, why: 'It has.' },
        { text: `Because travelling waves interfere`, why: 'Unrelated.' },
      ],
      solution: `$Z_{app} = xz_L + R_f(1 + I_B/I_A)$: with a complex ratio, $R_f$ contributes an imaginary part, shifting the reactance-based distance.`,
    },
    {
      id: 'q6q4', type: 'mcq',
      prompt: `A dip at a factory's point of connection coincides with a sharp increase in the factory's current. Where was the dip most likely caused?`,
      choices: [
        { text: `Downstream, inside the factory (e.g. a large motor start)`, correct: true, why: 'Correct.' },
        { text: `Upstream, in the network`, why: 'An upstream dip normally reduces downstream current with the voltage.' },
        { text: `Cannot be inferred at all`, why: 'Direction methods use exactly this relation.' },
        { text: `At the generator`, why: 'Too specific; the evidence points downstream.' },
      ],
      solution: `A downstream source draws more current, depressing voltage across the upstream impedance; an upstream dip lowers voltage and, for most loads, current. Disturbance-power sign methods formalise this.`,
    },
    {
      id: 'q6q5', type: 'numeric',
      prompt: `A double-ended TW locator's clocks disagree by 3 µs. What location error does that cause, in metres (v = 3 × 10⁵ km/s)?`,
      answer: 450, unit: 'm', tolerance: 0.01,
      solution: `$v \\times \\delta t/2 = 3\\times10^8 \\times 3\\times10^{-6}/2 = 450$ m.`,
      hint: `Error = v·δt/2.`,
    },
  ],

  problems: [
    {
      id: 'q6p1', level: 1,
      statement: `A relay measures $V = 40\\angle 0°$ kV and $I = 1.5\\angle{-75°}$ kA during a bolted fault on a line with $z_L = 0.1 + j0.4\\ \\Omega$/km. Estimate the distance with the reactance method.`,
      solution: `$V/I = 26.67\\angle 75°\\ \\Omega = 6.90 + j25.76\\ \\Omega$.

$x = 25.76/0.4 = 64.4$ km. (Check: resistive part $6.90/0.1 = 69$ km, roughly consistent; the line angle $\\arctan 4 = 76°$ is close to 75°, as expected for a bolted fault.)`,
      answer: `About 64 km.`,
    },
    {
      id: 'q6p2', level: 2,
      statement: `Repeat the worked example's reactance error calculation for $R_f = 20\\ \\Omega$ and for a remote infeed in phase with the local current ($I_B/I_A = 0.5\\angle0°$). Comment.`,
      solution: `**R_f = 20 Ω, 0.5∠−20°:** $20(1.470 - j0.171) = 29.4 - j3.42\\ \\Omega$ → reactance error −3.42 Ω → **−8.6 km**.

**R_f = 5 Ω, in phase (0.5∠0°):** $5 \\times 1.5 = 7.5\\ \\Omega$, purely resistive → **no reactance error** (only the resistive part is inflated).

Comment: the reactance method's error is proportional to fault resistance and to the sine of the infeed angle difference. High-resistance earth faults on lines with significant load flow (large angle differences) are where one-ended methods fail; two-ended or TW methods are needed.`,
      answer: `≈ 8.6 km error for 20 Ω with a 20° infeed angle; zero reactance error with in-phase infeed.`,
    },
    {
      id: 'q6p3', level: 3,
      statement: `A radial distribution feeder has a main line with two laterals branching at 3 km and 5 km. An impedance-based estimate gives an electrical distance of 6 km from the substation, which matches three candidate points: 6 km on the main line, 3 km along lateral 1 (from its branch point), and 1 km along lateral 2. Describe how to resolve the ambiguity using (a) fault indicators, (b) smart-meter data, (c) a second synchronised measurement. Which would you deploy first?`,
      solution: `**(a) Fault indicators** on the main line after each branch point and at the head of each lateral: whichever indicators flagged fault current show the path from the substation to the fault; one indicator at each lateral head is enough to pick the branch.

**(b) Smart meters:** "last gasp" outage messages (if the fault caused an interruption) show which customers lost supply; voltage-dip readings during the event (if meters record them) are deepest near the fault. Mapping customers to branches identifies the faulted branch.

**(c) Second synchronised measurement** (e.g. a micro-PMU at the end of the main line): compare measured dip voltages with simulated ones for each candidate (sag matching) — the candidate whose simulated voltages best match both measurement points wins ([[ps-14|state estimation]]).

**First deployment:** fault indicators at the lateral heads — cheap, robust, immediately decisive for this topology; then use meter data where available; add synchronised measurements where many branches make indicators impractical.`,
      answer: `Fault indicators at lateral heads identify the faulted branch directly (deploy first); smart-meter outage and dip data and a second synchronised measurement with sag matching provide further disambiguation.`,
    },
  ],
}
