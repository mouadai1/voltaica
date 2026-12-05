import type { WrittenLesson } from './index'

export const mach02: WrittenLesson = {
  id: 'mach-02',
  sections: [
    {
      stage: 'history',
      title: 'Measuring a machine you cannot open',
      blocks: [
        { kind: 'prose', text: `By 1890 transformers were being built by the thousand, and buyers wanted to know two things before they paid: how much would the output voltage fall under load, and how much energy would the thing waste? A large transformer could not simply be loaded to full power in the factory — that would need a full-power load and a full-power source, which nobody had.

The answer came from the engineers who turned transformer design into a calculation. **Gisbert Kapp**, working in England in the 1880s and 1890s, published the phasor construction for regulation that still carries his name. In 1893 **Charles Proteus Steinmetz** presented his method of treating alternating quantities as complex numbers, which made it possible to draw a transformer as an ordinary circuit of resistances and reactances and solve it with algebra.

Out of that came two tests that use almost no power, yet extract every parameter of the model: the **open-circuit test** and the **short-circuit test**. They are still in every transformer standard and still performed on every power transformer before it leaves the factory.` },
      ],
    },
    {
      stage: 'need',
      title: 'Two questions every buyer asks',
      blocks: [
        { kind: 'prose', text: `The ideal transformer of [[mach-01|the previous lesson]] has a fixed voltage ratio and no losses. A real one has neither.

**Regulation.** As load increases, the secondary voltage falls — by a few per cent from no load to full load. A customer at the end of a feeder sees that sag on top of the line's own voltage drop, and if it is too large, motors stall and lamps dim. The network operator must know it in advance to set taps.

**Efficiency.** Losses cost money for the forty-year life of the transformer and heat it while they do. A distribution utility owning a million transformers pays for their no-load losses every hour of every day. Buyers routinely capitalise losses — a few thousand of currency per kilowatt of loss — into the price comparison between tenders.

**Fault current.** When a short circuit occurs downstream, the transformer's own impedance limits the current. Every switchgear rating and every protection setting depends on it.

All three follow from a handful of circuit parameters. The engineering problem was to get those parameters cheaply and reliably.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Separating the core from the copper',
      blocks: [
        { kind: 'prose', text: `The key observation is that the transformer's imperfections fall into two groups that depend on different things.

**The core** — magnetising current and iron loss — depends on the *voltage*, because voltage sets the flux. It is almost independent of load.

**The windings** — resistance and leakage reactance — depend on the *current*. At full current they matter; at small current they don't.

That suggests two experiments, each designed to make one group negligible.

**Open-circuit test.** Apply rated voltage to one winding (usually the low-voltage one, for convenience) and leave the other open. Rated voltage means rated flux, so the core behaves exactly as in service. But the only current is the small magnetising current, so the winding losses are negligible. The wattmeter reads core loss alone.

**Short-circuit test.** Short one winding and apply a *reduced* voltage to the other — just enough to drive rated current, typically a few per cent of rated voltage. Now the currents are as in service, so the winding losses are realistic. But the voltage, and so the flux, is tiny: core loss is negligible. The wattmeter reads copper loss alone.

Neither test needs more than a few per cent of the transformer's rating from the test supply.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'An ideal transformer with a few honest parts added',
      blocks: [
        { kind: 'prose', text: `Picture the real transformer as the ideal one with small components bolted on around it.

In **series** with each winding: a resistance (the copper) and a small inductance (the leakage flux that links only that winding). Load current passes through them and drops a little voltage — that is why the secondary sags under load.

In **parallel** across the supply: a large resistance and a large inductance side by side — the *magnetising branch*. The inductance draws the current needed to magnetise the core; the resistance represents the core's energy loss. These two are present whenever the transformer is switched on, even at no load.

The parallel parts are big impedances (they draw a little current); the series parts are small impedances (they drop a little voltage). In a well-designed transformer both effects are a few per cent at most, which is why the ideal model is so useful and why the corrections matter only at the level of percentages — the level at which money and voltage limits are decided.` },
        { kind: 'callout', tone: 'intuition', title: 'Why the shunt branch can be moved', text: `The magnetising current is so small that it hardly matters whether the shunt branch sits before or after the primary's series impedance. Moving it to the supply terminals — the "approximate equivalent circuit" — makes every calculation a single series circuit, at the cost of an error well under one per cent. It is how the circuit is almost always drawn in practice.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where each element comes from',
      blocks: [
        { kind: 'prose', text: `**Winding resistance, $R_1$ and $R_2$.** The DC resistance of the copper or aluminium, increased somewhat at power frequency by skin and proximity effects in large conductors, and by temperature: copper's resistance rises about 0.4 % per kelvin, so losses are always quoted at a reference temperature (75 °C in many standards).

**Leakage reactance, $X_1$ and $X_2$.** Flux that leaves one winding and closes through the oil or air gap between the windings without linking the other. Its magnitude depends on the geometry — how far apart the windings are, how tall and thick they are. Designers set it deliberately: concentric windings placed close together give low leakage; spacing them apart raises it.

**Magnetising reactance, $X_m$.** The core's inductance as seen from the winding: $X_m = \\omega N^2/\\mathcal{R}$, where $\\mathcal{R}$ is the reluctance of the magnetic circuit ([[em-03|magnetic circuits]]). A closed core of high-permeability steel makes $\\mathcal{R}$ small and $X_m$ large, so the magnetising current is small. It is nonlinear — saturation lowers it sharply — but at rated voltage it can be treated as constant.

**Core-loss resistance, $R_c$.** A fictitious resistor whose dissipation equals the hysteresis plus eddy loss at rated flux. It has no physical counterpart as a component; it is a bookkeeping device that puts the core loss in the right place in the circuit, proportional to $V^2$.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The model and its tests',
      blocks: [
        { kind: 'equation',
          tex: 'Z_{eq} = R_{eq} + jX_{eq}, \\quad R_{eq} = R_1 + a^2R_2, \\quad X_{eq} = X_1 + a^2X_2',
          name: 'Series impedance referred to the primary',
          meaning: `With the shunt branch moved to the terminals, the two windings' series impedances combine into one, after referring the secondary's to the primary with $a^2$.`,
          symbols: [
            { sym: 'R_{eq}', desc: 'equivalent winding resistance', unit: 'Ω' },
            { sym: 'X_{eq}', desc: 'equivalent leakage reactance', unit: 'Ω' },
          ] },
        { kind: 'equation',
          tex: 'R_c = \\frac{V_{oc}^2}{P_{oc}}, \\qquad I_m = \\sqrt{I_{oc}^2 - \\left(\\frac{P_{oc}}{V_{oc}}\\right)^2}, \\qquad X_m = \\frac{V_{oc}}{I_m}',
          name: 'From the open-circuit test',
          meaning: `The wattmeter reading is the core loss; its in-phase current is $P/V$. What remains of the measured current, in quadrature, is the magnetising current. The parameters are referred to whichever side the test was done on.`,
          symbols: [
            { sym: 'V_{oc}, I_{oc}, P_{oc}', desc: 'voltage, current, power in the OC test', unit: 'V, A, W' },
          ] },
        { kind: 'equation',
          tex: '|Z_{eq}| = \\frac{V_{sc}}{I_{sc}}, \\qquad R_{eq} = \\frac{P_{sc}}{I_{sc}^2}, \\qquad X_{eq} = \\sqrt{|Z_{eq}|^2 - R_{eq}^2}',
          name: 'From the short-circuit test',
          meaning: `With the secondary shorted, the whole applied voltage drops across the series impedance. The wattmeter gives its resistive part.`,
          symbols: [
            { sym: 'V_{sc}, I_{sc}, P_{sc}', desc: 'voltage, current, power in the SC test', unit: 'V, A, W' },
          ] },
        { kind: 'equation',
          tex: '\\text{VR} = \\frac{V_{nl} - V_{fl}}{V_{fl}} \\approx \\frac{I\\,(R_{eq}\\cos\\phi + X_{eq}\\sin\\phi)}{V}',
          name: 'Voltage regulation',
          meaning: `The rise in secondary voltage when full load is removed, as a fraction of the full-load voltage. The approximation holds when the drop is a few per cent; $\\phi$ is the load's power-factor angle, positive for lagging loads.`,
          symbols: [{ sym: '\\phi', desc: 'load power-factor angle (+ lagging)', unit: 'rad' }] },
        { kind: 'equation',
          tex: '\\eta = \\frac{xS\\cos\\phi}{xS\\cos\\phi + P_{core} + x^2 P_{cu,fl}}',
          name: 'Efficiency at a fraction x of rated load',
          meaning: `Core loss is constant; copper loss scales with the square of the load fraction $x$. Efficiency peaks where the two are equal: $x_{\\max} = \\sqrt{P_{core}/P_{cu,fl}}$.`,
          symbols: [
            { sym: 'x', desc: 'per-unit load', unit: '' },
            { sym: 'P_{cu,fl}', desc: 'copper loss at full load', unit: 'W' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A complete set of tests, worked through',
      blocks: [
        { kind: 'example',
          title: 'A 50 kVA transformer, tested and modelled',
          given: `A $50\\ \\text{kVA}$, $2400/240\\ \\text{V}$, 50 Hz single-phase transformer.

Open-circuit test, low-voltage side: $240\\ \\text{V}$, $5.41\\ \\text{A}$, $186\\ \\text{W}$.

Short-circuit test, high-voltage side: $48\\ \\text{V}$, $20.8\\ \\text{A}$, $617\\ \\text{W}$.`,
          find: `The equivalent-circuit parameters, the regulation and the efficiency at full load, 0.8 power factor lagging.`,
          steps: [
            { text: `**Core-loss resistance** (LV side):`, tex: 'R_c = \\frac{240^2}{186} = 310\\ \\Omega' },
            { text: `**Magnetising current and reactance.** In-phase current $186/240 = 0.775\\ \\text{A}$:`, tex: 'I_m = \\sqrt{5.41^2 - 0.775^2} = 5.35\\ \\text{A}, \\qquad X_m = \\frac{240}{5.35} = 44.8\\ \\Omega' },
            { text: `**Series impedance** (HV side):`, tex: '|Z_{eq}| = \\frac{48}{20.8} = 2.31\\ \\Omega, \\quad R_{eq} = \\frac{617}{20.8^2} = 1.43\\ \\Omega, \\quad X_{eq} = \\sqrt{2.31^2 - 1.43^2} = 1.81\\ \\Omega' },
            { text: `**Full-load current** on the HV side, $50\\,000/2400 = 20.8\\ \\text{A}$, at $\\cos\\phi = 0.8$, $\\sin\\phi = 0.6$:`, tex: '\\Delta V \\approx 20.8\\,(1.43 \\times 0.8 + 1.81 \\times 0.6) = 46.4\\ \\text{V}' },
            { text: `**Regulation:**`, tex: '\\text{VR} = \\frac{46.4}{2400} = 1.94\\ \\%' },
            { text: `**Losses at full load.** Core loss is the OC figure; copper loss is the SC figure, since that test ran at (very nearly) rated current:`, tex: 'P_{core} = 186\\ \\text{W}, \\qquad P_{cu} = 617 \\times \\left(\\frac{20.83}{20.8}\\right)^2 = 619\\ \\text{W}' },
            { text: `**Efficiency:**`, tex: '\\eta = \\frac{40\\,000}{40\\,000 + 186 + 619} = 98.0\\ \\%' },
            { text: `**Load for maximum efficiency:**`, tex: 'x = \\sqrt{\\frac{186}{619}} = 0.55' },
          ],
          answer: `$R_c = 310\\ \\Omega$ and $X_m = 44.8\\ \\Omega$ (LV side); $R_{eq} = 1.43\\ \\Omega$, $X_{eq} = 1.81\\ \\Omega$ (HV side). Regulation 1.94 %, full-load efficiency 98.0 %, and peak efficiency at about 55 % load.`,
          check: `The exact phasor calculation, $\\vec V_1 = 2400 + (16.67 - j12.5)(1.43 + j1.81)$, gives $|V_1| = 2446.5\\ \\text{V}$: regulation 1.94 %, matching the approximation to three figures. The magnetising current is $5.35/208 = 2.6\\ \\%$ of rated LV current — typical, and small enough that moving the shunt branch to the terminals changes nothing visible. Peak efficiency at about half load is deliberate: distribution transformers spend most of their lives well below full load.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What the numbers are used for',
      blocks: [
        { kind: 'prose', text: `**Tender evaluation.** Utilities compare transformers on purchase price plus capitalised losses: so many currency units per watt of no-load loss (charged every hour of the year) and fewer per watt of load loss (charged only in proportion to actual loading). The OC and SC test figures appear on the test certificate and are guaranteed with penalties.

**Short-circuit studies.** The per-unit impedance — $Z_{eq}$ expressed as a fraction of the base impedance $V^2/S$ — tells the protection engineer directly how much fault current the transformer will pass: a 5 % impedance transformer passes at most $1/0.05 = 20$ times rated current into a bolted fault at its terminals. See [[ps-03|the per-unit system]].

**Tap setting and voltage planning.** The regulation at the expected load and power factor sets where the off-load tap should sit so that customers stay inside statutory voltage limits at both light and heavy load.

**Paralleling.** Two transformers share load in inverse proportion to their per-unit impedances. The SC test gives those impedances.

**Condition monitoring.** A rise in no-load loss or magnetising current over the years indicates core damage — shorted laminations, a displaced core joint. A change in short-circuit impedance indicates winding movement after a through-fault. Both tests are repeated in the field as diagnostics.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing for the life the transformer will actually have',
      blocks: [
        { kind: 'prose', text: `**Match peak efficiency to the load profile.** Efficiency peaks where copper loss equals core loss. A generator step-up transformer runs near full load continuously, so it is designed with relatively more core loss and less copper loss. A distribution transformer runs at perhaps 20–40 % of rating on average, so it should have very low core loss even at the cost of more copper loss. The right measure is **all-day efficiency** — energy out over energy in across a typical day — not full-load efficiency.

**Low-loss cores.** Amorphous-metal cores, made from rapidly quenched alloy ribbon, cut no-load loss by roughly two thirds compared with silicon steel. They cost more and are bulkier, but for lightly loaded distribution transformers they often win on lifetime cost.

**Choose impedance, don't accept it.** Higher leakage impedance means worse regulation but lower fault current. Network transformers are specified with a target impedance — often 4–6 % for distribution, 10–20 % for large units — that balances the two.

**Test as you will operate.** Losses are corrected to the reference temperature; the SC test is done at rated frequency and current. Standards (IEC 60076, IEEE C57) specify tolerances on guaranteed losses and impedance, typically ±10 % on impedance.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the model gets wrong',
      blocks: [
        { kind: 'prose', text: `**It is linear.** $X_m$ and $R_c$ are constants only at one flux level. Above rated voltage, saturation makes $X_m$ fall sharply and the magnetising current distorted and large; the equivalent circuit cannot predict inrush or overfluxing. Those need a nonlinear magnetisation curve.

**It is single-frequency.** The parameters are valid at the test frequency. At harmonic frequencies, eddy losses in the windings rise steeply, and a transformer feeding nonlinear loads runs hotter than its fundamental-frequency losses suggest; derating standards exist for exactly this.

**It ignores capacitance.** Between turns, between windings and to the tank there are capacitances that the 50 Hz model leaves out. They govern how lightning and switching surges distribute along a winding — usually very unevenly, with the first few turns taking most of the stress.

**Splitting $R_{eq}$ and $X_{eq}$ between the windings is a convention.** The SC test gives only the totals. The usual assumption — half on each side, after referral — is adequate for almost every purpose, but it is an assumption.

**Temperature changes $R$.** A loss figure without a temperature is incomplete; so is a regulation calculation done with cold resistance for a hot transformer.` },
        { kind: 'callout', tone: 'warning', title: 'Short-circuit test safety', text: `The short-circuit test is performed at a few per cent of rated voltage. Applying anything near rated voltage to a shorted transformer would drive twenty or more times rated current — a real fault. The test supply must be raised from zero, slowly, with the current watched.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm2q1', type: 'mcq',
      prompt: `Why does the open-circuit test measure core loss and not copper loss?`,
      choices: [
        { text: `Because the windings are disconnected during the test`, why: 'Only one winding is open. The other carries the excitation current.' },
        { text: `Because rated voltage gives rated flux (so realistic core loss), while the current is only the small magnetising current (so negligible copper loss)`, correct: true, why: 'Correct. Core loss depends on voltage; copper loss on the square of current.' },
        { text: `Because copper loss only occurs on the high-voltage side`, why: 'Both windings have resistance and both carry load current in service.' },
        { text: `Because the test is done with DC`, why: 'A transformer test with DC would measure nothing useful; the test is at rated frequency.' },
      ],
      solution: `Core loss depends on flux density, which depends on applied voltage and frequency. At rated voltage and frequency the core is in exactly its service condition.

Copper loss depends on $I^2R$. With the secondary open, the only current is the excitation current — a few per cent of rated — so the copper loss is a few hundredths of a per cent of its full-load value. The wattmeter is effectively reading core loss alone.

The short-circuit test is the mirror image: rated current, so realistic copper loss; a few per cent of rated voltage, so negligible core loss.`,
    },
    {
      id: 'm2q2', type: 'numeric',
      prompt: `An open-circuit test on a transformer's low-voltage winding gives $400\\ \\text{V}$ and $100\\ \\text{W}$. What is the core-loss resistance $R_c$, in ohms, referred to that winding?`,
      answer: 1600, unit: 'Ω', tolerance: 0.02,
      solution: `$$R_c = \\frac{V^2}{P} = \\frac{400^2}{100} = 1600\\ \\Omega$$

It is a fictitious resistance whose dissipation at rated voltage equals the measured core loss, and it is referred to the side on which the test was made.`,
      hint: `The core-loss resistance dissipates the measured power at the applied voltage.`,
    },
    {
      id: 'm2q3', type: 'numeric',
      prompt: `A $100\\ \\text{kVA}$ transformer has core loss $500\\ \\text{W}$ and full-load copper loss $1200\\ \\text{W}$. What is its efficiency at half load and unity power factor, in per cent?`,
      answer: 98.4, unit: '%', tolerance: 0.003,
      solution: `At half load the output is $0.5 \\times 100 = 50\\ \\text{kW}$ at unity power factor.

Core loss is constant: $500\\ \\text{W}$. Copper loss scales with the square of the load: $0.5^2 \\times 1200 = 300\\ \\text{W}$.

$$\\eta = \\frac{50\\,000}{50\\,000 + 500 + 300} = \\frac{50\\,000}{50\\,800} = 98.43\\ \\%$$

Maximum efficiency would occur where copper loss equals core loss, at $x = \\sqrt{500/1200} = 0.65$ of full load.`,
      hint: `Copper loss goes as the square of the load fraction; core loss does not change.`,
    },
    {
      id: 'm2q4', type: 'mcq',
      prompt: `For the same full-load efficiency, which design is better for a distribution transformer that spends most of its life at 25 % load?`,
      choices: [
        { text: `Low copper loss, high core loss`, why: 'High core loss is paid every hour regardless of load; at 25 % load the copper loss is only one sixteenth of its full-load value.' },
        { text: `Low core loss, higher copper loss`, correct: true, why: 'Correct. At light load the constant core loss dominates; reducing it saves energy all day.' },
        { text: `It makes no difference if the full-load efficiencies are equal`, why: 'Full-load efficiency says nothing about the energy lost over a day spent mostly at light load.' },
        { text: `Whichever has the higher leakage reactance`, why: 'Leakage reactance affects regulation and fault current, not losses directly.' },
      ],
      solution: `Copper loss scales with the square of load: at 25 % load it is 1/16 of the full-load figure. Core loss is the same at any load and is incurred 8760 hours a year while the transformer is energised.

For a lightly loaded transformer, energy losses are therefore dominated by core loss, and a design with low core loss — even at the cost of higher full-load copper loss — wins on all-day efficiency and lifetime cost. This is the argument for amorphous-core distribution transformers.`,
    },
    {
      id: 'm2q5', type: 'mcq',
      prompt: `A transformer has a per-unit series impedance of 5 %. Roughly what is the maximum current it can pass into a bolted short circuit at its secondary terminals, if the supply behind it is very strong?`,
      choices: [
        { text: `1.05 times rated current`, why: 'That would be the effect of a 5 % overload, not of a 5 % impedance limiting a fault.' },
        { text: `5 times rated current`, why: 'This confuses multiplying by the impedance with dividing by it.' },
        { text: `20 times rated current`, correct: true, why: 'Correct. Rated voltage across 0.05 per unit of impedance drives 1/0.05 = 20 per unit of current.' },
        { text: `Unlimited`, why: 'The transformer’s own leakage impedance limits the current even with an infinitely strong supply.' },
      ],
      solution: `In per-unit terms, rated voltage is 1.0 and rated current is 1.0. A bolted fault at the terminals leaves only the transformer's own series impedance in the circuit (with an infinitely strong supply):

$$I_{fault} = \\frac{1.0}{0.05} = 20\\ \\text{per unit}$$

That is why short-circuit impedance is specified, not merely accepted: it sets the fault current every downstream breaker must interrupt. The supply's own impedance, in reality, reduces it somewhat further.`,
    },
  ],

  problems: [
    {
      id: 'm2p1', level: 1,
      statement: `A $10\\ \\text{kVA}$, $2000/200\\ \\text{V}$ transformer gives these open-circuit readings on the low-voltage side: $200\\ \\text{V}$, $1.5\\ \\text{A}$, $60\\ \\text{W}$. Find $R_c$ and $X_m$ referred to the low-voltage side, then to the high-voltage side.`,
      solution: `**In-phase (core-loss) current:** $I_c = 60/200 = 0.30\\ \\text{A}$.

**Magnetising current:**

$$I_m = \\sqrt{1.5^2 - 0.30^2} = \\sqrt{2.25 - 0.09} = 1.47\\ \\text{A}$$

**Parameters on the LV side:**

$$R_c = \\frac{200^2}{60} = 667\\ \\Omega, \\qquad X_m = \\frac{200}{1.47} = 136\\ \\Omega$$

**Referred to the HV side**, multiply by $a^2 = 100$:

$$R_c = 66.7\\ \\text{k}\\Omega, \\qquad X_m = 13.6\\ \\text{k}\\Omega$$

The magnetising current is $1.5/50 = 3\\ \\%$ of rated LV current ($10\\,000/200 = 50\\ \\text{A}$) — typical for a small transformer.`,
      answer: `LV side: $R_c = 667\\ \\Omega$, $X_m = 136\\ \\Omega$. HV side: $66.7\\ \\text{k}\\Omega$ and $13.6\\ \\text{k}\\Omega$.`,
    },
    {
      id: 'm2p2', level: 2,
      statement: `Using the 50 kVA transformer of the worked example ($R_{eq} = 1.43\\ \\Omega$, $X_{eq} = 1.81\\ \\Omega$ on the 2400 V side), find the regulation at full load and 0.8 power factor **leading**. Explain the sign.`,
      solution: `For a leading load, $\\sin\\phi$ is negative: $\\cos\\phi = 0.8$, $\\sin\\phi = -0.6$.

$$\\Delta V \\approx I(R_{eq}\\cos\\phi + X_{eq}\\sin\\phi) = 20.8\\,(1.43 \\times 0.8 - 1.81 \\times 0.6) = 20.8\\,(1.144 - 1.086) = 1.2\\ \\text{V}$$

$$\\text{VR} \\approx \\frac{1.2}{2400} = 0.05\\ \\%$$

The regulation is almost zero. With a slightly more capacitive load it goes negative: the secondary voltage **rises** as load is applied.

**Why.** The drop across the leakage reactance, $jX_{eq}I$, is at 90° to the current. For a lagging current that drop adds to the terminal voltage in phase with it; for a leading current it subtracts. The resistive drop is always additive. When the reactive term exceeds the resistive one, the transformer's output rises with load. This is the mechanism behind the voltage rise seen on lightly loaded cable networks and the reason power-factor correction capacitors must be switched off at light load ([[circ-15|power-factor correction]]).`,
      answer: `About $+0.05\\ \\%$ — essentially zero. A leading load makes the reactive drop subtract; with more capacitive loading, regulation becomes negative and the voltage rises with load.`,
    },
    {
      id: 'm2p3', level: 3,
      statement: `Two $100\\ \\text{kVA}$ distribution transformers are offered for the same site:

- **A:** core loss $400\\ \\text{W}$, full-load copper loss $1500\\ \\text{W}$;
- **B:** core loss $250\\ \\text{W}$, full-load copper loss $2000\\ \\text{W}$.

The daily load is: 4 hours at full load, 8 hours at half load, 12 hours at no load, all at 0.8 power factor. Compare their full-load efficiencies and their all-day efficiencies. Which would you buy, and why might the answer change?`,
      solution: `**Full-load efficiency** (output $80\\ \\text{kW}$):

$$\\eta_A = \\frac{80}{80 + 0.4 + 1.5} = 97.7\\ \\%, \\qquad \\eta_B = \\frac{80}{80 + 0.25 + 2.0} = 97.3\\ \\%$$

A looks better.

**Energy out per day:** $4 \\times 80 + 8 \\times 40 = 640\\ \\text{kWh}$.

**Energy lost per day, A:**
- core: $24 \\times 0.40 = 9.6\\ \\text{kWh}$
- copper at full load: $4 \\times 1.5 = 6.0\\ \\text{kWh}$
- copper at half load: $8 \\times 1.5 \\times 0.25 = 3.0\\ \\text{kWh}$
- total $18.6\\ \\text{kWh}$

**Energy lost per day, B:**
- core: $24 \\times 0.25 = 6.0\\ \\text{kWh}$
- copper at full load: $4 \\times 2.0 = 8.0\\ \\text{kWh}$
- copper at half load: $8 \\times 2.0 \\times 0.25 = 4.0\\ \\text{kWh}$
- total $18.0\\ \\text{kWh}$

**All-day efficiency:**

$$\\eta_{A,day} = \\frac{640}{658.6} = 97.18\\ \\%, \\qquad \\eta_{B,day} = \\frac{640}{658.0} = 97.26\\ \\%$$

**B wins over the day**, despite losing at full load, because its lower core loss is paid for 24 hours while its higher copper loss is only paid for in proportion to the square of the load.

**Over the life.** The difference is $0.6\\ \\text{kWh}$ per day, about $220\\ \\text{kWh}$ a year, or roughly 9 MWh over a 40-year life — per transformer. Across a utility's hundreds of thousands of units, the choice is worth real money and real emissions.

**When the answer changes.** If the site is heavily loaded — an industrial transformer near full load most of the day — copper loss dominates and A becomes the better buy. The right choice depends on the load profile, which is why utilities evaluate tenders with separate prices for no-load and load losses rather than a single efficiency figure.`,
      answer: `Full load: A 97.7 %, B 97.3 %. All day: A 97.18 %, B 97.26 %. B is the better buy for a lightly loaded site; for a heavily loaded one A would be.`,
    },
  ],
}
