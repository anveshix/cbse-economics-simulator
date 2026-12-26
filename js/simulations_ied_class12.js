// Class XII · Part B — Indian Economic Development: the Concept Explorer /
// Data Lab content that was completely missing before this integration
// pass (Unit 6 Development Experience & Reforms, Unit 7 Rural Development
// & Sustainable Development, Unit 8 Comparison with Neighbours). See
// CLAUDE.md for the data contract.

if (typeof SIMS !== 'undefined') {
    SIMS.push(
        {
            id: 'ied-five-year-plans',
            module: 'india',
            title: "India's Development Path: 1947 to the GST Era",
            desc: 'Step through the Indian economy at Independence, the Five-Year Plans, and the 1991 reforms — LPG, Demonetisation, GST.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'Independence → Planning → LPG → Demonetisation → GST',
            syllabusIds: ['XII-B-U6-INDEPENDENCE', 'XII-B-U6-SYSTEM', 'XII-B-U6-PLANS', 'XII-B-U6-AGRICULTURE', 'XII-B-U6-INDUSTRY', 'XII-B-U6-TRADE', 'XII-B-U6-LPG'],
            mode: 'explorer',
            concept: '<p>India\'s economic development since Independence is a story best told as a timeline, not a formula — from a stagnant colonial economy, through decades of planned development, to a market-oriented economy after 1991. Step through each period below.</p>',
            formulas: [],
            explorer: {
                type: 'timeline',
                eras: [
                    {
                        period: 'Before 1947', title: 'The Indian Economy at Independence',
                        body: 'Under colonial rule, agriculture stagnated despite being the main livelihood, India\'s traditional handicraft industries were deliberately run down without modern industry replacing them ("de-industrialisation"), foreign trade served British interests (raw materials out, finished British goods in), and demographic indicators — life expectancy, literacy — were extremely poor.',
                        tags: ['Colonial Legacy', 'Stagnant Agriculture', 'De-industrialisation'],
                        insight: 'This is the starting point every later reform is measured against — "development" in this unit means moving away from exactly this state.'
                    },
                    {
                        period: '1950', title: 'A Mixed Economy & the Planning Commission',
                        body: 'Independent India adopted a "mixed economy" — public and private sectors coexisting, with the state taking a leading role in heavy industry and infrastructure. The Planning Commission was set up to design Five-Year Plans for the whole economy.',
                        tags: ['Mixed Economy', 'Planning Commission'],
                        insight: 'This is the economic system referenced in the syllabus as "adopted in the post-independence period" — neither fully state-run nor fully market-driven.'
                    },
                    {
                        period: '1951–1990', title: 'Five-Year Plans: Common Goals',
                        body: 'Across the Plans, four goals recur: <b>Growth</b> (raising the economy\'s capacity to produce), <b>Modernisation</b> (adopting new technology and social outlook), <b>Self-Reliance</b> (avoiding dependence on imports, especially food and capital goods), and <b>Equity</b> (ensuring the poorest also benefit from growth). In agriculture, the <b>New Agricultural Strategy</b> (HYV seeds, irrigation, fertilisers — the "Green Revolution") raised foodgrain output sharply, mainly in Punjab, Haryana and western UP. In industry, the <b>Industrial Policy Resolution (IPR) 1956</b> gave the state a dominant role in heavy industry while reserving many products for <b>Small-Scale Industries (SSI)</b>. Foreign trade stayed restrictive — <b>import substitution</b> aimed to produce domestically what was previously imported.',
                        tags: ['Five-Year Plans', 'Green Revolution', 'IPR 1956', 'SSI', 'Import Substitution'],
                        insight: 'The "License-Permit-Quota Raj" that built up across this period — heavy government control over what firms could produce and import — is exactly what the 1991 reforms later targeted.'
                    },
                    {
                        period: '1991', title: 'The Balance of Payments Crisis',
                        body: 'By 1991, India faced a severe economic crisis: foreign exchange reserves fell to barely cover a few weeks of imports, the fiscal deficit was unsustainable, and inflation was high. India had to airlift gold reserves to secure an emergency IMF loan. This crisis was the immediate trigger for major reform.',
                        tags: ['BOP Crisis', 'IMF Loan'],
                        insight: 'Reforms are rarely adopted purely on economic theory — this crisis is the concrete "why now" behind 1991.'
                    },
                    {
                        period: '1991 onward', title: 'Economic Reforms: Liberalisation, Privatisation, Globalisation (LPG)',
                        body: '<b>Liberalisation</b> reduced government control over industry — licensing was scrapped for most industries, and interest/exchange rates moved closer to market determination. <b>Privatisation</b> reduced the role of the public sector — through disinvestment and allowing private/foreign firms into previously reserved sectors. <b>Globalisation</b> integrated India more closely with the world economy — lower import tariffs, easier foreign investment. <b>Appraisal:</b> reforms are credited with raising GDP growth and foreign investment, but critiqued for slower agricultural growth, jobless growth in some sectors, and rising inequality — the syllabus expects both sides.',
                        tags: ['Liberalisation', 'Privatisation', 'Globalisation'],
                        insight: 'Notice the LPG reforms directly reverse the previous era\'s tools: licensing (Liberalisation reverses it), public-sector dominance (Privatisation reverses it), import substitution (Globalisation reverses it).'
                    },
                    {
                        period: '2016', title: 'Demonetisation',
                        body: 'The government withdrew ₹500 and ₹1000 notes from circulation overnight, aiming to curb black money, fake currency and push toward a less cash-dependent economy. It caused significant short-term disruption, especially to the informal cash-based economy.',
                        tags: ['Demonetisation'],
                        insight: 'A useful contrast to LPG: this was a sudden monetary/administrative move, not a gradual structural reform.'
                    },
                    {
                        period: '2017', title: 'Goods and Services Tax (GST)',
                        body: 'GST replaced a patchwork of central and state indirect taxes (excise duty, VAT, service tax, and more) with a single "one nation, one tax" system, aiming to simplify compliance and reduce the tax-on-tax ("cascading") effect that raised prices under the old system.',
                        tags: ['GST', 'Indirect Tax Reform'],
                        insight: 'GST is the most significant tax reform since 1991 — it belongs on this timeline as a structural reform, alongside (not the same as) the original LPG package.'
                    }
                ]
            },
            practice: [
                { prompt: 'Name one goal of the Five-Year Plans that the LPG reforms arguably worked against, and one they supported.', hint: "Equity is the most contested — critics argue LPG-era growth was less evenly shared; Growth and Modernisation are generally credited to the reforms." }
            ],
            challenge: {
                prompt: 'Reach the GST era at the end of the timeline.',
                check(state, metrics) { return metrics && typeof metrics.eraTitle === 'string' && metrics.eraTitle.indexOf('GST') !== -1; }
            }
        },
        {
            id: 'ied-rural-development',
            module: 'india',
            title: 'Rural Development: Credit, Marketing, Cooperatives & Diversification',
            desc: 'Compare the key levers of rural development named by NCERT — credit, marketing, cooperatives, diversification, and organic farming.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Rural Development',
            syllabusIds: ['XII-B-U7-RURAL'],
            mode: 'explorer',
            concept: "<p>Rural development means raising the standard of living of the rural population, which in India is still predominantly agricultural. NCERT names several specific levers — not a single policy. Compare them below.</p>",
            formulas: [],
            explorer: {
                type: 'scenario',
                scenarios: [
                    {
                        id: 'credit', label: 'Rural Credit', summary: 'Farmers need credit for seeds, fertiliser and equipment — historically from moneylenders at exploitative interest rates.',
                        sections: [
                            { heading: 'The Problem', items: ['Historically dominated by moneylenders charging very high interest', 'Debt cycles trapped farmers across generations'] },
                            { heading: 'The Institutional Response', items: ['Cooperative credit societies', 'Regional Rural Banks and commercial bank branch expansion into villages', "NABARD (National Bank for Agriculture and Rural Development) apex financing"] }
                        ],
                        insight: 'Institutional (formal) credit is cheaper and safer than informal moneylenders — but reach and awareness remain uneven across regions.'
                    },
                    {
                        id: 'marketing', label: 'Rural Marketing', summary: 'Getting produce from the farm to the final buyer at a fair price — historically farmers were exploited by intermediaries.',
                        sections: [
                            { heading: 'The Problem', items: ['Farmers often lack storage, so must sell immediately at low, distress prices', 'Multiple middlemen each take a margin before the produce reaches consumers'] },
                            { heading: 'The Response', items: ['Regulated markets (mandis) to ensure fair, transparent pricing', 'Minimum Support Price (MSP) as a price floor for key crops', 'Better rural roads and storage/warehousing to reduce distress sales'] }
                        ],
                        insight: 'This connects directly to the Price Floor simulator in the Class XI Microeconomics part — MSP is a real-world price floor.'
                    },
                    {
                        id: 'cooperatives', label: 'Role of Cooperatives', summary: 'Farmers pooling resources collectively — for credit, marketing, or processing — to gain bargaining power individuals lack alone.',
                        sections: [
                            { heading: 'What They Do', items: ['Collective purchase of inputs (cheaper in bulk)', 'Collective marketing/processing (e.g. AMUL-style dairy cooperatives)', 'Collective access to credit and storage'] }
                        ],
                        insight: 'The dairy cooperative movement (Operation Flood, AMUL) is NCERT\'s flagship success story for this lever.'
                    },
                    {
                        id: 'diversification', label: 'Agricultural Diversification', summary: 'Reducing over-dependence on crop farming alone by expanding into allied and non-farm rural activities.',
                        sections: [
                            { heading: 'Allied Activities', items: ['Animal husbandry (dairy, poultry)', 'Fisheries', 'Horticulture (fruits, vegetables, flowers)'] },
                            { heading: 'Non-Farm Employment', items: ['Rural industry and services reduce disguised unemployment in agriculture'] }
                        ],
                        insight: 'Diversification spreads risk — a bad crop year hurts less if a household also earns from dairy or a non-farm trade.'
                    },
                    {
                        id: 'organic', label: 'Organic Farming', summary: 'Farming without synthetic chemical fertilisers/pesticides — an alternative, more sustainable production method.',
                        sections: [
                            { heading: 'Merits', items: ['Environmentally sustainable — no chemical runoff', 'Often lower input cost over time', 'Growing premium export/domestic market'] },
                            { heading: 'Challenges', items: ['Yields can be lower during the transition period', 'Certification and market access take time to build'] }
                        ],
                        insight: 'Organic farming links this topic directly to Sustainable Economic Development — the next explorer in this module.'
                    }
                ]
            },
            practice: [
                { prompt: 'Which lever most directly addresses a farmer being forced to sell at a low price right after harvest?', hint: 'Rural Marketing (storage, MSP, regulated markets) — Rural Credit addresses a different problem (input finance).' }
            ]
        },
        {
            id: 'ied-sustainable-development',
            module: 'india',
            title: 'Sustainable Economic Development',
            desc: 'The tension between growth and the environment — resource use, environmental impact, global warming, and strategies for sustainability.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Sustainable Economic Development',
            syllabusIds: ['XII-B-U7-SUSTAINABLE'],
            mode: 'explorer',
            concept: '<p>Development that meets today\'s needs can strain the resources tomorrow\'s generation will need. <b>Sustainable development</b> tries to grow the economy without permanently damaging that capacity. Compare the dimensions of this trade-off below.</p>',
            formulas: [],
            explorer: {
                type: 'scenario',
                scenarios: [
                    {
                        id: 'meaning', label: 'What is Sustainable Development?', summary: 'Development that meets the needs of the present generation without compromising the ability of future generations to meet their own needs.',
                        sections: [{ heading: 'Core Idea', items: ['Growth today should not permanently deplete the resource base future generations depend on', 'Applies to renewable resources (forests, fisheries — can be overused faster than they regenerate) and non-renewable ones (fossil fuels — finite by definition)'] }],
                        insight: 'This one-sentence definition is the anchor for every other scenario in this explorer — each is a specific way growth can undermine it.'
                    },
                    {
                        id: 'resource-effects', label: 'Effects of Development on Resources', summary: 'Rising production and consumption place direct pressure on land, water, forests and minerals.',
                        sections: [{ heading: 'Examples', items: ['Groundwater depletion from intensive irrigation', 'Deforestation for agricultural land, timber and urban expansion', 'Soil degradation from overuse of chemical fertilisers'] }],
                        insight: 'Notice these are largely the same resources the Green Revolution and industrial growth (covered in the previous Development Experience explorer) relied on most heavily.'
                    },
                    {
                        id: 'environment', label: 'Effects on the Environment', summary: 'Beyond resource depletion, production and consumption also generate pollution and waste that the environment must absorb.',
                        sections: [{ heading: 'Examples', items: ['Air and water pollution from industry and vehicles', 'Waste generation outpacing safe disposal capacity in fast-growing cities'] }],
                        insight: 'Environmental damage is often a cost borne by people who did not benefit from the activity that caused it — an equity dimension the syllabus expects you to note.'
                    },
                    {
                        id: 'global-warming', label: 'Global Warming', summary: 'Rising greenhouse gas concentrations (mainly from burning fossil fuels) trap more heat, raising global temperatures with wide-ranging consequences.',
                        sections: [{ heading: 'Consequences', items: ['More extreme and unpredictable weather', 'Rising sea levels threatening coastal areas', 'Impacts on agricultural productivity and water availability'] }],
                        insight: 'Global warming is the clearest example of a problem no single country can solve alone — development choices in one country affect all others.'
                    },
                    {
                        id: 'strategies', label: 'Strategies for Sustainability', summary: 'Policy and behavioural responses aimed at growing the economy while protecting the resource base.',
                        sections: [{ heading: 'Approaches', items: ['Shifting to renewable energy (solar, wind) instead of fossil fuels', 'Substituting cleaner fuels (LPG/CNG) for traditional biomass (firewood, dung cakes)', 'Afforestation and community forest protection (e.g. the Chipko movement)', 'More efficient, judicious use of scarce resources like water'] }],
                        insight: 'This connects back to Class XI Microeconomics — every strategy here is really a change in relative prices or incentives (e.g. cheaper renewable energy, taxes/subsidies) nudging producers and consumers toward less resource-intensive choices.'
                    }
                ]
            },
            practice: [
                { prompt: 'Give one example of a strategy that addresses BOTH resource depletion and global warming at once.', hint: 'Shifting to renewable/solar energy — it reduces fossil-fuel depletion AND cuts the greenhouse gas emissions driving global warming.' }
            ]
        },
        {
            id: 'ied-comparison-neighbours',
            module: 'india',
            title: 'Development Comparison: India, Pakistan & China',
            desc: 'Enter (or edit) growth, population, sectoral and HDI figures for India, Pakistan and China and compare them live.',
            class: 'XII', part: 'B', unit: 8, unitTitle: 'Development Experience of India — A Comparison with Neighbours', topicLabel: 'India / Pakistan / China Comparison',
            syllabusIds: ['XII-B-U8-COMPARISON'],
            mode: 'datalab',
            concept: '<p>India, Pakistan and China had broadly comparable starting points around the mid-20th century but followed very different development strategies — China\'s state-led, export-oriented industrialisation moved earliest and fastest; India\'s democratic, more gradual reform path; Pakistan\'s more volatile growth and heavier reliance on agriculture and remittances. The table below uses illustrative figures — edit them with current World Bank/UNDP data for an exact, up-to-date comparison — but the comparison structure itself (growth, demography, sectoral structure, HDI) is exactly the one NCERT asks for.</p>',
            formulas: ['Human Development Index (HDI) combines income, education and life-expectancy indicators into a single 0–1 score'],
            dataLab: {
                columns: [
                    { id: 'country', label: 'Country', type: 'text', default: 'Country' },
                    { id: 'growth', label: 'GDP Growth Rate', type: 'number', step: 0.1, min: -10, max: 15, unit: '%', default: 5 },
                    { id: 'population', label: 'Population', type: 'number', step: 1, min: 0, unit: 'million', default: 100 },
                    { id: 'agriShare', label: 'Agriculture Share of GDP', type: 'number', step: 0.5, min: 0, max: 60, unit: '%', default: 15 },
                    { id: 'hdi', label: 'HDI', type: 'number', step: 0.01, min: 0, max: 1, default: 0.6 }
                ],
                minRows: 3,
                maxRows: 6,
                addRowDefault: { country: 'New Country', growth: 5, population: 100, agriShare: 15, hdi: 0.6 },
                defaultRows: [
                    { country: 'India', growth: 7.0, population: 1428, agriShare: 16, hdi: 0.64 },
                    { country: 'Pakistan', growth: 2.4, population: 240, agriShare: 22, hdi: 0.54 },
                    { country: 'China', growth: 5.0, population: 1411, agriShare: 7, hdi: 0.79 }
                ],
                calculate(rows) {
                    const byHDI = [...rows].sort((a, b) => b.hdi - a.hdi);
                    const byGrowth = [...rows].sort((a, b) => b.growth - a.growth);
                    // All three measures sit on ONE shared 0–100 axis (GDP growth in %,
                    // HDI×100, agriculture share in %). With a second y-axis the grouped
                    // bars of the two axes were drawn on top of each other and hid one
                    // another; one axis plus value labels keeps every bar visible and
                    // honest. Growth is small next to HDI×100 — the label reads the value.
                    return {
                        traces: [
                            { x: rows.map(r => r.country), y: rows.map(r => r.growth), name: 'GDP Growth Rate (%)', type: 'bar', marker: { color: '#2563eb' }, text: rows.map(r => fmt(r.growth, 1)), textposition: 'outside' },
                            { x: rows.map(r => r.country), y: rows.map(r => r.hdi * 100), name: 'HDI (×100)', type: 'bar', marker: { color: '#f59e0b' }, text: rows.map(r => fmt(r.hdi * 100, 0)), textposition: 'outside' },
                            { x: rows.map(r => r.country), y: rows.map(r => r.agriShare), name: 'Agriculture Share of GDP (%)', type: 'bar', marker: { color: '#84cc16' }, text: rows.map(r => fmt(r.agriShare, 1)), textposition: 'outside' }
                        ],
                        layout: {
                            xaxis: { title: 'Country' },
                            yaxis: { title: 'Value (% or HDI × 100)', range: [0, 100] },
                            barmode: 'group'
                        },
                        stats: [
                            { label: 'Highest HDI', value: `${byHDI[0].country} (${fmt(byHDI[0].hdi, 2)})` },
                            { label: 'Fastest GDP Growth', value: `${byGrowth[0].country} (${fmt(byGrowth[0].growth, 1)}%)` },
                            { label: 'Most Agriculture-Dependent', value: `${[...rows].sort((a, b) => b.agriShare - a.agriShare)[0].country}` }
                        ],
                        metrics: Object.fromEntries(rows.map(r => [(r.country || '').toLowerCase() + 'HDI', r.hdi])),
                        interpretation: `${byHDI[0].country} has the highest Human Development Index here, while ${byGrowth[0].country} shows the fastest GDP growth — a reminder that fast growth and high human development don't automatically move together; growth has to translate into health, education and income gains to raise HDI.`
                    };
                }
            },
            practice: [
                { prompt: "Raise India's Agriculture Share of GDP while lowering China's. What does that suggest about each economy's structure?", hint: 'A lower agriculture share generally signals a more industrialised/services-driven economy — part of why comparing sectoral structure matters alongside growth and HDI.' }
            ],
            challenge: {
                prompt: "Edit the table so India's HDI value exceeds China's.",
                check(state, metrics) { return metrics && typeof metrics.indiaHDI === 'number' && typeof metrics.chinaHDI === 'number' && metrics.indiaHDI > metrics.chinaHDI; }
            }
        }
        ,{
            id: 'ied-colonial-legacy',
            module: 'india',
            title: 'The Indian Economy at Independence: The Colonial Legacy',
            desc: 'Cards on what colonial rule left behind: stagnant agriculture, de-industrialisation, a trade pattern that served Britain, and a weak demographic base.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'Colonial Legacy at Independence',
            syllabusIds: ['XII-B-U6-INDEPENDENCE'],
            mode: 'explorer',
            concept: '<p>At Independence in 1947 India\'s economy bore the marks of colonial policy. <b>Agriculture</b> employed most workers but stagnated; the <b>zamindari</b> system gave landlords rent without a reason to invest. Traditional <b>handicrafts declined</b> under competition from British factory goods (<b>de-industrialisation</b>) while modern industry stayed small, with a weak capital-goods base. <b>Foreign trade</b> was organised for Britain — raw materials out, finished goods in — and the export surplus paid British costs (the <b>drain of wealth</b>). Infrastructure such as railways mainly served colonial needs. <b>Demographic indicators</b> — birth and death rates, infant mortality, literacy — were very poor.</p>',
            formulas: ['Colonial pattern: raw materials out, finished goods in', 'Export surplus used for British costs = drain of wealth'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Under colonial rule the main aim of Britain\'s economic policy in India was to…', options: ['Serve British industrial and commercial interests', 'Industrialise India quickly', 'Raise the living standards of Indians'], correctIndex: 0, explain: 'India was run as a supplier of raw materials and a market for British manufactured goods.' },
                    { prompt: 'India\'s traditional handicraft industries declined mainly because of…', options: ['Competition from cheap machine-made British goods and discriminatory tariffs', 'A fall in Indian demand for cloth', 'Government support for handicraft exports'], correctIndex: 0, explain: 'British policy opened India to cheap factory goods while taxing Indian finished goods abroad.' },
                    { prompt: '\'De-industrialisation\' under colonial rule means…', options: ['The decline of India\'s traditional industries without modern industry replacing them', 'Factories closing because of strikes', 'Workers moving from services to agriculture'], correctIndex: 0, explain: 'Old crafts shrank, but a modern industrial base was not built in their place.' },
                    { prompt: 'In the colonial period India mainly exported…', options: ['Raw materials such as cotton, jute and indigo', 'Machinery and capital goods', 'Finished cotton cloth'], correctIndex: 0, explain: 'India supplied raw materials to British industry.' },
                    { prompt: 'In the colonial period India mainly imported…', options: ['Finished consumer goods such as cloth and light machinery from Britain', 'Raw cotton and jute', 'Only foodgrains'], correctIndex: 0, explain: 'India was a market for British manufactures.' },
                    { prompt: 'India had a large export surplus in the colonial period, yet it did not bring wealth into the country because it was used to…', options: ['Pay for Britain\'s administrative costs, wars, interest and pensions (the \'drain of wealth\')', 'Build Indian factories', 'Pay Indian farmers'], correctIndex: 0, explain: 'The surplus was drained to Britain without equal return.' },
                    { prompt: 'At Independence the occupational structure of India was…', options: ['Most workers depended on agriculture, with small shares in industry and services', 'Most workers were in manufacturing', 'Most workers were in services'], correctIndex: 0, explain: 'A very large share of the workforce depended on farming.' },
                    { prompt: 'The Zamindari system kept farm productivity low mainly because…', options: ['Zamindars collected rent but invested little in the land, and cultivators had little security', 'Zamindars invested heavily in irrigation', 'Farmers owned the land and paid no revenue'], correctIndex: 0, explain: 'Little incentive or security meant little improvement.' },
                    { prompt: 'British-built railways mainly…', options: ['Served colonial interests by moving raw materials to ports and troops, though they also linked markets', 'Were built to promote Indian manufacturing', 'Were free for Indian traders'], correctIndex: 0, explain: 'Infrastructure was built for the colonial economy first.' },
                    { prompt: 'Which describes India\'s demography at Independence?', options: ['High birth and death rates, very high infant mortality and low literacy', 'Low birth rate and high literacy', 'Low death rate and long life expectancy'], correctIndex: 0, explain: 'Health and education indicators were very poor.' },
                    { prompt: 'Indian agriculture at Independence was…', options: ['Stagnant, with low productivity despite being the main livelihood', 'Highly mechanised and growing fast', 'Fully irrigated'], correctIndex: 0, explain: 'Low productivity and little investment kept it stagnant.' },
                    { prompt: 'Modern industry at Independence was…', options: ['Limited, with a weak capital-goods base', 'Strong in capital goods', 'Mostly state-owned'], correctIndex: 0, explain: 'Later plans stressed heavy industry to correct this.' }
            ] },
            practice: [
                { prompt: 'Why is the colonial period the baseline against which Indian development is judged?', hint: 'Later plans aimed to correct its legacy of stagnant agriculture, weak industry, poverty and poor health and education.' }
            ]
        }
        ,{
            id: 'ied-system-planning',
            module: 'india',
            title: 'Economic System and the Goals of the Five-Year Plans',
            desc: 'Cards on capitalist, socialist and mixed systems, the Planning Commission, and the four goals — growth, modernisation, self-reliance, equity.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'Mixed Economy & Plan Goals',
            syllabusIds: ['XII-B-U6-SYSTEM', 'XII-B-U6-PLANS'],
            mode: 'explorer',
            concept: '<p>India adopted a <b>mixed economy</b>: the <b>public sector</b> led in heavy industry and infrastructure, while the <b>private sector</b> continued in other areas. The <b>Planning Commission</b> (1950) prepared <b>Five-Year Plans</b> that pursued four recurring goals: <b>growth</b> (higher productive capacity), <b>modernisation</b> (new technology and social outlook), <b>self-reliance</b> (less dependence on imports) and <b>equity</b> (benefits reaching the poor).</p><p>In a <b>capitalist</b> economy resources are privately owned and allocated by markets; in a <b>socialist</b> economy the state owns them and plans production.</p>',
            formulas: ['Mixed economy = public sector + private sector', 'Plan goals: Growth, Modernisation, Self-reliance, Equity'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'An economy in which public and private sectors exist together is a…', options: ['Mixed economy', 'Capitalist economy', 'Socialist economy'], correctIndex: 0, explain: 'India adopted a mixed economy.' },
                    { prompt: 'India chose a mixed economy because it wanted…', options: ['State-led development of basic industries and a role for private enterprise', 'No private firms', 'A free market with no government role'], correctIndex: 0, explain: 'It combined state direction with private initiative.' },
                    { prompt: 'In a capitalist economy resources are mainly…', options: ['Privately owned and allocated through markets', 'Owned by the state and allocated by planners', 'Allocated by custom'], correctIndex: 0, explain: 'Markets and prices guide allocation.' },
                    { prompt: 'In a socialist economy…', options: ['The state owns the means of production and decides what, how and for whom to produce', 'All production is for export', 'Prices alone decide everything'], correctIndex: 0, explain: 'Central decisions replace market decisions.' },
                    { prompt: 'The body set up in 1950 to prepare Five-Year Plans was the…', options: ['Planning Commission', 'Finance Commission', 'Reserve Bank of India'], correctIndex: 0, explain: 'The Planning Commission designed the Plans.' },
                    { prompt: 'Raising the economy\'s capacity to produce goods and services is the goal of…', options: ['Growth', 'Modernisation', 'Self-reliance', 'Equity'], correctIndex: 0, explain: 'Growth means rising productive capacity and output.' },
                    { prompt: 'Adopting new technology and a changed social outlook, such as women\'s role in work, is…', options: ['Growth', 'Modernisation', 'Self-reliance', 'Equity'], correctIndex: 1, explain: 'Modernisation covers both technology and social change.' },
                    { prompt: 'Reducing dependence on imports, especially of food and capital goods, is…', options: ['Growth', 'Modernisation', 'Self-reliance', 'Equity'], correctIndex: 2, explain: 'Self-reliance means producing key goods at home.' },
                    { prompt: 'Ensuring that the benefits of growth reach the poor and inequality falls is…', options: ['Growth', 'Modernisation', 'Self-reliance', 'Equity'], correctIndex: 3, explain: 'Equity concerns the fair sharing of gains.' },
                    { prompt: 'Heavy industry and basic infrastructure were mainly assigned to the…', options: ['Public sector', 'Private sector', 'Household sector'], correctIndex: 0, explain: 'The state took the lead in heavy industry.' },
                    { prompt: 'Why do planners pursue several goals together rather than only growth?', options: ['Growth alone may leave the poor behind; the goals are meant to support each other', 'Because growth is unimportant', 'Because the law requires four goals'], correctIndex: 0, explain: 'Balanced development needs more than output growth.' },
                    { prompt: 'Which of these was NOT a goal of the Five-Year Plans?', options: ['Maximising foreign debt', 'Growth', 'Equity', 'Self-reliance'], correctIndex: 0, explain: 'Debt was never a goal; self-reliance aimed to avoid dependence.' }
            ] },
            practice: [
                { prompt: 'Give one policy for each of the four plan goals.', hint: 'Growth: heavy industry; Modernisation: new technology; Self-reliance: import substitution; Equity: land reform.' }
            ]
        }
        ,{
            id: 'ied-agriculture-reforms',
            module: 'india',
            title: 'Agriculture 1950–90: Land Reforms and the Green Revolution',
            desc: 'Sort institutional reforms from technological change, and weigh what the new agricultural strategy achieved and left undone.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'Agriculture: Land Reform & Green Revolution',
            syllabusIds: ['XII-B-U6-AGRICULTURE'],
            mode: 'explorer',
            concept: '<p>Agricultural policy had two strands. <b>Institutional reforms</b> changed land relations: abolition of intermediaries (zamindari), <b>tenancy reform</b>, <b>land ceilings</b> and <b>consolidation of holdings</b>. The <b>new agricultural strategy</b> (the <b>Green Revolution</b>, from the mid-1960s) used <b>high-yielding variety seeds</b>, chemical fertilisers and assured irrigation, backed by <b>subsidies</b> and a <b>minimum support price</b>. It raised foodgrain output and <b>marketable surplus</b> and cut food imports, but benefits were uneven across regions, crops and farm sizes, and agriculture still employed a large share of workers.</p>',
            formulas: ['Institutional: abolish intermediaries, tenancy reform, land ceiling, consolidation', 'Technological: HYV seeds + fertiliser + irrigation (Green Revolution)'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Abolition of zamindari (intermediaries) is a…', options: ['Land reform (institutional change)', 'Green Revolution technology', 'Price support measure'], correctIndex: 0, explain: 'It changed who holds rights over land.' },
                    { prompt: 'A legal limit on how much land one person may own is a…', options: ['Land ceiling', 'Tenancy reform', 'Consolidation of holdings'], correctIndex: 0, explain: 'Ceilings aim to spread land more evenly.' },
                    { prompt: 'Giving tenants security of tenure and fair rent is…', options: ['Land ceiling', 'Tenancy reform', 'Consolidation of holdings'], correctIndex: 1, explain: 'Tenancy reform protects those who farm rented land.' },
                    { prompt: 'Joining scattered small plots into a compact holding is…', options: ['Land ceiling', 'Tenancy reform', 'Consolidation of holdings'], correctIndex: 2, explain: 'Consolidation reduces fragmentation of land.' },
                    { prompt: 'Which of these is a technological, not an institutional, change?', options: ['High-yielding variety (HYV) seeds', 'Abolition of zamindari', 'Land ceiling'], correctIndex: 0, explain: 'Seeds and inputs are technology; land rights are institutions.' },
                    { prompt: 'The Green Revolution relied mainly on…', options: ['HYV seeds, chemical fertilisers and assured irrigation', 'Textile mills', 'Foodgrain imports'], correctIndex: 0, explain: 'New seeds needed fertiliser and water to deliver high yields.' },
                    { prompt: 'The Green Revolution of the mid-1960s first succeeded mainly in…', options: ['Wheat, in Punjab, Haryana and western Uttar Pradesh', 'Pulses everywhere', 'Jute in Bengal'], correctIndex: 0, explain: 'Benefits were concentrated in certain crops and regions.' },
                    { prompt: 'An economic implication of the Green Revolution was…', options: ['Higher foodgrain output and marketable surplus, reducing food imports', 'Lower food production', 'Less fertiliser use'], correctIndex: 0, explain: 'India moved towards self-sufficiency in foodgrains.' },
                    { prompt: 'A criticism of the Green Revolution is that…', options: ['Benefits were uneven across regions, crops and farm sizes', 'It raised no output', 'It abolished irrigation'], correctIndex: 0, explain: 'Regional and farm-size inequalities widened.' },
                    { prompt: 'Marketable surplus is…', options: ['The part of farm output that farmers sell in the market', 'Total farm output', 'Output kept for own use'], correctIndex: 0, explain: 'More output per farm raises what reaches the market.' },
                    { prompt: 'A Minimum Support Price (MSP) is…', options: ['A floor price at which the government buys specified crops', 'A ceiling price', 'A free seed scheme'], correctIndex: 0, explain: 'It protects farmers from price falls.' },
                    { prompt: 'Subsidies on fertiliser, power and credit were given to…', options: ['Encourage farmers to adopt new technology', 'Discourage input use', 'Reduce output'], correctIndex: 0, explain: 'Lower input costs made new methods affordable.' },
                    { prompt: 'Why did the share of workers in agriculture fall only slowly while its GDP share fell fast?', options: ['Industry and services did not create enough jobs to absorb surplus farm labour', 'Farm work became more productive for everyone', 'Workers preferred agriculture'], correctIndex: 0, explain: 'Jobs outside agriculture grew too slowly.' },
                    { prompt: 'Land reforms had limited success in many states mainly because of…', options: ['Weak implementation, landlord resistance and legal loopholes', 'Excellent implementation', 'An abundance of land'], correctIndex: 0, explain: 'Laws existed but enforcement was uneven.' }
            ] },
            practice: [
                { prompt: 'Why can the same Green Revolution raise national output and also raise regional inequality?', hint: 'It needed assured irrigation and inputs, so it spread first to regions and farmers that already had them.' }
            ]
        }
        ,{
            id: 'ied-industry-policy',
            module: 'india',
            title: 'Industrial Policy 1950–90: IPR 1956, Licensing and Small-Scale Industries',
            desc: 'Cards on the three schedules of IPR 1956, licensing, the role of the public sector, small-scale industries and the problems of the controlled regime.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'Industrial Policy, IPR 1956 & SSI',
            syllabusIds: ['XII-B-U6-INDUSTRY'],
            mode: 'explorer',
            concept: '<p>The <b>Industrial Policy Resolution 1956</b> sorted industries into <b>three schedules</b>: A (reserved for the state), B (state-led, private firms supplementing) and C (the rest, left to the private sector under licensing). <b>Licensing</b> controlled entry, capacity and product mix; the <b>MRTP Act (1969)</b> curbed concentration of economic power. <b>Small-scale industries</b>, defined by a limit on investment in machinery, were protected through reserved products because they generate <b>employment</b> from less capital. Over time delays, red tape and weak competition — the <b>Licence-Permit-Quota Raj</b> — and losses in many public enterprises became problems.</p>',
            formulas: ['IPR 1956: Schedule A = state, B = state-led + private, C = private', 'Licensing + MRTP = control of entry and concentration'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'The Industrial Policy Resolution 1956 divided industries into…', options: ['Three schedules (A, B and C)', 'Two lists', 'No categories'], correctIndex: 0, explain: 'The schedules set the roles of state and private sector.' },
                    { prompt: 'Industries in Schedule A of IPR 1956 were…', options: ['Reserved for the state (exclusive public sector)', 'Left to the private sector', 'Open to all'], correctIndex: 0, explain: 'Schedule A: state-owned industries.' },
                    { prompt: 'In Schedule B industries the state would set up new units but…', options: ['Private firms could supplement the state\'s effort', 'Only foreign firms could operate', 'Nobody else could join'], correctIndex: 0, explain: 'Schedule B was state-led with private supplementation.' },
                    { prompt: 'Industries in Schedule C were…', options: ['Left to the private sector, subject to licensing and regulation', 'Run only by the state', 'Banned'], correctIndex: 0, explain: 'The rest of industry stayed private but regulated.' },
                    { prompt: 'Industrial licensing required firms to…', options: ['Obtain government permission to start, expand or change products', 'Register their exports only', 'Pay no taxes'], correctIndex: 0, explain: 'Licences controlled entry and capacity.' },
                    { prompt: 'A small-scale industry is defined mainly by…', options: ['A limit on investment in plant and machinery', 'The number of customers', 'The owner\'s nationality'], correctIndex: 0, explain: 'The investment ceiling decided the category.' },
                    { prompt: 'A key role of small-scale industries is…', options: ['Generating employment, since they use more labour per unit of capital', 'Capital-intensive mass production', 'Creating monopolies'], correctIndex: 0, explain: 'They are labour-intensive.' },
                    { prompt: 'Certain products were reserved for small-scale producers to…', options: ['Protect them from large-firm competition and promote employment', 'Discourage them', 'Increase imports'], correctIndex: 0, explain: 'Reservation was a protective policy.' },
                    { prompt: 'Import substitution protected domestic industry by…', options: ['Imposing tariffs and quotas on imports', 'Subsidising imports', 'Removing all tariffs'], correctIndex: 0, explain: 'Imports became costlier or limited.' },
                    { prompt: 'A problem of the pre-1991 licensing regime was…', options: ['Delays, red tape and weak competition (the \'Licence-Permit-Quota Raj\')', 'Too many exports', 'Excess competition'], correctIndex: 0, explain: 'Controls slowed investment and efficiency.' },
                    { prompt: 'The MRTP Act 1969 aimed to…', options: ['Prevent concentration of economic power in large business houses', 'Promote monopolies', 'Encourage imports'], correctIndex: 0, explain: 'It was meant to curb monopoly power.' },
                    { prompt: 'Public sector enterprises were expected to…', options: ['Build basic and heavy industries and infrastructure that private firms might not undertake', 'Make profit only', 'Provide only consumer goods'], correctIndex: 0, explain: 'The state filled gaps in capital and heavy industry.' },
                    { prompt: 'A common criticism of public sector enterprises was…', options: ['Many ran at a loss with poor efficiency', 'They were too profitable', 'They employed nobody'], correctIndex: 0, explain: 'Weak incentives hurt performance.' }
            ] },
            practice: [
                { prompt: 'Why did India protect small-scale industries even though large firms can produce more cheaply?', hint: 'Small units use more labour per unit of capital, so they create more jobs where capital is scarce.' }
            ]
        }
        ,{
            id: 'ied-foreign-trade-policy',
            module: 'india',
            title: 'Foreign Trade Policy 1947–90: Import Substitution',
            desc: 'Cards on tariffs, quotas, import substitution, export pessimism and why the inward-looking policy ended in the 1991 crisis.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'Foreign Trade Policy 1947–90',
            syllabusIds: ['XII-B-U6-TRADE'],
            mode: 'explorer',
            concept: '<p>Before 1991 India followed an <b>inward-looking</b> trade policy built on <b>import substitution</b>: domestic industry was protected from imports by <b>tariffs</b> (taxes on imports) and <b>quotas</b> (limits on quantity). Planners feared <b>export pessimism</b> — that India\'s mostly primary exports had poor prospects — and rationed scarce <b>foreign exchange</b> for essential imports such as machinery and oil. Protection nurtured domestic industry but dulled competition and efficiency, and rising import bills with low reserves led to the <b>1991 balance of payments crisis</b>.</p>',
            formulas: ['Import substitution = tariffs + quotas to protect domestic industry', 'Scarce foreign exchange → rationed for essential imports'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Import substitution means…', options: ['Producing at home goods that would otherwise be imported', 'Importing everything', 'Subsidising exports only'], correctIndex: 0, explain: 'Domestic production replaces imports.' },
                    { prompt: 'Which are tools of import substitution?', options: ['Tariffs and import quotas', 'Free trade agreements', 'Export subsidies only'], correctIndex: 0, explain: 'Both restrict imports.' },
                    { prompt: 'A tariff is…', options: ['A tax on imports', 'A limit on the quantity imported', 'A subsidy on exports'], correctIndex: 0, explain: 'Tariffs raise the price of imports.' },
                    { prompt: 'A quota is…', options: ['A limit on the quantity of a good that may be imported', 'A tax on imports', 'A gift from abroad'], correctIndex: 0, explain: 'Quotas cap physical quantities.' },
                    { prompt: '\'Export pessimism\' was the belief that…', options: ['India\'s exports, mostly primary goods, had poor growth prospects, so growth should not depend on them', 'Exports would grow rapidly', 'India should export nothing'], correctIndex: 0, explain: 'This view supported inward-looking policy.' },
                    { prompt: 'A result of import substitution was…', options: ['Protected domestic industries but weaker pressure to be efficient', 'Rapidly rising exports', 'No domestic industry'], correctIndex: 0, explain: 'Protection reduced competition.' },
                    { prompt: 'The 1991 BoP crisis was linked to…', options: ['Low foreign exchange reserves, a large deficit and a rising oil import bill', 'A big trade surplus', 'Excess foreign exchange'], correctIndex: 0, explain: 'Reserves fell to a few weeks of imports.' },
                    { prompt: 'India\'s imports in the 1950s and 60s included…', options: ['Foodgrains, machinery and capital goods', 'Software services', 'Only luxury goods'], correctIndex: 0, explain: 'Development needed machinery, and food was short.' },
                    { prompt: 'Protecting domestic industry from foreign competition is called…', options: ['Protectionism', 'Liberalisation', 'Globalisation'], correctIndex: 0, explain: 'Protectionism uses tariffs, quotas and bans.' },
                    { prompt: 'Why was foreign exchange scarcity a worry for planners?', options: ['Essential imports such as oil and capital goods had to be paid for in foreign exchange', 'Because India had too much of it', 'Because the rupee was not used'], correctIndex: 0, explain: 'Scarcity limited what could be imported.' },
                    { prompt: 'A feature of pre-1991 trade policy was…', options: ['Inward-looking, with state control over trade and foreign exchange', 'Open and export-led', 'No regulation at all'], correctIndex: 0, explain: 'Trade was tightly regulated.' }
            ] },
            practice: [
                { prompt: 'What is the difference between a tariff and a quota?', hint: 'A tariff taxes imports (raising price); a quota limits the quantity allowed.' }
            ]
        }
        ,{
            id: 'ied-reforms-lpg',
            module: 'india',
            title: 'The 1991 Reforms: Sort the Measures, Appraise the Results',
            desc: 'Classify reform measures as liberalisation, privatisation or globalisation, then weigh merits and criticisms and place demonetisation and GST.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'LPG Reforms: Classify & Appraise',
            syllabusIds: ['XII-B-U6-LPG'],
            mode: 'explorer',
            concept: '<p>After the 1991 crisis India adopted the <b>LPG</b> reforms. <b>Liberalisation</b> removed controls: licensing abolished for most industries, financial and tax reform, easier trade and investment. <b>Privatisation</b> cut the state\'s role: disinvestment and fewer areas reserved for the public sector. <b>Globalisation</b> linked India to the world economy: outsourcing, WTO membership. Appraisal: growth, foreign investment and reserves rose, but agriculture lagged, growth created few jobs and inequality widened. <b>Demonetisation</b> (2016) and <b>GST</b> (2017) are later, separate measures — a sudden currency move and a tax reform.</p>',
            formulas: ['LPG = Liberalisation + Privatisation + Globalisation', 'GST (2017): one destination-based indirect tax'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Abolishing industrial licensing for most industries is…', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 0, explain: 'Licensing removal reduces government control over industry.' },
                    { prompt: 'The government sells part of its shares in a public sector company (disinvestment).', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 1, explain: 'Disinvestment reduces the public sector\'s role.' },
                    { prompt: 'An Indian company handles customer calls for a firm in the USA (outsourcing).', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 2, explain: 'Outsourcing links the economy with the world economy.' },
                    { prompt: 'Banks are allowed to fix many of their own interest rates (financial sector reform).', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 0, explain: 'Deregulation is liberalisation.' },
                    { prompt: 'The list of industries reserved for the public sector is cut sharply.', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 1, explain: 'Opening reserved areas to private firms is privatisation.' },
                    { prompt: 'India joins the World Trade Organization (1995).', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 2, explain: 'Joining the WTO integrates India into world trade rules.' },
                    { prompt: 'Entry restrictions and many price controls on firms are removed.', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 0, explain: 'Removing controls is liberalisation.' },
                    { prompt: 'A majority stake in a public sector firm is sold to private investors.', options: ['Liberalisation', 'Privatisation', 'Globalisation'], correctIndex: 1, explain: 'Ownership moves from the state to private hands.' },
                    { prompt: 'The 1991 reforms were triggered mainly by…', options: ['A balance of payments crisis with very low forex reserves', 'A good harvest', 'A trade surplus'], correctIndex: 0, explain: 'The crisis made reform urgent.' },
                    { prompt: 'A merit claimed for the LPG reforms is…', options: ['Faster GDP growth, more foreign investment and larger forex reserves', 'A boom in agriculture', 'The end of inequality'], correctIndex: 0, explain: 'Growth and external strength improved.' },
                    { prompt: 'A criticism of the LPG reforms is…', options: ['Weak growth in agriculture, jobless growth and widening inequality', 'Slower growth', 'Smaller forex reserves'], correctIndex: 0, explain: 'Gains were uneven across sectors and groups.' },
                    { prompt: 'Demonetisation (November 2016) withdrew…', options: ['₹500 and ₹1000 notes as legal tender', 'All coins', 'Only ₹10 notes'], correctIndex: 0, explain: 'High-value notes ceased to be legal tender overnight.' },
                    { prompt: 'A stated aim of demonetisation was to…', options: ['Curb black money and counterfeit currency and encourage digital payments', 'Raise cash holdings', 'Cut income tax'], correctIndex: 0, explain: 'It targeted cash-based illegality.' },
                    { prompt: 'GST replaced…', options: ['A set of central and state indirect taxes with one destination-based tax', 'Income tax', 'Customs duty'], correctIndex: 0, explain: 'Excise, VAT, service tax and others were merged.' },
                    { prompt: 'GST is a…', options: ['Indirect tax', 'Direct tax'], correctIndex: 0, explain: 'The tax is collected from sellers but borne through prices by buyers.' }
            ] },
            practice: [
                { prompt: 'Why are demonetisation and GST not part of the original LPG package?', hint: 'They came 25 years later: demonetisation was a sudden currency withdrawal and GST a tax reform, not the 1991 structural opening.' }
            ]
        }
        ,{
            id: 'ied-gst-cascade',
            module: 'india',
            title: 'GST and the Cascading Effect of Taxes',
            desc: 'Follow one product through manufacturer, wholesaler and retailer: tax on tax without input credit versus GST on value added only.',
            class: 'XII', part: 'B', unit: 6, unitTitle: 'Development Experience (1947–90) and Economic Reforms since 1991', topicLabel: 'GST and the Cascading Effect',
            syllabusIds: ['XII-B-U6-LPG'],
            mode: 'simulator',
            metricLabels: { taxOld: 'Total tax without credit', taxGst: 'Total tax under GST', priceOld: 'Consumer price without credit', priceGst: 'Consumer price under GST' },
            concept: '<p>Before GST, several taxes were levied one after another and a seller could not claim back the tax already paid on inputs, so tax was charged <b>on tax</b> at every stage — the <b>cascading effect</b>. Under <b>GST</b> each seller charges tax on the full sale price but gets an <b>input tax credit</b> for tax paid on purchases, so tax falls only on the <b>value added</b> at that stage and the total tax equals the rate times the final value added.</p><p>This lab shows the <b>worst case with no credit at all</b> against GST, using the same rupee margins at each stage. The old system did allow partial credits within some taxes, so real old-system distortions were smaller — but the direction and the logic are the same.</p>',
            formulas: ['Without credit: price after tax at stage n = (cost + value added) × (1 + rate), tax on tax compounds', 'GST: tax at each stage = rate × value added at that stage', 'GST total tax = rate × (sum of value added) = rate × pre-tax price of the final good'],
            controls: [
                { id: 'rate', label: 'Tax rate (%)', min: 5, max: 28, step: 1, value: 18, unit: '%' },
                { id: 'v1', label: 'Value added by manufacturer (₹)', min: 50, max: 200, step: 10, value: 100, unit: '' },
                { id: 'v2', label: 'Value added by wholesaler (₹)', min: 10, max: 100, step: 5, value: 20, unit: '' },
                { id: 'v3', label: 'Value added by retailer (₹)', min: 10, max: 100, step: 5, value: 30, unit: '' }
            ],
            compute(v) {
                const t = v.rate / 100;
                const base = v.v1 + v.v2 + v.v3;
                // No credit: each stage's pre-tax price = (tax-inclusive cost of the previous stage) + its own value added
                const c1 = v.v1, tax1 = t * c1, in2 = c1 + tax1;
                const c2 = in2 + v.v2, tax2 = t * c2, in3 = c2 + tax2;
                const c3 = in3 + v.v3, tax3 = t * c3;
                const taxOld = tax1 + tax2 + tax3, priceOld = base + taxOld;
                // GST: tax on value added only
                const g1 = t * v.v1, g2 = t * v.v2, g3 = t * v.v3;
                const taxGst = g1 + g2 + g3, priceGst = base + taxGst;
                const stages = ['Manufacturer', 'Wholesaler', 'Retailer'];
                return {
                    traces: [
                        { type: 'bar', x: stages, y: [tax1, tax2, tax3], name: 'Without input credit (tax on tax)', marker: { color: '#ef4444' } },
                        { type: 'bar', x: stages, y: [g1, g2, g3], name: 'GST (value added only)', marker: { color: '#16a34a' } }
                    ],
                    layout: { barmode: 'group', xaxis: { title: '' }, yaxis: { title: '₹ tax paid at the stage', rangemode: 'tozero' } },
                    metrics: { taxOld, taxGst, priceOld, priceGst },
                    readings: `<div class="reading-row"><span>Pre-tax value of the good</span><b>₹${fmt(base, 0)}</b></div>
                               <div class="reading-row"><span>Total tax without credit</span><b>₹${fmt(taxOld, 2)}</b></div>
                               <div class="reading-row"><span>Total tax under GST</span><b>₹${fmt(taxGst, 2)}</b></div>
                               <div class="reading-row"><span>Extra tax from cascading</span><b>₹${fmt(taxOld - taxGst, 2)}</b></div>
                               <div class="reading-row"><span>Consumer price without credit</span><b>₹${fmt(priceOld, 2)}</b></div>
                               <div class="reading-row"><span>Consumer price under GST</span><b>₹${fmt(priceGst, 2)}</b></div>
                               <div class="reading-row"><span>Effective tax rate without credit</span><b>${fmt(taxOld / base * 100, 1)}%</b></div>
                               <div class="reading-row insight-row">💡 Without credit, tax paid at an earlier stage becomes part of the next stage's cost and is taxed again. With input tax credit each seller is taxed only on the value it adds.</div>`
                };
            },
            practice: [
                { prompt: 'With the default values, how much tax does GST collect in total? Check it against the rate times the pre-tax value.', hint: '18% × (100 + 20 + 30) = ₹27.' },
                { prompt: 'Raise the manufacturer\'s value added. What happens to the gap between the two systems?', hint: 'A larger early-stage base is taxed again at every later stage without credit, so the gap widens.' },
                { prompt: 'Why does the gap exist even if the rate is the same?', hint: 'Without credit, earlier-stage tax is part of later-stage cost and is taxed again (tax on tax).' }
            ],
            challenge: {
                prompt: 'Set a tax rate and values so that the cascading extra tax exceeds ₹50.',
                check(state, metrics) { return !!metrics && metrics.taxOld - metrics.taxGst > 50; }
            }
        }
        ,{
            id: 'ied-human-capital-concepts',
            module: 'india',
            title: 'Human Capital Formation: Meaning, Sources and Role',
            desc: 'Cards on what human capital is, how it differs from physical capital, its sources (education, health, training, migration, information), brain drain and the education sector.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Human Capital: Sources & Role',
            syllabusIds: ['XII-B-U7-HUMAN-CAPITAL'],
            mode: 'explorer',
            concept: '<p><b>Human capital</b> is the stock of skills, knowledge and health embodied in people that raises their productivity. Unlike <b>physical capital</b> (machines, buildings) it cannot be separated from its owner. People become a resource through investment in <b>education</b>, <b>health</b>, <b>on-the-job training</b>, <b>migration</b> and <b>information</b>. Human capital raises growth by lifting labour productivity and allowing new technology to be used. The <b>education sector</b> in India has expanded greatly since Independence, though gaps in quality and access remain, and <b>brain drain</b> can take skills abroad.</p>',
            formulas: ['Sources: education, health, on-the-job training, migration, information', 'Human capital is embodied in people; physical capital is not'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Human capital is…', options: ['The skills, knowledge and health embodied in people that raise their productivity', 'Machinery and buildings used in production', 'Money held by households'], correctIndex: 0, explain: 'People become a resource when investment raises their productive ability.' },
                    { prompt: 'Human capital differs from physical capital because it…', options: ['Is embodied in people and cannot be separated from the person', 'Is made of machines', 'Can be sold separately from its owner'], correctIndex: 0, explain: 'Skills travel with the person, unlike a machine.' },
                    { prompt: 'Which is a source of human capital formation?', options: ['Spending on education', 'Spending on luxury cars', 'Hoarding gold'], correctIndex: 0, explain: 'Education builds knowledge and skills.' },
                    { prompt: 'Spending on health raises human capital by…', options: ['Increasing workers\' efficiency and productive years', 'Reducing the population', 'Reducing demand'], correctIndex: 0, explain: 'Healthier people work better and longer.' },
                    { prompt: 'On-the-job training raises human capital by…', options: ['Adding job-specific skills', 'Reducing the workforce', 'Raising rents'], correctIndex: 0, explain: 'Training builds skills while working.' },
                    { prompt: 'A person moves from a village to a city to earn more. Which source of human capital formation is this?', options: ['Migration', 'Education', 'Health'], correctIndex: 0, explain: 'Migration costs are an investment for higher earnings.' },
                    { prompt: 'Spending on finding out about jobs, wages and courses is…', options: ['Investment in information', 'Investment in health', 'Investment in migration'], correctIndex: 0, explain: 'Better information helps people use their skills well.' },
                    { prompt: 'Brain drain means…', options: ['Emigration of highly skilled people to other countries', 'Arrival of unskilled workers', 'A rise in student numbers'], correctIndex: 0, explain: 'The home country loses the skills it paid to build.' },
                    { prompt: 'Human capital formation raises growth mainly by…', options: ['Raising labour productivity and enabling new technology to be used', 'Lowering savings', 'Cutting the workforce'], correctIndex: 0, explain: 'Skilled workers produce more and adopt technology.' },
                    { prompt: 'Education can be both consumption and investment because it…', options: ['Gives satisfaction now and raises earning capacity later', 'Never raises earnings', 'Is only a cost'], correctIndex: 0, explain: 'Both benefits arise from the same spending.' },
                    { prompt: 'The two most emphasised sources of human capital are…', options: ['Education and health', 'Gold and land', 'Transport and storage'], correctIndex: 0, explain: 'They raise skills and the capacity to work.' },
                    { prompt: 'The Right to Education Act (2009) provides…', options: ['Free and compulsory elementary education for children aged 6–14', 'Free college education for all', 'The closing of private schools'], correctIndex: 0, explain: 'It made elementary education a legal right.' },
                    { prompt: 'The growth of India\'s education sector since Independence has been marked by…', options: ['A large expansion in schools, colleges and enrolment, with gaps in quality and access remaining', 'No change in enrolment', 'Closure of universities'], correctIndex: 0, explain: 'Quantity grew faster than quality in many places.' }
            ] },
            practice: [
                { prompt: 'Why is spending on a child\'s education called an investment and not only consumption?', hint: 'It gives satisfaction now and raises the child\'s productivity and earnings later.' }
            ]
        }
        ,{
            id: 'ied-employment-types',
            module: 'india',
            title: 'Employment: Formal and Informal Work, Problems and Policies',
            desc: 'Classify workers (self-employed, regular salaried, casual), formal vs informal, and test yourself on WPR, unemployment, jobless growth and employment policy.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Employment: Types, Problems & Policies',
            syllabusIds: ['XII-B-U7-EMPLOYMENT'],
            mode: 'explorer',
            concept: '<p>Workers are <b>self-employed</b>, <b>regular salaried employees</b> or <b>casual wage labourers</b>. The <b>formal (organised) sector</b> has registered firms, regular pay and legal and social protection; the <b>informal sector</b> does not. Most Indian workers are informal. Problems include <b>jobless growth</b>, <b>casualisation</b> and <b>disguised unemployment</b> in agriculture. Policy responses include public works guaranteeing wage work and <b>skill development</b> to raise employability. The <b>workforce participation rate</b> is workers as a percentage of the population; the <b>unemployment rate</b> is the unemployed as a percentage of the labour force.</p>',
            formulas: ['WPR = Workers ÷ Population × 100', 'Unemployment rate = Unemployed ÷ Labour force × 100', 'Labour force = Employed + Unemployed'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'A worker in a registered firm with a regular wage and social security is in the…', options: ['Formal sector', 'Informal sector'], correctIndex: 0, explain: 'Formal work has registration, regular pay and protection.' },
                    { prompt: 'A street vendor with no social security is in the…', options: ['Formal sector', 'Informal sector'], correctIndex: 1, explain: 'Informal workers lack job security and legal protection.' },
                    { prompt: 'A construction labourer hired by the day is a…', options: ['Casual wage labourer', 'Regular salaried employee', 'Self-employed'], correctIndex: 0, explain: 'Casual workers are hired for short periods.' },
                    { prompt: 'A farmer cultivating his own land is…', options: ['Regular salaried employee', 'Casual wage labourer', 'Self-employed'], correctIndex: 2, explain: 'Self-employed people run their own enterprise.' },
                    { prompt: 'A teacher in a government school paid a monthly salary is a…', options: ['Regular salaried employee', 'Casual wage labourer', 'Self-employed'], correctIndex: 0, explain: 'Regular salaried work has a fixed wage and continuity.' },
                    { prompt: 'The workforce participation rate (WPR) is…', options: ['Workers as a percentage of the population', 'Workers as a percentage of the labour force', 'Unemployed as a percentage of the labour force'], correctIndex: 0, explain: 'WPR = workers ÷ population × 100.' },
                    { prompt: 'The unemployment rate is…', options: ['Unemployed as a percentage of the labour force', 'Unemployed as a percentage of the population'], correctIndex: 0, explain: 'The labour force is employed plus unemployed.' },
                    { prompt: 'A full-time student who is not looking for work is…', options: ['Outside the labour force', 'Unemployed', 'Employed'], correctIndex: 0, explain: 'Only those working or seeking work are in the labour force.' },
                    { prompt: 'Jobless growth means…', options: ['Output grows without a matching rise in employment', 'Employment grows faster than output', 'Output falls'], correctIndex: 0, explain: 'Growth does not automatically create jobs.' },
                    { prompt: 'Casualisation of the workforce means…', options: ['A shift from regular salaried jobs to casual wage work', 'More regular jobs', 'Only more self-employment'], correctIndex: 0, explain: 'Job quality can fall even when jobs exist.' },
                    { prompt: 'Most Indian workers being in the informal sector means…', options: ['Many lack job security, social security and legal protection', 'Most receive pensions', 'All work in registered firms'], correctIndex: 0, explain: 'Informality is a quality-of-work problem.' },
                    { prompt: 'Disguised unemployment means…', options: ['More people work on a task than needed, so removing some would not reduce output', 'Workers are paid nothing', 'Unemployed workers are clearly visible'], correctIndex: 0, explain: 'It is common in over-crowded agriculture.' },
                    { prompt: 'An example of a rural employment policy is…', options: ['A scheme guaranteeing days of wage work to rural households (MGNREGA)', 'A ban on farm work', 'A tax on farming'], correctIndex: 0, explain: 'The state can create work directly.' },
                    { prompt: 'Skill development programmes aim to…', options: ['Raise the employability of the workforce', 'Reduce education', 'Raise prices'], correctIndex: 0, explain: 'Skills match workers to available jobs.' }
            ] },
            practice: [
                { prompt: 'Why can employment rise while the quality of jobs falls?', hint: 'If the new jobs are casual or informal, more people work but with less security and protection.' }
            ]
        }
        ,{
            id: 'ied-rural-levers',
            module: 'india',
            title: 'Rural Development Levers: Credit, Marketing, Cooperatives, Diversification, Organic Farming',
            desc: 'Match each rural problem to the lever that addresses it — informal vs institutional credit, regulated markets, cooperatives, allied activities and organic farming.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Rural Development: Levers Compared',
            syllabusIds: ['XII-B-U7-RURAL'],
            mode: 'explorer',
            concept: '<p>Rural development needs several levers at once. <b>Credit</b>: institutional sources (cooperatives, regional rural banks, NABARD, self-help groups) are cheaper and safer than moneylenders. <b>Marketing</b>: regulated markets, storage and a minimum support price protect farmers from distress sales. <b>Cooperatives</b> pool resources for bargaining power (dairy cooperatives are the flagship). <b>Diversification</b> moves resources into allied and non-farm activities to spread risk and absorb surplus labour. <b>Organic farming</b> avoids chemical inputs, protects the environment and can earn a premium, but yields may dip during transition.</p>',
            formulas: ['Credit → cheaper institutional loans; Marketing → fair prices; Cooperatives → bargaining power', 'Diversification → spread risk; Organic farming → sustainable method'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'A farmer borrows from a village moneylender at a very high interest rate. This is…', options: ['Informal (non-institutional) credit', 'Institutional credit'], correctIndex: 0, explain: 'Moneylenders are the main informal source.' },
                    { prompt: 'Regional Rural Banks and NABARD are sources of…', options: ['Institutional rural credit', 'Moneylender credit'], correctIndex: 0, explain: 'Formal institutions lend at regulated, lower rates.' },
                    { prompt: 'Self-help groups (SHGs) are…', options: ['Small groups of poor people, often women, who pool savings and lend to members', 'Large commercial banks', 'Government departments'], correctIndex: 0, explain: 'SHGs bring small loans within reach.' },
                    { prompt: 'Regulated markets (mandis) aim to…', options: ['Ensure fair, transparent prices and curb exploitation by traders', 'Ban sales of crops', 'Raise middlemen\'s margins'], correctIndex: 0, explain: 'Regulation improves the farmer\'s bargaining position.' },
                    { prompt: 'Lack of storage forces many farmers to…', options: ['Sell immediately after harvest at low prices', 'Hold the crop until prices rise', 'Export directly'], correctIndex: 0, explain: 'Distress sales depress farm incomes.' },
                    { prompt: 'A cooperative is…', options: ['A voluntary association where members pool resources for a common benefit', 'A government department', 'A private monopoly'], correctIndex: 0, explain: 'Collective action gives small producers bargaining power.' },
                    { prompt: 'Operation Flood is associated with…', options: ['Dairy cooperatives (AMUL)', 'Flood relief', 'Fisheries'], correctIndex: 0, explain: 'It is the flagship cooperative success story.' },
                    { prompt: 'Agricultural diversification means…', options: ['Moving some resources into allied and non-farm activities, away from dependence on crops alone', 'Growing only one crop', 'Abandoning farming completely'], correctIndex: 0, explain: 'It spreads risk and raises income.' },
                    { prompt: 'Which is an allied activity?', options: ['Animal husbandry', 'A textile mill', 'Software services'], correctIndex: 0, explain: 'Dairy, poultry and fisheries are allied activities.' },
                    { prompt: 'Non-farm activities help reduce rural poverty by…', options: ['Giving alternative income and absorbing surplus farm labour', 'Raising crop prices', 'Banning migration'], correctIndex: 0, explain: 'They relieve pressure on agriculture.' },
                    { prompt: 'Organic farming avoids…', options: ['Synthetic chemical fertilisers and pesticides', 'All inputs', 'Water'], correctIndex: 0, explain: 'It relies on natural inputs.' },
                    { prompt: 'A challenge for organic farmers is…', options: ['Lower yields in the transition period and the cost of certification', 'Excessive profit', 'No possible market'], correctIndex: 0, explain: 'Benefits take time to arrive.' },
                    { prompt: 'A Minimum Support Price helps farmers by…', options: ['Guaranteeing a floor price for specified crops', 'Fixing a maximum price', 'Banning sales'], correctIndex: 0, explain: 'It is a price floor.' }
            ] },
            practice: [
                { prompt: 'Which lever best helps a dairy farmer with one cow get a fair price for milk?', hint: 'A dairy cooperative: pooled collection and processing give small producers bargaining power.' }
            ]
        }
        ,{
            id: 'ied-sustainability-concepts',
            module: 'india',
            title: 'Sustainable Development: Resources, Environment and Global Warming',
            desc: 'Cards on the meaning of sustainable development, renewable and non-renewable resources, environmental costs, global warming and strategies.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Sustainable Development: Concepts',
            syllabusIds: ['XII-B-U7-SUSTAINABLE'],
            mode: 'explorer',
            concept: '<p><b>Sustainable development</b> meets the needs of the present without compromising the ability of future generations to meet theirs. Growth uses <b>renewable</b> resources (solar energy, forests within regrowth limits) and <b>non-renewable</b> ones (coal, petroleum). Pressure on resources shows up as groundwater depletion and deforestation; pressure on the environment as air, water and waste pollution — often a <b>negative externality</b>. <b>Global warming</b>, driven by greenhouse gases from fossil fuels, brings rising seas and extreme weather and cannot be solved by one country alone. Strategies include renewable energy, cleaner fuels and organic farming.</p>',
            formulas: ['Sustainable: use resources no faster than they regenerate', 'Renewable: solar, wind; Non-renewable: coal, petroleum'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Sustainable development meets the needs of the present generation…', options: ['Without compromising the ability of future generations to meet theirs', 'By using up all resources quickly', 'Only in rich countries'], correctIndex: 0, explain: 'This is the core definition.' },
                    { prompt: 'Which is a renewable resource?', options: ['Solar energy', 'Coal', 'Petroleum'], correctIndex: 0, explain: 'Solar energy is replenished continuously.' },
                    { prompt: 'Which is a non-renewable resource?', options: ['Solar energy', 'Coal', 'Wind'], correctIndex: 1, explain: 'Coal takes millions of years to form.' },
                    { prompt: 'Excessive irrigation can lead to…', options: ['Groundwater depletion', 'More rainfall', 'Larger forests'], correctIndex: 0, explain: 'Water is withdrawn faster than it is recharged.' },
                    { prompt: 'A cost of industrial growth that market prices often ignore is…', options: ['Pollution borne by others (a negative externality)', 'Higher wages', 'Lower taxes'], correctIndex: 0, explain: 'Those harmed are often not those who gain.' },
                    { prompt: 'Global warming is mainly driven by…', options: ['Rising greenhouse-gas concentrations from burning fossil fuels', 'Declining population', 'Cooler oceans'], correctIndex: 0, explain: 'Burning fossil fuels adds heat-trapping gases.' },
                    { prompt: 'A consequence of global warming is…', options: ['Rising sea levels and more extreme weather', 'Falling sea levels', 'Fewer storms'], correctIndex: 0, explain: 'Heat changes ice cover and weather patterns.' },
                    { prompt: 'Switching from coal to solar power helps sustainability because…', options: ['It reduces fossil-fuel depletion and emissions', 'It increases pollution', 'It ends all energy use'], correctIndex: 0, explain: 'It addresses depletion and warming together.' },
                    { prompt: 'Why can one country not solve global warming alone?', options: ['Emissions anywhere affect the whole atmosphere', 'It is a purely local problem', 'It is not real'], correctIndex: 0, explain: 'The atmosphere is a shared resource.' },
                    { prompt: 'Using a renewable resource faster than it regenerates leads to…', options: ['A falling stock and eventually depletion', 'A rising stock', 'No change'], correctIndex: 0, explain: 'Stock falls whenever harvest exceeds growth.' },
                    { prompt: 'Organic farming and cleaner cooking fuels (LPG/CNG) are examples of…', options: ['Strategies for sustainable development', 'Causes of deforestation', 'Non-economic activities'], correctIndex: 0, explain: 'They reduce pressure on resources and the environment.' },
                    { prompt: 'Rapid urban growth worsens environmental pressure through…', options: ['Waste and pollution that outpace disposal capacity', 'Fewer vehicles', 'Lower water demand'], correctIndex: 0, explain: 'Cities concentrate waste and emissions.' }
            ] },
            practice: [
                { prompt: 'Why is pollution called a negative externality of growth?', hint: 'Its cost falls on people who did not take part in the activity and is not in the market price.' }
            ]
        }
        ,{
            id: 'ied-wpr-labour',
            module: 'india',
            title: 'Workforce Participation, Unemployment and Informal Work',
            desc: 'Split 1,000 people into formal workers, informal workers, unemployed and outside the labour force — and read WPR, the labour force participation rate and the unemployment rate.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Workforce Participation Rate & Informal Work',
            syllabusIds: ['XII-B-U7-EMPLOYMENT'],
            mode: 'simulator',
            metricLabels: { wpr: 'Workforce participation rate (%)', lfpr: 'Labour force participation rate (%)', ur: 'Unemployment rate (%)', informalW: 'Informal workers (per 1,000 people)' },
            concept: '<p>Take a population of 1,000 people. The <b>workforce participation rate (WPR)</b> is the number of <b>workers</b> as a percentage of the population. The <b>labour force</b> is workers plus the <b>unemployed</b> (people without work who are looking for it); everyone else is <b>outside the labour force</b> (students, homemakers, the retired). The <b>unemployment rate</b> divides the unemployed by the labour force, not by the population — so it can fall because people stop looking, even when no jobs are created. Workers are further split into <b>formal</b> and <b>informal</b>.</p>',
            formulas: ['WPR = Workers ÷ Population × 100', 'Labour force = Workers + Unemployed', 'Labour force participation rate = Labour force ÷ Population × 100', 'Unemployment rate = Unemployed ÷ Labour force × 100'],
            controls: [
                { id: 'emp', label: 'Workers (per 1,000 people)', min: 200, max: 600, step: 10, value: 400, unit: '' },
                { id: 'unemp', label: 'Unemployed — looking for work (per 1,000 people)', min: 0, max: 100, step: 5, value: 25, unit: '' },
                { id: 'inf', label: 'Share of workers in the informal sector (%)', min: 10, max: 95, step: 5, value: 80, unit: '%' }
            ],
            compute(v) {
                const lf = v.emp + v.unemp;
                const wpr = v.emp / 10, lfpr = lf / 10;
                const ur = lf > 0 ? v.unemp / lf * 100 : 0;
                const informalW = v.emp * v.inf / 100, formalW = v.emp - informalW;
                const outside = 1000 - lf;
                return {
                    traces: [
                        { type: 'bar', x: ['Per 1,000 people'], y: [formalW], name: 'Formal workers', marker: { color: '#2563eb' } },
                        { type: 'bar', x: ['Per 1,000 people'], y: [informalW], name: 'Informal workers', marker: { color: '#f59e0b' } },
                        { type: 'bar', x: ['Per 1,000 people'], y: [v.unemp], name: 'Unemployed', marker: { color: '#ef4444' } },
                        { type: 'bar', x: ['Per 1,000 people'], y: [outside], name: 'Outside the labour force', marker: { color: '#94a3b8' } }
                    ],
                    layout: { barmode: 'stack', xaxis: { title: '' }, yaxis: { title: 'People per 1,000', range: [0, 1000] } },
                    metrics: { wpr, lfpr, ur, informalW },
                    readings: `<div class="reading-row"><span>Workforce participation rate (WPR)</span><b>${fmt(wpr, 1)}%</b></div>
                               <div class="reading-row"><span>Labour force participation rate</span><b>${fmt(lfpr, 1)}%</b></div>
                               <div class="reading-row"><span>Unemployment rate</span><b>${fmt(ur, 1)}%</b></div>
                               <div class="reading-row"><span>Formal workers</span><b>${fmt(formalW, 0)}</b></div>
                               <div class="reading-row"><span>Informal workers</span><b>${fmt(informalW, 0)}</b></div>
                               <div class="reading-row"><span>Outside the labour force</span><b>${fmt(outside, 0)}</b></div>
                               <div class="reading-row insight-row">💡 ${v.inf >= 50 ? 'Most workers are informal: they work, but without job security or social protection — the unemployment rate does not show this.' : 'Most workers are formal, with regular pay and protection.'}</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, calculate WPR and the unemployment rate by hand and check the readings.', hint: 'WPR = 400 ÷ 1,000 = 40%. Labour force = 425; unemployment rate = 25 ÷ 425 ≈ 5.9%.' },
                { prompt: 'Lower the number of unemployed to 0 without changing workers. What happens to the labour force participation rate and WPR?', hint: 'LFPR falls (from 42.5% to 40%) while WPR is unchanged — fewer people are counted as looking for work, but no one found a job.' },
                { prompt: 'Raise the informal share to 95%. Which of the three rates changes?', hint: 'None — the three rates ignore job quality. The informal share shows quality, which is why the unemployment rate alone is not enough.' }
            ],
            challenge: {
                prompt: 'Make the unemployment rate lower than 3% while keeping the workforce participation rate below 40%.',
                check(state, metrics) { return !!metrics && metrics.ur < 3 && metrics.wpr < 40; }
            }
        }
        ,{
            id: 'ied-rural-credit-debt',
            module: 'india',
            title: 'Rural Credit: Moneylender Versus Institutional Loan',
            desc: 'Borrow the same amount from a moneylender and from a formal lender, repay the same each year, and see which debt shrinks and which becomes a trap.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Rural Credit: Debt Trap',
            syllabusIds: ['XII-B-U7-RURAL'],
            mode: 'simulator',
            metricLabels: { debtM: 'Debt to moneylender after 10 years', debtF: 'Debt to formal lender after 10 years', interestM: 'First-year interest, moneylender', interestF: 'First-year interest, formal lender' },
            concept: '<p>A farmer needs a loan for seeds and equipment. Each year the unpaid balance grows by the interest rate and falls by what is repaid: <b>next balance = balance × (1 + rate) − repayment</b>. If the repayment is smaller than the interest, the debt <b>grows</b> even though the farmer keeps paying — a <b>debt trap</b>. Moneylenders charge far higher rates than institutional lenders (cooperatives, regional rural banks, NABARD-backed schemes), which is why access to institutional credit matters. Rates here are illustrative.</p>',
            formulas: ['Interest in a year = Rate × Balance', 'Next balance = Balance × (1 + Rate) − Repayment', 'Debt trap when Repayment < Interest'],
            controls: [
                { id: 'loan', label: 'Loan taken (₹ thousand)', min: 20, max: 150, step: 10, value: 50, unit: '' },
                { id: 'mrate', label: 'Moneylender interest rate (% a year)', min: 24, max: 48, step: 2, value: 36, unit: '%' },
                { id: 'frate', label: 'Institutional interest rate (% a year)', min: 4, max: 12, step: 1, value: 7, unit: '%' },
                { id: 'pay', label: 'Repayment each year (₹ thousand)', min: 5, max: 60, step: 1, value: 12, unit: '' }
            ],
            compute(v) {
                const path = (rate) => {
                    const r = rate / 100, b = [v.loan];
                    let cleared = 0;
                    for (let t = 1; t <= 10; t++) {
                        const prev = b[t - 1];
                        if (prev <= 0) { b.push(0); continue; }
                        const next = prev * (1 + r) - v.pay;
                        if (next <= 0) { b.push(0); if (!cleared) cleared = t; } else b.push(next);
                    }
                    return { b, cleared };
                };
                const m = path(v.mrate), f = path(v.frate);
                const interestM = v.loan * v.mrate / 100, interestF = v.loan * v.frate / 100;
                const years = range(11);
                const show = (p) => p.cleared ? p.cleared + ' years to clear' : 'Not cleared in 10 years';
                return {
                    traces: [
                        { x: years, y: m.b, mode: 'lines+markers', name: 'Moneylender loan', line: { color: '#ef4444', width: 3 } },
                        { x: years, y: f.b, mode: 'lines+markers', name: 'Institutional loan', line: { color: '#16a34a', width: 3 } }
                    ],
                    layout: { xaxis: { title: 'Years from now' }, yaxis: { title: '₹ thousand owed', rangemode: 'tozero' } },
                    metrics: { debtM: m.b[10], debtF: f.b[10], interestM, interestF },
                    readings: `<div class="reading-row"><span>First-year interest, moneylender</span><b>₹${fmt(interestM, 1)} thousand</b></div>
                               <div class="reading-row"><span>First-year interest, institutional</span><b>₹${fmt(interestF, 1)} thousand</b></div>
                               <div class="reading-row"><span>Moneylender loan</span><b>${show(m)}</b></div>
                               <div class="reading-row"><span>Institutional loan</span><b>${show(f)}</b></div>
                               <div class="reading-row"><span>Debt to moneylender after 10 years</span><b>₹${fmt(m.b[10], 0)} thousand</b></div>
                               <div class="reading-row"><span>Debt to institutional lender after 10 years</span><b>₹${fmt(f.b[10], 0)} thousand</b></div>
                               <div class="reading-row insight-row">💡 ${v.pay < interestM - 1e-9 ? 'The yearly repayment is smaller than the moneylender\'s interest, so that debt keeps growing — a debt trap.' : v.pay <= interestM + 1e-9 ? 'The repayment only equals the moneylender\'s interest, so that debt never falls.' : 'The repayment covers the moneylender\'s interest, so that loan can be repaid.'}</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, does the moneylender debt grow or shrink? Compare the interest and the repayment.', hint: 'Interest ₹18 thousand against repayment ₹12 thousand: the debt grows every year.' },
                { prompt: 'Find the smallest repayment that stops the moneylender debt from growing.', hint: 'It must at least equal the first-year interest: 36% × 50 = ₹18 thousand.' },
                { prompt: 'Keep the repayment at ₹12 thousand and lower the moneylender rate to 24%. What changes?', hint: 'Interest falls to ₹12 thousand, equal to the repayment, so the debt stops growing but is not repaid.' }
            ],
            challenge: {
                prompt: 'Choose a repayment so that the institutional loan is cleared but the moneylender debt is still larger than the original loan after 10 years.',
                check(state, metrics) { return !!metrics && metrics.debtF === 0 && metrics.debtM > state.loan; }
            }
        }
        ,{
            id: 'ied-resource-sustainability',
            module: 'india',
            title: 'Using a Renewable Resource: Sustainable or Not?',
            desc: 'Harvest a renewable resource (water, fish, forest) every year: stay below its maximum sustainable harvest and the stock holds; go above it and the stock collapses.',
            class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Resource Use & Sustainability',
            syllabusIds: ['XII-B-U7-SUSTAINABLE'],
            mode: 'simulator',
            metricLabels: { msy: 'Maximum sustainable harvest', stock40: 'Stock after 40 years' },
            concept: '<p>A renewable resource regrows, but growth depends on the stock: a small stock grows slowly, a stock at its natural limit (the <b>carrying capacity</b>) does not grow at all. Growth in a year is <b>r × S × (1 − S ÷ K)</b>. Each year the stock changes by growth minus harvest. The largest harvest that can be taken year after year is the <b>maximum sustainable yield</b>, <b>r × K ÷ 4</b>. A harvest above it cannot be kept up: the stock keeps shrinking until the resource is exhausted. This is a simple illustrative model, in percent of the original stock.</p>',
            formulas: ['Growth = r × S × (1 − S ÷ K)', 'Next stock = S + Growth − Harvest', 'Maximum sustainable harvest = r × K ÷ 4'],
            controls: [
                { id: 'r', label: 'Natural growth rate (% a year)', min: 5, max: 40, step: 1, value: 20, unit: '%' },
                { id: 'h', label: 'Harvest each year (% of the original stock)', min: 0, max: 12, step: 0.5, value: 4, unit: '' }
            ],
            compute(v) {
                const K = 100, r = v.r / 100;
                const msy = r * K / 4;
                const years = range(41), s = [K];
                let exhausted = 0;
                for (let t = 1; t <= 40; t++) {
                    const prev = s[t - 1];
                    const next = Math.max(0, prev + r * prev * (1 - prev / K) - v.h);
                    s.push(next);
                    if (next === 0 && !exhausted) exhausted = t;
                }
                const stock40 = s[40];
                const ok = v.h <= msy;
                return {
                    traces: [
                        { x: years, y: s, mode: 'lines', name: 'Resource stock', line: { color: ok ? '#16a34a' : '#ef4444', width: 3 } },
                        { x: [0, 40], y: [K, K], mode: 'lines', name: 'Carrying capacity', line: { color: '#94a3b8', dash: 'dash', width: 1 } }
                    ],
                    layout: { xaxis: { title: 'Years from now' }, yaxis: { title: 'Stock (% of the original)', range: [0, 110] } },
                    metrics: { msy, stock40 },
                    readings: `<div class="reading-row"><span>Maximum sustainable harvest</span><b>${fmt(msy, 1)} a year</b></div>
                               <div class="reading-row"><span>Harvest</span><b>${fmt(v.h, 1)} a year</b></div>
                               <div class="reading-row"><span>Resource stock after 40 years</span><b>${fmt(stock40, 1)}</b></div>
                               <div class="reading-row"><span>Verdict</span><b>${ok ? 'Within the sustainable limit' : 'Above the sustainable limit'}</b></div>
                               <div class="reading-row"><span>Stock exhausted</span><b>${exhausted ? 'In year ' + exhausted : 'Not within 40 years'}</b></div>
                               <div class="reading-row insight-row">💡 ${ok ? 'Harvest does not exceed what the resource can regrow at its best, so the stock settles at a steady level and future generations can still use it.' : 'The harvest is more than the resource can ever regrow, so the stock keeps falling. Even if it lasts a while, it cannot be sustained.'}</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, what is the maximum sustainable harvest and does the stock survive?', hint: 'r × K ÷ 4 = 0.2 × 100 ÷ 4 = 5. A harvest of 4 is below it, so the stock settles near 72.' },
                { prompt: 'Raise the harvest to 6. What happens, and why?', hint: '6 is above the maximum sustainable harvest of 5, so there is no steady level: the stock falls below half its capacity and keeps falling. Try 10 to see it exhausted quickly.' },
                { prompt: 'A faster-growing resource: raise r to 30%. How does the sustainable limit change?', hint: 'It rises to 0.3 × 100 ÷ 4 = 7.5 a year.' }
            ],
            challenge: {
                prompt: 'Find the largest harvest (in steps of 0.5) that keeps the stock above 40 after 40 years with r = 20%.',
                check(state, metrics) { return state.r === 20 && !!metrics && state.h >= 4.5 && state.h <= 5 && metrics.stock40 > 40; }
            }
        }
        ,{
            id: 'ied-neighbours-strategies',
            module: 'india',
            title: 'Three Paths: India, Pakistan and China Compared',
            desc: 'Cards on why the three economies started alike but diverged: development strategies, reform dates, population policy, sectoral structure and human development.',
            class: 'XII', part: 'B', unit: 8, unitTitle: 'Development Experience of India — A Comparison with Neighbours', topicLabel: 'Strategies Compared: India, Pakistan, China',
            syllabusIds: ['XII-B-U8-COMPARISON'],
            mode: 'explorer',
            concept: '<p>India, Pakistan and China began their planned development in the late 1940s and early 1950s from similar, low-income positions, yet their paths split. <b>China</b> (People\'s Republic from 1949) used state-led planning, then began market-oriented reforms in <b>1978</b>. <b>Pakistan</b> followed import-substituting industrialisation and the green revolution, with reforms from <b>1988</b>. <b>India</b> combined democracy, a mixed economy and Five-Year Plans, with major reforms in <b>1991</b>. Comparing them on <b>growth</b>, <b>population</b>, <b>sectoral structure</b> and <b>human development</b> shows that strategy, timing and what growth is spent on all matter.</p>',
            formulas: ['Reform start: China 1978 · Pakistan 1988 · India 1991', 'Compare on four dimensions: growth, population, sectoral structure, human development'],
            explorer: { type: 'cards', cards: [
                    { prompt: 'Around the middle of the 20th century, India, Pakistan and China…', options: ['Had broadly comparable starting points but chose different development strategies', 'Were already high-income economies', 'Had identical political and economic systems'], correctIndex: 0, explain: 'That is why comparing them is useful: outcomes differ mainly because strategies differ.' },
                    { prompt: 'China\'s Great Leap Forward (1958) tried to…', options: ['Industrialise rapidly by mobilising people into village-level industry and large communes', 'Open the economy to foreign investment', 'Privatise state-owned firms'], correctIndex: 0, explain: 'The campaign disrupted farm output and is judged a failure.' },
                    { prompt: 'Which order lists the start of major market-oriented reforms, earliest first?', options: ['China (1978), Pakistan (1988), India (1991)', 'India (1991), Pakistan (1988), China (1978)', 'Pakistan (1978), China (1988), India (1991)'], correctIndex: 0, explain: 'China moved first, India last of the three.' },
                    { prompt: 'China\'s first-phase reforms from 1978 focused on…', options: ['Agriculture, foreign trade and investment', 'Closing the economy to trade', 'Nationalising banks'], correctIndex: 0, explain: 'Reforms in the industrial sector followed in the second phase.' },
                    { prompt: 'Special Economic Zones (SEZs) in China are…', options: ['Areas with more liberal economic rules, set up to attract foreign investment and raise exports', 'Areas reserved for subsistence farming', 'Areas closed to trade'], correctIndex: 0, explain: 'They let China test openness region by region.' },
                    { prompt: 'India\'s path after Independence combined…', options: ['Democratic politics, a mixed economy and Five-Year Plans', 'One-party rule with all production owned by the state', 'Free markets with no planning at all'], correctIndex: 0, explain: 'Public and private sectors both had a role, guided by plans from 1951.' },
                    { prompt: 'Through the 1960s Pakistan\'s strategy relied on…', options: ['Import-substituting industrialisation behind protective barriers, and the green revolution in agriculture', 'Rapid export-led growth under open trade', 'State ownership of all land'], correctIndex: 0, explain: 'Protection of home industry and higher farm yields were the main levers.' },
                    { prompt: 'China\'s one-child policy (from about 1979) was meant to…', options: ['Slow population growth — with the later effects of fast ageing and a shrinking working-age share', 'Raise the birth rate', 'Encourage migration to cities'], correctIndex: 0, explain: 'Lower fertility helped income per person but ageing is now a concern.' },
                    { prompt: 'Which of the three has the lowest share of agriculture in GDP in recent years?', options: ['China', 'India', 'Pakistan'], correctIndex: 0, explain: 'China industrialised earlier, moving output and workers out of farming.' },
                    { prompt: 'A sector produces a far smaller share of GDP than its share of employment. What does that imply?', options: ['Output per worker in that sector is below the economy\'s average', 'Output per worker there is above average', 'Output per worker equals the average'], correctIndex: 0, explain: 'This is the case for agriculture in India.' },
                    { prompt: 'The Human Development Index combines…', options: ['Health (life expectancy), education (schooling) and income (GNI per person)', 'Only GDP growth', 'Population size and area'], correctIndex: 0, explain: 'It is a 0–1 score; higher means higher human development.' },
                    { prompt: 'Why can fast GDP growth go with a lower HDI?', options: ['Growth may not reach health and education, or may be shared unevenly', 'HDI ignores income entirely', 'HDI rises automatically with GDP'], correctIndex: 0, explain: 'Growth is a means; human development depends on what it is spent on and who gets it.' },
                    { prompt: 'Pakistan\'s population has grown faster than India\'s and China\'s in recent decades. Other things equal, this…', options: ['Reduces the growth of income per person', 'Raises income per person faster', 'Has no effect on income per person'], correctIndex: 0, explain: 'Income per person grows roughly as GDP growth minus population growth.' }
            ] },
            practice: [
                { prompt: 'Which dimension of comparison would you use to show that two countries grow equally fast but one has far healthier people?', hint: 'Human development indicators (HDI components such as life expectancy) — growth alone cannot show it.' }
            ]
        }
        ,{
            id: 'ied-growth-per-capita',
            module: 'india',
            title: 'Growth, Population and Income per Person',
            desc: 'Set GDP growth and population growth and watch income per person: the faster the population grows, the less of the growth reaches each person.',
            class: 'XII', part: 'B', unit: 8, unitTitle: 'Development Experience of India — A Comparison with Neighbours', topicLabel: 'Growth, Population & Income per Person',
            syllabusIds: ['XII-B-U8-COMPARISON'],
            mode: 'simulator',
            metricLabels: { pcg: 'Growth of income per person (% a year)', dblGdp: 'Years for GDP to double', dblPc: 'Years for income per person to double (0 = never)', pc30: 'Income per person after 30 years (start = 100)' },
            concept: '<p>A country\'s GDP can grow quickly and still leave people little better off if its <b>population</b> grows nearly as fast. Income per person grows by <b>(1 + g) ÷ (1 + n) − 1</b>, roughly <b>GDP growth minus population growth</b>. Two countries with the same GDP growth but different population growth therefore end up with very different living standards. This is one reason the demographic indicator belongs next to the growth indicator when India is compared with Pakistan and China. Illustrative growth rates; no country is being forecast.</p>',
            formulas: ['Income per person growth = (1 + g) ÷ (1 + n) − 1 ≈ g − n', 'Doubling time = ln 2 ÷ ln(1 + rate) ≈ 70 ÷ rate (in %)'],
            controls: [
                { id: 'g', label: 'GDP growth (% a year)', min: 1, max: 10, step: 0.5, value: 7, unit: '%' },
                { id: 'n', label: 'Population growth (% a year)', min: 0, max: 3.5, step: 0.1, value: 1, unit: '%' }
            ],
            compute(v) {
                const gr = v.g / 100, nr = v.n / 100;
                const years = range(31);
                const gdp = years.map(t => 100 * Math.pow(1 + gr, t));
                const pop = years.map(t => 100 * Math.pow(1 + nr, t));
                const pc = years.map(t => 100 * Math.pow((1 + gr) / (1 + nr), t));
                const pcg = ((1 + gr) / (1 + nr) - 1) * 100;
                const dblGdp = Math.log(2) / Math.log(1 + gr);
                const dblPc = pcg > 0 ? Math.log(2) / Math.log(1 + pcg / 100) : 0;
                const pc30 = pc[30];
                return {
                    traces: [
                        { x: years, y: gdp, mode: 'lines', name: 'GDP', line: { color: '#2563eb', width: 3 } },
                        { x: years, y: pop, mode: 'lines', name: 'Population', line: { color: '#ef4444', width: 3 } },
                        { x: years, y: pc, mode: 'lines', name: 'Income per person', line: { color: '#16a34a', width: 3 } }
                    ],
                    layout: { xaxis: { title: 'Years from now' }, yaxis: { title: 'Index (start = 100)' } },
                    metrics: { pcg, dblGdp, dblPc, pc30 },
                    readings: `<div class="reading-row"><span>Growth of income per person</span><b>${fmt(pcg, 2)}% a year</b></div>
                               <div class="reading-row"><span>Years for GDP to double</span><b>${fmt(dblGdp, 1)}</b></div>
                               <div class="reading-row"><span>Years for income per person to double</span><b>${pcg > 0 ? fmt(dblPc, 1) : 'Never'}</b></div>
                               <div class="reading-row"><span>Income per person after 30 years (start = 100)</span><b>${fmt(pc30, 0)}</b></div>
                               <div class="reading-row insight-row">💡 ${pcg <= 0 ? 'The population grows at least as fast as GDP, so income per person does not rise: growth is used up in sharing the output among more people.' : v.n === 0 ? 'The population is not growing, so income per person grows as fast as GDP.' : 'Income per person grows more slowly than GDP. The faster the population grows, the bigger the gap between the blue and green lines.'}</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, how fast does income per person grow, and how long does it take to double?', hint: '(1.07 ÷ 1.01) − 1 ≈ 5.9% a year, so it doubles in about 12 years; GDP itself doubles in about 10.' },
                { prompt: 'Set GDP growth to 4% and population growth to 2%. What happens to the doubling time of income per person?', hint: 'Income per person grows about 2% a year and takes about 36 years to double — three times longer than at 7% and 1%.' },
                { prompt: 'Raise population growth above GDP growth. What does the green line do?', hint: 'It falls: output grows, but each person has less of it.' }
            ],
            challenge: {
                prompt: 'Make income per person double within 15 years while population grows at least 1.5% a year.',
                check(state, metrics) { return !!metrics && state.n >= 1.5 && metrics.dblPc > 0 && metrics.dblPc <= 15; }
            }
        }
        ,{
            id: 'ied-hdi-calculator',
            module: 'india',
            title: 'Human Development Index: Building the Score',
            desc: 'Set life expectancy, years of schooling and income per person and see how the three dimension indices combine into one HDI score between 0 and 1.',
            class: 'XII', part: 'B', unit: 8, unitTitle: 'Development Experience of India — A Comparison with Neighbours', topicLabel: 'HDI: Building the Index',
            syllabusIds: ['XII-B-U8-COMPARISON'],
            mode: 'simulator',
            enrichment: true,
            enrichmentNote: 'The three HDI dimensions and their indicators are in the taxonomy; the exact UNDP formula (fixed minimum and maximum values, a log for income, a geometric mean) goes beyond CBSE depth and is shown so the HDI number is not a black box.',
            metricLabels: { hdi: 'HDI (0–1)', lei: 'Health index', ei: 'Education index', ii: 'Income index' },
            concept: '<p>The <b>Human Development Index (HDI)</b> turns three dimensions into scores between 0 and 1 and combines them. <b>Health</b> uses life expectancy at birth; <b>education</b> uses average (mean) and expected years of schooling; <b>income</b> uses gross national income (GNI) per person. Each is placed between a minimum and a maximum value; income enters through a logarithm because extra income adds less well-being the richer a person already is. The HDI is the <b>geometric mean</b> of the three indices, so a very low score in one dimension cannot be fully made up by high scores in the others. Starting values are close to recent figures for India and are approximate.</p>',
            formulas: ['Health index = (life expectancy − 20) ÷ (85 − 20)', 'Education index = average of (mean years ÷ 15) and (expected years ÷ 18)', 'Income index = [ln(GNI per person) − ln 100] ÷ [ln 75,000 − ln 100]', 'HDI = (Health × Education × Income)^(1/3)'],
            controls: [
                { id: 'le', label: 'Life expectancy at birth (years)', min: 40, max: 85, step: 0.5, value: 67.5, unit: '' },
                { id: 'mys', label: 'Mean years of schooling (adults)', min: 0, max: 15, step: 0.1, value: 6.6, unit: '' },
                { id: 'eys', label: 'Expected years of schooling (children)', min: 0, max: 18, step: 0.1, value: 12.6, unit: '' },
                { id: 'gni', label: 'GNI per person (US$, PPP)', min: 500, max: 75000, step: 500, value: 7000, unit: '' }
            ],
            compute(v) {
                const lei = (v.le - 20) / (85 - 20);
                const ei = (v.mys / 15 + v.eys / 18) / 2;
                const ii = (Math.log(v.gni) - Math.log(100)) / (Math.log(75000) - Math.log(100));
                const hdi = Math.cbrt(lei * ei * ii);
                const parts = [['Health', lei], ['Education', ei], ['Income', ii]];
                const weakest = parts.reduce((a, b) => (b[1] < a[1] ? b : a));
                return {
                    traces: [
                        { type: 'bar', x: ['Health', 'Education', 'Income', 'HDI'], y: [lei, ei, ii, hdi], marker: { color: ['#16a34a', '#2563eb', '#f59e0b', '#7c3aed'] }, text: [lei, ei, ii, hdi].map(x => fmt(x, 3)), textposition: 'outside', name: 'Index' }
                    ],
                    layout: { xaxis: { title: '' }, yaxis: { title: 'Index (0 to 1)', range: [0, 1.1] }, showlegend: false },
                    metrics: { hdi, lei, ei, ii },
                    readings: `<div class="reading-row"><span>Health index</span><b>${fmt(lei, 3)}</b></div>
                               <div class="reading-row"><span>Education index</span><b>${fmt(ei, 3)}</b></div>
                               <div class="reading-row"><span>Income index</span><b>${fmt(ii, 3)}</b></div>
                               <div class="reading-row"><span>Human Development Index</span><b>${fmt(hdi, 3)}</b></div>
                               <div class="reading-row"><span>Weakest dimension</span><b>${weakest[0]}</b></div>
                               <div class="reading-row insight-row">💡 The HDI is a geometric mean, so the weakest dimension drags the score down more than a simple average would. Raising the weakest dimension usually lifts the HDI most.</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, which dimension is weakest, and how does the HDI compare with the simple average of the three indices?', hint: 'Education is the weakest. The geometric mean (about 0.64) is a little below the simple average (about 0.65) because the dimensions are uneven.' },
                { prompt: 'Double GNI per person from 7,000 to 14,000. By how much does the income index rise?', hint: 'By ln 2 ÷ ln 750 ≈ 0.105 — doubling income always adds the same amount to the index, however rich the country.' },
                { prompt: 'Raise expected years of schooling to 18 but leave mean years at 6.6. Does the education index reach 1?', hint: 'No — it averages the two measures, so adults\' low schooling still holds it back.' }
            ],
            challenge: {
                prompt: 'Reach an HDI of at least 0.70 while mean years of schooling stays at or below 7.',
                check(state, metrics) { return !!metrics && metrics.hdi >= 0.70 && state.mys <= 7; }
            }
        }
        ,{
            id: 'ied-sectoral-structure',
            module: 'india',
            title: 'Sectoral Structure: Output vs Jobs',
            desc: 'Set each sector\'s share of GDP and of employment and read output per worker relative to the economy average — why a large farm workforce with a small farm output means low productivity.',
            class: 'XII', part: 'B', unit: 8, unitTitle: 'Development Experience of India — A Comparison with Neighbours', topicLabel: 'Sectoral Structure: Output vs Jobs',
            syllabusIds: ['XII-B-U8-COMPARISON'],
            mode: 'simulator',
            metricLabels: { pAg: 'Agriculture: output per worker (average = 1)', pInd: 'Industry: output per worker (average = 1)', pServ: 'Services: output per worker (average = 1)', gap: 'Services ÷ agriculture output per worker' },
            concept: '<p>An economy\'s <b>sectoral structure</b> is the split of GDP and of employment among <b>agriculture</b>, <b>industry</b> and <b>services</b>. As economies develop, the farm share of GDP falls, and the farm share of employment usually falls more slowly. Output per worker in a sector, relative to the whole economy, is <b>share of GDP ÷ share of employment</b>: a value below 1 means workers there produce less than average. India\'s agriculture employs a large share of workers for a small share of GDP; China moved output and workers out of farming earlier. The shares here are illustrative, not statistics for any year.</p>',
            formulas: ['Output per worker, relative to the economy = share of GDP ÷ share of employment', 'Services share = 100 − agriculture − industry (for GDP and for employment)', 'Employment-weighted average of the three ratios = 1'],
            controls: [
                { id: 'ag', label: 'Agriculture: share of GDP (%)', min: 2, max: 40, step: 1, value: 17, unit: '%' },
                { id: 'ig', label: 'Industry: share of GDP (%)', min: 10, max: 50, step: 1, value: 28, unit: '%' },
                { id: 'ae', label: 'Agriculture: share of employment (%)', min: 3, max: 60, step: 1, value: 44, unit: '%' },
                { id: 'ie', label: 'Industry: share of employment (%)', min: 5, max: 35, step: 1, value: 25, unit: '%' }
            ],
            compute(v) {
                const sg = 100 - v.ag - v.ig, se = 100 - v.ae - v.ie;
                const pAg = v.ag / v.ae, pInd = v.ig / v.ie, pServ = sg / se;
                const gap = pServ / pAg;
                const names = ['Agriculture', 'Industry', 'Services'];
                return {
                    traces: [
                        { type: 'bar', x: names, y: [v.ag, v.ig, sg], name: 'Share of GDP (%)', marker: { color: '#2563eb' }, text: [v.ag, v.ig, sg].map(x => fmt(x, 0)), textposition: 'outside' },
                        { type: 'bar', x: names, y: [v.ae, v.ie, se], name: 'Share of employment (%)', marker: { color: '#f59e0b' }, text: [v.ae, v.ie, se].map(x => fmt(x, 0)), textposition: 'outside' }
                    ],
                    layout: { barmode: 'group', xaxis: { title: '' }, yaxis: { title: 'Share (%)', range: [0, 100] } },
                    metrics: { pAg, pInd, pServ, gap },
                    readings: `<div class="reading-row"><span>Agriculture output per worker (average = 1)</span><b>${fmt(pAg, 2)}</b></div>
                               <div class="reading-row"><span>Industry output per worker (average = 1)</span><b>${fmt(pInd, 2)}</b></div>
                               <div class="reading-row"><span>Services output per worker (average = 1)</span><b>${fmt(pServ, 2)}</b></div>
                               <div class="reading-row"><span>Services share of GDP / employment</span><b>${fmt(sg, 0)}% / ${fmt(se, 0)}%</b></div>
                               <div class="reading-row insight-row">💡 ${pAg < 0.5 ? 'Agriculture employs far more workers than its share of GDP justifies: output per worker there is under half the average, so moving workers to more productive work would raise output per worker for the whole economy.' : pAg < 0.9 ? 'Output per worker in agriculture is still below the economy average, so moving some workers to more productive work would raise output.' : 'Output per worker in agriculture is close to or above the average, so the farm workforce is not holding the economy back as much.'}</div>`
                };
            },
            practice: [
                { prompt: 'With the defaults, calculate output per worker in agriculture relative to the economy and check the reading.', hint: '17 ÷ 44 ≈ 0.39: a farm worker produces under 40% of the average worker\'s output.' },
                { prompt: 'Move the agriculture employment share down from 44% to 22% without changing GDP shares. What happens to output per worker in agriculture?', hint: 'It roughly doubles to 17 ÷ 22 ≈ 0.77 — fewer workers share the same farm output.' },
                { prompt: 'Why do the three relative-productivity values always average to 1 when weighted by employment?', hint: 'Each value is GDP share ÷ employment share, so multiplying by the employment share gives the GDP share, and the GDP shares add up to 100%.' }
            ],
            challenge: {
                prompt: 'Make output per worker in agriculture within 10% of the economy average (between 0.9 and 1.1).',
                check(state, metrics) { return !!metrics && metrics.pAg >= 0.9 && metrics.pAg <= 1.1; }
            }
        }
    );
}
