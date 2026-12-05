import type { WrittenLesson } from './index'

export const mach04: WrittenLesson = {
  id: 'mach-04',
  sections: [
    {
      stage: 'history',
      title: 'From a working motor to a predictable one',
      blocks: [
        { kind: 'prose', text: `By the early 1890s three-phase induction motors were being built in quantity, and designers faced the question every buyer asked: what torque will it give at starting, how far will it slow under load, and how much will it take before it stalls?

The answers came by treating the motor as a [[mach-01|transformer]] with a rotating secondary. Engineers in the 1890s worked out that the rotor could be represented, from the stator's side, by an impedance that depends on slip, and that the whole machine then became a simple per-phase circuit. **Alexander Heyland** in 1894 and **Johann Ossanna** in 1899 showed that the stator current, plotted as a phasor at every slip, traces a circle — the *circle diagram* — which let designers read off torque, power and losses with a ruler and compass. **Charles Steinmetz**'s complex-number method, published in 1893, put the same model into algebra.

For most of the twentieth century the circle diagram was how induction motors were specified and tested. The equivalent circuit behind it is still the model in every motor-drive controller.` },
      ],
    },
    {
      stage: 'need',
      title: 'Matching a motor to a machine',
      blocks: [
        { kind: 'prose', text: `Choosing a motor means answering questions about the whole speed range, not just the rated point.

**Will it start the load?** A conveyor full of coal or a compressor against pressure needs a large torque from standstill. A fan needs almost none.

**Will it accelerate?** Between standstill and running speed the motor's torque must exceed the load's at every speed, or the drive will hang partway — "crawl" — drawing huge current.

**Will it survive the start?** Starting current is five to eight times rated; the supply voltage dips; the rotor absorbs as heat an energy roughly equal to the kinetic energy it gives the load.

**Will it hold under overload?** There is a maximum torque the motor can produce. Demand more and it stalls.

**Can its speed be controlled?** Before power electronics, the answers were poor. With them, the same circuit tells you how to command any speed.

One per-phase circuit answers all of these.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Moving the rotor across the gap',
      blocks: [
        { kind: 'prose', text: `The key step is to see what the rotor looks like from the stator.

At standstill the rotor is a shorted transformer secondary: induced EMF $E_2$ at supply frequency, resistance $R_2$, leakage reactance $X_2$.

At slip $s$, the field cuts the rotor at only $s$ times the rate, so the induced EMF is $sE_2$ and the frequency is $sf$. The rotor's leakage reactance is proportional to frequency, so it becomes $sX_2$. The rotor current is

$$I_2 = \\frac{sE_2}{R_2 + jsX_2} = \\frac{E_2}{R_2/s + jX_2}$$

Dividing top and bottom by $s$ is the whole trick. The rotor now looks like a circuit at *supply* frequency, with the full EMF $E_2$ and the full reactance $X_2$, but with a resistance $R_2/s$ that changes with speed. Refer it through the turns ratio, exactly as for a transformer, and the rotor sits in the same circuit as the stator.

And $R_2/s$ splits naturally into two parts:

$$\\frac{R_2}{s} = R_2 + R_2\\frac{1 - s}{s}$$

The first is the real rotor resistance, where the copper loss happens. The second is a fictitious resistance whose dissipated power is exactly the mechanical power developed. The shaft load appears in the circuit as a resistor.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A load resistor that moves with speed',
      blocks: [
        { kind: 'prose', text: `Look at how $R_2/s$ behaves.

**Near synchronous speed**, $s$ is tiny and $R_2/s$ is huge. The rotor branch draws little current: little torque, little load. The stator current is mostly the magnetising current. That is a motor running light.

**As load increases** the motor slows, $s$ grows, $R_2/s$ falls, more current flows into the rotor branch and more torque is produced. In this region the rotor branch is still mostly resistive, so torque rises nearly in proportion to slip. The motor behaves like a stiff spring: a little more load, a little more slip.

**At some slip** $R_2/s$ has fallen to the size of the circuit's leakage reactance. That is where the most power is transferred to the "load resistor" — the familiar maximum-power-transfer condition — and so where torque peaks. This is the **breakdown torque**, typically two to three times rated.

**Below that speed** the reactances dominate. Current keeps rising as the motor slows, but it lags further and further behind the voltage, and torque falls. At standstill ($s = 1$) the current is at its largest and the torque is only moderate.

So the torque–speed curve has a hump: rising from start, peaking at breakdown, then dropping steeply to zero at synchronous speed. Normal running lives on the steep right-hand side.` },
        { kind: 'sim', sim: 'torque-lab', title: 'The torque–speed bench', caption: 'A four-pole, 400 V motor modelled with its per-phase circuit. Pink is the motor’s torque at each speed; yellow is the load; the blue dot is where they meet.', task: 'Four experiments. (1) Raise the load torque until the motor stalls: note that it fails suddenly at the breakdown point, not gradually. (2) Double the rotor resistance: breakdown torque stays the same, but it moves to a lower speed, and starting torque rises. (3) Drop the voltage to 90 %: every torque falls by about 19 %. (4) With V/f on, lower the frequency to 25 Hz: the whole curve slides left, keeping its shape — until at low frequency the peak starts to sag, because the stator resistance no longer scales.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Why the curve has the shape it does',
      blocks: [
        { kind: 'prose', text: `**Low slip — the working region.** The rotor frequency is a hertz or two, so rotor leakage reactance is negligible. Rotor current is in phase with rotor EMF, which is in the right phase relative to the flux to produce maximum force per ampere. EMF is proportional to slip, so current and torque are too. Hence the near-straight, steep line near synchronous speed.

**High slip — starting.** Rotor frequency approaches supply frequency, rotor leakage reactance dominates, and rotor currents lag the EMF by a large angle. A lagging rotor current is displaced from where the flux is strongest, so a large current produces relatively little torque. The power factor at starting is poor — around 0.3 — and the current is high.

**Deep-bar and double-cage rotors** exploit this physics. At standstill the rotor frequency is high, so current crowds into the top of a deep bar (skin effect), raising the effective resistance and hence starting torque. At running speed the rotor frequency is low, the current spreads across the whole bar, and the resistance falls back, keeping slip and losses small. One rotor gets high resistance when it helps and low resistance when it matters. NEMA design classes A–D and IEC designs N and H describe the resulting curve shapes.

**Thermal limits.** During a start, the rotor dissipates energy roughly equal to the kinetic energy given to the load. A high-inertia load — a large fan, a centrifuge — can overheat a rotor on starting even though the steady running load is modest.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The equivalent circuit and the torque equation',
      blocks: [
        { kind: 'equation',
          tex: '\\bar Z = R_1 + jX_1 + \\left( jX_m \\,\\|\\, \\left(\\frac{R_2\'}{s} + jX_2\'\\right) \\right)',
          name: 'Per-phase equivalent circuit',
          meaning: `Stator resistance and leakage in series, the magnetising reactance as a shunt branch (core loss is often neglected or added separately), and the rotor branch referred to the stator. Primes denote rotor quantities referred through the turns ratio.`,
          symbols: [
            { sym: 'R_1, X_1', desc: 'stator resistance and leakage reactance', unit: 'Ω' },
            { sym: "R_2', X_2'", desc: 'rotor resistance and leakage reactance, referred', unit: 'Ω' },
            { sym: 'X_m', desc: 'magnetising reactance', unit: 'Ω' },
          ] },
        { kind: 'equation',
          tex: 'T = \\frac{3}{\\omega_s} \\cdot \\frac{V_{th}^2\\, R_2\'/s}{\\left(R_{th} + R_2\'/s\\right)^2 + \\left(X_{th} + X_2\'\\right)^2}',
          name: 'Torque at any slip',
          meaning: `Replace the stator and magnetising branch by their Thevenin equivalent seen from the rotor. Air-gap power is three times the power in $R_2'/s$; dividing by synchronous speed gives torque.`,
          symbols: [
            { sym: 'V_{th}', desc: 'Thevenin phase voltage seen by the rotor', unit: 'V' },
            { sym: 'R_{th}, X_{th}', desc: 'Thevenin resistance and reactance', unit: 'Ω' },
            { sym: '\\omega_s', desc: 'synchronous speed', unit: 'rad/s' },
          ] },
        { kind: 'equation',
          tex: 's_{T\\max} = \\frac{R_2\'}{\\sqrt{R_{th}^2 + (X_{th} + X_2\')^2}}, \\qquad T_{\\max} = \\frac{3 V_{th}^2}{2\\omega_s\\left[R_{th} + \\sqrt{R_{th}^2 + (X_{th} + X_2\')^2}\\right]}',
          name: 'Breakdown torque',
          meaning: `Maximum power transfer to $R_2'/s$ occurs when it equals the magnitude of the rest of the series impedance. The peak torque does **not** depend on rotor resistance — only the slip at which it occurs does.`,
          symbols: [{ sym: 's_{T\\max}', desc: 'slip at maximum torque', unit: '' }] },
        { kind: 'callout', tone: 'rigour', title: 'Three scaling rules worth memorising', text: `Torque at any slip is proportional to $V^2$. Breakdown torque is independent of $R_2'$, and the slip at which it occurs is proportional to $R_2'$. With voltage and frequency scaled together (constant V/f), the curve keeps its shape and slides along the speed axis — exactly, if stator resistance is neglected.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'The motor on the bench, calculated',
      blocks: [
        { kind: 'example',
          title: 'A 4-pole, 400 V motor at rated load',
          given: `Star-connected, 400 V line (230 V phase), 50 Hz, 4 poles. Per phase: $R_1 = 0.30\\ \\Omega$, $X_1 = X_2' = 0.80\\ \\Omega$, $X_m = 25\\ \\Omega$, $R_2' = 0.30\\ \\Omega$. Running at 3 % slip. (These are the motor in the bench above.)`,
          find: `The Thevenin equivalent, torque and power at 3 % slip, the starting torque, and the breakdown torque and the speed at which it occurs.`,
          steps: [
            { text: `**Thevenin equivalent** of the supply, stator and magnetising branch, seen from the rotor:`, tex: 'V_{th} = 230 \\frac{25}{|0.30 + j25.8|} = 222.9\\ \\text{V}, \\quad R_{th} = 0.282\\ \\Omega, \\quad X_{th} = 0.778\\ \\Omega' },
            { text: `**Synchronous speed:** $\\omega_s = 4\\pi \\times 50/4 = 157.1\\ \\text{rad/s}$ (1500 rpm). At $s = 0.03$, $R_2'/s = 10\\ \\Omega$:`, tex: 'T = \\frac{3}{157.1}\\cdot\\frac{222.9^2 \\times 10}{(0.282 + 10)^2 + (1.578)^2} = 87.7\\ \\text{N·m}' },
            { text: `**Powers.** Air-gap power $= T\\omega_s$; mechanical power is $(1-s)$ of it:`, tex: 'P_{ag} = 87.7 \\times 157.1 = 13.77\\ \\text{kW}, \\quad P_{mech} = 0.97 \\times 13.77 = 13.36\\ \\text{kW}' },
            { text: `**Starting torque** ($s = 1$, $R_2'/s = 0.30$):`, tex: 'T_{start} = \\frac{3}{157.1}\\cdot\\frac{222.9^2 \\times 0.30}{(0.582)^2 + (1.578)^2} = 101\\ \\text{N·m}' },
            { text: `**Breakdown:**`, tex: 's_{T\\max} = \\frac{0.30}{\\sqrt{0.282^2 + 1.578^2}} = 0.187, \\qquad T_{\\max} = \\frac{3 \\times 222.9^2}{2 \\times 157.1\\,(0.282 + 1.603)} = 252\\ \\text{N·m}' },
          ],
          answer: `At 3 % slip (1455 rpm): 87.7 N·m and 13.4 kW mechanical. Starting torque 101 N·m. Breakdown torque 252 N·m at 18.7 % slip, about 1220 rpm — 2.9 times the running torque.`,
          check: `The full circuit gives a stator current of 23.7 A at 0.87 power factor when running, and 137 A at 0.35 power factor at standstill — 5.8 times running current for only 1.15 times the torque. That is the induction motor's starting problem in two numbers, and it is exactly what the bench shows.` },
        { kind: 'derivation',
          title: 'Why constant V/f keeps the curve shape',
          steps: [
            { tex: 'X = 2\\pi f L \\;\\Rightarrow\\; X \\propto f, \\qquad \\omega_s \\propto f', why: 'All reactances and the synchronous speed scale with frequency.' },
            { tex: '\\frac{R_2\'}{s} \\text{ with } s = \\frac{\\omega_{slip}}{\\omega_s}', why: 'Write slip in terms of the absolute slip speed $\\omega_{slip} = \\omega_s - \\omega_r$.' },
            { tex: 'T \\approx \\frac{3}{\\omega_s}\\cdot \\frac{V^2 R_2\' \\omega_s/\\omega_{slip}}{(R_2\'\\omega_s/\\omega_{slip})^2 + (\\omega_s L)^2} = \\frac{3 (V/\\omega_s)^2 R_2\'/\\omega_{slip}}{(R_2\'/\\omega_{slip})^2 + L^2}', why: 'Neglecting stator resistance, divide numerator and denominator by $\\omega_s^2$.' },
          ],
          result: `With $V/f$ constant, torque depends only on the absolute slip speed $\\omega_{slip}$, not on the frequency. The whole curve translates along the speed axis without changing shape: same breakdown torque, same slip *speed* at breakdown. At low frequency the neglected stator resistance is no longer small compared with the shrinking reactances, the peak sags, and drives add a voltage boost to compensate.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Using the curve',
      blocks: [
        { kind: 'prose', text: `**Selecting a motor.** The motor's curve must lie above the load's curve at every speed from standstill to running, with a margin. The area between them sets the acceleration time.

**Starting methods.** *Direct-on-line*: simple, full starting torque, full starting current. *Star–delta*: start with the winding in star, so each phase sees $1/\\sqrt3$ of the voltage; current and torque both fall to a third, then switch to delta. *Autotransformer* and *soft starters* reduce voltage similarly with more control. All of them trade starting torque for starting current, because torque goes as $V^2$.

**Wound-rotor motors.** Slip rings bring the rotor winding out to external resistors. Adding resistance moves breakdown torque towards standstill, giving maximum torque at starting with moderate current; the resistance is cut out as the motor accelerates. Once used on cranes, mills and large fans.

**Variable-frequency drives.** By scaling voltage with frequency, a drive slides the whole torque–speed curve to any speed, keeping slip small and efficiency high. Vector control goes further and regulates torque directly from a model of exactly this circuit.

**Induction generators.** For negative slip the formula gives negative torque: the machine absorbs mechanical power and delivers electrical power, while still drawing its magnetising current from the network.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Design choices and their trade-offs',
      blocks: [
        { kind: 'prose', text: `**Rotor resistance is a trade-off you cannot escape with a plain cage.** High $R_2'$: high starting torque, lower starting current, but more slip and more rotor loss at running speed. Low $R_2'$: efficient running, poor starting. Deep-bar and double-cage rotors are the standard compromise; efficiency regulations have pushed modern motors towards lower running resistance and higher starting current.

**Check acceleration time and rotor heating.** For high-inertia loads, calculate the time to reach speed from the torque margin and the inertia, and check it against the motor's permitted locked-rotor time.

**Watch voltage at the motor, not at the substation.** A 10 % voltage dip during starting cuts torque by 19 %. On long cables or weak supplies, a motor that starts perfectly on the test bed may fail to start in service.

**Avoid running on the unstable side.** Left of the breakdown peak, torque falls as speed falls, so any overload makes the motor slow down, lose torque and slow down further — a runaway stall. Motors are sized so that the maximum expected load is well below breakdown (typically by a factor of 1.5–2) to ride through voltage dips.

**For drives, know the circuit parameters.** Vector controllers estimate the motor's resistances and inductances during commissioning with exactly the tests described in [[mach-02|transformer testing]]: a no-load test and a locked-rotor test, the induction motor's equivalents of the open- and short-circuit tests.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the model is approximate',
      blocks: [
        { kind: 'prose', text: `**Parameters change with conditions.** Rotor resistance varies with frequency (skin effect) and temperature, and leakage reactance falls when the slot iron saturates at high current. A single set of constant parameters cannot fit both starting and running well; manufacturers' data are often given for the two separately.

**Saturation.** $X_m$ falls at high voltage. Motors on over-voltage supplies draw disproportionately more magnetising current.

**Harmonics and space harmonics.** Real windings in slots do not produce a perfectly sinusoidal field. Harmonic fields cause parasitic torques that can create dips in the torque–speed curve near standstill, where a motor can stick ("cogging" or "crawling").

**Steady state only.** The equivalent circuit describes sinusoidal steady state. Starting transients, sudden load steps, reconnection after a supply interruption and fault contributions need dynamic models.

**Unbalanced supplies.** A small voltage unbalance creates a negative-sequence field rotating backwards, which induces large currents at nearly twice supply frequency in the rotor. A 2 % voltage unbalance can raise losses by several times that percentage; standards derate motors on unbalanced supplies.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm4q1', type: 'mcq',
      prompt: `In the induction motor equivalent circuit, what does the resistance $R_2'(1-s)/s$ represent?`,
      choices: [
        { text: `The rotor copper loss`, why: 'Rotor copper loss is dissipated in $R_2\'$ itself; the extra term is something else.' },
        { text: `The mechanical power developed, expressed as power dissipated in a fictitious resistance`, correct: true, why: 'Correct. Splitting $R_2\'/s$ into $R_2\' + R_2\'(1-s)/s$ separates the real rotor loss from the mechanical output.' },
        { text: `The magnetising branch`, why: 'That is the shunt reactance $X_m$.' },
        { text: `Friction and windage`, why: 'Mechanical losses are subtracted afterwards; they are not in the electromagnetic circuit.' },
      ],
      solution: `The rotor branch as seen from the stator has resistance $R_2'/s$. Writing it as $R_2' + R_2'(1-s)/s$, the power in the first part is the actual heating of the rotor bars, and the power in the second part is exactly $(1-s)P_{ag}$ — the mechanical power developed. The shaft load appears in the circuit as a resistor whose value depends on speed.`,
    },
    {
      id: 'm4q2', type: 'numeric',
      prompt: `An induction motor develops its maximum torque at a slip of 0.20 with a rotor resistance (referred) of $0.25\\ \\Omega$. What rotor resistance would make maximum torque occur at standstill?`,
      answer: 1.25, unit: 'Ω', tolerance: 0.02,
      solution: `The slip at maximum torque is proportional to rotor resistance: $s_{T\\max} = R_2'/\\sqrt{R_{th}^2 + (X_{th} + X_2')^2}$, and the denominator does not depend on $R_2'$.

To move $s_{T\\max}$ from 0.20 to 1.0 multiplies it by 5, so

$$R_2' = 5 \\times 0.25 = 1.25\\ \\Omega$$

The maximum torque itself is unchanged. This is how wound-rotor motors give full breakdown torque at starting.`,
      hint: `Slip at maximum torque scales linearly with rotor resistance.`,
    },
    {
      id: 'm4q3', type: 'numeric',
      prompt: `The supply voltage at a motor falls by 15 %. To what percentage of its normal value does the torque at a given slip fall?`,
      answer: 72.25, unit: '%', tolerance: 0.01,
      solution: `Torque at any slip is proportional to the square of the applied voltage:

$$\\frac{T'}{T} = 0.85^2 = 0.7225$$

So torque falls to about 72 % — a loss of 28 % for a 15 % voltage dip. Breakdown torque falls in the same proportion, which is why voltage dips stall heavily loaded motors.`,
      hint: `Torque scales with $V^2$.`,
    },
    {
      id: 'm4q4', type: 'mcq',
      prompt: `Star–delta starting reduces the starting line current to one third of its direct-on-line value. What happens to starting torque?`,
      choices: [
        { text: `It is unchanged`, why: 'Torque depends on the voltage each phase sees, which star connection reduces.' },
        { text: `It falls to $1/\\sqrt{3}$, about 58 %`, why: 'The phase voltage falls by $\\sqrt3$, but torque goes as the square of voltage.' },
        { text: `It also falls to one third`, correct: true, why: 'Correct. Phase voltage falls by $\\sqrt3$, so torque falls by $(\\sqrt3)^2 = 3$.' },
        { text: `It rises, because the current is more in phase`, why: 'The power factor at starting is not changed significantly by the connection.' },
      ],
      solution: `In star each winding sees the phase voltage, $V_L/\\sqrt3$, instead of the full line voltage it sees in delta. Phase current falls by $\\sqrt3$, and the line current — which in delta was $\\sqrt3$ times the phase current — falls by $\\sqrt3 \\times \\sqrt3 = 3$.

Torque goes as voltage squared, so it falls by 3 as well. Star–delta starting suits loads that need little torque at standstill — fans, centrifugal pumps — and is unsuitable for loads that must start against full torque.`,
    },
    {
      id: 'm4q5', type: 'mcq',
      prompt: `Why do variable-frequency drives raise the voltage above the strict V/f ratio at very low frequencies?`,
      choices: [
        { text: `To compensate for the stator resistance drop, which becomes significant when the reactances are small`, correct: true, why: 'Correct. At low frequency, reactances shrink with f but $R_1$ does not, so it takes a larger share of the voltage and the flux — and torque — sag.' },
        { text: `Because the motor needs more voltage to overcome friction`, why: 'Friction is a mechanical load; the issue is electrical, in the stator circuit.' },
        { text: `To saturate the core deliberately for more torque`, why: 'Saturation is avoided; the aim is to restore rated flux, not exceed it.' },
        { text: `Because the supply frequency is fixed at 50 Hz`, why: 'The drive creates its own variable frequency.' },
      ],
      solution: `Constant V/f keeps the flux constant only if all the series impedance is reactive and scales with frequency. The stator resistance does not scale. At 50 Hz it is a small fraction of the impedance; at 5 Hz the reactances are ten times smaller and $R_1$ takes a significant share of the applied voltage, so the air-gap flux and the available torque fall.

Drives compensate with "voltage boost" or, in vector control, by regulating the flux directly. You can see the effect in the bench above: with V/f on, lowering the frequency makes the breakdown peak sag.`,
    },
  ],

  problems: [
    {
      id: 'm4p1', level: 1,
      statement: `For the motor of the worked example ($V_{th} = 222.9\\ \\text{V}$, $R_{th} = 0.282\\ \\Omega$, $X_{th} + X_2' = 1.578\\ \\Omega$, $R_2' = 0.30\\ \\Omega$, 4 poles, 50 Hz), find the torque and speed at 5 % slip.`,
      solution: `$R_2'/s = 0.30/0.05 = 6.0\\ \\Omega$, and $\\omega_s = 157.1\\ \\text{rad/s}$.

$$T = \\frac{3}{157.1}\\cdot\\frac{222.9^2 \\times 6.0}{(0.282 + 6.0)^2 + 1.578^2} = \\frac{3}{157.1}\\cdot\\frac{298\\,100}{39.46 + 2.49} = 135.7\\ \\text{N·m}$$

Speed: $1500 \\times (1 - 0.05) = 1425\\ \\text{rpm}$.

Compared with 3 % slip (87.7 N·m), the torque has risen almost in proportion to slip — 5/3 × 87.7 = 146 N·m would be exact proportionality — confirming that the working region is nearly linear, with a little curvature as $R_2'/s$ approaches the reactance.`,
      answer: `$135.7\\ \\text{N·m}$ at 1425 rpm.`,
    },
    {
      id: 'm4p2', level: 2,
      statement: `The same motor drives a fan whose torque is $90\\ \\text{N·m}$ at 1500 rpm and varies with the square of speed. Find the operating speed approximately, and explain why the operating point is stable.`,
      solution: `At the operating point, motor torque equals fan torque:

$$T_{motor}(s) = 90\\,(1 - s)^2$$

Near the operating point, the motor torque is close to linear in slip. A first estimate: at $s = 0.03$ the motor gives 87.7 N·m and the fan needs $90 \\times 0.97^2 = 84.7\\ \\text{N·m}$ — the motor has slightly too much, so the slip is a little less than 3 %. At $s = 0.029$:

$$T_{motor} \\approx 84.9\\ \\text{N·m}, \\qquad T_{fan} = 90 \\times 0.971^2 = 84.9\\ \\text{N·m}$$

So $s \\approx 0.029$, a speed of about **1457 rpm**, with torque about 85 N·m.

**Stability.** If the speed falls slightly, slip rises, motor torque rises (we are on the steep right-hand side), and fan torque falls — so the net torque accelerates the motor back. If speed rises, the opposite. Any small disturbance is corrected. On the far side of the breakdown peak the motor's torque would fall with falling speed, and the same argument shows the point would be unstable.`,
      answer: `About 2.9 % slip — roughly 1457 rpm at 85 N·m — and stable because the motor's torque rises as speed falls while the fan's falls.`,
    },
    {
      id: 'm4p3', level: 3,
      statement: `The motor is fed from a drive at constant V/f: $115\\ \\text{V}$ phase at $25\\ \\text{Hz}$. With all reactances halved and the stator resistance unchanged, the breakdown torque calculates to about $211\\ \\text{N·m}$, against $252\\ \\text{N·m}$ at 50 Hz. Explain the drop, estimate the breakdown speed, and say what a drive does about it.`,
      solution: `**What would happen with no stator resistance.** With $R_1 = 0$, the Thevenin resistance vanishes and

$$T_{\\max} = \\frac{3 V_{th}^2}{2\\omega_s (X_{th} + X_2')}$$

Halving $V$, $\\omega_s$ and every reactance leaves this unchanged: $(V/2)^2 / [(\\omega_s/2)(X/2)] = V^2/(\\omega_s X)$. Breakdown torque would stay at its 50 Hz value.

**What the stator resistance does.** Breakdown torque is proportional to $V_{th}^2/\\omega_s$ divided by $R_{th} + \\sqrt{R_{th}^2 + X^2}$, where $X = X_{th} + X_2'$.

- Halving $V$ and $\\omega_s$ halves $V_{th}^2/\\omega_s$.
- At 50 Hz the denominator is $0.28 + \\sqrt{0.28^2 + 1.58^2} = 0.28 + 1.60 = 1.89\\ \\Omega$.
- At 25 Hz the reactance halves to $0.79\\ \\Omega$ but $R_{th}$ stays $0.28\\ \\Omega$, so the denominator is $0.28 + 0.84 = 1.12\\ \\Omega$ — it has *not* halved.

$$\\frac{T_{\\max,25}}{T_{\\max,50}} = 0.5 \\times \\frac{1.89}{1.12} = 0.84 \\quad\\Rightarrow\\quad T_{\\max,25} \\approx 0.84 \\times 252 = 212\\ \\text{N·m}$$

The resistance's share of the impedance has grown, the air-gap flux has sagged, and 16 % of the breakdown torque has gone. At 10 Hz the loss would be far larger.

**Breakdown speed.** Synchronous speed at 25 Hz is 750 rpm. Slip at breakdown is $R_2'/\\sqrt{R_{th}^2 + X^2}$ with $X$ halved: about $0.30/0.84 = 0.36$. Breakdown occurs near $750 \\times 0.64 = 483\\ \\text{rpm}$. In absolute terms the slip *speed* at breakdown is about 267 rpm, compared with $0.187 \\times 1500 = 281$ rpm at 50 Hz — nearly the same, as the V/f derivation predicts.

**What a drive does.** It adds a **voltage boost** at low frequency — raising $V$ above the strict V/f line by roughly the stator resistance drop — so that the air-gap flux, rather than the terminal voltage, is held constant. Vector-controlled drives do this implicitly: they regulate flux and torque directly from a model of the machine, using the measured stator resistance, and can deliver full rated torque down to zero speed.`,
      answer: `The stator resistance does not scale with frequency, so at low frequency it takes a larger share of the voltage and the flux sags. Breakdown falls to about 211 N·m near 480 rpm (slip speed nearly unchanged). Drives add a voltage boost or regulate flux directly.`,
    },
  ],
}
