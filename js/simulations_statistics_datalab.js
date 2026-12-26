// Class XI · Part A — Statistics for Economics: the Data Lab / Concept
// Explorer content that was completely missing before this integration
// pass (Unit 1 Introduction, Unit 2 Collection/Organisation/Presentation
// of Data, Unit 3 Central Tendency). See CLAUDE.md for the data contract.

if (typeof SIMS !== 'undefined') {
    SIMS.push(
        {
            id: 'stats-central-tendency',
            module: 'stats',
            title: 'Measures of Central Tendency: Mean, Median, Mode',
            desc: 'Enter your own dataset and watch Mean, Median and Mode calculate live — with a chart showing exactly where each one sits.',
            class: 'XI', part: 'A', unit: 3, unitTitle: 'Statistical Tools and Interpretation', topicLabel: 'Mean, Median, Mode',
            syllabusIds: ['XI-A-U3-CENTRAL-TENDENCY'],
            mode: 'datalab',
            concept: '<p>Central tendency measures try to summarise a whole dataset with one representative number. The <b>Arithmetic Mean</b> uses every value but is pulled by outliers; the <b>Median</b> is the middle value when sorted, so it resists outliers; the <b>Mode</b> is simply the most frequent value. Edit the data below — a class\'s test marks, by default — and watch all three recalculate, and where they sit relative to each other, live.</p>',
            formulas: ['Mean (x̄) = Σx / n', 'Median = middle value (sorted); average of the two middle values if n is even', 'Mode = most frequently occurring value'],
            dataLab: {
                columns: [
                    { id: 'label', label: 'Student', type: 'text', default: 'Student' },
                    { id: 'value', label: 'Marks', type: 'number', step: 1, min: 0, max: 100, default: 50 }
                ],
                minRows: 4,
                maxRows: 20,
                addRowDefault: { label: 'New Student', value: 50 },
                defaultRows: [
                    { label: 'Aarav', value: 45 }, { label: 'Diya', value: 52 }, { label: 'Kabir', value: 52 },
                    { label: 'Meera', value: 60 }, { label: 'Ishaan', value: 55 }, { label: 'Ananya', value: 50 },
                    { label: 'Vihaan', value: 58 }, { label: 'Sara', value: 52 }
                ],
                calculate(rows) {
                    const values = rows.map(r => r.value);
                    const n = values.length;
                    const mean = values.reduce((s, x) => s + x, 0) / n;
                    const sorted = [...values].sort((a, b) => a - b);
                    const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

                    const freq = new Map();
                    values.forEach(v => freq.set(v, (freq.get(v) || 0) + 1));
                    const maxFreq = Math.max(...freq.values());
                    const modes = [...freq.entries()].filter(([, f]) => f === maxFreq).map(([v]) => v);
                    const modeLabel = maxFreq <= 1 ? 'No mode (all values unique)' : modes.sort((a, b) => a - b).join(', ');
                    const modeValue = maxFreq <= 1 ? null : modes[0];

                    // "Roughly symmetric" is judged RELATIVE to the data's own spread
                    // (10% of the range), not by a fixed ±0.5 that only suits marks.
                    const tol = 0.10 * (sorted[n - 1] - sorted[0]);
                    const skew = mean > median + tol ? 'Positively skewed (a few high values pull the mean above the median)'
                        : mean < median - tol ? 'Negatively skewed (a few low values pull the mean below the median)'
                            : 'Roughly symmetric (mean ≈ median)';
                    const skewed = mean > median + tol || mean < median - tol;

                    const traces = [{ x: rows.map(r => r.label), y: values, type: 'bar', name: 'Marks', marker: { color: '#2563eb' } }];
                    if (isFinite(mean)) traces.push({ x: rows.map(r => r.label), y: rows.map(() => mean), mode: 'lines', name: 'Mean', line: { color: '#10b981', width: 2, dash: 'dash' } });
                    if (isFinite(median)) traces.push({ x: rows.map(r => r.label), y: rows.map(() => median), mode: 'lines', name: 'Median', line: { color: '#f59e0b', width: 2, dash: 'dot' } });
                    // The Mode is drawn too (every tied mode), so Mean, Median and Mode can be
                    // compared on one picture — the syllabus's "comparison of mean, median, mode".
                    if (maxFreq > 1) modes.slice(0, 3).forEach((mv, k) => traces.push({ x: rows.map(r => r.label), y: rows.map(() => mv), mode: 'lines', name: 'Mode', showlegend: k === 0, line: { color: '#7c3aed', width: 2, dash: 'dashdot' } }));

                    return {
                        traces,
                        layout: { xaxis: { title: 'Student' }, yaxis: { title: 'Marks' } },
                        stats: [
                            { label: 'n (data points)', value: n },
                            { label: 'Mean (x̄)', value: fmt(mean) },
                            { label: 'Median', value: fmt(median) },
                            { label: 'Mode', value: modeLabel }
                        ],
                        metrics: { mean, median, mode: modeValue, n },
                        interpretation: `${skew}. ${maxFreq <= 1 ? 'With every value unique here, the mode doesn\'t summarise this dataset well — mean or median are more useful.' : modes.length > 1 ? `The data has more than one mode: ${modeLabel} each occur ${maxFreq} times.` : `${maxFreq} students share the modal value of ${modeLabel} — the single most common score.`}${skewed ? ' In economics, for skewed data such as incomes, prices or wages, the median is usually the better "typical" value because the mean is pulled toward the extreme values.' : ''}`
                    };
                }
            },
            practice: [
                { prompt: 'Add one very high outlier (e.g. 99) as a new row. Which measure moves the most — Mean, Median or Mode?', hint: 'Mean moves the most (it uses every value); Median barely moves; Mode is unaffected unless 99 repeats.' },
                { prompt: 'Edit the data so exactly two different values are tied for most frequent.', hint: 'Give two different Marks values the same frequency (e.g. three students score 52 AND three score 60) — the readings panel will list both as the mode.' },
                { prompt: 'Check the app in Google Sheets or Excel: press ⬇ Download CSV and open the file (Student in column A, Marks in column B). Which formulas give the Mean, Median and Mode?', hint: '=AVERAGE(B:B), =MEDIAN(B:B) and =MODE(B:B). They should match Live Readings. If two values tie for the mode, MODE shows only the first; =MODE.MULT(B:B) lists them all. If every value is different, MODE gives #N/A — the app says No mode.' }
            ],
            challenge: {
                prompt: 'Edit the marks so Mean, Median and Mode are all different from one another.',
                check(state, metrics) {
                    if (!metrics || metrics.mode === null || metrics.mode === undefined) return false;
                    const a = metrics.mean, b = metrics.median, c = metrics.mode;
                    return Math.abs(a - b) > 0.5 && Math.abs(b - c) > 0.5 && Math.abs(a - c) > 0.5;
                }
            },
            // Teaching & Learning Toolkit — see docs/economics/models/central-tendency.md
            tlm: {
                keyIdea: 'Mean uses every value (so outliers pull it hard); Median only uses rank order (so it resists outliers); Mode just counts frequency. When Mean and Median disagree, the gap tells you the direction of skew.',
                commonMistakes: [
                    'Assuming every dataset has exactly one mode — a dataset with all-unique values has NO mode, and one with two equally-frequent values is genuinely bimodal (both are the mode, not just the first one found).',
                    'Assuming Mean is always "the best average" — for skewed data (e.g. household incomes with a few very rich outliers), Median is the more representative figure, which is why "median income" is reported in the news, not "mean income."',
                    'Reading Mean > Median as automatically meaning "the data is wrong" rather than recognising it as the definition of positive (right) skew.'
                ],
                examTip: 'If asked to justify WHICH average to use for skewed/outlier-prone data (income, house prices, exam marks with a few zeros), the correct answer is Median — Mean gets pulled toward the outlier, Median does not, and this exact justification is what scores the mark.',
                thinkQuestion: 'A company reports its "average" salary as ₹12 lakh, but most employees actually earn around ₹6 lakh. What kind of average is being quoted, and why might the company have chosen it?',
                activity: {
                    title: 'Find the Skew',
                    instructions: 'Find one real published statistic (income, house prices, city population, cricket scores) where the source reports Median rather than Mean. Explain why Median was the better choice there.'
                },
                exitTicket: 'In one sentence: why does adding one very high outlier move the Mean a lot but barely move the Median?',
                teacherExplain: 'Start with a symmetric dataset (Mean = Median). Add one extreme outlier live in front of the class and pause immediately after — ask students to predict which of the three figures moved before revealing the updated readings panel.',
                quickCheck: {
                    question: 'A dataset\'s Mean is noticeably HIGHER than its Median. What does this tell you?',
                    options: [
                        'The data is positively (right) skewed — a few unusually high values are pulling the Mean upward',
                        'The data is negatively (left) skewed — a few unusually low values are pulling the Mean downward',
                        'The data has no mode',
                        'The calculation must contain an error, since Mean and Median should always be equal'
                    ],
                    correctIndex: 0,
                    explain: 'Mean uses the actual magnitude of every value, so a few high outliers drag it above the Median, which only depends on rank/position — that gap is exactly the definition of positive skew.'
                }
            }
        },
        {
            id: 'stats-data-organisation',
            module: 'stats',
            title: 'Raw Data → Frequency Distribution → Histogram, Polygon & Ogive',
            desc: 'Type raw observations in; the lab classifies them into a frequency distribution and draws the Histogram, Frequency Polygon and Ogive from it.',
            class: 'XI', part: 'A', unit: 2, unitTitle: 'Collection, Organisation and Presentation of Data', topicLabel: 'Organisation & Frequency Diagrams',
            syllabusIds: ['XI-A-U2-ORG', 'XI-A-U2-PRESENT'],
            mode: 'datalab',
            concept: '<p>Raw, unclassified data is hard to read at a glance. <b>Organisation of Data</b> groups it into a <b>frequency distribution</b> — equal-width class intervals, each with a count (frequency) of how many observations fall in it. That frequency distribution is then <b>presented</b> as a <b>Histogram</b> (bars, no gaps, area ∝ frequency), a <b>Frequency Polygon</b> (line joining each class\'s midpoint, closed to zero at both ends), and an <b>Ogive</b> (cumulative "less than" frequency curve). Type in raw numbers below — marks, ages, incomes, anything — and this lab classifies them into 5 class intervals automatically and draws all three.</p>',
            formulas: ['Class Width = (Max − Min) / Number of Classes', 'Frequency = count of observations within a class interval', 'Cumulative ("less than") Frequency = running total up to a class\'s upper boundary'],
            dataLab: {
                columns: [{ id: 'value', label: 'Raw Observation', type: 'number', step: 1, default: 50 }],
                minRows: 8,
                maxRows: 30,
                addRowDefault: { value: 50 },
                defaultRows: [12, 15, 18, 21, 22, 25, 27, 28, 30, 31, 33, 35, 36, 38, 40, 42, 44, 47, 50, 55].map(value => ({ value })),
                calculate(rows) {
                    const values = rows.map(r => r.value);
                    const n = values.length;
                    const min = Math.min(...values), max = Math.max(...values);
                    const numClasses = 5;
                    let classWidth = (max - min) / numClasses;
                    if (!isFinite(classWidth) || classWidth <= 0) classWidth = 1;

                    const classes = range(numClasses).map(i => {
                        const lower = min + i * classWidth;
                        const upper = i === numClasses - 1 && max > min ? max : lower + classWidth;
                        return { lower, upper, midpoint: (lower + upper) / 2 };
                    });
                    const freq = classes.map((c, i) => values.filter(v => (i === numClasses - 1) ? (v >= c.lower && v <= c.upper) : (v >= c.lower && v < c.upper)).length);
                    let running = 0;
                    const cumFreq = freq.map(f => { running += f; return running; });
                    const maxFreq = Math.max(...freq);
                    const modalClassIndex = freq.indexOf(maxFreq);
                    const span = c => `${fmt(c.lower, 1)}–${fmt(c.upper, 1)}`;
                    const modalSpans = classes.filter((c, i) => freq[i] === maxFreq).map(span).join(', ');
                    // Tally bars in fives, as on paper.
                    const tally = f => ('||||/ '.repeat(Math.floor(f / 5)) + '|'.repeat(f % 5)).trim() || '—';

                    const polygonX = [classes[0].midpoint - classWidth, ...classes.map(c => c.midpoint), classes[numClasses - 1].midpoint + classWidth];
                    const polygonY = [0, ...freq, 0];

                    // The classic textbook use of an Ogive is to locate the median
                    // GRAPHICALLY: draw a line across at N/2, drop it down to the
                    // curve, read the median off the X-axis. Without those two
                    // guide lines the Ogive is just a shape — the actual technique
                    // it's meant to teach was never drawn.
                    const medianPos = n / 2;
                    let medianClassIndex = cumFreq.findIndex(cf => cf >= medianPos);
                    if (medianClassIndex === -1) medianClassIndex = numClasses - 1;
                    const cfBefore = medianClassIndex === 0 ? 0 : cumFreq[medianClassIndex - 1];
                    const medianClass = classes[medianClassIndex];
                    const medianFreq = freq[medianClassIndex] || 1;
                    const median = medianClass.lower + ((medianPos - cfBefore) / medianFreq) * classWidth;

                    return {
                        traces: [
                            { x: classes.map(c => c.midpoint), y: freq, type: 'bar', name: 'Histogram', marker: { color: '#93c5fd' }, width: classes.map(() => classWidth * 0.95) },
                            { x: polygonX, y: polygonY, mode: 'lines+markers', name: 'Frequency Polygon', line: { color: '#2563eb', width: 2 } },
                            { x: classes.map(c => c.upper), y: cumFreq, mode: 'lines+markers', name: 'Ogive (Less Than)', line: { color: '#ef4444', width: 2 }, yaxis: 'y2' },
                            { x: [0, median], y: [medianPos, medianPos], mode: 'lines', name: 'N/2 (dotted)', line: { color: '#7c3aed', width: 1, dash: 'dot' }, yaxis: 'y2', showlegend: false },
                            { x: [median, median], y: [0, medianPos], mode: 'lines', name: 'Median (dotted)', line: { color: '#7c3aed', width: 1, dash: 'dot' }, yaxis: 'y2', showlegend: false },
                            { x: [median], y: [medianPos], mode: 'markers', name: `Median ≈ ${fmt(median, 1)} (read from Ogive)`, marker: { color: '#7c3aed', size: 10 }, yaxis: 'y2' }
                        ],
                        layout: {
                            xaxis: { title: 'Class Interval (midpoint / upper boundary)' },
                            yaxis: { title: 'Frequency' },
                            yaxis2: { title: 'Cumulative Frequency', overlaying: 'y', side: 'right', range: [0, n * 1.1] }
                        },
                        stats: [
                            { label: 'n (observations)', value: n },
                            { label: 'Range', value: fmt(max - min, 1) },
                            { label: 'Class Width', value: fmt(classWidth, 1) },
                            { label: 'Modal Class', value: modalSpans },
                            { label: 'Median (graphically, from Ogive)', value: fmt(median, 1) }
                        ].concat(classes.map((c, i) => ({ label: `Table ${span(c)}`, value: `${tally(freq[i])} → f = ${freq[i]}, cf = ${cumFreq[i]}` }))),
                        metrics: { modalClassIndex, numClasses, n, median },
                        interpretation: `Most observations (${maxFreq} of ${n}) fall in the ${fmt(classes[modalClassIndex].lower, 1)}–${fmt(classes[modalClassIndex].upper, 1)} class — the modal class. The Ogive's steepest section lines up with this same class, since that's where cumulative frequency climbs fastest. The purple guide lines show the classic graphical method for reading the Median off an Ogive: draw across at N/2 = ${fmt(medianPos, 1)}, drop down to the X-axis at ≈${fmt(median, 1)}.`
                    };
                }
            },
            practice: [
                { prompt: 'Add several new observations all just above the current maximum. What happens to the Modal Class?', hint: 'New class intervals stretch to cover the new max — watch whether enough of them land in the top class to make it the new mode.' },
                { prompt: 'Make all your observations identical. What happens to the Histogram?', hint: 'Class Width collapses toward a single point and every observation lands in one class — a reminder that Range=0 is a degenerate case the lab guards against crashing on.' },
                { prompt: 'Check the frequency table in Google Sheets or Excel: press ⬇ Download CSV and open the file (observations in column A). How do you count the observations in one class, say 20–30?', hint: '=COUNTIFS(A:A, ">=20", A:A, "<30") — the lower limit is included and the upper limit is not (exclusive method), as in the app. For the last class include the upper limit too: "<=". =MIN(A:A) and =MAX(A:A) give the range the app splits into equal classes.' }
            ],
            challenge: {
                prompt: 'Edit the data so the highest class interval (not the lowest or middle) becomes the Modal Class.',
                check(state, metrics) { return metrics && metrics.modalClassIndex === metrics.numClasses - 1; }
            }
        },
        {
            id: 'stats-data-presentation',
            module: 'stats',
            title: 'Presentation of Data: Bar & Pie Diagrams',
            desc: 'Enter category totals and see the same data as both a Bar diagram and a Pie diagram, computed from one shared table.',
            class: 'XI', part: 'A', unit: 2, unitTitle: 'Collection, Organisation and Presentation of Data', topicLabel: 'Tabulation & Geometric (Bar/Pie) Diagrams',
            syllabusIds: ['XI-A-U2-PRESENT'],
            mode: 'datalab',
            concept: '<p>The same tabulated data can be presented several ways. <b>Bar diagrams</b> make categories easy to compare by height; <b>Pie diagrams</b> make each category\'s <i>share of the total</i> easy to see at a glance. Both come from exactly the same table — edit any category or value below and both diagrams update together, so you can see they are two views of one dataset, not two different datasets. (An <b>arithmetic line/time-series graph</b> — the third named presentation form — plots time on the X-axis instead of a category; see the Time-Series Graph lab.)</p>',
            formulas: ['Category Share (%) = (Category Value / Total) × 100'],
            dataLab: {
                columns: [
                    { id: 'category', label: 'Category', type: 'text', default: 'Category' },
                    { id: 'value', label: 'Value', type: 'number', step: 1, min: 0, default: 10 }
                ],
                minRows: 3,
                maxRows: 8,
                addRowDefault: { category: 'New Category', value: 10 },
                defaultRows: [
                    { category: 'Food', value: 35 }, { category: 'Housing', value: 20 }, { category: 'Education', value: 15 },
                    { category: 'Transport', value: 10 }, { category: 'Health', value: 8 }, { category: 'Other', value: 12 }
                ],
                calculate(rows) {
                    const total = rows.reduce((s, r) => s + r.value, 0);
                    const withShare = rows.map(r => ({ ...r, share: total > 0 ? (r.value / total) * 100 : 0 }));
                    const largest = withShare.reduce((m, r) => r.value > m.value ? r : m, withShare[0]);
                    const smallest = withShare.reduce((m, r) => r.value < m.value ? r : m, withShare[0]);
                    const num = v => String(+v.toFixed(2));
                    if (!(total > 0)) return { traces: [], layout: {}, stats: [{ label: 'Total', value: '0' }], metrics: { total, largestShare: 0 }, interpretation: 'Every value is 0, so there are no shares to draw. Enter at least one value above 0.' };
                    // Every category that ties for the top or the bottom is named.
                    const named = v => withShare.filter(r => r.value === v).map(r => r.category).join(', ');

                    return {
                        traces: [
                            { x: rows.map(r => r.category), y: rows.map(r => r.value), type: 'bar', name: 'Bar Diagram', marker: { color: '#2563eb' }, xaxis: 'x', yaxis: 'y' },
                            { labels: rows.map(r => r.category), values: rows.map(r => r.value), type: 'pie', name: 'Pie Diagram', domain: { x: [0.58, 1], y: [0.08, 0.95] }, textinfo: 'label+percent', showlegend: false }
                        ],
                        layout: { xaxis: { title: 'Category', domain: [0, 0.42] }, yaxis: { title: 'Value' }, showlegend: false, margin: { t: 20, r: 10, b: 55, l: 60 } },
                        stats: [
                            { label: 'Total', value: num(total) },
                            { label: 'Largest Category', value: `${named(largest.value)} (${fmt(largest.share, 1)}%)` },
                            { label: 'Smallest Category', value: `${named(smallest.value)} (${fmt(smallest.share, 1)}%)` }
                        ].concat(withShare.map(r => ({ label: `Table: ${r.category}`, value: `${num(r.value)} → ${fmt(r.share, 1)}%, ${fmt(r.share * 3.6, 1)}°` }))),
                        metrics: { total, largestShare: largest.share },
                        interpretation: `${named(largest.value)} is the biggest slice at ${fmt(largest.share, 1)}% of the total — the bar diagram makes its absolute size easy to compare against the others, while the pie diagram makes its <i>share</i> of the whole immediately visible.`
                    };
                }
            },
            practice: [
                { prompt: 'Increase one category until it is more than half the total. Watch both diagrams update from the same table.', hint: 'The bar for that category grows tallest, and its pie slice passes the halfway point of the circle — both driven by the same edit.' },
                { prompt: 'Check the pie diagram in Google Sheets or Excel: press ⬇ Download CSV and open the file (Category in A, Value in B). Which formulas give each category\'s share and its pie angle?', hint: 'Share: =B2/SUM(B:B)*100 (%). Angle: =B2/SUM(B:B)*360 (degrees). Fill both down — the shares add to 100% and the angles to 360°.' }
            ],
            challenge: {
                prompt: 'Make the largest category account for more than 50% of the total.',
                check(state, metrics) { return metrics && metrics.largestShare > 50; }
            }
        },
        {
            id: 'stats-data-collection',
            module: 'stats',
            title: 'Economics, Statistics & Collecting Data',
            desc: 'What economics and statistics study, and how data gets collected: primary vs secondary, sampling vs census.',
            class: 'XI', part: 'A', unit: 1, unitTitle: 'Introduction', topicLabel: 'Economics, Statistics & Data Collection',
            syllabusIds: ['XI-A-U1-ECONOMICS', 'XI-A-U1-STATS-ROLE', 'XI-A-U2-COLLECTION'],
            mode: 'explorer',
            concept: '<p>Before any calculation, statistics starts with a question: where does the data come from? This explorer walks through what economics and statistics study, and the two big data-collection choices every study makes: <b>primary vs secondary data</b>, and <b>sampling vs a full census</b>.</p>',
            formulas: [],
            explorer: {
                type: 'scenario',
                scenarios: [
                    {
                        id: 'economics', label: 'What is Economics?', summary: 'Economics studies how scarce resources are allocated among competing uses — as a social science, it turns real economic problems into quantitative and qualitative information that can be analysed.',
                        sections: [
                            { heading: 'Scope', items: ['Studies production, distribution and consumption of goods & services', 'Uses both quantitative information (numbers) and qualitative information (descriptions, institutions, policy)'] }
                        ],
                        insight: 'Every simulation, data lab and explorer in this app is one economics question turned into either a variable relationship, a dataset, or a policy/historical narrative — that three-way split is exactly what "quantitative vs qualitative economic information" means in practice.'
                    },
                    {
                        id: 'stats-role', label: 'Role of Statistics in Economics', summary: 'Statistics gives economics its tools for turning raw data into evidence: collection, organisation, presentation, and analysis of numerical information.',
                        sections: [
                            { heading: 'Functions', items: ['Presents economic facts in a definite, comparable form', 'Simplifies complex, unwieldy data into a manageable summary', 'Helps formulate and test economic hypotheses', 'Helps forecast future economic trends'] }
                        ],
                        insight: 'This is why the Statistics for Economics part of the syllabus (Mean/Median/Mode, Correlation, Index Numbers) comes before the applied Micro/Macro chapters — it supplies the analytical tools those later chapters lean on.'
                    },
                    {
                        id: 'primary-secondary', label: 'Primary vs Secondary Data', summary: 'Primary data is collected first-hand, directly for the investigator\'s own purpose. Secondary data was already collected by someone else for a different purpose, and is reused.',
                        sections: [
                            { heading: 'Primary Data', items: ['Collected directly — e.g. a survey, interview, or personal observation', 'More relevant and current, but more expensive and time-consuming to collect'] },
                            { heading: 'Secondary Data', items: ['Reused from an existing source — e.g. government reports, published statistics', 'Named official sources: Census of India, National Sample Survey Office (NSSO — since 2019 part of the National Statistical Office, NSO)', 'Cheaper and faster, but may not exactly fit the current question'] }
                        ],
                        insight: 'Every Data Lab in this app lets you enter your own numbers — that\'s primary data, collected by you, for your own investigation.'
                    },
                    {
                        id: 'sampling', label: 'Sampling vs Census', summary: 'A census studies every single unit in the population. Sampling studies a representative subset and infers conclusions about the whole population from it.',
                        sections: [
                            { heading: 'Census (Complete Enumeration)', items: ['Covers every unit — most accurate, but expensive and slow', 'India\'s Census of India is conducted once every 10 years'] },
                            { heading: 'Sampling', items: ['Studies a smaller, representative subset', 'Much faster and cheaper — used for most economic surveys', 'NSSO (now within the NSO) conducts large-scale nationwide sample surveys, such as the Periodic Labour Force Survey, between Census years'] }
                        ],
                        insight: 'The 8–20 rows you can enter in this app\'s Data Labs are a small sample, not a census — exactly the trade-off (speed & cost vs completeness) this topic is about. Open the "Sampling vs Census" lab to see that trade-off as a graph: accuracy rises and cost rises with the sample size.'
                    }
                ]
            },
            practice: [
                { prompt: 'Which data source would you use to study your own class\'s average marks — primary or secondary?', hint: 'Primary — you would collect it yourself, directly, for your own purpose.' },
                { prompt: 'Which data source would you use to study India\'s population by state — primary or secondary?', hint: 'Secondary — you would use the already-published Census of India figures rather than counting yourself.' }
            ]
        }
        ,{
            id: 'stats-intro-economics-cards',
            module: 'stats',
            title: 'Economics and Statistics: Meaning, Functions, Importance',
            desc: 'Cards on the meaning and scope of economics, quantitative vs qualitative information, statistical vs non-statistical statements, and what statistics does for economics.',
            class: 'XI', part: 'A', unit: 1, unitTitle: 'Introduction', topicLabel: 'Meaning, Functions & Importance',
            syllabusIds: ['XI-A-U1-ECONOMICS', 'XI-A-U1-STATS-ROLE'],
            mode: 'explorer',
            concept: '<p><b>Economics</b> studies how people and societies use scarce resources to satisfy unlimited wants; its scope runs from single households and firms (<b>micro</b>) to a whole economy (<b>macro</b>). Economic information can be <b>quantitative</b> (numbers) or <b>qualitative</b> (descriptions, views, institutions). <b>Statistics</b> is both the numerical facts and the methods of collecting, organising, presenting, analysing and interpreting them. Its functions: present facts in a definite form, simplify complex data, allow comparison, test economic ideas and forecast. Economics asks the questions; statistics supplies the tools to answer them.</p>',
            formulas: ['Statistics = collection, organisation, presentation, analysis, interpretation of data', 'Statistical statement = definite and numerical'],
            explorer: { type: 'cards', cards: [ { "prompt": "Economics is the study of…", "options": [ "How people and societies use scarce resources to satisfy unlimited wants", "Only how to earn money", "Only the government's budget" ], "correctIndex": 0, "explain": "Scarcity forces choice, and choice is the core of economics." }, { "prompt": "Economics is called a social science because it…", "options": [ "Studies human behaviour in society using evidence and reasoning", "Studies only natural forces", "Has no theories to test" ], "correctIndex": 0, "explain": "It explains choices of people living together, and checks ideas against data." }, { "prompt": "Studying how one household or one firm makes its decisions belongs to…", "options": [ "Microeconomics", "Macroeconomics", "Statistics only" ], "correctIndex": 0, "explain": "Micro looks at individual decision makers and markets." }, { "prompt": "Studying a country's GDP, inflation and unemployment belongs to…", "options": [ "Macroeconomics", "Microeconomics", "Statistics only" ], "correctIndex": 0, "explain": "Macro looks at the economy as a whole." }, { "prompt": "Which is quantitative economic information?", "options": [ "Retail inflation was 5% last year", "People are unhappy about prices", "The market looked crowded" ], "correctIndex": 0, "explain": "Quantitative information is expressed in numbers." }, { "prompt": "Which is qualitative economic information?", "options": [ "Farmers feel the new rule is unfair", "Wheat output was 110 million tonnes", "GDP grew by 7%" ], "correctIndex": 0, "explain": "Qualitative information describes views, quality or institutions without numbers." }, { "prompt": "Statistics in the singular (as a method) means…", "options": [ "Collecting, organising, presenting, analysing and interpreting numerical data", "Only a table of figures", "Only the average of some numbers" ], "correctIndex": 0, "explain": "Statistics is both the numbers and the methods used on them." }, { "prompt": "Statistics in the plural sense means…", "options": [ "Numerical facts, such as a table of prices", "The methods used to analyse data", "Experts' opinions" ], "correctIndex": 0, "explain": "The plural sense is the data themselves." }, { "prompt": "Which is a statistical statement?", "options": [ "The price of rice rose from ₹40 to ₹44 a kg", "Rice has become very costly", "Rice is the staple food of many people" ], "correctIndex": 0, "explain": "A statistical statement is definite and numerical." }, { "prompt": "Replacing \"many people are poor\" with \"22% of people live below the poverty line\" shows which function of statistics?", "options": [ "Presenting facts in a definite form", "Forecasting", "Hiding information" ], "correctIndex": 0, "explain": "Numbers make a vague claim precise and checkable." }, { "prompt": "Using an average to describe 10,000 household incomes shows which function?", "options": [ "Simplifying complex data into a few figures", "Collecting data", "Printing data" ], "correctIndex": 0, "explain": "An average condenses a large mass of data." }, { "prompt": "Comparing per-person income of two states is possible because statistics…", "options": [ "Puts data in a comparable form", "Makes all states equal", "Removes differences" ], "correctIndex": 0, "explain": "Common measures allow comparison across places and times." }, { "prompt": "Checking whether demand really falls when price rises is an example of…", "options": [ "Using statistics to test an economic idea", "Forecasting the weather", "Printing a report" ], "correctIndex": 0, "explain": "Data are used to confirm or reject a theory." }, { "prompt": "Using past trends to estimate next year's demand is…", "options": [ "Forecasting", "Census taking", "Classification of goods" ], "correctIndex": 0, "explain": "Statistics helps estimate future values from past patterns." }, { "prompt": "Economics supplies the questions; statistics supplies…", "options": [ "The tools to measure and test the answers", "The scarcity of resources", "The government budget" ], "correctIndex": 0, "explain": "The two work together." }, { "prompt": "Why does the government need statistics?", "options": [ "To plan and make policy using data on population, income and prices", "To avoid collecting any data", "Only to print reports" ], "correctIndex": 0, "explain": "Good policy needs reliable facts." }, { "prompt": "A newspaper says \"unemployment is a big problem\". To make this statistical you would add…", "options": [ "The number or rate of unemployed from a survey", "A stronger adjective", "A photograph" ], "correctIndex": 0, "explain": "Evidence means a measured figure, not a stronger word." } ] },
            practice: [
                { prompt: 'Rewrite "prices are very high these days" as a statistical statement.', hint: 'Add a measured figure, e.g. "retail inflation was 6% over the last year" — definite, numerical and checkable.' }
            ]
        }
        ,{
            id: 'stats-intro-simplify',
            module: 'stats',
            title: 'One Number or the Whole Picture?',
            desc: 'Ten households in each of two areas: see how an average simplifies and compares the data — and what it can hide.',
            class: 'XI', part: 'A', unit: 1, unitTitle: 'Introduction', topicLabel: 'Simplifying and Comparing Data',
            syllabusIds: ['XI-A-U1-STATS-ROLE'],
            mode: 'simulator',
            enrichment: true,
            enrichmentNote: 'The simplifying and comparing functions of statistics are in the taxonomy; showing that equal averages can hide very different spreads previews dispersion, which is not a syllabus topic, so this lab is enrichment.',
            metricLabels: { meanA: 'Average pocket money, Area A (₹)', meanB: 'Average pocket money, Area B (₹)', lowA: 'Lowest, Area A (₹)', highA: 'Highest, Area A (₹)', lowB: 'Lowest, Area B (₹)', highB: 'Highest, Area B (₹)' },
            concept: '<p>Statistics <b>simplifies</b> ten (or ten thousand) numbers into one, and lets us <b>compare</b> two groups by comparing their averages. Here ten children in each of two areas have monthly pocket money. Move the averages to compare the areas; move the spread to see that two areas can have the <b>same average</b> yet very different children at the top and bottom. A single figure is a useful summary, not the whole story. Illustrative numbers.</p>',
            formulas: ['Average = sum of values ÷ number of values'],
            controls: [
                { id: 'mA', label: 'Area A: average pocket money (₹ a month)', min: 200, max: 800, step: 10, value: 500, unit: '' },
                { id: 'sA', label: 'Area A: how spread out the amounts are (₹)', min: 0, max: 100, step: 10, value: 10, unit: '' },
                { id: 'mB', label: 'Area B: average pocket money (₹ a month)', min: 200, max: 800, step: 10, value: 500, unit: '' },
                { id: 'sB', label: 'Area B: how spread out the amounts are (₹)', min: 0, max: 100, step: 10, value: 100, unit: '' }
            ],
            compute(v) {
                const z = [-1.6, -1.2, -0.8, -0.4, -0.1, 0.1, 0.4, 0.8, 1.2, 1.6];
                const a = z.map(k => v.mA + v.sA * k), b = z.map(k => v.mB + v.sB * k);
                const avg = x => x.reduce((p, q) => p + q, 0) / x.length;
                const meanA = avg(a), meanB = avg(b);
                const lowA = Math.min(...a), highA = Math.max(...a), lowB = Math.min(...b), highB = Math.max(...b);
                const same = Math.abs(meanA - meanB) < 1e-9;
                return {
                    traces: [
                        { x: a.map(() => 'Area A'), y: a, mode: 'markers', name: 'Households', marker: { color: '#2563eb', size: 9 } },
                        { x: b.map(() => 'Area B'), y: b, mode: 'markers', name: 'Households (B)', marker: { color: '#f59e0b', size: 9 }, showlegend: false },
                        { x: ['Area A', 'Area B'], y: [meanA, meanB], mode: 'markers', name: 'Average', marker: { color: '#111827', size: 16, symbol: 'diamond' } }
                    ],
                    layout: { xaxis: { title: '' }, yaxis: { title: 'Pocket money (₹ a month)', range: [0, 1000] } },
                    metrics: { meanA, meanB, lowA, highA, lowB, highB },
                    readings: `<div class="reading-row"><span>Average, Area A</span><b>₹${fmt(meanA, 0)}</b></div>
                               <div class="reading-row"><span>Average, Area B</span><b>₹${fmt(meanB, 0)}</b></div>
                               <div class="reading-row"><span>Lowest and highest, Area A</span><b>₹${fmt(lowA, 0)} – ₹${fmt(highA, 0)}</b></div>
                               <div class="reading-row"><span>Lowest and highest, Area B</span><b>₹${fmt(lowB, 0)} – ₹${fmt(highB, 0)}</b></div>
                               <div class="reading-row insight-row">💡 ${same && Math.abs(v.sA - v.sB) < 1e-9 ? 'The two areas have the same average and the same spread, so their lowest and highest values match too.' : same ? 'The two averages are equal, yet the children at the top and bottom differ a lot. The average simplifies and compares, but it cannot show everything.' : (meanA > meanB ? 'Area A has the higher average: the comparison is simple because each area is summarised by one number.' : 'Area B has the higher average: the comparison is simple because each area is summarised by one number.')}</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, are the two areas the same or different? What does the average say, and what does it miss?', hint: 'Both averages are ₹500, so the average says "same". It misses that Area B ranges from ₹340 to ₹660 while Area A stays close to ₹500.' },
                { prompt: 'Raise Area A\'s average to ₹600. What does the comparison now show?', hint: 'Area A is higher on average — one number each makes comparison easy.' }
            ],
            challenge: {
                prompt: 'Make the two averages equal but Area B\'s lowest amount at least ₹150 lower than Area A\'s.',
                check(state, metrics) { return !!metrics && Math.abs(metrics.meanA - metrics.meanB) < 1e-9 && metrics.lowA - metrics.lowB >= 150; }
            }
        }
    );
}

// Weighted average of percentage changes, on a base of 100 — the shape every
// official index shares: Index = Σ(weight × (100 + % change)) / Σweight.
function weightedIndex(weights, changes) {
    let sw = 0, swr = 0;
    Object.keys(weights).forEach(k => { sw += weights[k]; swr += weights[k] * (100 + changes[k]); });
    return swr / sw;
}

// India's 2026 series, rounded to whole numbers (each basket adds to 100):
// WPI and IIP on base 2022-23, CPI on base 2024. The CPI's 12 divisions are
// grouped into four so that they match the WPI groups. Working and sources: docs/economics/models/xi-unit3-index-numbers.md.
const INDEX_BASKETS = {
    wpi: { food: 23, fuel: 14, goods: 63 },
    cpi: { food: 37, fuel: 9, goods: 14, services: 40 },
    iip: { mining: 11, mfg: 76, elec: 13 }
};

if (typeof SIMS !== 'undefined') {
    SIMS.push(
        {
            id: 'stats-wpi-cpi-iip',
            module: 'stats',
            title: 'Three Indices: WPI, CPI and IIP',
            desc: 'Change prices and production, and see why wholesale inflation, retail inflation and industrial growth do not move together.',
            class: 'XI', part: 'A', unit: 3, unitTitle: 'Statistical Tools and Interpretation', topicLabel: 'WPI, CPI, IIP and Inflation',
            syllabusIds: ['XI-A-U3-INDEX'],
            mode: 'simulator',
            metricLabels: { wpi: 'Wholesale Price Index (WPI)', cpi: 'Consumer Price Index (CPI)', iip: 'Index of Industrial Production (IIP)', foodInCpi: 'Points added to CPI by food' },
            concept: '<p>The <b>Wholesale Price Index (WPI)</b> follows prices of goods in bulk trade. It has <b>no services</b>. The <b>Consumer Price Index (CPI)</b> follows the retail prices that households pay, for goods <b>and services</b> such as rent, health and transport. The <b>Index of Industrial Production (IIP)</b> is not a price index at all: it follows the <b>quantity</b> produced by mining, manufacturing and electricity (since 2026 also gas and water supply).</p><p>Each index gives every group a <b>weight</b>, its importance in that basket. Food matters most in the CPI, manufactured goods in the WPI. So the same price rise moves the two indices by different amounts. <b>Inflation</b> since the base year is the rise of a price index above 100.</p><p><b>About the numbers:</b> the weights are rounded from the series India began in 2026 (WPI and IIP on base 2022-23, CPI on base 2024). The 12 CPI divisions are joined into four groups here, so “housing and services” also holds a few goods such as medicines and phones. In the WPI, food stands for all primary articles. The lab also uses one price change for both wholesale and retail trade; in real life the two can differ.</p>',
            formulas: ['Index = Σ(Weight × (100 + % change)) ÷ ΣWeight', 'Inflation since the base year (%) = Price index − 100', 'Points added by a group = Weight × % change ÷ ΣWeight'],
            controls: [
                { id: 'food', label: 'Food prices since base year (%)', min: -20, max: 50, step: 1, value: 10, unit: '%' },
                { id: 'fuel', label: 'Fuel prices since base year (%)', min: -20, max: 50, step: 1, value: 5, unit: '%' },
                { id: 'goods', label: 'Manufactured goods prices since base year (%)', min: -20, max: 50, step: 1, value: 4, unit: '%' },
                { id: 'services', label: 'Housing and services prices since base year (%)', min: -20, max: 50, step: 1, value: 6, unit: '%' },
                { id: 'mining', label: 'Mining output since base year (%)', min: -20, max: 50, step: 1, value: 2, unit: '%' },
                { id: 'mfg', label: 'Manufacturing output since base year (%)', min: -20, max: 50, step: 1, value: 5, unit: '%' },
                { id: 'elec', label: 'Electricity, gas and water output since base year (%)', min: -20, max: 50, step: 1, value: 4, unit: '%' }
            ],
            compute(v) {
                const B = INDEX_BASKETS;
                const wpi = weightedIndex(B.wpi, v), cpi = weightedIndex(B.cpi, v), iip = weightedIndex(B.iip, v);
                const foodInCpi = B.cpi.food * v.food / 100;
                const names = ['WPI', 'CPI', 'IIP'], idx = [wpi, cpi, iip];
                const signed = x => (x >= 0 ? '+' : '−') + fmt(Math.abs(x), 1);
                const gap = cpi - wpi;
                const insight = Math.abs(gap) < 0.05
                    ? 'Wholesale and retail prices have moved by the same amount overall.'
                    : gap > 0
                        ? 'CPI is above WPI: the groups that weigh more for households (food, housing and services) rose more than manufactured goods and fuel.'
                        : 'WPI is above CPI: manufactured goods or fuel, which weigh more in wholesale trade, rose more than food, housing and services.';
                return {
                    traces: [
                        // Each bar starts AT the base value 100, so its length is the change itself.
                        { x: names, y: idx.map(i => i - 100), base: [100, 100, 100], type: 'bar', name: 'Change since base year', width: 0.5,
                            marker: { color: ['#2563eb', '#dc2626', '#0f766e'] },
                            text: idx.map(i => fmt(i, 1)), textposition: 'outside', hoverinfo: 'x+text' },
                        { x: names, y: [100, 100, 100], type: 'scatter', mode: 'lines', name: 'Base year = 100', line: { color: '#6b7280', dash: 'dash', width: 2 } }
                    ],
                    layout: { xaxis: { title: '' }, yaxis: { title: 'Index (base year = 100)', range: [70, 160] } },
                    metrics: { wpi, cpi, iip, foodInCpi },
                    readings: `<div class="reading-row"><span>WPI (wholesale prices)</span><b>${fmt(wpi, 1)}</b></div>
                               <div class="reading-row"><span>CPI (retail prices)</span><b>${fmt(cpi, 1)}</b></div>
                               <div class="reading-row"><span>IIP (industrial output)</span><b>${fmt(iip, 1)}</b></div>
                               <div class="reading-row"><span>Wholesale inflation since base year</span><b>${signed(wpi - 100)}%</b></div>
                               <div class="reading-row"><span>Retail inflation since base year</span><b>${signed(cpi - 100)}%</b></div>
                               <div class="reading-row"><span>Points added to CPI by food</span><b>${signed(foodInCpi)}</b></div>
                               <div class="reading-row insight-row">💡 ${insight}</div>`
                };
            },
            practice: [
                { prompt: 'Set all prices to 0% and then raise only food by 10%. By how much does each price index rise?', hint: 'CPI rises by 37 × 10 ÷ 100 = 3.7 points; WPI by 23 × 10 ÷ 100 = 2.3 points. Food weighs more in the CPI basket.' },
                { prompt: 'Raise only the price of housing and services. Which index does not move, and why?', hint: 'WPI does not move: it covers goods only. IIP does not move either, because it measures output, not prices.' },
                { prompt: 'Raise every price by 20% and set all three outputs to −10%. What do the indices say about the economy?', hint: 'WPI = CPI = 120 and IIP = 90: prices are up while industrial output is down. A price index alone cannot tell you about production.' },
                { prompt: 'A family\'s income has risen 5% since the base year and CPI is 107.1. Is the family better off?', hint: 'No. Prices they pay rose 7.1%, more than their income, so their purchasing power fell.' }
            ],
            challenge: {
                prompt: 'Make retail inflation (CPI) more than 10% while wholesale inflation (WPI) stays below 5%.',
                check(state, metrics) { return !!metrics && metrics.cpi > 110 && metrics.wpi < 105; }
            }
        }
    );
}

// Grouping method (समूहन विधि): for each of the six columns (single frequencies, pairs
// from the 1st and 2nd class, threes from the 1st, 2nd and 3rd), mark the classes in every
// group with the largest total. Returns how many columns marked each class.
function groupingMarks(f) {
    const marks = f.map(() => 0);
    [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2]].forEach(([size, start]) => {
        const groups = [];
        for (let i = start; i + size <= f.length; i += size) groups.push({ i, sum: f.slice(i, i + size).reduce((a, b) => a + b, 0) });
        const max = Math.max(...groups.map(g => g.sum));
        const marked = new Set();
        groups.filter(g => g.sum === max).forEach(g => { for (let j = g.i; j < g.i + size; j++) marked.add(j); });
        marked.forEach(j => { marks[j]++; });
    });
    return marks;
}

// Mean, Median and Mode of a continuous series (class intervals with frequencies).
// Exclusive classes: the lower limit is inside a class, the upper limit is not.
// See docs/economics/models/central-tendency.md.
function groupedStats(rows) {
    const classes = rows.map(r => ({ l: r.lower, u: r.upper, f: Math.round(r.f) })).sort((a, b) => a.l - b.l);
    const n = classes.reduce((s, c) => s + c.f, 0);
    const problem = classes.some(c => !(c.u > c.l)) ? 'limits'
        : classes.some((c, i) => i > 0 && Math.abs(c.l - classes[i - 1].u) > 1e-9) ? 'gaps'
            : n <= 0 ? 'empty' : null;
    if (problem) return { problem, classes, n };
    let cf = 0, sumFm = 0;
    classes.forEach(c => { c.m = (c.l + c.u) / 2; c.h = c.u - c.l; c.cfBefore = cf; cf += c.f; c.cf = cf; sumFm += c.f * c.m; });
    const mean = sumFm / n;
    const equal = classes.every(c => Math.abs(c.h - classes[0].h) < 1e-9);
    // Assumed mean: the mid-value of the middle class. Step deviation divides by the common width.
    const A = classes[Math.floor((classes.length - 1) / 2)].m;
    const step = equal ? classes[0].h : 1;
    const sumFd = classes.reduce((s, c) => s + c.f * (c.m - A), 0);
    classes.forEach(c => { c.d = (c.m - A) / step; });
    const sumFdStep = classes.reduce((s, c) => s + c.f * c.d, 0);
    const mi = classes.findIndex(c => c.cf >= n / 2);
    const mc = classes[mi];
    const median = mc.l + ((n / 2 - mc.cfBefore) / mc.f) * mc.h;
    const maxF = Math.max(...classes.map(c => c.f));
    const modal = classes.filter(c => c.f === maxF);
    // One highest class is found by inspection; a tie is settled by the grouping method.
    let mode = null, modeNote = null, k = null, marks = null;
    if (!equal) modeNote = 'unequal';
    else {
        if (modal.length === 1) k = classes.indexOf(modal[0]);
        else {
            marks = groupingMarks(classes.map(c => c.f));
            const best = Math.max(...marks);
            if (marks.filter(x => x === best).length === 1) k = marks.indexOf(best);
        }
        const f1 = k === null ? 0 : classes[k].f;
        const f0 = k > 0 ? classes[k - 1].f : 0, f2 = k !== null && k < classes.length - 1 ? classes[k + 1].f : 0;
        // The formula holds only when neither neighbour is higher than the modal class.
        if (k !== null && f1 >= f0 && f1 >= f2 && 2 * f1 - f0 - f2 > 0) mode = classes[k].l + ((f1 - f0) / (2 * f1 - f0 - f2)) * classes[k].h;
        else { mode = 3 * median - 2 * mean; modeNote = 'empirical'; }
    }
    return { problem, classes, n, sumFm, mean, equal, A, step, sumFd, sumFdStep, mi, median, mode, modeNote, marks, modalIndex: k };
}

if (typeof SIMS !== 'undefined') {
    SIMS.push({
        id: 'stats-central-tendency-grouped',
        module: 'stats',
        title: 'Grouped Data: Mean, Median and Mode',
        desc: 'Enter class intervals and frequencies; see the mean by three methods, the median and the mode worked out step by step.',
        class: 'XI', part: 'A', unit: 3, unitTitle: 'Statistical Tools and Interpretation', topicLabel: 'Mean, Median, Mode: Continuous Series',
        syllabusIds: ['XI-A-U3-CENTRAL-TENDENCY'],
        mode: 'datalab',
        concept: '<p>In a <b>continuous series</b> we know how many values fall in each class, not the values themselves. For the <b>Mean</b>, every class is represented by its <b>mid-value</b>. The <b>direct</b>, <b>assumed mean</b> and <b>step deviation</b> methods are three routes to the same answer. The <b>Median</b> is found in the class where the cumulative frequency first reaches N/2. The <b>Mode</b> is found inside the class with the highest frequency; if two classes tie, the <b>grouping method</b> picks the modal class, and if that fails too the empirical estimate 3 Median − 2 Mean is shown. Because values are assumed to be spread inside each class, these results are estimates.</p>',
        formulas: ['Mean: direct x̄ = Σfm / N; assumed mean x̄ = A + Σfd / N; step deviation x̄ = A + (Σfd′ / N) × h', 'Median = L + ((N/2 − cf) / f) × h', 'Mode = L + ((f₁ − f₀) / (2f₁ − f₀ − f₂)) × h (equal class widths)'],
        dataLab: {
            columns: [
                { id: 'lower', label: 'Wage from (₹)', type: 'number', step: 10, min: 0, max: 100000, default: 0 },
                { id: 'upper', label: 'Wage below (₹)', type: 'number', step: 10, min: 0, max: 100000, default: 100 },
                { id: 'f', label: 'Workers (f)', type: 'number', step: 1, min: 0, max: 10000, default: 1 }
            ],
            minRows: 3,
            maxRows: 12,
            addRowDefault: { lower: 700, upper: 800, f: 4 },
            defaultRows: [
                { lower: 200, upper: 300, f: 5 }, { lower: 300, upper: 400, f: 8 }, { lower: 400, upper: 500, f: 15 },
                { lower: 500, upper: 600, f: 16 }, { lower: 600, upper: 700, f: 6 }
            ],
            calculate(rows) {
                const g = groupedStats(rows);
                if (g.problem) {
                    const why = g.problem === 'limits' ? 'Each upper limit must be more than its lower limit.'
                        : g.problem === 'gaps' ? 'Classes must follow one another with no gap or overlap (200–300, 300–400 …). For classes like 200–299, 300–399 enter the boundaries 199.5–299.5, 299.5–399.5.'
                            : 'Enter at least one worker.';
                    return { traces: [], layout: {}, stats: [], metrics: { n: g.n }, interpretation: why };
                }
                const r2 = x => String(+x.toFixed(2)); // 400, not 400.00
                const minH = Math.min(...g.classes.map(c => c.h));
                // With unequal widths the bar height is frequency density, so area still shows frequency.
                const heights = g.classes.map(c => c.f * minH / c.h);
                const top = Math.max(...heights) * 1.15;
                const line = (x, name, color, dash) => ({ x: [x, x], y: [0, top], mode: 'lines', name, line: { color, width: 2, dash } });
                const traces = [
                    { x: g.classes.map(c => c.m), y: heights, type: 'bar', name: 'Workers', width: g.classes.map(c => c.h * 0.96), marker: { color: '#93c5fd' } },
                    line(g.mean, 'Mean', '#10b981', 'dash'),
                    line(g.median, 'Median', '#f59e0b', 'dot')
                ];
                if (g.mode !== null) traces.push(line(g.mode, 'Mode', '#7c3aed', 'dashdot'));
                const mc = g.classes[g.mi];
                const stats = [
                    { label: 'N (total frequency)', value: g.n },
                    { label: 'Mean, direct method', value: r2(g.sumFm / g.n) },
                    { label: 'Mean, assumed mean method', value: `${r2(g.A + g.sumFd / g.n)} (A = ${r2(g.A)}, Σfd = ${r2(g.sumFd)})` },
                    { label: 'Mean, step deviation method', value: g.equal ? `${r2(g.A + (g.sumFdStep / g.n) * g.step)} (Σfd′ = ${r2(g.sumFdStep)}, h = ${r2(g.step)})` : 'needs equal class widths' },
                    { label: 'Median class', value: `${r2(mc.l)}–${r2(mc.u)} (cf = ${mc.cfBefore}, f = ${mc.f})` },
                    { label: 'Median', value: r2(g.median) },
                    { label: 'Mode', value: g.mode === null ? 'needs equal class widths' : g.modeNote === 'empirical' ? `${r2(g.mode)} (estimate: 3 × Median − 2 × Mean)` : r2(g.mode) }
                ].concat(g.marks ? [{ label: 'Grouping method: marks for each class', value: g.marks.join(', ') }] : [], g.classes.map(c => ({ label: `Working ${r2(c.l)}–${r2(c.u)}`, value: `m = ${r2(c.m)}, fm = ${r2(c.f * c.m)}, cf = ${c.cf}` })));
                const gap = g.mean - g.median, tol = 0.01 * (g.classes[g.classes.length - 1].u - g.classes[0].l);
                const skew = gap > tol ? 'The mean is above the median: a few high wages pull the average up (positive skew).'
                    : gap < -tol ? 'The mean is below the median: a few low wages pull the average down (negative skew).'
                        : 'The mean and median are close: the wages are roughly symmetric.';
                return {
                    traces,
                    layout: { xaxis: { title: 'Daily wage (₹)' }, yaxis: { title: 'Workers (adjusted for class width)', range: [0, top] } },
                    stats,
                    metrics: { n: g.n, mean: g.mean, median: g.median, mode: g.mode },
                    interpretation: `${skew} Half of the workers earn less than the median wage.`
                };
            }
        },
        practice: [
            { prompt: 'Change the frequency of the highest class from 6 to 26. Which moves more, the mean or the median?', hint: 'The mean rises from 470 to about 521; the median rises from 480 to 543.75. Here the extra workers move the middle position into a higher class, so the median moves more.' },
            { prompt: 'Move the upper limit of the last class from 700 to 1100. What happens to the mean, median and mode?', hint: 'The mean rises from 470 to 494. The median stays 480 and the mode stays about 509.09 while the widths they use are unchanged. The classes are now unequal, so the mode formula is not used.' },
            { prompt: 'Set the workers to 5, 16, 15, 16, 6. Two classes tie. Which one does the grouping method choose?', hint: 'The class 400–500. Its neighbours are both large, so it gets the most marks across the six columns. That class is lower than its neighbours, so the mode formula cannot be used and the lab shows 3 × Median − 2 × Mean.' }
        ],
        challenge: {
            prompt: 'Change the frequencies so the mean wage is at least ₹15 above the median.',
            check(state, metrics) { return !!metrics && metrics.mean - metrics.median >= 15; }
        }
    });
}

// Simple and weighted mean. A zero total weight has no weighted mean.
if (typeof SIMS !== 'undefined') {
    SIMS.push({
        id: 'stats-weighted-mean',
        module: 'stats',
        title: 'Weighted Mean: When Items Matter Unequally',
        desc: 'Give each price rise the share of spending it carries, and compare the weighted mean with the simple mean.',
        class: 'XI', part: 'A', unit: 3, unitTitle: 'Statistical Tools and Interpretation', topicLabel: 'Weighted Mean',
        syllabusIds: ['XI-A-U3-CENTRAL-TENDENCY'],
        mode: 'datalab',
        concept: '<p>The <b>simple mean</b> counts every item equally. A family does not spend equally on everything, so a price rise in a large item hurts more. The <b>weighted mean</b> multiplies each value by its <b>weight</b> (its importance), adds, and divides by the total weight. If all weights are equal, the two means are the same. Price indices such as the CPI use the same idea. Figures here are invented.</p>',
        formulas: ['Simple mean x̄ = Σx / n', 'Weighted mean x̄w = Σwx / Σw'],
        dataLab: {
            columns: [
                { id: 'item', label: 'Item', type: 'text', default: 'Item' },
                { id: 'x', label: 'Price rise (%)', type: 'number', step: 1, min: -100, max: 1000, default: 0 },
                { id: 'w', label: 'Weight (share of spending)', type: 'number', step: 1, min: 0, max: 1000, default: 10 }
            ],
            minRows: 2,
            maxRows: 10,
            addRowDefault: { item: 'New item', x: 5, w: 10 },
            defaultRows: [{ item: 'Food', x: 10, w: 40 }, { item: 'Fuel', x: 20, w: 10 }, { item: 'Clothing', x: 5, w: 15 }, { item: 'Rent', x: 6, w: 35 }],
            calculate(rows) {
                const n = rows.length;
                const sumW = rows.reduce((s, r) => s + r.w, 0);
                const simple = rows.reduce((s, r) => s + r.x, 0) / n;
                if (!(sumW > 0)) return { traces: [], layout: {}, stats: [], metrics: { simple }, interpretation: 'Give at least one item a weight above zero.' };
                const sumWx = rows.reduce((s, r) => s + r.w * r.x, 0);
                const weighted = sumWx / sumW;
                const r2 = v => String(+v.toFixed(2));
                const names = rows.map(r => r.item);
                const gap = weighted - simple;
                return {
                    traces: [
                        { x: names, y: rows.map(r => r.x), type: 'bar', name: 'Price rise', marker: { color: '#2563eb' } },
                        { x: names, y: rows.map(() => simple), mode: 'lines', name: 'Simple mean', line: { color: '#f59e0b', width: 2, dash: 'dot' } },
                        { x: names, y: rows.map(() => weighted), mode: 'lines', name: 'Weighted mean', line: { color: '#10b981', width: 2, dash: 'dash' } }
                    ],
                    layout: { xaxis: { title: 'Item' }, yaxis: { title: 'Price rise (%)' } },
                    stats: [
                        { label: 'Total weight (Σw)', value: r2(sumW) },
                        { label: 'Sum of weight × value (Σwx)', value: r2(sumWx) },
                        { label: 'Simple mean', value: r2(simple) },
                        { label: 'Weighted mean', value: r2(weighted) }
                    ],
                    metrics: { simple, weighted },
                    interpretation: Math.abs(gap) < 0.005 ? 'Both means are equal here.'
                        : gap > 0 ? 'The weighted mean is higher: the items with larger weights had the larger price rises.'
                            : 'The weighted mean is lower: the items with larger weights had the smaller price rises.'
                };
            }
        },
        practice: [
            { prompt: 'Set every weight to 25. What happens to the two means?', hint: 'Both become 10.25. With equal weights the weighted mean is the simple mean.' },
            { prompt: 'Change the weight of Fuel from 10 to 50. Which way does the weighted mean move?', hint: 'It rises from 8.85 to about 12.04, because fuel had the largest price rise. The simple mean stays 10.25.' }
        ],
        challenge: {
            prompt: 'Change only the weights so that the weighted mean is at least 2 above the simple mean.',
            check(state, metrics) { return !!metrics && metrics.weighted - metrics.simple >= 2; }
        }
    });
}

// Arithmetic line graph of a time series (काल-श्रेणी आलेख).
if (typeof SIMS !== 'undefined') {
    SIMS.push({
        id: 'stats-time-series',
        module: 'stats',
        title: 'Time-Series Graph: Reading a Trend',
        desc: 'Enter exports and imports year by year; read the trend, the yearly changes and the gap between the two lines.',
        class: 'XI', part: 'A', unit: 2, unitTitle: 'Collection, Organisation and Presentation of Data', topicLabel: 'Arithmetic Line Graph (Time Series)',
        syllabusIds: ['XI-A-U2-PRESENT'],
        mode: 'datalab',
        concept: '<p>An <b>arithmetic line graph</b>, or <b>time-series graph</b>, puts time on the X-axis and the value of a variable on the Y-axis, and joins the points in time order. It shows the <b>trend</b>, the sharp rises and falls, and, with two lines, the <b>gap</b> between them. Here the gap between imports and exports is the trade deficit. Figures are invented.</p>',
        formulas: ['% change = (this year − last year) / last year × 100', 'Trade balance = Exports − Imports'],
        dataLab: {
            columns: [
                { id: 'year', label: 'Year', type: 'number', step: 1, min: 1950, max: 2100, default: 2025 },
                { id: 'exports', label: 'Exports (₹ thousand crore)', type: 'number', step: 5, min: 0, max: 100000, default: 100 },
                { id: 'imports', label: 'Imports (₹ thousand crore)', type: 'number', step: 5, min: 0, max: 100000, default: 120 }
            ],
            minRows: 3,
            maxRows: 12,
            addRowDefault: { year: 2026, exports: 180, imports: 210 },
            defaultRows: [
                { year: 2020, exports: 100, imports: 130 }, { year: 2021, exports: 90, imports: 110 }, { year: 2022, exports: 125, imports: 165 },
                { year: 2023, exports: 140, imports: 190 }, { year: 2024, exports: 150, imports: 195 }, { year: 2025, exports: 170, imports: 200 }
            ],
            calculate(rows) {
                // A time series is read in time order, whatever order the rows were typed in.
                const s = [...rows].sort((a, b) => a.year - b.year);
                const years = s.map(r => String(Math.round(r.year)));
                const num = v => String(+v.toFixed(2));
                if (new Set(years).size < years.length) return { traces: [], layout: {}, stats: [], metrics: {}, interpretation: 'Each year must appear only once.' };
                const first = s[0], last = s[s.length - 1];
                const balance = r => r.exports - r.imports;
                const growth = (a, b) => (a > 0 ? (b - a) / a * 100 : null);
                const pct = v => (v === null ? 'not defined' : `${v >= 0 ? '+' : ''}${fmt(v, 1)}%`);
                const change = growth(first.exports, last.exports);
                const gap = balance(last);
                return {
                    traces: [
                        { x: years, y: s.map(r => r.exports), mode: 'lines+markers', name: 'Exports', line: { color: '#2563eb', width: 3 } },
                        { x: years, y: s.map(r => r.imports), mode: 'lines+markers', name: 'Imports', line: { color: '#dc2626', width: 3, dash: 'dash' } }
                    ],
                    layout: { xaxis: { title: 'Year', type: 'category' }, yaxis: { title: '₹ thousand crore', rangemode: 'tozero' } },
                    stats: [
                        { label: 'Exports, first to last year', value: pct(change) },
                        { label: 'Imports, first to last year', value: pct(growth(first.imports, last.imports)) },
                        { label: 'Trade balance, last year', value: num(gap) }
                    ].concat(s.slice(1).map((r, i) => ({ label: `Change ${years[i]}→${years[i + 1]}`, value: `X ${pct(growth(s[i].exports, r.exports))}, M ${pct(growth(s[i].imports, r.imports))}, X−M = ${num(balance(r))}` }))),
                    metrics: { exportGrowth: change, balance: gap },
                    interpretation: gap < 0 ? 'In the last year imports are above exports: a trade deficit, the vertical gap between the two lines.'
                        : gap > 0 ? 'In the last year exports are above imports: a trade surplus.'
                            : 'In the last year exports equal imports: trade is balanced.'
                };
            }
        },
        practice: [
            { prompt: 'In which year did both lines fall? What does the graph show that a table hides?', hint: '2021: both exports and imports fell. The dip is seen at a glance.' },
            { prompt: 'Raise exports in 2025 from 170 to 220. What happens to the gap?', hint: 'Exports rise above imports (220 against 200), so the deficit of 30 becomes a surplus of 20.' }
        ],
        challenge: {
            prompt: 'Turn the trade deficit of the last year into a surplus.',
            check(state, metrics) { return !!metrics && metrics.balance > 0; }
        }
    });
}
