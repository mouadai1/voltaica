import type { WrittenLesson } from './index'

export const pe01: WrittenLesson = {
  id: 'pe-01',
  sections: [
    {
      stage: 'history',
      title: 'From mercury arcs to a field of its own',
      blocks: [
        { kind: 'prose', text: `Converting power electronically is older than the transistor. In 1902 **Peter Cooper Hewitt** in New York built the **mercury-arc rectifier**: a glass bulb with a pool of mercury, in which an arc conducted current one way only. Grids added to such tubes, and gas-filled **thyratrons** in the 1920s, could be triggered to start conducting at a chosen instant. Mercury-arc valves rectified power for railways and electrochemistry for half a century, and the first HVDC link, from mainland Sweden to Gotland in 1954, used them.

Semiconductors changed everything. In 1956–57 a team at **General Electric** led by **Gordon Hall**, with **Frank W. "Bill" Gutzwiller** bringing it to market, developed the silicon controlled rectifier — the **thyristor**: a four-layer device that blocks until a gate pulse turns it on, then conducts until its current falls to zero. GE introduced it commercially in 1957. Thyristors took over rectifiers, motor drives and, from the 1970s, HVDC.

As power transistors improved, a different idea took hold: use devices only as switches, flicking fully on and fully off many thousands of times a second, and shape the energy flow with inductors and capacitors. Switch-mode power supplies, developed in the 1960s for aerospace, spread into computers in the 1970s. In 1973 **William E. Newell** gave the field its name and its definition — the discipline at the meeting of power, electronics and control — in his address "Power electronics: emerging from limbo". In 1976 **R. D. Middlebrook** and **Slobodan Ćuk** at Caltech published state-space averaging, the analysis method that made switching converters designable.

Today almost every watt of electricity passes through a power-electronic converter at least once between generation and use.` },
      ],
    },
    {
      stage: 'need',
      title: 'The problem with resistors',
      blocks: [
        { kind: 'prose', text: `Suppose you need 5 V at 2 A from a 12 V battery. The obvious solution is a **linear regulator**: a transistor in series that drops the extra 7 V, controlled to hold the output steady.

It works, and it is clean. But the transistor carries the full 2 A with 7 V across it: it dissipates 14 W, more than the 10 W the load receives. Efficiency is 42 %. It needs a large heatsink, and the battery drains more than twice as fast as it should.

The loss is not a design flaw that a better transistor would fix. A device that drops voltage while carrying current *must* dissipate their product. Any converter that works by acting as a variable resistor wastes the voltage difference as heat.

Electric vehicles, solar inverters, data centres, LED lighting, phone chargers and the grid itself convert power at kilowatt to megawatt scale. At those levels a 42 %-efficient converter is unthinkable: the heat alone would melt it. The only way to convert power efficiently is to never let a device carry current and voltage at the same time.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Only ever fully on or fully off',
      blocks: [
        { kind: 'prose', text: `An ideal switch has two states. **On**: it carries current with zero voltage across it. **Off**: it has voltage across it and carries zero current. In either state, the product $v \\times i$ is zero. An ideal switch dissipates no power at all, whatever current or voltage it handles.

So if we could process power using only switches — plus inductors and capacitors, which store energy and return it without loss — conversion could in principle be 100 % efficient.

Switching alone produces only chopped waveforms: the input voltage, then zero, then the input voltage again. But the *average* of a chopped waveform is controllable: on for a fraction $D$ of each period, its average is $D$ times the input. Pass it through a low-pass filter made of an inductor and a capacitor, and the average comes out as a smooth DC voltage, with the switching ripple filtered away. Change $D$ and the output changes.

This is the founding principle of power electronics: **switch fast, control the timing, and filter**. The control variable is no longer a resistance but a *time* — the duty cycle $D$.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A tap you can only open fully',
      blocks: [
        { kind: 'prose', text: `Imagine filling a bucket to a precise level with a tap that can only be fully open or fully closed. You cannot turn it halfway. But if you open it for one second in every four, the bucket fills at a quarter of the full rate. The tap never "wastes" water by restricting it; it just runs or doesn't.

Now put the bucket's output through a large, slow-draining tank. However jerky the tap, the level in the tank is smooth. That tank is the filter.

The inductor is the key component. It resists changes in current ([[circ-07|inductors]]): while the switch is on, current through it ramps up and it stores energy in its magnetic field; while the switch is off, it keeps the current flowing (through a diode or a second switch) and releases that energy to the output. Energy is shuttled from input to output in packets, tens of thousands of times a second, and none of it need be burned.

Faster switching means smaller packets, so smaller inductors and capacitors can smooth them — which is why switching frequencies rose from kilohertz to megahertz, and power supplies shrank from bricks to things that fit in a plug.` },
        { kind: 'callout', tone: 'intuition', title: 'Time is the control variable', text: `A linear regulator controls power with a resistance. A switching converter controls it with a fraction of time. Everything in this school — duty cycle, PWM, modulation index, firing angle — is a way of choosing *when* switches turn on and off.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why real switches still lose a little',
      blocks: [
        { kind: 'prose', text: `Real semiconductor switches fall short of ideal in three ways ([[elec-04|power devices]]).

**Conduction loss.** When on, a MOSFET has a resistance $R_{DS(on)}$; an IGBT or diode has a forward voltage. Current flowing through them dissipates power. This loss depends on current and on the fraction of time each device conducts, not on switching frequency.

**Switching loss.** A real transition is not instantaneous. During the few tens of nanoseconds a device spends switching, voltage and current overlap, and $v \\times i$ is large. Each transition costs a small energy; multiplied by the number of transitions per second, it becomes a power proportional to switching frequency. Diode reverse recovery and the discharge of device capacitance add to it.

**Drive and passive losses.** Gate drivers draw power; inductors have copper and core losses ([[mach-07|losses]]); capacitors have equivalent series resistance.

The result is a trade-off at the heart of the subject. Higher switching frequency means smaller, lighter, cheaper inductors and capacitors and faster control — but more switching loss. Every converter design chooses a frequency that balances size against efficiency, and wide-gap devices (SiC, GaN), which switch faster with less loss, move that balance to higher frequencies.

Even so, the losses are small fractions: well-designed converters reach 95–99 % efficiency, compared with the 40–60 % typical of linear conversion over the same voltage range.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The basic relations',
      blocks: [
        { kind: 'equation',
          tex: 'D = \\frac{t_{on}}{T_s} = t_{on} f_s, \\qquad \\bar v = D\\,V_{in}',
          name: 'Duty cycle and average of a chopped voltage',
          meaning: `A switch connecting $V_{in}$ for a fraction $D$ of each period and zero for the rest produces an average voltage $DV_{in}$. A low-pass LC filter extracts that average.`,
          symbols: [
            { sym: 'D', desc: 'duty cycle (0–1)', unit: '' },
            { sym: 'T_s, f_s', desc: 'switching period and frequency', unit: 's, Hz' },
          ] },
        { kind: 'equation',
          tex: '\\langle v_L \\rangle = 0, \\qquad \\langle i_C \\rangle = 0 \\quad (\\text{steady state})',
          name: 'Volt-second and charge balance',
          meaning: `In steady state an inductor's current returns to the same value every period, so the average voltage across it must be zero; a capacitor's voltage returns to the same value, so its average current is zero. These two facts give the conversion ratio of every converter.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\eta_{linear} = \\frac{V_{out}}{V_{in}}, \\qquad P_{loss,linear} = (V_{in} - V_{out})\\,I',
          name: 'The limit of linear conversion',
          meaning: `A series-pass regulator can never be more efficient than the voltage ratio, because it carries the full load current at the full voltage difference.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'P_{sw} \\approx \\tfrac12 V I (t_r + t_f) f_s, \\qquad P_{cond} = I_{rms}^2 R_{on}',
          name: 'Loss estimates',
          meaning: `Switching loss grows with frequency; conduction loss does not. The frequency at which they are equal is a natural first guess for an efficient design.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Linear versus switching, in numbers',
      blocks: [
        { kind: 'example',
          title: 'Two ways to make 5 V and 12 V',
          given: `(a) A load of 5 V, 2 A from a 12 V battery. (b) A 48 V to 12 V, 10 A step-down converter switching at 100 kHz with a MOSFET of $R_{DS(on)} = 5\\ \\text{m}\\Omega$ and 20 ns rise and fall times.`,
          find: `(a) The loss and efficiency of a linear regulator. (b) The duty cycle, and the conduction and switching losses of the main switch.`,
          steps: [
            { text: `**(a) Linear regulator:**`, tex: 'P_{loss} = (12 - 5) \\times 2 = 14\\ \\text{W}, \\qquad \\eta = \\frac{10}{24} = 41.7\\ \\%' },
            { text: `**(b) Duty cycle** for a buck (step-down) converter, $D = V_{out}/V_{in}$:`, tex: 'D = \\frac{12}{48} = 0.25' },
            { text: `**Conduction loss.** The switch carries 10 A for a quarter of each period:`, tex: 'P_{cond} = D\\,I^2 R_{on} = 0.25 \\times 100 \\times 0.005 = 0.125\\ \\text{W}' },
            { text: `**Switching loss:**`, tex: 'P_{sw} = \\tfrac12 \\times 48 \\times 10 \\times 40\\times10^{-9} \\times 10^5 = 0.96\\ \\text{W}' },
          ],
          answer: `(a) 14 W lost, 42 % efficient. (b) $D = 0.25$; the switch loses about 1.1 W for 120 W delivered — under 1 % — with switching loss eight times the conduction loss.`,
          check: `With the diode or synchronous rectifier, inductor and capacitor losses added, such a converter typically reaches 95–97 %. Its switching loss dominates the switch's total: halving the frequency to 50 kHz would save about 0.5 W but double the inductor size. That trade is the subject of [[pe-10|loss and thermal design]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'Everywhere power is converted',
      blocks: [
        { kind: 'prose', text: `Power electronics sits between almost every source and almost every load.

- **AC to DC (rectifiers):** chargers, computer and server supplies, LED drivers, electrolysers, the input of every motor drive ([[pe-02|rectifiers]]).
- **DC to DC:** point-of-load regulators on circuit boards, battery chargers, EV 400/12 V converters, PV optimisers ([[pe-03|buck]], [[pe-04|boost]], [[pe-05|isolated]]).
- **DC to AC (inverters):** solar and battery inverters, motor drives, uninterruptible power supplies, EV traction ([[pe-06|inverters]]).
- **AC to AC:** variable-frequency drives (AC–DC–AC), soft starters, cycloconverters, the solid-state transformer.

At the largest scale: HVDC converter stations of several gigawatts, STATCOMs that inject reactive power into the grid, and the converters that connect offshore wind farms. At the smallest: the supply inside a hearing aid.

The International Energy Agency and industry estimates suggest that a large and growing share of all electricity — well over half in industrialised countries — flows through power electronics at some point. Every percentage point of converter efficiency is worth power stations.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Thinking like a power electronics engineer',
      blocks: [
        { kind: 'prose', text: `**Start from the switch states.** For every converter, draw the circuit in each switch state, write the inductor voltages and capacitor currents, and apply volt-second and charge balance. The conversion ratio, the stresses and the ripple all follow.

**Know every stress.** For each device: peak voltage (with margin for ringing), peak and RMS current, and switching energy. For each passive: ripple current, peak current (inductor saturation), voltage and temperature.

**Choose the frequency deliberately.** Higher frequency shrinks passives and speeds control; lower frequency saves switching loss. Typical ranges: tens of kilohertz for IGBT motor drives, hundreds of kilohertz for silicon MOSFET supplies, megahertz for GaN.

**Layout is a component.** Fast switching edges through parasitic inductance create voltage spikes and interference ([[elec-04|L di/dt]]). The high-current switching loop must be as small as possible.

**Expect electromagnetic interference.** A switching converter is by nature a source of high-frequency noise. Input filters, snubbers, shielding and careful grounding are part of the design, not afterthoughts, and products must pass conducted and radiated emission limits.

**Control is part of the converter.** The duty cycle must be adjusted continuously to hold the output against changes in input and load; the loop design comes in [[pe-11|converter control]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'The price of switching',
      blocks: [
        { kind: 'prose', text: `**Ripple.** The output is never perfectly smooth; some switching-frequency ripple always remains, and the filter that removes it has size and cost.

**Noise and interference.** Edges of hundreds of volts in nanoseconds radiate and conduct interference that must be filtered to meet standards — and can upset nearby sensitive circuits.

**Harmonics on the supply.** Converters draw non-sinusoidal current from the grid, which adds up across millions of devices ([[pe-09|harmonics]]).

**Complexity and reliability.** A switching converter has more parts, more failure modes and more software than a linear regulator. Capacitors and power semiconductors are the commonest failure points.

**Not always the right answer.** For very small loads, low noise (sensitive analogue or RF circuits), or small voltage differences, a linear regulator can be simpler, quieter and almost as efficient. Many systems use both: a switching converter for the bulk drop and a low-dropout linear regulator after it to clean up the last few hundred millivolts.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p1q1', type: 'mcq',
      prompt: `Why does an ideal switch dissipate no power?`,
      choices: [
        { text: `Because it has no resistance`, why: 'Zero resistance explains the on state only; in the off state the resistance is infinite.' },
        { text: `Because in each state either its voltage or its current is zero, so the product $vi$ is always zero`, correct: true, why: 'Correct. On: no voltage. Off: no current. Power is $vi$, which is zero in both.' },
        { text: `Because it switches at high frequency`, why: 'Frequency affects real switching losses; the ideal switch loses nothing at any frequency.' },
        { text: `Because power is returned by the inductor`, why: 'The inductor stores and returns energy, but the reason the switch itself loses nothing is that $vi = 0$.' },
      ],
      solution: `Dissipation in any element is $v \\times i$. An ideal switch in the on state has zero voltage across it; in the off state it carries zero current. Either way the product is zero. This is the entire basis of efficient power conversion: if devices only ever operate at the two extremes, they waste nothing, and real devices that switch quickly between them waste very little.`,
    },
    {
      id: 'p1q2', type: 'numeric',
      prompt: `A linear regulator supplies 3.3 V at 1.5 A from a 9 V supply. How much power does it dissipate, in watts?`,
      answer: 8.55, unit: 'W', tolerance: 0.01,
      solution: `$$P_{loss} = (9 - 3.3) \\times 1.5 = 8.55\\ \\text{W}$$

Efficiency is $3.3/9 = 37\\ \\%$: the regulator dissipates nearly twice the power the load uses.`,
      hint: `The regulator carries the full load current across the voltage difference.`,
    },
    {
      id: 'p1q3', type: 'numeric',
      prompt: `A switch is turned on for 3 µs in every 10 µs period, connecting a 60 V supply to a filter. What average voltage does the filter output?`,
      answer: 18, unit: 'V', tolerance: 0.01,
      solution: `$$D = \\frac{3}{10} = 0.3, \\qquad \\bar v = 0.3 \\times 60 = 18\\ \\text{V}$$

The switching frequency is 100 kHz.`,
      hint: `Average equals duty cycle times the input.`,
    },
    {
      id: 'p1q4', type: 'mcq',
      prompt: `What is the main trade-off in choosing a converter's switching frequency?`,
      choices: [
        { text: `Higher frequency gives smaller inductors and capacitors but higher switching losses`, correct: true, why: 'Correct. Energy per transition is roughly fixed, so switching loss rises with frequency, while the energy each passive must store per cycle falls.' },
        { text: `Higher frequency gives higher output voltage`, why: 'Output voltage is set by duty cycle, not frequency, in ideal converters.' },
        { text: `Lower frequency always gives higher efficiency and smaller size`, why: 'Lower frequency saves switching loss but needs larger passives.' },
        { text: `Frequency has no effect on losses`, why: 'Switching loss is proportional to frequency.' },
      ],
      solution: `Each switching transition costs a roughly fixed energy, so switching loss is proportional to frequency. Meanwhile, the inductor and capacitor must store the energy of one switching cycle; at higher frequency each cycle is shorter and the stored energy smaller, so the components shrink. Designers choose the frequency that best balances size, cost and efficiency for the devices available.`,
    },
    {
      id: 'p1q5', type: 'mcq',
      prompt: `What device did General Electric introduce commercially in 1957 that transformed power conversion?`,
      choices: [
        { text: `The mercury-arc rectifier`, why: 'Cooper Hewitt built that in 1902.' },
        { text: `The silicon controlled rectifier (thyristor)`, correct: true, why: 'Correct. A gate pulse turns it on; it stays on until its current falls to zero.' },
        { text: `The MOSFET`, why: 'The MOSFET came from Bell Labs in 1959, and power MOSFETs in the late 1970s.' },
        { text: `The IGBT`, why: 'GE introduced the IGBT in 1983.' },
      ],
      solution: `The silicon controlled rectifier, developed at GE by a team led by Gordon Hall and commercialised in 1957, was the first solid-state device able to control large power by switching. It replaced mercury-arc valves and thyratrons in rectifiers, motor drives and eventually HVDC, and started the modern field of power electronics.`,
    },
  ],

  problems: [
    {
      id: 'p1p1', level: 1,
      statement: `A 24 V battery supplies a 12 V, 50 W load. Compare the battery current and run time from a 20 Ah battery using (a) a linear regulator and (b) a switching converter of 94 % efficiency.`,
      solution: `**Load current:** $50/12 = 4.17\\ \\text{A}$.

**(a) Linear.** The battery supplies the load current: $4.17\\ \\text{A}$, i.e. $100\\ \\text{W}$ from the battery (50 W wasted).

$$t = \\frac{20\\ \\text{Ah}}{4.17\\ \\text{A}} = 4.8\\ \\text{h}$$

**(b) Switching.** Input power $= 50/0.94 = 53.2\\ \\text{W}$, so battery current $= 53.2/24 = 2.22\\ \\text{A}$.

$$t = \\frac{20}{2.22} = 9.0\\ \\text{h}$$

A switching converter draws *less current from the source than it delivers to the load* when stepping down — something no linear regulator can do. The run time almost doubles.`,
      answer: `(a) 4.17 A from the battery, 4.8 h. (b) 2.22 A, 9.0 h. Switching nearly doubles the run time.`,
    },
    {
      id: 'p1p2', level: 2,
      statement: `For the 48 V to 12 V, 10 A converter of the worked example, find the switching frequency at which conduction and switching losses in the main switch are equal. If the inductor size is roughly inversely proportional to frequency and a 30 µH inductor is needed at 100 kHz, what inductance is needed at that frequency?`,
      solution: `**Losses:** conduction 0.125 W (independent of frequency); switching $0.96\\ \\text{W}$ at 100 kHz, i.e. $9.6\\ \\text{mW}$ per kHz.

**Equal at:**

$$9.6\\times10^{-3} \\times f_{kHz} = 0.125 \\;\\Rightarrow\\; f = 13\\ \\text{kHz}$$

**Inductance** for the same ripple scales as $1/f$:

$$L = 30\\ \\mu\\text{H} \\times \\frac{100}{13} = 230\\ \\mu\\text{H}$$

**Interpretation.** At 13 kHz the switch total would be 0.25 W instead of 1.1 W — but the inductor, carrying 10 A, would need nearly eight times the inductance, and its size, copper loss and cost would rise steeply. The minimum of the *total* loss (switch plus inductor) lies somewhere in between, and depends on the inductor technology. This is why "equal losses" is a starting point for choosing frequency, not the answer. With a GaN switch of perhaps 3 ns transitions, the switching loss would be seven times lower and the balance point would move to around 100 kHz.`,
      answer: `About 13 kHz, where the inductor would need roughly 230 µH. The best total design lies between, set by inductor losses and size.`,
    },
    {
      id: 'p1p3', level: 3,
      statement: `Using only volt-second balance, derive the conversion ratio of a converter in which, during $DT_s$, the inductor is connected across the input $V_{in}$, and during $(1-D)T_s$ across the output with the polarity reversed (inductor voltage $-V_o$). This is the buck–boost converter. Interpret the result.`,
      solution: `**Volt-second balance:** the average inductor voltage over a period must be zero.

$$D V_{in} + (1 - D)(-V_o) = 0 \\;\\Rightarrow\\; V_o = \\frac{D}{1 - D}V_{in}$$

(with $V_o$ defined as the magnitude of the inverted output).

**Interpretation.**

- $D = 0.5$: $V_o = V_{in}$.
- $D < 0.5$: $V_o < V_{in}$ — it steps down.
- $D > 0.5$: $V_o > V_{in}$ — it steps up; at $D = 0.8$, $V_o = 4V_{in}$.
- The output polarity is inverted relative to the input.

**Energy picture.** Unlike the buck, the input never connects directly to the output: during the on-time all input energy goes into the inductor; during the off-time all of it goes to the output. Every joule passes through the inductor's magnetic field, so the inductor must be sized for the full power. The isolated version of this converter — with the inductor replaced by a coupled inductor (a two-winding "transformer" that stores energy) — is the **flyback**, the most common topology in low-power supplies ([[pe-05|isolated converters]]).

**The method.** This derivation used nothing but $\\langle v_L \\rangle = 0$. The same two-line argument gives the ratio of every converter in this school.`,
      answer: `$V_o = V_{in}D/(1 - D)$, inverted: step-down below $D = 0.5$, step-up above. All energy passes through the inductor; its isolated form is the flyback.`,
    },
  ],
}
