import type { WrittenLesson } from './index'

export const em09: WrittenLesson = {
  id: 'em-09',
  story: 'Every transformer on the grid hums and warms itself around the clock, even when nothing is connected to it. Billions of them, together, waste a measurable fraction of the world\u2019s electricity just magnetising and demagnetising their own iron. The reason lies in tiny regions inside the steel that flip, grudgingly, fifty times a second.',
  sections: [
    {
      stage: 'history',
      title: 'Ewing\u2019s loops, Steinmetz\u2019s law, Weiss\u2019s domains',
      blocks: [
        { kind: 'prose', text: `In the early 1880s James Alfred Ewing, then a professor in Tokyo, measured how iron's magnetisation lags behind the magnetising field: as the field cycles, the magnetisation traces a loop. He named the effect **hysteresis** (from the Greek for "lagging behind") in 1881 and showed that the area of the loop is energy lost as heat in each cycle.

Charles Proteus Steinmetz, at the start of his career in the early 1890s, measured hysteresis loss across many samples and found it rose with the peak flux density to a power of about 1.6 \u2014 the Steinmetz law, still the basis of core-loss estimates. In 1907 Pierre Weiss explained ferromagnetism by proposing that iron is divided into small regions \u2014 **domains** \u2014 each spontaneously magnetised to saturation, with the bulk magnetisation set by how the domains are aligned.

Material progress followed. Robert Hadfield's silicon steel (around 1900) raised resistivity and reduced losses; Norman Goss's grain-oriented steel (patented 1934) aligned the crystals so that magnetisation along the rolling direction is easy; amorphous metal ribbons appeared in transformers from the 1980s; ferrites were developed at Philips in the 1940s for high frequencies; and neodymium\u2013iron\u2013boron magnets (1984) transformed motors.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why the material decides the machine',
      blocks: [
        { kind: 'prose', text: `Iron's permeability is what makes transformers small and motors powerful ([[em-03|magnetic circuits]]). But iron has three properties that limit every design:

- **Saturation.** Above about 1.5\u20132.0 T, iron cannot carry more flux; its permeability collapses. That sets the size of every core: the flux needed divided by the allowable flux density gives the cross-section.
- **Hysteresis loss.** Energy lost every cycle as domains are pushed back and forth.
- **Eddy-current loss.** Energy lost to currents induced in the conducting iron itself ([[em-05|Lenz's law]]).

Together, hysteresis and eddy losses are the **core loss**, or **no-load loss**, of a transformer \u2014 paid every second it is energised, loaded or not. Over a transformer's forty-year life, the cost of its core loss can exceed its purchase price. Choosing magnetic materials is an economic decision as much as a technical one.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The B\u2013H loop',
      blocks: [
        { kind: 'prose', text: `Drive a winding on an iron ring with a slowly varying current and record $H$ (from the current, by Ampère's law) and $B$ (from the induced voltage in a second winding, by Faraday's law). Starting from demagnetised iron:

1. **Initial magnetisation.** $B$ rises slowly at first, then steeply as domains favourably oriented grow at the expense of others, then levels off as all are aligned: **saturation**.
2. **Retracing.** Reduce $H$ to zero: $B$ does not return to zero. A **remanent** flux density $B_r$ remains.
3. **Coercivity.** To bring $B$ back to zero, a reverse field $H_c$, the **coercive field**, is needed.
4. **The loop.** Cycling between positive and negative extremes traces a closed loop. The area inside it is the energy per cubic metre lost in each cycle.

**Soft** magnetic materials \u2014 transformer steel, ferrites, amorphous alloys \u2014 have narrow loops: low coercivity, easy to magnetise and demagnetise, low hysteresis loss. **Hard** materials \u2014 permanent magnets \u2014 have wide loops: high coercivity and remanence, resisting demagnetisation.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Domains and the friction of their walls',
      blocks: [
        { kind: 'prose', text: `Picture the iron as a mosaic of domains, each a tiny saturated magnet, pointing in various directions so that, overall, they cancel. Applying a field makes the boundaries between domains \u2014 **domain walls** \u2014 move, so that well-aligned domains grow. The walls do not glide smoothly: they snag on impurities, grain boundaries and strains, then jump free. That stick-slip motion is irreversible, and each jump dissipates energy. Reverse the field and the walls must be dragged back over the same obstacles. Hysteresis loss is the friction of domain walls.

The jumps are audible as **Barkhausen noise** (discovered in 1919 by amplifying the voltage in a pickup coil wound round iron being magnetised), and the stresses as domains rearrange are part of what makes transformers hum, at twice the supply frequency, through **magnetostriction**: the iron changes length slightly as it magnetises.

Eddy currents add a second loss. Iron conducts. A changing flux induces voltages round loops within it, driving currents that heat it. Thin, insulated laminations break those loops; adding silicon raises the iron's resistivity. Both reduce eddy loss.` },
        { kind: 'table',
          caption: 'Representative soft magnetic materials (typical values; grades vary).',
          head: ['Material', 'Saturation', 'Typical use', 'Notes'],
          rows: [
            ['Grain-oriented Si steel (CRGO)', '\u2248 2.0 T', 'Power transformers, 50/60 Hz', 'Laminations 0.23\u20130.35 mm; low loss along rolling direction'],
            ['Non-oriented Si steel', '\u2248 1.8\u20132.0 T', 'Motors and generators', 'Flux direction rotates in machines'],
            ['Amorphous alloy', '\u2248 1.5\u20131.6 T', 'Low-loss distribution transformers', 'Core loss much lower than CRGO; thin ribbon, brittle'],
            ['Nanocrystalline alloy', '\u2248 1.2 T', 'High-frequency transformers, CT cores, chokes', 'Very low loss to tens of kHz'],
            ['Mn\u2013Zn ferrite', '\u2248 0.4\u20130.5 T (falls with temperature)', 'SMPS transformers and inductors', 'Insulating: negligible eddy loss'],
            ['Iron powder / alloy powder', '\u2248 1\u20131.5 T', 'Chokes with DC bias', 'Distributed air gap'],
          ] },
      ],
    },
    {
      stage: 'physics',
      title: 'Separating the losses',
      blocks: [
        { kind: 'prose', text: `**Hysteresis loss** per cycle depends on the loop area, which grows with peak flux density; per second it is proportional to frequency. Steinmetz's empirical law, $P_h = k_h f B_{\\text{pk}}^{\\,n}$ with $n$ typically 1.6\u20132, captures it.

**Classical eddy loss** in a lamination of thickness $t$ and resistivity $\\rho$, with sinusoidal flux, is $P_e = \\frac{\\pi^2 t^2 f^2 B_{\\text{pk}}^2}{6\\rho}$ per unit volume. It grows with the *square* of frequency.

**Excess (anomalous) loss.** Real measurements exceed the sum of these two, because domain-wall motion concentrates eddy currents locally. A third term, roughly proportional to $f^{1.5}B^{1.5}$, is added in modern loss models.

The different frequency dependences let the losses be separated experimentally: measure total loss per cycle at two or more frequencies at the same flux density; the part that does not vary per cycle is hysteresis, the part that grows linearly with frequency per cycle is eddy (Problem 2).

**Saturation and non-linearity.** Near saturation, a small increase in flux requires a large increase in magnetising current. A transformer driven slightly above its design voltage draws a sharply peaked, harmonic-rich magnetising current. When a transformer is switched on at an unfavourable point of the voltage wave, the core can be driven deep into saturation, producing **inrush currents** many times the rated current for several cycles \u2014 a known challenge for transformer protection.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Core-loss laws',
      blocks: [
        { kind: 'equation',
          tex: 'P_{\\text{core}} = k_h f B_{\\text{pk}}^{\\,n} + k_e f^2 B_{\\text{pk}}^2 \\ (+\\ k_x f^{1.5} B_{\\text{pk}}^{1.5})',
          name: 'Core-loss separation (per unit mass or volume)',
          meaning: `Hysteresis loss grows linearly with frequency; classical eddy loss with its square; excess loss in between. Manufacturers publish loss curves (W/kg at given $B$ and $f$) measured by standard methods (Epstein frame, single-sheet tester).`,
          symbols: [
            { sym: 'k_h, k_e, k_x', desc: 'material coefficients', unit: 'varies' },
            { sym: 'n', desc: 'Steinmetz exponent', unit: '\u2014' },
          ] },
        { kind: 'equation',
          tex: 'P_e = \\frac{\\pi^2 t^2 f^2 B_{\\text{pk}}^2}{6\\rho}',
          name: 'Classical eddy loss in a lamination (per unit volume)',
          meaning: `For a thin lamination with sinusoidal flux and thickness small compared with the skin depth. Loss scales with thickness squared and inversely with resistivity \u2014 the two levers a steelmaker uses.`,
          symbols: [
            { sym: 't', desc: 'lamination thickness', unit: 'm' },
            { sym: '\\rho', desc: 'resistivity of the steel', unit: '\u03a9\u00b7m' },
          ] },
        { kind: 'equation',
          tex: 'W_{\\text{cycle}} = \\oint H\\,\\dd B',
          name: 'Hysteresis energy per cycle',
          meaning: `The area of the B\u2013H loop is the energy dissipated per cubic metre in each cycle. Multiply by frequency and volume for the hysteresis power.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'What thinner laminations buy',
      blocks: [
        { kind: 'example',
          title: 'Classical eddy loss in transformer steel',
          given: `Silicon steel with resistivity $4.8\\times10^{-7}\\ \\Omega$\u00b7m and density 7650 kg/m\u00b3, at 1.7 T peak and 50 Hz.`,
          find: `The classical eddy loss per kilogram for laminations of 0.35 mm and 0.23 mm.`,
          steps: [
            { text: `**0.35 mm, per cubic metre:**`, tex: 'P_e = \\frac{\\pi^2 (3.5\\times10^{-4})^2 \\times 50^2 \\times 1.7^2}{6\\times4.8\\times10^{-7}} = 3.03\\ \\mathrm{kW/m^3}' },
            { text: `**Per kilogram:**`, tex: '\\frac{3030}{7650} = 0.40\\ \\mathrm{W/kg}' },
            { text: `**0.23 mm:** scale by $(0.23/0.35)^2 = 0.43$:`, tex: '0.40\\times0.43 = 0.17\\ \\mathrm{W/kg}' },
          ],
          answer: `About 0.40 W/kg of classical eddy loss at 0.35 mm, falling to about 0.17 W/kg at 0.23 mm.`,
          check: `Total measured losses of modern grain-oriented grades at 1.7 T, 50 Hz are around 0.7\u20131.0 W/kg, the remainder being hysteresis and excess loss. Thinner laminations, laser domain refining (which subdivides domains and shortens wall travel) and higher silicon content all push the total down; each tenth of a watt per kilogram matters across a 30-tonne core running for decades.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Choosing materials',
      blocks: [
        { kind: 'prose', text: `**Power and distribution transformers:** grain-oriented silicon steel; amorphous cores for distribution transformers where no-load loss is valued highly.

**Motors and generators:** non-oriented silicon steel, because flux direction rotates in the stator teeth and yoke; thinner, higher-grade laminations for high-speed and high-frequency machines (EV traction motors).

**Switched-mode power supplies, resonant converters:** ferrites at tens to hundreds of kilohertz, nanocrystalline at lower frequencies and higher power.

**Current transformers:** high-permeability nickel\u2013iron or nanocrystalline cores for accuracy at low current.

**Permanent magnets:** NdFeB for highest energy (EV motors, wind generators), with dysprosium or terbium added for temperature stability; ferrite magnets for low cost; SmCo for high temperature.

**Magnetic shielding:** mu-metal (high-nickel alloys) at low frequency ([[phys-06|shielding]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing around the material',
      blocks: [
        { kind: 'prose', text: `**Choose the flux density.** Transformers run at around 1.5\u20131.7 T peak at rated voltage in grain-oriented steel, leaving margin for overvoltage; running higher reduces material but raises loss, magnetising current and noise.

**Value the losses.** Utilities compare transformers by total owning cost: purchase price plus capitalised no-load and load losses (A and B factors per watt). High loss valuation favours amorphous cores or better steel grades. Regulations (such as the EU Ecodesign requirements) set maximum loss levels.

**Watch harmonics and DC.** Harmonic voltages and DC bias (from geomagnetic storms, unbalanced converters or DC leakage) push cores towards saturation on one half-cycle, raising loss, noise and magnetising current.

**Inrush.** Transformer protection must not trip on energising inrush; relays detect its high second-harmonic content and restrain. Controlled switching (closing at the optimal point on the voltage wave, considering remanent flux) reduces it.

**Thermal limits of magnets.** Permanent magnets lose strength with temperature and can be permanently demagnetised by a combination of high temperature and opposing field (for instance during a motor short circuit). Machine design checks the worst case.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What simple loss laws cannot capture',
      blocks: [
        { kind: 'prose', text: `**Non-sinusoidal flux.** Steinmetz-type formulas assume sinusoidal excitation. Converter-fed cores see square or PWM voltages; modified equations (such as the improved generalised Steinmetz equation) or measured data for the actual waveform are needed.

**Minor loops and DC bias.** Small loops superimposed on a biased operating point lose energy differently from symmetrical loops.

**Manufacturing effects.** Cutting, punching and stacking stress the steel and degrade its properties near edges; burrs can short laminations together, creating eddy paths. Real cores lose more than material data suggest (building factors).

**Temperature and ageing.** Ferrite loss has a minimum at a design temperature and rises either side; some materials age magnetically.

**Microscopic physics.** Domain theory explains the behaviour qualitatively; quantitative prediction from first principles remains a research subject. Engineering relies on measurement.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e9q1', type: 'numeric',
      prompt: `Classical eddy loss is 0.40 W/kg at 50 Hz in a given lamination. What is it at 60 Hz at the same peak flux density?`,
      answer: 0.576, unit: 'W/kg', tolerance: 0.02,
      solution: `Eddy loss goes as $f^2$: $0.40 \\times (60/50)^2 = 0.40 \\times 1.44 = 0.576$ W/kg. (Hysteresis loss would rise only by 1.2\u00d7.)`,
      hint: `Scale by the square of the frequency ratio.`,
    },
    {
      id: 'e9q2', type: 'mcq',
      prompt: `What does the area enclosed by a material\u2019s B\u2013H loop represent?`,
      choices: [
        { text: `The energy stored in the material`, why: 'Stored energy is recovered; the loop area is not.' },
        { text: `The energy lost per unit volume in each magnetisation cycle`, correct: true, why: 'Correct.' },
        { text: `The material\u2019s permeability`, why: 'Permeability is the slope, not the area.' },
        { text: `The saturation flux density`, why: 'That is the height of the loop.' },
      ],
      solution: `Work done on the material per unit volume is $\\int H\\,\\dd B$. Over a closed cycle, the net work is the loop area: energy that does not come back, dissipated as heat by irreversible domain-wall motion.`,
    },
    {
      id: 'e9q3', type: 'mcq',
      prompt: `Which property distinguishes a material suitable for permanent magnets from one suited to transformer cores?`,
      choices: [
        { text: `High saturation flux density`, why: 'Both benefit from high saturation.' },
        { text: `High coercivity (a wide loop), resisting demagnetisation`, correct: true, why: 'Correct.' },
        { text: `Low electrical resistivity`, why: 'Not the defining property.' },
        { text: `Low remanence`, why: 'Magnets need high remanence.' },
      ],
      solution: `Permanent magnets need high remanence (strong field when no current flows) and high coercivity (to resist being demagnetised): a wide loop. Transformer cores need the opposite: a narrow loop with low coercivity, so that cycling wastes little energy.`,
    },
    {
      id: 'e9q4', type: 'mcq',
      prompt: `Why are ferrites used for high-frequency transformers instead of silicon steel?`,
      choices: [
        { text: `They saturate at a higher flux density`, why: 'Ferrites saturate lower, around 0.4\u20130.5 T.' },
        { text: `They are electrical insulators, so eddy-current loss \u2014 which grows with frequency squared \u2014 is negligible`, correct: true, why: 'Correct.' },
        { text: `They have higher permeability`, why: 'Silicon steel is comparable or higher; the decisive difference is resistivity.' },
        { text: `They are stronger mechanically`, why: 'Ferrites are brittle.' },
      ],
      solution: `At tens to hundreds of kilohertz, eddy losses in steel would be enormous. Ferrites are ceramics with very high resistivity, so eddy currents barely flow. The price is low saturation flux density and temperature-dependent properties.`,
    },
    {
      id: 'e9q5', type: 'mcq',
      prompt: `Why does a transformer often draw a very large current for a few cycles when first energised?`,
      choices: [
        { text: `Because the load starts at that moment`, why: 'It happens on no load too.' },
        { text: `Because, depending on the switching instant and remanent flux, the core is driven far into saturation, where its magnetising inductance collapses`, correct: true, why: 'Correct: magnetising inrush.' },
        { text: `Because the winding resistance is zero when cold`, why: 'Resistance is not the cause.' },
        { text: `Because of capacitor charging`, why: 'Transformers are inductive.' },
      ],
      solution: `Flux must follow the integral of voltage. Energised at a voltage zero, the flux would swing to twice its normal peak (plus any remanence) \u2014 far beyond saturation. The magnetising current then becomes many times rated, peaky and rich in second harmonic, decaying over many cycles. Protection relays recognise the second harmonic to avoid tripping.`,
    },
  ],

  problems: [
    {
      id: 'e9p1', level: 1,
      statement: `A transformer core of 2000 kg operates at 1.7 T and 50 Hz, where the steel\u2019s loss is 0.85 W/kg. Find its core loss and the energy wasted per year if energised continuously. At 0.10 \u20ac/kWh, what does it cost per year?`,
      solution: `Core loss: $2000 \\times 0.85 = 1.70$ kW (plus a building factor in practice, perhaps 10\u201320 %).

Energy per year: $1.70 \\times 8760 = 14.9$ MWh.

Cost: $14\\,900 \\times 0.10 = 1490$ \u20ac per year \u2014 every year, loaded or not, for perhaps 40 years.`,
      answer: `1.7 kW; about 14.9 MWh per year; about 1490 \u20ac per year.`,
    },
    {
      id: 'e9p2', level: 2,
      statement: `A sample of core steel is tested at 1.5 T peak. Total loss is 0.80 W/kg at 50 Hz and 1.12 W/kg at 60 Hz. Assuming only hysteresis ($\\propto f$) and eddy ($\\propto f^2$) components, separate them at 50 Hz and predict the loss at 400 Hz.`,
      solution: `Write $P = af + bf^2$.

At 50 Hz: $50a + 2500b = 0.80$. At 60 Hz: $60a + 3600b = 1.12$.

Divide by $f$ (loss per cycle): $a + 50b = 0.016$; $a + 60b = 0.01867$. Subtract: $10b = 0.002667$, $b = 2.667\\times10^{-4}$; $a = 0.016 - 0.01333 = 0.002667$.

At 50 Hz: hysteresis $= 50a = 0.133$ W/kg; eddy $= 2500b = 0.667$ W/kg.

That is an unusually eddy-dominated sample \u2014 plausible for thick, low-silicon laminations.

At 400 Hz: $400a + 160\\,000b = 1.07 + 42.7 = 43.7$ W/kg.

The eddy term, growing with $f^2$, explodes at 400 Hz. Aircraft electrical systems run at 400 Hz and use much thinner laminations (0.1 mm or less) or special alloys for this reason. (Excess loss, ignored here, would make the separation and extrapolation less clean; real separations use several frequencies.)`,
      answer: `At 50 Hz: hysteresis \u2248 0.13 W/kg, eddy \u2248 0.67 W/kg. Predicted 400 Hz loss \u2248 44 W/kg \u2014 dominated by eddy loss, hence thin laminations for 400 Hz equipment.`,
    },
    {
      id: 'e9p3', level: 3,
      statement: `A utility is choosing a 1000 kVA distribution transformer. Option A (grain-oriented steel) costs 12 000 \u20ac with 1.0 kW no-load loss and 9.0 kW full-load copper loss. Option B (amorphous core) costs 14 500 \u20ac with 0.35 kW no-load loss and 9.5 kW full-load copper loss. The average load is 40 % of rating; energy costs 0.10 \u20ac/kWh; use a 25-year life without discounting for a first estimate.

Compare total owning cost. Then discuss what changes the answer, and the practical drawbacks of amorphous cores.`,
      solution: `**Annual losses.** Copper loss scales with load squared: at 40 % load, $0.16 \\times$ full-load loss.

*A:* no-load $1.0 \\times 8760 = 8760$ kWh; load $9.0 \\times 0.16 \\times 8760 = 12\\,614$ kWh. Total 21\\,374 kWh/yr \u2192 2137 \u20ac/yr.

*B:* no-load $0.35 \\times 8760 = 3066$ kWh; load $9.5 \\times 0.16 \\times 8760 = 13\\,315$ kWh. Total 16\\,381 kWh/yr \u2192 1638 \u20ac/yr.

**Over 25 years (undiscounted):**

*A:* $12\\,000 + 25 \\times 2137 = 65\\,400$ \u20ac.

*B:* $14\\,500 + 25 \\times 1638 = 55\\,500$ \u20ac.

B saves about 9900 \u20ac over its life; the 2500 \u20ac premium pays back in about five years.

**Note the structure.** Because the transformer runs at 40 % average load, its no-load loss \u2014 constant around the clock \u2014 is a large share of its total energy loss. Lightly loaded distribution transformers are exactly where amorphous cores pay off. A heavily loaded transformer would weigh copper loss more.

**What changes the answer.**
- *Discounting:* at a positive discount rate, future savings count less; with, say, 6 %, the 25-year present value of the annual saving (\u2248 500 \u20ac) is about 6400 \u20ac \u2014 B still wins, by less.
- *Energy price* and *carbon cost:* higher values favour B.
- *Load profile:* higher utilisation reduces B's advantage, and its slightly higher copper loss matters more.
- *Regulation:* minimum efficiency rules may make the choice for you.

**Drawbacks of amorphous cores.**
- Lower saturation (\u2248 1.56 T): larger cross-section, heavier and bulkier cores.
- Thin, brittle ribbon (\u2248 25 \u00b5m): harder manufacturing, more sensitive to mechanical stress; somewhat higher noise in some designs.
- Short-circuit withstand and tank size must be designed carefully.
- Fewer suppliers; price depends on a specialised supply chain.

**The general method** \u2014 total owning cost with capitalised losses \u2014 is how utilities buy transformers, and it is where materials physics turns into money.`,
      answer: `Annual losses: A \u2248 21.4 MWh (2137 \u20ac), B \u2248 16.4 MWh (1638 \u20ac). 25-year owning cost: A \u2248 65.4 k\u20ac, B \u2248 55.5 k\u20ac \u2014 B pays back its premium in ~5 years, mainly through lower no-load loss at 40 % load. Discounting, energy price, load profile and regulation change the margin; amorphous cores are larger, brittle and need careful mechanical design.`,
    },
  ],
}
