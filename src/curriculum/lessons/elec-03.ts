import type { WrittenLesson } from './index'

export const elec03: WrittenLesson = {
  id: 'elec-03',
  sections: [
    {
      stage: 'history',
      title: 'December 1947',
      blocks: [
        { kind: 'prose', text: `At the end of the Second World War, Bell Telephone Laboratories set up a solid-state physics group under **William Shockley** with one practical goal: replace the vacuum tube. Tubes amplified telephone signals across the continent, but they were hot, fragile, power-hungry and short-lived, and the telephone network needed millions of them.

Shockley's own idea — a field-effect amplifier, applying a voltage to change the conductivity of a thin semiconductor layer — failed. **John Bardeen** explained why: electrons trapped at the semiconductor's surface screened the field. Working on that surface problem with the experimentalist **Walter Brattain**, Bardeen tried pressing two gold contacts, a fraction of a millimetre apart, onto a germanium crystal. On 16 December 1947 the arrangement amplified, and on 23 December they demonstrated it to Bell Labs management: a signal into one contact controlled a larger signal at the other. It was the **point-contact transistor**.

Shockley, stung at being left out, worked through the following weeks on a better theory and in January 1948 conceived the **junction transistor**: a sandwich of n, p and n regions in which current is carried by minority carriers diffusing through the thin middle layer. It was harder to make, and the first working junction transistors appeared in 1951; but it was robust, predictable and the form every bipolar transistor has taken since. Bardeen, Brattain and Shockley shared the 1956 Nobel Prize in Physics.

Germanium came first. In 1954 **Gordon Teal** at Texas Instruments produced commercial silicon transistors, which worked at much higher temperatures, and the same year the Regency TR-1, the first commercial transistor radio, went on sale. Within a decade transistors had replaced tubes in almost everything.` },
      ],
    },
    {
      stage: 'need',
      title: 'Making a small signal control a large one',
      blocks: [
        { kind: 'prose', text: `A diode can rectify and clamp, but it cannot amplify: its output is never larger in power than its input. Every amplifier, oscillator, switch driven by logic and digital gate needs a **three-terminal** device in which a small current or voltage at one terminal controls a larger flow between the other two.

The vacuum tube did that with a grid between filament and plate. The bipolar junction transistor (BJT) does it with a thin base region between emitter and collector, with no heater, no vacuum, a few volts of supply and a size limited only by fabrication.

Even though MOSFETs now dominate digital and power electronics ([[elec-04|MOSFETs and IGBTs]]), BJTs remain essential in precision analogue circuits, RF, voltage references, and as the internal building block of many op-amps ([[elec-05|operational amplifiers]]). And the analysis method developed for them — bias point, then small-signal model — is how every amplifier is designed.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two junctions, back to back, very close together',
      blocks: [
        { kind: 'prose', text: `An npn transistor is an n-type **emitter**, a thin p-type **base**, and an n-type **collector**. That makes two pn junctions. If they were far apart, it would just be two diodes back to back, and nothing interesting would happen. The whole trick is that the base is *thin* — much thinner than the distance a minority carrier can diffuse before recombining.

In normal operation:

- The **base–emitter junction is forward-biased** (about 0.6–0.7 V). Electrons are injected from the heavily doped emitter into the base, where they are minority carriers. Their number rises exponentially with $V_{BE}$, exactly as in [[elec-02|a diode]].
- The **base–collector junction is reverse-biased**. Its strong field sweeps any electron that reaches it into the collector.

Because the base is thin, almost every injected electron diffuses across it and reaches the collector junction before it can recombine. Only a small fraction — perhaps one in a hundred — recombines in the base, and those must be supplied by a small hole current into the base terminal.

So the collector current is set by $V_{BE}$, exponentially, and is almost independent of the collector voltage. The base current is a small fixed fraction of it. That ratio, $\\beta = I_C/I_B$, is the **current gain**, typically 50–500.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A valve on a pressure line',
      blocks: [
        { kind: 'prose', text: `The collector is like a drain at the bottom of a steep slope: anything that reaches it falls in. The emitter is a reservoir behind a sluice gate. The base–emitter voltage opens the gate: a little more voltage, and exponentially more water pours through. The thin base is the short channel between gate and slope; a small amount leaks out sideways on the way (recombination), and that leak is the base current.

Two consequences follow.

**The collector current hardly cares about the collector voltage.** Once the collector junction is reverse-biased, it collects everything that reaches it. Raise the collector voltage further and the current barely changes. The transistor looks like a current source controlled by $V_{BE}$.

**A tiny change in $V_{BE}$ makes a big change in current.** Every 18 mV multiplies the collector current by two; every 60 mV by ten. That steepness is what gives a transistor its voltage gain: a millivolt-level input signal makes a substantial current change, which flowing through a collector resistor of a few kilohms becomes a volt-level output.

The same steepness is a problem for biasing. Because $V_{BE}$ for a given current drifts with temperature (–2 mV/K) and $\\beta$ varies enormously between devices, a circuit that relies on a precise $V_{BE}$ or a precise $\\beta$ will not work reliably. Good bias circuits are designed so that neither matters much.` },
      ],
    },
    {
      stage: 'physics',
      title: 'The regions of operation',
      blocks: [
        { kind: 'prose', text: `**Forward active.** BE forward, BC reverse. $I_C = \\beta I_B$, nearly independent of $V_{CE}$. Used for amplification.

**Saturation.** Both junctions forward-biased. The collector can no longer collect everything the emitter injects; $V_{CE}$ falls to about 0.1–0.3 V and $I_C$ is set by the external circuit, not by $\\beta I_B$. Used as a closed switch. Getting out of saturation takes time, because excess charge is stored in the base — the bipolar transistor's equivalent of diode reverse recovery.

**Cut-off.** Both junctions reverse-biased. Only leakage flows. Used as an open switch.

**Early effect.** Increasing $V_{CE}$ widens the collector depletion region into the base, making the effective base thinner, so slightly fewer electrons recombine and $I_C$ rises slightly. Extrapolated, the output curves meet at a voltage $-V_A$ (the **Early voltage**, typically 50–200 V). It gives the transistor a finite output resistance, $r_o = V_A/I_C$.

**Why the emitter is heavily doped.** For the base current to be small, the forward-biased BE junction must inject mostly electrons into the base rather than holes back into the emitter. Making the emitter far more heavily doped than the base ensures it. Heterojunction bipolar transistors, with a wider-gap emitter, take this further and reach hundreds of gigahertz.

**pnp.** The same physics with every polarity reversed: holes injected from a p emitter through an n base. Slightly slower, because hole mobility is lower, and essential for push-pull and complementary circuits.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Large-signal and small-signal models',
      blocks: [
        { kind: 'equation',
          tex: 'I_C = I_S\\,e^{V_{BE}/V_T}\\left(1 + \\frac{V_{CE}}{V_A}\\right), \\qquad I_B = \\frac{I_C}{\\beta}, \\qquad I_E = I_C + I_B',
          name: 'Forward-active model',
          meaning: `Collector current is exponential in $V_{BE}$, with a weak linear dependence on $V_{CE}$ (Early effect). Base current is a fraction $1/\\beta$ of it; emitter current is the sum.`,
          symbols: [
            { sym: '\\beta', desc: 'current gain (h_FE)', unit: '' },
            { sym: 'V_A', desc: 'Early voltage', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: 'g_m = \\frac{\\partial I_C}{\\partial V_{BE}} = \\frac{I_C}{V_T}, \\qquad r_\\pi = \\frac{\\beta}{g_m}, \\qquad r_o = \\frac{V_A}{I_C}',
          name: 'Hybrid-π small-signal parameters',
          meaning: `For small signals around a bias point, the transistor is a transconductance $g_m$ (a voltage-controlled current source), an input resistance $r_\\pi$ between base and emitter, and an output resistance $r_o$. Transconductance depends *only* on the bias current: about 40 mS per mA, for every BJT ever made.`,
          symbols: [
            { sym: 'g_m', desc: 'transconductance', unit: 'S' },
            { sym: 'r_\\pi', desc: 'base–emitter small-signal resistance', unit: 'Ω' },
            { sym: 'r_o', desc: 'output resistance', unit: 'Ω' },
          ] },
        { kind: 'equation',
          tex: 'A_v = -g_m (R_C \\| r_o) \\approx -g_m R_C, \\qquad A_v \\approx -\\frac{R_C}{R_E} \\;\\; (\\text{unbypassed } R_E)',
          name: 'Common-emitter voltage gain',
          meaning: `With the emitter grounded for signals, gain is $g_m R_C$ — large but dependent on bias current and temperature. With an emitter resistor left in, negative feedback makes the gain nearly $R_C/R_E$: smaller but fixed by two resistors.`,
          symbols: [{ sym: 'R_C, R_E', desc: 'collector and emitter resistors', unit: 'Ω' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Biasing and analysing an amplifier',
      blocks: [
        { kind: 'example',
          title: 'A voltage-divider-biased common-emitter stage',
          given: `$V_{CC} = 12\\ \\text{V}$, $R_1 = 47\\ \\text{k}\\Omega$ (top), $R_2 = 10\\ \\text{k}\\Omega$, $R_C = 4.7\\ \\text{k}\\Omega$, $R_E = 1\\ \\text{k}\\Omega$. Silicon npn with $\\beta = 100$, $V_{BE} = 0.7\\ \\text{V}$, $V_T = 25.85\\ \\text{mV}$; Early effect ignored.`,
          find: `The bias point, the small-signal parameters, and the voltage gain with $R_E$ bypassed and unbypassed. Then check how sensitive the bias is to $\\beta$.`,
          steps: [
            { text: `**Thevenin equivalent of the divider:**`, tex: 'V_{Th} = 12\\frac{10}{57} = 2.105\\ \\text{V}, \\qquad R_{Th} = 47 \\| 10 = 8.25\\ \\text{k}\\Omega' },
            { text: `**Base loop** ($V_{Th} = I_BR_{Th} + V_{BE} + (\\beta + 1)I_BR_E$):`, tex: 'I_B = \\frac{2.105 - 0.7}{8.25\\text{k} + 101 \\times 1\\text{k}} = 12.86\\ \\mu\\text{A}, \\qquad I_C = 1.286\\ \\text{mA}' },
            { text: `**Voltages:**`, tex: 'V_E = 1.30\\ \\text{V}, \\quad V_C = 12 - 1.286 \\times 4.7 = 5.95\\ \\text{V}, \\quad V_{CE} = 4.66\\ \\text{V}' },
            { text: `**Small-signal parameters:**`, tex: 'g_m = \\frac{1.286}{25.85} = 49.8\\ \\text{mS}, \\qquad r_\\pi = \\frac{100}{0.0498} = 2.01\\ \\text{k}\\Omega' },
            { text: `**Gain, $R_E$ bypassed by a large capacitor:**`, tex: 'A_v = -g_mR_C = -0.0498 \\times 4700 = -234' },
            { text: `**Gain, $R_E$ unbypassed:**`, tex: 'A_v = -\\frac{\\beta R_C}{r_\\pi + (\\beta + 1)R_E} = -\\frac{100 \\times 4.7}{2.01 + 101} = -4.56 \\;\\approx -\\frac{R_C}{R_E} = -4.7' },
            { text: `**Sensitivity to $\\beta$.** Repeat the base loop with $\\beta = 50$ and $\\beta = 200$:`, tex: 'I_C(\\beta{=}50) = 1.19\\ \\text{mA}, \\qquad I_C(\\beta{=}200) = 1.34\\ \\text{mA}' },
          ],
          answer: `$I_C = 1.29\\ \\text{mA}$, $V_{CE} = 4.66\\ \\text{V}$ (comfortably in the active region); $g_m = 49.8\\ \\text{mS}$, $r_\\pi = 2.0\\ \\text{k}\\Omega$; gain −234 bypassed, −4.6 unbypassed. A fourfold spread in $\\beta$ moves $I_C$ by only ±7 %.`,
          check: `The emitter resistor is what makes the bias stable: $(\\beta + 1)R_E \\approx 101\\ \\text{k}\\Omega$ is twelve times $R_{Th}$, so $I_B$ is set mainly by $R_E$, not by $\\beta$. The same feedback lowers the gain when unbypassed. Bypassing $R_E$ with a capacitor keeps the DC stability while removing the feedback at signal frequencies — at the price of a gain that varies with bias current and temperature.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where BJTs earn their place',
      blocks: [
        { kind: 'prose', text: `**Amplifier stages.** Common emitter (voltage gain), common collector or *emitter follower* (unity voltage gain, high input and low output resistance — a buffer), common base (wideband, low input resistance).

**Differential pairs and current mirrors.** Two matched transistors sharing an emitter current amplify the *difference* between two inputs and reject what is common to both: the input stage of most op-amps. A current mirror copies a reference current using the exponential law's precision between matched devices on one chip.

**Switches.** A transistor driven hard into saturation switches relays, LEDs and small motors from logic signals. Bipolar power transistors and Darlington pairs drove most power electronics until MOSFETs and IGBTs replaced them.

**Voltage references and temperature sensors.** The base–emitter voltage, combined with the PTAT difference of two transistors at different currents, makes the **bandgap reference** — a voltage near 1.2 V almost independent of temperature, used in every ADC, regulator and microcontroller ([[elec-02|two-current thermometer]]).

**RF and high-speed.** SiGe heterojunction bipolar transistors in mobile-phone front ends, radar and optical-communication receivers, at frequencies beyond 100 GHz.

**Precision analogue.** Low-noise, low-offset instrumentation amplifiers and audio preamplifiers, where BJTs' high $g_m$ per unit current and low voltage noise still beat MOSFETs.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing with BJTs',
      blocks: [
        { kind: 'prose', text: `**Never depend on β.** It varies two- to fourfold between devices of the same type, with temperature and with current. Design so that the circuit works for the full datasheet range: emitter degeneration, stiff dividers ($R_{Th} \\ll \\beta R_E$), or feedback.

**Leave headroom.** Bias the collector so that the expected output swing stays out of saturation and cut-off: roughly mid-way between the emitter voltage and the supply, as in the example.

**Mind thermal runaway.** $I_C$ at fixed $V_{BE}$ rises about 8 % per kelvin. A power transistor with no emitter resistance, getting hotter, draws more current, gets hotter still. Emitter resistors and thermal coupling between output devices prevent it in power amplifiers. For paralleled BJTs, emitter ballast resistors are essential.

**Respect the safe operating area.** Power BJTs suffer *second breakdown*: current crowds into a hot spot at high voltage and current together. The SOA chart on the datasheet bounds combinations of $V_{CE}$, $I_C$ and time.

**Saturated switches are slow to turn off.** Stored base charge delays turn-off by microseconds. Baker clamps (a Schottky diode from base to collector) or simply driving less hard keep the transistor out of deep saturation.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Why the MOSFET took over',
      blocks: [
        { kind: 'prose', text: `**BJTs need input current.** A base current must flow continuously to hold the transistor on. In a power switch carrying 50 A with $\\beta = 10$ (power BJTs have low gain), the drive must supply 5 A. MOSFETs need current only to charge their gate during switching.

**Density.** Bipolar logic (TTL, ECL) burned static power in every gate. CMOS draws almost none when idle and scales to billions of transistors per chip; bipolar logic cannot.

**Thermal runaway and second breakdown** make power BJTs fragile; MOSFETs' positive temperature coefficient of resistance makes them share current naturally.

**The models are approximate.** The exponential law fails at high currents (high injection, $\\beta$ falls) and at very low ones (leakage); $\\beta$ and $V_A$ vary; base-charge effects make dynamic behaviour more complex than the static model. Datasheet curves and SPICE models (Gummel–Poon) are used for real designs.

**Where they still win.** High transconductance per amp, low voltage noise, excellent matching, precise exponential behaviour and very high frequencies keep BJTs in references, precision analogue and RF.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e3q1', type: 'mcq',
      prompt: `Why must the base of a bipolar transistor be thin?`,
      choices: [
        { text: `To reduce its capacitance`, why: 'Capacitance matters for speed, but it is not why transistor action works at all.' },
        { text: `So that electrons injected from the emitter cross it to the collector before they recombine, leaving only a small base current`, correct: true, why: 'Correct. With a thick base, injected carriers would recombine in it and the device would be two separate diodes.' },
        { text: `So that it can be heavily doped`, why: 'The base is usually more lightly doped than the emitter.' },
        { text: `To make it conduct in both directions`, why: 'A BJT is not designed to be symmetric in operation.' },
      ],
      solution: `Transistor action depends on minority carriers injected at the forward-biased emitter junction reaching the reverse-biased collector junction. If the base were much wider than the diffusion length, they would recombine on the way, the collector would collect almost nothing, and the device would just be two diodes back to back. With a thin base only a small fraction recombines; that fraction sets the base current and hence $\\beta$.`,
    },
    {
      id: 'e3q2', type: 'numeric',
      prompt: `A BJT is biased at $I_C = 2\\ \\text{mA}$ with $V_T = 25\\ \\text{mV}$. What is its transconductance $g_m$, in mS?`,
      answer: 80, unit: 'mS', tolerance: 0.01,
      solution: `$$g_m = \\frac{I_C}{V_T} = \\frac{2\\times10^{-3}}{0.025} = 0.080\\ \\text{S} = 80\\ \\text{mS}$$

Every bipolar transistor at 2 mA has this transconductance, regardless of its size or type — a direct consequence of the exponential law.`,
      hint: `$g_m = I_C/V_T$.`,
    },
    {
      id: 'e3q3', type: 'numeric',
      prompt: `With $\\beta = 150$ and $g_m = 40\\ \\text{mS}$, what is the small-signal input resistance $r_\\pi$, in kΩ?`,
      answer: 3.75, unit: 'kΩ', tolerance: 0.01,
      solution: `$$r_\\pi = \\frac{\\beta}{g_m} = \\frac{150}{0.040} = 3750\\ \\Omega = 3.75\\ \\text{k}\\Omega$$`,
      hint: `$r_\\pi = \\beta/g_m$.`,
    },
    {
      id: 'e3q4', type: 'mcq',
      prompt: `In the worked example, why does the bias current change only ±7 % when $\\beta$ changes by a factor of four?`,
      choices: [
        { text: `Because $V_{BE}$ compensates`, why: '$V_{BE}$ changes only logarithmically and does not compensate for β.' },
        { text: `Because the emitter resistor, reflected into the base as $(\\beta+1)R_E$, dominates the base circuit, so the emitter current is set mainly by $(V_{Th} - V_{BE})/R_E$`, correct: true, why: 'Correct. With $(\\beta+1)R_E \\gg R_{Th}$, $I_E \\approx (V_{Th} - V_{BE})/(R_E + R_{Th}/\\beta)$, which depends only weakly on β.' },
        { text: `Because the collector resistor limits the current`, why: '$R_C$ only sets $V_C$ while the transistor is active; it does not set the current.' },
        { text: `Because β does not really affect $I_C$`, why: 'Without $R_E$ it would: $I_C = \\beta I_B$ directly.' },
      ],
      solution: `Rearranging the base loop, $I_E = (V_{Th} - V_{BE})/(R_E + R_{Th}/(\\beta + 1))$. With $R_E = 1\\ \\text{k}\\Omega$ and $R_{Th}/(\\beta + 1)$ only 160 Ω at β = 50 and 41 Ω at β = 200, the emitter resistor dominates and the current varies little. This is local negative feedback: if $I_C$ rises, $V_E$ rises, reducing $V_{BE}$ and pulling the current back.`,
    },
    {
      id: 'e3q5', type: 'mcq',
      prompt: `Which transistor did Bardeen and Brattain demonstrate at Bell Labs in December 1947?`,
      choices: [
        { text: `The junction transistor`, why: 'Shockley conceived it in January 1948; it was made to work in 1951.' },
        { text: `The point-contact transistor: two gold contacts close together on germanium`, correct: true, why: 'Correct. It was demonstrated on 23 December 1947.' },
        { text: `The MOSFET`, why: 'The MOSFET was demonstrated in 1959 by Atalla and Kahng.' },
        { text: `The silicon transistor`, why: 'Commercial silicon transistors came from Gordon Teal at Texas Instruments in 1954.' },
      ],
      solution: `Bardeen and Brattain's device used two closely spaced gold point contacts on a germanium crystal. It amplified on 16 December 1947 and was shown to Bell Labs management on 23 December. Shockley's junction transistor followed in theory a few weeks later. The point-contact type was soon abandoned as erratic; the junction type became the bipolar transistor.`,
    },
  ],

  problems: [
    {
      id: 'e3p1', level: 1,
      statement: `A transistor switch drives a 12 V relay coil of $240\\ \\Omega$ from a 3.3 V logic output. The transistor has $\\beta_{min} = 80$ and $V_{CE(sat)} = 0.2\\ \\text{V}$. Choose the base resistor so the transistor saturates with a margin of 3, taking $V_{BE} = 0.7\\ \\text{V}$. What else must the circuit include?`,
      solution: `**Collector current:** $I_C = (12 - 0.2)/240 = 49.2\\ \\text{mA}$.

**Minimum base current** to saturate: $I_C/\\beta_{min} = 49.2/80 = 0.615\\ \\text{mA}$. With a margin of 3: $I_B = 1.85\\ \\text{mA}$.

**Base resistor:**

$$R_B = \\frac{3.3 - 0.7}{1.85\\times10^{-3}} = 1.41\\ \\text{k}\\Omega \\;\\Rightarrow\\; 1.2\\ \\text{k}\\Omega \\text{ (standard, a little more drive)}$$

Check the logic output can supply about 2.2 mA (most can).

**What else.** A **freewheeling diode** across the relay coil, cathode to +12 V. When the transistor turns off, the coil's current cannot stop instantly; without the diode the collector voltage would fly up to whatever breaks something — typically the transistor's collector–emitter junction ([[circ-08|inductive kick]]).`,
      answer: `$I_C = 49\\ \\text{mA}$; base drive about 1.85 mA, so $R_B \\approx 1.2$–$1.4\\ \\text{k}\\Omega$. A freewheeling diode across the coil is essential.`,
    },
    {
      id: 'e3p2', level: 2,
      statement: `For the amplifier of the worked example with $R_E$ bypassed, find the input resistance seen by the signal source, and the overall gain from a source of $600\\ \\Omega$ internal resistance into the base (ignore loading at the output).`,
      solution: `**Input resistance.** The signal sees the bias divider in parallel with $r_\\pi$ (the emitter is at signal ground):

$$R_{in} = R_1 \\| R_2 \\| r_\\pi = 47\\text{k} \\| 10\\text{k} \\| 2.01\\text{k} = 1.62\\ \\text{k}\\Omega$$

**Source loading.** The source and $R_{in}$ form a divider:

$$\\frac{v_b}{v_s} = \\frac{1.62}{1.62 + 0.60} = 0.73$$

**Overall gain:**

$$\\frac{v_o}{v_s} = 0.73 \\times (-234) = -171$$

More than a quarter of the gain is lost to the input divider. The low input resistance of a bypassed common-emitter stage is its main drawback; an emitter-follower buffer in front, or a partly bypassed emitter resistor, raises it.`,
      answer: `$R_{in} = 1.62\\ \\text{k}\\Omega$; overall gain about −171 from a 600 Ω source.`,
    },
    {
      id: 'e3p3', level: 3,
      statement: `A power transistor in a linear regulator dissipates $10\\ \\text{W}$. Its thermal resistance from junction to ambient is $5\\ \\text{K/W}$, and at fixed $V_{BE}$ its collector current rises about 8 % per kelvin (equivalent to $V_{BE}$ falling 2 mV/K at constant current). The circuit holds $V_{BE}$ fixed at the value that gives 1 A at a junction temperature of 75 °C (ambient 25 °C). Show that the operating point is unstable, and find the smallest emitter resistor that stabilises it if the collector–emitter voltage is 10 V.`,
      solution: `**Loop gain of the thermal feedback.** A rise $\\Delta T$ raises the current by $\\Delta I = 0.08 \\times 1\\ \\text{A} \\times \\Delta T$. The extra power is $V_{CE}\\Delta I = 10 \\times 0.08\\,\\Delta T = 0.8\\,\\Delta T$ watts, which raises the junction temperature by $5 \\times 0.8\\,\\Delta T = 4.0\\,\\Delta T$.

A disturbance of 1 K produces 4 K more — the loop gain is 4, far above 1. Any small rise grows without limit: **thermal runaway**. The transistor destroys itself.

**Emitter resistor.** With $R_E$, a rise in current raises the voltage across $R_E$, reducing the actual $V_{BE}$ by $R_E\\Delta I$. The transistor's current responds to $V_{BE}$ with transconductance $g_m = I_C/V_T = 1/0.0257 = 38.9\\ \\text{S}$.

The temperature effect is equivalent to a $V_{BE}$ shift of $-2\\ \\text{mV/K}$ (indeed $0.002/0.0257 = 7.8\\ \\%$ per kelvin). With $R_E$, the current change for a temperature rise $\\Delta T$ becomes

$$\\Delta I = \\frac{0.002\\,\\Delta T}{R_E + 1/g_m}$$

and the loop gain is

$$L = \\frac{0.002 \\times 10 \\times 5}{R_E + 0.0257} = \\frac{0.10}{R_E + 0.0257}$$

(Check: with $R_E = 0$, $L = 3.9$, matching the estimate of 4 above.)

For stability we need $L < 1$:

$$R_E > 0.10 - 0.026 = 0.074\\ \\Omega$$

With margin, choose about **0.15–0.22 Ω**, giving a loop gain of about 0.4–0.6. At 1 A it drops 0.15–0.22 V and dissipates 0.15–0.22 W — a small price.

**The general lesson.** Any positive temperature coefficient of current at fixed drive, combined with enough thermal resistance and voltage, creates a feedback loop. Emitter degeneration breaks it electrically; better heatsinking ($R_{th}$ lower) and lower $V_{CE}$ reduce its gain thermally. MOSFETs in their switching region have the opposite coefficient and are immune; in linear operation below their "zero-temperature-coefficient point" they suffer the same problem.`,
      answer: `The thermal loop gain is about 4, so the point runs away. An emitter resistor above about 0.075 Ω (choose ~0.2 Ω) brings the loop gain below 1.`,
    },
  ],
}
