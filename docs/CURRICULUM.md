# Curriculum

> Generated from `src/curriculum/`. Do not edit by hand — run `npm run docs`.

**120 lessons** across **11 schools**, **9 engineering missions**, **10 mathematics topics**, **22 historical milestones**.

## Progression ranks

| Rank | Title | XP | Certifies that you can |
|---:|---|---:|---|
| 1 | Apprentice | 0 | Knows what charge, current and voltage physically are. |
| 2 | Electrician | 900 | Analyses any DC resistive network and sizes basic protection. |
| 3 | Technician | 2,400 | Handles transients, AC steady state, phasors and three-phase power. |
| 4 | Engineer | 5,000 | Models transformers and machines; designs analogue and switching circuits. |
| 5 | Specialist | 8,600 | Designs converters and protection schemes with defensible margins. |
| 6 | Senior Engineer | 13,500 | Runs load flow and fault studies; designs PV and storage systems. |
| 7 | Master Engineer | 20,000 | Builds controlled, simulated models of complete energy systems. |
| 8 | Grandmaster | 28,000 | Diagnoses faults in systems nobody has characterised before. |

Ranks are earned from demonstrated work only: passed checks, solved problems and completed missions. Reading a lesson in full earns 15 % of its value, once.

## Schools

### School 0 — Origins and First Experiments

*How it all began* · 10 lessons · ~8 h

Before any theory: why humanity wanted electricity at all, and how it was coaxed into existence one experiment at a time. Amber and lodestone, friction machines, the Leyden jar, Galvani’s frog and Volta’s pile, Ørsted’s deflected needle and the first electromagnet, Faraday’s ring and disc — and the motor, which is the generator run backwards. Ends with the classic experiments rebuilt on a kitchen table.


| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Why humanity needed electricity** — The four problems — light, message, motion and heat — that had no good answer before electricity, and what people used instead. | — | 30 | before 1800 |
| 2 | **Amber and lodestone: the first observations** — Two unexplained attractions, two thousand years apart from any use, and Gilbert’s proof in 1600 that they were different phenomena. | org-01 | 35 | c. 600 BC – 1600 |
| 3 | **Making charge: friction machines and the electrophorus** — Von Guericke’s sulphur globe, the glass-cylinder machines, and Volta’s electrophorus — the first instruments that produced electricity on demand. | org-02 | 40 | 1663–1775 |
| 4 | **Storing charge: the Leyden jar** — The first capacitor, discovered by accident and by electric shock, and what it let experimenters do for the first time. | org-03 | 40 | 1745–46 |
| 5 | **Galvani, Volta and the pile** — A dispute about twitching frogs that produced the single most consequential instrument in the history of the subject: a source of continuous current. | org-04 | 60 | 1791–1800 |
| 6 | **The coil: Ørsted, Ampère and the first electromagnet** — A compass needle twitches beside a wire, and within five years there is an electromagnet lifting its own weight in iron. | org-05 | 50 | 1820–25 |
| 7 | **Faraday’s ring and disc: motion into electricity** — Four months in 1831 in which induction was found, the generator was built, and electricity stopped being a chemical product. | org-06 | 50 | 1831 |
| 8 | **The motor: the generator run backwards** — Faraday’s rotation of 1821, Barlow’s wheel, Jacobi’s boat — and the deep symmetry that lets one machine do both jobs. | org-07 | 50 | 1821–1834 |
| 9 | **The laws that turned it into a science** — Ohm, Joule, Lenz, Kirchhoff and Maxwell: what each one added, and why a field without equations cannot be engineered. | org-08 | 45 | 1827–1865 |
| 10 | **Build it yourself: ten classic experiments** — The primitive experiments rebuilt from household materials — electroscope, lemon pile, Sturgeon’s electromagnet, a coil-and-magnet generator, a two-minute motor — with what to measure in each. | org-09 | 90 |  |

### School I — Fundamental Physics

*Charge, field, potential* · 10 lessons · ~8 h

Where electricity actually comes from. Matter and electrons, the nature of charge, the electric field as a physical object, potential and capacitance. Everything later in the curriculum is a consequence of this school.


| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Matter, atoms and electrons** — What a conductor is made of, and why one particular particle carries essentially all electrical behaviour. | org-05 | 35 | 1897 |
| 2 | **Electric charge** — Charge as a conserved, quantised, signed physical quantity — and how that was established experimentally. | phys-01 | 40 | 1733–1909 |
| 3 | **Conductors, insulators and dielectrics** — Why electrons move freely in copper, not at all in glass, and conditionally in silicon. | phys-02 | 40 |  |
| 4 | **Coulomb’s law** — The inverse-square force law that turned electricity from a curiosity into a mathematical science. | phys-02 | 55 | 1785 |
| 5 | **The electric field** — Replacing action at a distance with a field that exists whether or not anything is there to feel it. | phys-04 | 50 |  |
| 6 | **Electrostatics: Gauss’s law and shielding** — Flux, symmetry and why the inside of a metal enclosure is electrically quiet. | phys-05 | 60 | 1813 |
| 7 | **Electric potential and voltage** — From energy per unit charge to the quantity your multimeter actually measures. | phys-05 | 55 |  |
| 8 | **Capacitance and stored energy** — Geometry that stores charge, the dielectric that improves it, and where the energy physically sits. | phys-07, phys-03 | 55 | 1745 |
| 9 | **Current, drift velocity and resistance** — Why a signal travels near the speed of light while the electrons themselves crawl. | phys-03, phys-07 | 50 |  |
| 10 | **Energy, power and the Joule effect** — Where electrical energy goes, why conductors heat, and the first design constraint an engineer meets. | phys-09 | 45 | 1841 |

**Mission — Characterise a capacitor from first principles** (600 XP). Given a parallel-plate geometry and a dielectric, predict capacitance, stored energy and breakdown voltage, then show how each scales with geometry.

### School II — Circuit Theory

*The engineer’s algebra* · 16 lessons · ~15 h

Field theory compressed into a usable language. Ohm and Kirchhoff, systematic nodal and mesh analysis, equivalent sources, transients in RC, RL and RLC networks, then the whole of AC analysis through phasors and three-phase power.

Follows: Fundamental Physics.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Ohm’s law** — The proportionality between voltage and current, its microscopic origin, and the materials that disobey it. | phys-09, phys-10 | 55 | 1827 |
| 2 | **Kirchhoff’s laws** — Charge conservation at a node and energy conservation around a loop — the two statements every circuit obeys. | circ-01 | 50 | 1845 |
| 3 | **Series and parallel networks** — Reduction, dividers, and the reflex of recognising topology before reaching for algebra. | circ-02 | 45 |  |
| 4 | **Nodal analysis** — A mechanical procedure that solves any network, and the matrix form every simulator uses internally. | circ-03 | 60 |  |
| 5 | **Mesh analysis** — The dual method, and how to choose between the two by counting unknowns. | circ-03 | 50 |  |
| 6 | **Superposition and linearity** — What linearity buys you, and the moment it stops being true. | circ-04 | 40 |  |
| 7 | **Thévenin and Norton equivalents** — Collapsing any network seen from two terminals into a source and one impedance. | circ-06 | 55 | 1883 |
| 8 | **Maximum power transfer and matching** — When to match a source and when matching is exactly the wrong objective. | circ-07 | 35 |  |
| 9 | **RC and RL transients** — The first-order exponential response, the time constant, and why nothing electrical happens instantly. | circ-07, phys-08 | 70 |  |
| 10 | **The RLC circuit and resonance** — Second-order behaviour: damping, overshoot, ringing and resonance, all from one characteristic equation. | circ-09, em-06 | 75 |  |
| 11 | **Sinusoidal steady state** — Why the grid is sinusoidal, and why the sinusoid is the only waveform a linear circuit cannot distort. | circ-09 | 50 |  |
| 12 | **Complex numbers and phasors** — Trading differential equations for arithmetic by rotating into the complex plane. | circ-11 | 60 |  |
| 13 | **Impedance and AC network analysis** — Every DC technique returns, now with complex numbers, and frequency response falls out for free. | circ-12 | 60 |  |
| 14 | **Real, reactive and apparent power** — The power triangle, why reactive power is invoiced, and what is physically moving in each case. | circ-13 | 60 |  |
| 15 | **Power factor and compensation** — Sizing a capacitor bank, and the tariff and cable-rating consequences of getting it wrong. | circ-14 | 50 |  |
| 16 | **Three-phase systems** — Star and delta, line and phase quantities, balanced and unbalanced loads, and why three is the right number. | circ-14 | 80 |  |

**Mission — Design and analyse an RLC network** (900 XP). Specify an RLC circuit to meet a given damping ratio and natural frequency, predict its step and frequency response, then verify against simulation.

### School III — Electromagnetism

*Fields in motion* · 9 lessons · ~9 h

The unification. Magnetic fields and flux, Ampère and Faraday, Lenz’s sign, magnetic materials and the magnetic circuit, and finally Maxwell’s four equations and the waves they predict.

Follows: Fundamental Physics, Circuit Theory.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Magnetic fields and the Lorentz force** — The field that acts only on moving charge, and the force law that makes every motor possible. | phys-09 | 55 | 1820 |
| 2 | **Ampère’s law and the field of currents** — Computing the field of wires, loops and solenoids from circulation and symmetry. | em-01 | 60 | 1820–26 |
| 3 | **Magnetic flux and the magnetic circuit** — Reluctance, permeability and the deliberate analogy that lets you design a core like a resistive network. | em-02 | 55 |  |
| 4 | **Faraday’s law of induction** — A changing flux produces an EMF. Every generator and transformer on Earth is an application of this sentence. | em-03 | 70 | 1831 |
| 5 | **Lenz’s law and the origin of load** — The sign that enforces energy conservation, and why a loaded generator fights the turbine driving it. | em-04 | 45 | 1834 |
| 6 | **Self and mutual inductance** — Inductance as a circuit element derived from field behaviour, plus coupling, leakage and the coupling coefficient. | em-04 | 60 | 1832 |
| 7 | **Maxwell’s equations** — Four equations that contain everything above, read one term at a time with the physics of each stated. | em-02, em-04, phys-06 | 90 | 1865 |
| 8 | **Electromagnetic waves** — The wave equation from the curl equations, impedance of free space, and energy transport by the Poynting vector. | em-07 | 70 | 1887 |
| 9 | **Magnetic materials, hysteresis and core loss** — Domains, saturation, the B–H loop, and the two loss mechanisms that set the size of every transformer. | em-03 | 60 |  |

**Mission — Design a magnetic circuit** (1000 XP). Size a core and winding to produce a specified flux density without saturating, accounting for the air gap and leakage.

### School IV — Electrical Machines

*Energy conversion* · 8 lessons · ~10 h

Turning electromagnetism into torque and torque into electricity. Transformers, DC machines, induction and synchronous machines, equivalent circuits, torque–speed behaviour, losses, efficiency and protection.

Follows: Electromagnetism.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **The transformer** — Ideal behaviour, turns ratio, impedance reflection, and the device that made the grid economically possible. | em-04, em-09, circ-13 | 75 | 1885 |
| 2 | **Transformer equivalent circuit and tests** — Extracting every parameter from an open-circuit and a short-circuit test, then predicting regulation and efficiency. | mach-01 | 70 |  |
| 3 | **The rotating field and the induction motor** — How three stationary windings produce a rotating field, and how slip creates torque with no electrical connection to the rotor. | mach-01, circ-16 | 80 | 1888 |
| 4 | **Induction machine equivalent circuit and torque–speed** — The per-phase model, the torque–slip curve, starting current, breakdown torque and speed control. | mach-03 | 80 |  |
| 5 | **DC machines** — Commutation, armature reaction, separately excited and series behaviour, and why DC drives dominated for a century. | em-05, mach-01 | 70 |  |
| 6 | **Synchronous machines and alternators** — Excitation, the phasor diagram, power angle, and the machine that defines grid frequency and supplies inertia. | mach-03 | 85 |  |
| 7 | **Losses, efficiency and thermal limits** — Copper, iron, mechanical and stray loss; insulation classes; and why a machine’s rating is a temperature statement. | mach-04, mach-06 | 60 |  |
| 8 | **Machine control and protection** — Starters, thermal and differential protection, and the failure modes each device is actually guarding against. | mach-07 | 65 |  |

**Mission — Model an induction motor from nameplate data** (1200 XP). Derive the per-phase equivalent circuit of a real motor from its nameplate and test data, then predict its torque–speed curve and starting current.

### School V — Electronics

*Controlling electrons* · 9 lessons · ~10 h

Semiconductor physics through to working instruments. Junctions and diodes, BJTs, MOSFETs and IGBTs, operational amplifiers, analogue and digital building blocks, sensors and microcontrollers.

Follows: Circuit Theory.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Semiconductor physics** — Bands, holes, doping and carrier statistics — the minimum physics that makes every later device intelligible. | phys-03 | 70 |  |
| 2 | **The pn junction and the diode** — The depletion region, the exponential I–V law, reverse recovery, and practical rectification. | elec-01 | 65 |  |
| 3 | **Bipolar transistors** — Current gain, the operating regions, biasing, and the small-signal model. | elec-02 | 70 | 1947 |
| 4 | **MOSFETs and IGBTs** — Voltage-controlled switching, on-resistance, gate charge, and the device choices behind every converter. | elec-03 | 75 | 1960–1983 |
| 5 | **Operational amplifiers** — The virtual short, the standard configurations, and the non-ideal parameters that decide whether a design works. | elec-03, circ-13 | 70 |  |
| 6 | **Analogue signal conditioning** — Filters, instrumentation amplifiers, isolation and noise — getting a real sensor signal into a converter intact. | elec-05 | 60 |  |
| 7 | **Digital logic** — Gates from transistors up to sequential logic, timing, and the discipline that makes digital design reliable. | elec-04 | 60 |  |
| 8 | **Sensors and instrumentation** — Current and voltage transducers, thermocouples, encoders, calibration, and the honest error budget. | elec-06 | 65 |  |
| 9 | **Microcontrollers and embedded measurement** — ADCs, sampling, timers, PWM generation and interrupts — the hardware every digital control loop runs on. | elec-07, elec-08 | 70 |  |

**Mission — Build a regulated DC power supply** (1100 XP). Design a supply from mains input to regulated output: rectification, filtering, regulation, protection and thermal design.

### School VI — Power Electronics

*Switching power* · 12 lessons · ~15 h

Processing kilowatts with devices that are only ever fully on or fully off. Rectifiers, buck and boost converters, inverters, PWM and modulation, multilevel topologies, harmonics, switching losses, closed-loop and grid-connected control.

Follows: Electronics, Circuit Theory.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Switching as a design principle** — Why a device that is only ever fully on or fully off can process kilowatts, while a linear one cannot. | elec-04, circ-09 | 55 | 1957 |
| 2 | **Diode and controlled rectifiers** — Single- and three-phase bridges, firing angle, commutation, and the input current they actually draw. | pe-01, elec-02 | 70 |  |
| 3 | **The buck converter** — Volt-second balance, CCM and DCM, ripple, and component sizing from first principles. | pe-01 | 80 |  |
| 4 | **The boost converter** — Stepping voltage up, the right-half-plane zero, and why this topology sits in front of almost every PV array. | pe-03 | 70 |  |
| 5 | **Isolated DC–DC converters** — Flyback, forward, full bridge and the resonant family: isolation, transformer design and leakage management. | pe-03, mach-01 | 70 |  |
| 6 | **Inverters and the single-phase bridge** — Synthesising AC from DC, square wave through to sine, dead time and shoot-through. | pe-03 | 75 |  |
| 7 | **PWM and modulation strategies** — Sinusoidal, third-harmonic injection and space-vector modulation, compared on the measures that matter. | pe-06 | 80 |  |
| 8 | **Three-phase and multilevel converters** — Two-level three-phase bridges, NPC and cascaded H-bridge, and why medium voltage demands levels. | pe-07, circ-16 | 80 |  |
| 9 | **Harmonics and power quality** — THD, distortion sources, filter design, and the standards a grid-connected product has to meet. | pe-02, pe-07 | 70 |  |
| 10 | **Switching and conduction losses, thermal design** — Loss mechanisms term by term, junction-to-ambient thermal networks, and heatsink selection. | pe-07 | 70 |  |
| 11 | **Converter control loops** — Small-signal models, voltage and current mode control, compensator design and measured stability margins. | pe-04, adv-01 | 85 |  |
| 12 | **Grid-connected converters and synchronisation** — Phase-locked loops, dq current control, LCL filters, and grid codes including fault ride-through. | pe-11, pe-08 | 85 |  |

**Mission — Design a closed-loop buck converter** (1400 XP). Specify, design and compensate a buck converter to a given ripple and transient specification, with a measured stability margin.

### School VII — Electrical Power Systems

*The grid* · 14 lessons · ~17 h

Generation to consumer. Per-unit modelling, transmission lines, substations and switchgear, load flow, short-circuit calculation, protection coordination, earthing, stability, power quality and grid integration.

Follows: Electrical Machines, Circuit Theory.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Generation and the structure of the grid** — Thermal, hydro, nuclear and inverter-based generation, and why the network is shaped the way it is. | mach-06 | 60 | 1882→ |
| 2 | **Transmission and distribution lines** — Line parameters, the short, medium and long line models, surge impedance and the Ferranti effect. | ps-01, circ-16 | 75 |  |
| 3 | **The per-unit system** — Normalising a network across voltage levels so transformers vanish and numbers become comparable. | mach-02 | 55 |  |
| 4 | **Substations, switchgear and one-line diagrams** — Busbar arrangements, breakers, disconnectors, CTs and VTs, and reading a single-line diagram fluently. | ps-02 | 65 |  |
| 5 | **Power system modelling** — Building the admittance matrix, and representing machines, lines, loads and transformers consistently. | ps-03, ps-02 | 70 |  |
| 6 | **Load flow** — The nonlinear power flow problem, Gauss–Seidel and Newton–Raphson, and what a converged solution tells you. | ps-05 | 90 |  |
| 7 | **Short-circuit calculation** — Symmetrical components, three-phase and unbalanced faults, and sizing equipment to withstand them. | ps-05 | 85 |  |
| 8 | **Protection principles and coordination** — Overcurrent, differential, distance and earth-fault protection, and grading a selective scheme. | ps-07 | 90 |  |
| 9 | **Earthing and grounding systems** — TT, TN and IT systems, touch and step voltage, earth electrode design and equipotential bonding. | ps-07 | 70 |  |
| 10 | **Stability and reliability** — The swing equation, the equal-area criterion, voltage collapse, inertia and N−1 security. | ps-06, mach-06 | 85 |  |
| 11 | **Power quality** — Sags, swells, flicker, unbalance and harmonics: measurement, limits and mitigation. | pe-09, ps-02 | 65 |  |
| 12 | **Grid integration of distributed generation** — Hosting capacity, reverse flow, anti-islanding, protection blinding and the connection study itself. | ps-11, pe-12 | 75 |  |
| 13 | **Grid architectures: macro, micro, nano and hybrid** — The spectrum from a continental synchronous area down to a single building, what changes at each scale, and what hybrid AC/DC architectures buy you. | ps-12 | 75 |  |
| 14 | **Monitoring, SCADA, PMUs and observability** — What a grid operator actually measures: RTUs and SCADA, synchrophasors and WAMS, smart meters, time synchronisation, latency, and whether the network state is observable at all. | ps-06, elec-08 | 80 |  |

**Mission — Protection scheme for a distribution feeder** (1500 XP). Model a feeder, run load flow and fault calculations, then grade a selective overcurrent and earth-fault protection scheme.

### School VIII — Renewable Energy

*Generation without fuel* · 10 lessons · ~13 h

PV cell physics, I–V and P–V characteristics and MPPT, wind conversion, batteries and storage, hydrogen, hybrid systems, microgrids and energy management.

Follows: Power Electronics, Electrical Power Systems.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **PV cell physics** — Photon absorption, carrier generation and separation, and the physical origin of the single-diode model. | elec-02 | 70 | 1954 |
| 2 | **I–V and P–V characteristics** — Short-circuit current, open-circuit voltage, fill factor, and the effect of irradiance and temperature. | ren-01 | 65 |  |
| 3 | **PV array design and sizing** — String sizing against inverter windows, tilt and shading, cabling, protection and yield estimation. | ren-02, ps-04 | 85 |  |
| 4 | **MPPT algorithms** — Perturb and observe, incremental conductance and model-based methods, compared on tracking error and stability. | ren-02, pe-04 | 80 |  |
| 5 | **Wind energy conversion** — The Betz limit, the power coefficient, turbine regions of operation, and DFIG versus full-converter topologies. | mach-06, pe-12 | 80 |  |
| 6 | **Batteries and energy storage** — Electrochemistry, the equivalent circuit, state of charge estimation, C-rate, degradation and sizing. | ren-03 | 80 |  |
| 7 | **Hydrogen production and storage** — Electrolysis, round-trip efficiency, fuel cells, and an honest accounting of where hydrogen competes. | ren-06 | 65 |  |
| 8 | **Hybrid renewable systems** — Combining sources with complementary profiles, and sizing by loss-of-load probability and cost of energy. | ren-05, ren-06 | 75 |  |
| 9 | **Microgrids** — Grid-forming and grid-following control, droop, islanded operation, resynchronisation and protection. | ren-08, ps-12 | 85 |  |
| 10 | **Energy management systems** — Forecasting, unit commitment and dispatch as an optimisation problem with real constraints. | ren-09 | 80 |  |

**Mission — Design a PV plant with storage** (1600 XP). Size a grid-connected PV installation with battery storage for a given load profile and site, including MPPT, protection and yield.

### School IX — Advanced Engineering

*Modelling, control, intelligence* · 12 lessons · ~16 h

Automatic control and state-space modelling, numerical methods and optimisation, simulation in MATLAB/Simulink and Python, fault detection and diagnosis, smart grids, predictive maintenance and digital twins.

Follows: Renewable Energy, Electrical Power Systems.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **Automatic control** — Feedback, transfer functions, poles and zeros, PID, and stability read from Bode and Nyquist plots. | circ-10 | 85 |  |
| 2 | **State-space modelling** — Writing any linear system as ẋ = Ax + Bu, then controllability, observability and state feedback. | adv-01 | 80 |  |
| 3 | **Numerical methods for electrical systems** — Integration schemes, stiffness, step size and why a simulated converter can diverge from the real one. | adv-02 | 75 |  |
| 4 | **Optimisation** — Convexity, linear and mixed-integer programming, gradient and metaheuristic methods, and problem formulation. | adv-03 | 75 |  |
| 5 | **MATLAB and Simulink workflow** — Building and validating a model, choosing solvers, and the habits that keep simulations trustworthy. | adv-02 | 70 |  |
| 6 | **Simulation of electrical systems** — Average versus switched models, EMT versus phasor domain, co-simulation and validation against measurement. | adv-05, adv-03 | 80 |  |
| 7 | **Fault detection and diagnosis** — Model-based residuals, signal-based features, observers and classifiers — detection, isolation and identification. | adv-06, ps-08 | 90 |  |
| 8 | **Machine learning in electrical engineering** — Where learned models beat physical ones and where they do not: features, CNNs, sequence models, validation and data leakage. | adv-07 | 90 |  |
| 9 | **Smart grids** — Measurement, communication, state estimation, demand response and the architecture of an observable network. | adv-08, ps-12 | 75 |  |
| 10 | **Predictive maintenance** — Condition monitoring signals, degradation models, remaining useful life, and the economics of intervening early. | adv-08, mach-08 | 70 |  |
| 11 | **Digital twins** — Keeping a model synchronised with a physical asset: calibration, data assimilation and honest uncertainty. | adv-09, adv-06 | 75 |  |
| 12 | **Advanced energy management** — Model predictive control over a real network with forecasts, constraints, degradation costs and markets. | adv-11, ren-10 | 80 |  |

**Mission — Fault diagnosis in a hybrid microgrid** (2000 XP). Build a simulated hybrid microgrid, inject a catalogue of faults, and develop a diagnostic scheme that detects, isolates and identifies each one.

### School X — Power Quality and Diagnosis

*From observation to action* · 10 lessons · ~15 h

The complete diagnostic chain for a converter-dominated grid, in six blocks: observe and estimate, detect, classify, locate, decide, act. Events and variations, the magnitude–duration map, the measurement standards, and — the part that matters most — where the chain breaks at the interfaces between blocks.

Follows: Electrical Power Systems, Advanced Engineering.

| # | Lesson | Prerequisites | Min | Era |
|---:|---|---|---:|---|
| 1 | **What power quality means** — The distinction that organises the whole field: events, which start and stop, and variations, which are always present and are characterised statistically. | ps-11 | 60 |  |
| 2 | **Measuring it: instruments and standards** — The measurement chain from transducer to aggregated index, IEC 61000-4-30 classes, EN 50160 compliance, and the magnitude–duration map. | pq-01 | 75 |  |
| 3 | **B1 · Observers and estimators** — Turning a raw waveform into a state estimate: the DFT and its leakage, time–frequency methods, least squares, phase-locked loops, Luenberger observers and the Kalman family. | pq-02, adv-02 | 100 |  |
| 4 | **B2 · Detectors** — Deciding that something is wrong: threshold triggers, residual-based statistical tests, learned detectors, and the evaluation measures that expose a detector that only looks good. | pq-03 | 85 |  |
| 5 | **B3 · Classifiers** — Deciding what it is: feature engineering, shallow learners, deep sequence models, the data problem, overfitting, and physics-informed and explainable classifiers. | pq-04, adv-08 | 100 |  |
| 6 | **B4 · Locators** — Deciding where it is: impedance-based location, travelling-wave methods, synchronised measurement and state estimation, and data-driven locators. | pq-05, ps-07 | 90 |  |
| 7 | **B5 · Decision and supervision** — Deciding what to do: compliance assessment, rule-based expert systems, optimisation and model predictive control, multi-agent schemes, reinforcement learning, and acting under uncertainty. | pq-06 | 90 |  |
| 8 | **B6 · Actuators and control** — Doing it: passive filters, active power filters, custom power devices, inverters used as power-quality actuators, fault-tolerant control and protection. | pq-07, pe-12 | 95 |  |
| 9 | **Where the chain breaks** — The interfaces, not the blocks, are where performance is lost: mismatched assumptions, latency budgets, information discarded between stages, and metrics that do not compose. | pq-08 | 85 |  |
| 10 | **Compound events in converter-dominated grids** — When several disturbances overlap and the sources are themselves power-electronic: why single-label diagnosis fails and what replaces it. | pq-09, ren-09 | 90 |  |

## Mathematics track

Each tool is introduced at the moment an electrical problem makes it unavoidable.

| # | Topic | First needed in | Because |
|---:|---|---|---|
| 1 | Algebra, units and orders of magnitude | Ohm’s law | Ohm’s law is the first equation you must rearrange, and the first place a wrong prefix destroys an answer. |
| 2 | Trigonometry and complex numbers | Complex numbers and phasors | Phasors are complex numbers. Without Euler’s formula, AC analysis stays a wall of differential equations. |
| 3 | Differential calculus | Faraday’s law of induction | Faraday’s law is a derivative. "Rate of change of flux" has no meaning without one. |
| 4 | Differential equations | RC and RL transients | Every capacitor and inductor turns a circuit into a differential equation. Transients are its solution. |
| 5 | Linear algebra | Nodal analysis | Nodal analysis of anything non-trivial is a matrix equation, and so is every power-system model. |
| 6 | Vectors and the cross product | Magnetic fields and the Lorentz force | The Lorentz force is a cross product. Direction is the whole content of the law. |
| 7 | Vector calculus | Maxwell’s equations | Maxwell’s equations are statements about divergence and curl. They are unreadable without them. |
| 8 | Fourier analysis | Harmonics and power quality | A switching converter produces a distorted waveform. Harmonic content is the Fourier series of it. |
| 9 | Laplace transforms | Automatic control | Transfer functions, poles and zeros are Laplace-domain objects, and so is every stability criterion. |
| 10 | Numerical methods and optimisation | Load flow | Load flow is nonlinear and has no closed-form solution. It is solved by iteration, like most real problems. |

## Historical spine

| Year | Milestone | Who |
|---|---|---|
| c. 600 BC | Amber and the first observation | Thales of Miletus (as reported by later writers) |
| 1600 | Electricity separated from magnetism | William Gilbert, De Magnete |
| 1733 | Two kinds of charge | Charles François du Fay |
| 1745–46 | The Leyden jar: charge can be stored | Ewald von Kleist; Pieter van Musschenbroek |
| 1785 | The inverse-square law of force | Charles-Augustin de Coulomb |
| 1791–1800 | A continuous source of current | Luigi Galvani; Alessandro Volta |
| 1820 | Current produces magnetism | Hans Christian Ørsted; André-Marie Ampère |
| 1827 | Proportionality of current and voltage | Georg Simon Ohm |
| 1831 | Changing magnetism produces current | Michael Faraday (independently Joseph Henry) |
| 1834 | The direction of the reaction | Emil Lenz |
| 1845–47 | Circuit laws | Gustav Kirchhoff |
| 1865–73 | Unification, and a prediction | James Clerk Maxwell |
| 1882 | The first commercial distribution system | Thomas Edison |
| 1885–86 | The transformer makes voltage negotiable | Zipernowsky, Bláthy and Déri at Ganz; William Stanley for Westinghouse |
| 1888 | The rotating field and the induction motor | Nikola Tesla; independently Galileo Ferraris (1885) |
| 1895 | Long-distance AC power | Westinghouse at Niagara Falls |
| 1947 | The transistor | John Bardeen, Walter Brattain and William Shockley, Bell Labs |
| 1954 | The silicon solar cell, and the first HVDC link | Chapin, Fuller and Pearson at Bell Labs; ASEA for the Gotland link |
| 1957 | The thyristor: switching real power | General Electric, following Bell Labs work |
| 1980s | The IGBT and the PWM converter | Baliga; Becke and Wheatley |
| 2000s | The inverter-dominated grid | The renewable energy industry |
| 2010s→ | Wide-bandgap devices and the intelligent grid | The SiC and GaN device industry; the smart-grid research community |
