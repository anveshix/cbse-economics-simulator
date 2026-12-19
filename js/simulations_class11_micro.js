// Class XI · Part B — Introductory Microeconomics: the six labs that were
// missing before the curriculum integration passes — Unit 4 PPF &
// Opportunity Cost (micro-ppf) and Positive vs Normative Economics
// (micro-positive-normative), Unit 5 Indifference Curve analysis
// (micro-indifference-curve) and Individual & Market Demand
// (micro-market-demand, a Data Lab), Unit 6 Revenue curves & Producer
// Equilibrium (micro-revenue-producer-equilibrium) and Price Elasticity of
// Supply (micro-elasticity-supply).
// See CLAUDE.md for the data contract.

if (typeof SIMS !== 'undefined') {
    SIMS.push(
        {
            id: 'micro-ppf',
            metricLabels: { oppCost: 'Opportunity cost at this point', X: 'Good X at the point', Y: 'Good Y at the point', Yfrontier: 'Frontier Y at this X', nextCost: 'Cost of the next whole unit of X' },
            module: 'micro',
            title: 'Production Possibility Frontier & Opportunity Cost',
            desc: 'Choose a point on, inside, or outside the PPF and see the opportunity cost of producing more of one good in terms of the other.',
            class: 'XI', part: 'B', unit: 4, unitTitle: 'Introduction', topicLabel: 'PPF, Opportunity Cost & the Central Problems',
            syllabusIds: ['XI-B-U4-PPF-OC', 'XI-B-U4-CENTRAL-PROBLEMS'],
            mode: 'simulator',
            concept: '<p>Every economy faces three central problems — <b>what</b> to produce, <b>how</b> to produce it, and <b>for whom</b> — because resources are scarce relative to wants. The <b>Production Possibility Frontier (PPF)</b> shows every combination of two goods an economy can produce at full, efficient resource use. A point <i>on</i> the frontier is efficient; a point <i>inside</i> it means resources are unemployed or underused (an "inefficient" economy — one answer to "how to produce" gone wrong); a point <i>outside</i> it is unattainable with current resources and technology. The PPF bows outward (concave to the origin) because resources aren\'t perfectly suited to producing both goods — shifting more resources toward Good X costs progressively <i>more</i> Good Y each time: the <b>Law of Increasing Opportunity Cost</b>.</p>',
            formulas: ['Illustrative PPF: Y = C − X² / C  (C = resource/technology endowment)', 'Opportunity Cost of one more X (in terms of Y) = Marginal Rate of Transformation = 2X / C', 'On the frontier = efficient · Inside = inefficient · Outside = unattainable'],
            // Generic simulator-mode PREDICT card (js/sim-engine.js) —
            // the Law of Increasing Opportunity Cost is exactly the kind
            // of monotonic-trend prediction this mechanic is built for.
            predict: {
                controlId: 'x',
                prompt: 'Staying "On the Frontier", before you raise Output of Good X, predict: what happens to the Opportunity Cost of one more unit of X?',
                choices: [
                    { value: 'rise', label: '📈 Opportunity Cost RISES' },
                    { value: 'fall', label: '📉 Opportunity Cost FALLS' }
                ],
                evaluate(before, after) {
                    if (!before || !after || before.pointType !== 'on' || after.pointType !== 'on') return null;
                    if (typeof before.mrt !== 'number' || typeof after.mrt !== 'number') return null;
                    return after.mrt > before.mrt ? 'rise' : 'fall';
                }
            },
            controls: [
                { id: 'resources', label: 'Resources & Technology (C)', min: 10, max: 30, step: 1, value: 20, unit: '' },
                { id: 'x', label: 'Output of Good X', min: 0, max: 30, step: 1, value: 10, unit: '' },
                {
                    id: 'pointType', label: 'Point Type', type: 'select', value: 'on',
                    options: [
                        { value: 'on', label: 'On the Frontier (Efficient)' },
                        { value: 'inefficient', label: 'Inside (Inefficient)' },
                        { value: 'unattainable', label: 'Outside (Unattainable)' }
                    ]
                }
            ],
            compute(v) {
                const C = v.resources;
                // The most X the economy can make is C (all resources in X).
                const xCapped = v.x > C;
                const X0 = Math.min(v.x, C);
                const xsAxis = range(Math.round(C) + 1);
                const frontierY = xsAxis.map(x => Math.max(0, C - (x * x) / C));
                const Yfrontier = Math.max(0, C - (X0 * X0) / C);
                // Inside/outside points are the frontier point (X0, Y) scaled
                // TOWARD / AWAY FROM the origin. Scaling Y alone (the old way)
                // put both of them exactly ON the frontier at X = C, where the
                // frontier's Y is 0 — and labelled that point "inefficient" or
                // "unattainable". Radial scaling is inside/outside at every X,
                // because the frontier is concave to the origin.
                let X = X0, Y, label, note;
                if (v.pointType === 'inefficient') {
                    X = X0 * 0.75;
                    Y = Yfrontier * 0.75;
                    label = 'Inside the PPF — Inefficient';
                    note = 'Resources are unemployed or badly allocated — the economy could produce more of BOTH goods by moving out to the frontier, without sacrificing anything.';
                } else if (v.pointType === 'unattainable') {
                    X = X0 * 1.2;
                    Y = Yfrontier * 1.2;
                    label = 'Outside the PPF — Unattainable';
                    note = 'This combination needs more resources or better technology than the economy currently has — it cannot be produced right now.';
                } else {
                    Y = Yfrontier;
                    label = 'On the PPF — Productively Efficient';
                    note = 'Every point on the curve already uses all resources fully — the only way to get more X is to give up some Y. That trade-off IS opportunity cost.';
                }
                const mrt = (2 * X0) / C; // slope magnitude of the PPF at X0 — opportunity cost of X in terms of Y ON the frontier
                // Opportunity cost depends on WHERE the economy is: on the frontier
                // it is the MRT; inside, more X needs no sacrifice of Y at all
                // (idle resources); outside, the point cannot be produced.
                const oppCost = v.pointType === 'on' ? mrt : v.pointType === 'inefficient' ? 0 : null;
                // Textbook (schedule) opportunity cost: what the NEXT WHOLE unit of X costs
                // in Y, ΔY/ΔX with ΔX = 1 — (2X+1)/C on this frontier. It differs a little
                // from the instantaneous MRT (2X/C) because the curve bends within the unit.
                const nextCost = v.pointType === 'on' && X0 + 1 <= C ? Yfrontier - Math.max(0, C - ((X0 + 1) * (X0 + 1)) / C) : null;
                // The tangent at the chosen frontier point: its slope IS the MRT, so the
                // opportunity cost is a visible slope on the curve, not only a number.
                const tangent = v.pointType === 'on' && X0 > 0 && X0 < C
                    ? [Math.max(0, X0 - 3), Math.min(C, X0 + 3)].map(x => ({ x, y: Math.max(0, Yfrontier - mrt * (x - X0)) }))
                    : null;
                return {
                    traces: [
                        // Shading the ATTAINABLE region (on or inside the frontier)
                        // makes "inside/on = attainable, outside = unattainable" a
                        // visible area distinction, not something inferred only
                        // from where one point happens to sit relative to a line.
                        { x: xsAxis, y: frontierY, mode: 'lines', name: 'PPF (Efficient Frontier)', line: { color: '#2563eb', width: 3 }, fill: 'tozeroy', fillcolor: 'rgba(37, 99, 235, 0.08)' },
                        ...(tangent ? [{ x: tangent.map(t => t.x), y: tangent.map(t => t.y), mode: 'lines', name: 'Slope = opportunity cost (MRT)', line: { color: '#f59e0b', width: 2, dash: 'dash' } }] : []),
                        { x: [X], y: [Y], mode: 'markers', name: 'Chosen Point', marker: { color: v.pointType === 'unattainable' ? '#ef4444' : v.pointType === 'inefficient' ? '#f59e0b' : '#10b981', size: 12 } }
                    ],
                    layout: { xaxis: { title: 'Good X (units)', range: [0, 38] }, yaxis: { title: 'Good Y (units)', range: [0, 38] } },
                    metrics: { pointType: v.pointType, mrt, oppCost, nextCost, X, Y, Yfrontier },
                    readings: `<div class="reading-row"><span>Point Status</span><b>${label}</b></div>
                               <div class="reading-row"><span>Point (X, Y)</span><b>(${fmt(X, 1)}, ${fmt(Y, 1)})</b></div>
                               <div class="reading-row"><span>Opportunity Cost of 1 more X (in Y)</span><b>${v.pointType === 'on' ? fmt(mrt) : v.pointType === 'inefficient' ? '0 — idle resources: more X costs no Y' : 'not defined — this point cannot be produced'}</b></div>
                               ${nextCost !== null ? `<div class="reading-row"><span>Cost of the next whole unit of X (in Y)</span><b>${fmt(nextCost)}</b></div>` : ''}
                               ${xCapped ? `<div class="reading-row"><span>Note</span><b>X = ${v.x} is more than this economy can make — with all resources in X it makes at most ${C}, so X is taken as ${C}.</b></div>` : ''}
                               <div class="reading-row insight-row">💡 ${note} ${X0 >= C
                                   ? `ON the frontier at X=${X0}, every resource is already making X (Y = 0), so no more X can be made at all. The MRT here, ${fmt(mrt)}, is the slope at the very end of the curve — the highest opportunity cost on the whole PPF.`
                                   : `ON the frontier at X=${X0}, giving up ${fmt(mrt)} units of Y buys one more unit of X — and that cost keeps rising as X increases, because resources are progressively less suited to producing X.`}</div>`
                };
            },
            tlm: {
                keyIdea: 'The PPF shows the MAXIMUM combinations an economy can produce with what it has right now. On it = efficient. Inside = wasting resources. Outside = needs more resources/technology first.',
                commonMistakes: [
                    'Swapping INSIDE (inefficient — has the resources, wasting them) with OUTSIDE (unattainable — doesn\'t have enough resources yet) — these are opposite problems, not the same idea in different words.',
                    'Thinking the PPF is a straight line — it bows outward (concave to the origin) specifically because of the Law of Increasing Opportunity Cost; a straight-line PPF would mean constant opportunity cost, which contradicts the law.',
                    'Treating "opportunity cost" as only relevant at the current point, rather than realizing it CHANGES (and rises) as you move along the frontier toward more of one good.'
                ],
                examTip: 'When asked to explain the PPF\'s shape, always name the reason: resources are NOT equally suited to producing both goods, so shifting more of them toward Good X means using progressively less-suited resources — that\'s why each extra unit of X costs MORE of Y. "It bows outward because resources aren\'t equally suited to both goods" is the complete exam sentence.',
                thinkQuestion: 'A country invests heavily in new irrigation technology that helps farming far more than it helps manufacturing. What happens to the shape and position of its PPF between "Food" and "Manufactured goods" — does it shift outward evenly, or does one end move more than the other?',
                activity: {
                    title: 'Household PPF',
                    instructions: 'Pick two things you could do with the next 2 hours (e.g. study Economics vs. study Physics, or homework vs. leisure). Sketch your own personal "PPF" for those two hours, mark a point that would be "inefficient" for you, and explain in one line what your opportunity cost of 30 more minutes of one activity is.'
                },
                exitTicket: 'In one sentence: why is a point outside a country\'s current PPF called "unattainable" rather than just "very difficult"?',
                teacherExplain: 'Start with Point Type = "On the Frontier" and slide Good X output up slowly while the class watches the Opportunity Cost reading climb — then switch to "Inside" at the SAME X value and ask what real-world situation could put an economy there. The contrast between a rising cost (on the frontier) and a fixed, avoidable waste (inside it) is the lesson.',
                quickCheck: {
                    question: 'An economy is producing a combination of goods that lies INSIDE its PPF. What does this mean?',
                    options: [
                        'Some resources are unemployed or being used inefficiently',
                        'The economy has run out of resources entirely',
                        'The economy is producing at the best possible combination',
                        'The combination is impossible to produce'
                    ],
                    correctIndex: 0,
                    explain: 'A point inside the PPF means the economy COULD produce more of both goods with the resources it already has — some resources are sitting idle or are badly allocated. That is the definition of productive inefficiency.'
                }
            },
            practice: [
                { prompt: 'With Point Type = "On the Frontier", raise Good X output from 5 to 20. Does the Opportunity Cost of X rise or fall?', hint: 'It rises steadily (MRT = 2X/C) — the Law of Increasing Opportunity Cost, visible directly in the readings panel.' },
                { prompt: 'Switch Point Type to "Inside (Inefficient)" at the same X. What real-world situation does this represent?', hint: 'Unemployed resources, or resources not used in their most productive way — the economy is producing less than it could of both goods.' }
            ],
            challenge: {
                prompt: 'On the Frontier, find an X where the Opportunity Cost of one more unit of X exceeds 1.5 units of Y.',
                check(state, metrics) { return metrics && metrics.pointType === 'on' && metrics.mrt > 1.5; }
            }
        },
        {
            id: 'micro-positive-normative',
            module: 'micro',
            title: 'Positive vs Normative Economics',
            desc: 'Classify economic statements as positive (testable claims) or normative (value judgements).',
            class: 'XI', part: 'B', unit: 4, unitTitle: 'Introduction', topicLabel: 'Positive vs Normative Economics; Micro vs Macro',
            syllabusIds: ['XI-B-U4-BRANCHES'],
            mode: 'explorer',
            concept: '<p><b>Positive economics</b> deals with statements that can be tested against facts — "what is". <b>Normative economics</b> deals with value judgements about what <i>should</i> be — "what ought to be". <b>Microeconomics</b> studies individual units (a household, a firm, a market); <b>Macroeconomics</b> studies the economy as a whole (national income, price level, employment). Classify each statement below.</p>',
            formulas: [],
            explorer: {
                type: 'cards',
                cards: [
                    { prompt: '"India\'s GDP grew by 7.2% last year."', options: ['Positive', 'Normative'], correctIndex: 0, explain: 'Positive — it is a factual, testable claim about a measured quantity.' },
                    { prompt: '"The government should reduce income inequality."', options: ['Positive', 'Normative'], correctIndex: 1, explain: 'Normative — "should" signals a value judgement about what ought to happen.' },
                    { prompt: '"A price ceiling below equilibrium causes a shortage."', options: ['Positive', 'Normative'], correctIndex: 0, explain: 'Positive — this is a testable prediction from demand-supply theory, not a value judgement.' },
                    { prompt: '"Farmers deserve a higher Minimum Support Price."', options: ['Positive', 'Normative'], correctIndex: 1, explain: '"Deserve" is a value judgement — Normative.' },
                    { prompt: '"How a single firm decides how much wheat to produce."', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 0, explain: 'Microeconomics — this is about one individual economic unit (a firm), not the whole economy.' },
                    { prompt: '"Why India\'s overall price level (inflation) rose this year."', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 1, explain: 'Macroeconomics — the general price level is an economy-wide aggregate, not one firm or household.' }
                ]
            },
            practice: [
                { prompt: 'Write one positive and one normative sentence about the same topic (e.g. unemployment).', hint: 'Positive: "Unemployment rose to 7% this quarter." Normative: "The government should do more to reduce unemployment."' }
            ]
        },
        {
            id: 'micro-indifference-curve',
            metricLabels: { X: 'Good X at Equilibrium', Y: 'Good Y at Equilibrium', priceRatio: 'Price Ratio (Px/Py)', mrsLeft: 'MRS with half the X', mrsRight: 'MRS with 1.5× the X' },
            module: 'micro',
            title: "Consumer Equilibrium: Indifference Curve Analysis",
            desc: 'Budget line meets the highest attainable indifference curve — drag Income and Prices and watch the tangency point move.',
            class: 'XI', part: 'B', unit: 5, unitTitle: "Consumer's Equilibrium and Demand", topicLabel: 'Indifference Curve Analysis',
            syllabusIds: ['XI-B-U5-IC'],
            mode: 'simulator',
            concept: '<p>Indifference Curve analysis models consumer choice without needing to measure utility in numbers. The <b>budget line</b> (Px·X + Py·Y = Income) shows every bundle the consumer can just afford. An <b>indifference curve</b> joins bundles giving equal satisfaction; the full <b>indifference map</b> is a family of such curves — higher curves mean more satisfaction. <b>Consumer equilibrium</b> is where the budget line is <i>tangent</i> to the highest indifference curve it can reach — at that point, the slope of the indifference curve (MRS) equals the slope of the budget line (the price ratio Px/Py).</p>',
            formulas: ['Budget Line: Px·X + Py·Y = Income', 'Equilibrium condition: MRS = Px / Py', 'Cobb-Douglas demand at equilibrium: X* = a·(Income/Px), Y* = (1−a)·(Income/Py)'],
            controls: [
                { id: 'income', label: 'Money Income', min: 50, max: 300, step: 10, value: 150, unit: '₹' },
                { id: 'px', label: 'Price of X (Px)', min: 2, max: 20, step: 1, value: 5, unit: '₹' },
                { id: 'py', label: 'Price of Y (Py)', min: 2, max: 20, step: 1, value: 5, unit: '₹' },
                { id: 'pref', label: 'Preference Weight for X (a)', min: 0.2, max: 0.8, step: 0.1, value: 0.5, unit: '' }
            ],
            compute(v) {
                const M = v.income, Px = v.px, Py = v.py, a = v.pref;
                const Xstar = a * M / Px;
                const Ystar = (1 - a) * M / Py;
                const Ustar = Math.pow(Xstar, a) * Math.pow(Ystar, 1 - a);
                const mrs = (a / (1 - a)) * (Ystar / Xstar);
                const priceRatio = Px / Py;
                // Second condition: MRS must FALL as X rises along the IC (convexity).
                // Read the MRS at two other bundles on the SAME curve, one with
                // half as much X and one with 1.5 times as much.
                const mrsAt = x => (a / (1 - a)) * (Math.pow(Ustar / Math.pow(x, a), 1 / (1 - a)) / x);
                const xL = Xstar * 0.5, xR = Xstar * 1.5;
                const mrsLeft = mrsAt(xL), mrsRight = mrsAt(xR);

                const xMaxBudget = M / Px;
                const xsBudget = range(41).map(i => (i / 40) * xMaxBudget);
                const ysBudget = xsBudget.map(x => Math.max(0, (M - Px * x) / Py));

                function icCurve(u, xMax) {
                    const xs = range(60).map(i => Math.max(0.3, (i / 59) * xMax));
                    return { xs, ys: xs.map(x => Math.pow(u / Math.pow(x, a), 1 / (1 - a))) };
                }
                const xMaxIC = xMaxBudget * 1.6;
                const icMid = icCurve(Ustar, xMaxIC);
                const icLow = icCurve(Ustar * 0.6, xMaxIC);
                const icHigh = icCurve(Ustar * 1.5, xMaxIC);
                const yAxisMax = Math.max(...ysBudget, Ystar) * 1.7;

                return {
                    traces: [
                        { x: icLow.xs, y: icLow.ys, mode: 'lines', name: 'Lower IC (attainable, not chosen)', line: { color: '#a5b4fc', width: 2, dash: 'dot' } },
                        { x: icMid.xs, y: icMid.ys, mode: 'lines', name: 'IC through Equilibrium', line: { color: '#6366f1', width: 3 } },
                        { x: icHigh.xs, y: icHigh.ys, mode: 'lines', name: 'Higher IC (unattainable)', line: { color: '#c4b5fd', width: 2, dash: 'dash' } },
                        { x: xsBudget, y: ysBudget, mode: 'lines', name: 'Budget Line (shaded = budget set)', fill: 'tozeroy', fillcolor: 'rgba(245, 158, 11, 0.10)', line: { color: '#f59e0b', width: 3 } },
                        { x: [Xstar], y: [Ystar], mode: 'markers', name: 'Consumer Equilibrium', marker: { color: '#ef4444', size: 12 } },
                        { x: [xL, xR], y: [xL, xR].map(x => Math.pow(Ustar / Math.pow(x, a), 1 / (1 - a))), mode: 'markers+text', name: 'Same IC: MRS falls as X rises', text: [`MRS ${fmt(mrsLeft)}`, `MRS ${fmt(mrsRight)}`], textposition: 'top right', marker: { color: '#6366f1', size: 8, symbol: 'diamond' } }
                    ],
                    layout: { xaxis: { title: 'Good X', range: [0, xMaxBudget * 1.3] }, yaxis: { title: 'Good Y', range: [0, yAxisMax] } },
                    metrics: { X: Xstar, Y: Ystar, mrs, priceRatio, mrsLeft, mrsRight },
                    readings: `<div class="reading-row"><span>Equilibrium Quantity of X</span><b>${fmt(Xstar)}</b></div>
                               <div class="reading-row"><span>Equilibrium Quantity of Y</span><b>${fmt(Ystar)}</b></div>
                               <div class="reading-row"><span>MRS at Equilibrium</span><b>${fmt(mrs)}</b></div>
                               <div class="reading-row"><span>Price Ratio (Px/Py)</span><b>${fmt(priceRatio)}</b></div>
                               <div class="reading-row"><span>MRS on the same curve: less X → at E → more X</span><b>${fmt(mrsLeft)} → ${fmt(mrs)} → ${fmt(mrsRight)}</b></div>
                               <div class="reading-row insight-row">📉 Second condition: MRS must FALL as the consumer moves down the curve to more X (diminishing MRS), which is why the curve is convex to the origin. Here ${fmt(mrsLeft)} &gt; ${fmt(mrs)} &gt; ${fmt(mrsRight)}, so E is a true maximum and not a minimum.</div>
                               <div class="reading-row insight-row">💡 The budget line just touches (is tangent to) the middle indifference curve exactly at the red point — that's why MRS ≈ Price Ratio there (${fmt(mrs)} ≈ ${fmt(priceRatio)}). The lower curve is attainable but gives less satisfaction; the higher curve would be preferred but costs more than the budget allows.</div>`
                };
            },
            practice: [
                { prompt: 'Raise Px only. Does the consumer buy more or less X at the new equilibrium?', hint: 'Less — X* = a·Income/Px falls as Px rises, and the budget line pivots inward on the X-axis.' },
                { prompt: 'Raise Income only, keeping both prices fixed. Do X* and Y* rise together?', hint: 'Yes — with this Cobb-Douglas preference, both goods are normal goods, so equilibrium quantities of both rise proportionally with income.' }
            ],
            challenge: {
                prompt: 'Adjust Px and Py so that MRS at equilibrium equals exactly 1 (±0.05).',
                check(state, metrics) { return metrics && Math.abs(metrics.mrs - 1) < 0.05; }
            }
        },
        {
            // Roadmap Step 2: "Individual/market demand representation" is a
            // named micro-content of XI-B-U5-DEMAND (taxonomy §C.3) that no lab
            // showed. Checked against principle-viz's horizontal summation by
            // tools/test-oracle.js (fixture xi-micro-u5-market-demand.json).
            id: 'micro-market-demand',
            module: 'micro',
            title: 'Individual and Market Demand Schedules',
            desc: "Type each household's demand schedule — the lab adds them sideways into the market demand schedule and curve.",
            class: 'XI', part: 'B', unit: 5, unitTitle: "Consumer's Equilibrium and Demand", topicLabel: 'Individual & Market Demand',
            syllabusIds: ['XI-B-U5-DEMAND'],
            mode: 'datalab',
            concept: '<p>An <b>individual demand schedule</b> lists how much ONE household would buy at each price. The <b>market demand schedule</b> lists how much ALL the households together would buy at each price, so it is found by adding the households\' quantities <b>at the same price</b>.</p><p>On a graph this is a <b>horizontal summation</b>: at each price, go across and add the quantities. Never add the prices at a given quantity. The market demand curve lies to the right of every individual curve and is flatter, and it bends (kinks) at each price where another household starts buying. Because it adds up households, the <b>number of buyers</b> is a determinant of market demand — fewer buyers shift the market curve to the left.</p>',
            formulas: ['Market demand at a price: Qd(market) = QdA + QdB + QdC', 'Add quantities at the SAME price (horizontal summation) — never add prices', 'Law of demand: as the price rises, quantity demanded falls (other things remaining constant)'],
            dataLab: {
                columns: [
                    { id: 'price', label: 'Price (₹ per unit)', type: 'number', step: 1, min: 0, default: 5 },
                    { id: 'qa', label: 'Household A — Qd (units)', type: 'number', step: 1, min: 0, default: 0 },
                    { id: 'qb', label: 'Household B — Qd (units)', type: 'number', step: 1, min: 0, default: 0 },
                    { id: 'qc', label: 'Household C — Qd (units)', type: 'number', step: 1, min: 0, default: 0 }
                ],
                minRows: 3,
                maxRows: 12,
                // A: Qd = 12 − P, B: Qd = 15 − 1.5P, C: Qd = 8 − P. Each buys
                // nothing at or above its own highest price (₹12, ₹10, ₹8), so
                // the market curve starts at ₹12 and kinks at ₹10 and ₹8.
                defaultRows: [
                    { price: 12, qa: 0, qb: 0, qc: 0 },
                    { price: 10, qa: 2, qb: 0, qc: 0 },
                    { price: 8, qa: 4, qb: 3, qc: 0 },
                    { price: 6, qa: 6, qb: 6, qc: 2 },
                    { price: 4, qa: 8, qb: 9, qc: 4 },
                    { price: 2, qa: 10, qb: 12, qc: 6 }
                ],
                calculate(rows) {
                    const HH = [{ id: 'qa', name: 'Household A', color: '#2563eb' }, { id: 'qb', name: 'Household B', color: '#16a34a' }, { id: 'qc', name: 'Household C', color: '#f59e0b' }];
                    const num = n => (Number.isInteger(n) ? String(n) : fmt(n, 1));
                    const market = rows.map(r => r.qa + r.qb + r.qc);
                    // The schedule read from the highest price down, as in the textbook.
                    const order = rows.map((r, i) => i).sort((i, j) => rows[j].price - rows[i].price);
                    const prices = order.map(i => rows[i].price);
                    const dupPrices = prices.filter((p, k) => k > 0 && p === prices[k - 1]);
                    // Law of demand, household by household: across two different
                    // prices, the higher price must not bring a higher quantity.
                    const breaks = HH.filter(h => order.some((i, k) => k > 0 && rows[i].price < rows[order[k - 1]].price && rows[i][h.id] < rows[order[k - 1]][h.id]));
                    const lawOfDemand = breaks.length === 0;
                    const active = i => HH.filter(h => rows[i][h.id] > 0).length;
                    // A kink is where ANOTHER household joins a market that is
                    // already buying: it buys 0 at the higher price and > 0 at the
                    // next lower one, while the others already buy at the higher
                    // price. Its true starting price lies in that band (low, high].
                    // (A household joining an empty market is where the market
                    // curve starts, not a kink.)
                    const kinks = [];
                    for (let k = 1; k < order.length; k++) {
                        const hiRow = rows[order[k - 1]], loRow = rows[order[k]];
                        if (hiRow.price === loRow.price || market[order[k - 1]] <= 0) continue;
                        const joiners = HH.filter(h => hiRow[h.id] <= 0 && loRow[h.id] > 0);
                        if (joiners.length) kinks.push({ high: hiRow.price, low: loRow.price, who: joiners.map(h => h.name) });
                    }
                    const top = order[0], bottom = order[order.length - 1];
                    const mid = order[Math.floor(order.length / 2)];
                    const midSum = `${HH.map(h => num(rows[mid][h.id])).join(' + ')} = ${num(market[mid])}`;

                    const traces = HH.filter(h => rows.some(r => r[h.id] > 0)).map(h => ({
                        x: order.map(i => rows[i][h.id]), y: prices, mode: 'lines+markers', name: `${h.name} (DD)`,
                        line: { color: h.color, width: 2 }, marker: { color: h.color, size: 7 }
                    }));
                    traces.push({
                        x: order.map(i => market[i]), y: prices, mode: 'lines+markers', name: 'Market demand (sum)',
                        line: { color: '#7c3aed', width: 4 }, marker: { color: '#7c3aed', size: 9 }
                    });
                    // One price, read across: the horizontal summation itself.
                    traces.push({
                        x: [0, market[mid]], y: [rows[mid].price, rows[mid].price], mode: 'lines', name: `Price ₹${num(rows[mid].price)}: ${midSum} units`,
                        line: { color: '#94a3b8', width: 2, dash: 'dot' }
                    });

                    const stats = order.map(i => ({ label: `Market Qd at ₹${num(rows[i].price)}`, value: `${HH.map(h => num(rows[i][h.id])).join(' + ')} = ${num(market[i])}` }));
                    stats.push({ label: 'Law of demand', value: lawOfDemand ? 'Holds for every household' : `Broken by ${breaks.map(h => h.name).join(', ')}` });

                    let interpretation = `Market demand adds what every household buys at the SAME price — a horizontal summation. Price ₹${num(rows[mid].price)} → ${midSum} units. `;
                    interpretation += 'The market curve lies to the right of every household\'s curve and is flatter, because a fall in price adds the extra purchases of all the households together.';
                    kinks.forEach(b => { interpretation += ` Kink between ₹${num(b.high)} and ₹${num(b.low)} (${b.who.join(', ')} ${b.who.length > 1 ? 'start' : 'starts'} buying).`; });
                    if (!lawOfDemand) interpretation += ` Check ${breaks.map(h => h.name).join(', ')}: a higher price brings a higher quantity in that schedule, which breaks the law of demand.`;
                    if (dupPrices.length) interpretation += ` The price ₹${num(dupPrices[0])} appears twice — each price should appear only once in a demand schedule.`;

                    return {
                        traces,
                        layout: { xaxis: { title: 'Quantity demanded (units)', rangemode: 'tozero' }, yaxis: { title: 'Price (₹ per unit)', rangemode: 'tozero' } },
                        stats,
                        interpretation,
                        metrics: { market, lawOfDemand, marketAtMax: market[top], marketAtMin: market[bottom], buyersAtMax: active(top), kinkBands: kinks.flatMap(b => [b.high, b.low]) }
                    };
                }
            },
            practice: [
                { prompt: 'At ₹4, read each household\'s quantity and add them. Does your total match the market schedule?', hint: '8 + 9 + 4 = 21 units. Market demand adds quantities at the same price — a horizontal summation.' },
                { prompt: 'Set every quantity of Household C to 0 (C leaves the market). What happens to the market demand curve?', hint: 'It shifts LEFT: at every price the market buys less. The number of buyers is a determinant of market demand, not of any one household\'s demand.' },
                { prompt: 'Why does the market curve bend between ₹8 and ₹6 in the sample data?', hint: 'Household C buys nothing at ₹8 or more and starts buying below ₹8. From there on, a price fall adds C\'s purchases too, so the market curve becomes flatter.' },
                { prompt: 'Check the app by hand in Google Sheets or Excel: prices in column A, the three households in B to D. What formula gives the market quantity in E2?', hint: '=SUM(B2:D2) (or =B2+C2+D2), then fill it down. Column E should match "Market Qd" for every price. Use ⬆ Import CSV to bring a class survey in from the sheet.' }
            ],
            challenge: {
                prompt: 'Edit the schedules so the market buys at least 40 units at the lowest price, while the law of demand still holds for every household.',
                check(state, metrics) { return !!metrics && metrics.marketAtMin >= 40 && metrics.lawOfDemand === true; }
            }
        },
        {
            id: 'micro-revenue-producer-equilibrium',
            metricLabels: { Qstar: 'Equilibrium Output (Q*)', profit: 'Profit', MRatQstar: 'MR at Q*', MCatQstar: 'MC at Q*' },
            module: 'micro',
            title: 'Revenue Curves (TR/AR/MR) & Producer Equilibrium',
            desc: 'See how Total/Average/Marginal Revenue relate, and find the profit-maximising output where MR = MC.',
            class: 'XI', part: 'B', unit: 6, unitTitle: 'Producer Behaviour and Supply', topicLabel: 'Revenue (TR/AR/MR) & Producer Equilibrium (MR=MC)',
            syllabusIds: ['XI-B-U6-REVENUE', 'XI-B-U6-PRODUCER-EQ'],
            mode: 'simulator',
            concept: '<p><b>Total Revenue (TR)</b> = Price × Quantity sold. <b>Average Revenue (AR)</b> = TR/Q — which is always just the price per unit. <b>Marginal Revenue (MR)</b> = the extra revenue from selling one more unit. Under <b>Perfect Competition</b> a firm is a price-taker, so AR = MR = Price (a flat line) — every extra unit sells at the same market price. A firm reaches <b>Producer\'s Equilibrium</b> — the profit-maximising output — where <b>MR = MC</b>, with MC rising through that point. (The "Downward-Sloping Demand" option is shown only as a contrast to make AR=MR=P under perfect competition easier to see — the syllabus\'s Unit 7 scope is Perfect Competition specifically.)</p>',
            formulas: ['TR = P × Q', 'AR = TR / Q', 'MR = ΔTR / ΔQ', 'Perfect Competition: AR = MR = Price (constant)', "Producer's Equilibrium: MR = MC, with MC rising"],
            controls: [
                {
                    id: 'marketType', label: 'Market Type', type: 'select', value: 'perfect',
                    options: [
                        { value: 'perfect', label: 'Perfect Competition (AR=MR=P)' },
                        { value: 'downward', label: 'Downward-Sloping Demand (contrast)' }
                    ]
                },
                { id: 'price', label: 'Market Price (Perfect Competition)', min: 10, max: 90, step: 5, value: 50, unit: '₹', showWhen: { id: 'marketType', equals: 'perfect' } },
                { id: 'mcBase', label: 'Marginal Cost — Base', min: 2, max: 40, step: 2, value: 10, unit: '₹' },
                { id: 'mcSlope', label: 'Marginal Cost — Slope', min: 0.5, max: 5, step: 0.5, value: 2, unit: '' },
                { id: 'fc', label: 'Fixed Cost', min: 0, max: 100, step: 10, value: 20, unit: '₹' }
            ],
            compute(v) {
                const mcBase = v.mcBase, mcSlope = v.mcSlope, fc = v.fc;
                const mcOf = q => mcBase + mcSlope * q;
                let arOf, mrOf, Qstar;
                if (v.marketType === 'perfect') {
                    const P = v.price;
                    arOf = () => P; mrOf = () => P;
                    Qstar = Math.max(0, (P - mcBase) / mcSlope);
                } else {
                    const a = 100, b = 2;
                    arOf = q => Math.max(0, a - b * q); mrOf = q => a - 2 * b * q;
                    Qstar = Math.max(0, (a - mcBase) / (2 * b + mcSlope));
                }
                // No cap: Q* used to be clamped to 30 to fit the chart, so at
                // P = ₹90, MC = 2 + 0.5Q the marker claimed "MR = MC" at Q = 30
                // where MR = ₹90 and MC = ₹17 (true Q* = 176). The chart widens.
                const shutdown = Qstar === 0;
                const xMax = Math.max(30, Math.ceil(Qstar * 1.15));
                const qs = range(xMax + 1);
                const MRatQstar = mrOf(Qstar);
                const MCatQstar = mcOf(Qstar);
                const AR = arOf(Qstar);
                const TR = AR * Qstar;
                const TC = fc + mcBase * Qstar + (mcSlope * Qstar * Qstar) / 2;
                const profit = TR - TC;

                return {
                    traces: [
                        { x: qs, y: qs.map(arOf), mode: 'lines', name: 'AR (= Demand/Price)', line: { color: '#2563eb', width: 3 } },
                        { x: qs, y: qs.map(mrOf), mode: 'lines', name: 'MR', line: { color: '#10b981', width: 3 } },
                        { x: qs, y: qs.map(mcOf), mode: 'lines', name: 'MC', line: { color: '#f59e0b', width: 3 } },
                        { x: [Qstar], y: [MRatQstar], mode: 'markers', name: shutdown ? 'No output (MC > MR from the first unit)' : 'Producer Equilibrium (MR=MC)', marker: { color: '#ef4444', size: 12 } }
                    ],
                    layout: { xaxis: { title: 'Output (Q)', range: [0, xMax] }, yaxis: { title: '₹ per unit', range: [0, 110] } },
                    metrics: { Qstar, MRatQstar, MCatQstar, profit, TR, TC, shutdown },
                    readings: `<div class="reading-row"><span>Producer's Equilibrium Output (Q*)</span><b>${fmt(Qstar)}</b></div>
                               <div class="reading-row"><span>MR at Q*</span><b>₹${fmt(MRatQstar)}</b></div>
                               <div class="reading-row"><span>MC at Q*</span><b>₹${fmt(MCatQstar)}</b></div>
                               <div class="reading-row"><span>Total Revenue at Q*</span><b>₹${fmt(TR)}</b></div>
                               <div class="reading-row"><span>Profit (TR − TC)</span><b>₹${fmt(profit)}</b></div>
                               <div class="reading-row insight-row">💡 ${shutdown ? `Even the very first unit costs more (MC ₹${fmt(mcBase)}) than it earns (MR ₹${fmt(MRatQstar)}), so MR never rises to meet MC — the firm produces nothing (Q* = 0). There is no MR = MC point here. ` : 'The red point marks where MR = MC — the profit-maximising output. '}${v.marketType === 'perfect' ? 'Because this firm is a price-taker, AR and MR sit on the same flat line at the market price.' : 'With a downward-sloping demand curve, MR falls twice as fast as AR/Price — a standard contrast case, shown here to make the perfect-competition AR=MR result easier to recognise.'}</div>`
                };
            },
            practice: [
                { prompt: 'In Perfect Competition mode, why do the AR and MR lines sit exactly on top of each other?', hint: 'A price-taking firm sells every unit at the same market price, so each extra unit adds exactly that price to revenue — AR = MR = P.' },
                { prompt: 'Raise the Marginal Cost Slope. Does the profit-maximising output rise or fall?', hint: 'It falls — a steeper MC curve crosses MR at a lower quantity.' }
            ],
            challenge: {
                prompt: "Find inputs where the Producer's Equilibrium Output exceeds 15 units AND profit is positive.",
                check(state, metrics) { return metrics && metrics.Qstar > 15 && metrics.profit > 0; }
            }
        },
        {
            id: 'micro-elasticity-supply',
            metricLabels: { Q: 'Quantity Supplied' },
            module: 'micro',
            title: 'Price Elasticity of Supply',
            desc: 'See how the time period a producer has to respond changes how elastic supply is.',
            class: 'XI', part: 'B', unit: 6, unitTitle: 'Producer Behaviour and Supply', topicLabel: 'Price Elasticity of Supply',
            syllabusIds: ['XI-B-U6-SUPPLY'],
            mode: 'simulator',
            concept: '<p><b>Price elasticity of supply (Es)</b> measures how much quantity supplied responds to a price change. Its biggest determinant is the <b>time period</b> a producer has to adjust: in the very short <b>market period</b> output is nearly fixed (supply is highly inelastic — think of a fish market where today\'s catch is already fixed); in the <b>short run</b> firms can vary some inputs (moderately elastic); in the <b>long run</b> firms can build new capacity entirely (highly elastic).</p>',
            formulas: ['Es = (%ΔQs) / (%ΔP)', 'Point elasticity: Es = (dQ/dP) × (P/Q)', 'Supply: Q = c + d·P — market period Q = 20 + 0.05P, short run Q = 5 + 0.5P, long run Q = −8 + 2P', 'A straight supply line cutting the quantity axis ⇒ Es < 1; through the origin ⇒ Es = 1; cutting the price axis ⇒ Es > 1'],
            controls: [
                {
                    id: 'period', label: 'Time Period', type: 'select', value: 'short',
                    options: [
                        { value: 'market', label: 'Market Period (almost fixed)' },
                        { value: 'short', label: 'Short Run' },
                        { value: 'long', label: 'Long Run (most flexible)' }
                    ]
                },
                { id: 'price', label: 'Price (₹)', min: 5, max: 95, step: 5, value: 40, unit: '' }
            ],
            compute(v) {
                const slopes = { market: 0.05, short: 0.5, long: 2 };
                // Each period has its own intercept, because WHERE a straight
                // supply line meets the axes decides its elasticity: cutting the
                // quantity axis ⇒ Es < 1, through the origin ⇒ Es = 1, cutting the
                // price axis ⇒ Es > 1. All three used to cut the quantity axis
                // (Q = 5 + d·P), so Es stayed below 1 everywhere — the long run
                // was labelled "Inelastic" at every price, while the insight text
                // on the same screen said "Es is well above 1".
                const intercepts = { market: 20, short: 5, long: -8 };
                const labels = { market: 'Market Period', short: 'Short Run', long: 'Long Run' };
                const colors = { market: '#dc2626', short: '#f59e0b', long: '#16a34a' };
                const d = slopes[v.period];
                const c = intercepts[v.period];
                const P = v.price;
                const Q = c + d * P; // > 0 for every price on the slider (P ≥ ₹5)
                const Es = d * (P / Q);
                const ps = range(20).map(i => i * 5);
                const label = Math.abs(Es - 1) <= 1e-9 ? 'Unit Elastic' : Es > 1 ? 'Elastic' : 'Inelastic';
                // The whole teaching point of this concept is a COMPARISON —
                // "the same price change gets a bigger quantity response the
                // more time producers have" — which a single curve that gets
                // replaced every time the selector changes can never show. All
                // three period curves are drawn together, always, so the
                // difference in STEEPNESS (the actual visual signature of
                // elasticity) is something the student can see directly rather
                // than remember from a previous selector state.
                const traces = ['market', 'short', 'long'].map(period => {
                    const dp = slopes[period], cp = intercepts[period];
                    const isActive = period === v.period;
                    return { x: ps.map(p => cp + dp * p), y: ps, mode: 'lines', name: `${labels[period]} Supply`,
                        line: { color: colors[period], width: isActive ? 3.5 : 1.5, dash: isActive ? 'solid' : 'dot' } };
                });
                traces.push({ x: [Q], y: [P], mode: 'markers', name: 'Current Point', marker: { color: colors[v.period], size: 11 } });
                return {
                    traces,
                    layout: { xaxis: { title: 'Quantity Supplied', range: [0, 200] }, yaxis: { title: 'Price (₹)', range: [0, 100] } },
                    metrics: { Es, period: v.period, Q },
                    readings: `<div class="reading-row"><span>Quantity Supplied</span><b>${fmt(Q)}</b></div>
                               <div class="reading-row"><span>Price Elasticity of Supply (Es)</span><b>${fmt(Es)}</b></div>
                               <div class="reading-row"><span>Classification</span><b>${label}</b></div>
                               <div class="reading-row insight-row">💡 ${v.period === 'market' ? 'In the market period, output is already produced and nearly fixed — supply barely responds to price, so Es is close to 0.' : v.period === 'long' ? 'In the long run, producers can build new capacity or exit the industry entirely — supply responds strongly to price, so Es is well above 1.' : 'In the short run, firms can vary some inputs (e.g. overtime, more raw material) but not fixed capacity — a middling elasticity.'}</div>`
                };
            },
            practice: [
                { prompt: 'Keep Price fixed and switch from Market Period → Short Run → Long Run. What happens to Es?', hint: 'Es rises sharply at each step — more time to adjust production means a much bigger quantity response to the same price change.' }
            ],
            challenge: {
                prompt: 'Find a Time Period + Price combination with Es > 1 (elastic supply).',
                check(state, metrics) { return metrics && metrics.Es > 1; }
            }
        }
        ,{
            id: 'micro-central-problems',
            module: 'micro',
            title: 'Central Problems of an Economy: What, How, For Whom',
            desc: 'Classify real choices as the central problem they belong to — what, how or for whom to produce — and see why scarcity forces every economy to choose.',
            class: 'XI', part: 'B', unit: 4, unitTitle: 'Introduction', topicLabel: 'Central Problems of an Economy',
            syllabusIds: ['XI-B-U4-CENTRAL-PROBLEMS'],
            mode: 'explorer',
            concept: '<p>An <b>economy</b> is the system through which a society produces, distributes and consumes goods and services. Resources (land, labour, capital) are <b>scarce</b> relative to wants, and they have <b>alternative uses</b>. So every economy must <b>choose</b> — and every choice has an <b>opportunity cost</b> (the next best alternative given up).</p><p>These choices fall into three <b>central problems</b>: <b>What</b> to produce (which goods and services, and how much of each), <b>How</b> to produce (which technique: labour-intensive or capital-intensive) and <b>For whom</b> to produce (how the output is shared among people). Every economy faces them, because every economy faces scarcity.</p><p>💡 Scarcity does <b>not</b> mean poverty — even a rich economy has limited resources compared with its wants. The PPF lab shows the <b>what</b> problem as a trade-off along a curve.</p>',
            formulas: [],
            explorer: {
                type: 'cards',
                cards: [
                    { prompt: '"A government has a limited budget and must choose between building more hospitals or more schools."', options: ['What to produce', 'How to produce', 'For whom to produce'], correctIndex: 0, explain: 'What to produce — it is a choice of WHICH goods/services (and how much of each) the scarce resources go to.' },
                    { prompt: '"A garment maker chooses between stitching machines (capital-intensive) and hiring more tailors (labour-intensive)."', options: ['What to produce', 'How to produce', 'For whom to produce'], correctIndex: 1, explain: 'How to produce — it is a choice of technique: which combination of inputs (capital vs labour) to use.' },
                    { prompt: '"A state gives subsidised grain through ration shops only to low-income households."', options: ['What to produce', 'How to produce', 'For whom to produce'], correctIndex: 2, explain: 'For whom to produce — it decides how the output is shared among different groups of people.' },
                    { prompt: '"A farmer can grow either wheat or sugarcane on the same field this season."', options: ['What to produce', 'How to produce', 'For whom to produce'], correctIndex: 0, explain: 'What to produce — the same land cannot grow both at once, so one crop is chosen over the other.' },
                    { prompt: '"A cement factory decides to run on solar power instead of coal."', options: ['What to produce', 'How to produce', 'For whom to produce'], correctIndex: 1, explain: 'How to produce — it changes the method (the inputs and technology) used to make the same good.' },
                    { prompt: '"How the total output of the economy is shared between richer and poorer households."', options: ['What to produce', 'How to produce', 'For whom to produce'], correctIndex: 2, explain: 'For whom to produce — distribution of output among the members of society.' }
                ]
            },
            practice: [
                { prompt: 'Pick one decision in your own home (for example how to use this month\'s budget). Which central problem does it resemble, and what is the opportunity cost?', hint: 'Choosing between two uses of the same money is a "what" choice; its opportunity cost is the next best use you gave up.' }
            ]
        }
        ,{
            id: 'micro-elasticity-methods',
            metricLabels: { Ed: 'Price elasticity (percentage method)', pctQ: '% change in quantity', pctP: '% change in price', TE0: 'Total expenditure before', TE1: 'Total expenditure after' },
            module: 'micro',
            title: 'Measuring Price Elasticity: Percentage-Change & Total-Expenditure Methods',
            desc: 'Change the price along a demand curve, then measure Ed two ways — percentage-change and total expenditure — and see the two extreme cases: perfectly elastic and perfectly inelastic demand.',
            class: 'XI', part: 'B', unit: 5, unitTitle: "Consumer's Equilibrium and Demand", topicLabel: 'Measurement of Price Elasticity',
            syllabusIds: ['XI-B-U5-ELASTICITY'],
            mode: 'simulator',
            concept: '<p><b>Price elasticity of demand (Ed)</b> measures how much the quantity demanded responds to a change in the good\'s own price. The syllabus names two ways to measure it.</p><p><b>1. Percentage-change method:</b> Ed = (percentage change in quantity demanded) ÷ (percentage change in price), with each change measured from the <b>starting</b> value. |Ed| &gt; 1 is <b>elastic</b>, |Ed| = 1 is <b>unit elastic</b>, |Ed| &lt; 1 is <b>inelastic</b>.</p><p><b>2. Total-expenditure method:</b> compare what buyers spend (P × Q) before and after a price change. If the price falls and total expenditure <b>rises</b> (or the price rises and it falls), demand is elastic; if total expenditure does not change, Ed = 1; if it moves in the <b>same</b> direction as price, demand is inelastic.</p><p>The two <b>extreme</b> cases are <b>perfectly inelastic</b> demand (Ed = 0, a vertical line: quantity does not change at all) and <b>perfectly elastic</b> demand (Ed = ∞, a horizontal line: buyers will buy any amount at one price and nothing above it).</p><p>💡 For a <b>large</b> price change the two methods can give different verdicts, because the percentage change is measured from the starting price. The smaller the change, the closer they agree.</p>',
            formulas: ['Ed = (%ΔQ) / (%ΔP)', '%ΔQ = (Q₁ − Q₀) / Q₀ × 100 and %ΔP = (P₁ − P₀) / P₀ × 100', 'Total expenditure: TE = P × Q', 'Price ↓ and TE ↑ (or price ↑ and TE ↓) ⇒ elastic · TE unchanged ⇒ Ed = 1 · TE moves with price ⇒ inelastic', 'Perfectly inelastic: Ed = 0 (vertical) · Perfectly elastic: Ed = ∞ (horizontal)', 'Demand used here: Q = 100 − P (a straight line, so Ed changes along it)'],
            controls: [
                { id: 'kind', label: 'Demand curve', type: 'select', value: 'linear', options: [
                    { value: 'linear', label: 'Downward-sloping straight line' },
                    { value: 'inelastic', label: 'Perfectly inelastic (Ed = 0)' },
                    { value: 'elastic', label: 'Perfectly elastic (Ed = ∞)' }
                ] },
                { id: 'p0', label: 'Initial price (₹)', min: 10, max: 90, step: 5, value: 60, unit: '', showWhen: { id: 'kind', equals: 'linear' } },
                { id: 'p1', label: 'New price (₹)', min: 10, max: 90, step: 5, value: 50, unit: '', showWhen: { id: 'kind', equals: 'linear' } }
            ],
            compute(v) {
                if (v.kind === 'inelastic') {
                    const ps = [0, 100];
                    return {
                        traces: [
                            { x: [50, 50], y: ps, mode: 'lines', name: 'Perfectly inelastic demand (Ed = 0)', line: { color: '#2563eb', width: 3 } }
                        ],
                        layout: { xaxis: { title: 'Quantity', range: [0, 100] }, yaxis: { title: 'Price (₹)', range: [0, 100] } },
                        metrics: { Ed: 0, kind: 'inelastic' },
                        readings: `<div class="reading-row"><span>Quantity demanded at any price</span><b>50 (it never changes)</b></div>
                                   <div class="reading-row"><span>Price Elasticity (Ed)</span><b>0</b></div>
                                   <div class="reading-row"><span>Classification</span><b>Perfectly inelastic</b></div>
                                   <div class="reading-row insight-row">💡 The demand curve is vertical: whatever happens to the price, buyers take the same quantity, so %ΔQ = 0 and Ed = 0. Total expenditure rises one-for-one with the price. Real goods only come close (life-saving medicine, for example).</div>`
                    };
                }
                if (v.kind === 'elastic') {
                    return {
                        traces: [
                            { x: [0, 100], y: [50, 50], mode: 'lines', name: 'Perfectly elastic demand (Ed = ∞)', line: { color: '#2563eb', width: 3 } }
                        ],
                        layout: { xaxis: { title: 'Quantity', range: [0, 100] }, yaxis: { title: 'Price (₹)', range: [0, 100] } },
                        metrics: { Ed: null, EdInfinite: true, kind: 'elastic' },
                        readings: `<div class="reading-row"><span>Price buyers will pay</span><b>₹50 (only)</b></div>
                                   <div class="reading-row"><span>Price Elasticity (Ed)</span><b>∞ (infinite)</b></div>
                                   <div class="reading-row"><span>Classification</span><b>Perfectly elastic</b></div>
                                   <div class="reading-row insight-row">💡 The demand curve is horizontal: at ₹50 buyers will buy any quantity, but at even a slightly higher price they buy nothing. A tiny price change causes an unlimited change in quantity, so Ed = ∞. A seller in a perfectly competitive market faces a demand curve like this.</div>`
                    };
                }
                const Qof = P => 100 - P;
                const P0 = v.p0, P1 = v.p1, Q0 = Qof(P0), Q1 = Qof(P1);
                const TE0 = P0 * Q0, TE1 = P1 * Q1;
                const pctQ = ((Q1 - Q0) / Q0) * 100, pctP = ((P1 - P0) / P0) * 100;
                const same = P1 === P0;
                const Ed = same ? null : pctQ / pctP;
                const eps = 1e-9;
                const verdictPct = same ? 'undefined' : Math.abs(Math.abs(Ed) - 1) <= eps ? 'unit' : Math.abs(Ed) > 1 ? 'elastic' : 'inelastic';
                // Total-expenditure rule, read from the price direction and the change in TE.
                const dTE = TE1 - TE0;
                const verdictTE = same ? 'undefined' : Math.abs(dTE) <= eps ? 'unit' : (dTE > 0) === (P1 < P0) ? 'elastic' : 'inelastic';
                const name = { undefined: 'Not defined', unit: 'Unit elastic (Ed = 1)', elastic: 'Elastic (|Ed| > 1)', inelastic: 'Inelastic (|Ed| < 1)' };
                const agree = verdictPct === verdictTE;
                const insight = same
                    ? 'The price did not change, so there is no percentage change in price and Ed is not defined. Move the new price away from the initial price.'
                    : agree
                        ? `Both methods agree: demand is ${verdictPct === 'unit' ? 'unit elastic' : verdictPct} over this price change.`
                        : 'The two methods give different verdicts here. The percentage change is measured from the starting price, so for a large price change it can differ from the total-expenditure test; make the price change smaller and the two agree.';
                const ps = range(10).map(i => 10 + i * 10);
                const rect = (P, Q) => ({ x: [0, Q, Q, 0, 0], y: [0, 0, P, P, 0] });
                const r0 = rect(P0, Q0), r1 = rect(P1, Q1);
                return {
                    traces: [
                        { x: ps.map(Qof), y: ps, mode: 'lines', name: 'Demand (Q = 100 − P)', line: { color: '#2563eb', width: 3 } },
                        { x: r0.x, y: r0.y, mode: 'lines', name: 'Total expenditure before (P₀ × Q₀)', fill: 'toself', fillcolor: 'rgba(148, 163, 184, 0.22)', line: { color: '#94a3b8', width: 1.5, dash: 'dot' } },
                        { x: r1.x, y: r1.y, mode: 'lines', name: 'Total expenditure after (P₁ × Q₁)', line: { color: '#16a34a', width: 2 } },
                        { x: [Q0], y: [P0], mode: 'markers+text', text: ['Before'], textposition: 'top right', name: 'Before', showlegend: false, marker: { color: '#64748b', size: 11 } },
                        { x: [Q1], y: [P1], mode: 'markers+text', text: ['After'], textposition: 'top right', name: 'After', showlegend: false, marker: { color: '#16a34a', size: 11 } }
                    ],
                    layout: { xaxis: { title: 'Quantity', range: [0, 105] }, yaxis: { title: 'Price (₹)', range: [0, 100] } },
                    metrics: { Ed, pctQ, pctP, TE0, TE1, verdictPct, verdictTE, agree, kind: 'linear' },
                    readings: `<div class="reading-row"><span>Quantity before → after</span><b>${fmt(Q0, 0)} → ${fmt(Q1, 0)}</b></div>
                               <div class="reading-row"><span>% change in price</span><b>${same ? '0%' : fmt(pctP, 1) + '%'}</b></div>
                               <div class="reading-row"><span>% change in quantity</span><b>${same ? '0%' : fmt(pctQ, 1) + '%'}</b></div>
                               <div class="reading-row"><span>Price Elasticity (percentage method)</span><b>${same ? 'not defined' : fmt(Ed, 2)}</b></div>
                               <div class="reading-row"><span>Verdict: percentage method</span><b>${name[verdictPct]}</b></div>
                               <div class="reading-row"><span>Total expenditure before → after</span><b>₹${fmt(TE0, 0)} → ₹${fmt(TE1, 0)}</b></div>
                               <div class="reading-row"><span>Verdict: total-expenditure method</span><b>${name[verdictTE]}</b></div>
                               <div class="reading-row insight-row">💡 ${insight}</div>`
                };
            },
            practice: [
                { prompt: 'Set the initial price to ₹60 and the new price to ₹50. What is Ed by the percentage method, and does total expenditure agree?', hint: 'Q rises from 40 to 50 (+25%) while P falls 16.7%, so Ed = −1.5 (elastic). Total expenditure rises from ₹2,400 to ₹2,500 as the price falls — the TE method also says elastic.' },
                { prompt: 'Now try ₹50 → ₹40. Compare the two verdicts.', hint: 'Percentage method: +20% ÷ −20% = −1 (unit elastic). But TE falls from ₹2,500 to ₹2,400, which says inelastic. The percentage change is measured from the starting price, so a big step can split the methods — try ₹50 → ₹45 and they agree more closely.' },
                { prompt: 'Choose a price rise from ₹30 to ₹40. Is demand elastic or inelastic, and why?', hint: 'Q falls from 70 to 60 (−14.3%) while P rises 33.3%, so |Ed| = 0.43 (inelastic). TE rises from ₹2,100 to ₹2,400 with the price — it moves WITH the price, which means inelastic.' }
            ],
            challenge: {
                prompt: 'Find a price change on the straight-line demand curve where demand is elastic by the percentage method.',
                check(state, metrics) { return metrics && metrics.kind === 'linear' && metrics.verdictPct === 'elastic'; }
            }
        }
    );
}
