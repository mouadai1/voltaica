import type { WrittenLesson } from './index'

export const pq03: WrittenLesson = {
  id: 'pq-03',
  sections: [
    {
      stage: 'history',
      title: 'Estimating what cannot be seen directly',
      blocks: [
        { kind: 'prose', text: `**Joseph Fourier** claimed in 1807 that any periodic function could be written as a sum of sines; the claim, made rigorous by Dirichlet, became the basis of harmonic analysis. Computing it numerically was slow until **James Cooley and John Tukey** published the **fast Fourier transform** in 1965 (Gauss had found a similar method in 1805, unpublished). Digital relays from the 1970s–80s estimated fundamental phasors with short **DFT** windows; Phadke and Thorp's PMUs did so with GPS-synchronised sampling ([[ps-14|PMUs]]).

The DFT assumes the signal is periodic in its window — and real power signals are not, when frequency drifts or disturbances begin. **Fredric Harris's** 1978 paper on windows for harmonic analysis catalogued the trade-offs between leakage and resolution. **Dennis Gabor** (1946) introduced short-time analysis; **wavelets** (Morlet, Grossmann, Daubechies, Mallat in the 1980s) and the **S-transform** (Stockwell, 1996) gave time–frequency tools widely applied to power-quality disturbances in the 1990s and 2000s.

Control theory supplied the other half. **Phase-locked loops**, invented by Henri de Bellescize in 1932 for radio, became essential in grid converters. **Luenberger observers** and **Kalman filters** ([[adv-02|state space]]) were adapted from the 1980s to estimate amplitudes, phases and harmonics as states, tracking them sample by sample.` },
      ],
    },
    {
      stage: 'need',
      title: 'B1: from samples to quantities',
      blocks: [
        { kind: 'prose', text: `The first block of the diagnostic chain turns raw samples into the quantities every later block uses: RMS values, fundamental phasors (magnitude, phase), frequency and its rate of change, harmonic and interharmonic components, sequence components, and their changes over time ([[pq-01|the chain]]).

Every estimator trades **speed** (how quickly it responds to a change) against **accuracy** (how well it rejects noise, harmonics and frequency deviation). A protection-grade detector needs an estimate within a cycle; a compliance measurement can average over 200 ms or 10 minutes ([[pq-02|measurement]]). Choosing an estimator means choosing which errors you accept, and knowing what they look like downstream.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The estimator toolbox',
      blocks: [
        { kind: 'prose', text: `**DFT / FFT.** Over a window of $N$ samples, $X_k = \\frac{2}{N}\\sum x_n e^{-j2\\pi kn/N}$ gives the phasor at frequency $k/T_w$. Exact for stationary signals whose components fall on bins; with **leakage** when they do not (frequency deviation, interharmonics, transients inside the window). A one-cycle window responds in one cycle; a 10-cycle window resolves 5 Hz.

**Windows** (Hann, Blackman…) reduce leakage at the cost of wider main lobes; synchronised sampling avoids it at nominal-component frequencies.

**Time–frequency methods.** Short-time Fourier transform (fixed resolution), wavelets (fine time resolution at high frequency, fine frequency resolution at low), S-transform — localise transients and changes in time.

**Least squares.** Fit a model $x(t) = \\sum_h a_h\\cos(h\\omega t) + b_h\\sin(h\\omega t)$ (plus DC decay for fault currents) to a window; flexible windows, explicit noise handling, but needs a known or estimated frequency.

**Phase-locked loops.** Track phase and frequency with a feedback loop (SRF-PLL in the dq frame for three-phase systems); fast, simple, sensitive to unbalance and harmonics unless filtered (e.g. decoupled or SOGI-based PLLs).

**Observers and Kalman filters.** Model the signal as a state-space oscillator (a pair of states per harmonic rotating at its frequency) and estimate states recursively from measurements; the Kalman gain balances model trust and measurement noise. **Extended Kalman filters** also estimate frequency. Adaptive (time-varying noise) versions follow sudden changes.

**Sequence and space-vector transforms:** Fortescue for unbalance ([[ps-07|symmetrical components]]); Clarke and Park transforms to obtain dq quantities that are constant in balanced steady state.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A window on a moving world',
      blocks: [
        { kind: 'prose', text: `An estimator looks at the signal through a window. A long window sees clearly but only what has been steady for a while: like a long-exposure photograph, it blurs anything that moves. A short window freezes motion but is grainy (noisy) and can only tell coarse frequencies apart.

The DFT's window also assumes the scene repeats exactly at its edges. If the fundamental is 49.5 Hz instead of 50, one 20 ms window holds 0.99 of a cycle; the edges do not match, and the estimate wobbles slightly as the start phase moves.

Recursive estimators — PLLs, Kalman filters — do not use a fixed window; they carry a running belief and nudge it with each new sample. Their "window" is their bandwidth: fast filters follow changes quickly and pass more noise; slow ones are smooth and lag. Every estimator is a filter, whether or not it says so.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Errors, latency and what they do downstream',
      blocks: [
        { kind: 'prose', text: `**Leakage under frequency deviation.** With a fixed one-cycle window, a fundamental at 49.5 Hz gives a magnitude estimate oscillating by about ±0.5 % at twice the frequency (from the negative-frequency image), and a phasor rotating by $360° \\times 0.5 \\times 0.02 = 3.6°$ per cycle — which is how DFT-based frequency estimators work.

**Transients inside the window.** When a dip starts inside a window, the estimate is a blend of before and after for one window length: an unavoidable delay (and, for RMS, the smearing seen in [[pq-02|the dip bench]]).

**DC offsets in fault currents** distort DFT phasors unless removed (mimic filters, least squares with an exponential term).

**PLL dynamics.** A phase jump of 30° makes a PLL ring for a few cycles; its bandwidth sets how fast it re-locks. Grid-connected converters inherit these dynamics, so the estimator is part of the system being diagnosed ([[pq-10|compound events]]).

**Noise.** Quantisation and measurement noise propagate through estimators; averaging over $N$ samples reduces noise standard deviation by about $\\sqrt N$, at the cost of latency.

**Downstream effects.** A detector's threshold must exceed the estimator's error envelope; a classifier trained on one estimator's outputs may fail on another's ([[pq-09|interfaces]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Estimator relations',
      blocks: [
        { kind: 'equation',
          tex: '\\hat X_1 = \\frac{2}{N}\\sum_{n=0}^{N-1} x_n e^{-j2\\pi n/N}',
          name: 'One-cycle DFT phasor estimate',
          meaning: `Peak-amplitude phasor of the fundamental from $N$ samples per cycle; divide by √2 for RMS.`,
          symbols: [{ sym: 'N', desc: 'samples per cycle', unit: '—' }] },
        { kind: 'equation',
          tex: '\\Delta\\phi_{cycle} = 360°\\,\\frac{\\Delta f}{f_0}, \\qquad \\hat f = f_0 + \\frac{f_0}{360°}\\,\\Delta\\phi_{cycle}',
          name: 'Phasor rotation and frequency estimate',
          meaning: `A frequency offset rotates successive one-cycle phasors by a fixed angle.`,
          symbols: [{ sym: '\\Delta f', desc: 'frequency deviation', unit: 'Hz' }] },
        { kind: 'equation',
          tex: '\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix}_{k+1} = \\begin{bmatrix} \\cos\\omega T & -\\sin\\omega T \\\\ \\sin\\omega T & \\cos\\omega T \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix}_k, \\qquad y_k = x_{1,k} + v_k',
          name: 'Oscillator state model for Kalman estimation',
          meaning: `One rotating state pair per frequency component; amplitude $\\sqrt{x_1^2 + x_2^2}$, phase $\\arctan(x_2/x_1)$.`,
          symbols: [{ sym: 'T', desc: 'sample period', unit: 's' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A DFT when the frequency drifts',
      blocks: [
        { kind: 'example',
          title: 'Leakage and phase rotation',
          given: `A 1 pu RMS fundamental sampled at 128 samples per cycle (6.4 kHz) and estimated with a fixed 20 ms one-cycle DFT tuned to 50 Hz. The actual frequency is 49.5 Hz, then 49 Hz. Separately, a 10-cycle (200 ms) FFT of a 49.8 Hz signal.`,
          find: `The range of magnitude estimates over all start phases; the phase rotation per cycle; the leakage into the 45 and 55 Hz bins of the 10-cycle FFT.`,
          steps: [
            { text: `**At 49.5 Hz:** magnitude estimates range from **0.995 to 1.005 pu** as the start phase varies (±0.5 %).` },
            { text: `**At 49 Hz:** **0.989 to 1.009 pu** (about ±1 %).` },
            { text: `**Phase rotation** at 49.5 Hz:`, tex: '360° \\times \\frac{-0.5}{50} = -3.6°\\ \\text{per cycle}' },
            { text: `**10-cycle FFT at 49.8 Hz** (window 9.96 cycles): 50 Hz bin reads 0.9955 pu; 45 Hz bin **0.044 pu**, 55 Hz bin **0.037 pu** — spurious "interharmonics" of about 4 %.` },
          ],
          answer: `A fixed one-cycle DFT tolerates small deviations (±0.5 % magnitude ripple at 0.5 Hz off), and the steady 3.6°/cycle phasor rotation reveals the frequency. An unsynchronised 10-cycle FFT at 49.8 Hz reports about 4 % spurious components in neighbouring bins — enough to look like real interharmonics if not handled by synchronisation and grouping.`,
          check: `These figures are from direct numerical evaluation. They show why compliance measurements synchronise their windows ([[pq-02|IEC 61000-4-7]]) and why a classifier fed raw FFT bins from unsynchronised windows can learn spurious patterns tied to frequency drift.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Estimators in the field',
      blocks: [
        { kind: 'prose', text: `**Relays and PMUs:** one-cycle or shorter DFT phasors, with frequency tracking and DC-offset removal ([[ps-08|protection]]).

**PQ analysers:** synchronised 10-cycle FFTs with grouping for harmonics; half-cycle RMS for events ([[pq-02|measurement]]).

**Grid converters:** PLLs and sequence extraction for synchronisation and control; Kalman or SOGI estimators for harmonic compensation ([[pq-08|active filters]]).

**Fault diagnosis research:** wavelet and S-transform features, Kalman/DFT hybrids estimating fundamental and harmonics in real time for microgrid fault detection ([[pq-05|classifiers]]).

**Battery and machine monitoring:** observers estimating unmeasured states ([[ren-06|batteries]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Choosing an estimator',
      blocks: [
        { kind: 'prose', text: `**Start from the latency and accuracy needed** downstream (protection: < 1 cycle; compliance: 200 ms windows).

**Test under realistic conditions:** off-nominal frequency, harmonics, unbalance, noise, phase jumps, DC offset — standard test signals exist (e.g. IEC/IEEE 60255-118-1 for PMUs).

**Characterise the error envelope** and pass it to the detector designer as a threshold floor ([[pq-04|detectors]]).

**Synchronise or track frequency** for Fourier methods.

**Tune recursive estimators** by explicit noise assumptions; validate with innovation statistics.

**Keep raw waveforms** where possible, so that estimators can be re-run or replaced later.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What no estimator escapes',
      blocks: [
        { kind: 'prose', text: `**The uncertainty principle of signal analysis:** fine time resolution and fine frequency resolution cannot be had together.

**Model dependence:** least-squares and Kalman estimators are only as good as their signal model; unmodelled components (interharmonics, decaying DC) bias them.

**Transitions are ambiguous:** for about one window length after a change, every estimator blends old and new.

**Converter-shaped signals** (current limits, fast controls, clipped waveforms) violate sinusoidal assumptions.

**Time-frequency features** are rich but high-dimensional and easily overfitted by classifiers ([[pq-05|classifiers]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q3q1', type: 'numeric',
      prompt: `A one-cycle DFT phasor rotates by +7.2° each cycle at a nominal 50 Hz. What is the actual frequency, in Hz?`,
      answer: 51, unit: 'Hz', tolerance: 0.01,
      solution: `$\\hat f = 50 + 50 \\times 7.2/360 = 50 + 1 = 51$ Hz.`,
      hint: `Δf = f0 · Δφ/360°.`,
    },
    {
      id: 'q3q2', type: 'mcq',
      prompt: `What causes spectral leakage in a DFT?`,
      choices: [
        { text: `Components that do not complete an integer number of cycles in the window, so the signal is not periodic in it`, correct: true, why: 'Correct.' },
        { text: `Too many samples`, why: 'Sample count is not the cause.' },
        { text: `Using the FFT instead of the DFT`, why: 'They compute the same thing.' },
        { text: `High amplitude`, why: 'Leakage is proportional, not caused by amplitude.' },
      ],
      solution: `The DFT implicitly repeats the window; a non-integer number of cycles creates a discontinuity at the edges, spreading energy across bins.`,
    },
    {
      id: 'q3q3', type: 'numeric',
      prompt: `By roughly what factor does averaging over 100 independent noisy samples reduce the noise standard deviation?`,
      answer: 10, unit: '×', tolerance: 0.01,
      solution: `$\\sqrt{100} = 10$.`,
      hint: `√N.`,
    },
    {
      id: 'q3q4', type: 'mcq',
      prompt: `What is the main advantage of a Kalman-filter harmonic estimator over a fixed-window DFT?`,
      choices: [
        { text: `It updates every sample with an explicit noise model and can track changing amplitudes without a fixed window, balancing speed and noise through its gains`, correct: true, why: 'Correct.' },
        { text: `It is always more accurate`, why: 'Depends on the model and tuning.' },
        { text: `It needs no model`, why: 'It needs a state-space signal model.' },
        { text: `It removes all latency`, why: 'Its bandwidth still implies delay.' },
      ],
      solution: `A Kalman filter is a recursive estimator: each sample refines the estimate according to the assumed process and measurement noise. It is flexible but model-dependent.`,
    },
    {
      id: 'q3q5', type: 'mcq',
      prompt: `Who published the fast Fourier transform algorithm in 1965?`,
      choices: [
        { text: `Cooley and Tukey`, correct: true, why: 'Correct (Gauss had an unpublished precursor).' },
        { text: `Fourier and Dirichlet`, why: 'Earlier theory.' },
        { text: `Phadke and Thorp`, why: 'PMUs, 1988.' },
        { text: `Harris`, why: 'Windows, 1978.' },
      ],
      solution: `James Cooley and John Tukey's 1965 paper reduced the DFT's cost from O(N²) to O(N log N).`,
    },
  ],

  problems: [
    {
      id: 'q3p1', level: 1,
      statement: `A three-phase voltage has phase RMS values of 1.0, 0.9 and 1.0 pu, with angles 0°, −120° and +120°. Compute the positive- and negative-sequence components and the unbalance factor.`,
      solution: `With $a = 1\\angle120°$: $V_1 = \\tfrac13(V_a + aV_b + a^2V_c)$, $V_2 = \\tfrac13(V_a + a^2V_b + aV_c)$.

$aV_b = 0.9\\angle0°$, $a^2V_c = 1\\angle0°$: $V_1 = (1 + 0.9 + 1)/3 = 0.967$ pu.

$a^2V_b = 0.9\\angle{-240°} = 0.9\\angle120°$; $aV_c = 1\\angle240°$. Sum: $1 + 0.9\\angle120° + 1\\angle240° = (1 - 0.45 - 0.5) + j(0.779 - 0.866) = 0.05 - j0.087$; $|V_2| = 0.100/3 = 0.0334$ pu.

VUF $= 0.0334/0.967 = 3.45\\ \\%$ — above the 2 % EN 50160 limit ([[ps-11|unbalance]]).`,
      answer: `V1 ≈ 0.967 pu, V2 ≈ 0.033 pu, VUF ≈ 3.5 %.`,
    },
    {
      id: 'q3p2', level: 2,
      statement: `A fault current is $i(t) = 10\\sqrt2[\\sin(\\omega t - 80°) + \\sin 80°\\,e^{-t/\\tau}]$ kA with τ = 45 ms. Explain how the decaying DC term affects a one-cycle DFT phasor estimate in the first cycles, and propose two estimators that handle it.`,
      solution: `The DC term $10\\sqrt2 \\sin 80°\\,e^{-t/\\tau}$ (≈ 13.9 kA initially) is not a fundamental-frequency component, but because it decays within the window it is not constant either: its spectrum is broad and leaks into the fundamental bin, causing magnitude errors of several per cent and phase errors that decay as $e^{-t/\\tau}$ — over two or three cycles. Overcurrent and distance relays could over- or under-reach.

**Remedies:** (1) a **mimic (DC-offset) filter** before the DFT, with a time constant matched to the network X/R, which cancels the exponential; (2) **least squares** with a model including $A e^{-t/\\tau}$ (or a Taylor approximation) along with the fundamental's sine and cosine terms; (3) a Kalman filter with a decaying-DC state.`,
      answer: `The decaying DC leaks into the fundamental bin, distorting magnitude and phase for 2–3 cycles; use a mimic filter, least squares with an exponential term, or a Kalman model including DC.`,
    },
    {
      id: 'q3p3', level: 3,
      statement: `Design a scalar steady-state Kalman tracker for the fundamental amplitude of a voltage sampled once per cycle (so the "measurement" is a one-cycle DFT magnitude with noise σ = 0.01 pu), with the amplitude modelled as a random walk with σ_w = 0.002 pu per cycle. Find the steady-state gain and how many cycles it takes to follow 90 % of a sudden step. Compare with simply using each DFT value.`,
      solution: `Random walk: $x_{k+1} = x_k + w$; $y_k = x_k + v$. Steady-state prior variance $P$ satisfies $P = PR/(P + R) + Q$, with $R = 10^{-4}$, $Q = 4\\times10^{-6}$:

$P^2 - QP - QR = 0 \\Rightarrow P = [Q + \\sqrt{Q^2 + 4QR}]/2 = [4\\times10^{-6} + \\sqrt{1.6\\times10^{-11} + 1.6\\times10^{-9}}]/2 = [0.000004 + 0.0000402]/2 = 2.21\\times10^{-5}$.

Gain $K = P/(P + R) = 2.21/12.21 = 0.181$.

**Step response:** after $n$ cycles the remaining error is $(1 - K)^n = 0.819^n$; 90 % tracked when $0.819^n = 0.1$: $n = \\ln0.1/\\ln0.819 = 11.5$ cycles (230 ms).

**Noise:** posterior variance $(1 - K)P = 1.81\\times10^{-5}$ → σ ≈ 0.0043 pu, versus 0.01 pu for raw DFT values — 2.3 times quieter, but 11 cycles slower. A detector needs either the raw (fast, noisy) value or an adaptive filter that raises its gain when a change is detected — the speed/accuracy trade-off in one number.`,
      answer: `K ≈ 0.18; about 11–12 cycles to follow 90 % of a step; noise falls from 0.01 to ≈ 0.004 pu — quieter but slower than raw DFT values.`,
    },
  ],
}
