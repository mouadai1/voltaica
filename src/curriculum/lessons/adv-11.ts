import type { WrittenLesson } from './index'

export const adv11: WrittenLesson = {
  id: 'adv-11',
  sections: [
    {
      stage: 'history',
      title: 'Twins before the word',
      blocks: [
        { kind: 'prose', text: `During **Apollo 13** in April 1970, after an oxygen tank exploded, engineers on the ground used high-fidelity simulators — updated with telemetry from the crippled spacecraft — to work out procedures for bringing the crew home. A physical system mirrored by a model that is continuously updated with its data: the idea that would later be called a digital twin.

The term itself is usually traced to **Michael Grieves**, who presented the concept in product-lifecycle management courses at the University of Michigan around 2002–2003, and to NASA's 2010 technology roadmap, which used "digital twin" for an integrated, multiphysics, probabilistic simulation of a vehicle mirroring its life. Its roots go deeper: **data assimilation** in weather forecasting (from the 1950s, with variational and Kalman-filter methods by the 1980s–90s) and **state estimation** in power systems ([[ps-14|state estimation]]) had long combined models with live measurements.

From the mid-2010s, industrial vendors and researchers applied the term to turbines, factories, transformers, batteries, grids and railways. The label is often stretched — a dashboard of sensor data is not a twin — but the underlying engineering question is real and old: how to keep a model faithful to a specific physical asset as it operates and ages, and how much to trust its predictions.` },
      ],
    },
    {
      stage: 'need',
      title: 'A model of *this* asset, now',
      blocks: [
        { kind: 'prose', text: `A design model describes a *type* of equipment under nominal conditions. Operating decisions need a model of a *particular* unit in its *current* state:

- How hot is this transformer's hot spot right now, and how long can it carry this overload ([[adv-10|predictive maintenance]])?
- What is this battery's actual capacity and resistance after three years ([[ren-06|batteries]])?
- How will this feeder's voltages respond if we connect another 2 MW of PV ([[ps-12|DG integration]])?
- What would have happened if protection had acted differently (what-if analysis)?

A digital twin keeps a model synchronised with an asset by **calibrating** parameters to its data, **assimilating** live measurements into its states, and **quantifying** uncertainty, so that its predictions can support operation, maintenance and planning — honestly labelled with how far they can be trusted.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Ingredients of a twin',
      blocks: [
        { kind: 'prose', text: `**1. A model** at the right fidelity: physics-based (thermal network, equivalent circuit, network model), data-driven (learned surrogate), or hybrid ([[adv-06|simulation]], [[adv-08|machine learning]]).

**2. Data connection:** measurements streamed from the asset (SCADA, sensors, PMUs, meters), with time alignment, quality flags and context (topology, operating mode).

**3. Calibration (parameter estimation):** adjust model parameters so outputs match measured data — least squares, maximum likelihood, Bayesian inference. Done initially and repeated as the asset ages.

**4. Data assimilation (state estimation):** continuously correct the model's states with new measurements — Kalman filters and their nonlinear variants, moving-horizon estimation ([[adv-02|Kalman filter]]).

**5. Prediction and what-if:** run the synchronised model forward under forecast or hypothetical conditions.

**6. Uncertainty quantification:** propagate parameter, state and input uncertainty to predictions (covariances, Monte Carlo, ensembles), and report intervals.

**7. Validation and governance:** ongoing comparison of predictions with what then happened; versioning of model and data; clear limits of validity.

**Levels of maturity** range from a descriptive "digital shadow" (data mirrored, no model updates) to predictive and prescriptive twins that recommend or automatically take actions.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A weather forecast for a machine',
      blocks: [
        { kind: 'prose', text: `A weather service runs physics models of the atmosphere, but a model left to itself drifts from reality within days. So every few hours it pulls in observations — satellites, balloons, stations — and nudges its state back towards them, weighting each by how much it trusts it. Then it forecasts, with ensembles that show the spread of possible futures.

A digital twin does the same for a transformer or a battery. The model knows physics the sensors cannot see (the hot spot inside the winding, the state of charge inside the cell); the sensors keep the model honest. Calibration adjusts the slowly changing "climate" of the asset (its parameters as it ages); assimilation adjusts its fast "weather" (its states minute to minute).

And like a forecast, a twin's output without uncertainty is dangerous: "the hot spot will reach 118 °C" means little; "118 ± 6 °C" tells you whether to act.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Identifiability, drift and uncertainty',
      blocks: [
        { kind: 'prose', text: `**Identifiability.** Parameters can be estimated only if the data excite them: a thermal time constant needs load changes, not steady operation; a battery's resistance needs current pulses ([[ren-06|batteries]]). Some parameter combinations are indistinguishable from the data available (structural or practical non-identifiability); the estimation's covariance reveals this.

**Least squares.** For a model linear in its parameters, $y = \\Phi\\theta + e$, the estimate $\\hat\\theta = (\\Phi^T\\Phi)^{-1}\\Phi^Ty$ has covariance $\\sigma^2(\\Phi^T\\Phi)^{-1}$; recursive least squares with a forgetting factor tracks slowly changing parameters.

**Fusion.** Combining a model prediction (variance $\\sigma_m^2$) with a measurement (variance $\\sigma_s^2$) optimally gives the Kalman update: weight $K = \\sigma_m^2/(\\sigma_m^2 + \\sigma_s^2)$ on the measurement, and a fused variance smaller than either.

**Model error versus parameter error.** If the model's structure is wrong, calibration absorbs the error into parameters that then mispredict under other conditions. Validation on conditions not used for calibration exposes this.

**Drift and ageing.** Parameters change slowly (insulation, capacity, resistance); twins re-calibrate periodically and track trends — themselves useful health indicators ([[adv-10|predictive maintenance]]).

**Sensor faults** must not be assimilated blindly: a faulty sensor would corrupt the twin. Residual checks before assimilation are FDD in miniature ([[adv-07|FDD]]).

**Computation.** Real-time twins need models fast enough to run alongside the asset; detailed models are replaced by reduced-order models or learned surrogates validated against them.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Twin relations',
      blocks: [
        { kind: 'equation',
          tex: '\\hat\\theta = (\\Phi^T\\Phi)^{-1}\\Phi^Ty, \\qquad \\text{Cov}(\\hat\\theta) = \\hat\\sigma^2(\\Phi^T\\Phi)^{-1}',
          name: 'Least-squares calibration',
          meaning: `For outputs linear in parameters; $\\hat\\sigma^2$ is the residual variance. Large covariance means poorly identifiable parameters.`,
          symbols: [{ sym: '\\Phi', desc: 'regressor matrix', unit: '—' }] },
        { kind: 'equation',
          tex: '\\hat x = x_m + K(z - x_m), \\quad K = \\frac{\\sigma_m^2}{\\sigma_m^2 + \\sigma_s^2}, \\quad \\sigma^2 = (1 - K)\\sigma_m^2',
          name: 'Assimilating one measurement',
          meaning: `Scalar Kalman update fusing the model's prediction $x_m$ and a measurement $z$.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\tau\\frac{d\\Delta\\theta}{dt} = -\\Delta\\theta + R_{th}P',
          name: 'First-order thermal model',
          meaning: `Temperature rise driven by losses through thermal resistance $R_{th}$ with time constant $\\tau$ — a common core of thermal twins.`,
          symbols: [
            { sym: 'R_{th}', desc: 'thermal resistance', unit: 'K/kW' },
            { sym: '\\tau', desc: 'thermal time constant', unit: 'min' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A thermal twin for an overload decision',
      blocks: [
        { kind: 'example',
          title: 'Calibrate, predict, and state the uncertainty',
          given: `A converter cabinet's heat-sink temperature rise is modelled as first-order. A recorded step of losses from 0 to 10 kW gave a final rise of 50 K and a rise of 31.6 K after 30 minutes. Operators want to run 15 kW for 20 minutes, starting from steady state at 10 kW; the limit is a 65 K rise. Calibration uncertainty is about ±10 % on $R_{th}$ and $\\tau$.`,
          find: `$R_{th}$ and $\\tau$; the predicted rise after 20 minutes at 15 kW; the prediction if $R_{th}$ is 10 % higher and $\\tau$ 10 % lower; a recommendation.`,
          steps: [
            { text: `**Calibration:** $R_{th} = 50/10 = 5$ K/kW. At $t = \\tau$ the rise is 63.2 % of final: $0.632 \\times 50 = 31.6$ K at 30 min, so $\\tau = 30$ min.` },
            { text: `**Prediction:** final rise at 15 kW is 75 K; starting from 50 K:`, tex: '\\Delta\\theta(20) = 50 + (75 - 50)(1 - e^{-20/30}) = 50 + 25 \\times 0.487 = 62.2\\ \\text{K}' },
            { text: `**Pessimistic parameters** ($R_{th} = 5.5$, $\\tau = 27$ min): start 55 K, final 82.5 K:`, tex: '\\Delta\\theta(20) = 55 + 27.5(1 - e^{-20/27}) = 69.4\\ \\text{K}' },
          ],
          answer: `$R_{th} = 5$ K/kW, $\\tau = 30$ min. The nominal twin predicts 62.2 K — under the 65 K limit — but with plausible parameter errors the rise could reach 69 K. Recommend the overload only with live assimilation of the measured heat-sink temperature (and a stop rule at, say, 63 K), or limit it to about 12 minutes.`,
          check: `The pessimistic case's starting point (55 K) would itself be visible in the measured steady state at 10 kW: assimilating that one measurement removes most of the $R_{th}$ uncertainty. That is the value of a twin over a design model — it uses the asset's own data to shrink uncertainty exactly where the decision needs it. With a model prediction of ±2 K and a sensor of ±1 K, the fused estimate is ±0.9 K.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Digital twins in electrical engineering',
      blocks: [
        { kind: 'prose', text: `**Transformers:** thermal twins estimating hot spot and loss of life online, combined with DGA trends, enabling dynamic ratings ([[adv-10|predictive maintenance]]).

**Batteries:** cloud or BMS twins estimating SOC, SOH and power capability; ageing projections for warranty and operation ([[ren-06|batteries]]).

**Power networks:** operational twins built on state estimation for distribution and transmission, used for what-if switching and hosting-capacity studies ([[ps-14|state estimation]]).

**Wind turbines and PV plants:** expected-power twins flagging underperformance; structural twins estimating fatigue.

**Power electronics:** junction-temperature and lifetime-consumption twins from mission profiles.

**Railways:** twins of traction power networks, rolling-stock components and signalling assets for capacity planning and maintenance.

**Protection and control testing:** twins running in real time with hardware in the loop ([[adv-06|simulation]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building a trustworthy twin',
      blocks: [
        { kind: 'prose', text: `**Define the decisions** the twin supports and the accuracy they need; that sets model fidelity.

**Design experiments or use operational transients** that make parameters identifiable; check estimation covariances.

**Separate calibration and validation data;** validate on conditions not used for calibration.

**Assimilate with care:** check measurement quality, reject outliers and faulty sensors, track the innovation statistics.

**Quantify and display uncertainty** with every prediction.

**Version everything:** model, parameters, data, and the twin's predictions, so decisions can be audited.

**Monitor performance:** compare predictions with outcomes continuously; re-calibrate on drift; retire the twin when it no longer matches the asset.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Hype and real limits',
      blocks: [
        { kind: 'prose', text: `**"Digital twin" is often a marketing label** for dashboards or static models; the essential features are synchronisation, calibration and uncertainty.

**Models are never complete:** unmodelled phenomena (a new failure mode, a changed configuration) make a twin confidently wrong.

**Data gaps and sensor errors** degrade twins silently without quality monitoring.

**Cost:** building and maintaining twins for many assets requires sustained engineering effort and data infrastructure.

**Security:** a twin connected to operational systems is part of the attack surface; one used to make automatic decisions must be protected accordingly.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a11q1', type: 'mcq',
      prompt: `What distinguishes a digital twin from an ordinary simulation model?`,
      choices: [
        { text: `It is continuously synchronised with a specific physical asset through its measured data, with parameters and states updated and uncertainty tracked`, correct: true, why: 'Correct.' },
        { text: `It is three-dimensional`, why: 'Visualisation is not the defining feature.' },
        { text: `It is always data-driven`, why: 'Twins can be physics-based or hybrid.' },
        { text: `It runs faster`, why: 'Not necessarily.' },
      ],
      solution: `A twin mirrors one particular asset over its life: calibrated to its data, updated by its measurements, and used to predict its behaviour, with stated uncertainty.`,
    },
    {
      id: 'a11q2', type: 'numeric',
      prompt: `A model predicts 80 °C with standard deviation 3 °C; a sensor reads 84 °C with standard deviation 1 °C. What is the fused estimate, in °C?`,
      answer: 83.6, unit: '°C', tolerance: 0.01,
      solution: `$K = 9/(9 + 1) = 0.9$; $\\hat x = 80 + 0.9(84 - 80) = 83.6$ °C; fused σ $= \\sqrt{0.1 \\times 9} = 0.95$ °C.`,
      hint: `$K = \\sigma_m^2/(\\sigma_m^2 + \\sigma_s^2)$.`,
    },
    {
      id: 'a11q3', type: 'mcq',
      prompt: `Why might a thermal time constant be unidentifiable from a month of data?`,
      choices: [
        { text: `If the load was nearly constant, the data contain no transients from which a time constant can be inferred`, correct: true, why: 'Correct; parameters must be excited.' },
        { text: `Because time constants cannot be measured`, why: 'They can, with transients.' },
        { text: `Because one month is too short`, why: 'Duration is not the issue; excitation is.' },
        { text: `Because thermal models are nonlinear`, why: 'First-order thermal models are linear.' },
      ],
      solution: `Steady data determine only the steady-state gain ($R_{th}$). Dynamic parameters need changes in input — load steps or cycles — to show up in the output.`,
    },
    {
      id: 'a11q4', type: 'numeric',
      prompt: `A first-order thermal system with τ = 40 min and final rise 60 K starts from zero rise. What is the rise after 40 minutes, in kelvin?`,
      answer: 37.9, unit: 'K', tolerance: 0.01,
      solution: `$60(1 - e^{-1}) = 60 \\times 0.632 = 37.9$ K.`,
      hint: `63.2 % of the final value after one time constant.`,
    },
    {
      id: 'a11q5', type: 'mcq',
      prompt: `What risk arises if a twin assimilates measurements from a sensor that has developed a bias?`,
      choices: [
        { text: `The twin's states and possibly its parameters are pulled towards the faulty value, so its predictions become wrong while appearing consistent with the data`, correct: true, why: 'Correct; check residuals before assimilating.' },
        { text: `None; Kalman filters remove all errors`, why: 'They assume unbiased measurements.' },
        { text: `The twin stops running`, why: 'It keeps running, which is the danger.' },
        { text: `The sensor is corrected automatically`, why: 'Not without fault detection.' },
      ],
      solution: `Assimilation trusts measurements according to their assumed noise. A biased sensor is consistently trusted, so the twin drifts towards it — the same absorption effect seen in observer-based fault detection ([[adv-07|FDD]]).`,
    },
  ],

  problems: [
    {
      id: 'a11p1', level: 1,
      statement: `A battery cell is modelled as $V = E - IR$. Measurements: (0 A, 3.301 V), (10 A, 3.280 V), (20 A, 3.262 V), (30 A, 3.239 V). Estimate E and R by least squares.`,
      solution: `Regressors $[1, -I]$; normal equations with $\\sum I = 60$, $\\sum I^2 = 1400$, $\\sum V = 13.082$, $\\sum IV = 195.21$:

Solving gives $E = 3.3011$ V, $R = 2.04$ mΩ; residuals within ±1.7 mV; standard deviation of $R$ ≈ 0.065 mΩ (3 %).`,
      answer: `E ≈ 3.301 V, R ≈ 2.04 mΩ (±0.07 mΩ).`,
    },
    {
      id: 'a11p2', level: 2,
      statement: `In the worked example, the twin assimilates the measured steady rise at 10 kW, which is 52 K (sensor σ = 1 K). Before assimilation, the twin's estimate of that rise was 50 ± 5 K (from $R_{th}$ uncertainty). Update the estimate of the rise and of $R_{th}$, then repeat the overload prediction (keep τ = 30 min).`,
      solution: `**Fusion:** $K = 25/(25 + 1) = 0.962$; rise $= 50 + 0.962 \\times 2 = 51.9$ K, σ $= \\sqrt{0.038 \\times 25} = 0.98$ K.

$R_{th} = 51.9/10 = 5.19$ K/kW (±0.1).

**Prediction:** final at 15 kW: $5.19 \\times 15 = 77.9$ K; after 20 min from 51.9 K:

$$51.9 + (77.9 - 51.9)(1 - e^{-2/3}) = 51.9 + 26.0 \\times 0.487 = 64.6\\ \\text{K}$$

Just under the 65 K limit, with τ's uncertainty still to consider: the overload is borderline — shorten it or run with live monitoring and a stop rule.`,
      answer: `Rise ≈ 51.9 ± 1 K, R_th ≈ 5.19 K/kW; predicted 64.6 K after 20 min — borderline against 65 K.`,
    },
    {
      id: 'a11p3', level: 3,
      statement: `Outline a digital twin for a 50 kVA PV-battery microgrid used for fault-diagnosis research: what model levels, which measurements, how calibration and assimilation work, and how the twin could generate trustworthy training data for classifiers.`,
      solution: `**Models.** An averaged-converter, network-level model of the microgrid (PV with single-diode model, battery equivalent circuit, inverters with their real control structure and limits, lines and loads), plus a switched EMT model for fault transients ([[adv-06|simulation]]).

**Measurements.** Bus voltages and feeder currents at high rate (several kHz) at a few nodes, DC-bus voltage, PV and battery terminal quantities, irradiance and temperature, breaker states and controller set-points.

**Calibration.** Fit PV parameters from I–V traces or operating data; battery $R_0$, RC and capacity from pulse and cycle data; line impedances from voltage drops under known loads; controller parameters from step tests. Validate each on held-out events (load steps, switching operations).

**Assimilation.** Kalman-type estimation of SOC, temperatures and unmeasured states; recalibration as components age.

**Training data.** Use the calibrated twin to simulate faults across realistic, data-driven operating conditions (actual irradiance and load histories), including the real sensors' bandwidth, noise and quantisation; validate fault signatures against the few real faults or staged tests available; record twin version and calibration with each dataset. The twin narrows the simulation-to-reality gap that limits classifiers trained on generic models ([[adv-08|machine learning]]).`,
      answer: `A calibrated averaged + EMT model of this specific microgrid, fed by high-rate electrical and environmental measurements, with periodic calibration and Kalman assimilation; faults simulated under real operating histories and sensor characteristics produce more transferable training data.`,
    },
  ],
}
