import type { WrittenLesson } from './index'

export const adv04: WrittenLesson = {
  id: 'adv-04',
  sections: [
    {
      stage: 'history',
      title: 'From Lagrange to the simplex and beyond',
      blocks: [
        { kind: 'prose', text: `**Pierre de Fermat** and **Isaac Newton** found extrema where derivatives vanish; **Joseph-Louis Lagrange** (1788) added constraints with his multipliers. **Augustin-Louis Cauchy** proposed gradient descent in 1847. In electrical engineering, **Lord Kelvin's** law of 1881 for the most economical conductor size was one of the first engineering optimisations: balance the cost of copper against the cost of the energy lost in it.

Modern optimisation was born in the 1940s. **Leonid Kantorovich** in the USSR formulated linear programming for production planning in 1939; **George Dantzig** in the US invented the **simplex method** in 1947, and with Koopmans and others turned linear programming into a tool for logistics and economics (Kantorovich and Koopmans shared the 1975 economics Nobel). **Harold Kuhn and Albert Tucker** (1951), building on William Karush's 1939 thesis, gave the **KKT conditions** for optimality with inequality constraints. **Ralph Gomory** (1958) and the branch-and-bound method (Land and Doig, 1960) made **integer programming** practical. **Narendra Karmarkar's** 1984 interior-point algorithm showed LPs could be solved in polynomial time, and convex optimisation matured in the 1990s.

Nature-inspired **metaheuristics** — genetic algorithms (Holland, 1975), simulated annealing (Kirkpatrick et al., 1983), particle swarm optimisation (Kennedy and Eberhart, 1995) — addressed problems with no exploitable structure. Power engineering uses all of them: economic dispatch, unit commitment, optimal power flow, network planning, sizing of renewable systems.` },
      ],
    },
    {
      stage: 'need',
      title: 'Best, not just good enough',
      blocks: [
        { kind: 'prose', text: `Almost every design and operating decision is an optimisation:

- dispatch generators at least cost to meet demand ([[ps-01|economic dispatch]]);
- commit units hour by hour with start-up costs and minimum run times;
- choose conductor sizes, transformer ratings and network reinforcements;
- size PV, wind, batteries and backup for a mini-grid ([[ren-08|hybrid systems]]);
- schedule a battery against prices ([[ren-10|energy management]]);
- tune controller gains, train neural networks ([[adv-08|machine learning]]).

Getting the formulation right — variables, objective, constraints — matters more than the algorithm. And knowing the problem's **class** (linear, convex, integer, non-convex) tells you whether a solver will find the true optimum, how fast, and whether the answer can be trusted.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Formulation, convexity and the main problem classes',
      blocks: [
        { kind: 'prose', text: `**Formulation.** Decision variables $x$; objective $f(x)$ to minimise; constraints $g_i(x) \\le 0$, $h_j(x) = 0$.

**Convexity.** A problem is convex if the objective is convex and the feasible set is convex (convex inequality constraints, linear equalities). Then **every local minimum is global**, and efficient algorithms find it with certificates of optimality. Recognising (or reformulating to) convexity is the most valuable skill.

**Problem classes:**

- **Linear programming (LP):** linear objective and constraints. Simplex or interior-point; millions of variables solvable. DC optimal power flow, market clearing, many dispatch problems.
- **Quadratic and conic programming (QP, SOCP, SDP):** convex quadratic costs, second-order cone constraints; convex relaxations of AC power flow.
- **Mixed-integer programming (MILP/MIQP):** some variables integer (on/off, number of units, discrete sizes). NP-hard in general, but branch-and-bound with cuts solves large practical instances; unit commitment is solved daily this way.
- **Nonlinear programming (NLP):** smooth non-convex problems (AC optimal power flow); interior-point or SQP methods find local optima.
- **Black-box / non-smooth:** simulation-based objectives; metaheuristics or derivative-free methods.

**Optimality conditions.** Unconstrained: $\\nabla f = 0$. With constraints, the **KKT conditions**: the gradient of the objective is a combination of active constraint gradients. The **Lagrange multipliers** are **shadow prices** — how much the optimal cost would change per unit relaxation of each constraint. Locational marginal prices in electricity markets are exactly such multipliers.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Valleys, fences and prices',
      blocks: [
        { kind: 'prose', text: `Picture the objective as a landscape and yourself looking for the lowest point. In a convex problem the landscape is a single bowl: walk downhill and you reach the bottom. In a non-convex problem there are many hollows; walking downhill finds the nearest one, which may not be the deepest — the same trap that catches an MPPT on a multi-peak P–V curve ([[ren-04|MPPT]]).

Constraints are fences. Often the best point lies against a fence: you would like to go further but cannot. The Lagrange multiplier is how hard you are pressing against that fence — how much better you could do if it moved by one unit. That is why multipliers are prices: the value of one more MW of transmission capacity, one more tonne of emissions allowance, one more kWh of storage.

Integer decisions are stepping stones: you can stand on this stone or that, not between. Branch-and-bound explores them cleverly, using relaxed problems (pretending you can stand between stones) to prove that whole regions cannot beat the best solution found so far.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Algorithms and their behaviour',
      blocks: [
        { kind: 'prose', text: `**Gradient descent:** $x_{k+1} = x_k - \\alpha\\nabla f(x_k)$. For a convex quadratic with largest curvature $L$, it converges if $\\alpha < 2/L$; slow when curvatures differ greatly (ill-conditioning) — the same stability limit as forward Euler ([[adv-03|numerical methods]]). Momentum and adaptive methods (Adam) are used in machine learning.

**Newton's method** uses curvature (the Hessian) and converges quadratically near the optimum — as in Newton–Raphson load flow ([[ps-06|load flow]]).

**Simplex** walks along vertices of the feasible polytope; **interior-point** methods follow a path through the interior; both solve LPs reliably.

**Branch-and-bound** solves a relaxation, branches on a fractional integer variable, and prunes branches whose relaxed bound is worse than the best integer solution; the **optimality gap** between bound and incumbent measures progress.

**Metaheuristics** (GA, PSO, simulated annealing) sample the landscape with populations and randomness; they handle any objective but give no optimality guarantee, need tuning, and must be run several times to assess consistency. They are justified mainly when the problem cannot be put in a better-structured form.

**Multi-objective optimisation:** cost versus reliability versus emissions; the **Pareto front** shows the trade-offs, and weights or ε-constraints pick a point on it.

**Uncertainty:** stochastic programming (scenarios), robust optimisation (worst case over a set), chance constraints.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Optimisation relations',
      blocks: [
        { kind: 'equation',
          tex: '\\min_x f(x) \\ \\text{s.t.}\\ g_i(x) \\le 0,\\ h_j(x) = 0; \\qquad \\mathcal{L} = f + \\sum_i \\mu_i g_i + \\sum_j \\lambda_j h_j',
          name: 'Problem and Lagrangian',
          meaning: `Multipliers $\\mu_i \\ge 0$ for inequalities, $\\lambda_j$ free for equalities.`,
          symbols: [{ sym: '\\lambda, \\mu', desc: 'Lagrange multipliers (shadow prices)', unit: 'objective units per constraint unit' }] },
        { kind: 'equation',
          tex: '\\nabla f + \\sum_i \\mu_i\\nabla g_i + \\sum_j \\lambda_j\\nabla h_j = 0, \\quad \\mu_i \\ge 0, \\quad \\mu_i g_i = 0',
          name: 'KKT conditions',
          meaning: `Stationarity, dual feasibility and complementary slackness: a constraint that is not active has zero price.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'C(A) = k_1A + \\frac{k_2}{A} \\;\\Rightarrow\\; A^* = \\sqrt{\\frac{k_2}{k_1}}, \\quad k_1A^* = \\frac{k_2}{A^*}',
          name: 'Kelvin\'s law for conductor size',
          meaning: `Annual capital cost proportional to cross-section, annual loss cost inversely proportional: at the optimum they are equal.`,
          symbols: [{ sym: 'A', desc: 'conductor cross-section', unit: 'mm²' }] },
        { kind: 'equation',
          tex: 'x_{k+1} = x_k - \\alpha\\nabla f(x_k), \\qquad 0 < \\alpha < \\frac{2}{L}',
          name: 'Gradient descent and its step limit',
          meaning: `$L$ is the largest curvature (Lipschitz constant of the gradient).`,
          symbols: [{ sym: '\\alpha', desc: 'step size (learning rate)', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A cable and an emissions cap',
      blocks: [
        { kind: 'example',
          title: 'Kelvin\'s law and an LP with a shadow price',
          given: `(a) A copper feeder carries an equivalent 200 A for 4000 h/year at 0.10 €/kWh; ρ = 0.0175 Ω·mm²/m. Installed cost 0.15 € per mm² per metre, annualised at 10 %. (b) Two generators supply 100 MW: G1 costs 20 €/MWh, emits 0.9 t/MWh, max 70 MW; G2 costs 30 €/MWh, emits 0.4 t/MWh. Emissions are capped at 65 t/h.`,
          find: `(a) The economic cross-section. (b) The dispatch with and without the cap, and the shadow price of the emissions constraint.`,
          steps: [
            { text: `**(a) Costs per metre per year:** losses $I^2\\rho/A \\times 4000\\ \\text{h} \\times 0.10\\ \\text{€/kWh}$, giving $k_2 = 200^2 \\times 0.0175 \\times 0.4 = 280$ €·mm²; capital $k_1 = 0.15 \\times 0.10 = 0.015$ €/mm²:`, tex: 'A^* = \\sqrt{\\frac{280}{0.015}} = 137\\ \\text{mm}^2 \\;\\Rightarrow\\; \\text{choose } 150\\ \\text{mm}^2' },
            { text: `**(b) Without cap:** cheapest first: G1 = 70, G2 = 30; cost $1400 + 900 = 2300$ €/h; emissions $63 + 12 = 75$ t/h — over the cap.` },
            { text: `**With cap:** $0.9P_1 + 0.4(100 - P_1) \\le 65 \\Rightarrow 0.5P_1 \\le 25 \\Rightarrow P_1 \\le 50$:`, tex: 'P_1 = 50,\\ P_2 = 50,\\ \\text{cost} = 1000 + 1500 = 2500\\ \\text{€/h}' },
            { text: `**Shadow price.** Relaxing the cap by 1 t/h allows 2 MW more from G1 (each MW shifted cuts emissions by 0.5 t) and saves $2 \\times 10 = 20$ €: the multiplier is **20 €/t**.` },
          ],
          answer: `(a) About 137 mm² — 150 mm² standard, costing 4.12 €/m/year against 4.13 for 120 mm² and 4.29 for 185 mm² (a flat optimum). (b) The cap moves 20 MW from G1 to G2, costing 200 €/h, and its shadow price is 20 €/t: a carbon price above 20 €/t would make the cap non-binding through the market alone.`,
          check: `At the Kelvin optimum the annual capital and loss costs are equal (2.05 €/m each) — a quick check of any such result. In the LP, the solution lies at a vertex (P1 = 50) where two constraints are active (power balance and emissions); the 70 MW limit is slack, so its multiplier is zero, as complementary slackness requires.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Optimisation in power engineering',
      blocks: [
        { kind: 'prose', text: `**Economic dispatch and optimal power flow** (DC as LP, AC as NLP or convex relaxations).

**Unit commitment** (MILP), day-ahead market clearing, with locational marginal prices from multipliers.

**Network planning:** where and when to reinforce, as MILP over scenarios.

**Sizing of renewable systems:** HOMER-style enumeration, MILP or metaheuristics ([[ren-08|hybrid systems]]).

**Battery scheduling and MPC** (LP/QP each step, [[adv-12|advanced energy management]]).

**Controller tuning** and parameter estimation (least squares, [[adv-11|digital twins]]).

**Machine learning:** training is optimisation (stochastic gradient descent) ([[adv-08|machine learning]]).

**Converter design:** minimising losses and volume over switching frequency, magnetics and heat sinks.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Optimising well',
      blocks: [
        { kind: 'prose', text: `**Formulate first,** in mathematics, before choosing a tool: variables, units, objective, every constraint and its source.

**Seek convexity:** linearise, reformulate, or use convex relaxations; resort to non-convex methods knowingly.

**Use modelling languages and good solvers:** Pyomo, JuMP, CVXPY with HiGHS, Gurobi, CPLEX, Ipopt.

**Scale variables** to similar magnitudes; tighten bounds on integer formulations (big-M values should be as small as valid).

**Read the multipliers:** they explain *why* a solution looks as it does.

**Check sensitivity:** flat optima (like Kelvin's) leave freedom for practical choices; sharp ones demand accurate data.

**Validate:** does the "optimal" design survive realistic simulation and data outside the optimisation's assumptions?` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Optimal for the model, not for reality',
      blocks: [
        { kind: 'prose', text: `**Garbage in, garbage out:** optimal solutions exploit every assumption; wrong costs or constraints give confidently wrong answers.

**Over-optimisation:** solutions on the edge of constraints have no margin for uncertainty.

**Non-convex problems** may return local optima without warning.

**Integer problems** can take exponential time; practical solving relies on gaps and time limits.

**Metaheuristic results** in published studies are often hard to reproduce and rarely compared against exact methods.

**Unmodelled objectives** — robustness, maintainability, fairness — are left out unless deliberately included.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a4q1', type: 'mcq',
      prompt: `Why is convexity so valuable in optimisation?`,
      choices: [
        { text: `Every local minimum of a convex problem is a global minimum, and efficient algorithms find it with certificates`, correct: true, why: 'Correct.' },
        { text: `Convex problems have no constraints`, why: 'They can have convex constraints.' },
        { text: `Convex problems are always linear`, why: 'Linear is a special case.' },
        { text: `Convex problems need integer variables`, why: 'Integer variables destroy convexity.' },
      ],
      solution: `In a convex problem, descending from any point leads to the global optimum, and duality gives lower bounds that prove optimality. Non-convex problems may trap algorithms in local optima.`,
    },
    {
      id: 'a4q2', type: 'numeric',
      prompt: `A cable's annual cost is $C(A) = 0.02A + 320/A$ (€ per metre, A in mm²). What is the optimal cross-section, in mm²?`,
      answer: 126.5, unit: 'mm²', tolerance: 0.01,
      solution: `$$A^* = \\sqrt{\\frac{320}{0.02}} = \\sqrt{16\\,000} = 126.5\\ \\text{mm}^2$$`,
      hint: `$\\sqrt{k_2/k_1}$.`,
    },
    {
      id: 'a4q3', type: 'mcq',
      prompt: `What does a Lagrange multiplier of an inequality constraint mean at the optimum?`,
      choices: [
        { text: `The rate at which the optimal objective would improve if the constraint were relaxed by one unit; zero if the constraint is not active`, correct: true, why: 'Correct — a shadow price.' },
        { text: `The value of the constraint`, why: 'Not the meaning.' },
        { text: `The number of iterations`, why: 'Unrelated.' },
        { text: `Always positive`, why: 'It is zero when the constraint is slack.' },
      ],
      solution: `Complementary slackness: $\\mu_i g_i = 0$. Active constraints have non-negative prices measuring the marginal value of relaxing them; inactive ones are free.`,
    },
    {
      id: 'a4q4', type: 'numeric',
      prompt: `Gradient descent on $f(x, y) = (x-3)^2 + 10(y+1)^2$: what is the largest step size α that still converges?`,
      answer: 0.1, unit: '—', tolerance: 0.01,
      solution: `Curvatures (Hessian eigenvalues) are 2 and 20; $L = 20$, so $\\alpha < 2/20 = 0.1$. Convergence along x is then slow (factor $1 - 2\\alpha$ per step): ill-conditioning.`,
      hint: `α < 2/L with L the largest Hessian eigenvalue.`,
    },
    {
      id: 'a4q5', type: 'mcq',
      prompt: `Which problem class does unit commitment (on/off decisions, minimum loads, start-up costs) belong to?`,
      choices: [
        { text: `Mixed-integer linear programming`, correct: true, why: 'Correct; binaries model on/off states.' },
        { text: `Linear programming`, why: 'On/off decisions are integer.' },
        { text: `Unconstrained optimisation`, why: 'It is heavily constrained.' },
        { text: `Convex quadratic programming`, why: 'Integer variables make it non-convex.' },
      ],
      solution: `A unit is either off or between its minimum and maximum, a non-convex set represented with a binary variable. Start-up costs and minimum up/down times also need binaries. Market operators solve these MILPs daily.`,
    },
  ],

  problems: [
    {
      id: 'a4p1', level: 1,
      statement: `Two generators share 300 MW with costs $C_1 = 0.02P_1^2 + 10P_1$ and $C_2 = 0.04P_2^2 + 8P_2$ (€/h). Use Lagrange multipliers to find the optimal dispatch and the marginal cost λ.`,
      solution: `Equal incremental costs: $0.04P_1 + 10 = 0.08P_2 + 8 = \\lambda$, with $P_1 + P_2 = 300$.

From the first: $P_1 = 2P_2 - 50$; so $3P_2 - 50 = 300$, $P_2 = 116.7$ MW, $P_1 = 183.3$ MW.

$$\\lambda = 0.04 \\times 183.3 + 10 = 17.33\\ \\text{€/MWh}$$

λ is the multiplier on the demand constraint: one more MW of demand costs 17.33 €/h.`,
      answer: `P1 ≈ 183.3 MW, P2 ≈ 116.7 MW, λ ≈ 17.33 €/MWh.`,
    },
    {
      id: 'a4p2', level: 2,
      statement: `Unit A: no-load cost 100 €/h, 40–100 MW, 20 €/MWh. Unit B: no-load 20 €/h, 10–50 MW, 30 €/MWh. Find the cheapest commitment and dispatch for loads of 45 MW and 120 MW.`,
      solution: `**45 MW:** options — A alone: $100 + 20 \\times 45 = 1000$ €/h; B alone: $20 + 30 \\times 45 = 1370$ €/h; both: minimum $40 + 10 = 50 > 45$, infeasible. **A alone, 1000 €/h.**

**120 MW:** A alone infeasible (max 100); B alone infeasible; both: A at max 100 (cheaper energy), B at 20: $100 + 2000 + 20 + 600 = 2720$ €/h.

The discrete structure — infeasible combinations at 45 MW, the need for both units at 120 MW — is what makes this a MILP rather than an LP.`,
      answer: `45 MW: unit A alone (1000 €/h). 120 MW: both, A = 100 MW, B = 20 MW (2720 €/h).`,
    },
    {
      id: 'a4p3', level: 3,
      statement: `A metaheuristic (PSO) sizing study for a mini-grid reports a "global optimum" after one run of 50 iterations. List what you would check before trusting it, and propose a better-structured formulation for the same problem.`,
      solution: `**Checks.**

1. Repeat with different random seeds (e.g. 20 runs): report best, mean and spread. If results vary, the claimed optimum is not reliable.
2. Compare with a simple grid search over the two or three main sizes (PV, battery, diesel), which is cheap for so few variables.
3. Check convergence history: has the swarm stalled early?
4. Verify feasibility of the reported solution in an independent chronological simulation (LPSP, constraints).
5. Examine sensitivity: does a small change in battery price change the solution drastically (sign of a flat or ill-posed objective)?

**Better formulation.** With hourly dispatch variables, battery dynamics, linear PV and battery costs and a linear (or piecewise-linear) diesel fuel curve, sizing and operation together form an **LP** (or a **MILP** if the diesel on/off and minimum load are modelled). Solved with HiGHS or Gurobi, it gives the global optimum with a certificate (and multipliers showing which constraints drive the size), for a year of hourly data in seconds to minutes. Metaheuristics are best reserved for genuinely black-box objectives (e.g. detailed ageing simulations).`,
      answer: `Repeat runs, compare with grid search, check convergence, verify by independent simulation, test sensitivity; reformulate as an LP/MILP over hourly dispatch for a certified optimum.`,
    },
  ],
}
