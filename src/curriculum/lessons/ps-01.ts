import type { WrittenLesson } from './index'

export const ps01: WrittenLesson = {
  id: 'ps-01',
  sections: [
    {
      stage: 'history',
      title: 'From Pearl Street to continental machines',
      blocks: [
        { kind: 'prose', text: `On 4 September 1882 Edison's **Pearl Street Station** in lower Manhattan began supplying DC to about 85 customers and 400 lamps within roughly a square mile. It was a complete system — generators, feeders, meters, fuses — but a local one: DC at 110 V could not travel far ([[mach-01|why transformers mattered]]).

AC and transformers broke that limit. After Niagara ([[mach-06|synchronous machines]]) and Lauffen–Frankfurt ([[mach-03|three-phase]]), utilities built ever larger central stations, because a big turbine is cheaper per kilowatt and a large system needs less spare capacity than many small ones. **Samuel Insull** in Chicago, from the 1890s to the 1920s, turned this into a business model: huge stations, interconnected networks, and tariffs that rewarded steady use so that the expensive plant ran as much of the day as possible.

Interconnection followed. In 1926 Britain's Electricity (Supply) Act created the Central Electricity Board to build a **National Grid** of 132 kV lines linking the best stations; it was operating as a unified system by the late 1930s. Across the world, neighbouring systems joined into **synchronous areas** in which every generator turns in lockstep. The Continental European synchronous area today spans more than twenty countries from Portugal to Turkey; the Eastern Interconnection of North America covers most of the US and Canada east of the Rockies.

The architecture is changing again. For a century the flow was one-way: large synchronous generators, high-voltage transmission, step-down distribution, passive consumers. Wind, solar and batteries connect through power electronics, often at the distribution level ([[pe-12|grid-connected converters]]); the network must now handle power flowing in both directions and generation that follows the weather.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why the grid looks the way it does',
      blocks: [
        { kind: 'prose', text: `A power system has one defining constraint: electrical energy is not stored in the network. At every instant, generation must equal demand plus losses. If it does not, the difference is drawn from or added to the kinetic energy of the spinning generators, and the frequency moves.

Around that constraint the grid has grown into a layered structure:

- **Generation** at a few kV to 27 kV, stepped up at the station.
- **Transmission** at 220–765 kV (and HVDC), meshed, connecting large stations and regions so that any generator can serve any load and the loss of one line or plant is survivable.
- **Sub-transmission** at 66–132 kV.
- **Distribution** at 10–33 kV (medium voltage), mostly radial feeders out of substations.
- **Low voltage** at 230/400 V (or 120/240 V) to buildings.

Why so many levels? Because transmitting power far requires high voltage ([[mach-01|losses scale as 1/V²]]), while using it safely requires low voltage, and each level is a compromise between the cost of insulation and switchgear and the cost of losses and conductor.

To understand any part of power systems — load flow, faults, protection, stability — you need this map, and the economics of how generation is chosen to run.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Base, peak, and the merit order',
      blocks: [
        { kind: 'prose', text: `Demand varies through the day, the week and the year. A system planner sees a **load duration curve**: a band of demand present almost all the time (**base load**), a band present for part of the day (**intermediate**), and short **peaks**.

Different technologies suit different bands, because they have different cost structures:

- **High capital, low running cost** — nuclear, large hydro, wind and solar (fuel-free) — should run as many hours as possible.
- **Low capital, high running cost** — open-cycle gas turbines, diesel — suit peaks that occur for a few hundred hours a year.
- Combined-cycle gas sits between.

In operation, generators are **dispatched in merit order**: cheapest marginal cost first, adding more expensive units as demand rises. The marginal unit sets the price in most electricity markets. Wind and solar, with almost zero marginal cost, enter first whenever available, pushing expensive units out — and when they vary, flexible units must fill the gap.

Two further services keep the system running: **reserves** (capacity held back to replace a sudden loss of the largest unit) and **frequency and voltage control** ([[ps-10|stability]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'One giant machine',
      blocks: [
        { kind: 'prose', text: `A synchronous area is, in effect, one enormous machine. Thousands of generators, from Lisbon to Istanbul, turn in exact synchronism; a load switched on in Rome is felt, instantly, as a tiny extra drag on all of them. Their combined rotating mass is a flywheel storing energy: when demand exceeds generation, the flywheel slows a little and the frequency falls; governors then open steam valves and water gates to restore the balance.

Frequency is therefore the system's balance meter. Every power station watches it, and the system operator steers it, minute by minute, through dispatch instructions and automatic controls.

The network is the machine's nervous system: meshed at high voltage, so that power reroutes itself when a line trips; radial at distribution, where simplicity and cost win and outages are local.` },
      ],
    },
    {
      stage: 'physics',
      title: 'How each kind of plant makes electricity',
      blocks: [
        { kind: 'prose', text: `**Thermal (coal, gas, oil, nuclear, biomass, geothermal):** heat makes steam, steam drives a turbine coupled to a synchronous generator. Efficiency is bounded by thermodynamics: 33–45 % for steam plants, up to about 60 % for combined-cycle gas turbines. Large, slow to start (hours for steam), but provide inertia and controllable output.

**Hydro:** falling water drives a turbine; power $P = \\rho g Q H \\eta$. Efficient (around 90 %), fast to start and ramp, and with reservoirs a store of energy. Pumped hydro stores grid energy by pumping uphill.

**Wind:** kinetic energy in moving air, captured by a rotor; power grows with the cube of wind speed ([[ren-05|wind energy]]). Connected through power electronics (full converter or doubly-fed machine).

**Solar PV:** photons to current directly in semiconductor junctions ([[ren-01|PV]]); DC output inverted to AC.

**Batteries:** store energy electrochemically; connected by inverters; fast, flexible, limited in energy.

**Synchronous versus inverter-based.** The first group (thermal, hydro) are synchronous machines that inherently provide inertia, fault current and voltage support ([[mach-06|synchronous machines]]). The second (wind, PV, batteries) are inverter-based resources whose behaviour is defined by software — capable of very fast control but providing inertia and fault current only if designed to ([[pe-12|grid-forming]]).

**Capacity factor** — actual energy over the energy at full rated power for a year — captures the difference between a megawatt of nuclear (≈90 %) and a megawatt of solar (≈10–25 %).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Energy, capacity and dispatch',
      blocks: [
        { kind: 'equation',
          tex: 'E_{year} = P_{rated} \\times 8760\\ \\text{h} \\times CF',
          name: 'Annual energy from capacity factor',
          meaning: `The energy a plant produces in a year, given its rating and capacity factor.`,
          symbols: [{ sym: 'CF', desc: 'capacity factor', unit: '' }] },
        { kind: 'equation',
          tex: '\\frac{dC_1}{dP_1} = \\frac{dC_2}{dP_2} = \\cdots = \\lambda, \\qquad \\sum P_i = P_{demand}',
          name: 'Economic dispatch: equal incremental cost',
          meaning: `Ignoring losses and limits, total cost is minimised when every running unit operates at the same incremental (marginal) cost λ. If one were cheaper at the margin, shifting output to it would save money. λ is the system's marginal price.`,
          symbols: [
            { sym: 'C_i(P_i)', desc: 'cost of running unit i at output P_i', unit: '€/h' },
            { sym: '\\lambda', desc: 'system incremental cost', unit: '€/MWh' },
          ] },
        { kind: 'equation',
          tex: 'P = \\rho g Q H \\eta',
          name: 'Hydro power',
          meaning: `Water density, gravity, flow and head; efficiency of turbine and generator.`,
          symbols: [
            { sym: 'Q', desc: 'flow', unit: 'm³/s' },
            { sym: 'H', desc: 'head', unit: 'm' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Energy and dispatch, worked',
      blocks: [
        { kind: 'example',
          title: 'Two units sharing 700 MW',
          given: `Unit 1: $C_1 = 20P_1 + 0.01P_1^2$ €/h. Unit 2: $C_2 = 25P_2 + 0.005P_2^2$ €/h ($P$ in MW). Demand 700 MW; ignore limits and losses. Separately: a 2 GW nuclear plant at 90 % capacity factor and a 100 MW solar farm at 20 %.`,
          find: `The economic dispatch and system marginal cost; the annual energy of the two plants.`,
          steps: [
            { text: `**Incremental costs:**`, tex: '\\frac{dC_1}{dP_1} = 20 + 0.02P_1, \\qquad \\frac{dC_2}{dP_2} = 25 + 0.01P_2' },
            { text: `**Equal λ with $P_2 = 700 - P_1$:**`, tex: '20 + 0.02P_1 = 25 + 0.01(700 - P_1) \\;\\Rightarrow\\; 0.03P_1 = 12 \\;\\Rightarrow\\; P_1 = 400\\ \\text{MW}' },
            { text: `**Result:**`, tex: 'P_2 = 300\\ \\text{MW}, \\qquad \\lambda = 20 + 0.02 \\times 400 = 28\\ €/\\text{MWh}' },
            { text: `**Annual energy:**`, tex: 'E_{nuc} = 2000 \\times 8760 \\times 0.9 = 15.8\\ \\text{TWh}, \\qquad E_{PV} = 100 \\times 8760 \\times 0.2 = 175\\ \\text{GWh}' },
          ],
          answer: `Unit 1 at 400 MW and unit 2 at 300 MW, both at a marginal cost of 28 €/MWh (total 17 550 €/h). The nuclear plant produces 15.8 TWh a year; the solar farm 175 GWh — 90 times less from a 20-times-smaller rating.`,
          check: `Check by perturbing: moving 1 MW from unit 1 to unit 2 changes cost by about $-28 + 28 = 0$ — the optimum. Unit 1 is cheaper at low output (20 against 25 €/MWh), but its incremental cost rises twice as fast, so unit 2 takes a growing share as demand rises. Capacity factor, not rating, determines energy: replacing the nuclear plant's energy with solar at 20 % would need about 9 GW.` },
      ],
    },
    {
      stage: 'applications',
      title: 'The grid in operation',
      blocks: [
        { kind: 'prose', text: `**System operators** (transmission system operators in Europe, ISOs/RTOs in North America) run the high-voltage network and balance supply and demand in real time.

**Markets** clear day-ahead and intraday, setting which units run; balancing markets and ancillary-service markets procure reserves, frequency response and voltage support.

**Distribution system operators** run the medium- and low-voltage networks, increasingly managing distributed generation, EV charging and flexible demand ([[ps-12|DG integration]]).

**Interconnectors** — AC ties and HVDC links — exchange power between areas and countries, sharing reserves and smoothing renewables over larger regions.

**Planning** decides decades ahead which plants and lines to build, using load forecasts, reliability criteria (such as N−1: survive the loss of any single element) and costs ([[ps-10|reliability]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Engineering a generation mix',
      blocks: [
        { kind: 'prose', text: `**Match technologies to the load duration curve**, accounting for fuel prices, carbon prices and capital costs; screening curves (annualised cost against hours of use) show which technology is cheapest for each band.

**Keep reserves for the largest credible loss.** Frequency-containment reserve sized to the loss of the largest unit or interconnector; replacement reserves behind it.

**Respect flexibility.** Minimum stable output, ramp rates and start-up times of thermal plants limit how they can follow net load (demand minus wind and solar).

**Plan for variability.** With high renewable shares, the critical periods are low wind and low sun at high demand, and the steep ramps when solar output falls at sunset. Storage, interconnection, flexible demand and dispatchable plants together cover them.

**Locate generation with the network in mind.** A plant far from load needs transmission; congestion changes the effective merit order by location.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the simple picture omits',
      blocks: [
        { kind: 'prose', text: `**Losses and network limits.** Equal-incremental-cost dispatch ignores line losses (which make remote cheap generation less attractive) and transmission limits (which force more expensive local generation). Real dispatch is an optimal power flow ([[ps-06|load flow]]).

**Unit constraints.** Minimum outputs, start-up costs and times make dispatch a combinatorial problem (unit commitment), not a smooth optimisation.

**Inertia and system strength.** A merit order chooses units by cost; it does not by itself ensure enough synchronous inertia or fault level remains online, which operators now must constrain explicitly.

**Weather-dependence.** Capacity factors are averages; the power system must survive specific bad weeks, not average years.

**The one-way assumption has ended.** Distribution networks were designed for power flowing out from the substation; local generation now reverses it, with consequences for voltage and protection explored later in this school.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's1q1', type: 'mcq',
      prompt: `Why must generation equal demand at every instant in an AC power system?`,
      choices: [
        { text: `Because laws require it`, why: 'It is physics, not regulation.' },
        { text: `Because the network stores almost no energy; any imbalance is supplied from or absorbed by the kinetic energy of rotating generators, changing the frequency`, correct: true, why: 'Correct. Frequency is the measure of that imbalance.' },
        { text: `Because transformers cannot carry excess power`, why: 'Transformers have nothing to do with the balance.' },
        { text: `Because cables would melt`, why: 'An imbalance changes frequency, not conductor temperature.' },
      ],
      solution: `Lines, cables and transformers store only tiny amounts of energy in their fields. If load exceeds generation, the extra energy comes from the rotating masses of the synchronous generators, which slow down — the frequency falls. If generation exceeds load, they speed up. Frequency is therefore a direct, system-wide measure of the balance, and the reason power systems are controlled through it.`,
    },
    {
      id: 's1q2', type: 'numeric',
      prompt: `A 50 MW wind farm has a capacity factor of 35 %. How much energy does it produce in a year, in GWh?`,
      answer: 153.3, unit: 'GWh', tolerance: 0.01,
      solution: `$$E = 50 \\times 8760 \\times 0.35 = 153\\,300\\ \\text{MWh} = 153.3\\ \\text{GWh}$$`,
      hint: `Rating × 8760 h × capacity factor.`,
    },
    {
      id: 's1q3', type: 'numeric',
      prompt: `Two units have incremental costs $10 + 0.04P_1$ and $14 + 0.02P_2$ €/MWh. If they share 500 MW economically, what is $P_1$, in MW?`,
      answer: 233.3, unit: 'MW', tolerance: 0.01,
      solution: `$$10 + 0.04P_1 = 14 + 0.02(500 - P_1) = 24 - 0.02P_1 \\;\\Rightarrow\\; 0.06P_1 = 14 \\;\\Rightarrow\\; P_1 = 233.3\\ \\text{MW}$$

$P_2 = 266.7$ MW; both at $\\lambda = 19.3\\ €/\\text{MWh}$.`,
      hint: `Set the incremental costs equal with $P_1 + P_2 = 500$.`,
    },
    {
      id: 's1q4', type: 'mcq',
      prompt: `Why is the grid built with several voltage levels instead of one?`,
      choices: [
        { text: `Because transformers are cheap`, why: 'They are a cost, justified by what they enable.' },
        { text: `Because long-distance bulk transfer is cheapest at very high voltage (low current and losses), while local distribution and use are safest and cheapest at lower voltages; each level balances insulation cost against losses and conductor cost`, correct: true, why: 'Correct.' },
        { text: `Because different countries use different voltages`, why: 'Within one country there are still many levels.' },
        { text: `Because generators cannot produce high voltage`, why: 'Generators produce 10–27 kV by design choice; the levels exist for transmission and use.' },
      ],
      solution: `Line losses fall with the square of voltage for a given power, so moving gigawatts hundreds of kilometres is economical only at hundreds of kilovolts. But high voltage needs large clearances, expensive insulation and switchgear, so it is not used where power is spread among many small customers. Successive transformations give each part of the network the voltage that minimises its total cost.`,
    },
    {
      id: 's1q5', type: 'mcq',
      prompt: `In which year did Edison's Pearl Street Station begin supplying customers?`,
      choices: [
        { text: `1879`, why: 'That was the year of Edison’s practical incandescent lamp demonstration.' },
        { text: `1882`, correct: true, why: 'Correct — 4 September 1882.' },
        { text: `1895`, why: 'Niagara’s Adams station began in 1895.' },
        { text: `1926`, why: 'The British Electricity (Supply) Act creating the National Grid was 1926.' },
      ],
      solution: `Pearl Street Station in lower Manhattan began commercial DC supply on 4 September 1882, serving a small area around Wall Street. It was the first complete central-station electric system in the United States.`,
    },
  ],

  problems: [
    {
      id: 's1p1', level: 1,
      statement: `A reservoir hydro plant has a head of 120 m and a flow of 80 m³/s, with an overall efficiency of 90 %. Find its power output. How much energy is stored in 10 million cubic metres of water at that head?`,
      solution: `**Power:**

$$P = 1000 \\times 9.81 \\times 80 \\times 120 \\times 0.9 = 84.8\\ \\text{MW}$$

**Stored energy** (gravitational, then converted at 90 %):

$$E = \\rho g V H \\eta = 1000 \\times 9.81 \\times 10^7 \\times 120 \\times 0.9 = 1.06\\times10^{13}\\ \\text{J} = 2.94\\ \\text{GWh}$$

At 84.8 MW that lasts about 35 hours. Reservoir hydro is both a generator and a large energy store.`,
      answer: `84.8 MW; about 2.9 GWh from 10 million m³ — some 35 hours at full output.`,
    },
    {
      id: 's1p2', level: 2,
      statement: `In the dispatch example, unit 1 has a maximum output of 350 MW. Re-solve for 700 MW of demand. What is the new marginal cost, and why does it rise?`,
      solution: `The unconstrained solution wanted $P_1 = 400\\ \\text{MW}$, above the limit. Fix $P_1 = 350\\ \\text{MW}$; unit 2 supplies the rest:

$$P_2 = 350\\ \\text{MW}$$

**Marginal cost** is now set by unit 2, the only unit able to respond:

$$\\lambda = 25 + 0.01 \\times 350 = 28.5\\ €/\\text{MWh}$$

(Unit 1's incremental cost at its limit is $20 + 7 = 27$, below λ — which is exactly why it is at its maximum.)

**Total cost:** $C_1 = 20 \\times 350 + 0.01 \\times 350^2 = 8225$; $C_2 = 25 \\times 350 + 0.005 \\times 350^2 = 9362.5$; total 17 587.5 €/h, 37.5 €/h more than unconstrained. Constraints always raise cost; their shadow price appears in the marginal cost.`,
      answer: `$P_1 = 350$, $P_2 = 350\\ \\text{MW}$; λ = 28.5 €/MWh, set by unit 2; total cost rises by 37.5 €/h.`,
    },
    {
      id: 's1p3', level: 3,
      statement: `A system's demand varies between 30 GW and 50 GW. It must cover the loss of its largest unit, 1.6 GW, and its synchronous generators total an inertia constant of 5 s on 40 GW of online rating. Estimate the initial rate of change of frequency after the largest unit trips, at 50 Hz. What happens if renewables displace half the synchronous plant?`,
      solution: `**Swing equation, initial rate.** Immediately after the loss, before governors act, the power deficit $\\Delta P$ is drawn from stored kinetic energy $E_k = H S$:

$$\\frac{df}{dt} = \\frac{\\Delta P\\,f_0}{2E_k} = \\frac{1.6 \\times 50}{2 \\times 5 \\times 40} = 0.20\\ \\text{Hz/s}$$

**Half the synchronous plant displaced.** Online synchronous rating 20 GW, $E_k$ halved:

$$\\frac{df}{dt} = \\frac{1.6 \\times 50}{2 \\times 5 \\times 20} = 0.40\\ \\text{Hz/s}$$

Twice as fast. Frequency reaches the under-frequency load-shedding threshold (commonly around 49.0–48.8 Hz) in half the time, leaving less time for reserves to respond, and rate-of-change-of-frequency protection on distributed generators may trip, compounding the event.

**Responses:** limit the largest single loss; procure fast frequency response from batteries (sub-second); require grid-forming inverters providing synthetic inertia; keep minimum synchronous inertia online or add synchronous condensers. This is now a binding constraint in systems such as Great Britain, Ireland and Australia ([[ps-10|stability]]).`,
      answer: `About 0.20 Hz/s initially; with half the synchronous plant displaced, 0.40 Hz/s — leaving half the time for reserves to act.`,
    },
  ],
}
