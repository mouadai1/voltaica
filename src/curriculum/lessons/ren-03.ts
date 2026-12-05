import type { WrittenLesson } from './index'

export const ren03: WrittenLesson = {
  id: 'ren-03',
  sections: [
    {
      stage: 'history',
      title: 'From space panels to gigawatt fields',
      blocks: [
        { kind: 'prose', text: `The first PV arrays were bespoke: panels on satellites, then in the 1970s and 80s on remote telecom repeaters, lighthouses, water pumps and off-grid homes, wired directly to batteries. Design was a matter of matching modules to a 12 or 24 V battery and counting sunny days.

Grid-connected PV began with demonstration plants in the early 1980s, among them a 1 MW plant at Hesperia, California (1982), and Germany's **1000 Roofs programme** (1990–1995), which put small systems on homes with grid-tied inverters. That programme, and Japan's residential programmes of the 1990s, created the profession of PV system design: strings matched to inverter voltage windows, cables and protection for DC at hundreds of volts, and energy-yield prediction.

Germany's 2000 Renewable Energy Sources Act, Spain's and Italy's booms, and from the 2010s China, India, the US and the Middle East scaled plants into the gigawatts, with single-axis trackers, bifacial modules and 1500 V DC systems. Morocco's **Noor** complex at Ouarzazate (concentrated solar and PV, from 2016) and its PV plants elsewhere followed. Design software — **PVsyst** (from 1992), NREL's **SAM**, and the open-source **pvlib** — turned weather data into bankable yield estimates. Codes such as **IEC 62548** and the US **NEC Article 690** set the safety rules for DC arrays.` },
      ],
    },
    {
      stage: 'need',
      title: 'Matching thousands of modules to one converter',
      blocks: [
        { kind: 'prose', text: `An array must deliver as much energy as possible, safely, for 25–30 years, at the lowest cost per kilowatt-hour. The designer must decide:

- **How many modules per string**, so that voltage never exceeds the inverter's and modules' maximum on the coldest morning, and stays inside the MPPT window on the hottest afternoon.
- **How many strings in parallel** per MPPT input, within the inverter's current limits.
- **The DC/AC ratio** — how much array power to put behind each kilowatt of inverter.
- **Orientation and tilt**, and for ground-mounted plants, fixed or tracking, and row spacing to limit self-shading.
- **Cables, fuses, disconnectors and earthing** for DC that cannot be interrupted at a current zero.
- **The expected annual energy**, with losses itemised, for financing.

Each decision trades energy against cost, and some — voltage limits above all — against safety.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The string-sizing window',
      blocks: [
        { kind: 'prose', text: `An inverter's DC input has three voltage limits:

- an **absolute maximum** input voltage (e.g. 1100 V or 1500 V), never to be exceeded, even at open circuit;
- an **MPPT range** within which it can track;
- often a narrower **full-power MPPT range**, below which it must derate.

Module voltages move with temperature ([[ren-02|I–V characteristics]]). So:

**Maximum modules per string** from the highest possible voltage — open circuit at the lowest expected cell temperature (early morning in winter, with the inverter off):

$$N_{max} = \\left\\lfloor \\frac{V_{max,inv}}{V_{oc}(T_{min})} \\right\\rfloor$$

**Minimum modules per string** from the lowest operating voltage — $V_{mp}$ at the highest cell temperature, which must stay above the MPPT lower limit, including some allowance for degradation.

**Strings in parallel** are limited by the MPPT input's maximum current (and short-circuit current rating), using $I_{sc}$ with any bifacial gain and high-irradiance margin.

**DC/AC ratio.** Because modules rarely reach STC power, arrays are usually oversized relative to the inverter — 1.1–1.4 is common. The inverter **clips** the rare peaks, losing a little energy, but gains much more over the rest of the day by running closer to its rating.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'The array lives in a box of voltages',
      blocks: [
        { kind: 'prose', text: `Picture the string voltage as a point that moves through the day and the year. Cold, bright mornings push it up; hot afternoons pull it down. The designer's job is to choose the number of modules so the point never escapes the inverter's box: never above the ceiling (a breach can destroy the inverter, or exceed the modules' insulation rating), rarely below the floor (where energy is lost).

Then think of the inverter as a pipe and the array as a reservoir. A slightly undersized pipe spills water only at the rare flood; the rest of the time it runs fuller and more efficiently. That is clipping — a deliberate, economic loss.

And the sun's path is geometry. Tilt towards the equator at roughly the latitude to maximise annual energy; space rows so the winter sun at midday clears the row in front; or let trackers follow the sun and accept more land, cost and moving parts.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Geometry, losses and DC safety',
      blocks: [
        { kind: 'prose', text: `**Sun position and plane-of-array irradiance.** Irradiance on a tilted plane combines direct beam (via the angle of incidence), diffuse sky and ground-reflected components. Optimum fixed tilt for annual yield is close to latitude (a little less in cloudy climates); trackers add roughly 15–25 % at sunny sites.

**Row spacing.** To avoid shading at solar noon on the winter solstice, the shadow of each row's top edge, at solar elevation $\\alpha = 90° - \\varphi - 23.44°$, must not reach the next row. The **ground coverage ratio** (GCR) — module length over row pitch — trades land against shading loss.

**Loss chain.** Typical annual losses relative to STC nameplate: temperature (5–10 %), soiling (1–5 %, more in deserts without cleaning), shading, mismatch (1–2 %), DC cabling (1–2 %), inverter (1.5–3 %), clipping, AC and transformer losses, availability. Their product gives the **performance ratio** (PR), typically 75–85 %.

**Specific yield** (kWh/kWp/year) ≈ plane-of-array irradiation (kWh/m²/year, numerically equal to "peak sun hours" summed over the year) × PR.

**DC safety.** DC arcs do not self-extinguish at a current zero; a PV array keeps producing as long as light falls on it and cannot be switched off at the source. Hence DC-rated switches and fuses, arc-fault detection, rapid shutdown requirements on buildings, double insulation, and careful earthing ([[ps-09|earthing]]). **String fuses** are needed when enough strings are in parallel that a faulted string could receive more reverse current from the others than its modules' rating — in IEC 62548, when $(N_s - 1)\\,I_{sc}$ for $N_s$ paralleled strings exceeds the module's reverse-current rating (other codes add a safety factor).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Sizing relations',
      blocks: [
        { kind: 'equation',
          tex: 'N_{max} = \\left\\lfloor \\frac{V_{max}}{V_{oc}[1 + \\beta(T_{min} - 25)]} \\right\\rfloor, \\qquad N_{min} = \\left\\lceil \\frac{V_{MPPT,min}}{V_{mp}[1 + \\beta_{mp}(T_{max} - 25)]} \\right\\rceil',
          name: 'Modules per string',
          meaning: `Highest voltage at the coldest cell temperature; lowest operating voltage at the hottest. Coefficients are negative.`,
          symbols: [
            { sym: '\\beta', desc: 'Voc temperature coefficient', unit: '1/K' },
            { sym: '\\beta_{mp}', desc: 'Vmp temperature coefficient', unit: '1/K' },
          ] },
        { kind: 'equation',
          tex: 'E = P_{STC}\\,H_{POA}\\,PR',
          name: 'Annual energy',
          meaning: `With $H_{POA}$ in kWh/m² per year (equivalently, peak sun hours per year) and $P_{STC}$ in kWp, $E$ is in kWh per year.`,
          symbols: [
            { sym: 'H_{POA}', desc: 'plane-of-array irradiation', unit: 'kWh/m²' },
            { sym: 'PR', desc: 'performance ratio', unit: '—' },
          ] },
        { kind: 'equation',
          tex: 'd = L\\left(\\cos\\theta + \\frac{\\sin\\theta}{\\tan\\alpha}\\right), \\qquad \\text{GCR} = \\frac{L}{d}',
          name: 'Row pitch for no noon shading',
          meaning: `For a row of sloped length $L$ at tilt $\\theta$ and limiting solar elevation $\\alpha$ (winter-solstice noon).`,
          symbols: [{ sym: 'd', desc: 'row pitch', unit: 'm' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 117 kWp rooftop in Rabat',
      blocks: [
        { kind: 'example',
          title: 'Strings, DC/AC ratio, row spacing and yield',
          given: `Modules from the previous lesson: 500 Wp, $V_{oc} = 49.4$ V, $V_{mp} = 40.25$ V, $I_{sc} = 13.19$ A; $\\beta_{V_{oc}} = -0.26$ %/K, $\\beta_{V_{mp}} = -0.30$ %/K; sloped length 2.28 m. Inverter: 100 kW AC, 1100 V maximum DC, full-power MPPT 550–850 V, 40 A short-circuit current per MPPT input. Site: latitude 34.0° N, coldest cell temperature −5 °C, hottest 70 °C. Plane-of-array irradiation 2000 kWh/m²/year; PR 0.80.`,
          find: `Modules per string; number of strings for a DC/AC ratio near 1.2; row pitch at 30° tilt; annual energy.`,
          steps: [
            { text: `**Coldest open-circuit voltage:**`, tex: 'V_{oc}(-5) = 49.4[1 + 0.0026 \\times 30] = 53.25\\ \\text{V} \\;\\Rightarrow\\; N_{max} = \\lfloor 1100/53.25 \\rfloor = 20' },
            { text: `**Hottest operating voltage:**`, tex: 'V_{mp}(70) = 40.25[1 - 0.0030 \\times 45] = 34.82\\ \\text{V} \\;\\Rightarrow\\; N_{min} = \\lceil 550/34.82 \\rceil = 16' },
            { text: `**Choose 18 per string:** $V_{oc,max} = 959$ V, $V_{mp,hot} = 627$ V, $V_{mp,STC} = 725$ V — all inside the window with margin. String power $18 \\times 500 = 9$ kWp.` },
            { text: `**Strings:** $120/9 = 13.3$ → **13 strings**, 234 modules, **117 kWp**, DC/AC = 1.17. Two strings per MPPT: $2 \\times 13.19 \\times 1.25 = 33$ A < 40 A ✓.` },
            { text: `**Row pitch.** Winter-solstice noon elevation $\\alpha = 90 - 34.0 - 23.44 = 32.6°$:`, tex: 'd = 2.28\\left(\\cos 30° + \\frac{\\sin 30°}{\\tan 32.6°}\\right) = 2.28(0.866 + 0.783) = 3.76\\ \\text{m}, \\quad \\text{GCR} = 0.61' },
            { text: `**Energy:**`, tex: 'E = 117 \\times 2000 \\times 0.80 = 187\\,200\\ \\text{kWh/year}' },
          ],
          answer: `18 modules per string (allowed 16–20), 13 strings = 117 kWp on a 100 kW inverter (DC/AC 1.17), rows at 3.76 m pitch (GCR 0.61), about 187 MWh per year (1600 kWh/kWp).`,
          check: `With 20 modules the cold $V_{oc}$ would be 1065 V — legal but with only 3 % margin to 1100 V, and a colder-than-expected morning or a bifacial boost could breach it; 18 leaves 13 %. With 16 modules the hot $V_{mp}$ of 557 V would sit at the bottom of the full-power window, and after a few years of degradation would drop out. The two-string-per-MPPT layout needs no string fuses. The irradiation and PR here are illustrative; a real design takes site data (e.g. from satellite datasets) and an itemised loss model.` },
      ],
    },
    {
      stage: 'applications',
      title: 'System configurations',
      blocks: [
        { kind: 'prose', text: `**String inverters** (a few to a few hundred kW, several MPPT inputs): rooftops and many ground plants; flexible and easy to service.

**Central inverters** (1–5 MW, 1500 V DC): large plants with combiner boxes collecting dozens of strings.

**Microinverters and DC optimisers:** module-level conversion or MPPT; best for complex roofs with shading and for module-level monitoring and rapid shutdown.

**Single-axis trackers** with bifacial modules: the dominant utility configuration in sunny regions by the 2020s.

**Floating PV, agrivoltaics, building-integrated PV:** special mounting, cooling and shading considerations.

**Off-grid and hybrid systems** with batteries ([[ren-06|storage]], [[ren-08|hybrid systems]]); **PV pumping** in agriculture, widely used in Morocco and North Africa.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Good design practice',
      blocks: [
        { kind: 'prose', text: `**Use the record low temperature** at the site (or a statistically extreme value), not an average, for maximum voltage.

**Check the modules' maximum system voltage** (1000 or 1500 V) as well as the inverter's.

**Keep strings on the same MPPT identical** in length, orientation and tilt.

**Size cables for both voltage drop (≤ 1–2 %) and current capacity** with derating for temperature and grouping, using double-insulated PV cable.

**Design protection:** DC isolators, surge protection on long DC runs, string fuses where required, equipotential bonding of frames.

**Plan for O&M:** cleaning access, monitoring at string level, spare parts, and safe isolation procedures.

**Model losses explicitly** and justify each one; lenders and owners will check.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Uncertainty and trade-offs',
      blocks: [
        { kind: 'prose', text: `**Weather uncertainty.** Year-to-year irradiation varies by several per cent; long-term datasets have their own errors. Yield estimates are given with probabilities (P50, P90).

**Soiling** in dusty climates can exceed 5–10 % without regular cleaning, and depends on rainfall patterns and water availability.

**Degradation and failures** — cracked cells, potential-induced degradation, connector faults — are not fully captured by models.

**Grid constraints:** export limits, curtailment and reactive-power requirements at the connection can matter as much as the array ([[ps-12|DG integration]]).

**Fire and arc risk** in rooftop DC systems requires vigilance in design and installation quality.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r3q1', type: 'numeric',
      prompt: `A module has $V_{oc} = 45$ V and $\\beta = -0.28$ %/K. The inverter's maximum input is 1000 V and the minimum cell temperature is −10 °C. What is the maximum number of modules per string?`,
      answer: 20, unit: '—', tolerance: 0.01,
      solution: `$$V_{oc}(-10) = 45[1 + 0.0028 \\times 35] = 45 \\times 1.098 = 49.41\\ \\text{V}$$

$$N = \\lfloor 1000/49.41 \\rfloor = \\lfloor 20.24 \\rfloor = 20$$`,
      hint: `Raise Voc for the cold, then round down.`,
    },
    {
      id: 'r3q2', type: 'numeric',
      prompt: `A 50 kWp system on a site with 1900 kWh/m²/year plane-of-array irradiation has PR 0.82. What is its annual energy, in MWh?`,
      answer: 77.9, unit: 'MWh', tolerance: 0.01,
      solution: `$$E = 50 \\times 1900 \\times 0.82 = 77\\,900\\ \\text{kWh} = 77.9\\ \\text{MWh}$$`,
      hint: `kWp × kWh/m² × PR gives kWh.`,
    },
    {
      id: 'r3q3', type: 'mcq',
      prompt: `Why are PV arrays usually sized with a DC/AC ratio above 1?`,
      choices: [
        { text: `Modules rarely reach STC output, so a smaller inverter runs nearer its rating most of the time and loses only a little energy to clipping at rare peaks`, correct: true, why: 'Correct; it lowers cost per kWh.' },
        { text: `Inverters cannot handle their rated power`, why: 'They can; oversizing the array is economic, not a limitation.' },
        { text: `To increase the maximum DC voltage`, why: 'Voltage depends on string length, not DC/AC ratio.' },
        { text: `Because AC power is always greater than DC power`, why: 'Inverter losses make AC slightly less.' },
      ],
      solution: `Temperature, angle and atmospheric losses mean a 1 kWp array rarely delivers 1 kW of AC. Pairing more modules with each inverter kilowatt raises utilisation; the energy clipped on the brightest, coolest hours is small compared with the extra energy gained in all other hours.`,
    },
    {
      id: 'r3q4', type: 'mcq',
      prompt: `For which condition is the maximum string voltage checked?`,
      choices: [
        { text: `Open circuit at the lowest expected cell temperature`, correct: true, why: 'Correct; Voc rises as temperature falls.' },
        { text: `Maximum power at the highest temperature`, why: 'That gives the minimum operating voltage.' },
        { text: `Short circuit at noon`, why: 'Voltage is zero at short circuit.' },
        { text: `STC`, why: 'STC is not the worst case.' },
      ],
      solution: `With the inverter off (for example at sunrise before it connects) the string sits at open circuit. At low temperatures $V_{oc}$ is highest. That sets the absolute maximum the inverter, modules and cables must withstand.`,
    },
    {
      id: 'r3q5', type: 'numeric',
      prompt: `At latitude 30° N, what is the solar elevation, in degrees, at noon on the winter solstice?`,
      answer: 36.56, unit: '°', tolerance: 0.01,
      solution: `$$\\alpha = 90° - 30° - 23.44° = 36.56°$$`,
      hint: `90° − latitude − 23.44°.`,
    },
  ],

  problems: [
    {
      id: 'r3p1', level: 1,
      statement: `In the worked example, each string runs 50 m from the array to the inverter (100 m of conductor, out and back) in 6 mm² copper (ρ = 0.0175 Ω·mm²/m). Find the resistance, the voltage drop and power loss at $I_{mp} = 12.41$ A, as percentages of the string's STC values.`,
      solution: `$$R = \\frac{0.0175 \\times 100}{6} = 0.292\\ \\Omega$$

$$\\Delta V = 12.41 \\times 0.292 = 3.62\\ \\text{V} \\;(3.62/725 = 0.50\\ \\%), \\qquad P_{loss} = 12.41^2 \\times 0.292 = 45\\ \\text{W}\\ (0.50\\ \\%)$$

Half a per cent at STC — and less on an energy basis, since loss scales with current squared and most energy comes at lower irradiance. Within the usual 1 % DC design target.`,
      answer: `0.292 Ω; 3.6 V and 45 W — both about 0.5 % at STC.`,
    },
    {
      id: 'r3p2', level: 2,
      statement: `A ground plant has 3 strings in parallel per combiner input. Modules have $I_{sc} = 13.19$ A and a maximum reverse current (series fuse rating) of 25 A. Are string fuses required (IEC 62548 criterion)? What if 2 strings are paralleled? What fuse rating range is appropriate?`,
      solution: `**Criterion (IEC 62548):** fuses needed if $(N_s - 1) \\times I_{sc} > I_{R}$.

3 strings: $2 \\times 13.19 = 26.4\\ \\text{A} > 25\\ \\text{A}$ → **fuses required**.

2 strings: $1 \\times 13.19 = 13.2\\ \\text{A} < 25$ A → not required (one string cannot drive more than about its own Isc into the other).

**Fuse rating:** between 1.5 and 2.4 times $I_{sc}$ (19.8–31.7 A, IEC 62548, avoiding nuisance operation at high irradiance) and not above the module's 25 A series fuse rating: a **20 A or 25 A** gPV fuse, DC-rated for the system voltage, in both poles where the array is unearthed.`,
      answer: `Required for 3 strings (26.4 A > 25 A); not for 2 (13.2 A). A gPV fuse between about 20 and 25 A, DC voltage-rated.`,
    },
    {
      id: 'r3p3', level: 3,
      statement: `Compare a fixed-tilt plant at GCR 0.61 with a single-axis tracker plant at GCR 0.35. The tracker adds 20 % energy per kWp but costs 8 % more per kWp installed and needs 1.7 times the land. Assume land is 5 % of fixed-plant cost and O&M is otherwise equal. Is the tracker worth it on a cost-per-kWh basis?`,
      solution: `**Normalise** the fixed plant: cost 1.00 (of which land 0.05), energy 1.00 per kWp.

**Tracker cost:** equipment and installation $0.95 \\times 1.08 = 1.026$; land $0.05 \\times 1.7 = 0.085$; total $1.111$.

**Tracker energy:** 1.20.

**Relative cost of energy:**

$$\\frac{1.111}{1.20} = 0.926$$

About 7 % cheaper per kWh — worth it at this sunny, cheap-land site. The conclusion flips where land is expensive, irradiation is mostly diffuse (trackers gain less), wind loads are high, or O&M for moving parts is costly. Trackers also shift production towards morning and evening, which often has higher value in markets with abundant midday solar.`,
      answer: `Tracker cost-of-energy ≈ 0.93 of fixed: about 7 % cheaper per kWh here; the balance depends on land price, diffuse fraction and O&M.`,
    },
  ],
}
