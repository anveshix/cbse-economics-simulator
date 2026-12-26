// Class XII · Part A — Introductory Macroeconomics: Data Lab / Concept
// Explorer content that was completely missing before this integration
// pass (Unit 1 Methods of Calculating National Income & Basic Concepts,
// Unit 3 Propensity to Consume & Save). See CLAUDE.md for the data
// contract.

if (typeof SIMS !== 'undefined') {
    SIMS.push(
        {
            id: 'macro-national-income-methods',
            module: 'macro',
            title: 'National Income: Value Added, Income & Expenditure Methods',
            desc: 'Enter each firm\'s output, intermediate consumption and factor payments — see GDP computed by the Value Added and Income methods, and verify they agree.',
            class: 'XII', part: 'A', unit: 1, unitTitle: 'National Income and Related Aggregates', topicLabel: 'Methods of Calculating National Income',
            syllabusIds: ['XII-A-U1-METHODS', 'XII-A-U1-AGGREGATES'],
            mode: 'datalab',
            // "Picture story": explainers/national-income.html, built from
            // tools/explainers/sheets/national-income.js (the default rows below).
            explainer: 'national-income',
            concept: '<p>National income can be measured three ways, and — measured correctly — all three give the <b>same total</b>, because they trace the same flow of production, income and spending around the economy. The <b>Value Added Method</b> sums each firm\'s Value of Output minus what it bought from other firms (Intermediate Consumption), avoiding double-counting. Value added at market price still contains <b>depreciation</b> and <b>net indirect taxes (NIT)</b>. The <b>Income Method</b> first sums the factor incomes (Wages + Rent + Interest + Profit), which give <b>NDP at factor cost</b> (domestic income), and then adds depreciation and NIT to reach the same <b>GDP at market price</b>. Profit is what is left over, so the two totals are <i>guaranteed</i> to agree. The <b>Expenditure Method</b> (C + I + G + X−M) reaches the same total from the spending side, but its data (spending by households, firms, government and the rest of the world) is not per-firm — so it has its own lab, <b>National Income Aggregates</b>, where you enter those items and build GDP, GNP, NDP and NNP.</p>',
            formulas: ['Value Added Method: GDP = Σ (Value of Output − Intermediate Consumption)', 'Income Method: NDP at factor cost = Σ (Wages + Rent + Interest + Profit)', 'GDP at market price = NDP at factor cost + Depreciation + NIT', 'Profit (residual) = Value Added − Depreciation − NIT − Wages − Rent − Interest', 'Expenditure Method (see the Aggregates lab): GDP = C + I + G + (X − M)'],
            dataLab: {
                columns: [
                    { id: 'firm', label: 'Firm / Sector', type: 'text', default: 'Firm' },
                    { id: 'output', label: 'Value of Output', type: 'number', step: 5, min: 0, default: 100 },
                    { id: 'ic', label: 'Intermediate Consumption', type: 'number', step: 5, min: 0, default: 40 },
                    { id: 'wages', label: 'Wages Paid', type: 'number', step: 5, min: 0, default: 30 },
                    { id: 'rent', label: 'Rent Paid', type: 'number', step: 5, min: 0, default: 5 },
                    { id: 'interest', label: 'Interest Paid', type: 'number', step: 5, min: 0, default: 5 },
                    { id: 'dep', label: 'Depreciation', type: 'number', step: 5, min: 0, default: 0 },
                    { id: 'nit', label: 'Net Indirect Taxes', type: 'number', step: 5, default: 0 }
                ],
                minRows: 2,
                maxRows: 8,
                addRowDefault: { firm: 'New Firm', output: 100, ic: 40, wages: 30, rent: 5, interest: 5, dep: 0, nit: 0 },
                defaultRows: [
                    { firm: 'Farmer (wheat)', output: 100, ic: 0, wages: 20, rent: 10, interest: 5, dep: 0, nit: 0 },
                    { firm: 'Flour Mill', output: 160, ic: 100, wages: 25, rent: 5, interest: 5, dep: 0, nit: 0 },
                    { firm: 'Bakery', output: 260, ic: 160, wages: 40, rent: 10, interest: 10, dep: 0, nit: 0 }
                ],
                calculate(rows) {
                    let GDP_VA = 0, totalWages = 0, totalRent = 0, totalInterest = 0, totalProfit = 0, totalDep = 0, totalNit = 0;
                    rows.forEach(r => {
                        const valueAdded = r.output - r.ic;
                        const dep = r.dep || 0, nit = r.nit || 0;
                        const profit = valueAdded - dep - nit - r.wages - r.rent - r.interest;
                        totalDep += dep; totalNit += nit;
                        GDP_VA += valueAdded;
                        totalWages += r.wages; totalRent += r.rent; totalInterest += r.interest; totalProfit += profit;
                    });
                    // Factor incomes give domestic income; depreciation and NIT take it to GDP at market price.
                    const NDP_FC = totalWages + totalRent + totalInterest + totalProfit;
                    const GDP_Income = NDP_FC + totalDep + totalNit;
        
                    return {
                        traces: [
                            { x: ['Value Added Method', 'Income Method'], y: [GDP_VA, GDP_Income], type: 'bar', marker: { color: ['#2563eb', '#10b981'] } }
                        ],
                        layout: { xaxis: { title: 'Method' }, yaxis: { title: 'National Income (GDP)' }, showlegend: false },
                        stats: [
                            { label: 'GDP — Value Added Method', value: fmt(GDP_VA, 0) },
                            { label: 'GDP — Income Method', value: fmt(GDP_Income, 0) },
                            { label: 'Implied Total Profit', value: fmt(totalProfit, 0) },
                            { label: 'NDP at factor cost (domestic income)', value: fmt(NDP_FC, 0) },
                            { label: 'Depreciation + NIT', value: fmt(totalDep + totalNit, 0) }
                        ],
                        metrics: { GDP_VA, GDP_Income, NDP_FC, diff: Math.abs(GDP_VA - GDP_Income) },
                        interpretation: `Value Added (₹${fmt(GDP_VA, 0)}) and Income Method (₹${fmt(GDP_Income, 0)}) match exactly — they must, because Profit is defined as whatever value-added is left after depreciation, net indirect taxes, Wages, Rent and Interest. ${totalProfit < 0 ? 'Note: implied Profit is negative for the economy as a whole — the payments you entered exceed the value added, i.e. these firms are running a collective loss.' : ''} The Expenditure Method needs spending data (C, I, G, X, M), not firm data — try it in the National Income Aggregates lab.`
                    };
                }
            },
            practice: [
                { prompt: 'Raise one firm\'s Wages without changing its Value of Output. What happens to that firm\'s implied Profit?', hint: 'It falls — Profit is a residual (Value Added − Depreciation − NIT − Wages − Rent − Interest), so paying more to labour leaves less for profit, with total GDP unchanged.' },
                { prompt: 'Enter depreciation of 10 for the Bakery. What happens to GDP at market price and to NDP at factor cost?', hint: 'GDP stays 260: depreciation is part of value added. NDP at factor cost falls from 260 to 250, because the Bakery\'s profit falls by 10.' },
                { prompt: 'Raise the Flour Mill\'s Intermediate Consumption to match its Value of Output. What happens to its Value Added?', hint: 'It falls to zero — if a firm buys as much from other firms as it sells, it has added no new value itself.' },
                { prompt: 'Check the app in Google Sheets or Excel: press ⬇ Download CSV and open the file (Firm in A, Value of Output in B, Intermediate Consumption in C, Wages in D, Rent in E, Interest in F, Depreciation in G, Net Indirect Taxes in H). Which formula gives GDP by the Value Added Method?', hint: '=SUM(B:B)-SUM(C:C). A firm\'s implied Profit is =B2-C2-D2-E2-F2-G2-H2 (fill it down); then =SUM(D:H) plus the total profit gives the same GDP by the Income Method.' }
            ],
            challenge: {
                prompt: 'Edit the data so total GDP (by either method — they always match) exceeds ₹400.',
                check(state, metrics) { return metrics && metrics.GDP_VA > 400; }
            }
        },
        {
            id: 'macro-basic-concepts',
            module: 'macro',
            title: 'Basic Macroeconomic Concepts',
            desc: 'Classify goods as consumption/capital and final/intermediate, and variables as stock/flow.',
            class: 'XII', part: 'A', unit: 1, unitTitle: 'National Income and Related Aggregates', topicLabel: 'Consumption/Capital, Final/Intermediate Goods, Stock/Flow, Depreciation',
            syllabusIds: ['XII-A-U1-BASIC-CONCEPTS'],
            mode: 'explorer',
            concept: '<p>Before computing national income, a few basic classifications need to be second-nature. Is a good bought for immediate use (a <b>consumption good</b>) or to produce other things (a <b>capital good</b>)? Is it used up within the year of production (an <b>intermediate good</b>, excluded from GDP to avoid double-counting) or does it leave the production boundary for final use (a <b>final good</b>, included in GDP)? Is a variable measured at a point in time (a <b>stock</b>) or over a period of time (a <b>flow</b>)? Classify each item below.</p>',
            formulas: ['Net Investment = Gross Investment − Depreciation', 'GDP counts only Final Goods, to avoid double-counting Intermediate Goods'],
            explorer: {
                type: 'cards',
                cards: [
                    { prompt: 'A car bought by a taxi driver to run a taxi business', options: ['Consumption Good', 'Capital Good'], correctIndex: 1, explain: 'Capital Good — it is used as a means of further production (earning fares), not consumed for its own sake.' },
                    { prompt: 'Bread bought by a household to eat', options: ['Consumption Good', 'Capital Good'], correctIndex: 0, explain: 'Consumption Good — bought for direct, final personal use.' },
                    { prompt: 'Steel bought by a car company to build cars', options: ['Final Good', 'Intermediate Good'], correctIndex: 1, explain: "Intermediate Good — it is used up within the same year to produce another good, so counting it separately would double-count it inside the car's price." },
                    { prompt: 'A car bought by a household for personal use', options: ['Final Good', 'Intermediate Good'], correctIndex: 0, explain: 'Final Good — it leaves the production boundary for end use and is counted once, in full, in GDP.' },
                    { prompt: "India's GDP for the year 2024–25", options: ['Stock', 'Flow'], correctIndex: 1, explain: 'Flow — GDP is measured over a period of time (a year), like income or investment.' },
                    { prompt: "A firm's total capital stock as on 31 March 2025", options: ['Stock', 'Flow'], correctIndex: 0, explain: 'Stock — measured at one point in time, like wealth or capital.' },
                    { prompt: 'Gross Investment minus Depreciation equals…', options: ['Net Investment', 'Total Consumption'], correctIndex: 0, explain: 'Net Investment — Depreciation is the wear-and-tear of existing capital; subtracting it from Gross Investment leaves only the genuinely new addition to capital stock.' },
                    { prompt: 'Depreciation is best described as…', options: ['Wear and tear (consumption) of fixed capital', 'A type of household consumption good'], correctIndex: 0, explain: "Depreciation is the fall in the value of fixed capital due to wear and tear and obsolescence — it's why GDP is 'Gross' and NDP is 'Net' of it." }
                ]
            },
            practice: [
                { prompt: 'Name one good that could be either a consumption good or a capital good, depending on who buys it.', hint: 'A car is the classic example — a consumption good for a household, a capital good for a taxi/delivery business.' }
            ]
        },
        {
            id: 'macro-propensity',
            module: 'macro',
            title: 'Propensity to Consume & Save (APC, MPC, APS, MPS)',
            desc: 'Enter Income/Consumption data across periods and see APC, MPC, APS, MPS and the break-even income calculated live.',
            class: 'XII', part: 'A', unit: 3, unitTitle: 'Determination of Income and Employment', topicLabel: 'Propensity to Consume & Save',
            syllabusIds: ['XII-A-U3-PROPENSITY'],
            mode: 'datalab',
            concept: '<p><b>Average Propensity to Consume (APC)</b> = Consumption / Income for a given period. <b>Marginal Propensity to Consume (MPC)</b> = the change in Consumption per extra rupee of Income — the slope of the consumption line across periods. <b>APS</b> and <b>MPS</b> are the saving-side mirror images (APC+APS=1, MPC+MPS=1). The <b>break-even income</b> is where Consumption exactly equals Income (saving is zero). Edit the Income/Consumption table for each period and every measure recalculates.</p>',
            formulas: ['APC = C / Y', 'MPC = ΔC / ΔY (fitted slope across periods)', 'APS = 1 − APC', 'MPS = 1 − MPC', 'Break-even Income: Y₀ = Autonomous Consumption / (1 − MPC)'],
            dataLab: {
                columns: [
                    { id: 'period', label: 'Period', type: 'text', default: 'Year' },
                    { id: 'y', label: 'Income (Y)', type: 'number', step: 10, min: 0, default: 100 },
                    { id: 'c', label: 'Consumption (C)', type: 'number', step: 5, min: 0, default: 100 }
                ],
                minRows: 3,
                maxRows: 10,
                addRowDefault: { period: 'Year', y: 300, c: 250 },
                defaultRows: [
                    { period: 'Year 1', y: 100, c: 110 }, { period: 'Year 2', y: 150, c: 145 },
                    { period: 'Year 3', y: 200, c: 180 }, { period: 'Year 4', y: 250, c: 215 },
                    { period: 'Year 5', y: 300, c: 250 }, { period: 'Year 6', y: 350, c: 285 }
                ],
                calculate(rows) {
                    const n = rows.length;
                    const ys = rows.map(r => r.y), cs = rows.map(r => r.c);
                    const ybar = ys.reduce((s, y) => s + y, 0) / n;
                    const cbar = cs.reduce((s, c) => s + c, 0) / n;
                    let num = 0, den = 0;
                    for (let i = 0; i < n; i++) { num += (ys[i] - ybar) * (cs[i] - cbar); den += (ys[i] - ybar) ** 2; }
                    const MPC = den === 0 ? 0 : num / den;
                    const a = cbar - MPC * ybar; // autonomous consumption (fitted intercept)
                    const MPS = 1 - MPC;
                    const lastY = ys[ys.length - 1], lastC = cs[cs.length - 1];
                    const APC = lastY > 0 ? lastC / lastY : 0;
                    const APS = 1 - APC;
                    // A single "dissave below, save above" point exists only when 0 ≤ MPC < 1 and it is not negative.
                    const b0 = 1 - MPC > 1e-9 ? a / (1 - MPC) : NaN;
                    const breakEven = b0 >= -1e-9 ? Math.max(b0, 0) : NaN;
                    const steps = rows.slice(1).map((r, i) => r.y !== rows[i].y ? fmt((r.c - rows[i].c) / (r.y - rows[i].y)) : '—').join(', ');

                    const yMax = Math.max(...ys) * 1.3;
                    const lineXs = range(21).map(i => (i / 20) * yMax);
                    return {
                        traces: [
                            { x: ys, y: cs, mode: 'markers', name: 'Data (Y, C)', marker: { color: '#2563eb', size: 9 } },
                            { x: lineXs, y: lineXs.map(y => a + MPC * y), mode: 'lines', name: 'Fitted Consumption Line', line: { color: '#10b981', width: 2 } },
                            { x: lineXs, y: lineXs, mode: 'lines', name: '45° Line (C = Y)', line: { color: '#9ca3af', dash: 'dot', width: 2 } }
                        ],
                        layout: { xaxis: { title: 'Income (Y)' }, yaxis: { title: 'Consumption (C)' } },
                        stats: [
                            { label: 'MPC (fitted slope)', value: fmt(MPC) },
                            { label: 'MPS', value: fmt(MPS) },
                            { label: 'APC (latest period)', value: fmt(APC) },
                            { label: 'APS (latest period)', value: fmt(APS) },
                            { label: 'Break-even Income', value: isFinite(breakEven) ? fmt(breakEven, 0) : '—' }
                        ],
                        metrics: { MPC, MPS, APC, APS, breakEven },
                        interpretation: `MPC + MPS = ${fmt(MPC + MPS)} (always 1, by definition). ${APC > 1 ? 'APC exceeds 1 in the latest period — the household is dissaving (spending more than its income).' : isFinite(breakEven) ? `At the break-even income of ${fmt(breakEven, 0)}, saving is exactly zero — below it households dissave, above it they save.` : 'This data gives no break-even income: that needs MPC below 1 and a consumption line starting at or above zero.'} Period by period, ΔC/ΔY: ${steps}.`
                    };
                }
            },
            practice: [
                { prompt: 'Edit one row so Consumption exceeds Income for that period. What does APS become?', hint: 'Negative — spending more than income means negative saving (dissaving) for that period.' },
                { prompt: 'Make Consumption rise in exact lockstep with Income (ΔC = ΔY every period). What does MPC become?', hint: 'MPC = 1 — every extra rupee of income is spent, none saved.' },
                { prompt: 'Check the app in Google Sheets or Excel: press ⬇ Download CSV and open the file (Period in A, Income in B, Consumption in C). Which formulas give the fitted MPC and autonomous consumption?', hint: 'MPC = =SLOPE(C:C, B:B) and autonomous consumption = =INTERCEPT(C:C, B:B) — the same straight-line fit the app uses. APC for the latest period is consumption ÷ income in the last row, e.g. =C7/B7.' }
            ],
            challenge: {
                prompt: 'Edit the data so MPC exceeds 0.9 (people save very little of each extra rupee).',
                check(state, metrics) { return metrics && metrics.MPC > 0.9; }
            }
        }
        ,{
            id: 'macro-meaning',
            module: 'macro',
            title: 'What Macroeconomics Studies (and What GDP Cannot Tell You)',
            desc: 'Sort questions into micro or macro, then test what GDP does — and does not — say about welfare.',
            class: 'XII', part: 'A', unit: 1, unitTitle: 'National Income and Related Aggregates', topicLabel: 'Macroeconomics: Meaning & Scope',
            syllabusIds: ['XII-A-U1-MACRO-MEANING', 'XII-A-U1-AGGREGATES'],
            mode: 'explorer',
            concept: '<p><b>Macroeconomics</b> studies the economy as a whole: <b>aggregates</b> such as total output (GDP), the general price level, total employment and the money supply. <b>Microeconomics</b> studies individual decisions and single markets — one consumer, one firm, one price.</p><p>GDP is the main macro measure of output, but it is <b>not a measure of welfare</b>: it ignores how income is distributed, leaves out unpaid work, does not subtract damage to health or the environment, and counts only what is produced and sold (or imputed). Use GDP together with other indicators.</p>',
            formulas: ['Macroeconomics: aggregates (total output, price level, employment)', 'Microeconomics: individual units and single markets', 'GDP ≠ welfare: ignores distribution, unpaid work and externalities'],
            explorer: {
                type: 'cards',
                cards: [
                    { prompt: 'Why did the price of onions in one city\'s mandi rise this week?', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 0, explain: 'Microeconomics — it studies one market (onions) and its price.' },
                    { prompt: 'Why has the overall price level (inflation) in India fallen this year?', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 1, explain: 'Macroeconomics — the general price level is an aggregate for the whole economy.' },
                    { prompt: 'How many units should one firm produce to maximise its profit?', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 0, explain: 'Microeconomics — it concerns the decision of an individual producer.' },
                    { prompt: 'What decides the total level of employment in the whole country?', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 1, explain: 'Macroeconomics — total employment is an economy-wide aggregate.' },
                    { prompt: 'How does a household choose between buying tea and coffee with its limited budget?', options: ['Microeconomics', 'Macroeconomics'], correctIndex: 0, explain: 'Microeconomics — the choice of an individual consumer.' },
                    { prompt: 'The total value of all final goods and services produced in India in a year is an example of…', options: ['An aggregate (macro variable)', 'An individual (micro) variable'], correctIndex: 0, explain: 'An aggregate — macroeconomics deals with such economy-wide totals (output, price level, employment).' },
                    { prompt: 'GDP per head rises 6%, but almost all the gain goes to the richest 1% of people. Does that prove that welfare rose for most people?', options: ['Yes — higher GDP always means higher welfare', 'Not necessarily — GDP ignores how income is distributed'], correctIndex: 1, explain: 'GDP is an average-type total: it says nothing about distribution, so it is an imperfect index of welfare.' },
                    { prompt: 'Which of these is left OUT of GDP?', options: ['Unpaid housework done by family members', 'Wages paid to a domestic cook'], correctIndex: 0, explain: 'Unpaid housework is not sold in a market, so it is not counted — one reason GDP can understate welfare.' },
                    { prompt: 'A factory raises output but its smoke damages the health of nearby residents. How does GDP treat the damage?', options: ['It counts the extra output and does not subtract the damage', 'It subtracts the damage automatically'], correctIndex: 0, explain: 'Negative externalities are not deducted, so GDP can rise while welfare falls.' }
                ]
            },
            practice: [
                { prompt: 'Write one question about the economy that is micro and one that is macro, about the same product (e.g. rice).', hint: 'Micro: why did the price of rice in one mandi rise? Macro: how does the overall food-price level affect national inflation?' }
            ]
        }
        ,{
            id: 'macro-aggregates',
            module: 'macro',
            title: 'National Income Aggregates: GDP, GNP, NDP, NNP',
            desc: 'Enter the expenditure items, net factor income from abroad, depreciation and net indirect taxes — and see GDP, GNP, NDP and NNP at market price and factor cost.',
            class: 'XII', part: 'A', unit: 1, unitTitle: 'National Income and Related Aggregates', topicLabel: 'National Income Aggregates',
            syllabusIds: ['XII-A-U1-AGGREGATES', 'XII-A-U1-METHODS'],
            mode: 'simulator',
            metricLabels: { gdpMP: 'GDP at market price', gnpMP: 'GNP at market price', ndpMP: 'NDP at market price', nnpMP: 'NNP at market price', gdpFC: 'GDP at factor cost', nnpFC: 'NNP at factor cost (National Income)' },
            concept: '<p>The <b>Expenditure Method</b> gives <b>GDP at market price</b> = C + I + G + (X − M), where I is <i>gross</i> investment. All the other aggregates follow by three simple steps:</p><p><b>Domestic → National:</b> add <b>net factor income from abroad (NFIA)</b>. <b>Gross → Net:</b> subtract <b>depreciation</b> (consumption of fixed capital). <b>Market price → Factor cost:</b> subtract <b>net indirect taxes (NIT = indirect taxes − subsidies)</b>.</p><p><b>National Income</b> = <b>NNP at factor cost</b>, the income actually earned by the factors of production. If subsidies exceed indirect taxes, NIT is negative and factor cost is <i>higher</i> than market price.</p>',
            formulas: ['GDP<sub>MP</sub> = C + I(gross) + G + (X − M)', 'GNP<sub>MP</sub> = GDP<sub>MP</sub> + NFIA', 'NDP<sub>MP</sub> = GDP<sub>MP</sub> − Depreciation', 'NNP<sub>MP</sub> = GNP<sub>MP</sub> − Depreciation', 'Factor cost = Market price − Net indirect taxes (NIT)', 'National Income = NNP<sub>FC</sub> = GDP<sub>MP</sub> + NFIA − Depreciation − NIT'],
            controls: [
                { id: 'c', label: 'Private final consumption (C)', min: 200, max: 1000, step: 20, value: 600, unit: '' },
                { id: 'inv', label: 'Gross investment (I)', min: 50, max: 400, step: 10, value: 200, unit: '' },
                { id: 'g', label: 'Government final consumption (G)', min: 50, max: 300, step: 10, value: 150, unit: '' },
                { id: 'x', label: 'Exports (X)', min: 20, max: 300, step: 10, value: 100, unit: '' },
                { id: 'm', label: 'Imports (M)', min: 20, max: 300, step: 10, value: 120, unit: '' },
                { id: 'nfia', label: 'Net factor income from abroad (NFIA)', min: -60, max: 60, step: 5, value: 20, unit: '' },
                { id: 'dep', label: 'Depreciation (consumption of fixed capital)', min: 0, max: 200, step: 5, value: 80, unit: '' },
                { id: 'nit', label: 'Net indirect taxes (indirect taxes − subsidies)', min: -60, max: 150, step: 5, value: 70, unit: '' }
            ],
            compute(v) {
                const gdpMP = v.c + v.inv + v.g + (v.x - v.m);
                const gnpMP = gdpMP + v.nfia;
                const ndpMP = gdpMP - v.dep;
                const nnpMP = gnpMP - v.dep;
                const gdpFC = gdpMP - v.nit;
                const nnpFC = nnpMP - v.nit;
                const names = ['GDP at market price', 'GNP at market price', 'NDP at market price', 'NNP at market price', 'GDP at factor cost', 'NNP at factor cost (National Income)'];
                const vals = [gdpMP, gnpMP, ndpMP, nnpMP, gdpFC, nnpFC];
                const nit = v.nit, nf = v.nfia;
                return {
                    traces: [
                        { x: names, y: vals, type: 'bar', name: 'Aggregates', text: vals.map(a => fmt(a, 0)), textposition: 'outside', marker: { color: ['#2563eb', '#60a5fa', '#10b981', '#34d399', '#f59e0b', '#ef4444'] } }
                    ],
                    layout: { xaxis: { title: 'Aggregate' }, yaxis: { title: 'Value (₹ crore)', range: [Math.min(0, ...vals) * 1.2, Math.max(...vals, 1) * 1.15] }, showlegend: false },
                    metrics: { gdpMP, gnpMP, ndpMP, nnpMP, gdpFC, nnpFC },
                    readings: `<div class="reading-row"><span>GDP at market price = C + I + G + (X − M)</span><b>₹${fmt(gdpMP, 0)} cr</b></div>
                               <div class="reading-row"><span>GNP at market price = GDP + NFIA</span><b>₹${fmt(gnpMP, 0)} cr</b></div>
                               <div class="reading-row"><span>NDP at market price = GDP − depreciation</span><b>₹${fmt(ndpMP, 0)} cr</b></div>
                               <div class="reading-row"><span>NNP at market price = GNP − depreciation</span><b>₹${fmt(nnpMP, 0)} cr</b></div>
                               <div class="reading-row"><span>GDP at factor cost = GDP − NIT</span><b>₹${fmt(gdpFC, 0)} cr</b></div>
                               <div class="reading-row"><span>National Income = NNP at factor cost</span><b>₹${fmt(nnpFC, 0)} cr</b></div>
                               <div class="reading-row insight-row">💡 ${nf > 0 ? 'NFIA is positive, so GNP is larger than GDP: residents earn more from abroad than foreigners earn here.' : nf < 0 ? 'NFIA is negative, so GNP is smaller than GDP: foreigners earn more here than residents earn abroad.' : 'NFIA is zero, so GNP equals GDP.'} ${v.dep > 0 ? 'Depreciation is why every "net" figure is smaller than its "gross" twin.' : 'With zero depreciation gross and net would be the same.'} ${nit > 0 ? 'Net indirect taxes are positive, so factor cost is below market price.' : nit < 0 ? 'Subsidies exceed indirect taxes, so factor cost is ABOVE market price.' : 'With zero net indirect taxes, market price and factor cost are equal.'}</div>
                               <div class="reading-row insight-row">⚠️ GDP and welfare: a larger GDP does not by itself mean people are better off — it ignores how income is shared, unpaid work and damage to health or the environment.</div>`
                };
            },
            practice: [
                { prompt: 'Set NFIA to −40. Which is larger, GDP or GNP? Why?', hint: 'GDP is larger: income earned in India by foreigners is more than income earned abroad by Indians, so GNP = GDP − 40.' },
                { prompt: 'Raise depreciation by 50. Which aggregates fall by exactly 50?', hint: 'All the net ones: NDP, NNP (market price) and NNP at factor cost. GDP and GNP (gross) do not change.' },
                { prompt: 'Set net indirect taxes to −30 (subsidies exceed indirect taxes). What happens to the factor-cost figures relative to market price?', hint: 'Factor cost becomes higher than market price: you subtract a negative number.' },
                { prompt: 'Increase imports by 40 with everything else unchanged. What happens to GDP?', hint: 'GDP falls by 40: imports are subtracted in X − M.' }
            ],
            challenge: {
                prompt: 'Find values for which National Income (NNP at factor cost) is greater than GDP at market price.',
                check(state, metrics) { return !!metrics && metrics.nnpFC > metrics.gdpMP; }
            }
        }
        ,{
            id: 'macro-real-nominal',
            module: 'macro',
            title: 'Nominal GDP, Real GDP and the GDP Deflator',
            desc: 'Enter nominal and real GDP (at base-year prices) for several years — see the GDP deflator, price rise, real growth and real GDP per person.',
            class: 'XII', part: 'A', unit: 1, unitTitle: 'National Income and Related Aggregates', topicLabel: 'Real vs Nominal GDP & Welfare',
            syllabusIds: ['XII-A-U1-AGGREGATES'],
            mode: 'datalab',
            concept: '<p><b>Nominal GDP</b> values each year\'s output at that year\'s prices, so it can rise merely because prices rose. <b>Real GDP</b> values every year\'s output at <b>base-year prices</b>, so it changes only when the quantity of output changes. The <b>GDP deflator</b> = (Nominal GDP ÷ Real GDP) × 100 measures the price level (base year = 100).</p><p>The deflator\'s change is the <b>rate of inflation</b>; the change in real GDP is real growth. <b>Real GDP per person</b> is a better yardstick of average living standards than nominal GDP — yet even it does not capture distribution or well-being, so it is only a partial welfare indicator.</p>',
            formulas: ['Real GDP = Nominal GDP ÷ Price index × 100', 'GDP Deflator = (Nominal GDP ÷ Real GDP) × 100', 'Inflation = % change in the GDP deflator', 'Real growth = % change in Real GDP', 'Real GDP per person = Real GDP ÷ Population'],
            dataLab: {
                columns: [
                    { id: 'year', label: 'Year (first row = base year)', type: 'text', default: 'Year' },
                    { id: 'nominal', label: 'Nominal GDP (₹ thousand crore)', type: 'number', step: 10, min: 10, default: 1000 },
                    { id: 'real', label: 'Real GDP at base-year prices (₹ thousand crore)', type: 'number', step: 10, min: 10, default: 1000 },
                    { id: 'pop', label: 'Population (crore)', type: 'number', step: 1, min: 1, default: 130 }
                ],
                minRows: 2,
                maxRows: 8,
                addRowDefault: { year: 'New year', nominal: 1700, real: 1280, pop: 138 },
                defaultRows: [
                    { year: '2020', nominal: 1000, real: 1000, pop: 130 },
                    { year: '2021', nominal: 1100, real: 1050, pop: 132 },
                    { year: '2022', nominal: 1250, real: 1100, pop: 134 },
                    { year: '2023', nominal: 1400, real: 1160, pop: 136 },
                    { year: '2024', nominal: 1600, real: 1220, pop: 138 }
                ],
                calculate(rows) {
                    const defl = rows.map(r => r.real > 0 ? r.nominal / r.real * 100 : 0);
                    const years = rows.map(r => r.year);
                    const n = rows.length, last = n - 1, prev = n - 2;
                    const pct = (a, b) => b > 0 ? (a / b - 1) * 100 : 0;
                    const nominalGrowth = pct(rows[last].nominal, rows[prev].nominal);
                    const realGrowth = pct(rows[last].real, rows[prev].real);
                    const inflation = pct(defl[last], defl[prev]);
                    const perCapita = rows[last].pop > 0 ? rows[last].real / rows[last].pop : 0;
                    const perCapitaPrev = rows[prev].pop > 0 ? rows[prev].real / rows[prev].pop : 0;
                    const perCapitaGrowth = pct(perCapita, perCapitaPrev);
                    return {
                        traces: [
                            { x: years, y: rows.map(r => r.nominal), type: 'bar', name: 'Nominal GDP', marker: { color: '#f59e0b' } },
                            { x: years, y: rows.map(r => r.real), type: 'bar', name: 'Real GDP (base-year prices)', marker: { color: '#2563eb' } },
                            { x: years, y: defl, mode: 'lines+markers', name: 'GDP deflator (right axis)', yaxis: 'y2', line: { color: '#ef4444', width: 3 } }
                        ],
                        layout: { barmode: 'group', xaxis: { title: 'Year' }, yaxis: { title: 'GDP (₹ thousand crore)', rangemode: 'tozero' }, yaxis2: { title: 'GDP deflator (base = 100)', overlaying: 'y', side: 'right', rangemode: 'tozero' } },
                        stats: [
                            { label: 'GDP deflator (latest year)', value: fmt(defl[last], 1) },
                            { label: 'Nominal GDP growth, latest year (%)', value: fmt(nominalGrowth, 1) },
                            { label: 'Real GDP growth, latest year (%)', value: fmt(realGrowth, 1) },
                            { label: 'Inflation (deflator change, %)', value: fmt(inflation, 1) },
                            { label: 'Real GDP per person, latest year (₹ thousand)', value: fmt(perCapita, 2) }
                        ],
                        metrics: { deflator: defl[last], nominalGrowth, realGrowth, inflation, perCapita, perCapitaGrowth },
                        interpretation: `In the latest year nominal GDP changed by ${fmt(nominalGrowth, 1)}% and real GDP by ${fmt(realGrowth, 1)}%. The GDP deflator changed by ${fmt(inflation, 1)}%. ${inflation > 0.05 ? 'Prices rose, so nominal GDP overstates the change in output.' : inflation < -0.05 ? 'Prices fell, so nominal GDP understates the change in output.' : 'Prices were flat, so nominal and real GDP changed equally.'} Real GDP per person changed by ${fmt(perCapitaGrowth, 1)}%. Even so, an average cannot show how income is shared or what is left out of GDP, so it is only a partial guide to welfare.${Math.abs(defl[0] - 100) > 0.05 ? ' Check the first row: in the base year nominal and real GDP must be equal (deflator 100).' : ''}`
                    };
                }
            },
            practice: [
                { prompt: 'In the base year, what are the deflator and the relation between nominal and real GDP?', hint: 'Deflator = 100 and nominal GDP = real GDP: base-year prices are the prices being used.' },
                { prompt: 'Raise a later year\'s nominal GDP but keep real GDP the same. What happens to the deflator and to real growth?', hint: 'The deflator rises (higher prices) while real growth is unchanged: only prices moved.' },
                { prompt: 'Make nominal GDP grow 10% but the deflator grow 10% too. What is real growth?', hint: 'About zero: all of the nominal growth was inflation.' }
            ],
            challenge: {
                prompt: 'Edit the data so that nominal GDP growth in the latest year exceeds 10% while real GDP growth is below 2%.',
                check(state, metrics) { return !!metrics && metrics.nominalGrowth > 10 && metrics.realGrowth < 2; }
            }
        }
        ,{
            id: 'macro-money-functions',
            module: 'macro',
            title: 'Money: Meaning and Functions',
            desc: 'Match everyday situations to the function of money they show — and see how money overcomes the problems of barter.',
            class: 'XII', part: 'A', unit: 2, unitTitle: 'Money and Banking', topicLabel: 'Money: Meaning & Functions',
            syllabusIds: ['XII-A-U2-MONEY'],
            mode: 'explorer',
            concept: '<p><b>Money</b> is anything that is generally accepted in payment for goods and services and in settling debts. Its four functions: <b>medium of exchange</b> (removes the need for a double coincidence of wants under barter), <b>unit of account</b> (a common measure of value — every price in the same unit), <b>store of value</b> (carries purchasing power into the future) and <b>standard of deferred payment</b> (future debts are settled in money).</p><p>Inflation weakens the store-of-value function, because the same money buys less later.</p>',
            formulas: ['Money = medium of exchange + unit of account + store of value + standard of deferred payment', 'Barter needs a double coincidence of wants; money does not'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'A farmer sells wheat for rupees and then uses the rupees to buy cloth. Which function of money is at work?', options: ['Medium of exchange', 'Unit of account', 'Store of value', 'Standard of deferred payment'], correctIndex: 0, explain: 'Medium of exchange — money lets the sale and the purchase happen separately.' },
                    { prompt: 'The prices of wheat, cloth and a bus ticket are all quoted in rupees, so they can be compared. Which function is this?', options: ['Medium of exchange', 'Unit of account', 'Store of value', 'Standard of deferred payment'], correctIndex: 1, explain: 'Unit of account (measure of value) — one common unit expresses every price.' },
                    { prompt: 'Meera keeps her savings in a bank account to use for a purchase next year. Which function is this?', options: ['Medium of exchange', 'Unit of account', 'Store of value', 'Standard of deferred payment'], correctIndex: 2, explain: 'Store of value — money carries purchasing power from today to the future.' },
                    { prompt: 'A shopkeeper buys goods now and agrees to pay a fixed sum in rupees after 30 days. Which function is this?', options: ['Medium of exchange', 'Unit of account', 'Store of value', 'Standard of deferred payment'], correctIndex: 3, explain: 'Standard of deferred payment — money is the unit in which future debts are settled.' },
                    { prompt: 'Under barter, a tailor who wants wheat must find a farmer who wants a shirt. This difficulty is called…', options: ['Double coincidence of wants', 'Inflation', 'Deflation'], correctIndex: 0, explain: 'Money as a medium of exchange removes the need for a double coincidence of wants.' },
                    { prompt: 'Which of these is NOT a function of money?', options: ['Standard of deferred payment', 'Producing goods and services'], correctIndex: 1, explain: 'Money does not produce goods; it facilitates exchange, measures value, stores value and settles deferred payments.' },
                    { prompt: 'Barter had no common measure of value. Which function of money solves this?', options: ['Unit of account', 'Store of value'], correctIndex: 0, explain: 'With a unit of account every good has a price in the same unit, so values are easy to compare.' },
                    { prompt: 'When prices rise rapidly, which function of money is weakened first?', options: ['Store of value — savings buy less', 'Medium of exchange — nobody accepts money'], correctIndex: 0, explain: 'Inflation erodes purchasing power, so holding money stores less value.' }
            ] },
            practice: [
                { prompt: 'Give one everyday example of each of the four functions of money.', hint: 'Paying for a bus ticket (exchange); a price tag in rupees (account); a fixed deposit (store); an EMI on a loan (deferred payment).' }
            ]
        }
        ,{
            id: 'macro-money-supply',
            module: 'macro',
            title: 'Money Supply: Currency with the Public + Net Demand Deposits',
            desc: 'Start from currency issued and bank deposits, remove what does not count, and see the money supply that remains.',
            class: 'XII', part: 'A', unit: 2, unitTitle: 'Money and Banking', topicLabel: 'Money Supply',
            syllabusIds: ['XII-A-U2-SUPPLY'],
            mode: 'simulator',
            metricLabels: { currencyPublic: 'Currency held by the public', ndd: 'Net demand deposits', moneySupply: 'Money supply' },
            concept: '<p>In this syllabus the <b>money supply</b> is the money held by the public: <b>currency held by the public + net demand deposits held by commercial banks</b>.</p><p>Not every rupee counts. Notes and coins sitting in <b>bank vaults</b> are not held by the public, so they are subtracted from currency issued. Deposits that banks hold with each other (<b>inter-bank deposits</b>) are subtracted from demand deposits, because they would otherwise be counted twice — leaving <b>net</b> demand deposits.</p>',
            formulas: ['Currency held by the public = Currency issued − Cash in bank vaults', 'Net demand deposits = Demand deposits − Inter-bank deposits', 'Money supply = Currency held by the public + Net demand deposits'],
            controls: [
                { id: 'issued', label: 'Currency issued (by RBI and Government)', min: 1000, max: 4000, step: 100, value: 2000, unit: '' },
                { id: 'vault', label: 'Cash held in bank vaults', min: 0, max: 400, step: 10, value: 150, unit: '' },
                { id: 'demand', label: 'Demand deposits with banks (gross)', min: 500, max: 4000, step: 100, value: 1500, unit: '' },
                { id: 'interbank', label: 'Inter-bank deposits (counted in the gross figure)', min: 0, max: 400, step: 10, value: 100, unit: '' }
            ],
            compute(v) {
                const currencyPublic = v.issued - v.vault;
                const ndd = v.demand - v.interbank;
                const moneySupply = currencyPublic + ndd;
                const names = ['Currency issued', 'Cash in bank vaults (not counted)', 'Currency held by the public', 'Demand deposits (gross)', 'Inter-bank deposits (not counted)', 'Net demand deposits', 'Money supply'];
                const vals = [v.issued, v.vault, currencyPublic, v.demand, v.interbank, ndd, moneySupply];
                return {
                    traces: [{ x: names, y: vals, type: 'bar', name: 'Items', text: vals.map(a => fmt(a, 0)), textposition: 'outside', marker: { color: ['#94a3b8', '#cbd5e1', '#2563eb', '#94a3b8', '#cbd5e1', '#10b981', '#f59e0b'] } }],
                    layout: { xaxis: { title: 'Component' }, yaxis: { title: 'Amount (₹ crore)', range: [0, Math.max(...vals) * 1.15] }, showlegend: false },
                    metrics: { currencyPublic, ndd, moneySupply },
                    readings: `<div class="reading-row"><span>Currency held by the public = issued − vault cash</span><b>₹${fmt(currencyPublic, 0)} cr</b></div>
                               <div class="reading-row"><span>Net demand deposits = demand deposits − inter-bank</span><b>₹${fmt(ndd, 0)} cr</b></div>
                               <div class="reading-row"><span>Money supply</span><b>₹${fmt(moneySupply, 0)} cr</b></div>
                               <div class="reading-row insight-row">💡 If people deposit cash in banks, currency held by the public falls but net demand deposits rise by the same amount — the money supply ${v.vault > 0 ? 'is unchanged until banks lend the cash out.' : 'does not change at that step.'} Banks create more money only when they lend.</div>`
                };
            },
            practice: [
                { prompt: 'Raise cash in bank vaults by 100 (people deposit cash) and raise demand deposits by 100 at the same time. What happens to the money supply?', hint: 'Unchanged: currency with the public falls by 100 and net demand deposits rise by 100.' },
                { prompt: 'Raise inter-bank deposits by 100. What happens to money supply?', hint: 'It falls by 100 in this calculation, because inter-bank deposits are removed to avoid double counting.' }
            ],
            challenge: {
                prompt: 'Make the money supply exceed ₹3,500 crore without changing currency issued.',
                check(state, metrics) { return !!metrics && metrics.moneySupply > 3500 && state.issued === 2000; }
            }
        }
        ,{
            id: 'macro-central-bank',
            module: 'macro',
            title: 'Central Bank (RBI): Functions',
            desc: 'Identify which function of the Reserve Bank of India each situation shows.',
            class: 'XII', part: 'A', unit: 2, unitTitle: 'Money and Banking', topicLabel: 'Central Bank (RBI)',
            syllabusIds: ['XII-A-U2-CENTRAL-BANK'],
            mode: 'explorer',
            concept: '<p>The <b>Reserve Bank of India (RBI)</b> is India\'s central bank. Its core functions: <b>Bank of issue</b> — it issues currency notes (except the ₹1 note); <b>Government\'s bank</b> — keeps the government\'s accounts, handles its payments and debt, and gives it short-term advances; <b>Banker\'s bank</b> — holds banks\' cash reserves (CRR), and is the lender of last resort. It also acts as <b>controller of credit</b> through its monetary policy instruments (see the next two labs).</p>',
            formulas: ['RBI: Bank of issue · Government\'s bank · Banker\'s bank', 'Controller of credit: CRR, SLR, repo, reverse repo, bank rate, OMO, margin requirement'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Which institution has the sole right to issue currency notes (other than the ₹1 note) in India?', options: ['Reserve Bank of India', 'State Bank of India', 'NITI Aayog'], correctIndex: 0, explain: 'The RBI is the bank of issue; this keeps the currency uniform and lets it control the supply of money.' },
                    { prompt: 'The RBI keeps the Union Government\'s accounts, receives its money and makes payments for it. Which function is this?', options: ['Bank of issue', 'Government\'s bank', 'Banker\'s bank', 'Controller of credit'], correctIndex: 1, explain: 'Government\'s bank — it also manages public debt and gives short-term advances.' },
                    { prompt: 'A commercial bank runs short of cash and borrows from the RBI against government securities. Which function is this?', options: ['Bank of issue', 'Government\'s bank', 'Banker\'s bank', 'Controller of credit'], correctIndex: 2, explain: 'Banker\'s bank — the RBI is the lender of last resort for commercial banks.' },
                    { prompt: 'Commercial banks must keep a part of their deposits with the RBI as the Cash Reserve Ratio. Which function does this reflect?', options: ['Bank of issue', 'Government\'s bank', 'Banker\'s bank', 'Controller of credit'], correctIndex: 2, explain: 'Banker\'s bank — the RBI is the custodian of the banks\' cash reserves.' },
                    { prompt: 'The RBI manages the government\'s borrowing and auctions government securities. Which function is this?', options: ['Bank of issue', 'Government\'s bank', 'Banker\'s bank', 'Controller of credit'], correctIndex: 1, explain: 'Government\'s bank — acting as its debt manager.' },
                    { prompt: 'The RBI raises the repo rate to control inflation. Which role is this?', options: ['Bank of issue', 'Government\'s bank', 'Banker\'s bank', 'Controller of credit'], correctIndex: 3, explain: 'Controller of credit — monetary policy instruments regulate money and credit.' },
                    { prompt: 'Which of these is NOT done by the RBI as a central bank?', options: ['Issuing currency', 'Giving home loans to the general public as a regular business'], correctIndex: 1, explain: 'Retail lending is done by commercial banks; the RBI deals with the government and with banks.' },
                    { prompt: 'Why is it useful that only one authority issues currency notes?', options: ['Uniform currency and control over the money supply', 'To make banks compete'], correctIndex: 0, explain: 'A single issuer avoids many competing notes and lets the central bank manage the quantity of money.' }
            ] },
            practice: [
                { prompt: 'Name the three core functions of the RBI and one real activity for each.', hint: 'Bank of issue: printing notes. Government\'s bank: managing government debt. Banker\'s bank: keeping CRR balances and lending in emergencies.' }
            ]
        }
        ,{
            id: 'macro-reserve-instruments',
            module: 'macro',
            title: 'Credit Control: CRR, SLR, Open Market Operations, Margin Requirement',
            desc: 'Change CRR, SLR, RBI\'s open market operations and the margin requirement — see lendable funds, the credit multiplier and loans against collateral.',
            class: 'XII', part: 'A', unit: 2, unitTitle: 'Money and Banking', topicLabel: 'Credit Control: Reserve & Quantitative Tools',
            syllabusIds: ['XII-A-U2-CREDIT-CONTROL'],
            mode: 'simulator',
            metricLabels: { lendable: 'Lendable funds with banks', multiplier: 'Credit multiplier', omoEffect: 'Potential money-supply change from OMO', loanPer1000: 'Loan against ₹1,000 collateral' },
            concept: '<p>The RBI controls credit with <b>quantitative</b> tools. <b>CRR</b> is the share of deposits banks must keep as cash with the RBI; <b>SLR</b> is the share they must hold in liquid assets (such as government securities). Raising either leaves banks with <b>less to lend</b>. In <b>open market operations (OMO)</b> the RBI buys or sells government securities: a <b>sale</b> takes reserves out of banks (contractionary), a <b>purchase</b> adds reserves (expansionary).</p><p>Banks can create about <b>1 ÷ (CRR + SLR)</b> times any addition to reserves (simplified: every new deposit must carry both ratios). The <b>margin requirement</b> is the gap between the value of the security pledged and the loan given: loan = collateral × (1 − margin). Raising it makes loans against shares, gold or property smaller (a <i>selective</i> tool).</p>',
            formulas: ['Lendable funds = Deposits × (1 − CRR − SLR) + OMO purchases (− sales)', 'Credit multiplier ≈ 1 ÷ (CRR + SLR)', 'Potential change in money supply from OMO ≈ OMO ÷ (CRR + SLR)', 'Loan = Value of collateral × (1 − Margin requirement)'],
            controls: [
                { id: 'crr', label: 'Cash Reserve Ratio, CRR (%)', min: 0, max: 15, step: 0.5, value: 4, unit: '%' },
                { id: 'slr', label: 'Statutory Liquidity Ratio, SLR (%)', min: 10, max: 30, step: 0.5, value: 18, unit: '%' },
                { id: 'omo', label: 'Open market operations (+ RBI buys securities, − RBI sells)', min: -500, max: 500, step: 50, value: 0, unit: '' },
                { id: 'margin', label: 'Margin requirement (%)', min: 0, max: 60, step: 5, value: 25, unit: '%' }
            ],
            compute(v) {
                const D = 10000, crr0 = 4, slr0 = 18, margin0 = 25, coll = 1000;
                const lendable = D * (1 - (v.crr + v.slr) / 100) + v.omo;
                const lendable0 = D * (1 - (crr0 + slr0) / 100);
                const multiplier = 100 / (v.crr + v.slr);
                const omoEffect = v.omo * multiplier;
                const loan = coll * (1 - v.margin / 100), loan0 = coll * (1 - margin0 / 100);
                const cats = ['Lendable funds with banks (₹ crore)', 'Potential money-supply change from OMO (₹ crore)', 'Loan against ₹1,000 collateral (₹)'];
                const tight = lendable < lendable0 || v.margin > margin0, easy = lendable > lendable0 || v.margin < margin0;
                const stance = tight && easy ? 'mixed' : tight ? 'tighter (contractionary)' : easy ? 'easier (expansionary)' : 'unchanged';
                return {
                    traces: [
                        { x: cats, y: [lendable0, 0, loan0], type: 'bar', name: 'Baseline (CRR 4%, SLR 18%, no OMO, margin 25%)', marker: { color: '#94a3b8' } },
                        { x: cats, y: [lendable, omoEffect, loan], type: 'bar', name: 'With your settings', marker: { color: '#2563eb' } }
                    ],
                    layout: { barmode: 'group', xaxis: { title: 'Measure' }, yaxis: { title: 'Amount' } },
                    metrics: { lendable, multiplier, omoEffect, loanPer1000: loan },
                    readings: `<div class="reading-row"><span>Lendable funds with banks</span><b>₹${fmt(lendable, 0)} cr</b></div>
                               <div class="reading-row"><span>Credit multiplier ≈ 1 ÷ (CRR + SLR)</span><b>${fmt(multiplier, 2)}</b></div>
                               <div class="reading-row"><span>Potential money-supply change from OMO</span><b>₹${fmt(omoEffect, 0)} cr</b></div>
                               <div class="reading-row"><span>Loan against ₹1,000 collateral</span><b>₹${fmt(loan, 0)}</b></div>
                               <div class="reading-row"><span>Overall stance versus the baseline</span><b>${stance}</b></div>
                               <div class="reading-row insight-row">💡 Raising CRR or SLR, selling securities in OMO or raising the margin requirement all reduce credit — used to fight inflation. Lowering them, or buying securities, expands credit — used to fight a slowdown.</div>`
                };
            },
            practice: [
                { prompt: 'Raise CRR from 4% to 8%. By how much do lendable funds fall out of ₹10,000 crore of deposits?', hint: 'By 4% of deposits = ₹400 crore (10,000 × 0.04).' },
                { prompt: 'Set OMO to −300 (RBI sells ₹300 crore of securities). What happens to lendable funds and to the potential money supply?', hint: 'Lendable funds fall by 300 and the potential money supply falls by about 300 ÷ 0.22 ≈ ₹1,364 crore.' },
                { prompt: 'Raise the margin requirement from 25% to 50%. How large is a loan against ₹1,000 of shares?', hint: '₹500, down from ₹750.' }
            ],
            challenge: {
                prompt: 'Combine two tools so that lendable funds fall by at least ₹600 crore from the baseline.',
                check(state, metrics) { return !!metrics && metrics.lendable <= 7800 - 600; }
            }
        }
        ,{
            id: 'macro-policy-rates',
            module: 'macro',
            title: 'Credit Control: Repo, Reverse Repo and Bank Rate',
            desc: 'Move the repo rate — see the reverse repo rate, bank rate, the lending rate and what a loan costs a borrower.',
            class: 'XII', part: 'A', unit: 2, unitTitle: 'Money and Banking', topicLabel: 'Credit Control: Policy Rates',
            syllabusIds: ['XII-A-U2-CREDIT-CONTROL'],
            mode: 'simulator',
            metricLabels: { reverse: 'Reverse repo rate', bankRate: 'Bank rate', lending: 'Bank lending rate', loanCost: 'Yearly interest on a ₹10 lakh loan', parkEarn: 'Yearly interest earned on ₹100 crore at the RBI', borrowCost: 'Yearly interest paid on ₹100 crore from the RBI' },
            concept: '<p>The <b>repo rate</b> is the rate at which the RBI lends short-term funds to commercial banks against securities. The <b>reverse repo rate</b> is the rate at which the RBI borrows from banks (it is lower than repo, so it sets a floor for what banks earn on spare funds). The <b>bank rate</b> is the rate at which the RBI gives longer-term loans to banks (sits above repo).</p><p>Banks pass changes on: a higher repo rate raises their cost of funds, so <b>lending rates rise</b>, loans become costlier, borrowing and spending fall — a tool against <b>inflation</b>. A lower repo rate does the opposite to support growth. (In this lab lending rate = repo rate + the bank\'s spread; the rates and spreads are illustrative settings, not current RBI rates.)</p>',
            formulas: ['Reverse repo rate = Repo rate − gap', 'Bank rate = Repo rate + premium', 'Lending rate = Repo rate + bank spread', 'Interest on a loan = Principal × Rate'],
            controls: [
                { id: 'repo', label: 'Repo rate (%)', min: 3, max: 10, step: 0.25, value: 6.5, unit: '%' },
                { id: 'gap', label: 'Gap between repo and reverse repo (percentage points)', min: 0.25, max: 2, step: 0.05, value: 0.65, unit: '' },
                { id: 'premium', label: 'Bank rate above repo (percentage points)', min: 0, max: 1, step: 0.05, value: 0.25, unit: '' },
                { id: 'spread', label: 'Bank spread over repo for borrowers (percentage points)', min: 1, max: 5, step: 0.25, value: 2.5, unit: '' }
            ],
            compute(v) {
                const reverse = v.repo - v.gap, bankRate = v.repo + v.premium, lending = v.repo + v.spread;
                const base = { reverse: 6.5 - 0.65, repo: 6.5, bank: 6.75, lend: 9.0 };
                const loanCost = lending / 100 * 1000000;
                const loanCost0 = base.lend / 100 * 1000000;
                const parkEarn = reverse / 100 * 100, borrowCost = v.repo / 100 * 100;
                const cats = ['Reverse repo rate', 'Repo rate', 'Bank rate', 'Bank lending rate'];
                return {
                    traces: [
                        { x: cats, y: [base.reverse, base.repo, base.bank, base.lend], type: 'bar', name: 'Baseline (repo 6.5%)', marker: { color: '#94a3b8' } },
                        { x: cats, y: [reverse, v.repo, bankRate, lending], type: 'bar', name: 'With your settings', marker: { color: '#2563eb' } }
                    ],
                    layout: { barmode: 'group', xaxis: { title: 'Rate' }, yaxis: { title: 'Interest rate (% per year)', rangemode: 'tozero' } },
                    metrics: { reverse, bankRate, lending, loanCost, parkEarn, borrowCost },
                    readings: `<div class="reading-row"><span>Reverse repo rate</span><b>${fmt(reverse, 2)}%</b></div>
                               <div class="reading-row"><span>Repo rate</span><b>${fmt(v.repo, 2)}%</b></div>
                               <div class="reading-row"><span>Bank rate</span><b>${fmt(bankRate, 2)}%</b></div>
                               <div class="reading-row"><span>Bank lending rate</span><b>${fmt(lending, 2)}%</b></div>
                               <div class="reading-row"><span>Yearly interest on a ₹10 lakh loan</span><b>₹${fmt(loanCost, 0)}</b></div>
                               <div class="reading-row"><span>Change versus the baseline</span><b>₹${fmt(loanCost - loanCost0, 0)}</b></div>
                               <div class="reading-row"><span>Yearly interest paid on ₹100 crore from the RBI (repo)</span><b>₹${fmt(borrowCost, 2)} cr</b></div>
                               <div class="reading-row"><span>Yearly interest earned on ₹100 crore at the RBI (reverse repo)</span><b>₹${fmt(parkEarn, 2)} cr</b></div>
                               <div class="reading-row insight-row">💡 ${v.repo > 6.5 ? 'A higher repo rate makes borrowing from the RBI costlier, so banks raise lending rates: loans, spending and demand fall — a tool against inflation.' : v.repo < 6.5 ? 'A lower repo rate makes borrowing from the RBI cheaper, so lending rates fall: loans and spending rise — a tool to support growth.' : 'The repo rate equals the baseline, so only the gap, premium or spread you set can change the other rates.'}</div>`
                };
            },
            practice: [
                { prompt: 'Raise the repo rate by 1 percentage point. By how much does the yearly interest on a ₹10 lakh loan change?', hint: 'By 1% of ₹10 lakh = ₹10,000, if the bank passes the whole rise on.' },
                { prompt: 'Which is higher: the repo rate or the reverse repo rate? Why must it be that way?', hint: 'Repo is higher: the RBI charges more when it lends than it pays when it borrows from banks.' }
            ],
            challenge: {
                prompt: 'Set a repo rate that makes the yearly interest on a ₹10 lakh loan at least ₹1,00,000.',
                check(state, metrics) { return !!metrics && metrics.loanCost >= 100000; }
            }
        }
        ,{
            id: 'macro-employment-demand',
            module: 'macro',
            title: 'Aggregate Demand, Employment and Demand Problems',
            desc: 'Cards on aggregate demand, full employment, involuntary unemployment, excess and deficient demand, and the fiscal and monetary cures.',
            class: 'XII', part: 'A', unit: 3, unitTitle: 'Determination of Income and Employment', topicLabel: 'Employment & Demand Problems',
            syllabusIds: ['XII-A-U3-AD', 'XII-A-U3-EMPLOYMENT', 'XII-A-U3-GAPS'],
            mode: 'explorer',
            concept: '<p><b>Aggregate demand</b> is total planned spending: C + I + G + (X − M). <b>Full employment</b> exists when everyone willing and able to work at the going wage has a job — <b>involuntary unemployment</b> is zero (frictional or voluntary unemployment can remain).</p><p><b>Excess demand</b>: AD at full employment is above the output the economy can produce, so prices rise. <b>Deficient demand</b>: AD at full employment is too low, so output and employment fall and involuntary unemployment appears. <b>Fiscal</b> cures change government spending and taxes; <b>monetary</b> cures change money supply and credit.</p>',
            formulas: ['AD = C + I + G + (X − M)', 'Excess demand ⇒ inflation: cut G, raise taxes, tighten money', 'Deficient demand ⇒ unemployment: raise G, cut taxes, ease money'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Aggregate demand (AD) is…', options: ['Total planned spending on final goods and services in the economy', 'Total production of the economy', 'Total saving of households'], correctIndex: 0, explain: 'AD is the planned spending of households, firms, government and the foreign sector.' },
                    { prompt: 'In an open economy, aggregate demand equals…', options: ['C + I + G + (X − M)', 'C + S + T + M'], correctIndex: 0, explain: 'Consumption + investment + government spending + net exports.' },
                    { prompt: 'Full employment means…', options: ['Everyone willing and able to work at the going wage gets work — no involuntary unemployment', 'Every person in the population has a job', 'Nobody ever changes jobs'], correctIndex: 0, explain: 'Full employment allows frictional and voluntary unemployment, but not involuntary unemployment.' },
                    { prompt: 'A skilled worker is ready to work at the going wage but finds no job because demand is too low. This is…', options: ['Involuntary unemployment', 'Voluntary unemployment', 'Full employment'], correctIndex: 0, explain: 'Willing and able to work at the going wage but without work: involuntary unemployment.' },
                    { prompt: 'Excess demand means that AD at full employment is…', options: ['more than the output the economy can produce', 'less than full-employment output', 'equal to zero'], correctIndex: 0, explain: 'Output cannot rise past full employment, so the excess demand shows up as higher prices.' },
                    { prompt: 'The main effect of excess demand is…', options: ['Rising prices (inflation)', 'Rising unemployment', 'Falling prices'], correctIndex: 0, explain: 'With output at its ceiling, extra demand pulls prices up.' },
                    { prompt: 'The main effect of deficient demand is…', options: ['Output and employment fall below the full-employment level', 'Rapidly rising prices', 'Rising exports'], correctIndex: 0, explain: 'Firms cut output when demand is short, so involuntary unemployment appears.' },
                    { prompt: 'Which pair of fiscal measures corrects EXCESS demand?', options: ['Cut government spending and raise taxes', 'Raise government spending and cut taxes'], correctIndex: 0, explain: 'Both reduce aggregate demand.' },
                    { prompt: 'Which pair of fiscal measures corrects DEFICIENT demand?', options: ['Raise government spending and cut taxes', 'Cut government spending and raise taxes'], correctIndex: 0, explain: 'Both raise aggregate demand.' },
                    { prompt: 'The RBI raises the repo rate and CRR. It is trying to correct…', options: ['Excess demand', 'Deficient demand'], correctIndex: 0, explain: 'Tight monetary policy reduces credit and spending.' },
                    { prompt: 'In a recession the government builds rural roads to create jobs. This is a…', options: ['Fiscal measure', 'Monetary measure'], correctIndex: 0, explain: 'Government spending and taxes are fiscal tools; money supply and interest rates are monetary tools.' }
            ] },
            practice: [
                { prompt: 'State one fiscal and one monetary measure for each of excess demand and deficient demand.', hint: 'Excess: cut G / raise CRR. Deficient: raise G / cut the repo rate.' }
            ]
        }
        ,{
            id: 'macro-equilibrium-si',
            module: 'macro',
            title: 'Equilibrium Output: Saving = Investment and Unplanned Inventories',
            desc: 'Pick an output level and see planned saving against planned investment. Where they are equal, output is in equilibrium; elsewhere inventories change and firms adjust.',
            class: 'XII', part: 'A', unit: 3, unitTitle: 'Determination of Income and Employment', topicLabel: 'Equilibrium Output (S = I)',
            syllabusIds: ['XII-A-U3-EQUILIBRIUM'],
            mode: 'simulator',
            metricLabels: { Ystar: 'Equilibrium output', adAtY: 'AD at this output', saving: 'Planned saving at this output', inv: 'Planned investment', invChange: 'Unplanned change in inventories' },
            concept: '<p>In a two-sector economy short-run equilibrium output can be found in two equivalent ways. <b>AD = AS:</b> planned spending C + I equals output Y. <b>S = I:</b> planned saving (a leakage) equals planned investment (an injection). They agree because Y = C + S.</p><p>If output is <b>above</b> equilibrium, planned saving exceeds planned investment, AD is less than output and firms are left with <b>unsold goods</b> (unplanned inventory rises), so they cut output. If output is <b>below</b> equilibrium, AD exceeds output, inventories fall unintentionally and firms raise output.</p>',
            formulas: ['Y* = (C̄ + I) ÷ (1 − MPC)', 'Equilibrium: AD = Y  ⇔  S = I', 'S = −C̄ + (1 − MPC)Y', 'Unplanned change in inventories = Y − AD = S − I'],
            controls: [
                { id: 'cbar', label: 'Autonomous consumption (C̄)', min: 20, max: 120, step: 10, value: 60, unit: '' },
                { id: 'mpc', label: 'Marginal propensity to consume (MPC)', min: 0.5, max: 0.9, step: 0.05, value: 0.6, unit: '' },
                { id: 'inv', label: 'Planned investment (I)', min: 20, max: 120, step: 10, value: 40, unit: '' },
                { id: 'y', label: 'Output level chosen (Y)', min: 100, max: 700, step: 10, value: 350, unit: '' }
            ],
            compute(v) {
                const b = v.mpc;
                const Ystar = (v.cbar + v.inv) / (1 - b);
                const S = y => -v.cbar + (1 - b) * y;
                const saving = S(v.y), adAtY = v.cbar + b * v.y + v.inv;
                const invChange = v.y - adAtY;
                // Axes grow with the values so the equilibrium and the chosen output never fall off the graph.
                const xMax = Math.max(700, Math.ceil(Math.max(Ystar, v.y) * 1.1 / 100) * 100);
                const yTop = Math.max(250, Math.ceil(Math.max(saving, v.inv) * 1.15 / 50) * 50);
                const ys = [0, xMax];
                const state = Math.abs(invChange) < 0.5 ? 'at equilibrium' : invChange > 0 ? 'output too high: unsold stock builds up' : 'output too low: stock runs down';
                return {
                    traces: [
                        { x: ys, y: ys.map(S), mode: 'lines', name: 'Saving (S)', line: { color: '#2563eb', width: 3 } },
                        { x: ys, y: [v.inv, v.inv], mode: 'lines', name: 'Planned investment (I)', line: { color: '#f59e0b', width: 3 } },
                        { x: [Ystar], y: [v.inv], mode: 'markers', name: 'Equilibrium (S = I)', marker: { color: '#10b981', size: 12 } },
                        { x: [v.y, v.y], y: [-120, yTop], mode: 'lines', name: 'Output chosen', line: { color: '#94a3b8', dash: 'dot', width: 2 } },
                        { x: [v.y, v.y], y: [saving, v.inv], mode: 'lines+markers', name: 'Gap = unplanned inventory change', line: { color: '#7c3aed', width: 6 }, marker: { size: 8, color: '#7c3aed' } }
                    ],
                    layout: { xaxis: { title: 'Output / Income (Y, ₹ crore)', range: [0, xMax] }, yaxis: { title: 'Saving / Investment (₹ crore)', range: [-120, yTop] } },
                    metrics: { Ystar, adAtY, saving, inv: v.inv, invChange },
                    readings: `<div class="reading-row"><span>Equilibrium output (S = I)</span><b>₹${fmt(Ystar, 0)} cr</b></div>
                               <div class="reading-row"><span>AD at the chosen output</span><b>₹${fmt(adAtY, 0)} cr</b></div>
                               <div class="reading-row"><span>Planned saving at the chosen output</span><b>₹${fmt(saving, 0)} cr</b></div>
                               <div class="reading-row"><span>Planned investment</span><b>₹${fmt(v.inv, 0)} cr</b></div>
                               <div class="reading-row"><span>Unplanned change in inventories = Y − AD</span><b>${invChange >= 0 ? '+' : '−'}₹${fmt(Math.abs(invChange), 0)} cr</b></div>
                               <div class="reading-row"><span>Situation</span><b>${state}</b></div>
                               <div class="reading-row insight-row">💡 ${Math.abs(invChange) < 0.5 ? 'Planned saving equals planned investment and AD equals output: no unplanned change in stocks, so firms have no reason to change output.' : invChange > 0 ? 'Planned saving is above planned investment, so AD falls short of output. Unsold goods pile up and firms will cut output towards the equilibrium.' : 'Planned investment is above planned saving, so AD exceeds output. Stocks fall below plan and firms will raise output towards the equilibrium.'}</div>`
                };
            },
            practice: [
                { prompt: 'Set output at 350 with the default settings. Is planned saving above or below planned investment? What happens to inventories?', hint: 'Saving = −60 + 0.4×350 = 80 > I = 40: AD (310) < output (350), so unplanned inventories rise by 40 and firms cut output.' },
                { prompt: 'Raise planned investment by 20. By how much does equilibrium output rise? Compare with the multiplier.', hint: 'It rises by 20 × 1/(1 − 0.6) = 50: the investment multiplier.' },
                { prompt: 'Find the output level at which planned saving equals planned investment.', hint: 'Y* = (60 + 40) ÷ 0.4 = 250.' }
            ],
            challenge: {
                prompt: 'Set the output level exactly at equilibrium (unplanned change in inventories = 0).',
                check(state, metrics) { return !!metrics && Math.abs(metrics.invChange) < 0.5; }
            }
        }
        ,{
            id: 'macro-gap-correction',
            module: 'macro',
            title: 'Correcting Excess and Deficient Demand: Fiscal and Monetary Measures',
            desc: 'Create excess or deficient demand, then use government spending, taxes and monetary policy to close the gap.',
            class: 'XII', part: 'A', unit: 3, unitTitle: 'Determination of Income and Employment', topicLabel: 'Corrective Policy Measures',
            syllabusIds: ['XII-A-U3-GAPS'],
            mode: 'simulator',
            metricLabels: { gapBefore: 'Gap before policy', gapAfter: 'Gap after policy', needG: 'Change in G needed', needT: 'Change in taxes needed', Ystar: 'Equilibrium income after policy' },
            concept: '<p>A <b>deflationary gap</b> (deficient demand) is the shortfall of AD below the level that gives full employment; an <b>inflationary gap</b> (excess demand) is the excess. Both are measured <b>vertically at the full-employment income</b>.</p><p>Policy shifts the AD line. <b>Government spending</b> changes AD by the same amount, so closing a gap needs ΔG = the gap. A <b>tax</b> change works only through consumption: AD changes by −MPC × ΔT, so the tax change needed is the gap ÷ MPC — larger than the spending change. <b>Monetary policy</b> (money supply, repo rate, CRR) changes credit and so investment (in this lab you set that investment change directly; how much it responds in real life varies).</p>',
            formulas: ['Gap at Y_F = AD at Y_F − Y_F  (+ inflationary, − deflationary)', 'ΔAD from policy = ΔG − MPC × ΔT + ΔI (monetary)', 'To close with G alone: ΔG = −gap', 'To close with taxes alone: ΔT = gap ÷ MPC', 'Income change = multiplier × ΔAD = ΔAD ÷ (1 − MPC)'],
            controls: [
                { id: 'situation', label: 'Situation', type: 'select', value: 'deficient', options: [
                    { value: 'deficient', label: 'Deficient demand (AD too low)' },
                    { value: 'excess', label: 'Excess demand (AD too high)' }
                ] },
                { id: 'size', label: 'Size of the gap before policy', min: 10, max: 60, step: 5, value: 30, unit: '' },
                { id: 'dg', label: 'Change in government spending (ΔG)', min: -60, max: 60, step: 5, value: 0, unit: '' },
                { id: 'dt', label: 'Change in taxes (ΔT, + = raise)', min: -100, max: 100, step: 5, value: 0, unit: '' },
                { id: 'dm', label: 'Investment change from monetary policy (+ easy money, − tight)', min: -60, max: 60, step: 5, value: 0, unit: '' }
            ],
            compute(v) {
                const Yf = 200, b = 0.6, A0 = 80;
                const shock = v.situation === 'excess' ? v.size : -v.size;
                const policy = v.dg - b * v.dt + v.dm;
                const gapBefore = shock, gapAfter = shock + policy;
                const A1 = A0 + shock + policy;
                const Ystar = A1 / (1 - b);
                const ys = range(61).map(i => i * 5);
                const kind = g => g > 0.5 ? 'inflationary' : g < -0.5 ? 'deflationary' : 'none';
                const kb = kind(gapBefore), ka = kind(gapAfter);
                const needG = -gapBefore, needT = gapBefore / b;
                const adAtYf = A1 + b * Yf;
                return {
                    traces: [
                        { x: [0, 300], y: [0, 300], mode: 'lines', name: 'Aggregate Supply (45° line)', line: { color: '#f59e0b', width: 3 } },
                        { x: ys, y: ys.map(y => A0 + shock + b * y), mode: 'lines', name: 'AD before policy', line: { color: '#94a3b8', width: 2, dash: 'dash' } },
                        { x: ys, y: ys.map(y => A1 + b * y), mode: 'lines', name: 'AD after policy', line: { color: '#2563eb', width: 3 } },
                        { x: ys, y: ys.map(y => A0 + b * y), mode: 'lines', name: 'AD that gives full employment', line: { color: '#10b981', width: 2, dash: 'dot' } },
                        { x: [Yf, Yf], y: [0, 300], mode: 'lines', name: 'Full employment (Y_F)', line: { color: '#10b981', dash: 'dash' } },
                        ...(ka !== 'none' ? [{ x: [Yf, Yf], y: [Yf, adAtYf], mode: 'lines+markers', name: ka === 'inflationary' ? 'Remaining inflationary gap' : 'Remaining deflationary gap', line: { color: '#7c3aed', width: 7 }, marker: { color: '#7c3aed', size: 8 } }] : [])
                    ],
                    layout: { xaxis: { title: 'Income / Output (Y, ₹ crore)', range: [0, 300] }, yaxis: { title: 'Aggregate Demand (₹ crore)', range: [0, 300] } },
                    // Income cannot be negative: a policy that removes more demand than exists stops at zero.
                    metrics: { gapBefore, gapAfter, needG, needT, Ystar: Math.max(0, Math.min(Ystar, Yf)) },
                    readings: `<div class="reading-row"><span>Gap before policy (at Y_F)</span><b>${kb === 'none' ? 'none' : (kb === 'inflationary' ? 'Inflationary' : 'Deflationary') + ' ₹' + fmt(Math.abs(gapBefore), 0) + ' cr'}</b></div>
                               <div class="reading-row"><span>Net effect of your policy on AD</span><b>${policy >= 0 ? '+' : '−'}₹${fmt(Math.abs(policy), 1)} cr</b></div>
                               <div class="reading-row"><span>Gap after policy</span><b>${ka === 'none' ? 'closed' : (ka === 'inflationary' ? 'Inflationary' : 'Deflationary') + ' ₹' + fmt(Math.abs(gapAfter), 1) + ' cr'}</b></div>
                               <div class="reading-row"><span>Government spending alone would need</span><b>${needG >= 0 ? '+' : '−'}₹${fmt(Math.abs(needG), 0)} cr</b></div>
                               <div class="reading-row"><span>Taxes alone would need</span><b>${needT >= 0 ? '+' : '−'}₹${fmt(Math.abs(needT), 1)} cr</b></div>
                               <div class="reading-row"><span>Equilibrium income after policy</span><b>${ka === 'inflationary' ? 'output stays at Y_F; prices rise' : Ystar < 0 ? 'zero — this policy removes more demand than the economy has' : '₹' + fmt(Ystar, 0) + ' cr'}</b></div>
                               <div class="reading-row insight-row">💡 ${ka === 'none' ? 'The policy exactly offsets the gap: AD at full employment equals full-employment output.' : ka === 'inflationary' ? 'Excess demand remains. Cut government spending, raise taxes or tighten money further.' : 'Deficient demand remains. Raise government spending, cut taxes or ease money further.'} A tax change needs to be larger than a spending change because only the MPC share of it reaches consumption.</div>`
                };
            },
            practice: [
                { prompt: 'Deficient demand of 30. How much must government spending rise to close it?', hint: 'ΔG = ₹30 crore, the size of the gap.' },
                { prompt: 'Close the same gap with a tax cut alone. How big must it be?', hint: 'ΔT = −30 ÷ 0.6 = −₹50 crore: a tax cut raises AD by only MPC × the cut.' },
                { prompt: 'Switch to excess demand of 30 and close it with a mix of a spending cut and tight money.', hint: 'For example ΔG = −15 and monetary investment change −15.' }
            ],
            challenge: {
                prompt: 'Close the gap completely using at least two different measures.',
                check(state, metrics) { return !!metrics && Math.abs(metrics.gapAfter) < 0.5 && [state.dg !== 0, state.dt !== 0, state.dm !== 0].filter(Boolean).length >= 2; }
            }
        }
        ,{
            id: 'macro-budget-objectives',
            module: 'macro',
            title: 'The Government Budget: Meaning, Objectives and Types',
            desc: 'Cards on what a budget is, its three objectives (allocation, redistribution, stabilisation) and balanced, surplus and deficit budgets.',
            class: 'XII', part: 'A', unit: 4, unitTitle: 'Government Budget and the Economy', topicLabel: 'Budget: Meaning, Objectives & Types',
            syllabusIds: ['XII-A-U4-BUDGET', 'XII-A-U4-DEFICITS'],
            mode: 'explorer',
            concept: '<p>The <b>government budget</b> is the annual statement of the government\'s estimated receipts and expenditure for a financial year. It serves three objectives: <b>allocation</b> of resources (for example taxing demerit goods, providing public goods), <b>redistribution</b> of income (progressive taxes and transfers) and <b>stabilisation</b> of the economy (managing demand).</p><p>By comparing receipts with expenditure a budget is <b>balanced</b> (equal), in <b>surplus</b> (receipts exceed expenditure) or in <b>deficit</b> (expenditure exceeds receipts). The deficit is measured as revenue deficit, fiscal deficit and primary deficit.</p>',
            formulas: ['Revenue deficit = Revenue expenditure − Revenue receipts', 'Fiscal deficit = Total expenditure − Total receipts excluding borrowing', 'Primary deficit = Fiscal deficit − Interest payments'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'The government budget is…', options: ['The annual statement of the government\'s expected receipts and expenditure', 'A record of past years\' taxes only', 'The RBI\'s monetary policy statement'], correctIndex: 0, explain: 'It is prepared for a financial year.' },
                    { prompt: 'The government taxes tobacco heavily and provides free vaccines. Which budget objective is this?', options: ['Allocation', 'Redistribution', 'Stabilisation'], correctIndex: 0, explain: 'Allocation of resources — discouraging demerit goods and providing merit or public goods.' },
                    { prompt: 'Progressive income tax with transfers to poor households. Which objective?', options: ['Allocation', 'Redistribution', 'Stabilisation'], correctIndex: 1, explain: 'Redistribution of income and wealth.' },
                    { prompt: 'The government raises spending during a recession to support demand. Which objective?', options: ['Allocation', 'Redistribution', 'Stabilisation'], correctIndex: 2, explain: 'Economic stability — managing aggregate demand.' },
                    { prompt: 'Receipts are equal to expenditure. This is a…', options: ['Balanced budget', 'Surplus budget', 'Deficit budget'], correctIndex: 0, explain: 'Balanced budget.' },
                    { prompt: 'Receipts exceed expenditure. This is a…', options: ['Balanced budget', 'Surplus budget', 'Deficit budget'], correctIndex: 1, explain: 'Surplus budget.' },
                    { prompt: 'Expenditure exceeds receipts. This is a…', options: ['Balanced budget', 'Surplus budget', 'Deficit budget'], correctIndex: 2, explain: 'Deficit budget — the gap must be financed, mainly by borrowing.' },
                    { prompt: 'Fiscal deficit measures…', options: ['The total borrowing the government needs in the year', 'Revenue expenditure minus revenue receipts'], correctIndex: 0, explain: 'Fiscal deficit = total expenditure − total receipts excluding borrowing.' },
                    { prompt: 'Revenue deficit shows that…', options: ['Current spending exceeds current receipts', 'The government is borrowing for new assets'], correctIndex: 0, explain: 'Revenue deficit = revenue expenditure − revenue receipts.' },
                    { prompt: 'A primary deficit of zero means…', options: ['Borrowing is needed only to pay interest on past debt', 'The government does not borrow at all'], correctIndex: 0, explain: 'Primary deficit = fiscal deficit − interest payments.' }
            ] },
            practice: [
                { prompt: 'Name one budget measure for each objective: allocation, redistribution, stabilisation.', hint: 'Allocation: tax on tobacco. Redistribution: progressive income tax. Stabilisation: higher spending in a recession.' }
            ]
        }
        ,{
            id: 'macro-receipts-classify',
            module: 'macro',
            title: 'Classify Government Receipts and Expenditure',
            desc: 'Sort real budget items into revenue receipts, capital receipts, revenue expenditure and capital expenditure — and tax into direct and indirect.',
            class: 'XII', part: 'A', unit: 4, unitTitle: 'Government Budget and the Economy', topicLabel: 'Classifying Receipts & Expenditure',
            syllabusIds: ['XII-A-U4-RECEIPTS', 'XII-A-U4-EXPENDITURE'],
            mode: 'explorer',
            concept: '<p><b>Revenue receipts</b> neither create a liability nor reduce an asset — taxes (direct, such as income tax; indirect, such as GST) and non-tax revenue (interest, dividends, fees). <b>Capital receipts</b> do create a liability or reduce an asset — borrowings, recovery of loans, disinvestment.</p><p><b>Revenue expenditure</b> neither creates an asset nor reduces a liability — salaries, interest, subsidies, and grants to other governments. <b>Capital expenditure</b> does — building roads, buying assets, giving loans, repaying debt.</p>',
            formulas: ['Revenue receipts: no new liability, no fall in assets', 'Capital receipts: create a liability or reduce an asset', 'Revenue expenditure: no new asset, no fall in liability', 'Capital expenditure: creates an asset or reduces a liability'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'The government collects GST. Classify it.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 0, explain: 'Revenue receipt (tax revenue) — it creates no liability and reduces no asset.' },
                    { prompt: 'A public sector company pays a dividend to the government.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 0, explain: 'Revenue receipt (non-tax revenue).' },
                    { prompt: 'The government raises money by issuing bonds.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 1, explain: 'Capital receipt — it creates a liability (debt to be repaid).' },
                    { prompt: 'The government sells part of its shareholding in a public sector company (disinvestment).', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 1, explain: 'Capital receipt — it reduces the government\'s assets.' },
                    { prompt: 'A state government repays a loan it had taken earlier from the Centre.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 1, explain: 'For the Centre this recovery of a loan is a capital receipt — it reduces an asset (the loan it had given).' },
                    { prompt: 'The government pays salaries to its employees.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 2, explain: 'Revenue expenditure — it creates no asset and reduces no liability.' },
                    { prompt: 'The government pays interest on its past borrowing.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 2, explain: 'Revenue expenditure — interest is a current payment.' },
                    { prompt: 'The government gives a subsidy on cooking gas.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 2, explain: 'Revenue expenditure.' },
                    { prompt: 'The government builds a new highway.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 3, explain: 'Capital expenditure — it creates an asset.' },
                    { prompt: 'The government repays the principal of an earlier loan.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 3, explain: 'Capital expenditure — it reduces a liability.' },
                    { prompt: 'The Centre gives a grant to a state to run schools; the Centre owns no asset as a result.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 2, explain: 'Revenue expenditure — grants given to other governments are treated as revenue expenditure.' },
                    { prompt: 'The Centre gives a loan to a state government.', options: ['Revenue receipt', 'Capital receipt', 'Revenue expenditure', 'Capital expenditure'], correctIndex: 3, explain: 'Capital expenditure — the loan is an asset for the Centre.' },
                    { prompt: 'Income tax is a…', options: ['Direct tax', 'Indirect tax'], correctIndex: 0, explain: 'Direct tax — the burden falls on the person who pays it.' },
                    { prompt: 'Customs duty on imports is a…', options: ['Direct tax', 'Indirect tax'], correctIndex: 1, explain: 'Indirect tax — it can be passed on to buyers through the price.' },
                    { prompt: 'Corporation tax is a…', options: ['Direct tax', 'Indirect tax'], correctIndex: 0, explain: 'Direct tax on company profits.' }
            ] },
            practice: [
                { prompt: 'Why is a grant to a state for running schools revenue expenditure even though schools are assets?', hint: 'The giving government does not own the assets created; the test applies to its own balance sheet.' }
            ]
        }
        ,{
            id: 'macro-budget-balance',
            module: 'macro',
            title: 'Budget Balance, Deficit Types and the Debt Path',
            desc: 'Set receipts, spending, debt and the interest rate: see the budget type, the revenue, fiscal and primary measures — and where public debt heads over ten years.',
            class: 'XII', part: 'A', unit: 4, unitTitle: 'Government Budget and the Economy', topicLabel: 'Budget Types & Debt',
            syllabusIds: ['XII-A-U4-DEFICITS', 'XII-A-U4-BUDGET'],
            mode: 'simulator',
            metricLabels: { fd1: 'Fiscal deficit (year 1)', pd1: 'Primary deficit (year 1)', interest1: 'Interest payments (year 1)', debt10: 'Public debt after 10 years' },
            concept: '<p>A budget is in <b>surplus</b>, <b>balanced</b> or in <b>deficit</b> according to whether receipts (excluding borrowing) exceed, equal or fall short of total expenditure. The <b>fiscal deficit</b> is exactly what the government must borrow that year; borrowing adds to <b>public debt</b>.</p><p>Debt carries <b>interest</b>, which becomes part of next year\'s expenditure. So even with a primary deficit of zero, debt keeps rising by the interest bill: to stop debt from growing, the government needs a <b>primary surplus</b> at least equal to its interest payments (ignoring growth of the economy). This lab keeps spending (other than interest) and receipts the same every year to show the pure arithmetic.</p>',
            formulas: ['Fiscal deficit = Non-interest expenditure + Interest − Receipts', 'Primary deficit = Fiscal deficit − Interest = Non-interest expenditure − Receipts', 'Interest = Interest rate × Debt', 'Debt next year = Debt + Fiscal deficit (once fully repaid, it stays at zero)'],
            controls: [
                { id: 'rec', label: 'Receipts excluding borrowing (₹ thousand crore)', min: 100, max: 400, step: 10, value: 200, unit: '' },
                { id: 'exp', label: 'Expenditure other than interest (₹ thousand crore)', min: 100, max: 400, step: 10, value: 190, unit: '' },
                { id: 'debt0', label: 'Opening public debt (₹ thousand crore)', min: 200, max: 1500, step: 50, value: 500, unit: '' },
                { id: 'rate', label: 'Average interest rate on debt (%)', min: 3, max: 12, step: 0.5, value: 7, unit: '%' }
            ],
            compute(v) {
                const r = v.rate / 100;
                const interest1 = r * v.debt0;
                const pd1 = v.exp - v.rec;
                const fd1 = pd1 + interest1;
                const totalExp1 = v.exp + interest1;
                const type = Math.abs(fd1) < 0.5 ? 'Balanced budget' : fd1 > 0 ? 'Deficit budget' : 'Surplus budget';
                const years = range(11), debt = [v.debt0];
                // A surplus can only repay what is owed: debt stops at zero, so interest never turns negative.
                for (let t = 1; t <= 10; t++) debt.push(Math.max(0, debt[t - 1] + pd1 + r * debt[t - 1]));
                const debt10 = debt[10];
                return {
                    traces: [
                        { x: years, y: debt, mode: 'lines+markers', name: 'Public debt', line: { color: '#ef4444', width: 3 } },
                        { x: years, y: debt.map(d => r * d), mode: 'lines+markers', name: 'Interest payments that year', line: { color: '#f59e0b', width: 2 } },
                        { x: years, y: debt.map(() => v.debt0), mode: 'lines', name: 'Opening debt', line: { color: '#94a3b8', dash: 'dash', width: 1 } }
                    ],
                    layout: { xaxis: { title: 'Years from now' }, yaxis: { title: '₹ thousand crore', rangemode: 'tozero' } },
                    metrics: { fd1, pd1, interest1, debt10 },
                    readings: `<div class="reading-row"><span>Receipts excluding borrowing</span><b>₹${fmt(v.rec, 0)}</b></div>
                               <div class="reading-row"><span>Total expenditure (including interest)</span><b>₹${fmt(totalExp1, 1)}</b></div>
                               <div class="reading-row"><span>Budget type</span><b>${type}</b></div>
                               <div class="reading-row"><span>Fiscal deficit (borrowing needed)</span><b>${fd1 > 0.05 ? '₹' + fmt(fd1, 1) : fd1 < -0.05 ? 'Surplus ₹' + fmt(-fd1, 1) : '₹0'}</b></div>
                               <div class="reading-row"><span>Primary deficit</span><b>${pd1 > 0.05 ? '₹' + fmt(pd1, 1) : pd1 < -0.05 ? 'Surplus ₹' + fmt(-pd1, 1) : '₹0'}</b></div>
                               <div class="reading-row"><span>Interest payments (year 1)</span><b>₹${fmt(interest1, 1)}</b></div>
                               <div class="reading-row"><span>Public debt after 10 years</span><b>₹${fmt(debt10, 0)}</b></div>
                               <div class="reading-row insight-row">💡 ${pd1 <= 0 && -pd1 >= interest1 ? (debt10 === 0 ? 'The surplus repays the whole debt within ten years, so debt and interest fall to zero.' : 'The primary surplus covers the interest bill, so debt does not grow.') : pd1 <= 0 ? 'There is a primary surplus, but it is smaller than the interest bill, so debt still grows — slower than with a primary deficit.' : 'A primary deficit plus interest on the growing debt makes the debt rise faster every year.'}</div>`
                };
            },
            practice: [
                { prompt: 'Set expenditure (other than interest) equal to receipts (primary deficit zero). Does debt stay constant?', hint: 'No: the fiscal deficit equals the interest bill, so debt still rises by interest each year.' },
                { prompt: 'Find the receipts needed to keep debt exactly constant with the default settings.', hint: 'Primary surplus must equal interest: receipts = 190 + 0.07 × 500 = ₹225 thousand crore.' },
                { prompt: 'Raise the interest rate from 7% to 10%. What happens to the fiscal deficit and 10-year debt?', hint: 'Interest rises from 35 to 50, so the fiscal deficit and debt both rise.' }
            ],
            challenge: {
                prompt: 'Choose receipts and spending so that public debt after 10 years is lower than the opening debt.',
                check(state, metrics) { return !!metrics && metrics.debt10 < state.debt0; }
            }
        }
        ,{
            id: 'macro-bop-classify',
            module: 'macro',
            title: 'Balance of Payments: Classify the Transaction',
            desc: 'Decide which BoP account each transaction belongs to — current or capital — whether it is a credit or a debit, and whether it is a visible or an invisible item.',
            class: 'XII', part: 'A', unit: 5, unitTitle: 'Balance of Payments', topicLabel: 'BoP: Classifying Transactions',
            syllabusIds: ['XII-A-U5-BOP'],
            mode: 'explorer',
            concept: '<p>The <b>balance of payments (BoP)</b> is a systematic record of all economic transactions between the residents of a country and the rest of the world during a year. It has two main accounts.</p><p>The <b>current account</b> records trade in goods (<b>visible</b> items), trade in services such as software, tourism, banking and shipping (<b>invisible</b> items), income from investment, and <b>unilateral transfers</b> such as remittances and gifts. The <b>capital account</b> records flows of capital: foreign direct investment, portfolio investment, external borrowing and lending, and changes in official reserves.</p><p>A transaction that brings foreign exchange into the country is a <b>credit</b> (+); one that sends it out is a <b>debit</b> (−).</p>',
            formulas: ['Balance of trade = Exports of goods − Imports of goods', 'Current account = Balance of trade + Net services + Net income + Net transfers', 'Credit (+): foreign exchange comes in; Debit (−): foreign exchange goes out'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'An Indian software firm sells services to a client in the USA.', options: ['Current account', 'Capital account'], correctIndex: 0, explain: 'Current account — export of services (an invisible item). It brings in foreign exchange, so it is a credit.' },
                    { prompt: 'India imports crude oil.', options: ['Current account', 'Capital account'], correctIndex: 0, explain: 'Current account — import of goods (a visible item), recorded as a debit.' },
                    { prompt: 'A foreign company sets up a new factory in India (foreign direct investment).', options: ['Current account', 'Capital account'], correctIndex: 1, explain: 'Capital account — FDI is a flow of capital, not a payment for goods or services.' },
                    { prompt: 'Foreign portfolio investors buy shares on the Indian stock market.', options: ['Current account', 'Capital account'], correctIndex: 1, explain: 'Capital account — portfolio investment is a capital inflow.' },
                    { prompt: 'Indians working abroad send money to their families in India.', options: ['Current account', 'Capital account'], correctIndex: 0, explain: 'Current account — remittances are unilateral transfers (nothing is received in return), recorded as a credit.' },
                    { prompt: 'India pays interest on a loan taken from a foreign bank.', options: ['Current account', 'Capital account'], correctIndex: 0, explain: 'Current account — interest is investment income paid abroad, a debit. (The loan itself is in the capital account; the interest on it is not.)' },
                    { prompt: 'An Indian company takes a loan from a foreign bank (external commercial borrowing).', options: ['Current account', 'Capital account'], correctIndex: 1, explain: 'Capital account — external borrowing brings in capital, so it is a capital inflow.' },
                    { prompt: 'Foreign tourists spend money on hotels and travel in India.', options: ['Current account', 'Capital account'], correctIndex: 0, explain: 'Current account — tourism is an export of services, a credit.' },
                    { prompt: 'An Indian company buys a company located abroad.', options: ['Current account', 'Capital account'], correctIndex: 1, explain: 'Capital account — it is a capital outflow (a purchase of foreign assets).' },
                    { prompt: 'India sends a gift of money to another country.', options: ['Current account', 'Capital account'], correctIndex: 0, explain: 'Current account — a gift is a unilateral transfer, recorded as a debit.' },
                    { prompt: 'Receipts from exports of goods are recorded as a…', options: ['Credit (+)', 'Debit (−)'], correctIndex: 0, explain: 'Credit — any transaction that brings foreign exchange into the country is a credit.' },
                    { prompt: 'Payment for imports of services is recorded as a…', options: ['Credit (+)', 'Debit (−)'], correctIndex: 1, explain: 'Debit — any transaction that takes foreign exchange out of the country is a debit.' },
                    { prompt: 'Export of tea is a…', options: ['Visible item', 'Invisible item'], correctIndex: 0, explain: 'Visible item — goods can be seen and checked at the border.' },
                    { prompt: 'Banking and shipping services sold to foreigners are…', options: ['Visible item', 'Invisible item'], correctIndex: 1, explain: 'Invisible items — services cannot be seen at the border.' },
                    { prompt: 'The balance of trade records…', options: ['Exports and imports of goods only', 'Goods, services and transfers together'], correctIndex: 0, explain: 'Balance of trade = exports of goods − imports of goods. Adding services and transfers gives the current account.' },
                    { prompt: 'Why does the BoP have an item called \'errors and omissions\'?', options: ['Data come from different sources, so recorded receipts and payments may not match exactly', 'Because exports always exceed imports', 'Because capital flows are illegal to record'], correctIndex: 0, explain: 'It is the balancing item that absorbs statistical mismatches.' }
            ] },
            practice: [
                { prompt: 'A foreign company lends money to an Indian firm. Later the firm pays interest on it. In which account does each appear?', hint: 'The loan is a capital-account inflow; the interest payment is a debit in the current account (investment income).' }
            ]
        }
        ,{
            id: 'macro-bop-balance',
            module: 'macro',
            title: 'Balance of Payments: Accounts, Surplus and Deficit',
            desc: 'Set trade, services, transfers, capital flows and errors: see the trade balance, current account, capital account, overall BoP position and the change in reserves.',
            class: 'XII', part: 'A', unit: 5, unitTitle: 'Balance of Payments', topicLabel: 'BoP Accounts & Position',
            syllabusIds: ['XII-A-U5-BOP'],
            mode: 'simulator',
            metricLabels: { bot: 'Trade balance (goods)', invis: 'Services and transfers', ca: 'Current account balance', ka: 'Capital account balance', bop: 'Overall BoP balance' },
            concept: '<p>The <b>current account balance</b> adds the trade balance (goods) to net services and net transfers. The <b>capital account balance</b> is net capital inflow (FDI, portfolio investment, borrowing) less outflow. Together with <b>errors and omissions</b> they give the <b>overall BoP balance</b>.</p><p>A <b>BoP surplus</b> means foreign exchange coming in exceeds foreign exchange going out: the central bank\'s reserves rise. A <b>BoP deficit</b> means the opposite: reserves fall (or the country borrows more). A large current account deficit is sustainable only while capital inflows cover it. Note that the <b>trade balance</b> counts goods only, so a trade deficit can sit beside a current account surplus when services and remittances are large.</p>',
            formulas: ['Trade balance = Exports of goods − Imports of goods', 'Current account = Trade balance + (Services receipts − Services payments) + Net transfers', 'Overall BoP = Current account + Capital account + Errors and omissions', 'Change in reserves = Overall BoP balance'],
            controls: [
                { id: 'xg', label: 'Exports of goods ($ billion)', min: 0, max: 300, step: 10, value: 150, unit: '' },
                { id: 'mg', label: 'Imports of goods ($ billion)', min: 0, max: 300, step: 10, value: 230, unit: '' },
                { id: 'xs', label: 'Receipts from services ($ billion)', min: 0, max: 200, step: 10, value: 110, unit: '' },
                { id: 'ms', label: 'Payments for services ($ billion)', min: 0, max: 200, step: 10, value: 60, unit: '' },
                { id: 'tr', label: 'Net transfers and income (+ inflow, − outflow, $ billion)', min: -50, max: 80, step: 5, value: 25, unit: '' },
                { id: 'ka', label: 'Net capital inflow: FDI + portfolio + borrowing ($ billion)', min: -100, max: 100, step: 5, value: 30, unit: '' },
                { id: 'eo', label: 'Errors and omissions ($ billion)', min: -20, max: 20, step: 1, value: 0, unit: '' }
            ],
            compute(v) {
                const bot = v.xg - v.mg;
                const invis = (v.xs - v.ms) + v.tr;
                const ca = bot + invis;
                const ka = v.ka;
                const bop = ca + ka + v.eo;
                const sg = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + fmt(Math.abs(x), 0);
                const tag = (x) => (x > 0.5 ? ' (surplus)' : x < -0.5 ? ' (deficit)' : '');
                const position = Math.abs(bop) < 0.5 ? 'Balanced' : bop > 0 ? 'Surplus (reserves rise)' : 'Deficit (reserves fall)';
                const names = ['Trade balance (goods)', 'Services and transfers', 'Current account', 'Capital account', 'Errors and omissions', 'Overall BoP'];
                const vals = [bot, invis, ca, ka, v.eo, bop];
                const msg = Math.abs(bop) < 0.5 ? 'The BoP is balanced: foreign exchange coming in matches foreign exchange going out, so reserves do not change.'
                    : ca < 0 && bop >= 0 ? 'The current account deficit is more than covered by net capital inflow, so the overall BoP is in surplus and reserves build up.'
                    : ca < 0 ? 'Capital inflow does not cover the current account deficit, so the BoP is in deficit and reserves must fall to fill the gap.'
                    : bop > 0 ? 'The current account surplus and the capital flows together leave the BoP in surplus.'
                    : 'Net capital outflow is larger than the current account surplus, so the BoP is in deficit.';
                return {
                    traces: [
                        { type: 'bar', x: names, y: vals, name: 'Balance', marker: { color: vals.map((x, i) => i === 5 ? (x >= 0 ? '#16a34a' : '#dc2626') : (x >= 0 ? '#2563eb' : '#f59e0b')) }, text: vals.map(sg), textposition: 'outside' }
                    ],
                    layout: { xaxis: { title: '' }, yaxis: { title: '$ billion', zeroline: true, range: [Math.min(0, ...vals) - 30, Math.max(0, ...vals) + 30] }, showlegend: false },
                    metrics: { bot, invis, ca, ka, bop },
                    readings: `<div class="reading-row"><span>Trade balance (goods)</span><b>${sg(bot)}${tag(bot).replace('surplus', 'trade surplus').replace('deficit', 'trade deficit')}</b></div>
                               <div class="reading-row"><span>Services and transfers</span><b>${sg(invis)}</b></div>
                               <div class="reading-row"><span>Current account balance</span><b>${sg(ca)}${tag(ca)}</b></div>
                               <div class="reading-row"><span>Capital account balance</span><b>${sg(ka)}${tag(ka)}</b></div>
                               <div class="reading-row"><span>Errors and omissions</span><b>${sg(v.eo)}</b></div>
                               <div class="reading-row"><span>Overall BoP balance</span><b>${sg(bop)}</b></div>
                               <div class="reading-row"><span>BoP position</span><b>${position}</b></div>
                               <div class="reading-row"><span>Change in forex reserves</span><b>${sg(bop)}</b></div>
                               <div class="reading-row insight-row">💡 ${msg}</div>`
                };
            },
            practice: [
                { prompt: 'With the default settings, is the trade balance in surplus or deficit? And the current account?', hint: 'Trade balance = 150 − 230 = −80 (deficit). Services +50 and transfers +25 bring the current account to −5 — a smaller deficit.' },
                { prompt: 'Set net capital inflow to zero. What happens to the BoP and reserves?', hint: 'With the current account at −5 and no capital inflow the BoP is in deficit and reserves fall by 5.' },
                { prompt: 'Raise services receipts until the current account turns positive although the trade balance is still negative.', hint: 'A trade deficit can coexist with a current account surplus when invisibles are large, as with software exports and remittances.' }
            ],
            challenge: {
                prompt: 'Get an overall BoP surplus while the current account is in deficit.',
                check(state, metrics) { return !!metrics && metrics.ca < 0 && metrics.bop > 0; }
            }
        }
        ,{
            id: 'macro-exrate-regimes',
            module: 'macro',
            title: 'Exchange-Rate Systems in Action: Fixed, Flexible, Managed',
            desc: 'Shock the demand for dollars and watch the rate, the central bank and the reserves under a flexible, a fixed and a managed floating system.',
            class: 'XII', part: 'A', unit: 5, unitTitle: 'Balance of Payments', topicLabel: 'Exchange-Rate Regimes in Action',
            syllabusIds: ['XII-A-U5-EXRATE', 'XII-A-U5-EVALUATION'],
            mode: 'simulator',
            metricLabels: { rate: 'Rate in force (₹/$)', pStar: 'Market-clearing rate (₹/$)', reserves: 'Change in forex reserves', move: 'Rupee move vs base rate (%)' },
            concept: '<p>Under a <b>flexible</b> system the rate goes wherever demand for dollars meets supply, so the central bank does not need to act. Under a <b>fixed</b> (pegged) system the central bank holds the rate at an official level: if demand for dollars exceeds supply at that rate it must <b>sell dollars from its reserves</b>; if supply exceeds demand it <b>buys dollars</b>. Under <b>managed floating</b> the rate floats inside a band around the official level and the central bank steps in only when the market rate would leave the band.</p><p>The base case is a market-clearing rate of ₹65 per dollar. A rise in demand for dollars (for example more imports or capital outflow) pushes the market rate up; a fall pushes it down.</p>',
            formulas: ['Demand for $: Qd = (a − R) ÷ 0.5, Supply of $: Qs = (R − 40) ÷ 0.5, where a = 90 + shock', 'Market-clearing rate = (a + 40) ÷ 2', 'Change in reserves = Qs − Qd at the rate in force (negative = central bank sells dollars)', 'Managed floating: rate in force = market rate, held within [official − band, official + band]'],
            controls: [
                { id: 'regime', label: 'Exchange-rate system', type: 'select', value: 'fixed', options: [
                    { value: 'flexible', label: 'Flexible (floating)' },
                    { value: 'fixed', label: 'Fixed (pegged)' },
                    { value: 'managed', label: 'Managed floating' }
                ] },
                { id: 'shock', label: 'Shock to demand for dollars (+ more demand, − less)', min: -20, max: 20, step: 2, value: 10, unit: '' },
                { id: 'peg', label: 'Official rate (₹/$), used by fixed and managed systems', min: 55, max: 70, step: 1, value: 65, unit: '' },
                { id: 'band', label: 'Band around the official rate (± ₹)', min: 0, max: 10, step: 1, value: 3, unit: '', showWhen: { id: 'regime', equals: 'managed' } }
            ],
            compute(v) {
                const a = 90 + v.shock, b = 0.5, c = 40, d = 0.5;
                const pStar = (a + c) / 2;
                const rate = v.regime === 'flexible' ? pStar : v.regime === 'fixed' ? v.peg : Math.min(v.peg + v.band, Math.max(v.peg - v.band, pStar));
                const qd = (a - rate) / b, qs = (rate - c) / d;
                const reserves = qs - qd;
                const move = (rate - 65) / 65 * 100;
                const qs0 = range(121);
                const intervening = Math.abs(reserves) >= 0.5;
                const regimeName = v.regime === 'flexible' ? 'Flexible (floating)' : v.regime === 'fixed' ? 'Fixed (pegged)' : 'Managed floating';
                const action = !intervening ? 'None — the market clears' : reserves < 0 ? 'Sells dollars from reserves' : 'Buys dollars into reserves';
                const insight = v.regime === 'flexible' ? 'The rate moves to clear the market, so no reserves are used — but the rate itself absorbs every shock.'
                    : v.regime === 'fixed' ? (!intervening ? 'The market already clears at the official rate, so the central bank does not need to act.'
                        : reserves < 0 ? 'At the fixed rate the demand for dollars exceeds supply, so the central bank must sell dollars from its reserves. Reserves are limited — that is the weak point of a fixed rate.'
                        : 'At the fixed rate the supply of dollars exceeds demand, so the central bank buys the extra dollars and its reserves rise.')
                    : (!intervening ? 'The market-clearing rate lies inside the band, so the rate floats freely and no intervention is needed.'
                        : 'The market rate would leave the band, so the central bank steps in just enough to hold the rate at the edge of the band.');
                const dir = move > 0.05 ? 'Depreciated by ' + fmt(move, 1) + '%' : move < -0.05 ? 'Appreciated by ' + fmt(-move, 1) + '%' : 'Unchanged';
                return {
                    traces: [
                        { x: qs0, y: qs0.map(q => a - b * q), mode: 'lines', name: 'Demand for $', line: { color: '#2563eb', width: 3 } },
                        { x: qs0, y: qs0.map(q => c + d * q), mode: 'lines', name: 'Supply of $', line: { color: '#f59e0b', width: 3 } },
                        { x: [0, 120], y: [rate, rate], mode: 'lines', name: 'Rate in force', line: { color: '#16a34a', width: 2, dash: 'dash' } },
                        { x: [(a - pStar) / b], y: [pStar], mode: 'markers', name: 'Market-clearing rate', marker: { color: '#ef4444', size: 10 } },
                        { x: intervening ? [qs, qd] : [], y: intervening ? [rate, rate] : [], mode: 'lines', name: 'Central bank intervention', line: { color: '#7c3aed', width: 8 }, showlegend: intervening }
                    ],
                    layout: { xaxis: { title: 'Quantity of US$ (millions)', range: [0, 120] }, yaxis: { title: 'Exchange Rate (₹/$)', range: [20, 100] } },
                    metrics: { rate, pStar, reserves, move },
                    readings: `<div class="reading-row"><span>Exchange-rate system</span><b>${regimeName}</b></div>
                               <div class="reading-row"><span>Market-clearing rate</span><b>₹${fmt(pStar, 1)} / $</b></div>
                               <div class="reading-row"><span>Rate in force</span><b>₹${fmt(rate, 1)} / $</b></div>
                               <div class="reading-row"><span>Central bank action</span><b>${action}</b></div>
                               <div class="reading-row"><span>Change in forex reserves</span><b>${reserves > 0.05 ? '+' : reserves < -0.05 ? '−' : ''}${fmt(Math.abs(reserves), 0)} million $</b></div>
                               <div class="reading-row"><span>Rupee against the base rate (₹65)</span><b>${dir}</b></div>
                               <div class="reading-row insight-row">💡 ${insight}</div>`
                };
            },
            practice: [
                { prompt: 'Keep the shock at +10. Switch between flexible, fixed and managed. Which system uses the most reserves and which lets the rate move the most?', hint: 'Fixed: the rate stays at ₹65 and reserves fall by 20. Flexible: the rate goes to ₹70 and reserves are untouched. Managed (band ±3): the rate goes to ₹68 and reserves fall by 8.' },
                { prompt: 'Under the fixed system set the shock to −10. What does the central bank do?', hint: 'Supply of dollars exceeds demand at ₹65, so the central bank buys 20 million dollars and reserves rise.' },
                { prompt: 'Under managed floating make the shock small (+4). Does the central bank intervene?', hint: 'The market rate ₹67 is within 65 ± 3, so the rate floats freely and reserves do not change.' }
            ],
            challenge: {
                prompt: 'Under managed floating, pick a shock large enough that the central bank intervenes, but with reserves falling by less than under the fixed system.',
                check(state, metrics) { const fixedRes = 4 * state.peg - 260 - 2 * state.shock; return state.regime === 'managed' && !!metrics && metrics.reserves < -0.5 && metrics.reserves > fixedRes; }
            }
        }
        ,{
            id: 'macro-exrate-evaluation',
            module: 'macro',
            title: 'Fixed, Flexible and Managed Exchange Rates: Merits and Demerits',
            desc: 'Cards that identify each exchange-rate system, weigh its merits and demerits, and separate devaluation and revaluation from depreciation and appreciation.',
            class: 'XII', part: 'A', unit: 5, unitTitle: 'Balance of Payments', topicLabel: 'Exchange-Rate Systems: Merits & Demerits',
            syllabusIds: ['XII-A-U5-EXRATE', 'XII-A-U5-EVALUATION'],
            mode: 'explorer',
            concept: '<p>A <b>fixed</b> exchange rate is set officially and defended by the central bank; a <b>flexible</b> rate is set by demand and supply of foreign exchange; <b>managed floating</b> lets the market set the rate but allows occasional official intervention.</p><p><b>Flexible:</b> merits — a BoP deficit tends to correct itself through depreciation, and no large reserves are needed; demerits — the rate can be volatile and invites speculation. <b>Fixed:</b> merits — certainty encourages trade and investment; demerits — large reserves are needed, speculative attacks are possible and the BoP cannot correct itself automatically. An official rise or fall in the currency\'s value under a fixed system is <b>devaluation</b> or <b>revaluation</b>; a market-driven change under a flexible system is <b>depreciation</b> or <b>appreciation</b>.</p>',
            formulas: ['Flexible rate: set by demand and supply of foreign exchange', 'Fixed rate: set officially; central bank buys or sells foreign exchange to hold it', 'Devaluation / revaluation: official change; Depreciation / appreciation: market change'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'The central bank promises to keep the rupee at a set rate per dollar by buying or selling dollars. Which system is this?', options: ['Fixed (pegged) exchange rate', 'Flexible (floating) exchange rate', 'Managed floating exchange rate'], correctIndex: 0, explain: 'A fixed rate is set officially and defended by the central bank.' },
                    { prompt: 'The rate is set only by demand and supply of foreign exchange; the central bank does not step in. Which system?', options: ['Managed floating exchange rate', 'Fixed (pegged) exchange rate', 'Flexible (floating) exchange rate'], correctIndex: 2, explain: 'This is the flexible (floating) system.' },
                    { prompt: 'The rate mostly floats, but the central bank sometimes buys or sells dollars to soften sharp swings. Which system?', options: ['Flexible (floating) exchange rate', 'Managed floating exchange rate', 'Fixed (pegged) exchange rate'], correctIndex: 1, explain: 'Managed floating mixes market determination with occasional official intervention.' },
                    { prompt: 'Which system does NOT require the central bank to hold large reserves of foreign exchange just to defend a rate?', options: ['Flexible (floating) exchange rate', 'Fixed (pegged) exchange rate'], correctIndex: 0, explain: 'When the rate moves freely there is no rate to defend, so reserves are not needed for that purpose.' },
                    { prompt: 'Which is a merit of a flexible exchange rate?', options: ['It rules out all speculation', 'A BoP deficit tends to correct itself, because depreciation makes exports cheaper and imports dearer', 'Traders know exactly what the rate will be next year'], correctIndex: 1, explain: 'Depreciation raises exports and cuts imports, which helps remove the deficit.' },
                    { prompt: 'Which is a demerit of a flexible exchange rate?', options: ['It needs very large reserves of foreign exchange', 'It cannot respond to a BoP deficit', 'The rate can swing sharply, making trade and investment plans uncertain'], correctIndex: 2, explain: 'Volatility and speculation are the main demerits.' },
                    { prompt: 'Which is a merit of a fixed exchange rate?', options: ['Stable, predictable rates encourage trade and investment', 'The rate corrects a BoP deficit automatically', 'No foreign exchange reserves are needed'], correctIndex: 0, explain: 'Certainty about the rate lowers risk for traders and investors.' },
                    { prompt: 'Which is a demerit of a fixed exchange rate?', options: ['It makes it impossible to import anything', 'It needs large reserves and may face speculative attacks if people expect the peg to break', 'The rate changes every hour'], correctIndex: 1, explain: 'The central bank must keep buying or selling to hold the rate, and reserves are limited.' },
                    { prompt: 'Under a fixed system the government officially raises the rupee price of the dollar. This is…', options: ['Devaluation', 'Depreciation', 'Revaluation', 'Appreciation'], correctIndex: 0, explain: 'Devaluation is an official decision under a fixed rate; depreciation is a market outcome.' },
                    { prompt: 'Under a flexible system market forces raise the rupee price of the dollar. This is…', options: ['Appreciation of the rupee', 'Depreciation of the rupee', 'Devaluation of the rupee', 'Revaluation of the rupee'], correctIndex: 1, explain: 'Market-driven fall in the currency\'s value is depreciation.' },
                    { prompt: 'Under a fixed system the government officially lowers the rupee price of the dollar. This is…', options: ['Depreciation', 'Appreciation', 'Revaluation', 'Devaluation'], correctIndex: 2, explain: 'An official rise in the currency\'s value is revaluation.' },
                    { prompt: 'Under managed floating the central bank…', options: ['Never intervenes in any way', 'Fixes the rate permanently', 'Lets the market set the rate but steps in to limit sharp moves'], correctIndex: 2, explain: 'It is a middle path between fixed and flexible systems.' },
                    { prompt: 'If the rupee depreciates, Indian exports tend to…', options: ['Rise, because they become cheaper for foreign buyers', 'Fall, because they become dearer for foreign buyers'], correctIndex: 0, explain: 'A cheaper rupee lowers the dollar price of Indian goods.' },
                    { prompt: 'A BoP deficit under a fixed rate must be financed by…', options: ['Letting the rate depreciate automatically', 'Drawing down foreign exchange reserves'], correctIndex: 1, explain: 'With the rate held fixed, the central bank supplies the missing dollars from reserves.' }
            ] },
            practice: [
                { prompt: 'Why is devaluation a policy decision while depreciation is not?', hint: 'Devaluation is announced by the government or central bank under a fixed rate. Depreciation happens through the market when demand for foreign exchange rises.' }
            ]
        }
    );
}
