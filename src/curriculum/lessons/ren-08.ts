import type { WrittenLesson } from './index'

export const ren08: WrittenLesson = {
  id: 'ren-08',
  sections: [
    {
      stage: 'history',
      title: 'From diesel islands to solar mini-grids',
      blocks: [
        { kind: 'prose', text: `For most of the twentieth century, places beyond the grid — islands, mines, villages, telecom towers, research stations — ran on diesel generators. Fuel was expensive and had to be shipped; generators ran inefficiently at part load; but the technology was simple and dispatchable.

From the 1980s, engineers began adding wind turbines and PV to diesel systems to save fuel, and batteries to let the diesel switch off. Designing such systems required simulating them hour by hour over a year — a task that gave rise to software tools such as **HOMER**, developed at the US National Renewable Energy Laboratory from the early 1990s, which compares thousands of combinations of components by **net present cost** and reliability. Research in the 1990s and 2000s formalised sizing by **loss of power supply probability** (LPSP) and **levelised cost of energy** (LCOE).

As PV and battery prices fell through the 2010s, the balance tipped: in many places a solar–battery system with a small diesel backup became cheaper than diesel alone. Mini-grids spread across Africa and Asia, and island grids — from Hawaii to small Pacific and Indian Ocean islands — moved to high renewable shares. Morocco's own **PERG** rural electrification programme (from 1996) combined grid extension with solar home systems for scattered villages. Large hybrid power plants now pair solar, wind and storage behind a single grid connection.` },
      ],
    },
    {
      stage: 'need',
      title: 'No single source is enough',
      blocks: [
        { kind: 'prose', text: `Each renewable source has a characteristic profile:

- **Solar:** daytime only, predictable daily shape, seasonal variation, cloudy spells.
- **Wind:** often stronger at night and in winter at many sites, but weather-driven with calm periods lasting days.
- **Hydro, biomass:** dispatchable but limited.

Loads, meanwhile, often peak in the evening. A system relying on one source needs huge oversizing or storage to stay reliable. Combining sources with **complementary** profiles, plus storage and a dispatchable backup, can meet a load more reliably and more cheaply than any single source.

The design problem: choose the sizes of PV, wind, battery and backup generator to meet the load at a required reliability, at minimum lifetime cost — subject to real constraints like space, budget, fuel logistics and maintenance capability.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Energy balance, reliability and cost',
      blocks: [
        { kind: 'prose', text: `**The energy balance**, hour by hour: generation from each source, minus load, either charges the battery (up to its limits), is curtailed, or — if negative — is supplied by the battery, then the backup, then left unserved.

**Reliability metrics:**

- **Loss of power supply probability (LPSP):** unserved energy divided by total demand over the period (sometimes defined as the fraction of hours with a shortfall).
- **Loss of load expectation:** hours per year with unserved load.
- **Renewable fraction:** share of energy from renewables.

**Cost metrics:**

- **Net present cost (NPC):** all capital, replacement, O&M and fuel costs over the project life, discounted.
- **Levelised cost of energy (LCOE):** annualised cost divided by energy served.

**The capital recovery factor** converts a present cost into an equivalent annual payment over $n$ years at discount rate $r$: $\\text{CRF} = r(1+r)^n/((1+r)^n - 1)$.

**Sizing approaches:**

1. **Rules of thumb** from average daily energy and days of autonomy.
2. **Chronological simulation** over a representative year (or many years) of hourly weather and load, for each candidate configuration, then picking the cheapest that meets the LPSP target — what HOMER and similar tools do.
3. **Optimisation** (linear or mixed-integer programming, metaheuristics) for many components and constraints.

Plotting all designs that achieve a given LPSP gives an **iso-reliability curve** trading PV against battery size; the cheapest point on it is the optimum.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Filling a bucket that leaks at night',
      blocks: [
        { kind: 'prose', text: `Picture the load as a steady leak from a bucket (the battery). PV pours water in only during the day; wind pours sporadically; the diesel is a tap you can open at a price. To never run dry, you can make the daytime pour bigger (more PV), the bucket bigger (more battery), or keep the tap ready.

The last few per cent of reliability are the most expensive. A system sized for the average day runs dry every cloudy week. Covering a rare five-day cloudy spell with batteries alone means buying a bucket that sits mostly full the rest of the year. A small diesel that runs only those few days, or wind that blows when the sun does not, covers the gap far more cheaply.

So hybrid design is about matching the *shape* of supply to the *shape* of demand, and buying reliability where it is cheapest — not just matching annual totals.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What shapes the design',
      blocks: [
        { kind: 'prose', text: `**Load profile.** Evening-peaking loads force energy through the battery, adding its losses (round trip 85–92 %) and cycling. Shifting flexible loads (water pumping, ice-making, mills) to daytime reduces battery size dramatically.

**Resource variability.** Use multi-year data: averages hide the worst spells that set storage size. Correlation between sources matters: complementary wind and solar reduce storage needs; correlated ones do not.

**Battery operation.** Usable depth of discharge, C-rate limits, temperature, and ageing with cycling ([[ren-06|batteries]]). A battery cycled daily will need replacement within the project life.

**Diesel behaviour.** Fuel consumption is roughly linear with output plus a no-load term; generators below about 30 % load run inefficiently and wet-stack, so dispatch strategies (load-following versus cycle-charging) matter.

**Power versus energy.** Peak load and motor starting set inverter and generator ratings; daily and multi-day energy sets PV and battery energy.

**Grid-forming.** In an islanded hybrid system, at least one source must set voltage and frequency: the diesel, or a grid-forming battery inverter that lets the diesel stop ([[ren-09|microgrids]]).

**Economics.** Capital-heavy renewables are sensitive to the discount rate; diesel is sensitive to fuel price and logistics. Both depend on lifetimes and replacement schedules.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Sizing relations',
      blocks: [
        { kind: 'equation',
          tex: '\\text{LPSP} = \\frac{\\sum_t E_{unmet}(t)}{\\sum_t E_{load}(t)}',
          name: 'Loss of power supply probability (energy basis)',
          meaning: `Fraction of demanded energy not supplied over the simulation period.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{CRF} = \\frac{r(1+r)^n}{(1+r)^n - 1}, \\qquad \\text{LCOE} = \\frac{\\sum_k \\text{CRF}_k C_k + C_{O\\&M} + C_{fuel}}{E_{served}}',
          name: 'Annualised cost and LCOE',
          meaning: `Each component's capital is annualised over its own life $n_k$; O&M and fuel are annual costs.`,
          symbols: [
            { sym: 'r', desc: 'discount rate', unit: '—' },
            { sym: 'n', desc: 'lifetime', unit: 'years' },
          ] },
        { kind: 'equation',
          tex: 'P_{PV} = \\frac{E_{day} + E_{night}/\\eta_{bat}}{H\\cdot PR}, \\qquad E_{bat} = \\frac{E_{night}\\,N_{aut}}{DoD}',
          name: 'First-cut PV and battery size',
          meaning: `PV covers daytime load plus battery charging for the night; the battery covers night load for $N_{aut}$ days at usable depth of discharge. Here $H$ is peak sun hours per day.`,
          symbols: [{ sym: 'H', desc: 'peak sun hours', unit: 'h/day' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A village mini-grid',
      blocks: [
        { kind: 'example',
          title: 'First-cut sizing and cost against diesel',
          given: `A village uses 200 kWh/day: 80 kWh during daylight, 120 kWh in the evening and night. Site: 5.5 peak sun hours/day, PR 0.80. Battery: 90 % round trip, 80 % usable DoD, one night of autonomy. Costs: PV 700 €/kWp (20 years); battery 300 €/kWh (10 years); inverters and balance of system 20 000 € (20 years); O&M 2 % of capital per year; 8 % discount rate. Diesel alternative: 0.30 L/kWh at 1.20 €/L.`,
          find: `PV and battery sizes, LCOE of the solar–battery system, and diesel fuel cost per kWh.`,
          steps: [
            { text: `**PV:**`, tex: 'P_{PV} = \\frac{80 + 120/0.9}{5.5 \\times 0.8} = \\frac{213.3}{4.4} = 48.5\\ \\text{kWp}' },
            { text: `**Battery:**`, tex: 'E_{bat} = \\frac{120}{0.8} = 150\\ \\text{kWh}' },
            { text: `**Capital:** PV $48.5 \\times 700 = 33\\,950$ €; battery $150 \\times 300 = 45\\,000$ €; BOS 20 000 €.` },
            { text: `**Annualised** (CRF 0.1019 for 20 years, 0.1490 for 10 years):`, tex: '33\\,950(0.1019) + 45\\,000(0.1490) + 20\\,000(0.1019) + 0.02(98\\,950) = 14\\,180\\ \\text{€/year}' },
            { text: `**LCOE:**`, tex: '\\frac{14\\,180}{200 \\times 365} = 0.194\\ \\text{€/kWh}' },
            { text: `**Diesel fuel alone:**`, tex: '0.30 \\times 1.20 = 0.36\\ \\text{€/kWh}' },
          ],
          answer: `About 48.5 kWp of PV and 150 kWh of battery, at an LCOE of about 0.19 €/kWh — roughly half the *fuel* cost of diesel alone (0.36 €/kWh, before diesel capital, maintenance and logistics).`,
          check: `This first cut assumes every day is average. A few cloudy days in a row would empty the battery: the system would have a non-zero LPSP that only a chronological simulation can estimate. Adding a small diesel generator for those days, or 20–30 % more PV, is typically cheaper than doubling the battery. Notice that the battery is the largest annual cost — because most of the energy is used at night. Moving 40 kWh of load (e.g. water pumping) to daytime would cut the battery to 100 kWh and the PV by about 2 kWp.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Hybrid systems in practice',
      blocks: [
        { kind: 'prose', text: `**Rural mini-grids:** solar–battery–diesel for villages; often with smart meters and prepayment.

**Islands:** high-renewable grids replacing imported diesel; wind, solar, batteries and sometimes pumped hydro.

**Telecom towers and remote infrastructure:** PV–battery with generator backup; reliability above 99.9 %.

**Mines and industrial sites:** large solar–wind–battery plants supplementing or replacing gas and diesel generation.

**Grid-connected hybrid plants:** solar + wind + storage sharing one grid connection, raising its utilisation and providing firm output.

**Agriculture:** solar water pumping, with water tanks as cheap storage instead of batteries — common across Morocco and North Africa.

**Hydrogen hybrids:** renewables oversized relative to electrolysers to raise their utilisation ([[ren-07|hydrogen]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing well',
      blocks: [
        { kind: 'prose', text: `**Measure the load** before sizing; surveys overestimate or underestimate, and demand grows once supply is reliable.

**Use long-term hourly data** and simulate chronologically; check the worst week, not just the average day.

**Set a realistic reliability target** with the users: 99 % is far cheaper than 99.9 %.

**Plan dispatch:** when the diesel starts, at what battery SOC, minimum run time; these rules change fuel use and battery life significantly ([[ren-10|energy management]]).

**Design for maintenance and local capacity:** standard components, remote monitoring, spare parts, training.

**Plan for growth:** modular PV and battery additions; inverter headroom.

**Do a sensitivity analysis:** fuel price, discount rate, battery price and load growth can change the optimal mix.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where sizing methods fall short',
      blocks: [
        { kind: 'prose', text: `**Weather data limits:** a single typical year understates extremes; climate change shifts patterns.

**Load uncertainty** often exceeds resource uncertainty, especially for new mini-grids.

**Ageing and failures** are hard to model; batteries, inverters and generators fail in ways simulations ignore.

**Economic metrics** depend on assumptions; LCOE ignores the value of reliability and the timing of supply.

**Social factors** — tariffs, willingness to pay, ownership and maintenance arrangements — often decide success more than technical optimisation.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r8q1', type: 'numeric',
      prompt: `Over five days, a system faces 200 kWh of demand per day and fails to supply 0, 15, 40, 0 and 5 kWh. What is its LPSP, in per cent?`,
      answer: 6, unit: '%', tolerance: 0.01,
      solution: `$$\\text{LPSP} = \\frac{0 + 15 + 40 + 0 + 5}{5 \\times 200} = \\frac{60}{1000} = 6\\ \\%$$`,
      hint: `Unserved energy over total demand.`,
    },
    {
      id: 'r8q2', type: 'numeric',
      prompt: `What is the capital recovery factor for a 10-year life at 8 % discount rate?`,
      answer: 0.149, unit: '—', tolerance: 0.01,
      solution: `$$\\text{CRF} = \\frac{0.08 \\times 1.08^{10}}{1.08^{10} - 1} = \\frac{0.08 \\times 2.1589}{1.1589} = 0.1490$$`,
      hint: `$r(1+r)^n/((1+r)^n - 1)$.`,
    },
    {
      id: 'r8q3', type: 'mcq',
      prompt: `Why is a small diesel generator often included in a solar–battery mini-grid?`,
      choices: [
        { text: `It covers rare multi-day shortfalls far more cheaply than sizing the battery for them`, correct: true, why: 'Correct.' },
        { text: `Because batteries cannot be charged by PV`, why: 'They can.' },
        { text: `Because PV needs a diesel to start`, why: 'Grid-forming inverters can start the system.' },
        { text: `To raise the renewable fraction`, why: 'It lowers it slightly.' },
      ],
      solution: `Storage sized for the worst cloudy spell would sit underused most of the year. A generator running a few days a year achieves the same reliability at a fraction of the cost, with a small loss of renewable fraction.`,
    },
    {
      id: 'r8q4', type: 'mcq',
      prompt: `What does an iso-reliability curve show?`,
      choices: [
        { text: `All combinations of component sizes (e.g. PV and battery) that achieve the same LPSP`, correct: true, why: 'Correct; the cheapest point on it is the optimum.' },
        { text: `Cost against time`, why: 'Not the definition.' },
        { text: `The battery voltage curve`, why: 'Unrelated.' },
        { text: `The P–V curve of the array`, why: 'Unrelated.' },
      ],
      solution: `More PV with a smaller battery, or less PV with a larger battery, can give the same reliability. Plotting these pairs and overlaying cost shows where the cheapest design lies.`,
    },
    {
      id: 'r8q5', type: 'mcq',
      prompt: `How does shifting flexible loads to daytime affect a solar–battery system?`,
      choices: [
        { text: `It reduces battery size and losses, because energy is used directly from PV instead of passing through storage`, correct: true, why: 'Correct.' },
        { text: `It increases battery size`, why: 'The opposite.' },
        { text: `It has no effect`, why: 'It changes the storage requirement significantly.' },
        { text: `It reduces PV yield`, why: 'PV yield is set by the sun.' },
      ],
      solution: `Energy used at night must be stored, incurring battery capital, round-trip losses and cycling wear. Daytime use avoids all three, and the PV needed falls slightly too.`,
    },
  ],

  problems: [
    {
      id: 'r8p1', level: 1,
      statement: `In the worked example, 40 kWh of the night load (water pumping) is moved to daytime. Recompute PV and battery sizes.`,
      solution: `Day 120 kWh, night 80 kWh.

$$P_{PV} = \\frac{120 + 80/0.9}{4.4} = \\frac{208.9}{4.4} = 47.5\\ \\text{kWp}, \\qquad E_{bat} = \\frac{80}{0.8} = 100\\ \\text{kWh}$$

The battery shrinks by a third (saving 15 000 € of capital, ≈ 2200 €/year annualised) and PV by 1 kWp.`,
      answer: `PV ≈ 47.5 kWp, battery 100 kWh (down from 48.5 kWp and 150 kWh).`,
    },
    {
      id: 'r8p2', level: 2,
      statement: `A diesel generator of 60 kW consumes fuel $F = 0.08P_{rated} + 0.25P$ litres/hour ($P$ in kW). Compare fuel per kWh when it runs at 15 kW and at 50 kW. What does this imply for a hybrid dispatch strategy?`,
      solution: `**At 15 kW:** $F = 0.08 \\times 60 + 0.25 \\times 15 = 4.8 + 3.75 = 8.55$ L/h → $8.55/15 = 0.57$ L/kWh.

**At 50 kW:** $F = 4.8 + 12.5 = 17.3$ L/h → $0.346$ L/kWh.

Running at low load uses 65 % more fuel per kWh (and damages the engine through wet-stacking). **Strategy:** run the generator less often but near full load, charging the battery with the excess (cycle-charging), rather than letting it follow a small load; or size the generator smaller and let the battery cover peaks.`,
      answer: `0.57 L/kWh at 15 kW vs 0.35 L/kWh at 50 kW: run the diesel near full load and charge the battery with the surplus.`,
    },
    {
      id: 'r8p3', level: 3,
      statement: `For the village of the worked example, a chronological simulation shows: with 48.5 kWp and 150 kWh, LPSP = 4 %. Option A: add 50 kWh of battery → LPSP 2 %. Option B: add 15 kWp PV → LPSP 2.5 %. Option C: add a 30 kW diesel (capital 12 000 €, 10-year life) supplying the remaining 4 % of energy at 0.40 L/kWh (low load) and 1.20 €/L → LPSP ≈ 0 %. Compare the extra annual cost of each, per percentage point of LPSP reduced.`,
      solution: `Annual energy 73 000 kWh; 1 % LPSP = 730 kWh.

**A:** $50 \\times 300 \\times 0.1490 = 2235$ €/year (+2 % O&M on 15 000 € = 300) → 2535 €/year for 2 points → **1270 € per point**.

**B:** $15 \\times 700 \\times 0.1019 = 1070$ €/year (+210 O&M) → 1280 €/year for 1.5 points → **850 € per point**.

**C:** capital $12\\,000 \\times 0.1490 = 1790$ €/year; fuel $0.04 \\times 73\\,000 \\times 0.40 \\times 1.20 = 1400$ €/year; maintenance say 500 €/year → 3690 €/year for 4 points → **920 € per point**, and it reaches nearly 100 % reliability.

**Conclusion.** PV is the cheapest first step; the diesel is the only option that eliminates shortfalls and is close in cost per point; extra battery is the most expensive. A combination — some extra PV plus a small diesel — is likely optimal, which is what optimisation tools usually find.`,
      answer: `≈ 1270 €/point (battery), ≈ 850 €/point (PV), ≈ 920 €/point (diesel, reaching ≈ 0 % LPSP). Extra PV plus a small diesel is the likely optimum.`,
    },
  ],
}
