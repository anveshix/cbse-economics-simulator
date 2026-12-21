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
        ,{
            id: 'micro-total-costs',
            metricLabels: { TFC: 'Total Fixed Cost', TVC: 'Total Variable Cost', TC: 'Total Cost', MC: 'Marginal Cost', gap: 'Gap between TC and TVC' },
            module: 'micro',
            title: 'Total Costs: TFC, TVC, TC and the Link to MC',
            desc: 'Draw TFC, TVC and TC together. See why TC sits a fixed distance above TVC, and why both have the same slope — the marginal cost.',
            class: 'XI', part: 'B', unit: 6, unitTitle: 'Producer Behaviour and Supply', topicLabel: 'Short-run Costs: Total Cost Curves',
            syllabusIds: ['XI-B-U6-COST'],
            mode: 'simulator',
            concept: '<p>In the short run some inputs are fixed. <b>Total Fixed Cost (TFC)</b> is paid whatever the output, so it is a horizontal line (even at zero output). <b>Total Variable Cost (TVC)</b> starts at the origin and rises with output. <b>Total Cost (TC) = TFC + TVC</b>, so the TC curve is the TVC curve lifted up by exactly TFC — the vertical gap between them never changes.</p><p><b>Marginal Cost (MC)</b> is the extra cost of one more unit, ΔTC/ΔQ. Because TFC does not change when output changes, ΔTC = ΔTVC, so TC and TVC have the <b>same slope at every output</b>. That slope is MC. Under the law of variable proportions MC first falls then rises, so the cost curves first rise at a falling rate and then at a rising rate; the turning point (inflexion) is where MC is at its minimum.</p>',
            formulas: ['TC = TFC + TVC', 'TC − TVC = TFC (the gap is the same at every output)', 'MC = ΔTC / ΔQ = ΔTVC / ΔQ (slope of TC = slope of TVC)', 'TFC is a horizontal line · TVC starts at the origin · TC starts at TFC', 'Inflexion of TVC and TC: where MC is at its minimum'],
            controls: [
                { id: 'q', label: 'Output (Q)', min: 1, max: 20, step: 1, value: 8, unit: '' },
                { id: 'fc', label: 'Total Fixed Cost (₹)', min: 20, max: 200, step: 10, value: 100, unit: '' }
            ],
            compute(v) {
                const Q = v.q, F = v.fc;
                // TVC = 24Q − 3.6Q² + 0.2Q³ ⇒ MC = 24 − 7.2Q + 0.6Q² (minimum at Q = 6, where MC = 2.4 > 0).
                const tvc = q => 24 * q - 3.6 * q * q + 0.2 * q * q * q;
                const mc = q => 24 - 7.2 * q + 0.6 * q * q;
                const qs = range(41).map(i => i * 0.5);
                const TVC = tvc(Q), TC = F + TVC, MC = mc(Q), qInf = 6;
                const tan = (y0, x0, m) => { const xa = Math.max(0, x0 - 3), xb = x0 + 3; return { x: [xa, xb], y: [y0 + m * (xa - x0), y0 + m * (xb - x0)] }; };
                const tTC = tan(TC, Q, MC), tTVC = tan(TVC, Q, MC);
                const shape = Q < qInf ? 'Slope falling (MC falling)' : Q === qInf ? 'Inflexion point (MC at its minimum)' : 'Slope rising (MC rising)';
                return {
                    traces: [
                        { x: [0, 20], y: [F, F], mode: 'lines', name: 'Total Fixed Cost (TFC)', line: { color: '#94a3b8', width: 3 } },
                        { x: qs, y: qs.map(tvc), mode: 'lines', name: 'Total Variable Cost (TVC)', line: { color: '#16a34a', width: 3 } },
                        { x: qs, y: qs.map(q => F + tvc(q)), mode: 'lines', name: 'Total Cost (TC)', line: { color: '#2563eb', width: 3 } },
                        { x: [Q, Q], y: [TVC, TC], mode: 'lines', name: 'TC − TVC = TFC (the gap never changes)', line: { color: '#dc2626', width: 3, dash: 'dot' } },
                        { x: tTC.x, y: tTC.y, mode: 'lines', name: 'Slope of TC at this output = MC', line: { color: '#f59e0b', width: 2.5 } },
                        { x: tTVC.x, y: tTVC.y, mode: 'lines', name: 'Slope of TVC at this output = MC (parallel)', line: { color: '#f59e0b', width: 2.5, dash: 'dash' } },
                        { x: [qInf], y: [tvc(qInf)], mode: 'markers', name: 'Inflexion of TVC and TC (MC at its minimum)', marker: { color: '#10b981', size: 11, symbol: 'star' } },
                        { x: [Q], y: [TC], mode: 'markers', name: 'Current TC', marker: { color: '#2563eb', size: 9 } },
                        { x: [Q], y: [TVC], mode: 'markers', name: 'Current TVC', marker: { color: '#16a34a', size: 9 } }
                    ],
                    layout: { xaxis: { title: 'Output (Q)', range: [0, 20.5] }, yaxis: { title: 'Cost (₹)', range: [0, F + 680] } },
                    metrics: { TFC: F, TVC, TC, MC, gap: TC - TVC },
                    readings: `<div class="reading-row"><span>Total Fixed Cost (TFC)</span><b>₹${fmt(F, 0)}</b></div>
                               <div class="reading-row"><span>Total Variable Cost (TVC)</span><b>₹${fmt(TVC, 1)}</b></div>
                               <div class="reading-row"><span>Total Cost (TC = TFC + TVC)</span><b>₹${fmt(TC, 1)}</b></div>
                               <div class="reading-row"><span>Marginal Cost (slope of TC and of TVC)</span><b>₹${fmt(MC, 2)}</b></div>
                               <div class="reading-row"><span>Gap between TC and TVC</span><b>₹${fmt(TC - TVC, 0)} = TFC at every output</b></div>
                               <div class="reading-row"><span>Shape of the TVC curve here</span><b>${shape}</b></div>
                               <div class="reading-row insight-row">💡 Raise Fixed Cost: the TC curve moves up and the TFC line moves up, but the TVC curve and the slope (MC) do not change at all. TC and TVC stay parallel, so they have the same MC at every output.</div>`
                };
            },
            practice: [
                { prompt: 'Raise Total Fixed Cost. Which curves move, and does Marginal Cost change?', hint: 'TFC and TC move up by the same amount; TVC does not move. MC does not change, because ΔTC = ΔTVC — fixed cost never changes with output.' },
                { prompt: 'Move Output from 1 to 20. Where does the slope of TC (MC) stop falling and start rising?', hint: 'At Q = 6, the inflexion point (green star), where MC is at its minimum. Before it TC rises at a falling rate; after it, at a rising rate.' },
                { prompt: 'At Q = 0 what are TFC, TVC and TC?', hint: 'TVC = 0 (nothing variable is used), but TFC is still paid, so TC = TFC. That is why the TC curve starts at the TFC level on the vertical axis, not at the origin.' }
            ],
            challenge: {
                prompt: 'Set Output to the point where TC and TVC are rising at the slowest rate (MC at its minimum).',
                check(state, metrics) { return metrics && state.q === 6; }
            }
        }
        ,{
            id: 'micro-elasticity-supply-methods',
            metricLabels: { Es: 'Price elasticity of supply (percentage method)', pctQ: '% change in quantity supplied', pctP: '% change in price' },
            module: 'micro',
            title: 'Measuring Price Elasticity of Supply: Percentage-Change Method',
            desc: 'Raise the price along a supply curve and measure Es — and see how where a straight supply line meets the axes decides whether supply is elastic, unit elastic or inelastic.',
            class: 'XI', part: 'B', unit: 6, unitTitle: 'Producer Behaviour and Supply', topicLabel: 'Measurement of Price Elasticity of Supply',
            syllabusIds: ['XI-B-U6-SUPPLY'],
            mode: 'simulator',
            concept: '<p><b>Price elasticity of supply (Es)</b> measures how much the quantity supplied responds to a change in the good\'s own price: <b>Es = %ΔQs ÷ %ΔP</b>, with both changes measured from the starting price and quantity. Es is positive because price and quantity supplied move in the same direction.</p><p>The syllabus names the <b>percentage-change method</b>. Supply is <b>elastic</b> if Es &gt; 1, <b>unit elastic</b> if Es = 1, <b>inelastic</b> if Es &lt; 1. The shape of the line tells you the answer without any arithmetic: a straight supply line that meets the <b>quantity axis</b> has Es &lt; 1; one that passes through the <b>origin</b> has Es = 1 at every point; one that meets the <b>price axis</b> has Es &gt; 1. A vertical line is perfectly inelastic (Es = 0); a horizontal line is perfectly elastic (Es = ∞).</p>',
            formulas: ['Es = (%ΔQs) / (%ΔP)', '%ΔQs = (Q₁ − Q₀) / Q₀ × 100 and %ΔP = (P₁ − P₀) / P₀ × 100', 'Straight line cutting the quantity axis ⇒ Es < 1 · through the origin ⇒ Es = 1 · cutting the price axis ⇒ Es > 1', 'Perfectly inelastic: Es = 0 (vertical) · Perfectly elastic: Es = ∞ (horizontal)', 'Lines used here all have the same slope (ΔQ = 2 per ₹1), so only where they meet the axes differs'],
            controls: [
                { id: 'kind', label: 'Supply curve', type: 'select', value: 'qaxis', options: [
                    { value: 'qaxis', label: 'Straight line cutting the quantity axis' },
                    { value: 'origin', label: 'Straight line through the origin' },
                    { value: 'paxis', label: 'Straight line cutting the price axis' },
                    { value: 'vertical', label: 'Perfectly inelastic (Es = 0)' },
                    { value: 'horizontal', label: 'Perfectly elastic (Es = ∞)' }
                ] },
                { id: 'p0', label: 'Initial price (₹)', min: 15, max: 60, step: 5, value: 20, unit: '' },
                { id: 'p1', label: 'New price (₹)', min: 15, max: 60, step: 5, value: 30, unit: '', showWhen: { id: 'kind', equals: ['qaxis', 'origin', 'paxis'] } }
            ],
            compute(v) {
                const same = v.p1 === v.p0;
                const qOf = { qaxis: p => 20 + 2 * p, origin: p => 2 * p, paxis: p => 2 * p - 20, vertical: () => 60, horizontal: () => 60 }[v.kind];
                const P0 = v.p0, P1 = v.p1;
                const Q0 = qOf(P0), Q1 = v.kind === 'horizontal' ? Q0 : qOf(P1);
                const ps = [0, 70];
                const lineName = { qaxis: 'Supply cutting the quantity axis (Es < 1)', origin: 'Supply through the origin (Es = 1)', paxis: 'Supply cutting the price axis (Es > 1)', vertical: 'Perfectly inelastic supply (Es = 0)', horizontal: 'Perfectly elastic supply (Es = ∞)' }[v.kind];
                const pStart = v.kind === 'paxis' ? 10 : 0;
                let line;
                if (v.kind === 'vertical') line = { x: [60, 60], y: ps };
                else if (v.kind === 'horizontal') line = { x: [0, 170], y: [P0, P0] };
                else line = { x: [qOf(pStart), qOf(70)], y: [pStart, 70] };
                // Percentage method, from the starting point.
                let pctQ = null, pctP = null, Es = null, infinite = false;
                if (v.kind === 'horizontal') { Es = null; infinite = true; pctQ = null; pctP = 0; }
                else if (!same) {
                    pctP = (P1 - P0) / P0 * 100; pctQ = (Q1 - Q0) / Q0 * 100; Es = pctQ / pctP;
                }
                const unit = Es !== null && Math.abs(Es - 1) < 1e-9;
                const verdict = v.kind === 'horizontal' ? 'Perfectly elastic (Es = ∞)' : v.kind === 'vertical' ? 'Perfectly inelastic (Es = 0)'
                    : same ? 'Not defined (no price change)' : unit ? 'Unit elastic (Es = 1)' : Es > 1 ? 'Elastic (Es > 1)' : 'Inelastic (Es < 1)';
                const verdictKey = v.kind === 'horizontal' ? 'infinite' : v.kind === 'vertical' ? 'zero' : same ? 'undefined' : unit ? 'unit' : Es > 1 ? 'elastic' : 'inelastic';
                const traces = [{ x: line.x, y: line.y, mode: 'lines', name: lineName, line: { color: '#16a34a', width: 3 } }];
                if (v.kind !== 'horizontal' && v.kind !== 'vertical') {
                    traces.push({ x: [Q0, Q1], y: [P0, P1], mode: 'markers+text', name: 'Before → after', text: ['Before', same ? '' : 'After'], textposition: 'top left', marker: { color: ['#64748b', '#16a34a'], size: 11 } });
                    if (v.kind === 'qaxis') traces.push({ x: [20], y: [0], mode: 'markers', name: 'Meets the quantity axis ⇒ Es < 1', marker: { color: '#dc2626', size: 10, symbol: 'diamond' } });
                    if (v.kind === 'paxis') traces.push({ x: [0], y: [10], mode: 'markers', name: 'Meets the price axis ⇒ Es > 1', marker: { color: '#dc2626', size: 10, symbol: 'diamond' } });
                    if (v.kind === 'origin') traces.push({ x: [0], y: [0], mode: 'markers', name: 'Passes through the origin ⇒ Es = 1', marker: { color: '#dc2626', size: 10, symbol: 'diamond' } });
                } else if (v.kind === 'vertical') {
                    traces.push({ x: [60], y: [P0], mode: 'markers', name: 'Same quantity at every price', marker: { color: '#64748b', size: 11 } });
                } else {
                    traces.push({ x: [60], y: [P0], mode: 'markers', name: 'Any quantity at this price', marker: { color: '#64748b', size: 11 } });
                }
                const insights = {
                    qaxis: 'This line meets the quantity axis, so the starting quantity is large compared with the price. A given % rise in price brings a smaller % rise in quantity: Es is below 1 at every point.',
                    origin: 'A straight line through the origin has Es = 1 at EVERY point, however far you move along it: Q is always in the same proportion to P, so %ΔQ = %ΔP.',
                    paxis: 'This line meets the price axis, so quantity starts small. The same ₹ rise adds a big % to quantity: Es is above 1 at every point.',
                    vertical: 'The supply curve is vertical: whatever the price, the quantity supplied is the same, so %ΔQ = 0 and Es = 0 (for example a fixed stock of perishable fish already landed on the beach).',
                    horizontal: 'The supply curve is horizontal: at this price firms supply any quantity, at a lower price nothing. A tiny price change causes an unlimited change in quantity, so Es = ∞.'
                };
                return {
                    traces,
                    layout: { xaxis: { title: 'Quantity supplied', range: [0, 170] }, yaxis: { title: 'Price (₹)', range: [0, 70] } },
                    metrics: { Es, pctQ, pctP, EsInfinite: infinite, verdictKey, kind: v.kind },
                    readings: `<div class="reading-row"><span>Quantity supplied before → after</span><b>${v.kind === 'horizontal' ? 'any → any' : `${fmt(Q0, 0)} → ${fmt(Q1, 0)}`}</b></div>
                               <div class="reading-row"><span>% change in price</span><b>${v.kind === 'horizontal' ? 'tiny' : same ? '0%' : fmt(pctP, 1) + '%'}</b></div>
                               <div class="reading-row"><span>% change in quantity supplied</span><b>${v.kind === 'horizontal' ? 'unlimited' : same ? '0%' : fmt(pctQ, 1) + '%'}</b></div>
                               <div class="reading-row"><span>Price elasticity of supply (percentage method)</span><b>${infinite ? '∞' : v.kind === 'vertical' ? '0' : same ? 'Not defined' : fmt(Es, 2)}</b></div>
                               <div class="reading-row"><span>Verdict</span><b>${verdict}</b></div>
                               <div class="reading-row insight-row">💡 ${same && v.kind !== 'horizontal' && v.kind !== 'vertical' ? 'The price did not change, so %ΔP = 0 and dividing by it is not defined. Choose a different new price.' : insights[v.kind]}</div>`
                };
            },
            practice: [
                { prompt: 'Choose the line cutting the quantity axis and change the price from ₹20 to ₹30. What is Es, and is supply elastic?', hint: 'Q rises from 60 to 80 (+33.3%) while P rises 50%, so Es = 0.67 — inelastic, as the shape of the line (meeting the quantity axis) predicts.' },
                { prompt: 'Now choose the line through the origin and try several different price changes. What do you notice?', hint: 'Es = 1 every time, because Q is always proportional to P on a line through the origin.' },
                { prompt: 'Choose the line cutting the price axis, ₹20 → ₹30. Compare with the first line.', hint: 'Q rises from 20 to 40 (+100%) for a 50% rise in price: Es = 2, elastic. Same slope as the first line, but a different elasticity — only where it meets the axes changed.' }
            ],
            challenge: {
                prompt: 'Find a price change on a straight-line supply curve where supply is elastic (Es > 1).',
                check(state, metrics) { return metrics && metrics.verdictKey === 'elastic'; }
            }
        }
        ,{
            // Taxonomy §9.E "Market supply" had no lab (market demand did). Same
            // horizontal-summation idea as micro-market-demand, on the supply side.
            id: 'micro-market-supply',
            module: 'micro',
            title: 'Individual and Market Supply Schedules',
            desc: "Type each firm's supply schedule — the lab adds them sideways into the market supply schedule and curve.",
            class: 'XI', part: 'B', unit: 6, unitTitle: 'Producer Behaviour and Supply', topicLabel: 'Individual & Market Supply',
            syllabusIds: ['XI-B-U6-SUPPLY'],
            mode: 'datalab',
            concept: '<p>An <b>individual supply schedule</b> lists how much ONE firm would supply at each price. The <b>market supply schedule</b> lists how much ALL the firms together would supply at each price, so it is found by adding the firms\' quantities <b>at the same price</b>.</p><p>On a graph this is a <b>horizontal summation</b>: at each price, go across and add the quantities. Never add the prices at a given quantity. The market supply curve lies to the right of every individual curve and is flatter, and it bends (kinks) at each price where another firm starts supplying. Because it adds up firms, the <b>number of firms</b> is a determinant of market supply — more firms shift the market curve to the right.</p>',
            formulas: ['Market supply at a price: Qs(market) = QsA + QsB + QsC', 'Add quantities at the SAME price (horizontal summation) — never add prices', 'Law of supply: as the price rises, quantity supplied rises (other things remaining constant)'],
            dataLab: {
                columns: [
                    { id: 'price', label: 'Price (₹ per unit)', type: 'number', step: 1, min: 0, default: 5 },
                    { id: 'qa', label: 'Firm A — Qs (units)', type: 'number', step: 1, min: 0, default: 0 },
                    { id: 'qb', label: 'Firm B — Qs (units)', type: 'number', step: 1, min: 0, default: 0 },
                    { id: 'qc', label: 'Firm C — Qs (units)', type: 'number', step: 1, min: 0, default: 0 }
                ],
                minRows: 3,
                maxRows: 12,
                // A: Qs = P − 2, B: Qs = 1.5(P − 4), C: Qs = P − 6. Each supplies
                // nothing at or below its own lowest price (₹2, ₹4, ₹6), so the
                // market curve starts at ₹4 (A) and kinks at ₹6 (B joins) and ₹8 (C joins).
                defaultRows: [
                    { price: 2, qa: 0, qb: 0, qc: 0 },
                    { price: 4, qa: 2, qb: 0, qc: 0 },
                    { price: 6, qa: 4, qb: 3, qc: 0 },
                    { price: 8, qa: 6, qb: 6, qc: 2 },
                    { price: 10, qa: 8, qb: 9, qc: 4 },
                    { price: 12, qa: 10, qb: 12, qc: 6 }
                ],
                calculate(rows) {
                    const FIRMS = [{ id: 'qa', name: 'Firm A', color: '#2563eb' }, { id: 'qb', name: 'Firm B', color: '#16a34a' }, { id: 'qc', name: 'Firm C', color: '#f59e0b' }];
                    const num = n => (Number.isInteger(n) ? String(n) : fmt(n, 1));
                    const market = rows.map(r => r.qa + r.qb + r.qc);
                    // Read from the lowest price up, as a supply schedule is usually written.
                    const order = rows.map((r, i) => i).sort((i, j) => rows[i].price - rows[j].price);
                    const prices = order.map(i => rows[i].price);
                    const dupPrices = prices.filter((p, k) => k > 0 && p === prices[k - 1]);
                    // Law of supply, firm by firm: across two different prices, the
                    // higher price must not bring a LOWER quantity.
                    const breaks = FIRMS.filter(f => order.some((i, k) => k > 0 && rows[i].price > rows[order[k - 1]].price && rows[i][f.id] < rows[order[k - 1]][f.id]));
                    const lawOfSupply = breaks.length === 0;
                    const active = i => FIRMS.filter(f => rows[i][f.id] > 0).length;
                    // A kink is where ANOTHER firm joins a market that is already
                    // supplying: it supplies 0 at the lower price and > 0 at the next
                    // higher one while the others already supply. A firm joining an
                    // empty market is where the market curve starts, not a kink.
                    const kinks = [];
                    for (let k = 1; k < order.length; k++) {
                        const loRow = rows[order[k - 1]], hiRow = rows[order[k]];
                        if (hiRow.price === loRow.price || market[order[k - 1]] <= 0) continue;
                        const joiners = FIRMS.filter(f => loRow[f.id] <= 0 && hiRow[f.id] > 0);
                        if (joiners.length) kinks.push({ low: loRow.price, high: hiRow.price, who: joiners.map(f => f.name) });
                    }
                    const bottom = order[0], top = order[order.length - 1];
                    const mid = order[Math.floor(order.length / 2)];
                    const midSum = `${FIRMS.map(f => num(rows[mid][f.id])).join(' + ')} = ${num(market[mid])}`;

                    const traces = FIRMS.filter(f => rows.some(r => r[f.id] > 0)).map(f => ({
                        x: order.map(i => rows[i][f.id]), y: prices, mode: 'lines+markers', name: `${f.name} (SS)`,
                        line: { color: f.color, width: 2 }, marker: { color: f.color, size: 7 }
                    }));
                    traces.push({
                        x: order.map(i => market[i]), y: prices, mode: 'lines+markers', name: 'Market supply (sum)',
                        line: { color: '#7c3aed', width: 4 }, marker: { color: '#7c3aed', size: 9 }
                    });
                    traces.push({
                        x: [0, market[mid]], y: [rows[mid].price, rows[mid].price], mode: 'lines', name: `Price ₹${num(rows[mid].price)}: ${midSum} units`,
                        line: { color: '#94a3b8', width: 2, dash: 'dot' }
                    });

                    const stats = order.map(i => ({ label: `Market Qs at ₹${num(rows[i].price)}`, value: `${FIRMS.map(f => num(rows[i][f.id])).join(' + ')} = ${num(market[i])}` }));
                    stats.push({ label: 'Law of supply', value: lawOfSupply ? 'Holds for every firm' : `Broken by ${breaks.map(f => f.name).join(', ')}` });

                    let interpretation = `Market supply adds what every firm supplies at the SAME price — a horizontal summation. Price ₹${num(rows[mid].price)} → ${midSum} units. `;
                    interpretation += 'The market curve lies to the right of every firm\'s curve and is flatter, because a rise in price adds the extra output of all the firms together.';
                    kinks.forEach(b => { interpretation += ` Kink between ₹${num(b.low)} and ₹${num(b.high)} (${b.who.join(', ')} ${b.who.length > 1 ? 'start' : 'starts'} supplying).`; });
                    if (!lawOfSupply) interpretation += ` Check ${breaks.map(f => f.name).join(', ')}: a higher price brings a lower quantity in that schedule, which breaks the law of supply.`;
                    if (dupPrices.length) interpretation += ` The price ₹${num(dupPrices[0])} appears twice — each price should appear only once in a supply schedule.`;

                    return {
                        traces,
                        layout: { xaxis: { title: 'Quantity supplied (units)', rangemode: 'tozero' }, yaxis: { title: 'Price (₹ per unit)', rangemode: 'tozero' } },
                        stats,
                        interpretation,
                        metrics: { market, lawOfSupply, marketAtMax: market[top], marketAtMin: market[bottom], sellersAtMax: active(top), kinkBands: kinks.flatMap(b => [b.low, b.high]) }
                    };
                }
            },
            practice: [
                { prompt: 'At ₹10, read each firm\'s quantity and add them. Does your total match the market schedule?', hint: '8 + 9 + 4 = 21 units. Market supply adds quantities at the same price — a horizontal summation.' },
                { prompt: 'Set every quantity of Firm C to 0 (C leaves the market). What happens to the market supply curve?', hint: 'It shifts LEFT: at every price the market supplies less. The number of firms is a determinant of market supply, not of any one firm\'s supply.' },
                { prompt: 'Why does the market curve bend between ₹6 and ₹8 in the sample data?', hint: 'Firm C supplies nothing at ₹6 or less and starts supplying above ₹6. From there on, a price rise adds C\'s output too, so the market curve becomes flatter.' },
                { prompt: 'Check the app by hand in Google Sheets or Excel: prices in column A, the three firms in B to D. What formula gives the market quantity in E2?', hint: '=SUM(B2:D2) (or =B2+C2+D2), then fill it down. Column E should match "Market Qs" for every price.' }
            ],
            challenge: {
                prompt: 'Edit the schedules so the market supplies at least 40 units at the highest price, while the law of supply still holds for every firm.',
                check(state, metrics) { return !!metrics && metrics.marketAtMax >= 40 && metrics.lawOfSupply === true; }
            }
        }
        ,{
            id: 'micro-revenue-curves',
            metricLabels: { TR: 'Total Revenue', AR: 'Average Revenue', MR: 'Marginal Revenue' },
            module: 'micro',
            title: 'Revenue Curves: How TR, AR and MR Are Related',
            desc: 'Move along the output axis and watch TR rise, peak and fall as MR falls through zero — for a price-taker and for a firm facing a downward-sloping AR.',
            class: 'XI', part: 'B', unit: 6, unitTitle: 'Producer Behaviour and Supply', topicLabel: 'Revenue: TR, AR, MR Relationships',
            syllabusIds: ['XI-B-U6-REVENUE'],
            mode: 'simulator',
            concept: '<p><b>Total Revenue (TR) = Price × Quantity</b>. <b>Average Revenue (AR) = TR ÷ Q</b>, which is always the price. <b>Marginal Revenue (MR) = ΔTR ÷ ΔQ</b>, the extra revenue from one more unit — the slope of the TR curve.</p><p>If the firm is a <b>price-taker</b> (perfect competition) every unit sells at the same price, so <b>AR = MR = Price</b> and TR is a straight line through the origin. If the firm must <b>cut the price to sell more</b>, AR slopes down and MR lies <b>below</b> AR, falling twice as fast. Then TR <b>rises while MR &gt; 0</b>, is at its <b>maximum where MR = 0</b>, and <b>falls once MR &lt; 0</b>.</p>',
            formulas: ['TR = P × Q', 'AR = TR / Q = Price', 'MR = ΔTR / ΔQ (slope of TR)', 'Price-taker: AR = MR = P, TR a straight line through the origin', 'Downward-sloping AR: MR < AR; TR rises while MR > 0, is maximum at MR = 0, falls when MR < 0', 'Here AR = 100 − 5Q, so TR = 100Q − 5Q² and MR = 100 − 10Q'],
            controls: [
                { id: 'market', label: 'Firm faces', type: 'select', value: 'down', options: [
                    { value: 'perfect', label: 'A constant price (price-taker)' },
                    { value: 'down', label: 'A downward-sloping AR curve' }
                ] },
                { id: 'q', label: 'Output sold (Q)', min: 1, max: 19, step: 1, value: 6, unit: '' },
                { id: 'price', label: 'Market price (₹)', min: 20, max: 100, step: 10, value: 60, unit: '', showWhen: { id: 'market', equals: 'perfect' } }
            ],
            compute(v) {
                const perfect = v.market === 'perfect', Q = v.q;
                const arOf = q => perfect ? v.price : 100 - 5 * q;
                const mrOf = q => perfect ? v.price : 100 - 10 * q;
                const trOf = q => q * arOf(q);
                const qs = range(21).map(i => i);
                const AR = arOf(Q), MR = mrOf(Q), TR = trOf(Q);
                const trMax = perfect ? v.price * 20 * 1.05 : 540;
                const effect = perfect ? 'MR = Price: TR rises at a constant rate' : MR > 0 ? 'MR > 0: TR rises (at a falling rate)' : MR === 0 ? 'MR = 0: TR is at its maximum' : 'MR < 0: TR falls';
                return {
                    traces: [
                        { x: qs, y: qs.map(arOf), mode: 'lines', name: 'Average Revenue (AR = price)', line: { color: '#2563eb', width: 3 } },
                        { x: qs, y: qs.map(mrOf), mode: 'lines', name: 'Marginal Revenue (MR)', line: { color: '#10b981', width: 3, dash: perfect ? 'dot' : 'solid' } },
                        { x: [0, 20], y: [0, 0], mode: 'lines', name: 'Zero', line: { color: '#9ca3af', dash: 'dot' }, showlegend: false },
                        { x: qs, y: qs.map(trOf), mode: 'lines', name: 'Total Revenue (TR, right axis)', yaxis: 'y2', line: { color: '#7c3aed', width: 2.5, dash: 'dot' } },
                        { x: [Q], y: [TR], mode: 'markers', name: 'Current TR', yaxis: 'y2', marker: { color: '#7c3aed', size: 10, symbol: 'diamond' } },
                        { x: [Q], y: [AR], mode: 'markers', name: 'Current AR', marker: { color: '#2563eb', size: 9 } },
                        { x: [Q], y: [MR], mode: 'markers', name: 'Current MR', marker: { color: '#10b981', size: 9 } }
                    ],
                    layout: { xaxis: { title: 'Output (Q)', range: [0, 20] }, yaxis: { title: 'AR and MR (₹ per unit)', range: [-110, 110] }, yaxis2: { title: 'Total Revenue (₹)', overlaying: 'y', side: 'right', range: [0, trMax] } },
                    metrics: { TR, AR, MR, perfect },
                    readings: `<div class="reading-row"><span>Total Revenue (TR = P × Q)</span><b>₹${fmt(TR, 0)}</b></div>
                               <div class="reading-row"><span>Average Revenue (AR = TR ÷ Q)</span><b>₹${fmt(AR, 1)}</b></div>
                               <div class="reading-row"><span>Marginal Revenue (slope of TR)</span><b>₹${fmt(MR, 1)}</b></div>
                               <div class="reading-row"><span>What one more unit does to TR</span><b>${effect}</b></div>
                               <div class="reading-row insight-row">💡 ${perfect ? 'A price-taker sells every unit at the same price, so AR and MR are the same horizontal line and TR is a straight line through the origin.' : 'To sell one more unit the firm must lower the price on ALL units, so MR is below AR and falls twice as fast. TR peaks at Q = 10 where MR = 0 and then falls.'}</div>`
                };
            },
            practice: [
                { prompt: 'Choose the downward-sloping AR curve and move Output from 1 to 19. Where is TR at its maximum, and what is MR there?', hint: 'At Q = 10, TR = ₹500, and MR = 0. Before that MR > 0 and TR rises; after it MR < 0 and TR falls.' },
                { prompt: 'Switch to a price-taker and change the price. What happens to AR, MR and TR?', hint: 'AR = MR = the price at every output, and TR is a straight line through the origin — it never has a maximum.' },
                { prompt: 'With the downward-sloping AR, compare MR with AR at Q = 4.', hint: 'AR = ₹80 but MR = ₹60: MR is below AR, because lowering the price to sell the 4th unit loses revenue on the first three as well.' }
            ],
            challenge: {
                prompt: 'Find the output where Total Revenue is at its maximum on the downward-sloping AR curve.',
                check(state, metrics) { return !!metrics && metrics.perfect === false && metrics.MR === 0; }
            }
        }
        ,{
            id: 'micro-pc-features',
            module: 'micro',
            title: 'Perfect Competition: Meaning and Features',
            desc: 'Match real situations to the feature of perfect competition they show — or the feature that is missing.',
            class: 'XI', part: 'B', unit: 7, unitTitle: 'Perfect Competition — Price Determination and Simple Applications', topicLabel: 'Perfect Competition: Meaning & Features',
            syllabusIds: ['XI-B-U7-PERFECT-COMP'],
            mode: 'explorer',
            concept: '<p><b>Perfect competition</b> is a market in which many small firms sell an identical product to many small buyers. Each firm is a <b>price-taker</b>: the price is set by the whole market (demand and supply together), and the firm can sell as much as it likes at that price but nothing at a higher one.</p><p>The features that make this happen: <b>(1) a large number of buyers and sellers</b>, so none can influence the price; <b>(2) homogeneous (identical) products</b>, so buyers do not prefer any seller; <b>(3) free entry and exit</b> of firms; and <b>(4) perfect knowledge</b> of prices and quality on both sides. With these, the firm\'s demand curve is a horizontal line at the market price (AR = MR = Price). See the <b>Price-Taker</b> lab for why one firm cannot move the market price.</p>',
            formulas: ['Price is set by market demand and supply, not by one firm', 'Firm\'s demand curve: horizontal at the market price (perfectly elastic)', 'AR = MR = Price for a price-taking firm'],
            explorer: {
                type: 'cards',
                cards: [
                    { prompt: '"A wheat mandi has thousands of farmers. No single farmer\'s output is big enough to move the market price." Which feature of perfect competition is at work?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 0, explain: 'Many buyers and sellers — each one is so small a part of the market that none can influence the price; every firm is a price-taker.' },
                    { prompt: '"Wheat of a given grade from any farmer is a perfect substitute for wheat from any other, so buyers do not care whom they buy from." Which feature is this?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 1, explain: 'Identical (homogeneous) products — no brand or quality difference, so a seller who asks even slightly more loses every buyer.' },
                    { prompt: '"A new farmer can start growing wheat next season, and a loss-making farmer can quit, with no legal barrier either way." Which feature is this?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 2, explain: 'Free entry and exit — profits attract new firms and losses push firms out, so abnormal profits cannot last in the long run.' },
                    { prompt: '"Every buyer and seller knows the going price, so nobody pays or charges more than others." Which feature is this?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 3, explain: 'Perfect information — everyone knows prices and quality, so the market has a single price.' },
                    { prompt: '"A toothpaste maker advertises that her brand is special, and some buyers pay more for it." Which feature of perfect competition is MISSING?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 1, explain: 'Identical products are missing — a differentiated product gives the seller some power over price.' },
                    { prompt: '"A licence is needed to open a pharmacy in a town and only five licences are ever issued." Which feature is MISSING?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 2, explain: 'Free entry and exit is missing — a legal barrier keeps new firms out, so existing firms can keep abnormal profits.' },
                    { prompt: '"Shoppers do not know the prices in other shops, so one shop charges more than its rivals and still sells." Which feature is MISSING?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 3, explain: 'Perfect information is missing — buyers who do not know cheaper prices let a seller charge more.' },
                    { prompt: '"Only three firms supply cement and each can change the price by changing its own output." Which feature is MISSING?', options: ['Many buyers and sellers', 'Identical (homogeneous) products', 'Free entry and exit', 'Perfect information'], correctIndex: 0, explain: 'Many buyers and sellers is missing — with few sellers each has market power, so firms are not price-takers.' }
                ]
            },
            practice: [
                { prompt: 'Think of a market near you (vegetables, wheat, loose milk). Which of the four features does it have, and which is the weakest?', hint: 'Loose vegetables come close on many sellers and identical goods, but information and branding are weaker. Few real markets are perfectly competitive; it is the benchmark.' }
            ]
        }
        ,{
            id: 'micro-price-taker',
            metricLabels: { P: 'Market price', Q: 'Market quantity', firmQ: "One firm's output", priceEffect: 'Price fall if this firm doubles output', priceEffectPct: 'Price fall (% of market price)', sold: 'Units sold', revenue: 'Revenue at the asked price', revenueMkt: 'Revenue at the market price' },
            module: 'micro',
            title: 'Why a Firm in Perfect Competition Is a Price-Taker',
            desc: 'Market demand and supply fix the price. Then see why one firm among many cannot move it — and why asking even a little more sells nothing.',
            class: 'XI', part: 'B', unit: 7, unitTitle: 'Perfect Competition — Price Determination and Simple Applications', topicLabel: 'Price-Taking Firms',
            syllabusIds: ['XI-B-U7-PERFECT-COMP'],
            mode: 'simulator',
            concept: '<p>In perfect competition the price comes from the <b>market</b>: it is where market demand meets market supply. A single firm is only one of N similar firms, so its output is only a small share (about 1/N) of the market quantity.</p><p>If one firm <b>doubles its output</b>, the market supply curve shifts right by only that firm\'s extra output, and the price falls by a tiny amount — smaller and smaller as N grows. The firm therefore treats the price as given. And because products are identical and buyers are well informed, a firm that asks <b>more than the market price sells nothing</b>, while it has no reason to ask less. So the firm\'s own demand curve is a <b>horizontal line at the market price</b>: perfectly elastic, AR = MR = Price.</p>',
            formulas: ['Market equilibrium: Qd = Qs fixes the price', 'Output of one firm ≈ Q* / N', 'Effect on price if one firm adds Δ units: ΔP = (b·d / (b + d)) × Δ  (b, d = slopes of demand and supply)', 'Firm\'s demand curve: horizontal at the market price (AR = MR = P)', 'Demand: P = 100 − 1.2Q + demand shift · Supply: P = 20 + 0.8Q + supply shift'],
            controls: [
                { id: 'view', label: 'View', type: 'select', value: 'market', options: [
                    { value: 'market', label: 'The whole market' },
                    { value: 'firm', label: 'One firm in the market' }
                ] },
                { id: 'n', label: 'Number of firms in the market (N)', min: 10, max: 1000, step: 10, value: 100, unit: '' },
                { id: 'dShift', label: 'Demand shift', min: -20, max: 20, step: 5, value: 0, unit: '', showWhen: { id: 'view', equals: 'market' } },
                { id: 'sShift', label: 'Supply shift (+ = supply falls)', min: -20, max: 20, step: 5, value: 0, unit: '', showWhen: { id: 'view', equals: 'market' } },
                { id: 'ask', label: 'Price the firm asks, % above (+) or below (−) the market price', min: -30, max: 30, step: 10, value: 0, unit: '%', showWhen: { id: 'view', equals: 'firm' } }
            ],
            compute(v) {
                const b = 1.2, d = 0.8;
                const a = 100 + v.dShift, c = 20 + v.sShift;
                const { Q, P } = lineIntersect(a, b, c, d);
                const N = v.n, firmQ = Q / N;
                const priceEffect = (b * d / (b + d)) * firmQ;           // fall in price if this firm adds as much again
                const priceEffectPct = priceEffect / P * 100;
                const qs = range(81);
                if (v.view === 'firm') {
                    const askPrice = P * (1 + v.ask / 100);
                    const sold = v.ask > 0 ? 0 : firmQ;
                    const revenue = askPrice * sold, revenueMkt = P * firmQ;
                    const xMax = Math.max(firmQ * 3, 1);
                    const verdict = v.ask > 0 ? 'Asks more than the market price: sells nothing' : v.ask < 0 ? 'Asks less: sells the same output but earns less' : 'Asks the market price: sells all its output';
                    return {
                        traces: [
                            { x: [0, xMax], y: [P, P], mode: 'lines', name: "Firm's demand curve (horizontal at the market price)", line: { color: '#2563eb', width: 3 } },
                            { x: [firmQ], y: [P], mode: 'markers', name: "Firm's output at the market price", marker: { color: '#10b981', size: 11 } },
                            { x: [v.ask > 0 ? 0 : firmQ], y: [askPrice], mode: 'markers', name: v.ask > 0 ? 'Price asked: no buyers' : v.ask < 0 ? 'Price asked: below the market price' : 'Price asked = market price', marker: { color: '#ef4444', size: 10, symbol: 'diamond' } }
                        ],
                        layout: { xaxis: { title: "Firm's output (units)", range: [0, xMax] }, yaxis: { title: 'Price (₹)', range: [0, Math.max(P, askPrice) * 1.3] } },
                        metrics: { P, Q, firmQ, priceEffect, priceEffectPct, sold, revenue, revenueMkt, view: 'firm' },
                        readings: `<div class="reading-row"><span>Market price (set by the market)</span><b>₹${fmt(P)}</b></div>
                                   <div class="reading-row"><span>Firm's output (1/N of the market)</span><b>${fmt(firmQ, 2)} units</b></div>
                                   <div class="reading-row"><span>Price the firm asks</span><b>₹${fmt(askPrice)}</b></div>
                                   <div class="reading-row"><span>Units it sells</span><b>${fmt(sold, 2)}</b></div>
                                   <div class="reading-row"><span>Revenue at this price / at the market price</span><b>₹${fmt(revenue)} / ₹${fmt(revenueMkt)}</b></div>
                                   <div class="reading-row"><span>What happens</span><b>${verdict}</b></div>
                                   <div class="reading-row insight-row">💡 The firm's demand curve is horizontal at the market price: it can sell all it wants there, and nothing at a higher price because buyers can get an identical product elsewhere. It would gain nothing by asking less. So it is a price-taker.</div>`
                    };
                }
                return {
                    traces: [
                        { x: qs, y: qs.map(q => a - b * q), mode: 'lines', name: 'Market demand', line: { color: '#2563eb', width: 3 } },
                        { x: qs, y: qs.map(q => c + d * q), mode: 'lines', name: 'Market supply', line: { color: '#f59e0b', width: 3 } },
                        { x: qs, y: qs.map(q => c + d * (q - firmQ)), mode: 'lines', name: 'Supply if one firm doubles its output', line: { color: '#10b981', width: 2, dash: 'dot' } },
                        { x: [Q], y: [P], mode: 'markers', name: 'Market equilibrium', marker: { color: '#ef4444', size: 11 } }
                    ],
                    layout: { xaxis: { title: 'Market quantity', range: [0, 80] }, yaxis: { title: 'Price (₹)', range: [0, 160] } },
                    metrics: { P, Q, firmQ, priceEffect, priceEffectPct, view: 'market' },
                    readings: `<div class="reading-row"><span>Equilibrium price</span><b>₹${fmt(P)}</b></div>
                               <div class="reading-row"><span>Equilibrium quantity</span><b>${fmt(Q)} units</b></div>
                               <div class="reading-row"><span>One firm's output (1/N of the market)</span><b>${fmt(firmQ, 2)} units</b></div>
                               <div class="reading-row"><span>Price fall if this firm doubles its output</span><b>₹${fmt(priceEffect, 2)} (${fmt(priceEffectPct, 2)}% of the price)</b></div>
                               <div class="reading-row insight-row">💡 ${priceEffectPct < 0.5 ? 'The change is negligible, so the firm treats the market price as given — it is a price-taker.' : priceEffectPct < 3 ? 'The effect is small but noticeable. With more firms it would shrink to almost nothing.' : 'With so few firms, one firm\'s output visibly moves the price: it is NOT a price-taker. Raise the number of firms.'} Move N up and watch the green dotted curve merge into the supply curve.</div>`
                };
            },
            practice: [
                { prompt: 'In the market view set N = 10, then N = 1000. What happens to the price fall if one firm doubles its output?', hint: 'It falls in proportion to 1/N: from about 3.7% of the price to about 0.04%. With many firms no single firm can move the price.' },
                { prompt: 'Switch to the firm view and set the asking price 10% above the market price. How many units does the firm sell?', hint: 'None: products are identical and buyers are informed, so every buyer goes to a rival at the market price.' },
                { prompt: 'In the firm view ask 10% below the market price. Does the firm gain?', hint: 'No: it sells no more than before (it can already sell all it wants at the market price) and earns less on every unit.' }
            ],
            challenge: {
                prompt: 'Find a number of firms for which one firm doubling its output moves the price by less than 0.1%.',
                check(state, metrics) { return !!metrics && metrics.view === 'market' && metrics.priceEffectPct < 0.1; }
            }
        }
    );
}
