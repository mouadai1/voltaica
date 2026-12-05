import type { WrittenLesson } from './index'

export const ren05: WrittenLesson = {
  id: 'ren-05',
  sections: [
    {
      stage: 'history',
      title: 'From windmills to 15-megawatt machines',
      blocks: [
        { kind: 'prose', text: `Windmills ground grain and pumped water for a thousand years before anyone made electricity with one. In 1887–88 **James Blyth** in Scotland and **Charles Brush** in Cleveland, Ohio, built the first wind-driven generators, Brush's a 17 m rotor charging batteries for his mansion. In Denmark from the 1890s, **Poul la Cour** experimented systematically with rotor design in a wind tunnel of his own making, trained "wind electricians", and used wind power to electrolyse water — an early hydrogen storage experiment.

The theory came in the 1910s and 1920s. **Albert Betz** at Göttingen (1919, published 1920), and independently **Frederick Lanchester** in England and **Nikolai Zhukovsky** in Russia, showed that no turbine can extract more than 16/27 — about 59 % — of the kinetic energy flowing through its swept area.

Modern wind power grew from the **Gedser** turbine (1957), designed by **Johannes Juul** in Denmark: three blades, upwind, stall-regulated, with an induction generator connected directly to the grid — the "Danish concept". After the 1970s oil crises, Danish manufacturers scaled it up, and California's wind farms of the 1980s created the first mass market. Variable-speed turbines with power electronics followed in the 1990s: the **doubly-fed induction generator** (DFIG) and later full-converter machines, many with permanent-magnet generators and no gearbox. Rotors grew from 15 m to over 200 m in diameter, and offshore turbines reached 15 MW and beyond in the 2020s.` },
      ],
    },
    {
      stage: 'need',
      title: 'Capturing a fluctuating, cubic resource',
      blocks: [
        { kind: 'prose', text: `Wind power is proportional to the **cube** of wind speed: double the wind and the power rises eightfold. That makes wind both attractive and difficult:

- a site with slightly higher average wind produces much more energy;
- output fluctuates strongly with gusts and weather;
- turbines must capture as much as possible at low and medium speeds, yet limit power and loads at high speeds and survive storms;
- the generator turns slowly (around 10 rpm for a large rotor) while the grid demands 50 Hz.

An engineer must understand how much energy the wind holds, how much a rotor can extract, how the turbine controls its speed and power, and how the electrical system connects that varying mechanical power to a fixed-frequency grid ([[mach-04|induction machines]], [[mach-06|synchronous machines]], [[pe-12|grid-connected converters]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Betz, the power coefficient and the regions of operation',
      blocks: [
        { kind: 'prose', text: `**Power in the wind.** Air of density $\\rho$ moving at speed $v$ through area $A$ carries kinetic power $P_w = \\frac12\\rho A v^3$. At sea level $\\rho \\approx 1.225$ kg/m³.

**Betz limit.** A rotor extracts energy by slowing the air. If it stopped the air completely, no air would flow through; if it did not slow it at all, it would extract nothing. Momentum theory shows the optimum slows the far wake to one-third of the free-stream speed, extracting $C_{p,max} = 16/27 \\approx 0.593$.

**Power coefficient** $C_p(\\lambda, \\beta)$ is the fraction actually captured, a function of the **tip-speed ratio** $\\lambda = \\omega R/v$ and the blade **pitch angle** $\\beta$. Modern three-bladed rotors reach $C_p \\approx 0.45$–0.50 at an optimal $\\lambda$ of about 7–9.

**Regions of operation** (the power curve):

- **Below cut-in** (≈3 m/s): idle.
- **Region 2 (partial load):** variable speed, keeping $\\lambda$ at its optimum to maximise $C_p$ — maximum power point tracking for wind. Rotor speed rises in proportion to wind speed.
- **Region 3 (full load):** above rated wind speed (≈10–13 m/s), the blades **pitch** to shed power and hold rated output.
- **Cut-out** (≈25 m/s): shut down and feather to protect the structure.

**Generator topologies:**

- **Type 1/2:** fixed or limited-speed induction generators directly on the grid (the Danish concept).
- **Type 3: DFIG** — wound-rotor induction generator with the stator on the grid and the rotor fed by a back-to-back converter rated for about 25–35 % of turbine power, allowing roughly ±30 % speed variation.
- **Type 4: full converter** — synchronous (often permanent-magnet) or induction generator, all power through a back-to-back converter; full speed range and full grid-support capability, gearless (direct-drive) designs possible.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A rotor in a river of air',
      blocks: [
        { kind: 'prose', text: `Imagine standing in a stream with a paddle. Hold it flat and the water flows past untouched. Block the stream completely and it piles up and flows around you. Somewhere between, you slow the flow just enough to take the most energy — that is Betz.

The blades are wings. Their lift depends on the angle at which the air meets them, which depends on how fast the blade moves compared with the wind — the tip-speed ratio. Spin too slowly and the blades stall; too fast and they cut through the air like a disc, barely deflecting it. At the right ratio, each blade section meets the air at its best angle.

So in light and moderate winds a variable-speed turbine speeds up and slows down with the wind to stay at that ratio — like MPPT on a P–V curve ([[ren-04|MPPT]]). In strong winds it pitches its blades to spill the excess, like a sailor easing a sail. And because power goes as $v^3$, a gust from 8 to 10 m/s nearly doubles the power: a turbine's control and the grid must absorb that.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Resource, aerodynamics and electrical conversion',
      blocks: [
        { kind: 'prose', text: `**Wind distribution.** Wind speeds at a site follow, approximately, a **Weibull** distribution; with shape factor 2 it is the **Rayleigh** distribution, fixed by the mean alone. Because of the cube, the mean power density is not $\\frac12\\rho\\bar v^3$: for Rayleigh winds $\\overline{v^3} = (6/\\pi)\\bar v^3 \\approx 1.91\\,\\bar v^3$.

**Wind shear.** Wind increases with height; a power-law profile $v(h) = v_{ref}(h/h_{ref})^\\alpha$ with $\\alpha \\approx 0.1$–0.2 over open land (lower offshore) is a common approximation. Taller towers reach stronger, steadier wind.

**Air density** falls with altitude and temperature — about 10 % lower at 1000 m elevation — reducing power proportionally.

**Wakes.** Downstream turbines see slower, more turbulent air; wind-farm layout spaces turbines by about 5–10 rotor diameters along the prevailing wind, and wake losses in large farms are typically 5–15 %.

**DFIG operation.** The rotor converter injects rotor currents at slip frequency $s f$, so the machine generates at grid frequency over a range of speeds. Power divides as $P_{rotor} \\approx -sP_{stator}$: above synchronous speed the rotor also delivers power through the converter. The converter controls active and reactive power independently. During grid faults, rotor overcurrents require a **crowbar** or chopper protection, complicating fault ride-through.

**Full-converter operation.** The machine-side converter controls generator torque (and so rotor speed); the grid-side converter controls DC-link voltage and grid current, like a PV inverter ([[pe-12|grid-connected converters]]). The generator is decoupled from grid disturbances, giving the best fault ride-through and grid support, at the cost of converting all the power.

**Inertia.** A turbine's rotor stores kinetic energy, but a converter-connected turbine does not release it to the grid naturally; **synthetic inertia** controls can make it do so briefly ([[ps-10|stability]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Wind turbine relations',
      blocks: [
        { kind: 'equation',
          tex: 'P = \\tfrac12\\,\\rho\\,A\\,v^3\\,C_p(\\lambda, \\beta), \\qquad C_p \\le \\frac{16}{27}',
          name: 'Turbine power and the Betz limit',
          meaning: `Kinetic power through the swept area times the power coefficient.`,
          symbols: [
            { sym: '\\rho', desc: 'air density', unit: 'kg/m³' },
            { sym: 'A', desc: 'swept area', unit: 'm²' },
            { sym: 'C_p', desc: 'power coefficient', unit: '—' },
          ] },
        { kind: 'equation',
          tex: '\\lambda = \\frac{\\omega R}{v}',
          name: 'Tip-speed ratio',
          meaning: `Blade tip speed over wind speed; held at its optimum in region 2.`,
          symbols: [
            { sym: '\\omega', desc: 'rotor angular speed', unit: 'rad/s' },
            { sym: 'R', desc: 'rotor radius', unit: 'm' },
          ] },
        { kind: 'equation',
          tex: 'v(h) = v_{ref}\\left(\\frac{h}{h_{ref}}\\right)^{\\alpha}',
          name: 'Power-law wind shear',
          meaning: `Empirical extrapolation of wind speed with height.`,
          symbols: [{ sym: '\\alpha', desc: 'shear exponent', unit: '—' }] },
        { kind: 'equation',
          tex: 'P_{rotor} \\approx -s\\,P_{stator}, \\qquad s = \\frac{n_s - n}{n_s}',
          name: 'DFIG power split',
          meaning: `The rotor converter handles only the slip power, so it is rated for a fraction of turbine power.`,
          symbols: [{ sym: 's', desc: 'slip', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 5 MW onshore turbine',
      blocks: [
        { kind: 'example',
          title: 'Power, rotor speed and rated wind',
          given: `A turbine with a 150 m rotor, $C_p = 0.45$ at an optimal tip-speed ratio of 8, rated 5 MW. Sea-level air, 1.225 kg/m³.`,
          find: `Swept area; power at 10 m/s; rotor speed at 10 m/s; rated wind speed (holding $C_p$); and the effect of wind shear if 6 m/s is measured at 10 m and the hub is at 120 m ($\\alpha = 0.14$).`,
          steps: [
            { text: `**Swept area:**`, tex: 'A = \\pi \\times 75^2 = 17\\,671\\ \\text{m}^2' },
            { text: `**Power at 10 m/s:**`, tex: 'P = 0.5 \\times 1.225 \\times 17\\,671 \\times 10^3 \\times 0.45 = 4.87\\ \\text{MW}' },
            { text: `**Rotor speed:**`, tex: '\\omega = \\frac{\\lambda v}{R} = \\frac{8 \\times 10}{75} = 1.067\\ \\text{rad/s} = 10.2\\ \\text{rpm}' },
            { text: `**Rated wind speed:**`, tex: 'v_r = \\left(\\frac{5\\times10^6}{0.5 \\times 1.225 \\times 17\\,671 \\times 0.45}\\right)^{1/3} = 10.1\\ \\text{m/s}' },
            { text: `**Hub-height wind:**`, tex: 'v_{120} = 6\\left(\\frac{120}{10}\\right)^{0.14} = 8.50\\ \\text{m/s}' },
          ],
          answer: `17 671 m² swept; 4.87 MW at 10 m/s; the rotor turns at about 10 rpm (a tip speed of 80 m/s); rated power is reached at about 10.1 m/s. A 6 m/s mast reading at 10 m becomes 8.5 m/s at hub height — $(8.5/6)^3 = 2.8$ times the power density.`,
          check: `This is a low "specific power" design ($5\\times10^6/17\\,671 = 283$ W/m²), typical of modern onshore turbines built for moderate winds: a large rotor on a relatively small generator gives high capacity factors. A 10 rpm rotor driving a 50 Hz generator needs either a gearbox of roughly 100:1 to a four-pole machine, or a direct-drive generator with well over a hundred poles and a full converter.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Wind power in practice',
      blocks: [
        { kind: 'prose', text: `**Onshore wind farms** — the cheapest new generation in many windy regions; Morocco's farms at Tarfaya, Tangier and elsewhere among them.

**Offshore wind:** stronger, steadier winds; turbines of 12–15 MW and more; fixed foundations in shallow water and floating platforms in deep water; long export cables, often HVDC ([[pe-08|HVDC]], [[ps-02|cables]]).

**Small wind** for remote sites and battery charging, usually less cost-effective than PV.

**Hybrid plants** combining wind, PV and storage behind one grid connection ([[ren-08|hybrid systems]]).

**Grid services:** modern turbines provide reactive power, fault ride-through, frequency response from curtailed headroom, and synthetic inertia.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Siting and designing',
      blocks: [
        { kind: 'prose', text: `**Measure the wind** at or near hub height for at least a year (met masts, lidar), and correlate with long-term reference data.

**Model the energy yield** with the turbine's certified power curve, the site's wind distribution, air density, wakes, availability and electrical losses; report P50 and P90.

**Choose the turbine class** (IEC 61400-1) for the site's mean wind and turbulence.

**Lay out turbines** for wakes, terrain, noise, shadow flicker, environmental constraints and access.

**Design the collection system** (typically 33 or 66 kV), the substation and grid connection to meet the grid code ([[ps-12|DG integration]]).

**Plan maintenance:** gearboxes, bearings and blades dominate failures; condition monitoring (vibration, oil analysis) reduces downtime.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Limits and challenges',
      blocks: [
        { kind: 'prose', text: `**Variability.** Output depends on weather; forecasting and system flexibility are needed ([[ren-10|energy management]]).

**Low wind years** reduce production by up to 10–15 % compared with average.

**Structural loads and fatigue** grow with size; blade length is limited by materials, transport and erosion of leading edges.

**Grid integration** in weak grids: converter interactions, low inertia, reactive power.

**Social and environmental constraints:** noise, landscape, birds and bats, radar interference; offshore, marine ecology and fishing.

**End of life:** blade recycling is still being developed at scale.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r5q1', type: 'numeric',
      prompt: `By what factor does the power in the wind increase when the wind speed rises from 6 to 9 m/s?`,
      answer: 3.375, unit: '×', tolerance: 0.01,
      solution: `$$\\left(\\frac{9}{6}\\right)^3 = 1.5^3 = 3.375$$`,
      hint: `Power ∝ v³.`,
    },
    {
      id: 'r5q2', type: 'numeric',
      prompt: `What is the Betz limit, as a percentage?`,
      answer: 59.26, unit: '%', tolerance: 0.01,
      solution: `$$C_{p,max} = \\frac{16}{27} = 0.5926 = 59.3\\ \\%$$`,
      hint: `16/27.`,
    },
    {
      id: 'r5q3', type: 'numeric',
      prompt: `A rotor of 60 m radius turns at 12 rpm in a 9 m/s wind. What is its tip-speed ratio?`,
      answer: 8.38, unit: '—', tolerance: 0.01,
      solution: `$$\\omega = \\frac{12 \\times 2\\pi}{60} = 1.257\\ \\text{rad/s}, \\qquad \\lambda = \\frac{1.257 \\times 60}{9} = 8.38$$`,
      hint: `Convert rpm to rad/s, then $\\omega R/v$.`,
    },
    {
      id: 'r5q4', type: 'mcq',
      prompt: `Why can a DFIG's power converter be rated for only about a third of the turbine's power?`,
      choices: [
        { text: `It handles only the rotor's slip power, which is about the slip times the stator power over a ±30 % speed range`, correct: true, why: 'Correct.' },
        { text: `Because the stator power is DC`, why: 'The stator is connected directly to the AC grid.' },
        { text: `Because the gearbox stores the rest`, why: 'Gearboxes transmit, not store, power.' },
        { text: `Because DFIGs produce only a third of their rating`, why: 'They produce full rating; the converter sees only part of it.' },
      ],
      solution: `The stator is connected to the grid at fixed frequency. The rotor converter injects slip-frequency currents; the power through it is approximately $sP_{stator}$. Limiting slip to about ±0.3 limits the converter to about 30 % of rated power — the economic advantage of the DFIG over a full converter.`,
    },
    {
      id: 'r5q5', type: 'mcq',
      prompt: `What do variable-speed turbines do in region 2 (between cut-in and rated wind)?`,
      choices: [
        { text: `Vary rotor speed in proportion to wind speed to hold the optimal tip-speed ratio and maximum Cp`, correct: true, why: 'Correct — maximum power tracking for wind.' },
        { text: `Pitch the blades to shed power`, why: 'That is region 3.' },
        { text: `Hold constant rotor speed`, why: 'Fixed-speed turbines do; variable-speed turbines track λ.' },
        { text: `Shut down`, why: 'They produce power in region 2.' },
      ],
      solution: `Below rated wind, the aim is to capture as much energy as possible. Keeping $\\lambda$ at its optimum keeps $C_p$ near its maximum; the controller sets generator torque proportional to the square of rotor speed ($T = k\\omega^2$), which naturally converges to the optimal operating point.`,
    },
  ],

  problems: [
    {
      id: 'r5p1', level: 1,
      statement: `A site has a Rayleigh-distributed wind with mean 7.5 m/s at hub height. Compare the true mean power density with the (wrong) value obtained from the mean wind speed, at 1.225 kg/m³.`,
      solution: `**Wrong:** $\\tfrac12 \\times 1.225 \\times 7.5^3 = 258\\ \\text{W/m}^2$.

**Correct** (Rayleigh, $\\overline{v^3} = (6/\\pi)\\bar v^3$):

$$\\tfrac12 \\times 1.225 \\times 1.91 \\times 7.5^3 = 494\\ \\text{W/m}^2$$

Nearly twice as much. Using the mean speed badly underestimates the resource, because the rare strong winds carry a disproportionate share of the energy.`,
      answer: `About 494 W/m², against 258 W/m² from the mean speed — a factor of 1.91.`,
    },
    {
      id: 'r5p2', level: 2,
      statement: `For the 5 MW turbine of the worked example (cut-in 3 m/s, rated at 10.1 m/s, cut-out 25 m/s, $C_p = 0.45$ below rated), the idealised annual energy at a Rayleigh site with mean 7.5 m/s is about 20 GWh, and at 8.5 m/s about 23.5 GWh (numerical integration). Find the capacity factors. Then apply typical losses of 15 % (wakes, availability, electrical) and comment.`,
      solution: `**Capacity factors** (ideal): $20/(5 \\times 8.76) = 46\\ \\%$; $23.5/43.8 = 54\\ \\%$.

**With 15 % losses:** 17.0 GWh (39 %) and 20.0 GWh (46 %).

**Comment.** A 13 % higher mean wind gives 17 % more energy — less than the cube would suggest, because above rated speed the extra wind is spilled. Capacity factors around 35–45 % are typical of modern onshore turbines with large rotors at good sites; the idealised constant-$C_p$ power curve overestimates slightly, since real $C_p$ falls near cut-in and rated.`,
      answer: `Ideal capacity factors ≈ 46 % and 54 %; after 15 % losses ≈ 39 % and 46 %.`,
    },
    {
      id: 'r5p3', level: 3,
      statement: `A DFIG has a 4-pole, 50 Hz stator (synchronous speed 1500 rpm) and operates from 1050 to 1950 rpm. Find the slip range and the rotor frequency at each extreme. At 1950 rpm with 4 MW from the stator, what power flows through the rotor converter and in which direction? What is the total power delivered to the grid (lossless)?`,
      solution: `**Slip:** $s = (1500 - n)/1500$: at 1050 rpm, $s = +0.30$; at 1950 rpm, $s = -0.30$.

**Rotor frequency:** $|s|f = 0.3 \\times 50 = 15$ Hz at both extremes (opposite phase sequence).

**At 1950 rpm (supersynchronous):** $P_{rotor} \\approx -sP_{stator} = 0.30 \\times 4 = 1.2$ MW, **from** the rotor through the converter **to** the grid.

**Total:** $4 + 1.2 = 5.2$ MW to the grid.

At subsynchronous speeds the converter instead feeds slip power *into* the rotor. Either way the converter handles at most about 30 % of the total — and during grid faults it must survive the large rotor currents induced by the collapse of stator voltage, the main weakness of the DFIG.`,
      answer: `Slip ±0.30, rotor frequency 15 Hz at both ends; at 1950 rpm, 1.2 MW flows out of the rotor via the converter, giving 5.2 MW total.`,
    },
  ],
}
