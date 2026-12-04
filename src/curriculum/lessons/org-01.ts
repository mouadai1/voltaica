import type { WrittenLesson } from './index'

export const org01: WrittenLesson = {
  id: 'org-01',
  story: 'Before you learn how any of it works, stand in a room without it. Everything that follows was built by people trying to get out of that room.',
  sections: [
    {
      stage: 'history',
      title: 'The world that had no electricity',
      blocks: [
        { kind: 'prose', text: `It is worth being specific about what "no electricity" meant, because the phrase has gone abstract.

In 1800, light after sunset came from burning something. A tallow candle gives roughly the light of a modern 1 W lamp, and gives it along with smoke, smell and a live flame. The best light available — the Argand oil lamp — burned whale oil, and the demand for it drove a global whaling industry. Factories stopped when the light failed, or ran by candlelight with the fire risk that implies.

Messages moved at the speed of a horse, or of a ship. The one exception was the optical telegraph: Claude Chappe's chain of towers with movable arms, which carried a signal from Paris to Lille, about 230 km, in minutes rather than days. It worked only in daylight and clear weather, needed an operator awake in every tower, and cost a fortune to run.

Power came from falling water, wind, muscle, or — after Watt — steam. And crucially, it could not be moved. A steam engine turned a main shaft; the shaft ran the length of the factory; belts dropped from it to each machine. The factory was built around the engine. Lose the belt and you lose the machine; want a workshop a kilometre away and you need your own engine.` },
        { kind: 'callout', tone: 'history', title: 'The constraint nobody could get round', text: `Every one of these is the same problem in different clothes: **energy could be made, but not moved and not divided**. Heat is where you burn the fuel. Motion is where the shaft is. The only things that travelled were fuel itself and physical objects. An eighteenth-century engineer could build a very good engine and still be unable to put a fraction of its output in another room.` },
      ],
    },
    {
      stage: 'need',
      title: 'Four problems looking for an answer',
      blocks: [
        { kind: 'prose', text: `Four needs ran through the whole period, and electricity eventually answered all four with one phenomenon.

**Light that is not fire.** Not merely brighter: light without combustion products, without consuming oxygen, without a flame near textiles or timber or coal dust.

**A message faster than a messenger.** Commerce, armies and governments all wanted it badly enough to build and staff the optical telegraph, which tells you how badly.

**Motion where you want it, in the amount you want.** Not one large shaft, but a small amount of motive power at each machine, starting and stopping independently.

**Controllable heat.** Smelting, chemistry and metallurgy all wanted heat that could be placed, measured and held, rather than a fire that had to be fed and watched.

Nobody set out to invent electricity to solve these. That is not how it happened, and it is worth resisting the tidy version. What happened is that a curiosity with no apparent use turned out, after two thousand years, to be the one thing that could be generated in one place, sent along a wire, and converted at the far end into light, motion, heat or a signal — whichever you needed, in whatever quantity.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What actually made it possible',
      blocks: [
        { kind: 'prose', text: `Three capabilities had to exist before electricity could answer any of those needs, and they arrived a long way apart.

**A source that runs continuously.** Static electricity delivers microcoulombs in microseconds. [[org-05|Volta's pile]] in 1800 was the first thing that could sustain a current at all, and it is the hinge of the whole story.

**A way to convert electricity into something useful.** [[org-06|Ørsted's discovery]] in 1820 that current produces magnetism gave the first conversion worth having, and the telegraph followed within two decades.

**A way to make electricity from mechanical work.** [[org-07|Faraday's induction]] in 1831. Until this existed, electricity was made by consuming zinc, and zinc was far too expensive to be an energy source. Afterwards it could be made from anything that turns a shaft.

Note the order, and note the gap. The pile came in 1800; practical generation only in the 1870s. For seventy years electricity was a signalling technology and a laboratory tool, not a power technology.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'What electricity is actually good at',
      blocks: [
        { kind: 'prose', text: `Strip away the physics for a moment. From an engineering standpoint, electricity has exactly three properties that nothing else in 1800 had, and all of its uses come from them.

**It moves.** Energy can leave one place and arrive in another along a thin conductor, at effectively the speed of light, with a loss you can calculate and choose. Nothing else does this. Coal has to be carried; steam cools in a pipe; a shaft has to be mechanically continuous.

**It divides.** One source can feed a thousand devices, each taking the amount it needs, independently. A steam engine's output cannot be split a thousand ways.

**It converts.** The same supply becomes light, heat, torque, sound or a message depending only on what you connect to it, and the conversion happens at the point of use rather than at the source.

That is the whole commercial case, and it was made long before anyone understood electrons. You can see engineers of the 1880s reasoning in exactly these terms.` },
        { kind: 'callout', tone: 'intuition', title: 'The one property it lacks', text: `Electricity is wretched at being stored. Coal sits in a heap indefinitely; a charged capacitor leaks, and a battery costs far more per joule than any fuel. This single weakness shapes the entire power industry: generation must match consumption second by second, which is why grid frequency control exists, why [[ps-10|stability]] is a discipline, and why [[ren-06|storage]] is the central engineering problem of the renewable transition. The gap this lesson opens with has never fully closed.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why this particular phenomenon could do it',
      blocks: [
        { kind: 'prose', text: `The reason electricity can be moved along a wire, while heat and motion cannot be moved nearly as well, comes down to what is carrying the energy.

Conduction of heat is slow and lossy because energy passes from atom to atom by collision, and every surface radiates. Mechanical power through a shaft or belt is limited by the strength of materials and by friction at every bearing.

Electrical transmission is different in kind. The conductor is not carrying the energy in the way a belt carries it: the energy travels in the electromagnetic field around the conductor, while the conductor's job is to guide that field and to provide a path for the current that sustains it. Losses in the conductor are real — that is $I^2R$ — but they are a *design variable*. Choose a larger cross-section or a higher voltage and the loss falls, in a way you can calculate in advance.

That is the deep reason electricity won. Its losses are under the engineer's control, and the control is quantitative.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The number that decided everything',
      blocks: [
        { kind: 'equation',
          tex: 'P_{\\text{loss}} = I^{2}R, \\qquad P_{\\text{delivered}} = VI',
          name: 'Why voltage matters more than anything else',
          meaning: `Delivered power is the product of voltage and current; loss in the line depends on the square of current alone. Deliver the same power at ten times the voltage and the current falls by ten, and the loss by a hundred. This asymmetry is the single most consequential fact in power engineering: it is the reason [[mach-01|the transformer]] exists, the reason AC beat DC in the 1880s, and the reason transmission runs at hundreds of kilovolts.`,
          symbols: [
            { sym: 'I', desc: 'current in the line', unit: 'A' },
            { sym: 'R', desc: 'resistance of the line', unit: '\u03a9' },
            { sym: 'V', desc: 'delivered voltage', unit: 'V' },
          ] },
        { kind: 'prose', text: `Everything else in the curriculum is, in a sense, the working out of consequences of that relation together with [[em-04|Faraday's law]]. One says how to make electricity from motion; the other says how to move it without wasting it.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'How bad the alternatives actually were',
      blocks: [
        { kind: 'example',
          title: 'A candle against a lamp',
          given: `A tallow candle emits roughly $13\\ \\text{lm}$ and consumes chemical energy at about $80\\ \\text{W}$. A modern LED lamp draws $8\\ \\text{W}$ and emits about $800\\ \\text{lm}$.`,
          find: `The efficacy of each in lumens per watt, and the ratio.`,
          steps: [
            { text: `**Candle:**`, tex: '\\eta = \\frac{13}{80} = 0.16\\ \\mathrm{lm/W}' },
            { text: `**LED lamp:**`, tex: '\\eta = \\frac{800}{8} = 100\\ \\mathrm{lm/W}' },
            { text: `**Ratio:**`, tex: '\\frac{100}{0.16} \\approx 620' },
          ],
          answer: `About **620 times** more light per unit of energy — and that is before accounting for the fact that the candle delivers its light along with smoke, heat and an open flame.`,
          check: `The gas mantle of the 1890s reached roughly $1$ to $2\\ \\text{lm/W}$ and the carbon-filament lamp about $3$; the tungsten filament reached $12$ to $15$. Each step was a large multiple of the one before, which is why lighting was the application that sold electricity to the public first. It is also worth noticing that the candle is not a bad *lamp* \u2014 it is a bad **converter**, because almost all of the energy leaves as heat.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What changed, and how quickly',
      blocks: [
        { kind: 'table',
          caption: 'The replacement of each pre-electric technology. Note how little time separates the first demonstration from the industry.',
          head: ['Need', 'Before', 'After', 'Decisive date'],
          rows: [
            ['Light', 'candle, oil, gas', 'incandescent lamp, then discharge and LED', '1879\u201382'],
            ['Message', 'horse, ship, optical telegraph', 'electric telegraph, then telephone and radio', '1837\u201344'],
            ['Motion', 'line shafting from one engine', 'a motor at each machine', '1890s'],
            ['Heat', 'fire', 'resistive and induction heating, arc furnace', '1900s'],
            ['Computation', 'hand, mechanical calculator', 'electronic computing', '1940s'],
          ] },
        { kind: 'prose', text: `The deepest change is the one in the third row, and it is the least often noticed. When each machine got its own motor — *unit drive* — factories stopped being built around a shaft. Machines could be arranged by the logic of the work instead of by the geometry of the transmission, buildings could be single-storey and wide instead of tall and narrow, and a workshop could be anywhere there was a cable. Industrial productivity in the early twentieth century rose for this reason as much as for any other.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What this means for how you think about the subject',
      blocks: [
        { kind: 'prose', text: `Three habits worth forming now, because they recur in every chapter that follows.

**Ask what problem a technology was solving.** Every odd-looking feature of electrical practice — three phases rather than two, 50 Hz rather than 500, earthing arrangements with names like TN-C-S — is a solution to a constraint somebody faced. The constraint is usually more memorable than the solution.

**Follow the energy.** At every stage of any system, ask where the energy came from and where it goes. Most engineering failures are energy arriving somewhere it was not expected, or not arriving where it was.

**Distinguish the source from the converter.** This lesson's four needs are all conversion problems; the pile and the generator are source problems. Confusing the two is the commonest conceptual error in the whole subject, and it is the reason people believe a battery "contains electricity".` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What electricity did not fix',
      blocks: [
        { kind: 'prose', text: `It is worth being honest about the limits, because they are the live engineering problems today.

**Storage is still bad.** The best lithium-ion cells hold roughly $0.25\\ \\text{kWh/kg}$; diesel holds about $12\\ \\text{kWh/kg}$ of chemical energy. Even after allowing for the much better conversion efficiency of an electric drivetrain, the gap is large, and it is why aviation and long-haul shipping remain difficult.

**Generation must match demand continuously.** There is no electrical equivalent of a coal heap in the system itself. This constraint produces frequency control, reserve markets, and most of the difficulty of integrating weather-driven generation.

**It is dangerous in ways that are invisible.** A hot surface announces itself; an energised conductor does not. Every safety practice in the trade exists because the hazard gives no warning.

**It needs infrastructure before it is useful at all.** A candle works alone. A lamp needs a generator, a network, a connection and a meter. This is why electrification is a *systems* problem, and why roughly a tenth of the world's population still has no reliable supply \u2014 not for want of the technology, which is 140 years old, but for want of the system around it.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o1q1', type: 'mcq',
      prompt: `What was the decisive advantage of electricity over steam power for industry, once generation was practical?`,
      choices: [
        { text: `It produced more total power than steam`, why: 'Early electrical plants were driven by steam engines. The advantage was never raw quantity.' },
        { text: `Energy could be transmitted over distance and divided among many independent loads`, correct: true, why: 'Correct. Transmission and division are the two things mechanical power could not do, and they changed how factories were built.' },
        { text: `It was cheaper per unit of energy from the start`, why: 'It was considerably more expensive at first. It won on what it enabled, not on price.' },
        { text: `It did not require any fuel`, why: 'It required exactly the same fuel \u2014 burned somewhere else, which is the point.' },
      ],
      solution: `Steam power had to be used where the engine was, through shafts and belts. Electricity can be generated in one place, sent along a conductor, and divided among any number of loads that each take what they need.

The industrial consequence was unit drive: a motor on every machine. Factories could then be laid out by the logic of the work rather than by the geometry of a transmission shaft, and a workshop no longer had to be attached to an engine house. The productivity gains in early twentieth-century manufacturing are attributed substantially to this reorganisation.`,
    },
    {
      id: 'o1q2', type: 'mcq',
      prompt: `Volta's pile arrived in 1800, yet electrical *power* supply only began in the 1880s. What was missing for those eighty years?`,
      choices: [
        { text: `Nobody had thought of applications`, why: 'Applications were proposed almost immediately; the telegraph was working by the 1840s.' },
        { text: `A way to generate electricity from mechanical work, rather than by consuming a metal`, correct: true, why: 'Correct. Until Faraday\u2019s induction was made practical, electricity cost whatever its zinc cost \u2014 far too much for energy.' },
        { text: `The electron had not been discovered`, why: 'The electron was identified in 1897, well after the first power stations. The theory followed the industry.' },
        { text: `Copper was unavailable`, why: 'Copper was in use throughout. The limitation was the source, not the conductor.' },
      ],
      solution: `A pile makes electricity by dissolving zinc. Per unit of energy delivered, zinc costs far more than coal, so battery electricity could never be an energy supply — only a signal supply, which is exactly what the telegraph industry used it for.

The missing piece was generation from mechanical work. Faraday demonstrated the principle in 1831, but practical, efficient machines took another forty years of development — Pixii, Pacinotti, Gramme, Siemens — before a generating station made commercial sense. Once it did, in the early 1880s, the industry appeared within a decade.`,
    },
    {
      id: 'o1q3', type: 'numeric',
      prompt: `A tallow candle emits about $13\\ \\text{lm}$ while consuming energy at $80\\ \\text{W}$. How many candles would be needed to match the $800\\ \\text{lm}$ of an $8\\ \\text{W}$ LED lamp?`,
      answer: 62, unit: 'candles', tolerance: 0.05,
      solution: `$800 / 13 = 61.5$, so about **62 candles**.

Those 62 candles would consume $62 \\times 80 = 4960\\ \\text{W}$ of chemical energy against the lamp's 8 W — a factor of about 620 — while also producing roughly 5 kW of heat, a great deal of smoke, and 62 open flames.

This calculation is the reason lighting was the application that sold electricity to the public. The economic case for everything else followed once the network existed.`,
    },
    {
      id: 'o1q4', type: 'mcq',
      prompt: `Which property does electricity conspicuously *lack*, and what does its absence shape in modern power engineering?`,
      choices: [
        { text: `It cannot be converted to heat; so resistive heating is impossible`, why: 'Conversion to heat is trivially easy \u2014 it is the one conversion that happens whether you want it or not.' },
        { text: `It is difficult and expensive to store; so generation must match demand continuously`, correct: true, why: 'Correct. The absence of a cheap electrical equivalent of a coal heap drives frequency control, reserve, stability and the whole storage agenda.' },
        { text: `It cannot be transmitted over long distances`, why: 'Long-distance transmission is one of its defining strengths.' },
        { text: `It cannot be divided among loads`, why: 'Division among independent loads is precisely what it does better than any mechanical system.' },
      ],
      solution: `Coal sits in a heap for a year at no cost. Electrical energy has no comparable form: capacitors leak, batteries are expensive per joule and degrade, and pumped hydro needs particular geography.

The consequence runs through the whole subject. Supply must equal demand instant by instant, with frequency as the indicator of imbalance. That is why frequency control exists, why spinning reserve is bought, why [[ps-10|stability]] is a discipline in its own right, and why weather-driven generation is harder to integrate than its cost per megawatt-hour suggests.`,
    },
    {
      id: 'o1q5', type: 'mcq',
      prompt: `The optical telegraph of the 1790s could carry a message from Paris to Lille in minutes. Why did the electric telegraph replace it so completely within a decade of becoming practical?`,
      choices: [
        { text: `The optical telegraph was slower over short distances`, why: 'Over a short line it was reasonably quick. Speed was not the decisive weakness.' },
        { text: `It needed daylight, clear weather and a staffed tower every few kilometres`, correct: true, why: 'Correct. Its availability was poor and its running cost enormous \u2014 it depended on people and on the sky.' },
        { text: `It could not encode letters`, why: 'It had a worked-out code of its own, and a substantial vocabulary of signals.' },
        { text: `It was banned for military reasons`, why: 'It was built *for* military and state use, which is how it was funded.' },
      ],
      solution: `The optical telegraph worked, and worked well enough for France to build a national network. Its weakness was availability and cost: no fog, no rain, no darkness, and an operator awake in every tower along the route.

An electric telegraph runs at night, through weather, with two operators and a wire. The structural lesson is one that recurs throughout the subject: a technology is usually displaced not by something faster, but by something whose running cost and availability are fundamentally better. The same pattern repeats with [[mach-03|the induction motor]] against the DC machine, and with power electronics against mechanical control.`,
    },
  ],

  problems: [
    {
      id: 'o1p1', level: 1,
      statement: `A workshop needs $5\\ \\text{kW}$ of mechanical power at a point $800\\ \\text{m}$ from the engine house.

Compare, qualitatively but concretely, the options available in 1870 and in 1900, and identify in each case what sets the practical limit.`,
      solution: `**In 1870: mechanical transmission only.**

- *Line shafting and belts.* Practical over tens of metres inside a building. At 800 m the shaft would need dozens of bearings, each with friction loss, and torsional wind-up would make it unusable. It would also have to be straight, supported, and aligned to a tolerance that is impossible over that distance.
- *Rope drive.* Used over a few hundred metres in some installations, with losses rising steeply and maintenance that grows with length.
- *A second engine.* The usual answer, and the reason small workshops each had their own engine — with its own boiler, its own fuel handling, its own stoker and its own fire risk.
- *Compressed air or hydraulic mains.* Genuinely used in some cities. Both are workable but lossy, and both require a pressurised distribution system.

The limit is mechanical: friction, alignment, and the strength of materials under torsion.

**In 1900: electrical transmission.**

A generator at the engine house, a cable to the workshop, a motor at the far end. Take a modest $500\\ \\text{V}$ DC system: the current is $5000/500 = 10\\ \\text{A}$. With $16\\ \\text{mm}^2$ copper over an 800 m run (1600 m of conductor), the resistance is $\\rho L/A = 1.68\\times10^{-8} \\times 1600 / 16\\times10^{-6} = 1.68\\ \\Omega$, so the drop is $16.8\\ \\text{V}$ (3.4 %) and the loss $168\\ \\text{W}$ — about 3 % of the delivered power.

The limit is now **economic and thermal**, not mechanical: how much copper you are prepared to buy, and how hot you will let it run. Both are numbers the engineer chooses, and that is the whole difference. Raising the voltage would reduce the copper further, which is the argument that produced [[mach-01|the transformer]].`,
      answer: `Mechanically, 800 m is essentially impossible and the answer is a second engine. Electrically it is routine, with about 3 % loss in modest cable — and the binding constraint changes from the strength of materials to the price of copper.`,
    },
    {
      id: 'o1p2', level: 2,
      statement: `Zinc has an electrochemical equivalent such that a voltaic cell delivers roughly $0.82\\ \\text{A}\\cdot\\text{h}$ per gram of zinc consumed, at about $1\\ \\text{V}$. Coal releases about $30\\ \\text{MJ/kg}$ and a good steam plant of 1890 converted perhaps 10 % of that to shaft work.

Estimate the cost ratio of battery electricity to steam-generated electricity, taking zinc at roughly 100 times the price of coal by mass, and state what the result explains.`,
      solution: `**Energy per kilogram of zinc.**

$$0.82\\ \\text{A}\\cdot\\text{h/g} \\times 1000\\ \\text{g} = 820\\ \\text{A}\\cdot\\text{h/kg}$$

At about 1 V, that is $820\\ \\text{W}\\cdot\\text{h} \\approx 2.95\\ \\text{MJ}$ of electrical energy per kilogram of zinc — and in practice considerably less, because much of the cell voltage is lost in internal resistance and because local action wastes zinc even when no current is drawn.

**Energy per kilogram of coal, as electricity.**

$$30\\ \\text{MJ/kg} \\times 0.10 = 3.0\\ \\text{MJ/kg}$$

of shaft work, and after generator losses of the period, perhaps $2.6\\ \\text{MJ/kg}$ as electricity.

**The remarkable part.** Per kilogram of fuel the two are almost identical — roughly 3 MJ either way. The entire difference is price.

**Cost ratio.** If zinc costs 100 times as much per kilogram as coal, battery electricity costs roughly **100 times** as much per joule. Allowing for the pile's poor practical efficiency, the real figure in 1850 was worse still.

**What it explains.**

- Why electricity was used for *signalling* for seventy years. A telegraph needs milliwatts; at a hundred times the price of coal energy, milliwatts are affordable and kilowatts are not.
- Why Jacobi's electric boat of 1838, which worked, proved nothing commercially: it demonstrated that battery propulsion was technically possible and economically hopeless.
- Why the generator, not the motor, was the bottleneck. The motor had existed in usable form since the 1830s. What it lacked was anything affordable to feed it.
- Why the moment generators became efficient, in the 1870s, the industry appeared almost at once. The demand had been waiting for four decades.

The general lesson is worth carrying forward: a technology that works is not the same as a technology that is viable, and the gap between the two is usually the cost of its input rather than any defect in the device.`,
      answer: `Both routes give about 3 MJ of electricity per kilogram of fuel, so the cost ratio is essentially the price ratio — around 100:1 against the battery. This is why electricity was a signalling technology until generation from mechanical work became practical.`,
    },
    {
      id: 'o1p3', level: 3,
      statement: `Argue the case, with numbers, for why **lighting** rather than motive power was the application that first made electricity commercially viable — even though motive power eventually became the larger market.

Consider what each application was competing against, and what the customer was actually willing to pay for.`,
      solution: `**What lighting was competing against.**

Gas lighting in 1880 delivered roughly $1$ to $2\\ \\text{lm/W}$ of fuel energy. An early carbon-filament lamp delivered about $3\\ \\text{lm/W}$ of *electrical* energy — but that electricity had been generated from coal at perhaps 5 % overall efficiency, so per unit of coal the electric lamp was no better, and quite possibly worse.

Electricity therefore did **not** win lighting on efficiency. It won on everything else:

- *No combustion in the room.* No consumption of oxygen, no soot on ceilings or fabrics, no products of combustion, far lower fire risk. In a theatre, a hotel or a shop this was worth paying for outright.
- *Switchable.* A lamp goes on and off instantly from a distance; a gas jet must be lit and extinguished.
- *Divisible.* Any number of lamps in any arrangement, each controlled independently.
- *Safe where gas was intolerable.* Mines, textile mills, ships, paper works — places where an open flame was a serious hazard.

Those are quality and convenience arguments, and the customers who cared were wealthy and concentrated: theatres, hotels, department stores, public buildings, dense city centres. Precisely the right customer for an expensive new service with a limited network.

**What motive power was competing against, and why it lost at first.**

A steam engine already installed is a sunk cost, and its fuel is coal burned on site. An electric motor could only compete if you *also* built a generating plant and a network — and then supplied the same coal energy through two conversions, each with 1870s efficiencies. The arithmetic was hopeless: roughly 5 % generation efficiency, times perhaps 85 % motor efficiency, against a steam engine at 10 %. Electricity lost outright on energy cost.

What changed it was not the motor. It was three things in sequence: generating efficiency rising through the 1890s and 1900s, the [[mach-01|transformer]] and AC transmission making central station generation possible at scale, and the [[mach-03|induction motor]] arriving as a cheap, robust machine with nothing to wear out. Once central generation reached a scale where its efficiency exceeded a small on-site engine's, motive power became the dominant load — and remains so, at roughly half of all electricity consumed.

**The structural lesson.**

A new technology does not enter where it is cheapest. It enters where its *qualitative* advantages are worth a price premium to somebody, builds the infrastructure on that revenue, and then competes on cost once scale arrives. Lighting paid for the networks that motors later ran on.

The pattern is exactly the one playing out now in [[ren-06|storage]] and electric transport: entry at the premium end, infrastructure built on it, then cost parity. Recognising it is the difference between dismissing a technology on today's cost and understanding where it is in its sequence.`,
      answer: `Lighting won first because it was not competing on energy cost at all — it was competing on fire risk, air quality, switchability and divisibility, for customers who would pay for those. Motive power had to compete directly on fuel economics and could not do so until central generation reached scale.`,
    },
  ],
}
