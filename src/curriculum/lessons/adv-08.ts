import type { WrittenLesson } from './index'

export const adv08: WrittenLesson = {
  id: 'adv-08',
  sections: [
    {
      stage: 'history',
      title: 'From the perceptron to attention',
      blocks: [
        { kind: 'prose', text: `In 1943 **Warren McCulloch and Walter Pitts** described a mathematical neuron; in 1958 **Frank Rosenblatt** built the **perceptron**, a machine that learned to classify simple patterns. Its limits, set out by Minsky and Papert in 1969, cooled the field. The revival came with **backpropagation** — popularised by **Rumelhart, Hinton and Williams** in 1986 — which trains multilayer networks by gradient descent ([[adv-04|optimisation]]). **Yann LeCun's** convolutional networks (1989) read handwritten digits for banks in the 1990s; **Sepp Hochreiter and Jürgen Schmidhuber's** long short-term memory (LSTM, 1997) learned long sequences.

Meanwhile, statistical learning flourished: support vector machines (Cortes and Vapnik, 1995), random forests (Breiman, 2001), gradient-boosted trees. Power engineers applied neural networks to load forecasting and fault classification from the early 1990s.

Deep learning took off in 2012, when **AlexNet** (Krizhevsky, Sutskever, Hinton) won the ImageNet competition by a wide margin using GPUs. In 2017 **Vaswani and colleagues** introduced the **Transformer**, built on **attention**, which now underlies large language models and many time-series models. In electrical engineering, deep networks have since been applied to fault detection and location, forecasting, state estimation, non-intrusive load monitoring and control — with impressive results on benchmark datasets and a growing awareness of how easily evaluation can mislead.` },
      ],
    },
    {
      stage: 'need',
      title: 'When to learn and when to model',
      blocks: [
        { kind: 'prose', text: `Physics gives electrical engineering extraordinarily good models. Learned models are worth their cost when:

- the mapping is too complex or uncertain to model well (load and renewable forecasting, human behaviour, fault signatures shaped by many interacting controllers);
- a model exists but is too slow, and a learned **surrogate** can approximate it quickly;
- patterns are hidden in large volumes of data (thousands of PMUs, millions of smart meters);
- features are hard to define by hand (raw waveforms, spectrograms).

They are a poor choice when physics is simple and reliable, when data are scarce or unrepresentative, when decisions must be guaranteed safe, or when the model must extrapolate far beyond its training conditions.

The engineer's job is to know which case applies, to build learned models that respect the physics, and above all to **evaluate them honestly** ([[adv-07|fault diagnosis]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Features, architectures and validation',
      blocks: [
        { kind: 'prose', text: `**Supervised learning:** learn $\\hat y = f_\\theta(x)$ from labelled pairs by minimising a loss (cross-entropy for classification, squared error for regression) with stochastic gradient descent. **Unsupervised:** clustering, dimensionality reduction (PCA), anomaly detection (autoencoders).

**Features or end-to-end.** Classical pipelines compute engineered features (RMS, sequence components, harmonics, wavelet energies) and feed a classifier (SVM, random forest, gradient boosting). Deep networks can learn features from raw or lightly processed signals — at the cost of more data and less interpretability.

**Architectures for electrical signals:**

- **Multilayer perceptrons (MLPs)** for tabular features.
- **1-D convolutional networks (CNNs)** slide learned filters along time: good at local waveform shapes (a fault's inception, a harmonic burst). Stacking layers grows the **receptive field**.
- **Recurrent networks (LSTM, GRU)** carry a hidden state through time: good at evolving sequences.
- **Attention / Transformers** let every time step weigh every other: long-range dependencies, at a cost growing with the square of sequence length.
- **Hybrids** (CNN front end extracting local features, LSTM or attention modelling their sequence) are common for fault classification and location.
- **Graph neural networks** use the network topology directly.
- **Physics-informed** approaches add physical constraints to the loss, or feed physics-based residuals and estimates as inputs.

**Validation.** Split data into training, validation (for tuning) and test (touched once). Use **cross-validation**. Most importantly, split so that the test set is **independent**: no windows from the same event, no near-duplicate simulations, ideally different operating conditions, locations or systems.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A student who memorises versus one who understands',
      blocks: [
        { kind: 'prose', text: `A network is a student preparing for an exam. Given enough parameters, it can memorise every training example — perfect marks on homework, failure on new questions. That is **overfitting**: training loss keeps falling while validation loss rises.

Worse, if the exam secretly contains questions copied from the homework, the student scores brilliantly without having learned anything. That is **data leakage**: overlapping windows from one fault event split between training and test, test simulations differing from training ones only in noise seed, normalisation statistics computed on the whole dataset, or labels encoded in an innocent-looking feature (a time stamp, a file order). Leakage is the most common reason published accuracies of 99 % collapse in the field.

And a student trained only on easy questions panics at hard ones: a classifier trained on simulated bolted faults in one operating mode may confidently mislabel a high-impedance fault in another. **Distribution shift** — the world differing from the training data — is the central practical problem.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What to watch for with electrical data',
      blocks: [
        { kind: 'prose', text: `**Sampling and windows.** A window must contain the information needed: a fault's inception (sub-cycle), its development (a few cycles), the protection's response. Sampling rate sets which harmonics and transients are visible; anti-aliasing matters.

**Normalisation.** Per-unit scaling makes models transferable across voltage levels and ratings; normalisation statistics must come from training data only.

**Class imbalance.** Faults are rare; balance with class weights, resampling, or appropriate metrics (per-class recall, F1, precision–recall curves) rather than accuracy ([[adv-07|FDD metrics]]).

**Simulation-to-reality gap.** Simulated datasets lack sensor noise, bandwidth limits, quantisation, CT saturation, unmodelled loads and real control firmware; add them, randomise parameters widely (domain randomisation), and test on real data when at all possible.

**Operating conditions.** Microgrid mode, irradiance, load, topology and DER mix change signatures; hold out entire conditions for testing.

**Model size and data.** Parameters should be justified by data volume; a model with millions of parameters trained on a few thousand correlated simulations will memorise.

**Uncertainty and calibration.** A classifier's softmax output is not a reliable probability; calibration and out-of-distribution detection let a system say "I don't know".

**Explainability.** Saliency maps, attention weights (interpreted cautiously), and ablation studies help verify that the model uses physically meaningful parts of the signal.

**Deployment constraints.** Protection-speed inference on embedded hardware limits model size; latency and determinism matter.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Learning relations',
      blocks: [
        { kind: 'equation',
          tex: '\\theta^* = \\arg\\min_\\theta \\frac1N\\sum_{i=1}^N \\ell\\big(f_\\theta(x_i), y_i\\big) + \\lambda\\,\\Omega(\\theta)',
          name: 'Empirical risk minimisation with regularisation',
          meaning: `Loss on training data plus a penalty (weight decay, dropout, early stopping act similarly) against overfitting.`,
          symbols: [{ sym: '\\ell', desc: 'loss (e.g. cross-entropy)', unit: '—' }] },
        { kind: 'equation',
          tex: 'P_{conv} = C_{in}\\,k\\,C_{out} + C_{out}, \\qquad L_{out} = L_{in} - k + 1',
          name: '1-D convolution layer size',
          meaning: `Parameters and output length (stride 1, no padding).`,
          symbols: [{ sym: 'k', desc: 'kernel length', unit: 'samples' }] },
        { kind: 'equation',
          tex: 'RF = 1 + \\sum_{l=1}^{n}(k_l - 1)\\,d_l',
          name: 'Receptive field of stacked convolutions',
          meaning: `For stride 1 with dilation $d_l$; how many input samples one output can see.`,
          symbols: [{ sym: 'd_l', desc: 'dilation of layer l', unit: '—' }] },
        { kind: 'equation',
          tex: 'P_{LSTM} = 4\\,[h(h + i) + h]',
          name: 'LSTM layer parameters',
          meaning: `Four gates, each with input and recurrent weights and a bias; $i$ inputs, $h$ hidden units.`,
          symbols: [{ sym: 'h', desc: 'hidden size', unit: '—' }] },
        { kind: 'equation',
          tex: '\\text{Attention}(Q, K, V) = \\text{softmax}\\!\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V',
          name: 'Scaled dot-product attention',
          meaning: `Each time step's output is a weighted mix of all steps; cost grows as $T^2$ in sequence length.`,
          symbols: [{ sym: 'd_k', desc: 'key dimension', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Sizing a CNN–LSTM fault classifier',
      blocks: [
        { kind: 'example',
          title: 'Parameters, receptive field and the leakage trap',
          given: `Input: three phase voltages and three currents (6 channels), one 50 Hz cycle at 10 kHz (200 samples). Architecture: Conv1D (32 filters, kernel 9) → Conv1D (32, kernel 9, dilation 2) → LSTM (64 hidden) → dense layer to 10 fault classes. A dataset of 500 simulated fault events is cut into 20 overlapping windows each (10 000 windows).`,
          find: `Parameters per layer and in total; output lengths; receptive field; the consequence of splitting windows randomly versus by event.`,
          steps: [
            { text: `**Conv 1:** $6 \\times 9 \\times 32 + 32 = 1760$ parameters; length $200 - 8 = 192$.` },
            { text: `**Conv 2** (dilation 2, effective kernel 17): $32 \\times 9 \\times 32 + 32 = 9248$; length $192 - 16 = 176$.` },
            { text: `**Receptive field:**`, tex: 'RF = 1 + 8 \\times 1 + 8 \\times 2 = 25\\ \\text{samples} = 2.5\\ \\text{ms}' },
            { text: `**LSTM** ($i = 32$, $h = 64$):`, tex: '4[64(64 + 32) + 64] = 24\\,832' },
            { text: `**Dense:** $64 \\times 10 + 10 = 650$. **Total ≈ 36 500 parameters.**` },
            { text: `**Data:** 10 000 windows, but only 500 independent events. A random window split puts windows of the same event in both training and test sets: the network can recognise the event (its exact parameters and noise) rather than the fault class — leakage. Splitting **by event** (and better, by operating condition) gives an honest estimate.` },
          ],
          answer: `About 36 500 parameters; convolutions see 2.5 ms of signal at a time (an eighth of a cycle), and the LSTM integrates them over the cycle. The effective dataset is 500 events, not 10 000 windows — about 70 parameters per independent event — so regularisation and an event-grouped split are essential; a random window split would overstate accuracy.`,
          check: `A model this size is modest; the risk lies in data, not capacity. Typical warning signs: test accuracy near 100 % on simulations, sharp drops when tested on a different fault resistance range or microgrid mode, and much lower performance on measured data. A useful extra check is to train on one subset of operating conditions and test on another.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Machine learning in power engineering',
      blocks: [
        { kind: 'prose', text: `**Forecasting:** load, PV and wind, prices — gradient-boosted trees and deep sequence models, combined with weather forecasts ([[ren-10|energy management]]).

**Fault detection, classification and location** in transmission, distribution and microgrids, from waveforms or PMU data ([[adv-07|fault diagnosis]]).

**Condition monitoring and remaining useful life** for transformers, machines, batteries and PV ([[adv-10|predictive maintenance]]).

**Power quality:** disturbance classification ([[ps-11|power quality]]).

**Non-intrusive load monitoring:** disaggregating appliances from a single meter.

**Surrogates and digital twins:** learned approximations of slow simulations for optimisation and real-time use ([[adv-11|digital twins]]).

**Control:** reinforcement learning research for EMS and voltage control, with safety layers.

**Railway systems:** predictive maintenance of point machines, track circuits and pantographs from monitoring data.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Doing machine learning responsibly',
      blocks: [
        { kind: 'prose', text: `**Start with a baseline:** a physics-based method or a simple feature-plus-tree model. Deep learning must beat it on the same honest test.

**Design the split before training:** group by event, location, system or time; keep a final test set untouched until the end.

**Report fully:** per-class metrics, confusion matrices, false alarms per unit time, performance across conditions, variability over random seeds.

**Test robustness:** noise, sensor errors, missing channels, different sampling rates, unseen fault resistances and operating modes, real measurements.

**Prefer physics-aware inputs** (per-unit, sequence components, residuals) when data are limited.

**Version data and code** with the model, so results are reproducible ([[adv-05|workflow]]).

**Plan deployment:** latency, hardware, monitoring for drift, retraining, and what happens when the model is uncertain.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What learned models cannot do',
      blocks: [
        { kind: 'prose', text: `**Extrapolate reliably:** behaviour outside the training distribution is unpredictable and often confidently wrong.

**Guarantee safety:** without formal constraints, learned controllers and protection functions offer no guarantees; regulation and practice require them for safety-critical decisions.

**Explain themselves fully:** interpretability tools help but do not prove a model reasons correctly.

**Replace good data:** no architecture compensates for unrepresentative or leaky datasets.

**Stay valid forever:** systems change (new DER, new controls, ageing); models drift and need monitoring and retraining.

Many published accuracy claims cannot be reproduced; independent benchmarks with field data remain scarce in power systems.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a8q1', type: 'numeric',
      prompt: `How many parameters has a 1-D convolution with 3 input channels, kernel length 5 and 16 output channels (with biases)?`,
      answer: 256, unit: '—', tolerance: 0.01,
      solution: `$3 \\times 5 \\times 16 + 16 = 240 + 16 = 256$.`,
      hint: `C_in · k · C_out + C_out.`,
    },
    {
      id: 'a8q2', type: 'numeric',
      prompt: `Three stacked 1-D convolutions with kernel 3 and dilations 1, 2 and 4 (stride 1): what is the receptive field, in samples?`,
      answer: 15, unit: 'samples', tolerance: 0.01,
      solution: `$RF = 1 + 2(1) + 2(2) + 2(4) = 1 + 2 + 4 + 8 = 15$.`,
      hint: `1 + Σ (k − 1) d.`,
    },
    {
      id: 'a8q3', type: 'mcq',
      prompt: `Which practice causes data leakage in a fault-classification study?`,
      choices: [
        { text: `Splitting overlapping windows from the same fault event between training and test sets`, correct: true, why: 'Correct; the model can recognise the event rather than the class.' },
        { text: `Using a separate validation set for hyperparameters`, why: 'That is good practice.' },
        { text: `Normalising with training-set statistics only`, why: 'That avoids leakage.' },
        { text: `Testing on different operating conditions`, why: 'That is a stronger test.' },
      ],
      solution: `Windows from one event share parameters, noise and context; randomly splitting them lets the test set contain near-copies of training data, inflating accuracy. Split by event, and preferably by condition or system.`,
    },
    {
      id: 'a8q4', type: 'mcq',
      prompt: `What is the main strength of attention compared with a recurrent network for long sequences?`,
      choices: [
        { text: `Each position can directly weigh information from every other position, capturing long-range dependencies without passing them step by step`, correct: true, why: 'Correct, at a cost growing as T².' },
        { text: `It uses fewer computations for long sequences`, why: 'Standard attention costs O(T²).' },
        { text: `It needs no training data`, why: 'It needs data like any learned model.' },
        { text: `It guarantees interpretability`, why: 'Attention weights are not reliable explanations.' },
      ],
      solution: `Recurrent networks propagate information through a hidden state one step at a time, which makes long-range dependencies hard to learn. Attention computes pairwise relevance between all steps directly; the price is quadratic cost in sequence length.`,
    },
    {
      id: 'a8q5', type: 'mcq',
      prompt: `Which 2017 paper introduced the Transformer architecture?`,
      choices: [
        { text: `"Attention Is All You Need" by Vaswani and colleagues`, correct: true, why: 'Correct.' },
        { text: `Hochreiter and Schmidhuber's LSTM paper`, why: 'That was 1997.' },
        { text: `The AlexNet paper`, why: 'That was 2012, a convolutional network.' },
        { text: `Rumelhart, Hinton and Williams on backpropagation`, why: 'That was 1986.' },
      ],
      solution: `Vaswani et al. (2017) replaced recurrence with self-attention, enabling parallel training on long sequences.`,
    },
  ],

  problems: [
    {
      id: 'a8p1', level: 1,
      statement: `A dataset has 9000 normal windows and 1000 fault windows. With inverse-frequency class weights $w_c = N/(K\\,N_c)$ ($K$ classes), what are the weights? What does a model that always predicts "normal" score in accuracy and in fault recall?`,
      solution: `$N = 10\\,000$, $K = 2$: $w_{normal} = 10\\,000/(2 \\times 9000) = 0.556$; $w_{fault} = 10\\,000/(2 \\times 1000) = 5.0$.

Always "normal": accuracy 90 %, fault recall **0 %**. The weights make each fault error cost nine times as much as a normal error, pushing the model to learn the minority class.`,
      answer: `Weights ≈ 0.56 (normal) and 5.0 (fault); the trivial model scores 90 % accuracy but 0 % fault recall.`,
    },
    {
      id: 'a8p2', level: 2,
      statement: `A study reports 99.6 % accuracy with a random 80/20 window split of 10 000 windows (from 500 simulated events). Re-run with an event-grouped split, accuracy is 94.1 %; testing on events at a fault resistance range not used in training gives 81 %; on 40 laboratory-measured faults, 70 %. Interpret each number and say which should be reported as the model's expected performance.`,
      solution: `- **99.6 %** (random window split): inflated by leakage — windows from the same event in train and test. Not a valid estimate.
- **94.1 %** (event split): honest for new events *from the same distribution* as training (same simulator, same parameter ranges).
- **81 %** (unseen resistance range): reveals limited generalisation under distribution shift — the model partly learned resistance-specific signatures.
- **70 %** (lab data): the simulation-to-reality gap; only 40 events, so uncertainty is large (a 95 % interval of roughly ±14 points).

Report **94.1 %** as in-distribution performance, **81 %** as out-of-range robustness, and **70 % (n = 40)** as the best indication of real-world performance, with conclusions: widen simulated parameter ranges, add realistic sensor effects, and obtain more measured data.`,
      answer: `99.6 % is leakage; 94.1 % is honest in-distribution; 81 % shows weak generalisation; 70 % on real data is the most relevant real-world estimate (with wide uncertainty). Report all three honestly.`,
    },
    {
      id: 'a8p3', level: 3,
      statement: `Propose a hybrid physics-plus-learning fault classifier for a hybrid AC/DC microgrid, and explain why it might generalise better than a purely end-to-end CNN–LSTM on raw waveforms.`,
      solution: `**Design.**

1. **Physics-based front end:** per-unit scaling; symmetrical components on the AC side (negative and zero sequence reveal unbalanced and earth faults, [[ps-07|sequence components]]); DC-bus voltage derivative and pole currents; model-based residuals from observers of the converters and network ([[adv-07|residuals]]); a mode indicator (grid-connected/islanded) from the PCC breaker status.
2. **Learned back end:** a compact CNN on short windows of these engineered signals for local transient shape, followed by an LSTM or attention layer over a few cycles; outputs fault type, side (AC/DC) and zone, plus a calibrated confidence and an "unknown" option.
3. **Training:** simulated data with wide domain randomisation (fault resistance, inception angle, irradiance, load, DER control parameters), sensor noise and bandwidth; grouped splits by event and by operating condition; fine-tuning and testing on measured data.

**Why it generalises better.** The engineered inputs remove variation the network would otherwise have to learn from data (scale, sequence decomposition, normal operating-point dynamics captured by the observers), so the learned part focuses on what physics cannot easily describe. Residuals are near zero in healthy operation in *any* mode, giving invariance across operating points. Fewer parameters are needed, reducing overfitting. And failures can be traced to physically meaningful inputs, improving trust.`,
      answer: `Physics-based inputs (per-unit, sequence components, DC-bus derivatives, observer residuals, mode flag) feed a compact CNN–LSTM/attention classifier trained with domain randomisation and grouped splits; the physics removes nuisance variation and supplies operating-point-invariant evidence, so the learned part needs less data and generalises better.`,
    },
  ],
}
