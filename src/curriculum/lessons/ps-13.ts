import type { WrittenLesson } from './index'

export const ps13: WrittenLesson = {
  id: 'ps-13',
  sections: [
    {
      stage: 'history',
      title: 'From isolated plants to continental grids, and partly back',
      blocks: [
        { kind: 'prose', text: `Electricity supply began as a collection of microgrids. Edison's Pearl Street station of 1882 supplied a square mile of Manhattan with DC; every town, factory and hotel with electric light had its own plant, its own voltage and often its own frequency. The AC system that won in the 1890s allowed plants to be interconnected, and through the twentieth century they were: first regionally, then nationally — Britain's National Grid began in the late 1920s and 1930s — then across borders.

Interconnection paid off through economies of scale, shared reserves and diversity of load. By the 1960s and 70s the synchronous grids of today had formed: the Eastern and Western Interconnections in North America, the Continental European grid (later extended to Turkey and the Baltic states, which synchronised with it in 2025), the Russian/IPS-UPS system, and others — machines spinning in lockstep across thousands of kilometres.

From the late 1990s and 2000s the trend partly reversed in thinking, if not in scale. Research programmes — notably the US **CERTS microgrid** concept around 2002 led by **Robert Lasseter** — proposed **microgrids**: local groupings of generation, storage and loads that could operate connected to the grid or as islands. Cheap PV and batteries, the need for resilience against storms and wildfires, remote communities and military bases made them practical. Alongside, **DC** returned for data centres, PV and batteries, reopening a question settled in the 1890s.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why scale matters',
      blocks: [
        { kind: 'prose', text: `There is no single right size for a power system. Each scale trades off different things:

- **Large interconnections** share reserves and inertia over vast areas, smooth out variability, and let the cheapest generation serve distant loads — but a disturbance can propagate widely, and long-distance transfer brings stability limits ([[ps-10|stability]]).
- **Microgrids** add local resilience, integrate local renewables and storage, and can keep critical loads supplied when the main grid fails — but they are small, with little inertia, high per-unit costs, and demanding control and protection.
- **Nanogrids** (a single building or even a single appliance network) can be optimised end to end, often in DC.
- **Hybrid AC/DC** architectures avoid unnecessary conversions between DC sources, storage and loads and AC networks.

Choosing an architecture means asking: what must keep running when the main grid is gone, which sources and loads are DC, and who controls what.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The spectrum of grids',
      blocks: [
        { kind: 'prose', text: `**Macrogrids (synchronous areas).** Hundreds of gigawatts, one frequency, hierarchical control: primary frequency response, secondary (automatic generation control) and tertiary reserves; transmission system operators coordinating across borders. Different synchronous areas connect asynchronously through **HVDC** links and back-to-back converters ([[pe-08|HVDC]]).

**Distribution networks.** Megawatts to hundreds of megawatts, traditionally passive and radial, now active with DG ([[ps-12|distributed generation]]).

**Microgrids.** Typically kilowatts to tens of megawatts. A common definition (US Department of Energy): "a group of interconnected loads and distributed energy resources within clearly defined electrical boundaries that acts as a single controllable entity with respect to the grid", able to connect and disconnect and operate in both modes. Examples: campuses, hospitals, military bases, industrial sites, islands and remote villages.

**Nanogrids.** A single building or a domestic DC bus: PV, battery and loads on 48 V or 380 V DC; USB Power Delivery up to 240 W and Power over Ethernet up to about 90 W at the device level.

**Hybrid AC/DC microgrids.** An AC bus and a DC bus joined by an **interlinking converter**: DC sources and loads on the DC side, AC machines and the grid connection on the AC side, the interlinking converter exchanging power between them.

**Control hierarchy** (microgrid standard practice, IEEE 2030.7/2030.8):

- **Primary:** local, fast — droop control or grid-forming converters sharing load without communication.
- **Secondary:** restoring frequency and voltage, managing islanding and resynchronisation.
- **Tertiary:** economic dispatch, interaction with the main grid and markets.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A big ship and a small boat',
      blocks: [
        { kind: 'prose', text: `A continental grid is a supertanker: enormous momentum, slow to respond, hardly moved by any one passenger. A large generator trip shifts its frequency by a fraction of a hertz over seconds. A microgrid is a small boat: every movement rocks it. Switching a large load or losing a source changes frequency and voltage immediately and noticeably.

In the big ship, many crews (generators) pull in parallel without talking to each other, each easing off a little as speed rises — that is **droop**. The same idea works in a microgrid: grid-forming inverters behave like small synchronous machines, lowering frequency in proportion to their output so that load is shared automatically.

DC grids have no frequency at all; the DC bus **voltage** plays its role. Sources droop their voltage with current; the bus voltage tells everyone whether there is a surplus or a deficit. Simple — but DC faults have no current zero to interrupt, and protection becomes the hard part ([[pe-08|DC breakers]]).` },
      ],
    },
    {
      stage: 'physics',
      title: 'What changes at small scale',
      blocks: [
        { kind: 'prose', text: `**Low inertia.** An islanded microgrid dominated by inverters has little or no stored rotational energy; frequency can change at several hertz per second. Grid-forming inverters or synchronous generators must set frequency and voltage, and storage must respond within milliseconds.

**Low fault current.** Inverters limit fault current to perhaps 1.2–2 times rated; in island mode overcurrent protection designed for grid-connected fault levels may not operate. Microgrids need adaptive protection settings, differential or voltage-based protection, or dedicated fault-current sources.

**Resistive lines.** Low-voltage lines have high R/X, so real power couples to voltage and reactive power to angle more than in transmission; conventional P–f and Q–V droops are modified or combined with virtual impedance.

**Unbalance and single-phase loads** are relatively larger.

**Transitions.** Planned islanding, unplanned islanding (detecting grid loss), and **resynchronisation** — matching voltage, frequency and phase before reclosing the point of common coupling — are delicate events.

**Hybrid systems** add the interlinking converter's control: it must decide how much power to transfer to balance the two buses, often by comparing normalised AC frequency and DC voltage deviations.

**Fault diagnosis** in such systems is harder: faults on DC and AC sides look different, converter controls mask them, and the same disturbance can arise from faults, switching events or control interactions — an active research area, including data-driven classifiers trained on simulated and measured events.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Sharing power without communication',
      blocks: [
        { kind: 'equation',
          tex: 'f = f_0 - m_p\\,(P - P_0), \\qquad V = V_0 - n_q\\,(Q - Q_0)',
          name: 'P–f and Q–V droop',
          meaning: `Each grid-forming source lowers its frequency with real power and its voltage with reactive power. In steady state all share one frequency, so real power divides in inverse proportion to the droop coefficients.`,
          symbols: [
            { sym: 'm_p', desc: 'frequency droop coefficient', unit: 'Hz/W' },
            { sym: 'n_q', desc: 'voltage droop coefficient', unit: 'V/var' },
          ] },
        { kind: 'equation',
          tex: 'P_i = \\frac{\\Delta f}{R_i f_0}P_{rated,i} \\quad\\Rightarrow\\quad \\frac{P_1}{P_2} = \\frac{R_2 P_{rated,1}}{R_1 P_{rated,2}}',
          name: 'Load sharing with per-unit droop',
          meaning: `With equal per-unit droops $R$, sources share load in proportion to their ratings.`,
          symbols: [{ sym: 'R_i', desc: 'per-unit droop (e.g. 0.02)', unit: '—' }] },
        { kind: 'equation',
          tex: 'V_{dc} = V_{dc,0} - r_d\\,I',
          name: 'DC voltage droop',
          meaning: `In DC microgrids the bus voltage replaces frequency as the shared signal of power balance.`,
          symbols: [{ sym: 'r_d', desc: 'virtual droop resistance', unit: 'Ω' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Two inverters sharing an island',
      blocks: [
        { kind: 'example',
          title: 'Droop sharing, and what goes wrong with mismatched settings',
          given: `An islanded 50 Hz microgrid has two grid-forming inverters: 100 kW and 50 kW, each with 2 % frequency droop on its own rating (frequency falls 1 Hz from no load to full load). The load is 120 kW.`,
          find: `Each inverter's output and the island frequency. Then repeat if the 50 kW inverter were mistakenly set to 4 % droop.`,
          steps: [
            { text: `**Equal per-unit droop:** both run at the same per-unit loading:`, tex: 'x = \\frac{120}{150} = 0.8 \\;\\Rightarrow\\; P_1 = 80\\ \\text{kW},\\ P_2 = 40\\ \\text{kW}' },
            { text: `**Frequency:**`, tex: 'f = 50 - 0.02 \\times 50 \\times 0.8 = 49.2\\ \\text{Hz}' },
            { text: `**Mismatched droop.** With deviation $\\Delta f$: $P_1 = 100\\,\\Delta f/1.0$, $P_2 = 50\\,\\Delta f/2.0$ (kW, $\\Delta f$ in Hz):`, tex: '125\\,\\Delta f = 120 \\;\\Rightarrow\\; \\Delta f = 0.96\\ \\text{Hz},\\quad P_1 = 96\\ \\text{kW},\\ P_2 = 24\\ \\text{kW}' },
          ],
          answer: `With matched droops: 80 kW and 40 kW, both at 80 % of rating, at 49.2 Hz. With the 50 kW unit at 4 %, the 100 kW inverter carries 96 kW (96 %) while the smaller one idles at 48 %; any further load would overload the larger one first.`,
          check: `The secondary controller would then shift both droop lines up to restore 50 Hz without changing the sharing ratio. Real power sharing by frequency droop is accurate because frequency is the same everywhere in steady state; reactive sharing by voltage droop is not, because voltages differ along line impedances — a known weakness addressed with virtual impedance or communication.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where each architecture is used',
      blocks: [
        { kind: 'prose', text: `**Macrogrids:** bulk power, markets, sharing reserves; interconnections growing (e.g. HVDC links between synchronous areas and to offshore wind).

**Campus and hospital microgrids:** resilience during outages; CHP, PV, batteries and diesel backup under one controller.

**Remote and island microgrids:** replacing diesel with PV, wind and batteries; examples range from small islands to mining sites.

**Military bases and critical infrastructure:** energy security.

**DC nanogrids and microgrids:** data centres at 380 V DC; telecom sites at 48 V; PV-plus-battery homes; shipboard and aircraft power systems; railway DC traction networks with regenerative braking and storage.

**Hybrid AC/DC:** EV charging hubs combining PV, batteries and fast chargers on a DC bus; industrial sites with many drives sharing a common DC bus.

**Rural electrification:** solar home systems and mini-grids serving communities beyond the main grid.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing a microgrid',
      blocks: [
        { kind: 'prose', text: `**Define what must survive.** Critical loads, how long, with what quality — this sizes storage and generation for island mode.

**Choose grid-forming sources.** At least one source must set voltage and frequency when islanded; size it for the largest load step and motor starting.

**Design protection for both modes,** with fault levels that may differ by a factor of ten between grid-connected and islanded operation.

**Plan the transitions:** islanding detection, seamless or break-before-make transfer, resynchronisation checks.

**Choose AC, DC or hybrid by counting conversions.** Each conversion costs 2–5 % in losses and adds cost and failure points; put DC sources, storage and loads on DC where practical.

**Make it observable.** Measurements and event recording at the point of common coupling and each source support control and fault diagnosis ([[ps-14|monitoring]]).

**Check the regulations** for islanding, export and who is allowed to operate a private network.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Open problems',
      blocks: [
        { kind: 'prose', text: `**Economics.** Microgrids cost more per kilowatt-hour than the main grid; their value lies in resilience, which is hard to price.

**Protection** in inverter-dominated and DC systems remains immature compared with century-old AC practice; standards are still forming.

**Stability of many interacting converters** is not fully understood; small-signal and harmonic interactions appear in practice.

**Standardisation of DC** — voltage levels, connectors, safety, protection devices — lags AC.

**Coordination with the main grid.** Thousands of microgrids and DERs must behave predictably during system events, which requires shared rules and, increasingly, communication.

**Fault diagnosis** in hybrid systems remains difficult; data-driven methods need representative data and must be trusted by operators before they can act on them.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's13q1', type: 'mcq',
      prompt: `What distinguishes a microgrid from a distribution feeder with distributed generation?`,
      choices: [
        { text: `It has defined boundaries, acts as a single controllable entity, and can operate both connected and islanded`, correct: true, why: 'Correct.' },
        { text: `It uses only DC`, why: 'Microgrids can be AC, DC or hybrid.' },
        { text: `It is always smaller than 10 kW`, why: 'Microgrids range up to tens of megawatts.' },
        { text: `It has no generation`, why: 'It must have generation to island.' },
      ],
      solution: `A feeder with DG normally must disconnect its DG when the grid is lost (anti-islanding). A microgrid is designed to island deliberately, with grid-forming sources, protection that works in both modes, and a controller that manages the transitions.`,
    },
    {
      id: 's13q2', type: 'numeric',
      prompt: `Two grid-forming sources of 60 kW and 40 kW, each with the same per-unit frequency droop, supply a 75 kW island load. How much does the 60 kW source supply, in kW?`,
      answer: 45, unit: 'kW', tolerance: 0.01,
      solution: `Equal per-unit droop gives equal per-unit loading: $75/100 = 0.75$; so $0.75 \\times 60 = 45$ kW (and 30 kW from the other).`,
      hint: `Load divides in proportion to ratings.`,
    },
    {
      id: 's13q3', type: 'mcq',
      prompt: `In a DC microgrid, which quantity plays the role that frequency plays in an AC system?`,
      choices: [
        { text: `The DC bus voltage`, correct: true, why: 'Correct; it signals the power balance.' },
        { text: `The current ripple`, why: 'Ripple is a quality issue, not a balance signal.' },
        { text: `The battery temperature`, why: 'Not a system-wide signal.' },
        { text: `The switching frequency`, why: 'That is internal to each converter.' },
      ],
      solution: `With no rotating machines and no AC frequency, power balance shows up as the charge on the bus capacitance: surplus raises the DC voltage, deficit lowers it. Sources and storage droop their output with bus voltage to share load.`,
    },
    {
      id: 's13q4', type: 'mcq',
      prompt: `Why might overcurrent protection that works in grid-connected mode fail when a microgrid islands?`,
      choices: [
        { text: `Inverter sources supply only limited fault current, perhaps 1.2–2 times rated, far below grid fault levels`, correct: true, why: 'Correct.' },
        { text: `Relays need the grid's frequency to operate`, why: 'They can measure an island\'s frequency.' },
        { text: `Islands have no faults`, why: 'Faults can occur anywhere.' },
        { text: `Breakers cannot open in island mode`, why: 'They can.' },
      ],
      solution: `Grid-connected, a fault draws current from the main grid's high fault level. Islanded and inverter-supplied, fault current may hardly exceed load current, so overcurrent relays set for grid-connected faults never pick up. Adaptive settings or other principles are needed.`,
    },
    {
      id: 's13q5', type: 'mcq',
      prompt: `What is the main efficiency argument for putting PV, a battery and DC loads on a common DC bus?`,
      choices: [
        { text: `It avoids repeated DC–AC–DC conversions, each costing a few per cent`, correct: true, why: 'Correct.' },
        { text: `DC cables have no resistance`, why: 'They do.' },
        { text: `DC needs no protection`, why: 'DC protection is harder.' },
        { text: `Batteries cannot connect to AC`, why: 'They connect through inverters.' },
      ],
      solution: `PV and batteries are DC, and many loads (electronics, LED lighting, EV charging, drives' DC links) are DC internally. Routing their power through an AC bus adds an inverter and a rectifier in series, each with 2–5 % losses. A DC or hybrid architecture removes those stages.`,
    },
  ],

  problems: [
    {
      id: 's13p1', level: 1,
      statement: `A battery supplies a DC load through an AC microgrid: battery inverter 97 %, AC distribution 97.5 %, load rectifier 96 %. Compare with a DC bus: DC–DC converter 98 %, DC distribution 98 %. What fraction of losses is avoided?`,
      solution: `**AC path:** $0.97 \\times 0.975 \\times 0.96 = 0.908$ → 9.2 % loss.

**DC path:** $0.98 \\times 0.98 = 0.960$ → 4.0 % loss.

The DC path avoids $(9.2 - 4.0)/9.2 = 57\\ \\%$ of the losses — and two power-conversion stages that would need cooling and maintenance.`,
      answer: `AC chain ≈ 90.8 % efficient, DC chain ≈ 96.0 %; DC avoids over half the losses.`,
    },
    {
      id: 's13p2', level: 2,
      statement: `In the worked example (matched 2 % droops, 120 kW load, 49.2 Hz), the load steps to 140 kW. Find the new frequency and outputs. The secondary controller then restores 50 Hz: by how much must each inverter's no-load frequency set-point be raised?`,
      solution: `**After the step:** loading $140/150 = 0.933$; $P_1 = 93.3$ kW, $P_2 = 46.7$ kW;

$$f = 50 - 1.0 \\times 0.933 = 49.07\\ \\text{Hz}$$

**Restoration.** To deliver the same power at 50 Hz, each droop line is shifted up by the deviation: both no-load set-points rise from 50.0 to $50 + 0.933 = 50.93$ Hz. Because both shift by the same amount (equal droop in Hz at full load), sharing is unchanged.

In practice secondary control is slow (seconds) and uses communication; if it fails the island simply runs at a slightly low frequency, still stable — the robustness that makes droop control attractive.`,
      answer: `49.07 Hz with 93.3 and 46.7 kW; secondary control raises both no-load set-points to about 50.93 Hz to restore 50 Hz.`,
    },
    {
      id: 's13p3', level: 3,
      statement: `A hybrid microgrid has a 400 V AC bus with a 100 kW diesel generator ($H = 1$ s) as the only rotating source, and a 700 V DC bus with PV and a battery, joined by a 60 kW interlinking converter. A 40 kW AC load is suddenly connected while the diesel runs at 50 kW. Estimate the initial RoCoF on the AC side if the interlinking converter does not respond, and discuss how the converter's control could help, and what limits it.`,
      solution: `**RoCoF without support:**

$$\\frac{df}{dt} = \\frac{\\Delta P f_0}{2HS} = \\frac{40 \\times 50}{2 \\times 1 \\times 100} = 10\\ \\text{Hz/s}$$

Within 100 ms frequency would fall about 1 Hz, before the diesel's governor (response of hundreds of milliseconds to seconds) catches up; its output must also rise to 90 kW, near its limit, and may stall it.

**Interlinking converter support.** If it compares normalised AC frequency deviation with normalised DC voltage deviation and transfers power to equalise them, it will start sending power from the DC side within tens of milliseconds, drawn first from the DC bus capacitance and then from the battery. It can supply up to its 60 kW rating — enough to cover the whole 40 kW step and cut RoCoF towards zero — with the battery's state of charge and its own current limit as constraints.

**Limits.** The converter's rating; the DC side's ability to supply (battery SOC, PV availability); control bandwidth and measurement delays (frequency must be measured over some window); and the risk of control interaction between the diesel's governor and the converter. Designs often add a fast "virtual inertia" term to the converter's control. Fault diagnosis must also distinguish such load steps from faults on either bus — they can look similar in the first cycles.`,
      answer: `About 10 Hz/s initially. A fast interlinking-converter response, drawing on the battery, can supply the 40 kW within its 60 kW rating and greatly reduce RoCoF, limited by its rating, the battery state, measurement delay and control interactions.`,
    },
  ],
}
