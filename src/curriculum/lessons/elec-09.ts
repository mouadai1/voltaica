import type { WrittenLesson } from './index'

export const elec09: WrittenLesson = {
  id: 'elec-09',
  sections: [
    {
      stage: 'history',
      title: 'A computer small enough to hide inside a machine',
      blocks: [
        { kind: 'prose', text: `In 1969 the Japanese calculator maker Busicom asked Intel to design a set of custom chips. **Ted Hoff**, **Federico Faggin**, **Stanley Mazor** and Busicom's **Masatoshi Shima** instead produced a general-purpose programmable processor on one chip: the **Intel 4004**, announced in November 1971, with about 2300 transistors. A processor still needed separate memory and input/output chips.

The next step put everything — processor, program memory, data memory, timers and input/output — on one chip, so that a single component could be embedded in a product. Texas Instruments' **TMS1000**, commercially available from 1974, is usually counted as the first such **microcontroller**. Intel's 8048 (1976) and **8051** (1980) set the pattern for decades; General Instrument's PIC (1975) began the family Microchip still sells; and in 2004 ARM's **Cortex-M3** started the 32-bit microcontroller line that now dominates.

The theory of turning continuous signals into numbers came earlier. In 1928 **Harry Nyquist**, studying telegraph signalling, showed how many pulses per second a channel of given bandwidth could carry. **Claude Shannon** stated the sampling theorem in its modern form in 1949: a signal containing no frequencies above $B$ is completely determined by samples taken at more than $2B$ per second. (E. T. Whittaker in 1915 and Vladimir Kotelnikov in 1933 had reached the same result.) Every digital controller, meter and relay relies on it.

Today a microcontroller costing less than a coffee runs at hundreds of megahertz, converts analogue signals a million times a second, and generates the PWM that drives a motor or an inverter.` },
      ],
    },
    {
      stage: 'need',
      title: 'Where analogue meets software',
      blocks: [
        { kind: 'prose', text: `Modern power and control equipment — drives, inverters, chargers, battery managers, protection relays, smart meters — is built around a microcontroller or DSP. It measures voltages and currents, runs a control law, and switches transistors, tens of thousands of times a second, with timing to nanoseconds.

The software is often the easy part. The hard part is the boundary: sampling at the right instants, with enough resolution, without aliasing; generating PWM edges precisely; running the control calculation within a fixed time budget every cycle; and never missing a deadline. This lesson covers the hardware on which every digital control loop in the rest of the course will run ([[pe-01|power electronics]], [[adv-01|control]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Sampling, quantising, and acting on time',
      blocks: [
        { kind: 'prose', text: `**Sampling.** An analogue-to-digital converter (ADC) measures the input at discrete instants, $f_s$ times a second. Shannon's theorem says this loses nothing *if* the signal contains nothing above $f_s/2$, the **Nyquist frequency**. Anything above it is not lost but disguised: a component at $f$ appears as one at $|f - kf_s|$ for whatever integer $k$ brings it into the band — **aliasing**.

**Quantising.** The ADC represents each sample as one of $2^N$ levels. The difference between the true value and the nearest level is **quantisation error**, at most half a step, and it behaves like a small added noise. More bits mean finer steps.

**Timers.** Hardware counters clocked from the processor's clock count up (or up and down) and compare against registers. When the count matches, a pin toggles — with no software involved, so the timing is exact. That generates **PWM**: a fixed-frequency square wave whose duty cycle is set by a compare value. Timers can also trigger the ADC at a precise point in the PWM cycle.

**Interrupts.** Instead of the program constantly checking for events, hardware can interrupt it: the timer signals "new PWM period", the ADC signals "conversion complete", and a short **interrupt service routine** runs immediately, does the control calculation, and updates the PWM compare value for the next cycle.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A strobe light and a wagon wheel',
      blocks: [
        { kind: 'prose', text: `In old films, wagon wheels sometimes appear to turn slowly backwards. The camera samples the scene 24 times a second; if the spokes advance by almost exactly one spoke spacing between frames, the eye sees them barely move, or move backwards. The film has not lost the motion; it has *misrepresented* it as a different, slower motion. That is aliasing.

The cure in sampling is the same as it would be for the camera: either sample fast enough that the spokes cannot advance more than half a spacing between frames, or blur away the fast motion before it reaches the film. In electronics, that blur is the analogue anti-aliasing filter ([[elec-06|signal conditioning]]).

Quantisation is like measuring with a ruler marked only in millimetres. Each reading is wrong by up to half a millimetre, unpredictably. Over many readings the errors look like random noise. A finer ruler (more bits) shrinks it — until other noise, from the sensor and amplifier, is larger than the ruler's marks, and more bits buy nothing.

PWM is like controlling a room's brightness by flicking a light switch very fast: on for 30 % of each instant, off for 70 %. The lamp's thermal inertia, or a motor winding's inductance, averages it. The microcontroller's timer is a metronome that flicks the switch with perfect regularity.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Inside the microcontroller',
      blocks: [
        { kind: 'prose', text: `**The ADC.** Most microcontroller ADCs are **successive-approximation (SAR)** converters. A sample-and-hold capacitor captures the input; then an internal DAC and comparator perform a binary search, one bit per clock, comparing the held voltage with fractions of the reference. A 12-bit conversion takes about 12–15 ADC clocks: around a microsecond. The input must charge the sampling capacitor (a few picofarads) through its source resistance within the short sampling window, or the result will be low — a classic error with high-impedance sources.

**Sigma-delta converters** sample a 1-bit modulator at a very high rate and filter digitally, giving 16–24 bits at lower rates: used in meters and precision sensors, and in isolated current measurement.

**The reference.** Every ADC result is a ratio to its reference voltage. A 1 % reference error is a 1 % gain error on every measurement; a noisy reference is noise on every sample.

**Effective resolution.** Real converters add their own noise and non-linearity. The **effective number of bits (ENOB)**, derived from measured signal-to-noise-and-distortion, is usually one to two bits below the nominal resolution.

**Timers and PWM.** A timer clocked at $f_{clk}$ counting to $N$ gives a PWM frequency $f_{clk}/N$ (edge-aligned) or $f_{clk}/2N$ (centre-aligned) and a duty-cycle resolution of $1/N$. Higher PWM frequency means fewer counts and coarser duty steps — a direct trade-off. Advanced timers add complementary outputs with dead time for half-bridges, fault inputs that force outputs off in hardware within nanoseconds, and ADC triggers.

**The CPU and its time budget.** At a fixed control rate, each period gives a fixed number of clock cycles. The interrupt service routine — reading the ADC, running the controller, writing the PWM — must finish well inside it, every time, including its worst case. Latency, jitter and determinism matter more than average speed.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The numbers that set a design',
      blocks: [
        { kind: 'equation',
          tex: 'f_s > 2B, \\qquad f_{alias} = |f - k f_s|',
          name: 'Sampling theorem and aliasing',
          meaning: `Sample faster than twice the highest frequency present. Any component above $f_s/2$ folds back to $|f - kf_s|$, for the integer $k$ that puts it between 0 and $f_s/2$.`,
          symbols: [
            { sym: 'f_s', desc: 'sampling rate', unit: 'Hz' },
            { sym: 'B', desc: 'highest frequency present', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: 'q = \\frac{V_{ref}}{2^N}, \\qquad e_{rms} = \\frac{q}{\\sqrt{12}}, \\qquad \\text{SNR}_{ideal} = 6.02N + 1.76\\ \\text{dB}',
          name: 'Quantisation',
          meaning: `One LSB is the reference divided by the number of codes; quantisation error is uniformly distributed over ±q/2, with RMS value $q/\\sqrt{12}$. For a full-scale sine, the ideal signal-to-noise ratio gains 6 dB per bit.`,
          symbols: [
            { sym: 'N', desc: 'number of bits', unit: '' },
            { sym: 'q', desc: 'one LSB', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: '\\text{ENOB} = \\frac{\\text{SINAD} - 1.76}{6.02}',
          name: 'Effective number of bits',
          meaning: `The resolution an ideal converter would need to match the measured signal-to-noise-and-distortion ratio.`,
          symbols: [{ sym: '\\text{SINAD}', desc: 'signal to noise and distortion', unit: 'dB' }] },
        { kind: 'equation',
          tex: 'f_{PWM} = \\frac{f_{clk}}{N}, \\qquad \\text{resolution} = \\log_2 N\\ \\text{bits}',
          name: 'PWM frequency and resolution (edge-aligned)',
          meaning: `A timer counting $N$ clocks per period. Centre-aligned (up–down) counting halves the frequency for the same count.`,
          symbols: [{ sym: 'f_{clk}', desc: 'timer clock', unit: 'Hz' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Budgeting a 20 kHz control loop',
      blocks: [
        { kind: 'example',
          title: 'ADC, PWM and CPU for an inverter controller',
          given: `A 72 MHz microcontroller with a 12-bit ADC (3.3 V reference) controls an inverter with 20 kHz edge-aligned PWM. The control interrupt runs once per PWM period and takes 1200 clock cycles. The ADC's measured SINAD is 68 dB.`,
          find: `The ADC's LSB and quantisation noise, its ideal SNR and ENOB, the PWM resolution, and the CPU load of the control loop.`,
          steps: [
            { text: `**LSB and quantisation noise:**`, tex: 'q = \\frac{3.3}{4096} = 0.806\\ \\text{mV}, \\qquad e_{rms} = \\frac{0.806}{\\sqrt{12}} = 0.233\\ \\text{mV}' },
            { text: `**Ideal SNR and actual ENOB:**`, tex: '6.02 \\times 12 + 1.76 = 74.0\\ \\text{dB}, \\qquad \\text{ENOB} = \\frac{68 - 1.76}{6.02} = 11.0\\ \\text{bits}' },
            { text: `**PWM counts and resolution:**`, tex: 'N = \\frac{72\\times10^6}{20\\times10^3} = 3600 \\;\\Rightarrow\\; \\log_2 3600 = 11.8\\ \\text{bits}' },
            { text: `**CPU load.** 3600 cycles per period are available:`, tex: '\\frac{1200}{3600} = 33\\ \\%' },
          ],
          answer: `LSB 0.806 mV with 0.23 mV RMS quantisation noise; ideal SNR 74 dB, actual ENOB 11.0 bits; 3600 counts per PWM period (11.8 bits of duty resolution); the control loop uses a third of the CPU.`,
          check: `The PWM duty resolution (1/3600 = 0.028 %) and the ADC's effective resolution (11 bits ≈ 0.05 %) are comparable — a balanced design. Raising PWM to 100 kHz would leave only 720 counts (9.5 bits) and 720 cycles per period, less than the 1200 the controller needs: the loop would not fit. Switching frequency, resolution and CPU budget are one design decision ([[pe-01|switching frequency]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Embedded measurement and control everywhere',
      blocks: [
        { kind: 'prose', text: `**Motor drives and inverters**: ADC sampling synchronised to the PWM centre, where switching noise is absent and the sampled current equals its average; field-oriented control at 10–20 kHz; hardware trip inputs for overcurrent.

**Digital power supplies**: microcontrollers with high-resolution PWM (sub-nanosecond steps) closing voltage loops at hundreds of kilohertz.

**Battery management systems**: multiplexed cell-voltage measurement, coulomb counting by integrating current, balancing control and safety logic.

**Smart meters**: sigma-delta ADCs sampling voltage and current at a few kilohertz, computing RMS, energy, harmonics and power quality continuously ([[ps-14|metering]]).

**Protection relays**: sampling CT and VT signals at 16–80 samples per cycle, computing phasors by digital Fourier filters, and deciding trips within a cycle ([[mach-08|protection]]).

**Grid-connected renewables**: phase-locked loops in software tracking grid angle, MPPT algorithms ([[ren-02|maximum power point tracking]]), and grid-code compliance logic.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Making embedded measurements trustworthy',
      blocks: [
        { kind: 'prose', text: `**Synchronise sampling to switching.** Trigger the ADC from the PWM timer at the centre of the on- or off-period, away from edges. Sampling at a random time measures switching spikes and ripple.

**Size the sampling time to the source.** The ADC's sample capacitor must charge to within half an LSB through the source impedance; a buffer amplifier or a local capacitor at the ADC pin solves it for high-impedance sources.

**Use a good reference.** Separate from the noisy digital supply, decoupled, and with its accuracy in the error budget ([[elec-08|error budgets]]).

**Filter before the ADC, then oversample.** A simple analogue filter plus sampling several times faster than needed and averaging gives more effective bits: averaging four samples adds one bit of SNR (if the noise is random).

**Design for the worst-case interrupt time.** Measure the ISR's execution time with a spare pin and an oscilloscope; keep control code free of unbounded loops and heap allocation; give the control interrupt the highest priority.

**Protect in hardware, not only in software.** Overcurrent must trip the PWM outputs within a microsecond through the timer's fault input; software is too slow and can hang.

**Watchdogs and safe states.** A hardware watchdog resets a hung processor; on reset, all PWM outputs must default to off.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What digital control cannot escape',
      blocks: [
        { kind: 'prose', text: `**Delay.** A sampled controller acts on information that is at least one sample old, plus the computation time, plus half a PWM period on average. That delay limits how fast a digital loop can be made stable ([[adv-01|control]]).

**Aliasing is permanent.** No algorithm can undo it; only analogue filtering before the ADC prevents it.

**Finite resolution.** Quantisation in the ADC and in the PWM can cause small limit cycles in control loops: the output hunts between two adjacent duty-cycle steps.

**Numerical effects.** Fixed-point arithmetic overflows and loses precision; integrators wind up; filters designed in continuous time may behave differently once discretised.

**Timing is part of correctness.** A control routine that produces the right number one cycle late is wrong. Software complexity, shared resources and interrupts make timing hard to guarantee as systems grow.

**The sampling theorem assumes band-limited signals.** Real signals with switching edges are not; the anti-aliasing filter and sampling instants make the measurement correct in practice, and the engineer must judge what "the signal" really is.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e9q1', type: 'numeric',
      prompt: `A 7 kHz tone is sampled at 10 kHz with no anti-aliasing filter. At what frequency, in kHz, does it appear in the sampled data?`,
      answer: 3, unit: 'kHz', tolerance: 0.01,
      solution: `The Nyquist frequency is 5 kHz, so 7 kHz is above it. It aliases to

$$|f - f_s| = |7 - 10| = 3\\ \\text{kHz}$$

In the sampled data it is indistinguishable from a genuine 3 kHz tone.`,
      hint: `Subtract the sampling rate and take the magnitude.`,
    },
    {
      id: 'e9q2', type: 'numeric',
      prompt: `What is the size of one LSB, in mV, for a 10-bit ADC with a 5.0 V reference?`,
      answer: 4.88, unit: 'mV', tolerance: 0.01,
      solution: `$$q = \\frac{5.0}{2^{10}} = \\frac{5.0}{1024} = 4.88\\ \\text{mV}$$`,
      hint: `Divide the reference by $2^N$.`,
    },
    {
      id: 'e9q3', type: 'numeric',
      prompt: `A timer clocked at 100 MHz generates edge-aligned PWM at 50 kHz. How many distinct duty-cycle steps are available per period?`,
      answer: 2000, unit: 'counts', tolerance: 0.001,
      solution: `$$N = \\frac{100\\times10^6}{50\\times10^3} = 2000$$

About 11 bits of duty resolution. At 500 kHz the same timer would give only 200 steps — which is why digital power supplies use special high-resolution PWM peripherals.`,
      hint: `Counts per period are timer clock divided by PWM frequency.`,
    },
    {
      id: 'e9q4', type: 'mcq',
      prompt: `Why do motor drives trigger their current ADC samples at the centre of the PWM period?`,
      choices: [
        { text: `Because the ADC is faster there`, why: 'The ADC runs at the same speed whenever it is triggered.' },
        { text: `Because that instant is furthest from switching edges (so least noisy) and, for symmetric PWM, the sampled current equals the average current over the period`, correct: true, why: 'Correct. The ripple is symmetric about the centre, so the instantaneous value there equals the average.' },
        { text: `Because the current is zero there`, why: 'The current is not zero; it is at its mean value.' },
        { text: `Because software is idle at that time`, why: 'The trigger is a hardware event, chosen for the signal, not for software.' },
      ],
      solution: `With centre-aligned PWM, the inductor current ripple is symmetric about the middle of each on- and off-interval. Sampling exactly there gives the average current over the period without any filtering delay, and it is as far as possible from the switching edges, where ringing and common-mode transients corrupt measurements. Timers trigger the ADC at that instant in hardware.`,
    },
    {
      id: 'e9q5', type: 'mcq',
      prompt: `What did the Intel 4004 of 1971 lack that a microcontroller has?`,
      choices: [
        { text: `An arithmetic unit`, why: 'It had one; it was a complete processor.' },
        { text: `On-chip program memory, data memory, timers and input/output — it needed separate chips for them`, correct: true, why: 'Correct. A microcontroller integrates processor, memory and peripherals so one chip can be embedded in a product.' },
        { text: `Transistors`, why: 'It had about 2300.' },
        { text: `The ability to run programs`, why: 'Being programmable was its whole point.' },
      ],
      solution: `The 4004 was a microprocessor: a CPU on one chip, which needed separate ROM, RAM and I/O chips to form a working system. A microcontroller puts the CPU, program and data memory, timers, ADCs and communication peripherals on a single chip, so that it can be dropped into a product as one component. TI's TMS1000, from 1974, is usually counted as the first.`,
    },
  ],

  problems: [
    {
      id: 'e9p1', level: 1,
      statement: `A power-quality meter must measure harmonics of a 50 Hz grid up to the 50th. What is the minimum sampling rate? A design uses 128 samples per cycle. What sampling rate is that, and what is the highest harmonic it can represent?`,
      solution: `**Highest frequency:** $50 \\times 50 = 2500\\ \\text{Hz}$.

**Minimum sampling rate:** $f_s > 2 \\times 2500 = 5000\\ \\text{Hz}$.

**128 samples per cycle:** $f_s = 128 \\times 50 = 6400\\ \\text{Hz}$. The Nyquist frequency is 3200 Hz, i.e. the **64th harmonic** in principle; in practice an anti-aliasing filter needs some room above 2500 Hz to roll off, so 128 samples per cycle comfortably supports harmonics to the 50th.

**Why "per cycle".** Locking the number of samples to exactly one grid cycle (adjusting $f_s$ as the grid frequency drifts) means a discrete Fourier transform over one cycle places every harmonic exactly on a frequency bin, avoiding spectral leakage. Power-quality standards (IEC 61000-4-7) specify windows synchronised to the grid in this way.`,
      answer: `At least 5 kHz. 128 samples per cycle is 6.4 kHz, with Nyquist at the 64th harmonic — adequate for the 50th with room for the anti-aliasing filter.`,
    },
    {
      id: 'e9p2', level: 2,
      statement: `A 12-bit ADC (3.3 V reference) measures a sensor through a 10 kΩ source resistance. The ADC's sample capacitor is 8 pF, and the sampling window is 0.2 µs. Will the sample settle to within half an LSB? If not, what are the fixes?`,
      solution: `**Time constant:** $\\tau = RC = 10^4 \\times 8\\times10^{-12} = 80\\ \\text{ns}$.

**Settling needed.** To settle within half an LSB of a full-scale step, the remaining error must be below $1/(2 \\times 4096) = 1/8192$:

$$t = \\tau \\ln 8192 = 80\\ \\text{ns} \\times 9.01 = 0.72\\ \\mu\\text{s}$$

**Available:** 0.2 µs, only 2.5 time constants, leaving an error of $e^{-2.5} = 8\\ \\%$ of the step — about 330 LSB in the worst case. **No.**

**Fixes.**

1. **Lengthen the sampling time** to at least 0.75 µs (most ADCs allow it), at the cost of conversion rate.
2. **Add a capacitor at the ADC pin**, much larger than 8 pF (say 10 nF), so that charge sharing with the sample capacitor disturbs it by only $8/10\\,000$, about 3 LSB — then reduce further, or let it recover between samples. Its time constant with the 10 kΩ source (100 µs) then limits the signal bandwidth to about 1.6 kHz — acceptable for slow sensors.
3. **Buffer the sensor** with an op-amp follower, whose low output impedance charges the sample capacitor quickly ([[elec-05|buffers]]).

This settling error is one of the commonest causes of mysterious, signal-dependent errors in microcontroller measurements.`,
      answer: `It needs about 0.72 µs (9 time constants of 80 ns) and has 0.2 µs: it will not settle. Lengthen the sample time, add a large capacitor at the pin, or buffer the source.`,
    },
    {
      id: 'e9p3', level: 3,
      statement: `A current controller samples at 20 kHz, computes in 25 µs and updates the PWM duty at the start of the next period; PWM itself adds on average half a period of delay. Estimate the total loop delay and the phase lag it causes at 1 kHz and 2 kHz. If the loop needs at least 45° phase margin and the plant contributes 90° of lag at crossover, what is the highest crossover frequency possible? How could the design be improved?`,
      solution: `**Delay.** Period $T_s = 50\\ \\mu\\text{s}$.

- Sampling to update: the new duty takes effect at the next period start, one full period after sampling — $50\\ \\mu\\text{s}$ (the 25 µs computation fits inside it).
- PWM: on average half a period, $25\\ \\mu\\text{s}$.

Total $T_d \\approx 75\\ \\mu\\text{s}$ (1.5 sample periods — the standard figure for this arrangement).

**Phase lag** of a pure delay: $\\phi = 360° \\times f \\times T_d$.

- At 1 kHz: $360 \\times 1000 \\times 75\\times10^{-6} = 27°$.
- At 2 kHz: $54°$.

**Crossover limit.** The plant (an inductor, behaving as an integrator) contributes 90°. With the controller's integral action designed to add little phase at crossover, the budget is $180° - 45° - 90° = 45°$ for the delay:

$$360 f_c \\times 75\\times10^{-6} = 45° \\;\\Rightarrow\\; f_c = 1.67\\ \\text{kHz}$$

So the current loop can cross over at most around 1.5 kHz — under a tenth of the 20 kHz sampling rate.

**Improvements.**

1. **Update within the same period**: sample at the PWM centre and write the new duty before the next half-period (with centre-aligned PWM and double-update), cutting the computational delay to half a period: $T_d \\approx 50\\ \\mu\\text{s}$, raising $f_c$ to 2.5 kHz.
2. **Faster computation and higher sampling/PWM frequency**, at the cost of switching losses and CPU budget (see the worked example).
3. **Predictive compensation**: predict the current one sample ahead from the model, partly cancelling the delay.

The general rule: in sampled control, the loop bandwidth is limited by the total delay, usually to $f_s/10$–$f_s/20$.`,
      answer: `About 75 µs total (1.5 periods): 27° of lag at 1 kHz, 54° at 2 kHz. With 45° left for the delay, crossover is limited to about 1.7 kHz. Update the duty within the same period, raise the sampling rate, or use predictive control.`,
    },
  ],
}
