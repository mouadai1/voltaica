import type { WrittenLesson } from './index'

export const mach08: WrittenLesson = {
  id: 'mach-08',
  sections: [
    {
      stage: 'history',
      title: 'From a fuse to a relay that thinks',
      blocks: [
        { kind: 'prose', text: `The earliest protection was a thin wire designed to melt. Edison patented a lead-wire fuse in 1880 for his lighting systems; it protected the wiring from overheating, and it is still the most reliable protective device ever made.

Machines needed more. A motor can be destroyed by a current that would never blow a fuse sized to let it start, simply by carrying 120 % of rated current for an hour. The **thermal overload relay** — a bimetallic strip heated by the motor current, bending until it opens a contact — gave a time delay that imitated the motor's own heating. It became standard in motor starters in the first decades of the twentieth century.

Large machines and transformers needed protection that could tell an internal fault from an external one. In 1904 **Charles Merz** and **Bernard Price** in England patented the **circulating-current differential** scheme: compare the current entering a piece of equipment with the current leaving it, and trip only if they differ. A fault outside the equipment passes straight through and causes no difference; a fault inside does. Differential protection is still the primary protection for every large generator, transformer and busbar.

In 1921 **Max Buchholz** patented a gas-and-oil relay for oil-filled transformers: a small chamber in the pipe to the conservator that catches gas bubbling up from slowly decomposing insulation and trips on the surge of oil from a violent internal fault. It is still fitted to almost every oil-filled power transformer.

Electromechanical relays gave way to static (transistor) relays in the 1960s–70s and to microprocessor relays from the 1980s. A modern motor protection relay runs a thermal model, measures unbalance, counts starts and records every event — but the faults it is guarding against are the same ones the fuse and the bimetal were built for.` },
      ],
    },
    {
      stage: 'need',
      title: 'What can go wrong with a machine',
      blocks: [
        { kind: 'prose', text: `Machines fail in a small number of ways, and each protective function exists to guard against one of them. Knowing which fault a device addresses is the key to setting it correctly.

**Overload** — too much mechanical load for too long. The winding overheats slowly; insulation ages ([[mach-07|thermal limits]]).

**Stall and failure to accelerate** — locked-rotor current, five to eight times rated, heating the rotor in seconds.

**Short circuit** — between phases or turns, inside the machine or in its cable. Huge current, arcing, fire.

**Earth fault** — insulation breakdown to the frame. Shock hazard and, if not cleared, a route to a phase-to-phase fault.

**Loss of a phase and unbalance** — a negative-sequence field that heats the rotor ([[mach-04|unbalanced supplies]]).

**Abnormal supply** — undervoltage (torque falls with $V^2$, current rises), overvoltage and overfluxing.

**Generator-specific** — loss of excitation, reverse power (motoring), loss of synchronism ([[mach-06|synchronous machines]]).

**Transformer-specific** — internal winding faults, overheating, overfluxing, and incipient insulation breakdown.

The engineering requirement is to clear every real fault fast enough to limit damage, while never tripping on the normal events that look similar: starting current, transformer inrush, external faults that the machine merely feeds.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Three ideas that underlie every protective device',
      blocks: [
        { kind: 'prose', text: `**Magnitude and time.** A normal starting current lasts seconds; a short circuit draws a larger current indefinitely; an overload draws a modest excess for a long time. An *inverse-time* characteristic — the higher the current, the faster the trip — separates them. Fuses and overcurrent relays use it; so does the bimetal.

**Thermal replica.** What actually damages a winding is temperature. A device that integrates heating (current squared over time) and cooling, with the machine's own time constant, can let a cold machine carry an overload that a hot one cannot. The bimetal did this approximately; modern relays do it with a thermal model.

**Comparison (unit protection).** Rather than guessing from the magnitude of current alone, compare currents at the boundaries of a zone — in and out of a transformer, start and end of a winding. Equal means healthy, however large; different means a fault inside. Merz and Price's differential principle protects exactly its own zone, can be very fast, and needs no coordination with other devices.

**Sequence components.** Any set of unbalanced three-phase currents can be resolved into positive, negative and zero sequence ([[circ-16|three-phase circuits]]). Negative sequence measures unbalance; zero sequence measures earth faults. Protection relays compute them continuously.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Guards that know what to ignore',
      blocks: [
        { kind: 'prose', text: `Good protection is as much about what it must *not* respond to as what it must.

A motor starting draws six times rated current. A short circuit at its terminals might draw ten or twenty times. An overload might draw 1.3 times. A protection that tripped at "more than rated current" would never let the motor start; one that tripped only at "more than starting current" would let it burn on overload. So the motor gets *two* functions: an instantaneous trip set above the starting current (for short circuits) and a thermal function that tolerates the brief starting current but not a sustained overload.

A transformer being switched on can draw ten times rated current for a moment as its core saturates. To a differential relay that looks exactly like an internal fault — current in on one side, nothing out of the other. But inrush current is badly distorted, rich in second harmonic, while fault current is nearly sinusoidal. So the relay measures the second harmonic and holds off when it is high.

A heavy fault *outside* a transformer drives large currents through both sides. Small errors in the current transformers, magnified by the large current, appear as a false difference. So the relay's threshold rises with the through-current — it is *biased* — and becomes less sensitive exactly when CT errors are largest.

Each refinement is a way of telling apart two events that look similar but have different physics.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Starting, switching and sensing',
      blocks: [
        { kind: 'prose', text: `**Starters.** At standstill an induction motor is a transformer with a shorted secondary ([[mach-03|induction motor]]). Starting methods reduce the voltage at the motor terminals, cutting current in proportion to voltage and torque in proportion to its square:

- *Direct-on-line*: full voltage, full starting current and torque.
- *Star–delta*: winding in star for starting, $1/\\sqrt3$ of the voltage per phase; line current and torque both fall to one third.
- *Autotransformer*: a tapped autotransformer at, say, 50, 65 or 80 % voltage; motor current falls by the tap ratio, line current and torque by its square.
- *Soft starter*: thyristors in each phase chop the voltage, ramping it up smoothly.
- *Variable-frequency drive*: starts at low frequency and low voltage, giving rated torque at rated current from standstill.

**Contactors and breakers.** A contactor is a switch designed to make and break *load* currents — including motor starting current — millions of times. A circuit breaker or fuse is designed to interrupt *fault* currents, perhaps a few times in its life. They are coordinated so that the contactor never has to break a current larger than it can.

**Current transformers.** Protection relays see the power circuit through CTs ([[em-04|current transformers]]). Under heavy fault current, a CT can saturate, especially if the fault current contains a DC offset, and its secondary current then collapses for part of each cycle. CT saturation is the main source of false differential current on external faults.

**Gas in oil.** An overheating spot or a small arc inside a transformer decomposes oil and paper, releasing gases — hydrogen, methane, acetylene. They bubble up to the Buchholz relay, which alarms on slow accumulation and trips on a sudden oil surge. Dissolved-gas analysis of oil samples detects incipient faults months before they become failures.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Characteristics and settings',
      blocks: [
        { kind: 'equation',
          tex: 't = \\frac{k}{\\left(I/I_s\\right)^{\\alpha} - 1}\\, T_m',
          name: 'Inverse-time overcurrent (IEC 60255)',
          meaning: `Trip time falls as current rises above the setting $I_s$. Standard curves use $k = 0.14$, $\\alpha = 0.02$ (standard inverse), $k = 13.5$, $\\alpha = 1$ (very inverse) or $k = 80$, $\\alpha = 2$ (extremely inverse, closest to fuse and thermal behaviour). $T_m$ is the time multiplier used to grade relays against each other.`,
          symbols: [
            { sym: 'I_s', desc: 'current setting', unit: 'A' },
            { sym: 'T_m', desc: 'time multiplier setting', unit: '' },
          ] },
        { kind: 'equation',
          tex: 'I_d = |\\bar I_1 + \\bar I_2|, \\quad I_b = \\tfrac12\\left(|\\bar I_1| + |\\bar I_2|\\right), \\quad \\text{trip if } I_d > I_{d,\\min} + k_b I_b',
          name: 'Biased differential protection',
          meaning: `Currents at the zone boundaries, measured into the zone and scaled to a common base, sum to zero for a healthy unit. The threshold rises with the through (bias) current to tolerate CT errors and tap-changer mismatch; typical slopes are 20–40 %.`,
          symbols: [
            { sym: 'I_d', desc: 'differential current', unit: 'A or pu' },
            { sym: 'I_b', desc: 'bias (restraint) current', unit: 'A or pu' },
            { sym: 'k_b', desc: 'bias slope', unit: '' },
          ] },
        { kind: 'equation',
          tex: 'I_{line} = x^2 I_{DOL}, \\qquad T_{start} = x^2 T_{DOL}',
          name: 'Reduced-voltage starting',
          meaning: `At a voltage fraction $x$ applied by an autotransformer, motor current falls by $x$, but line current falls by $x^2$ because the autotransformer itself transforms the current. Torque falls by $x^2$. Star–delta is the case $x = 1/\\sqrt3$.`,
          symbols: [{ sym: 'x', desc: 'fraction of rated voltage at the motor', unit: '' }] },
        { kind: 'table', caption: 'Common protection functions (ANSI device numbers)', head: ['No.', 'Function', 'Guards against'], rows: [
          ['49', 'Thermal overload', 'winding overheating from sustained overload'],
          ['50 / 51', 'Instantaneous / time overcurrent', 'short circuits; graded backup'],
          ['50N / 51N', 'Earth-fault overcurrent', 'insulation failure to earth'],
          ['46', 'Negative sequence / unbalance', 'phase loss, unbalanced supply heating the rotor'],
          ['27 / 59', 'Under / over voltage', 'stalling on low voltage; insulation stress'],
          ['87', 'Differential', 'internal faults in generators, transformers, large motors, busbars'],
          ['40', 'Loss of field', 'generator excitation failure'],
          ['32', 'Reverse power', 'generator motoring after turbine trip'],
          ['24', 'Volts per hertz', 'overfluxing of transformers and generators'],
          ['63', 'Buchholz / gas', 'incipient and violent internal transformer faults'],
        ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Setting a transformer differential',
      blocks: [
        { kind: 'example',
          title: 'Matching the currents on both sides',
          given: `A $20\\ \\text{MVA}$, $33/11\\ \\text{kV}$ transformer is protected by a numerical differential relay. Current transformers are $400/1\\ \\text{A}$ on the 33 kV side and $1200/1\\ \\text{A}$ on the 11 kV side. The relay corrects internally for the 30° phase shift of the vector group.`,
          find: `The full-load primary and secondary currents on each side, and the differential current at full load.`,
          steps: [
            { text: `**Full-load currents:**`, tex: 'I_{33} = \\frac{20\\times10^6}{\\sqrt3 \\times 33\\,000} = 349.9\\ \\text{A}, \\qquad I_{11} = \\frac{20\\times10^6}{\\sqrt3 \\times 11\\,000} = 1049.7\\ \\text{A}' },
            { text: `**CT secondary currents:**`, tex: 'i_{33} = \\frac{349.9}{400} = 0.875\\ \\text{A}, \\qquad i_{11} = \\frac{1049.7}{1200} = 0.875\\ \\text{A}' },
            { text: `**Differential at full load.** Both sides give 0.875 A, so after phase correction they cancel:`, tex: 'I_d = |0.875 - 0.875| = 0' },
          ],
          answer: `Full-load currents 350 A and 1050 A; CT secondaries 0.875 A on both sides; differential current zero.`,
          check: `The CT ratios were chosen so that $400/1200$ equals the voltage ratio $11/33$, making the secondaries equal. When CTs cannot be matched this well, numerical relays apply ratio-correction factors in software; older electromechanical schemes needed interposing CTs.` },
        { kind: 'example',
          title: 'Reduced-voltage starting',
          given: `A motor draws $600\\ \\text{A}$ and develops 150 % of rated torque when started direct on line.`,
          find: `Line current and starting torque with star–delta starting and with a 65 % autotransformer tap.`,
          steps: [
            { text: `**Star–delta**, $x = 1/\\sqrt3$, $x^2 = 1/3$:`, tex: 'I = 600/3 = 200\\ \\text{A}, \\qquad T = 150/3 = 50\\ \\%' },
            { text: `**Autotransformer at 65 %**, $x^2 = 0.4225$:`, tex: 'I = 0.4225 \\times 600 = 254\\ \\text{A}, \\qquad T = 0.4225 \\times 150 = 63\\ \\%' },
          ],
          answer: `Star–delta: 200 A, 50 % torque. Autotransformer at 65 %: 254 A, 63 % torque.`,
          check: `Both methods trade starting torque for current in exactly the same proportion — there is no free lunch in reduced-voltage starting. Only a variable-frequency drive breaks the trade, by starting at low frequency where the motor operates near its normal slip.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Protection in practice',
      blocks: [
        { kind: 'prose', text: `**Low-voltage motors** (up to a few hundred kW): a motor-starter combination of short-circuit protection (fuses or a motor-protection circuit breaker), a contactor, and a thermal overload relay or electronic equivalent. IEC 60947-4-1 classes overload relays by trip time at 7.2 times setting current: class 10 trips within 10 seconds, class 20 within 20, class 30 within 30 — chosen to match how long the motor takes to start its load.

**Medium-voltage motors** (above a few hundred kW): a multifunction relay providing thermal model, overcurrent, earth fault, unbalance, locked rotor, start counting and undervoltage; differential protection for the largest.

**Generators**: differential, loss of field, reverse power, negative sequence, overfluxing, stator earth fault (often 100 % coverage using third-harmonic or injection methods), out-of-step, over/under frequency.

**Power transformers**: biased differential with harmonic restraint, Buchholz and pressure relief, winding and oil temperature, overcurrent and restricted earth fault as backup, overfluxing for generator transformers.

**Coordination studies.** Across a whole installation, devices are graded so that the one nearest the fault trips first and upstream devices act only as backup. Time–current curves for fuses, breakers and relays are plotted together and checked against motor starting curves and cable damage curves.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Setting and maintaining protection',
      blocks: [
        { kind: 'prose', text: `**Set from the machine's data, not from guesswork.** Thermal settings come from the motor's full-load current, service factor, time constant and permitted locked-rotor time; instantaneous settings must clear the asymmetric starting current peak with margin (commonly 1.5–2 times the locked-rotor current) but stay below the minimum short-circuit current.

**Check the start against the protection.** Plot the motor's starting current–time curve against the overload and overcurrent curves. The starting curve must lie below and to the left of every trip curve, with margin for low supply voltage, which prolongs the start.

**Coordinate the contactor with the short-circuit device.** Under IEC 60947-4-1, *type 1* coordination allows the starter to be damaged by a short circuit provided it is safe; *type 2* requires it to remain usable (contact welding may be accepted if easily separated). Specify which.

**Test CTs as well as relays.** Ratio, polarity and saturation (knee-point voltage) must be verified at commissioning. A reversed CT turns a differential relay into a device that trips for every external fault.

**Test periodically.** Electromechanical relays drift; numerical ones self-monitor but their settings, CT circuits and trip wiring still need proving. Many failures to trip are wiring faults, not relay faults.

**Do not defeat protection to keep running.** A motor that keeps tripping on overload is telling you something about the load, the supply or the motor. Raising the setting to stop the nuisance trips moves the failure from the relay to the winding.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What protection cannot do',
      blocks: [
        { kind: 'prose', text: `**Protection limits damage; it does not prevent faults.** By the time a relay sees fault current, the insulation has already failed. Condition monitoring — partial discharge, dissolved gas, vibration, thermography, current-signature analysis — is how incipient faults are found before they happen.

**Current-based thermal models are only models.** Blocked ventilation, high ambient, an inverter supply at low speed or a failed cooling fan raise winding temperature without raising current. Embedded temperature detectors (RTDs, thermistors) in the windings protect against causes the current cannot see.

**Sensitivity versus security.** Every setting trades the risk of failing to trip against the risk of tripping unnecessarily. The near-neutral end of a generator winding produces little fault current for an earth fault there, and simple schemes do not cover it — hence the special 100 % stator earth-fault schemes.

**CTs saturate.** Heavy faults with DC offset can saturate CTs within a cycle, distorting what the relay sees. Settings and relay algorithms must tolerate it.

**Inverter-fed machines change the picture.** A drive limits fault current electronically, so the machine-side faults it feeds may never reach overcurrent thresholds; the drive itself must provide much of the protection.

**Protection systems can fail.** Hence backup protection, often on separate CTs and trip circuits, and breaker-failure schemes that trip upstream breakers if a breaker does not open.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm8q1', type: 'mcq',
      prompt: `Why does a motor need both an instantaneous overcurrent function and a thermal overload function?`,
      choices: [
        { text: `For redundancy: each does the same job`, why: 'They respond to very different conditions and are set very differently.' },
        { text: `The instantaneous function clears short circuits, set above starting current; the thermal function tolerates brief starting current but trips on sustained moderate overload`, correct: true, why: 'Correct. No single current threshold can both allow a start and catch a 20 % overload.' },
        { text: `The thermal function is only for cold weather`, why: 'Thermal overload protection is always active.' },
        { text: `The instantaneous function protects the supply, not the motor`, why: 'It protects both, but its main role is clearing short circuits fast.' },
      ],
      solution: `A motor's starting current is typically six times rated, lasting seconds. A short circuit may be ten to twenty times rated. A damaging overload may be only 1.2–1.5 times rated, lasting tens of minutes.

An instantaneous element set above the starting current clears short circuits in a few cycles without tripping on starts. A thermal element, modelling the winding's temperature, ignores the brief start but trips on a sustained overload long before insulation is damaged. Together they cover the range; neither alone can.`,
    },
    {
      id: 'm8q2', type: 'numeric',
      prompt: `A transformer differential relay sees CT secondary currents of $0.95\\ \\text{A}$ flowing in and $0.80\\ \\text{A}$ flowing out (after ratio and phase correction). What is the differential current, in amperes?`,
      answer: 0.15, unit: 'A', tolerance: 0.02,
      solution: `$$I_d = |0.95 - 0.80| = 0.15\\ \\text{A}$$

Whether that trips depends on the bias: with $I_b = (0.95 + 0.80)/2 = 0.875\\ \\text{A}$, a relay with a 0.2 A minimum and 30 % slope would need $0.2 + 0.3 \\times 0.875 = 0.46\\ \\text{A}$ to operate — so 0.15 A, perhaps from tap-changer position, does not trip it.`,
      hint: `Differential current is the magnitude of the difference between what goes in and what comes out.`,
    },
    {
      id: 'm8q3', type: 'numeric',
      prompt: `A motor draws $600\\ \\text{A}$ when started direct on line. What line current does it draw when started through an autotransformer on its 65 % tap?`,
      answer: 253.5, unit: 'A', tolerance: 0.01,
      solution: `The motor current falls by the voltage ratio $x = 0.65$, and the autotransformer reduces the line current by $x$ again:

$$I_{line} = x^2 I_{DOL} = 0.4225 \\times 600 = 253.5\\ \\text{A}$$

Starting torque falls by the same factor, to 42.25 % of its direct-on-line value.`,
      hint: `Line current scales with the square of the tap ratio.`,
    },
    {
      id: 'm8q4', type: 'mcq',
      prompt: `When a power transformer is energised, its differential relay sees a large current on one side only. What stops it tripping?`,
      choices: [
        { text: `The relay is switched off during energisation`, why: 'That would leave the transformer unprotected at the moment a fault is most likely to be switched on.' },
        { text: `Harmonic restraint: magnetising inrush is rich in second harmonic, so the relay blocks when the second-harmonic content is high`, correct: true, why: 'Correct. Inrush is a saturated, asymmetric magnetising current; internal fault current is close to sinusoidal.' },
        { text: `Inrush current is too small to be seen`, why: 'Inrush can reach several times rated current.' },
        { text: `The Buchholz relay compensates for it`, why: 'Buchholz responds to gas and oil surges, not to inrush current.' },
      ],
      solution: `Energising a transformer can drive its core into saturation, especially with residual flux and an unfavourable switching instant ([[em-04|energisation]]). The magnetising current then appears as large, one-sided pulses — flowing into the energised winding with nothing coming out of the other. To a differential relay that is indistinguishable from an internal fault by magnitude.

But the pulses are highly distorted, typically with second harmonic 15–60 % of the fundamental, whereas fault current is nearly sinusoidal. The relay measures the second-harmonic ratio and restrains while it exceeds a setting, commonly about 15 %.`,
    },
    {
      id: 'm8q5', type: 'mcq',
      prompt: `What principle did Merz and Price patent in 1904?`,
      choices: [
        { text: `The fuse`, why: 'Fuses had been patented by Edison in 1880.' },
        { text: `Differential protection: compare the currents entering and leaving a protected zone, and trip only if they differ`, correct: true, why: 'Correct. External faults pass through and cancel; internal faults produce a difference.' },
        { text: `The gas relay for transformers`, why: 'That is Buchholz’s relay of 1921.' },
        { text: `Star–delta starting`, why: 'Starting methods are not protection principles.' },
      ],
      solution: `Merz and Price's circulating-current scheme connects CTs at both ends of a protected zone so that, for a healthy zone, their secondary currents circulate between them and none flows through the relay. A fault inside the zone breaks the balance and the difference operates the relay.

Its great virtue is selectivity: it responds only to faults in its own zone, however large the through-current from external faults, so it can be fast and needs no time grading against other relays. It remains the main protection for generators, transformers, busbars and many cables.`,
    },
  ],

  problems: [
    {
      id: 'm8p1', level: 1,
      statement: `A motor's rated current is $100\\ \\text{A}$ and its direct-on-line starting current is $6.5$ times rated. A class 10 thermal overload relay is set at 100 A. Starting direct on line takes 6 seconds. Will the relay allow the start? What if the start took 14 seconds?`,
      solution: `**Starting current:** $6.5 \\times 100 = 650\\ \\text{A}$.

A class 10 relay trips within 10 seconds (in practice between 4 and 10 s per IEC 60947-4-1) at 7.2 times its setting, from cold. At 6.5 times, slightly less current, the trip time is a little longer — roughly 5 to 12 seconds depending on the device.

**A 6-second start** is likely to be allowed from cold, but with little margin; a warm motor or a low supply voltage (which prolongs the start) could cause a nuisance trip. The manufacturer's actual curve must be checked.

**A 14-second start** exceeds the class 10 range. The relay will trip before the motor reaches speed. A class 20 or 30 relay is needed — *provided the motor itself is rated to withstand a 14-second start*: its permitted locked-rotor time, from the manufacturer, must exceed the starting time with margin. If it does not, the answer is a different starting method or a larger motor, not a slower relay.`,
      answer: `A 6 s start is probably allowed by class 10 but with little margin. A 14 s start needs class 20 or 30 — and only if the motor's locked-rotor time allows it.`,
    },
    {
      id: 'm8p2', level: 2,
      statement: `A conveyor needs at least 30 % of rated torque to break away. Its motor gives 150 % of rated torque and $6\\times$ rated current direct on line. The supply limits starting current to 3 times rated. Which of star–delta and an autotransformer with taps at 50, 65 and 80 % can be used? Which would you choose?`,
      solution: `With voltage fraction $x$, starting torque is $150x^2$ % and line current $6x^2$ times rated.

**Star–delta**, $x^2 = 1/3$: torque 50 %, current 2.0 × rated. Meets both limits.

**Autotransformer:**
- 50 % tap, $x^2 = 0.25$: torque 37.5 %, current 1.5 ×. Meets both, with the smallest current but the least torque margin.
- 65 % tap, $x^2 = 0.4225$: torque 63 %, current 2.5 ×. Meets both.
- 80 % tap, $x^2 = 0.64$: torque 96 %, current 3.84 ×. Exceeds the current limit.

**Choice.** Several options work. The 65 % tap gives the most torque margin within the current limit — useful if the conveyor may have to start loaded or on a low voltage day, since torque falls with the square of supply voltage. Star–delta is cheaper and also adequate, but the transition from star to delta produces a current and torque transient that can jerk a belt. A soft starter or drive would give a smoother start than either, at higher cost.`,
      answer: `Star–delta (50 % torque, 2.0×) and the 50 % and 65 % autotransformer taps all work; 80 % exceeds the current limit. The 65 % tap gives the best torque margin (63 %, 2.5×).`,
    },
    {
      id: 'm8p3', level: 3,
      statement: `The 20 MVA, 33/11 kV transformer of the worked example has an on-load tap changer covering ±10 % on the 33 kV side. Its differential relay has a minimum operating current of 0.2 per unit and a bias slope of 30 %.

(a) At full load with the tap changer at its extreme (+10 % HV turns), find the differential and bias currents in per unit. Will the relay trip?
(b) For an external fault passing 10 times rated current through the transformer, with the same tap position and an extra 5 % CT error, will it trip?
(c) Explain why the bias characteristic exists, and why a separate restraint is needed for energisation.`,
      solution: `Work in per unit of the matched full-load CT current (0.875 A = 1.0 pu).

**(a) Tap at +10 %.** For the same LV current, the HV current falls by 1.1: $1.0/1.1 = 0.909$ pu.

$$I_d = 1.0 - 0.909 = 0.091\\ \\text{pu}, \\qquad I_b = \\tfrac12(1.0 + 0.909) = 0.955\\ \\text{pu}$$

Threshold: $0.2 + 0.3 \\times 0.955 = 0.486\\ \\text{pu}$. The relay does **not** trip.

**(b) External fault at 10 pu.** Tap mismatch gives HV $= 10/1.1 = 9.09$ pu; add a 5 % CT error in the unfavourable direction, $9.09 \\times 0.95 = 8.64$ pu.

$$I_d = 10 - 8.64 = 1.36\\ \\text{pu}, \\qquad I_b = \\tfrac12(10 + 8.64) = 9.32\\ \\text{pu}$$

Threshold: $0.2 + 0.3 \\times 9.32 = 3.0\\ \\text{pu}$. Still no trip, by a comfortable margin.

**(c) Why bias.** Without bias, a fixed threshold of 0.2 pu would be exceeded in (a) only marginally — but in (b) the false differential of 1.36 pu would trip the transformer for a fault it was merely feeding, blacking out everything it supplies. The false differential from tap position and CT error is proportional to through-current, so the threshold must be too. The bias slope keeps the relay sensitive at low current, where a real internal fault might be small, and secure at high current, where errors are large. Many relays add a second, steeper slope above a few per unit for CT saturation.

**Energisation** is different: inrush current flows in one winding only, so the bias current is just half the inrush and the differential is all of it. The bias cannot help — differential is always twice bias, a ratio of 2, far above any slope. Only the *waveform* distinguishes inrush from a fault, which is why second-harmonic restraint is a separate function. Some relays also use fifth-harmonic restraint against overfluxing, which produces a similarly distorted magnetising current.`,
      answer: `(a) $I_d = 0.091$ pu against a threshold of 0.49 pu: stable. (b) $I_d = 1.36$ pu against 3.0 pu: stable. (c) Bias makes the threshold grow with through-current, matching errors that grow with it; inrush needs harmonic restraint because its differential-to-bias ratio is 2 regardless.`,
    },
  ],
}
