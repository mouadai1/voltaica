import type { WrittenLesson } from './index'

export const ps08: WrittenLesson = {
  id: 'ps-08',
  sections: [
    {
      stage: 'history',
      title: 'From fuses to numerical relays',
      blocks: [
        { kind: 'prose', text: `Edison's first systems were protected by **fuses**: lead wires that melted under overload. They were simple and decisive, but slow, single-use and blind to where a fault was. As networks grew into meshed systems with many sources, a fault needed to be cleared by opening only the breakers nearest to it — **selectivity** — and fuses could not do it.

**Electromechanical relays** appeared around 1900 and dominated for seventy years. The induction-disc overcurrent relay, a spinning aluminium disc driven by the fault current against a spring, gave an **inverse time** characteristic: the bigger the current, the faster it closed its trip contact. In 1904 **Charles Merz and Bernard Price** in Newcastle devised the **Merz–Price** circulating-current differential scheme, comparing currents at both ends of a protected zone: equal means healthy, unequal means a fault inside. In the 1920s **distance relays**, measuring the ratio of voltage to current to estimate the impedance to a fault, made it possible to protect long transmission lines selectively.

Static (transistor) relays arrived in the 1960s–70s, and **numerical relays** — microprocessors sampling CT and VT signals — in the 1980s. A modern relay implements dozens of protection functions, records faults, locates them, and communicates over IEC 61850 networks. But its algorithms still embody Merz and Price's comparison and the inverse-time disc's grading logic.` },
      ],
    },
    {
      stage: 'need',
      title: 'Clearing faults fast, and only the right ones',
      blocks: [
        { kind: 'prose', text: `Faults happen: lightning, wind, trees, animals, insulation failure, digging. A fault left on the system damages equipment through heat and force, endangers people, depresses voltages over a wide area, and can drive generators out of step ([[ps-10|stability]]). It must be cleared in tens or hundreds of milliseconds.

Protection must be:

- **Reliable**: dependable (always trips for faults in its zone) and secure (never trips when it should not). These pull in opposite directions.
- **Selective**: disconnect only the faulted element, leaving the rest in service.
- **Fast**: transmission faults in 80–120 ms to preserve stability.
- **Sensitive**: detect minimum faults, including high-resistance ones.
- **Economical**: protection proportionate to the asset.

No single relay achieves all of this; it comes from combining **zones**, **principles** and **backup**.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Four principles',
      blocks: [
        { kind: 'prose', text: `**Overcurrent.** Trip if current exceeds a setting. **Instantaneous** elements trip with no intentional delay above a high setting; **inverse definite minimum time (IDMT)** elements trip after a delay that falls as current rises. Selectivity comes from **time grading**: the relay nearest the fault is fastest, each one upstream waits a margin longer. Simple and cheap; used in distribution. **Directional** overcurrent adds a voltage reference to trip only for faults in one direction, for rings and parallel feeders.

**Earth fault.** The residual current $3I_0$ — the sum of the three phase currents — is zero for balanced load and appears only for faults involving earth. It can be set far more sensitively than phase overcurrent ([[ps-07|sequence components]]).

**Differential.** Compare the currents entering and leaving a zone (transformer, generator, busbar, cable). By Kirchhoff's law they balance unless current is escaping into a fault inside. Absolutely selective, fast, but needs measurements at all boundaries. **Biased** (percentage) differential raises the threshold with through-current to tolerate CT errors.

**Distance (impedance).** Measure $Z = V/I$ at the relay. For a fault along a line, $Z$ is proportional to the distance to the fault. Trip instantly if $Z$ is inside **zone 1** (typically 80 % of the line, leaving a margin for errors); after a short delay (~0.3–0.4 s) for **zone 2** (120 % or more, covering the remote end); after a longer delay for **zone 3** (remote backup). Communication between line ends (**teleprotection**) accelerates zone 2 for faults at the far end.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Zones that overlap',
      blocks: [
        { kind: 'prose', text: `Picture the network covered by overlapping zones, each with its own protection: generators, transformers, busbars, lines. The zones overlap around every circuit breaker, by arranging CTs on both sides of it, so no fault can fall in a gap.

Within each zone, **main** protection acts first and fast. **Backup** protection — in the same substation (local backup, using a different relay or principle) and in neighbouring ones (remote backup) — acts if the main protection or its breaker fails. A breaker that does not open triggers **breaker-failure protection**, which trips all the breakers around it.

Grading is like a set of nested time delays. A relay far from the source has a short delay; each one closer to the source waits a **grading margin** — typically 0.25–0.4 s for electromechanical, 0.2–0.3 s for numerical relays with modern breakers — longer, covering breaker opening time, relay overshoot and errors. The price: faults close to the source, which are the biggest, are cleared slowest. Inverse-time curves soften this, because those faults are also the largest currents.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What makes protection hard',
      blocks: [
        { kind: 'prose', text: `**CT saturation.** A fault current with full DC offset can saturate a CT within a cycle, distorting its secondary current. Differential protection may see a false difference during an external fault; bias characteristics and saturation detection guard against it.

**Transformer inrush.** Energising a transformer draws a magnetising inrush of up to 10 times rated current, lasting seconds, flowing only on one side — looking like an internal fault to differential protection. It is rich in **second harmonic**, which relays use to restrain tripping ([[mach-01|transformers]]).

**Fault resistance.** Arcs and high-impedance faults reduce current and shift the measured impedance, possibly outside distance zones.

**Infeed.** A source between the relay and the fault adds current that the relay does not see, making the fault look further away (underreach).

**Power swings.** During oscillations between generators, the impedance seen by distance relays moves through the zones without a fault; **power-swing blocking** distinguishes them from faults by the rate of change of impedance.

**Converter sources.** Inverters contribute little fault current, with controlled sequence content; overcurrent may not pick up and directional elements can misjudge ([[ps-12|protection with DG]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Relay characteristics',
      blocks: [
        { kind: 'equation',
          tex: 't = \\text{TMS}\\times\\frac{0.14}{M^{0.02} - 1}, \\qquad M = \\frac{I}{I_s}',
          name: 'IEC standard inverse (IDMT) curve',
          meaning: `Operating time for multiple M of the pickup setting. Other IEC curves: very inverse $13.5/(M - 1)$, extremely inverse $80/(M^2 - 1)$.`,
          symbols: [
            { sym: '\\text{TMS}', desc: 'time multiplier setting', unit: '—' },
            { sym: 'I_s', desc: 'pickup (plug) setting', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: '|I_1 + I_2| > I_{min} + k\\,\\frac{|I_1| + |I_2|}{2}',
          name: 'Biased differential',
          meaning: `Trip when the differential (operating) current exceeds a minimum plus a fraction $k$ (20–50 %) of the through (restraining) current, tolerating CT errors and tap mismatch.`,
          symbols: [{ sym: 'k', desc: 'bias slope', unit: '—' }] },
        { kind: 'equation',
          tex: 'Z_{sec} = Z_{pri}\\,\\frac{\\text{CT ratio}}{\\text{VT ratio}}',
          name: 'Secondary impedance',
          meaning: `Distance relays measure the impedance on the secondary side of the instrument transformers.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Grading two overcurrent relays',
      blocks: [
        { kind: 'example',
          title: 'IDMT coordination on a radial feeder',
          given: `A radial 11 kV feeder: relay B at the downstream substation, pickup 400 A, TMS 0.1; relay A upstream, pickup 600 A. Maximum fault current at B's location is 4000 A. Required grading margin 0.3 s. Both IEC standard inverse.`,
          find: `B's operating time, the TMS for A, and the margins at a minimum fault of 1500 A.`,
          steps: [
            { text: `**Relay B at 4000 A:** $M = 10$:`, tex: 't_B = 0.1 \\times \\frac{0.14}{10^{0.02} - 1} = 0.1 \\times 2.971 = 0.297\\ \\text{s}' },
            { text: `**Relay A must take** $0.297 + 0.3 = 0.597$ s at 4000 A, where $M = 6.67$:`, tex: '\\frac{0.14}{6.67^{0.02} - 1} = 3.62 \\;\\Rightarrow\\; \\text{TMS}_A = \\frac{0.597}{3.62} = 0.165' },
            { text: `**At 1500 A:** B: $M = 3.75$, $t_B = 0.52$ s; A: $M = 2.5$, $t_A = 1.25$ s; margin 0.73 s.` },
          ],
          answer: `Relay B trips in 0.297 s for the maximum fault; A needs TMS 0.165 to be 0.597 s. At smaller fault currents the curves diverge, so the margin only grows (0.73 s at 1500 A).`,
          check: `Grade at the maximum fault current at the downstream relay's location: that is where inverse curves come closest. A fault at A's own location (say 6000 A) is cleared by A in 0.49 s — slower than ideal for the biggest fault. An instantaneous high-set element on A, set above the maximum fault at B (e.g. 5000 A), would clear close-in faults in tens of milliseconds without losing selectivity.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Protection by asset',
      blocks: [
        { kind: 'prose', text: `**Distribution feeders:** overcurrent and earth fault, with reclosers and fuses; **auto-reclosing** re-energises after a dead time because 80–90 % of overhead-line faults are transient.

**Transmission lines:** distance protection with teleprotection, or line current differential over fibre; single-pole tripping and reclosing to keep two phases connected during single-phase faults.

**Transformers:** biased differential with harmonic restraint, restricted earth fault, Buchholz gas relays for internal faults in oil, overtemperature.

**Generators:** differential, stator earth fault, loss of excitation, negative sequence, reverse power, over/under frequency, out-of-step ([[mach-06|synchronous machines]]).

**Busbars:** high-impedance or low-impedance differential — a busbar fault is rare but severe.

**Motors:** thermal overload, locked rotor, unbalance, earth fault.

**Low voltage:** fuses, MCBs and RCDs — where protection also means protecting people ([[ps-09|earthing]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Setting and maintaining protection',
      blocks: [
        { kind: 'prose', text: `**Coordinate with studies.** Settings come from fault studies at maximum and minimum generation, with outages ([[ps-07|short-circuit calculation]]).

**Above load, below minimum fault.** Overcurrent pickups must exceed maximum load (with cold-load pickup) and remain below the minimum fault current with margin.

**Size the CTs.** Knee-point voltage and accuracy class must avoid saturation for the relevant faults.

**Test.** Secondary injection of every relay at commissioning; end-to-end tests of teleprotection.

**Analyse every operation.** Disturbance records from numerical relays show whether protection acted correctly; incorrect operations — trips that should not have happened, or failures to trip — are investigated.

**Manage settings.** Thousands of relays, each with hundreds of settings: a settings database and change control are essential.

**Cyber-secure.** Numerical relays on networks are targets; access control and monitoring matter.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where protection fails',
      blocks: [
        { kind: 'prose', text: `**Hidden failures.** A wrong setting or a failed component may sit unnoticed for years and act only during a disturbance — contributing to many major blackouts, including the 2003 North American blackout, where zone 3 relays tripped heavily loaded lines.

**Dependability vs security.** More backup makes failures to trip rarer but false trips likelier; each utility chooses the balance.

**Changing networks.** DG and inverter-based sources change fault levels and directions; settings made for a passive radial network may no longer work.

**High-impedance faults.** A conductor on dry ground can draw less than load current and remain energised — a serious hazard, and a wildfire risk.

**Grading slows big faults.** Time-graded protection clears the largest faults slowest unless supplemented with unit protection or instantaneous elements.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's8q1', type: 'numeric',
      prompt: `An IEC standard inverse relay has TMS 0.2. How long does it take, in seconds, to trip at 5 times its pickup?`,
      answer: 0.856, unit: 's', tolerance: 0.01,
      solution: `$$t = 0.2 \\times \\frac{0.14}{5^{0.02} - 1} = 0.2 \\times \\frac{0.14}{0.03271} = 0.2 \\times 4.28 = 0.856\\ \\text{s}$$`,
      hint: `$t = \\text{TMS} \\times 0.14/(M^{0.02} - 1)$.`,
    },
    {
      id: 's8q2', type: 'mcq',
      prompt: `What principle does differential protection rely on?`,
      choices: [
        { text: `Kirchhoff's current law: currents into and out of a healthy zone balance`, correct: true, why: 'Correct.' },
        { text: `The impedance to the fault`, why: 'That is distance protection.' },
        { text: `Time grading`, why: 'Differential is inherently selective, without grading.' },
        { text: `Harmonic content`, why: 'Harmonics are used only to restrain during inrush.' },
      ],
      solution: `Merz and Price's principle: compare the currents at all boundaries of a zone. If they sum to zero, any fault is outside; a difference means current is leaving through a fault inside. Because it does not respond to external faults at all, it can be fast without grading.`,
    },
    {
      id: 's8q3', type: 'mcq',
      prompt: `Why does zone 1 of a distance relay usually cover only about 80 % of the line?`,
      choices: [
        { text: `To avoid overreaching into the next line because of CT, VT, relay and line-data errors`, correct: true, why: 'Correct; zone 1 trips instantly and must not see faults beyond the remote bus.' },
        { text: `Because the last 20 % never has faults`, why: 'Faults can occur anywhere.' },
        { text: `To save money`, why: 'It is a selectivity margin.' },
        { text: `Because impedance cannot be measured near the remote end`, why: 'It can; the issue is accuracy near the boundary.' },
      ],
      solution: `Zone 1 trips with no delay. If errors made it reach past the remote bus, it would trip for faults on the next line, losing selectivity. So it underreaches deliberately; the remaining 20 % is covered by zone 2 with a delay, or accelerated by teleprotection from the other end.`,
    },
    {
      id: 's8q4', type: 'mcq',
      prompt: `How does a transformer differential relay avoid tripping on magnetising inrush?`,
      choices: [
        { text: `It detects the high second-harmonic content of inrush current and restrains`, correct: true, why: 'Correct.' },
        { text: `It ignores all currents above rated`, why: 'That would miss faults.' },
        { text: `It waits a fixed 10 seconds`, why: 'That would leave internal faults uncleared.' },
        { text: `Inrush does not flow through differential CTs`, why: 'It flows on the energised side only — that is the problem.' },
      ],
      solution: `Inrush flows only on the energised winding, so it appears as differential current. But core saturation makes it strongly asymmetric and rich in second harmonic (often 15–60 % of fundamental), unlike fault current. Relays block or restrain when the second-harmonic ratio exceeds a setting, typically 15–20 %.`,
    },
    {
      id: 's8q5', type: 'mcq',
      prompt: `Which pair devised the circulating-current differential scheme in 1904?`,
      choices: [
        { text: `Merz and Price`, correct: true, why: 'Correct, in Newcastle upon Tyne.' },
        { text: `Fortescue and Clarke`, why: 'They are associated with symmetrical components.' },
        { text: `Tinney and Hart`, why: 'They developed sparse Newton load flow.' },
        { text: `Stott and Alsaç`, why: 'They developed the fast decoupled load flow.' },
      ],
      solution: `Charles Merz and Bernard Price's 1904 scheme connected current transformers at both ends of a protected circuit so that, normally, current circulated between them and none flowed in the relay; a fault inside upset the balance. Their names are still attached to the scheme.`,
    },
  ],

  problems: [
    {
      id: 's8p1', level: 1,
      statement: `A 132 kV line, 100 km long, has impedance $0.05 + j0.40\\ \\Omega$/km. The CTs are 600/1 and the VTs 132 000/110. Find the zone 1 reach (80 %) in primary and secondary ohms, and the line angle.`,
      solution: `**Line impedance:** $|Z| = 100 \\times |0.05 + j0.40| = 40.3\\ \\Omega$, angle $\\arctan(0.40/0.05) = 82.9°$.

**Zone 1 primary:** $0.8 \\times 40.3 = 32.2\\ \\Omega$.

**Secondary:** VT ratio $132\\,000/110 = 1200$; CT ratio 600:

$$Z_{sec} = 32.2 \\times \\frac{600}{1200} = 16.1\\ \\Omega$$

The relay's characteristic (a mho circle or quadrilateral) is set along an 83° angle; quadrilaterals extend the resistive reach to cover arc resistance.`,
      answer: `Line 40.3 Ω at 82.9°; zone 1 = 32.2 Ω primary = 16.1 Ω secondary.`,
    },
    {
      id: 's8p2', level: 2,
      statement: `A 30 MVA, 132/33 kV transformer has differential protection with CTs that leave a 5 % mismatch at nominal tap, and an on-load tap changer of ±10 %. With a bias characteristic $I_{min} = 0.2$ pu and slope 30 %, will it remain stable for an external fault carrying 5 pu through-current at extreme tap, with a further 5 % CT error?`,
      solution: `**Worst-case spurious differential current:** mismatch up to $5 + 10 + 5 = 20\\ \\%$ of through-current:

$$I_{diff} = 0.20 \\times 5 = 1.0\\ \\text{pu}$$

**Restraint threshold** at 5 pu through-current:

$$I_{trip} = 0.2 + 0.3 \\times 5 = 1.7\\ \\text{pu}$$

$1.0 < 1.7$: stable, with margin.

**Without bias** (a flat 0.2 pu setting), the relay would trip falsely for this external fault — the reason for percentage bias. And with CT saturation during the fault, the spurious current could be far larger; modern relays add dual slopes and saturation detectors.`,
      answer: `Spurious differential ≈ 1.0 pu against a biased threshold of 1.7 pu: stable. A flat 0.2 pu setting would trip falsely.`,
    },
    {
      id: 's8p3', level: 3,
      statement: `A distance relay at bus A protects line AB (zone 1 = 80 % of AB = 8 Ω). A fault occurs on line BC, 2 Ω beyond B; line AB is 10 Ω. A generator at B injects current into the fault equal to 1.5 times the current from A. What impedance does the relay at A measure? Is there a risk of overreach or underreach for zone 2 (set to 120 % of AB = 12 Ω)?`,
      solution: `The voltage at A is $V_A = I_AZ_{AB} + (I_A + I_B)Z_F$, with $I_B = 1.5I_A$:

$$Z_{seen} = \\frac{V_A}{I_A} = Z_{AB} + \\left(1 + \\frac{I_B}{I_A}\\right)Z_F = 10 + 2.5 \\times 2 = 15\\ \\Omega$$

The relay sees 15 Ω instead of the true 12 Ω — **underreach** due to infeed. With zone 2 set at 12 Ω, this fault, which zone 2 should cover as backup, is not seen at all.

Infeed makes remote faults look further away. Zone 2 and 3 reaches must be set taking the maximum infeed into account (here, at least $10 + 2.5 Z_F$ for the furthest fault to be covered) — without overreaching too far for the minimum-infeed case. Teleprotection or line differential avoid this dependence on infeed.`,
      answer: `It measures 15 Ω (10 + 2.5 × 2): the infeed causes underreach, so a 12 Ω zone 2 misses a fault it should back up.`,
    },
  ],
}
