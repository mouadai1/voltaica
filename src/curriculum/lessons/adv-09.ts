import type { WrittenLesson } from './index'

export const adv09: WrittenLesson = {
  id: 'adv-09',
  sections: [
    {
      stage: 'history',
      title: 'Putting intelligence into the wires',
      blocks: [
        { kind: 'prose', text: `For most of its history the grid was monitored closely at the top — power stations and transmission substations, through SCADA ([[ps-14|SCADA]]) — and barely at all at the bottom. Distribution operators learned of outages when customers telephoned; meters were read by hand once a month or quarter.

Change came piece by piece. **Ripple control**, sending audio-frequency signals over the distribution network to switch water heaters and street lights, was used in Europe from the 1930s–50s, an early form of **demand response**. **Automatic meter reading** spread in the 1980s and 90s. Italy's **Enel** began installing some 30 million remotely managed electronic meters in 2001, one of the first national rollouts. The 2003 blackouts in North America and Italy strengthened arguments for better visibility and control.

The term **"smart grid"** gained currency in the mid-2000s and was written into US policy in the **Energy Independence and Security Act of 2007**; the EU's Third Energy Package (2009) pushed smart-meter rollouts. Standards followed: **IEC 61850** for substation automation (from 2003), the **NIST** smart-grid interoperability framework (2010), and the European **Smart Grid Architecture Model** (SGAM, 2012). By the 2020s hundreds of millions of smart meters, distribution automation, PMUs and controllable DERs made the grid observable and controllable far deeper than before — and created new challenges in data, privacy and cybersecurity.` },
      ],
    },
    {
      stage: 'need',
      title: 'An active, two-way network',
      blocks: [
        { kind: 'prose', text: `The traditional grid was designed for one-way flow and passive loads. Today's grid must accommodate:

- millions of distributed generators and batteries, many behind the meter ([[ps-12|DG integration]]);
- electric vehicles and heat pumps adding large, partly flexible loads;
- reverse flows, voltage rise and congestion in distribution;
- customers who produce, store and trade energy;
- higher expectations of reliability and faster restoration.

A **smart grid** adds measurement, communication and control at every level so that the network can be **observed** (what is happening?), **analysed** (is it secure? what will happen?) and **controlled** (switching, voltage control, demand response, DER dispatch) — economically and securely. Understanding its layers lets an engineer design systems that fit together and spot where the weak links are.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Layers of a smart grid',
      blocks: [
        { kind: 'prose', text: `**Measurement.** Smart meters (energy, voltage, events every 15–60 minutes, outage alerts), PMUs and micro-PMUs (synchronised phasors at tens of frames per second), line sensors, DER and battery telemetry, substation IEDs.

**Communication.** A hierarchy of networks: home and premises (Wi-Fi, Zigbee), neighbourhood/field area (power-line communication, RF mesh, cellular), and wide-area backbone (fibre, microwave). Requirements differ enormously: protection messages within milliseconds; SCADA within seconds; meter data within hours. Protocols include IEC 61850 (substations), DNP3 and IEC 60870-5-104 (SCADA), DLMS/COSEM (meters), IEEE 2030.5 and OpenADR (DER and demand response).

**Data and analytics.** Meter data management, distribution state estimation using sparse measurements plus pseudo-measurements ([[ps-14|state estimation]]), forecasting, outage management, hosting-capacity analysis.

**Control and applications.**

- **Fault location, isolation and service restoration (FLISR):** automatically locate a fault, open switches around it, and restore supply to healthy sections from alternative feeders in seconds to minutes.
- **Volt/VAR optimisation (VVO)** and **conservation voltage reduction (CVR):** coordinate tap changers, capacitors and inverters to keep voltages within limits and, often, lower them slightly to save energy.
- **Demand response (DR):** price signals (time-of-use, critical peak, real-time) or direct control of flexible loads.
- **DER management (DERMS)** and **virtual power plants**.

**Architecture.** SGAM organises interoperability in layers (component, communication, information, function, business) across domains (generation to customer) and zones (process to market).

**Cybersecurity** spans all layers: authentication, encryption, segmentation, monitoring (IEC 62351, NERC CIP).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A nervous system for the grid',
      blocks: [
        { kind: 'prose', text: `The old grid was a strong body with a nervous system only in its head: the control centre saw transmission well, and the limbs — thousands of distribution feeders — felt nothing until someone shouted. A smart grid grows nerves into the limbs (meters and sensors), reflexes in the spinal cord (local automation that isolates a fault in seconds without waiting for the brain), and a brain that learns patterns (analytics and forecasting).

Like any nervous system, it has trade-offs. Every sensor and message costs money and creates data to store and protect. Reflexes must be fast and reliable, so they stay local and simple; the brain can be slower but sees more. And a nervous system can be attacked: a false signal causing a reflex can do as much damage as a real injury — so trust and security are built into each layer.

Demand response is the grid's way of asking the body to move: instead of always making more power when demand peaks, nudge flexible loads — water heaters, EV chargers, air conditioners — to shift a little in time.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Constraints that shape design',
      blocks: [
        { kind: 'prose', text: `**Latency budgets.** Protection signalling over IEC 61850 GOOSE requires transfer times of a few milliseconds for the most demanding trip messages; FLISR can take seconds; VVO minutes; billing data hours. The communication technology must match: you cannot run protection over a smart-meter mesh.

**Observability in distribution.** Few real-time measurements per feeder, many unmeasured loads and DERs: distribution state estimation relies on pseudo-measurements (forecasts, typical load profiles) with large uncertainty; adding a few well-placed measurements improves accuracy substantially ([[ps-14|observability]]).

**Voltage sensitivity of loads.** The **CVR factor** — percentage change in energy per percentage change in voltage — is typically about 0.5–1.0 for distribution feeders, depending on load mix (resistive heating responds fully over short times; thermostatically controlled loads and constant-power electronics much less).

**Demand response physics.** Thermostatic loads (water heaters, air conditioners) can be shifted but **rebound** afterwards: deferred energy returns as a later peak. Aggregation smooths individual behaviour; diversity and limits on comfort and process constraints bound what is available.

**Data volume and quality.** Millions of meters at 15-minute resolution produce gigabytes per day; missing data, clock errors and mislabelled phase connections are common and must be handled.

**Privacy.** High-resolution consumption data reveal household behaviour; regulations limit access and use.

**Cyber-physical risk.** Compromised control channels can open breakers or manipulate DERs at scale, as the 2015 and 2016 attacks on Ukrainian grids demonstrated ([[ps-14|cyber security]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Smart-grid relations',
      blocks: [
        { kind: 'equation',
          tex: '\\text{CVR}_f = \\frac{\\Delta E/E}{\\Delta V/V}',
          name: 'Conservation voltage reduction factor',
          meaning: `Energy saved per unit of voltage reduction (both in per cent).`,
          symbols: [] },
        { kind: 'equation',
          tex: 'D = N_{dev}\\cdot r\\cdot s\\cdot b',
          name: 'Smart-meter data volume',
          meaning: `Devices × readings per day × registers per reading × bytes per register.`,
          symbols: [{ sym: 'r', desc: 'readings per day', unit: '1/day' }] },
        { kind: 'equation',
          tex: 'P_{DR} = N\\,P_{unit}\\,p_{on}',
          name: 'Available demand response from thermostatic loads',
          meaning: `Number of devices times their rating times the fraction that would be on (the diversified demand) at the time of the call.`,
          symbols: [{ sym: 'p_{on}', desc: 'fraction on at that moment', unit: '—' }] },
        { kind: 'equation',
          tex: 't_{tx} = \\frac{8\\,B}{R}',
          name: 'Transmission time of a message',
          meaning: `Bytes $B$ at link rate $R$ (bit/s), before queuing, processing and propagation delays.`,
          symbols: [{ sym: 'R', desc: 'link rate', unit: 'bit/s' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A distribution utility\'s smart-grid case',
      blocks: [
        { kind: 'example',
          title: 'Data, demand response and voltage reduction',
          given: `A utility with 1 million smart meters reading 15-minute intervals (96 per day), 50 bytes per reading. 100 000 customers have 3 kW electric water heaters, of which 30 % are on at the evening peak. A substation supplies 500 MWh/day; VVO can lower average delivery voltage by 3 % with a CVR factor of 0.8.`,
          find: `Daily meter data; demand-response capacity from water heaters; daily energy saved by CVR.`,
          steps: [
            { text: `**Meter data:**`, tex: '10^6 \\times 96 \\times 50\\ \\text{B} = 4.8\\ \\text{GB/day}' },
            { text: `**Water-heater DR:**`, tex: '100\\,000 \\times 3\\ \\text{kW} \\times 0.30 = 90\\ \\text{MW}' },
            { text: `**CVR saving:**`, tex: '0.8 \\times 3\\ \\% = 2.4\\ \\% \\;\\Rightarrow\\; 0.024 \\times 500 = 12\\ \\text{MWh/day}' },
          ],
          answer: `About 4.8 GB of meter data per day (≈ 1.75 TB a year); about 90 MW of peak reduction available from water heaters (less after rebound and opt-outs); about 12 MWh/day saved at the substation by a 3 % voltage reduction.`,
          check: `The 90 MW is available for perhaps an hour or two; when released, water heaters recover their temperature together, creating a rebound peak that must be staggered. The CVR saving depends on load composition: with mostly constant-power electronic loads it shrinks, and voltages at feeder ends must still stay above limits — which is why VVO needs measurements at the end of feeders, not just at the substation.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Smart-grid functions in service',
      blocks: [
        { kind: 'prose', text: `**FLISR** in distribution, cutting outage durations from hours to minutes for most customers ([[ps-10|reliability indices]]).

**Volt/VAR optimisation** with tap changers, capacitors and smart inverters ([[ps-12|DG integration]]).

**Time-of-use and dynamic tariffs,** EV smart charging, demand response programmes.

**Outage management** using meter "last gasp" messages to locate outages before customers call.

**DERMS and virtual power plants** coordinating rooftop PV, batteries and flexible loads ([[ren-10|energy management]]).

**Wide-area monitoring** with PMUs ([[ps-14|PMUs]]).

**Railway power supply:** remote control and monitoring of traction substations, with similar communication and cybersecurity concerns.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing smart-grid systems',
      blocks: [
        { kind: 'prose', text: `**Start from the function** and its latency, reliability and security needs; choose communications accordingly.

**Design for interoperability:** standard protocols and information models (IEC 61850, CIM — IEC 61968/61970, IEEE 2030.5), mapped with SGAM.

**Plan observability:** where measurements give the most improvement in state estimation and control.

**Handle data quality:** validation, estimation and editing of meter data; correct phase and topology records.

**Secure by design:** segmentation, authentication, least privilege, patching, monitoring, incident response; consider the impact of compromised devices at scale.

**Respect privacy:** collect what is needed, aggregate where possible, comply with regulation.

**Prove value:** pilot, measure (reliability indices, losses, peak reduction) and scale what works.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Challenges that remain',
      blocks: [
        { kind: 'prose', text: `**Legacy systems** and long asset lives slow change; old and new must coexist for decades.

**Interoperability** remains imperfect in practice despite standards.

**Customer engagement:** demand response depends on participation, comfort and trust.

**Cybersecurity** risk grows with connectivity; the attack surface includes millions of consumer devices.

**Business models and regulation** may not reward utilities for efficiency or flexibility.

**Data abundance, insight scarcity:** collecting data is easier than turning it into reliable decisions ([[adv-08|machine learning]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a9q1', type: 'numeric',
      prompt: `A feeder's CVR factor is 0.7. What percentage energy reduction results from lowering voltage by 2.5 %?`,
      answer: 1.75, unit: '%', tolerance: 0.01,
      solution: `$0.7 \\times 2.5 = 1.75\\ \\%$.`,
      hint: `CVR factor × voltage reduction.`,
    },
    {
      id: 'a9q2', type: 'numeric',
      prompt: `How long, in milliseconds, does it take to transmit a 1000-byte message over a 10 Mbit/s link (transmission time only)?`,
      answer: 0.8, unit: 'ms', tolerance: 0.01,
      solution: `$8 \\times 1000/10^7 = 0.8$ ms.`,
      hint: `8B/R.`,
    },
    {
      id: 'a9q3', type: 'mcq',
      prompt: `What does FLISR do?`,
      choices: [
        { text: `Automatically locates a distribution fault, isolates the faulted section and restores supply to healthy sections via alternative feeds`, correct: true, why: 'Correct.' },
        { text: `Forecasts load`, why: 'Not FLISR.' },
        { text: `Bills customers`, why: 'Not FLISR.' },
        { text: `Measures phasors`, why: 'That is PMUs.' },
      ],
      solution: `Fault location, isolation and service restoration uses fault indicators, remote switches and logic (central or distributed) to reduce the number of customers affected and the duration of interruptions.`,
    },
    {
      id: 'a9q4', type: 'mcq',
      prompt: `What is "rebound" in demand response?`,
      choices: [
        { text: `The increase in demand after a curtailment, as deferred loads (e.g. water heaters) recover`, correct: true, why: 'Correct.' },
        { text: `Voltage overshoot after a fault`, why: 'Not related.' },
        { text: `Meters re-sending data`, why: 'Not related.' },
        { text: `Price increases`, why: 'Not the term.' },
      ],
      solution: `Thermostatic loads switched off must later make up the energy; if released together, they create a new peak. Programmes stagger releases or limit the curtailment duration.`,
    },
    {
      id: 'a9q5', type: 'mcq',
      prompt: `Which standard governs communication and data models inside substations?`,
      choices: [
        { text: `IEC 61850`, correct: true, why: 'Correct.' },
        { text: `IEC 60909`, why: 'Short-circuit calculation.' },
        { text: `IEC 62548`, why: 'PV array design.' },
        { text: `EN 50160`, why: 'Voltage characteristics.' },
      ],
      solution: `IEC 61850 defines object-oriented data models, configuration language and protocols (including GOOSE and sampled values) for substation automation, extended to DER and other domains.`,
    },
  ],

  problems: [
    {
      id: 'a9p1', level: 1,
      statement: `A feeder of 4000 customers has an outage on one section. Without automation, all 4000 are out for 90 minutes. With FLISR, 3200 are restored after 1 minute and the remaining 800 after 90 minutes. Compute the customer-minutes interrupted in each case and the reduction.`,
      solution: `Without: $4000 \\times 90 = 360\\,000$ customer-minutes.

With FLISR: $3200 \\times 1 + 800 \\times 90 = 3200 + 72\\,000 = 75\\,200$.

Reduction: $1 - 75\\,200/360\\,000 = 79\\ \\%$. (Interruptions of 1 minute may count as momentary and be excluded from SAIDI under many rules, [[ps-10|reliability indices]].)`,
      answer: `360 000 vs 75 200 customer-minutes — a 79 % reduction.`,
    },
    {
      id: 'a9p2', level: 2,
      statement: `The 90 MW of water heaters in the worked example are switched off for 1 hour at the peak. Each heater would have consumed, during that hour, its diversified share of energy. Estimate the energy deferred, and the rebound peak if all are released at once and recover over 30 minutes at full rated power. How would you avoid the rebound?`,
      solution: `**Deferred energy:** $90\\ \\text{MW} \\times 1\\ \\text{h} = 90$ MWh (plus a little extra for added standing losses as tanks cool — ignore).

**Rebound:** if all 100 000 heaters (300 MW rated) switch on together, they run at up to 300 MW until temperatures recover; recovering 90 MWh at up to 300 MW takes at least 18 minutes, and with partial diversity over 30 minutes about $90/0.5 = 180$ MW average — **double** the original 90 MW contribution.

**Avoidance:** release groups in a staggered sequence (e.g. ten groups at 3-minute intervals), randomised delays in devices, or a lower set-point for a period, so recovery spreads over an hour or more; schedule release into a period of low demand or high solar.`,
      answer: `≈ 90 MWh deferred; simultaneous release could create a rebound of up to ~180–300 MW; stagger or randomise release.`,
    },
    {
      id: 'a9p3', level: 3,
      statement: `A distribution operator can afford either (a) 20 extra real-time voltage sensors placed at feeder ends, or (b) faster (5-minute) smart-meter data from all customers. For a goal of increasing PV hosting capacity with VVO, compare the options in terms of observability, latency, data volume and privacy. Which would you choose?`,
      solution: `**(a) Feeder-end sensors:** real-time (seconds) voltages at the electrically worst points, exactly where limits are reached first under high PV; small data volume; no personal data; enables closed-loop VVO and dynamic hosting capacity. Limited spatial coverage — mid-feeder laterals remain estimated.

**(b) 5-minute meter data:** excellent spatial coverage but latency typically of minutes to hours (collected in batches through mesh/PLC networks), 3× more data (288 vs 96 readings/day per meter: ≈ 14 GB/day for 1 million meters), and privacy-sensitive at that resolution. Better for planning, model calibration and phase identification than for real-time control.

**Choice for VVO and hosting capacity:** **(a)** for real-time control — it measures the binding constraints with low latency, cheaply and without privacy issues; use existing 15-minute meter data offline to calibrate the feeder model and pseudo-measurements. Option (b) pays off for planning and analytics once communications can deliver it timely.`,
      answer: `Prefer feeder-end real-time sensors for VVO (measure binding constraints, low latency, little data, no privacy issue); use meter data offline for model calibration and planning.`,
    },
  ],
}
