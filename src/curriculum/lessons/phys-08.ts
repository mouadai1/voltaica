import type { WrittenLesson } from './index'

export const phys08: WrittenLesson = {
  id: 'phys-08',
  story: 'In 1746 a Leiden professor\u2019s assistant held a jar of water with a wire in it while the electrical machine turned. When he touched the wire with his other hand, the shock went through his arms and chest. "I thought I was done for," his master wrote. Electricity could be stored \u2014 and stored electricity could hit hard.',
  sections: [
    {
      stage: 'history',
      title: 'The Leyden jar, and what was really stored',
      blocks: [
        { kind: 'prose', text: `In October 1745 Ewald Georg von Kleist, a Pomeranian cleric, charged a medicine bottle partly filled with water through a nail in its cork, and found it gave a shock far stronger than the machine alone. Early in 1746 Pieter van Musschenbroek in Leiden made the same discovery independently and wrote to the Paris Academy about it, and the name stuck: the **Leyden jar**. Within months, demonstrators were sending shocks through lines of hundreds of people holding hands.

Nobody knew where the electricity was stored. The water? The glass? Franklin settled it around 1747–49 by charging a jar, pouring the water into another vessel, and finding the new water uncharged — while the empty jar, refilled with fresh water, still gave a full shock. The charge was on the glass: positive on one face, negative on the other. The jar was two conductors separated by an insulator, and the insulator was where the action lay. Franklin then made a flat version — a pane of glass with foil on both sides — and connected several together, calling the arrangement a "battery", by analogy with a battery of cannon.

In 1837 Faraday measured how the stored charge depends on the insulating material, comparing shellac, glass and sulphur against air with two identical spherical capacitors, and found each multiplied the capacity by a definite factor. He called it the **specific inductive capacity**. We call it the relative permittivity.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why store charge?',
      blocks: [
        { kind: 'prose', text: `A battery stores energy chemically and releases it slowly. A capacitor stores it in an electric field and can release it in microseconds. Many problems need exactly that:

- **Smoothing.** A rectifier delivers current in pulses; a converter's switches chop it at tens of kilohertz. A capacitor absorbs the pulses and keeps the voltage steady.
- **Decoupling.** A digital chip's current changes in nanoseconds. No supply wiring can respond that fast; a small capacitor beside the chip supplies the transient.
- **Timing and filtering.** Combined with resistance, a capacitor sets time constants ([[circ-09|first-order circuits]]) and separates frequencies.
- **Power factor correction.** In AC systems, capacitors supply the reactive current that motors draw, relieving the network.
- **Pulse power.** Defibrillators, camera flashes, lasers and fusion experiments dump stored energy in a burst.

And capacitance is everywhere whether you want it or not: between conductors on a circuit board, between a cable core and its screen, between a transistor's terminals. Much high-frequency and high-voltage engineering is managing capacitance nobody designed.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Charge in proportion to voltage',
      blocks: [
        { kind: 'prose', text: `Take two conductors and move charge $Q$ from one to the other, leaving $+Q$ on one and $-Q$ on the other. A field appears between them, and with it a potential difference $V$. Double the charge and, by superposition, every field doubles — and so does $V$. The ratio $Q/V$ is therefore a constant that depends only on the geometry and on the material between the conductors. That ratio is the **capacitance**.

For two parallel plates of area $A$ a small distance $d$ apart, [[phys-06|Gauss's law]] gives a uniform field $\\sigma/\\varepsilon_0$ between them, so $V = Qd/(\\varepsilon_0 A)$, and the capacitance is $\\varepsilon_0 A/d$. Bigger plates hold more charge at the same voltage; a smaller gap lets the same charge produce a smaller voltage.

Fill the gap with a dielectric and, as [[phys-03|Faraday's measurements]] showed, the capacitance rises by $\\varepsilon_r$. The bound charges of the polarised dielectric partly cancel the field of the free charges on the plates, so the same voltage holds more free charge.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Where the energy lives',
      blocks: [
        { kind: 'prose', text: `Charging a capacitor is pushing charge uphill against a rising voltage. The first coulomb goes across easily, because the voltage is still zero; the last fights the full voltage. On average you push against half the final voltage — which is where the famous factor of a half in $\\frac{1}{2}CV^2$ comes from.

Where does that energy go? Not into the plates. It is stored in the **field** between them, at a density that depends only on how strong the field is and on the material. Every cubic metre of space with a field in it holds energy. A capacitor is simply a device for making a strong field in a well-defined volume.

That viewpoint explains the design rules at once. To store more energy you need more volume of field, a stronger field, or a material with higher permittivity. The field is limited by breakdown. So the energy a dielectric can store per unit volume is fixed by its permittivity and its strength \u2014 and that one number largely decides which capacitor technology suits which job.` },
        { kind: 'sim', sim: 'capacitor-lab', title: 'Parallel-plate capacitor bench', caption: 'Plate area, gap and voltage, with a choice of dielectric. The readouts include the field in the gap and the breakdown margin, computed from the material\u2019s strength.', task: 'Start with air, 100 cm\u00b2, and a gap of about 0.5 mm. Raise the voltage until the breakdown margin falls to 1: you will be near 1.5 kV, the 3 MV/m of air. Now switch to polypropylene and shrink the gap to about 10 \u00b5m. Notice how much the capacitance jumps, and how the energy density climbs by orders of magnitude while the margin stays comfortable. Then try X7R ceramic and raise the voltage: the effective capacitance falls as the field rises. That is the bias derating you will design around in the trial at the end of this lesson.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Energy density, and why dielectrics differ so much',
      blocks: [
        { kind: 'prose', text: `For a parallel-plate capacitor, the stored energy $\\frac{1}{2}CV^2$ can be rewritten using $C = \\varepsilon A/d$ and $V = Ed$ as $\\frac{1}{2}\\varepsilon E^2 \\times Ad$: energy density times volume. The result $u = \\frac{1}{2}\\varepsilon E^2$ holds for any field in any linear material, not just in capacitors.

The maximum useful energy density is therefore $\\frac{1}{2}\\varepsilon E_{\\text{bd}}^2$, and because the breakdown field enters squared, strength matters more than permittivity:

- **Air**: $\\varepsilon_r = 1$, about 3 MV/m. Maximum about 40 J/m³.
- **Polypropylene film**: $\\varepsilon_r = 2.2$, a few hundred MV/m. Maximum of order a few J/cm³ — a hundred thousand times air. Film capacitors are run well below that, but the advantage remains enormous.
- **Class 1 ceramic (C0G)**: modest permittivity, very stable with temperature and voltage.
- **Class 2 ceramic (X7R)**: permittivity in the thousands, so very high capacitance per volume at low voltage — but it is ferroelectric, and its permittivity falls steeply with applied field and with temperature extremes.

The bias effect is not a defect to be engineered away: it is how ferroelectrics work. An X7R capacitor at its rated voltage can deliver well under half its nominal capacitance. Datasheets publish the curve; designs that ignore it fail.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The defining relations',
      blocks: [
        { kind: 'equation',
          tex: 'C = \\frac{Q}{V}, \\qquad C_{\\text{plates}} = \\frac{\\varepsilon_r \\varepsilon_0 A}{d}',
          name: 'Capacitance',
          meaning: `The charge stored per volt, fixed by geometry and material. For parallel plates (gap much smaller than the plate size) it is proportional to area and permittivity and inversely proportional to the gap. A farad is a coulomb per volt \u2014 an enormous unit; practical capacitors range from picofarads to farads.`,
          symbols: [
            { sym: 'C', desc: 'capacitance', unit: 'F' },
            { sym: 'A', desc: 'plate area', unit: 'm\u00b2' },
            { sym: 'd', desc: 'gap', unit: 'm' },
          ] },
        { kind: 'derivation',
          title: 'The energy stored',
          steps: [
            { tex: '\\dd W = v\\,\\dd q = \\frac{q}{C}\\,\\dd q', why: 'Moving a small extra charge $\\dd q$ across when the capacitor already holds $q$ costs the present voltage $v = q/C$ times $\\dd q$.' },
            { tex: 'W = \\int_0^Q \\frac{q}{C}\\,\\dd q = \\frac{Q^2}{2C} = \\tfrac{1}{2}CV^2', why: 'Sum from empty to full. The half appears because the voltage rises linearly from zero as charge is added.' },
            { tex: 'W = \\tfrac{1}{2}\\frac{\\varepsilon A}{d}(Ed)^2 = \\tfrac{1}{2}\\varepsilon E^2 \\cdot Ad', why: 'Substitute the plate formula and $V = Ed$. The result is an energy density times the volume between the plates.' },
          ],
          result: `The energy is $\\frac{1}{2}CV^2$, and it resides in the field at a density $u = \\frac{1}{2}\\varepsilon E^2$. Because the energy goes as $V^2$, doubling the voltage quadruples it; but only up to the breakdown field, so the dielectric\u2019s strength is the ultimate limit on energy density.` },
        { kind: 'equation',
          tex: 'u = \\tfrac{1}{2}\\varepsilon E^2, \\qquad u_{\\max} = \\tfrac{1}{2}\\varepsilon_r\\varepsilon_0 E_{\\text{bd}}^2',
          name: 'Energy density in a field',
          meaning: `Energy per cubic metre stored wherever there is an electric field. Its maximum for a material is the figure of merit for energy-storage capacitors \u2014 strength counts twice, permittivity once.`,
          symbols: [{ sym: 'u', desc: 'energy density', unit: 'J/m\u00b3' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Air versus film',
      blocks: [
        { kind: 'example',
          title: 'Two capacitors with the same plates',
          given: `Plates of area $100\\ \\text{cm}^2$. First with a 1.0 mm air gap; then with a 10 \u00b5m polypropylene film ($\\varepsilon_r = 2.2$).`,
          find: `The capacitance in each case, and the energy stored at 500 V.`,
          steps: [
            { text: `**Air, 1 mm:**`, tex: 'C = \\frac{8.854\\times10^{-12}\\times0.01}{10^{-3}} = 88.5\\ \\mathrm{pF}' },
            { text: `**Energy at 500 V in air:**`, tex: 'W = \\tfrac{1}{2}\\times88.5\\times10^{-12}\\times500^2 = 11\\ \\mu\\mathrm{J}' },
            { text: `**Polypropylene, 10 \u00b5m:**`, tex: 'C = \\frac{2.2\\times8.854\\times10^{-12}\\times0.01}{10^{-5}} = 19.5\\ \\mathrm{nF}' },
            { text: `**Energy at 500 V:**`, tex: 'W = \\tfrac{1}{2}\\times19.5\\times10^{-9}\\times500^2 = 2.4\\ \\mathrm{mJ}' },
            { text: `**Field in the film** \u2014 check it is safe:`, tex: 'E = \\frac{500}{10^{-5}} = 50\\ \\mathrm{MV/m}' },
          ],
          answer: `88.5 pF and 11 \u00b5J with air; 19.5 nF and 2.4 mJ with film \u2014 220 times more for the same plates, from a hundredfold thinner gap and a 2.2-fold permittivity.`,
          check: `50 MV/m would break down air sixteen times over, but is comfortably within polypropylene\u2019s strength of several hundred MV/m. Air could not have been used at a 10 \u00b5m gap and 500 V at all. A thin, strong film is why a capacitor that would fill a room with air plates fits in your hand. Real film capacitors roll or stack metres of metallised film to get microfarads.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Capacitor technologies and what they are for',
      blocks: [
        { kind: 'table',
          caption: 'The main families, by what decides their use.',
          head: ['Technology', 'Strengths', 'Weaknesses', 'Typical use'],
          rows: [
            ['Polypropylene film', 'Low loss, self-healing, high ripple current, stable', 'Bulky per \u00b5F', 'DC links, snubbers, AC filters, power factor correction'],
            ['Aluminium electrolytic', 'Very high capacitance per volume', 'Polarised, ESR rises with age and cold, wears out with heat', 'Bulk smoothing after rectifiers'],
            ['C0G / NP0 ceramic', 'Stable with voltage and temperature, low loss', 'Low capacitance per volume', 'Timing, filters, RF, resonant circuits'],
            ['X7R / X5R ceramic', 'High capacitance in tiny packages', 'Loses capacitance with DC bias and temperature; can crack', 'Decoupling, local bypass'],
            ['Supercapacitor', 'Farads; very high power', 'Low voltage per cell (~2.7 V), self-discharge', 'Hold-up, regenerative braking, peak shaving'],
          ] },
        { kind: 'prose', text: `In power systems, shunt capacitor banks correct power factor at substations and industrial sites; series capacitors increase the transfer capacity of long lines; and capacitive voltage transformers measure transmission voltages. In microgrids and converters, the DC-link capacitor is the energy buffer between the source and the inverter, and its sizing sets how the system rides through disturbances.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Choosing and derating',
      blocks: [
        { kind: 'prose', text: `**Size by energy, not just capacitance.** For a hold-up or ride-through requirement, the energy available between the starting voltage and the lowest voltage the load tolerates is $\\frac{1}{2}C(V_1^2 - V_2^2)$. Only that window is usable.

**Ripple current heats capacitors.** Current through the equivalent series resistance (ESR) dissipates power inside. Electrolytic life roughly halves for each 10 °C rise in core temperature, so ripple-current rating, not capacitance, often decides the size of a DC-link bank.

**Derate the voltage.** Film and ceramic capacitors are commonly run at a fraction of their rating for reliability; electrolytics have a surge rating that must not be exceeded.

**Mind the DC bias.** A 10 \u00b5F X7R capacitor at its rated voltage may provide 3 \u00b5F. Choose a higher voltage rating or a larger case size, and check the manufacturer's bias curve.

**Discharge before touching.** A charged capacitor keeps its voltage after the supply is removed. Power equipment includes bleed resistors that discharge DC links to a safe level within a specified time, and maintenance procedures verify zero voltage before work.

**Unwanted capacitance.** Inter-winding capacitance in transformers and motors couples fast switching edges to earth, causing common-mode currents and bearing damage in inverter-fed motors. Stray capacitance between conductors on a circuit board couples noise. These are managed by layout, shielding and filtering.` },
        { kind: 'trial', trial: 'capacitor-bench', note: 'Three design briefs. Each gives a requirement \u2014 capacitance, voltage, energy, temperature \u2014 and you choose the dielectric and geometry. The bench enforces breakdown margins and real dielectric behaviour, including the derating you just met.' },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the ideal capacitor leaves out',
      blocks: [
        { kind: 'prose', text: `**Real capacitors are not pure capacitance.** They have series resistance (ESR), series inductance (ESL) from leads and internal structure, and parallel leakage. Above its self-resonant frequency a capacitor behaves as an inductor, which is why decoupling uses several sizes in parallel and keeps them physically close to the load.

**Fringing.** $\\varepsilon A/d$ assumes the plates are large compared with the gap. At the edges the field spreads out and strengthens; the extra capacitance and the edge stress matter in small structures and high-voltage design.

**Dielectric absorption.** After a capacitor is discharged and the short removed, some of its voltage creeps back as slowly polarising dipoles relax. It matters in precision sample-and-hold circuits, and is a shock hazard in large high-voltage capacitors, which are stored with their terminals shorted.

**Non-linear and lossy dielectrics.** Permittivity varies with frequency, temperature and voltage, and polarisation lags the field, dissipating energy (quantified by the loss tangent). The simple formulas hold for linear, lossless materials only.

**Ageing.** Electrolytics dry out; film capacitors lose capacitance as self-healing clears small faults; ceramics age logarithmically in capacitance. Design for end-of-life values, not new ones.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p8q1', type: 'numeric',
      prompt: `How much energy is stored in a $470\\ \\mu\\text{F}$ capacitor charged to $400\\ \\text{V}$?`,
      answer: 37.6, unit: 'J', tolerance: 0.02,
      solution: `$$W = \\tfrac{1}{2}CV^2 = \\tfrac{1}{2} \\times 470\\times10^{-6} \\times 400^2 = 37.6\\ \\text{J}$$

Enough to be dangerous: a DC link of this size must have a bleed resistor and must be checked for zero voltage before anyone works on it.`,
      hint: `$W = \\tfrac{1}{2}CV^2$.`,
    },
    {
      id: 'p8q2', type: 'mcq',
      prompt: `A parallel-plate capacitor is charged and then disconnected from the supply. The plates are pulled further apart. What happens?`,
      choices: [
        { text: `The charge falls and the voltage stays constant`, why: 'Disconnected, the charge has nowhere to go; it is the voltage that changes.' },
        { text: `The charge stays constant, the capacitance falls, so the voltage and the stored energy rise`, correct: true, why: 'Correct. The work done pulling the plates apart against their attraction goes into the stored energy.' },
        { text: `Nothing changes`, why: 'The capacitance depends on the gap.' },
        { text: `The energy falls because the field is weaker`, why: 'At constant charge the field between plates stays the same, $\\sigma/\\varepsilon_0$, and the volume grows.' },
      ],
      solution: `Isolated, the charge $Q$ is fixed. $C = \\varepsilon A/d$ falls as $d$ grows, so $V = Q/C$ rises in proportion to $d$. The energy $Q^2/2C$ rises too. In field terms: the field between the plates depends only on the surface charge density, which is unchanged, but the volume of field grows. The extra energy comes from the mechanical work done separating plates that attract each other. This is how electrostatic generators and some sensors raise voltage.`,
    },
    {
      id: 'p8q3', type: 'mcq',
      prompt: `Why is breakdown strength more important than permittivity for a dielectric\u2019s maximum energy density?`,
      choices: [
        { text: `Because permittivity does not affect energy at all`, why: 'It does, linearly.' },
        { text: `Because maximum energy density goes as $\\varepsilon E_{\\text{bd}}^2$: strength enters squared, permittivity only once`, correct: true, why: 'Correct.' },
        { text: `Because high-permittivity materials cannot be made thin`, why: 'Thickness is a manufacturing question, not the reason.' },
        { text: `Because breakdown strength sets the capacitance`, why: 'Capacitance depends on permittivity and geometry, not strength.' },
      ],
      solution: `$u_{\\max} = \\frac{1}{2}\\varepsilon_r\\varepsilon_0 E_{\\text{bd}}^2$. Doubling the strength quadruples the maximum energy density; doubling the permittivity only doubles it. That is why polypropylene, with modest permittivity but very high strength, is the choice for energy-storage and pulse capacitors, while high-permittivity ceramics, with lower strength and strong bias dependence, are used where small size at low voltage matters more than stored energy.`,
    },
    {
      id: 'p8q4', type: 'mcq',
      prompt: `A designer places a "10 \u00b5F, 25 V" X7R ceramic capacitor on a 24 V rail and finds the ripple much larger than calculated. The most likely reason?`,
      choices: [
        { text: `The capacitor is counterfeit`, why: 'Possible, but not the most likely explanation.' },
        { text: `At 24 V DC bias the X7R permittivity has fallen, leaving a small fraction of the nominal 10 \u00b5F`, correct: true, why: 'Correct. Class 2 ceramics lose much of their capacitance near rated voltage.' },
        { text: `Ceramic capacitors cannot be used on DC`, why: 'They are used on DC everywhere; the issue is the bias effect.' },
        { text: `The ESR is too high`, why: 'Ceramic capacitors have very low ESR.' },
      ],
      solution: `X7R is a ferroelectric dielectric whose permittivity falls steeply with applied field. Near its rated voltage, the effective capacitance can be a fraction of the nominal value \u2014 often 20\u201350 %. The remedy is a higher voltage rating or a larger case (thicker layers mean a lower field for the same voltage), checked against the manufacturer\u2019s bias curve.`,
    },
    {
      id: 'p8q5', type: 'mcq',
      prompt: `Franklin poured the water out of a charged Leyden jar into another vessel and found the new water uncharged, while the empty jar, refilled, still gave a full shock. What did this show?`,
      choices: [
        { text: `That water cannot hold charge`, why: 'Water can carry charge; the point is where the charge was held in the jar.' },
        { text: `That the charge was held on the glass, as opposite charges on its two faces`, correct: true, why: 'Correct. The dielectric between the conductors is where the field and energy reside.' },
        { text: `That the shock came from the electrical machine, not the jar`, why: 'The jar had been disconnected; the shock was stored.' },
        { text: `That charge is created by pouring`, why: 'Charge is conserved.' },
      ],
      solution: `The water and the outer foil were just conductors that brought charge to the two faces of the glass. The charge sat on the glass surfaces, held by its mutual attraction across the dielectric, and the field and stored energy lived in the glass. Removing the water removed nothing of importance. This was the first clear evidence that the insulator between the plates is the heart of a capacitor.`,
    },
  ],

  problems: [
    {
      id: 'p8p1', level: 1,
      statement: `A camera flash charges a $100\\ \\mu\\text{F}$ capacitor to $330\\ \\text{V}$ and discharges it through the flash tube in about 1 ms.

Find the stored energy, the charge, and the average power during the flash.`,
      solution: `**Energy:**

$$W = \\tfrac{1}{2} \\times 100\\times10^{-6} \\times 330^2 = 5.45\\ \\text{J}$$

**Charge:**

$$Q = CV = 100\\times10^{-6} \\times 330 = 33\\ \\text{mC}$$

**Average power** over 1 ms:

$$P = \\frac{5.45}{10^{-3}} = 5.4\\ \\text{kW}$$

A small battery could not deliver kilowatts; it could deliver a few watts for a few seconds to charge the capacitor. The capacitor converts a low-power, long-duration source into a high-power, short-duration pulse. That conversion is the whole point of pulse-power systems, from flashes to defibrillators to pulsed lasers.`,
      answer: `$5.45$ J, $33$ mC, about $5.4$ kW average during the 1 ms flash.`,
    },
    {
      id: 'p8p2', level: 2,
      statement: `A 10 kW inverter runs from a DC link that is nominally at 700 V. If the input source drops out, the inverter must keep running at full power for 5 ms, and it shuts down below 550 V.

Size the DC-link capacitance. Then explain why the capacitor bank in practice is usually larger than this calculation gives.`,
      solution: `**Energy required:**

$$W = P t = 10\\,000 \\times 0.005 = 50\\ \\text{J}$$

**Usable energy** between 700 V and 550 V:

$$W = \\tfrac{1}{2}C\\left(V_1^2 - V_2^2\\right) = \\tfrac{1}{2}C\\left(490\\,000 - 302\\,500\\right) = 93\\,750\\,C$$

**Capacitance:**

$$C = \\frac{50}{93\\,750} = 533\\ \\mu\\text{F}$$

Note how much of the energy is unusable: at 550 V the capacitor still holds $\\frac{1}{2} \\times 533\\times10^{-6} \\times 550^2 = 81$ J, more than it delivered. Only the window between the two voltages counts.

**Why real banks are larger.**

1. *Ripple current.* The inverter draws current at its switching frequency and at twice the output frequency (for single-phase). That current heats the capacitors through their ESR, and the bank is often sized to share the ripple across enough capacitors to keep their temperature, and therefore their life, acceptable.
2. *End-of-life capacitance.* Electrolytics lose capacitance as they age, often 20 % by end of life, and tolerance is typically \u00b120 %. Size for the worst case.
3. *Temperature.* Electrolytic capacitance falls and ESR rises sharply in the cold.
4. *Voltage stability during transients.* The DC link must absorb load steps and regenerated energy without overshooting the device ratings.

Typically the ripple-current requirement dominates for electrolytics; for film capacitors, which carry ripple much better, the hold-up or voltage-ripple requirement more often decides.`,
      answer: `About $533\\ \\mu$F from the energy window $\\frac{1}{2}C(V_1^2 - V_2^2) = 50$ J. Real banks are larger for ripple-current heating, tolerance and ageing, cold-temperature performance and transient voltage limits.`,
    },
    {
      id: 'p8p3', level: 3,
      statement: `You need 10 \u00b5F of effective capacitance across a 48 V bus in an outdoor converter where the internal temperature ranges from \u221220 \u00b0C to +85 \u00b0C. Candidates: a polypropylene film capacitor, an aluminium electrolytic, and stacked X7R MLCCs rated 100 V.

For each, estimate what limits it and what you would need to specify. Recommend a solution and justify it.`,
      solution: `**X7R MLCCs, 100 V rated.** At 48 V they operate at roughly half rated voltage. Bias derating at that level is typically 40\u201360 % for X7R, depending heavily on case size and layer thickness \u2014 check the manufacturer's curve. Temperature: X7R is specified for \u00b115 % over \u221255 to +125 \u00b0C, so the range here is covered. Combining, a "10 \u00b5F" MLCC might deliver 4\u20136 \u00b5F; to guarantee 10 \u00b5F effective you need roughly two to three times the nominal capacitance. Mechanical risk: large MLCCs crack under board flexure or thermal cycling, and a cracked MLCC can fail short. Use flexible-termination parts or split across several smaller ones. Advantages: tiny ESR and ESL, ideal for high-frequency ripple.

**Aluminium electrolytic.** Capacitance is near nominal at room temperature (tolerance \u00b120 %), but at \u221220 \u00b0C ESR rises steeply \u2014 several-fold \u2014 and capacitance falls. At +85 \u00b0C, life is the issue: a 2000-hour, 105 \u00b0C part runs about 2000 \u00d7 2^((105\u221285)/10) = 8000 hours at 85 \u00b0C core temperature, under a year of continuous operation, before ripple heating is included. You would need a long-life series (10 000 h at 105 \u00b0C or more), a 63 V rating for margin, and a ripple-current check.

**Polypropylene film.** Stable capacitance over the whole range (polypropylene's temperature coefficient is a few hundred ppm/K, a fraction of a per cent over this range), no bias derating, self-healing failure mode, long life, excellent ripple handling. The cost: volume. A 10 \u00b5F, 63 V film capacitor is many times larger than the MLCC stack.

**Recommendation.** For an outdoor converter where reliability over a wide temperature range matters: **film for the bulk capacitance, with a few small MLCCs in parallel for high-frequency decoupling.**

- The film provides the 10 \u00b5F with essentially no derating and a benign failure mode, and its lifetime is not limited by temperature in this range.
- The MLCCs, physically close to the switches, handle the fast edges where the film's ESL would be too high.
- If space forbids film, use MLCCs sized for 2\u20133\u00d7 the nominal to cover bias derating, with flexible terminations, split into several parts so no single crack shorts the bus.
- Avoid relying on an electrolytic alone: the combination of cold-temperature ESR and hot-temperature life is the worst of the three here.

**General method.** Write down every condition the part sees \u2014 bias voltage, temperature range, ripple current and frequency, required life \u2014 then compute the *effective* value at the worst corner for each candidate. Nominal values are the beginning of a capacitor selection, not the end. The Capacitor Bench trial in this lesson exercises exactly that.`,
      answer: `X7R needs 2\u20133\u00d7 nominal to cover bias derating and has crack risk; an electrolytic suffers high ESR at \u221220 \u00b0C and short life at 85 \u00b0C; film is stable and long-lived but bulky. Recommend film for bulk plus small MLCCs for high-frequency decoupling, sized at the worst-case corner.`,
    },
  ],
}
