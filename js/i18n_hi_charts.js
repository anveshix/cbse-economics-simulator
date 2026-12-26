// Hindi for the text inside every Plotly chart (trace names, axis titles,
// chart titles, annotations, category labels) of the simulator and Data Lab
// sims, plus the default rows of the Data Lab tables.
//
// CHART_I18N_HI[simId] holds [english, hindi] pairs. sim-engine.js's
// translateChartText() applies the sim's own pairs and the shared `_common`
// ones together, longest first, and only where the English stands as whole
// words ("Demand" never matches inside "Demanded"), to the text the model
// already produced, so numbers in a label ("Shortage: 80 units") survive.
//
// DATALAB_ROWS_HI[simId] maps each English default-row text value to Hindi.
// The rows are translated when the table is first filled (a language toggle
// re-opens the sim, so it refills), so the table, chart and interpretation all
// show the same Hindi names. A student's own typed values are never touched.
//
// tools/test-curriculum.js (testChartsAreTranslated) sweeps every sim and
// fails on English left in a chart, on a number changed by translation, or on
// a dead pair.
/* exported CHART_I18N_HI, DATALAB_ROWS_HI */
const CHART_I18N_HI = {
    _common: [
        ['Demand', 'माँग'], ['Supply', 'पूर्ति'], ['Equilibrium', 'संतुलन'], ['Quantity', 'मात्रा'],
        ['Price', 'कीमत'], ['Current Point', 'वर्तमान बिंदु'], ['Current', 'वर्तमान'], ['Output', 'उत्पादन'],
        ['Data', 'आँकड़े'], ['Mean', 'माध्य'], ['Median', 'माध्यिका'], ['Value', 'मान'],
        ['(dotted)', '(बिंदुदार)'], ['(before)', '(पहले)'], ['units', 'इकाई'], ['Good', 'वस्तु'], ['Income', 'आय'],
        ['Consumption', 'उपभोग'], ['Line', 'रेखा'], ['National Income', 'राष्ट्रीय आय'], ['Cost', 'लागत']
    ],
    'micro-supply-demand': [['(original)', '(मूल)'], ['Original', 'मूल']],
    'macro-gdp': [
        ['Households', 'परिवार'], ['Firms', 'फ़र्में'], ['Government', 'सरकार'], ['Financial Market (Banks)', 'वित्तीय बाज़ार (बैंक)'],
        ['Foreign Sector', 'विदेशी क्षेत्र'], ['Consumption Exp. (C)', 'उपभोग व्यय (C)'], ['Factor Payments (Wages)', 'साधन भुगतान (मज़दूरी)'],
        ['Factor Services', 'साधन सेवाएँ'], ['Goods &amp; Services', 'वस्तुएँ और सेवाएँ'],
        ['Savings (S) — Leakage', 'बचत (S) — लीकेज'], ['Investment (I) — Injection', 'निवेश (I) — इंजेक्शन'],
        ['Taxes (T) — Leakage', 'कर (T) — लीकेज'], ['Govt Purchases (G) — Injection', 'सरकारी क्रय (G) — इंजेक्शन'],
        ['Exports (X) — Injection', 'निर्यात (X) — इंजेक्शन'], ['Imports (M) — Leakage', 'आयात (M) — लीकेज'],
        ['Money Flow (payments)', 'मौद्रिक प्रवाह (भुगतान)'], ['Real Flow (factors / goods)', 'वास्तविक प्रवाह (साधन / वस्तुएँ)']
    ],
    'micro-elasticity': [
        ['Engel Curve', 'एंजेल वक्र'], ["Consumer Income (₹'000/month)", "उपभोक्ता आय (₹'000/माह)"],
        ['Quantity Demanded of Good X', 'वस्तु X की माँगी गई मात्रा'], ['Quantity Demanded', 'माँगी गई मात्रा'],
        ['Demand for X vs Price of Y', 'X की माँग बनाम Y की कीमत'], ['Price of Related Good Y (₹)', 'संबंधित वस्तु Y की कीमत (₹)']
    ],
    'macro-multiplier': [
        ['(after)', '(बाद में)'], ['Old Equilibrium', 'पुराना संतुलन'],
        ['New Equilibrium', 'नया संतुलन'], ['Aggregate Expenditure', 'समग्र व्यय']
    ],
    'stats-correlation': [
        ['Best-fit line', 'सर्वोत्तम-अनुरूप रेखा'], ['Study Hours / Week', 'अध्ययन घंटे / सप्ताह'], ['Test Score', 'परीक्षा अंक']
    ],
    'india-poverty': [
        ['Line of Equality', 'समानता रेखा'], ['Lorenz Curve (Area of Inequality shaded)', 'लॉरेंज वक्र (असमानता का क्षेत्र छायांकित)'],
        ['Headcount Cutoff', 'निर्धनता रेखा (गणना सीमा)'], ['Cumulative % of Population', 'जनसंख्या का संचयी %'],
        ['Cumulative % of Income', 'आय का संचयी %']
    ],
    'micro-consumer-equilibrium': [
        ['Total Utility (right axis)', 'कुल उपयोगिता (दायाँ अक्ष)'], ['Total Utility (₹ worth)', 'कुल उपयोगिता (₹ मूल्य)'],
        ['Best affordable bundle (corner solution)', 'सर्वोत्तम वहनीय बंडल (कोने का हल)'], ['Current TU', 'वर्तमान TU'],
        ['Marginal Utility (in ₹)', 'सीमांत उपयोगिता (₹ में)'],
        ['(TU at its maximum — you would stop here only if the good were free)', '(TU अधिकतम — रुकने का बिंदु केवल तब, जब वस्तु मुफ़्त हो)'],
        ['Zero Utility', 'शून्य उपयोगिता'], ['Units Consumed', 'उपभोग की गई इकाइयाँ'],
        ['Marginal Utility (₹ worth)', 'सीमांत उपयोगिता (₹ मूल्य)'], ['Equi-Marginal Equilibrium', 'सम-सीमांत संतुलन'],
        ['Your', 'आपका'], ['Units of X purchased', 'खरीदी गई X की इकाइयाँ'], ['Marginal Utility per Rupee', 'प्रति रुपया सीमांत उपयोगिता']
    ],
    'micro-producer-costs': [
        ['Average Cost', 'औसत लागत'], ['Marginal Cost', 'सीमांत लागत'], ['(Minimum Average Cost)', '(न्यूनतम औसत लागत)'],
        ['Total Product (TP, right axis)', 'कुल उत्पाद (TP, दायाँ अक्ष)'], ['TP at L', 'L पर TP'], ['Average Product', 'औसत उत्पाद'], ['Marginal Product', 'सीमांत उत्पाद'], ['Zero', 'शून्य'],
        ['Phase I / II boundary (MP at its maximum)', 'अवस्था I / II की सीमा (MP अधिकतम)'],
        ['Phase II / III boundary (MP = 0, TP max)', 'अवस्था II / III की सीमा (MP = 0, TP अधिकतम)'],
        ['Labour Units', 'श्रम इकाइयाँ'], ['AP and MP (units)', 'AP और MP (इकाइयाँ)'], ['Total Product (units)', 'कुल उत्पाद (इकाइयाँ)'], ['(AP at its maximum)', '(AP अधिकतम)'], ['Phase', 'अवस्था']
    ],
    'micro-price-controls': [
        ['Quantity actually traded (the short side)', 'वास्तव में बेची-खरीदी गई मात्रा (छोटा पक्ष)'], ['Price Floor (not binding)', 'न्यूनतम कीमत सीमा (प्रभावी नहीं)'], ['Price Ceiling (not binding)', 'उच्चतम कीमत सीमा (प्रभावी नहीं)'],
        ['Price Floor', 'न्यूनतम कीमत सीमा'], ['Price Ceiling', 'उच्चतम कीमत सीमा'], ['Free-Market', 'मुक्त-बाज़ार'],
        ['Surplus', 'अधिशेष'], ['Shortage', 'कमी']
    ],
    'micro-market-structures': [
        ['Marginal Cost (perfect-competition benchmark)', 'सीमांत लागत (पूर्ण प्रतियोगिता मानक)'], ['Number of Firms', 'फ़र्मों की संख्या']
    ],
    'macro-money-creation': [
        ['New Deposit This Round', 'इस दौर की नई जमा'], ['Round', 'दौर'], ['Cumulative Money Created', 'संचयी सृजित मुद्रा'],
        ['Total Money Created', 'कुल सृजित मुद्रा'], ['Successive Deposit Rounds', 'क्रमिक जमा दौर'], ['Cumulative Total', 'संचयी कुल']
    ],
    'macro-govt-budget': [
        ['Revenue Receipts', 'राजस्व प्राप्तियाँ'], ['Non-debt Capital Receipts', 'गैर-ऋण पूँजीगत प्राप्तियाँ'],
        ['Revenue Exp.', 'राजस्व व्यय'], ['Capital Exp.', 'पूँजीगत व्यय'], ['Total Receipts (excl. borrowing)', 'कुल प्राप्तियाँ (उधार छोड़कर)'],
        ['Total Expenditure', 'कुल व्यय'], ['Budget Component', 'बजट घटक'], ['₹ Billion', '₹ अरब'],
        ['Fiscal Deficit', 'राजकोषीय घाटा']
    ],
    'macro-forex': [
        ['Demand for $', '$ की माँग'], ['Supply of $', '$ की पूर्ति'], ['Equilibrium Rate', 'संतुलन दर'],
        ['Quantity of US$ (millions)', 'US$ की मात्रा (मिलियन)'], ['Exchange Rate', 'विनिमय दर']
    ],
    'macro-inflation-gap': [
        ['Aggregate Supply (45° line, AS = Y)', 'समग्र पूर्ति (45° रेखा, AS = Y)'], ['Aggregate Demand', 'समग्र माँग'],
        ['Full Employment', 'पूर्ण रोज़गार'], ['National Income / Output (Y, ₹ crore)', 'राष्ट्रीय आय / उत्पादन (Y, ₹ करोड़)'],
        ['Aggregate Demand / Supply (₹ crore)', 'समग्र माँग / पूर्ति (₹ करोड़)'], ['AD needed for full employment', 'पूर्ण रोज़गार के लिए आवश्यक AD'],
        ['(vertical, at Yfe)', '(ऊर्ध्वाधर, Yfe पर)'], ['Deflationary Gap', 'अवस्फीतिक अंतराल'], ['Inflationary Gap', 'स्फीतिक अंतराल'],
        ['cr', 'करोड़'], ['Where AD would meet AS — beyond full employment, unattainable', 'जहाँ AD, AS से मिलती — पूर्ण रोज़गार से आगे, अप्राप्य']
    ],
    'stats-wpi-cpi-iip': [['Change since base year', 'आधार वर्ष से परिवर्तन'], ['Base year = 100', 'आधार वर्ष = 100'], ['Index (base year = 100)', 'सूचकांक (आधार वर्ष = 100)']],
    'stats-central-tendency-grouped': [['Workers (adjusted for class width)', 'श्रमिक (वर्ग-चौड़ाई के अनुसार समायोजित)'], ['Daily wage (₹)', 'दैनिक मज़दूरी (₹)'], ['Workers', 'श्रमिक'], ['Median', 'माध्यिका'], ['Mean', 'माध्य'], ['Mode', 'बहुलक']],
    'stats-weighted-mean': [['Price rise (%)', 'कीमत-वृद्धि (%)'], ['Price rise', 'कीमत-वृद्धि'], ['Simple mean', 'साधारण माध्य'], ['Weighted mean', 'भारित माध्य'], ['Item', 'मद']],
    'stats-time-series': [['Exports', 'निर्यात'], ['Imports', 'आयात'], ['Year', 'वर्ष'], ['₹ thousand crore', '₹ हज़ार करोड़']],
    'stats-dispersion': [['Range', 'परिसर'], ['Data Point', 'आँकड़ा बिंदु']],
    'stats-sampling-census': [
        ['Margin of error (left axis)', 'त्रुटि-सीमा (बायाँ अक्ष)'], ['Survey cost (right axis)', 'सर्वेक्षण लागत (दायाँ अक्ष)'], ['Your sample cost', 'आपके नमूने की लागत'], ['Your sample', 'आपका नमूना'],
        ['Sample as % of population (100% = census)', 'जनसंख्या का % जितना नमूना (100% = जनगणना)'], ['Margin of error (± ₹ thousand)', 'त्रुटि-सीमा (± ₹ हज़ार)'], ['Survey cost (₹ thousand)', 'सर्वेक्षण लागत (₹ हज़ार)']
    ],
    'stats-index-numbers': [
        ['Base Year Price', 'आधार वर्ष की कीमत'], ['Current Year Price', 'चालू वर्ष की कीमत'], ['Base Year', 'आधार वर्ष'],
        ['Price Index', 'कीमत सूचकांक'], ['Current Index', 'चालू सूचकांक'], ['Commodity', 'वस्तु'], ['Base', 'आधार']
    ],
    'india-human-capital': [
        ['Literacy Rate', 'साक्षरता दर'], ['Year', 'वर्ष'], ['Life Expectancy (yrs)', 'जीवन प्रत्याशा (वर्ष)'],
        ['Years from the start (illustrative projection — not official data)', 'आरंभ से वर्ष (उदाहरणात्मक अनुमान — आधिकारिक आँकड़े नहीं)']
    ],
    'india-employment-structure': [
        ['Agriculture', 'कृषि'], ['Industry', 'उद्योग'], ['Services', 'सेवाएँ'], ['Selected Year', 'चुना गया वर्ष'], ['yrs', ' वर्ष'],
        ['Years of Growth', 'संवृद्धि के वर्ष'], ['Share of Employment', 'रोज़गार में हिस्सा'], ['Informal Sector', 'अनौपचारिक क्षेत्र'],
        ['Formal Sector', 'औपचारिक क्षेत्र'], ['Informal now', 'अभी अनौपचारिक'], ['Formal now', 'अभी औपचारिक'],
        ['Share of Workforce', 'कार्यबल में हिस्सा']
    ],
    'micro-revenue-curves': [
        ['Average Revenue (AR = price)', 'औसत आगम (AR = कीमत)'], ['Marginal Revenue (MR)', 'सीमांत आगम (MR)'], ['Zero', 'शून्य'],
        ['Total Revenue (TR, right axis)', 'कुल आगम (TR, दायाँ अक्ष)'], ['Current TR', 'वर्तमान TR'], ['Current AR', 'वर्तमान AR'], ['Current MR', 'वर्तमान MR'],
        ['AR and MR (₹ per unit)', 'AR और MR (₹ प्रति इकाई)'], ['Total Revenue (₹)', 'कुल आगम (₹)']
    ],
    'micro-price-taker': [
        ['Market demand', 'बाज़ार माँग'], ['Market supply', 'बाज़ार पूर्ति'], ['Supply if one firm doubles its output', 'यदि एक फ़र्म उत्पादन दुगुना करे तो पूर्ति'],
        ['Market equilibrium', 'बाज़ार संतुलन'], ["Firm's demand curve (horizontal at the market price)", 'फ़र्म का माँग वक्र (बाज़ार कीमत पर क्षैतिज)'],
        ["Firm's output at the market price", 'बाज़ार कीमत पर फ़र्म का उत्पादन'], ['Price asked: no buyers', 'माँगी कीमत: कोई क्रेता नहीं'],
        ['Price asked: below the market price', 'माँगी कीमत: बाज़ार कीमत से नीचे'], ['Price asked = market price', 'माँगी कीमत = बाज़ार कीमत'],
        ['Market quantity', 'बाज़ार मात्रा'], ["Firm's output (units)", 'फ़र्म का उत्पादन (इकाई)']
    ],
    'micro-total-costs': [
        ['Total Fixed Cost (TFC)', 'कुल स्थिर लागत (TFC)'], ['Total Variable Cost (TVC)', 'कुल परिवर्ती लागत (TVC)'], ['Total Cost (TC)', 'कुल लागत (TC)'],
        ['TC − TVC = TFC (the gap never changes)', 'TC − TVC = TFC (अंतर कभी नहीं बदलता)'], ['Slope of TC at this output = MC', 'इस उत्पादन पर TC की ढलान = MC'],
        ['Slope of TVC at this output = MC (parallel)', 'इस उत्पादन पर TVC की ढलान = MC (समानांतर)'], ['Inflexion of TVC and TC (MC at its minimum)', 'TVC और TC का विभंग (MC न्यूनतम)'],
        ['Current TC', 'वर्तमान TC'], ['Current TVC', 'वर्तमान TVC']
    ],
    'micro-elasticity-supply-methods': [
        ['Supply cutting the quantity axis (Es < 1)', 'मात्रा अक्ष को काटती पूर्ति (Es < 1)'], ['Supply through the origin (Es = 1)', 'मूल बिंदु से गुज़रती पूर्ति (Es = 1)'],
        ['Supply cutting the price axis (Es > 1)', 'कीमत अक्ष को काटती पूर्ति (Es > 1)'], ['Perfectly inelastic supply (Es = 0)', 'पूर्णतः बेलोचदार पूर्ति (Es = 0)'],
        ['Perfectly elastic supply (Es = ∞)', 'पूर्णतः लोचदार पूर्ति (Es = ∞)'], ['Meets the quantity axis ⇒ Es < 1', 'मात्रा अक्ष से मिलती है ⇒ Es < 1'],
        ['Meets the price axis ⇒ Es > 1', 'कीमत अक्ष से मिलती है ⇒ Es > 1'], ['Passes through the origin ⇒ Es = 1', 'मूल बिंदु से गुज़रती है ⇒ Es = 1'],
        ['Same quantity at every price', 'हर कीमत पर वही मात्रा'], ['Any quantity at this price', 'इस कीमत पर कोई भी मात्रा'],
        ['Before → after', 'पहले → बाद में'], ['Before', 'पहले'], ['After', 'बाद में'], ['Quantity supplied', 'पूर्ति की मात्रा']
    ],
    'micro-elasticity-methods': [
        ['Perfectly inelastic demand (Ed = 0)', 'पूर्णतः बेलोचदार माँग (Ed = 0)'], ['Perfectly elastic demand (Ed = ∞)', 'पूर्णतः लोचदार माँग (Ed = ∞)'],
        ['Demand (Q = 100 − P)', 'माँग (Q = 100 − P)'], ['Total expenditure before (P₀ × Q₀)', 'कुल व्यय पहले (P₀ × Q₀)'],
        ['Total expenditure after (P₁ × Q₁)', 'कुल व्यय बाद में (P₁ × Q₁)'], ['Before', 'पहले'], ['After', 'बाद में']
    ],
    'micro-ppf': [['(Efficient Frontier)', '(कुशल सीमा)'], ['Chosen Point', 'चुना गया बिंदु'], ['Slope = opportunity cost (MRT)', 'ढलान = अवसर लागत (MRT)']],
    'micro-indifference-curve': [
        ['Lower IC (attainable, not chosen)', 'निचला IC (प्राप्य, पर चुना नहीं गया)'], ['IC through Equilibrium', 'संतुलन से गुज़रता IC'],
        ['Higher IC (unattainable)', 'ऊँचा IC (अप्राप्य)'], ['Same IC: MRS falls as X rises', 'उसी IC पर: X बढ़ने पर MRS घटता है'], ['Budget Line (shaded = budget set)', 'बजट रेखा (छायांकित = बजट समुच्चय)'], ['Budget Line', 'बजट रेखा'], ['Consumer Equilibrium', 'उपभोक्ता संतुलन']
    ],
    'micro-market-supply': [
        ['Firm A (SS)', 'फ़र्म A (SS)'], ['Firm B (SS)', 'फ़र्म B (SS)'], ['Firm C (SS)', 'फ़र्म C (SS)'],
        ['Market supply (sum)', 'बाज़ार पूर्ति (योग)'], ['Quantity supplied', 'पूर्ति की मात्रा'], ['₹ per unit', '₹ प्रति इकाई']
    ],
    'micro-market-demand': [
        ['Household A (DD)', 'परिवार A (DD)'], ['Household B (DD)', 'परिवार B (DD)'], ['Household C (DD)', 'परिवार C (DD)'],
        ['Market demand (sum)', 'बाज़ार माँग (योग)'], ['Quantity demanded', 'माँगी गई मात्रा'], ['₹ per unit', '₹ प्रति इकाई']
    ],
    'micro-revenue-producer-equilibrium': [
        ['Producer Equilibrium', 'उत्पादक संतुलन'], ['₹ per unit', '₹ प्रति इकाई'],
        ['No output (MC > MR from the first unit)', 'कोई उत्पादन नहीं (पहली इकाई से ही MC > MR)']
    ],
    'micro-elasticity-supply': [
        ['Market Period Supply', 'बाज़ार अवधि की पूर्ति'], ['Short Run Supply', 'अल्पकालीन पूर्ति'],
        ['Long Run Supply', 'दीर्घकालीन पूर्ति'], ['Quantity Supplied', 'पूर्ति की गई मात्रा']
    ],
    'stats-central-tendency': [['Marks', 'अंक'], ['Student', 'छात्र'], ['Mode', 'बहुलक']],
    'stats-data-organisation': [
        ['Histogram', 'आयतचित्र'], ['Frequency Polygon', 'आवृत्ति बहुभुज'], ['Ogive (Less Than)', 'तोरण (से कम)'],
        ['(read from Ogive)', '(तोरण से पढ़ी गई)'], ['Class Interval (midpoint / upper boundary)', 'वर्ग अंतराल (मध्य बिंदु / ऊपरी सीमा)'],
        ['Frequency', 'आवृत्ति'], ['Cumulative Frequency', 'संचयी आवृत्ति']
    ],
    'stats-data-presentation': [['Bar Diagram', 'दंड आरेख'], ['Pie Diagram', 'वृत्त आरेख'], ['Category', 'श्रेणी']],
    'macro-national-income-methods': [
        ['Value Added Method', 'मूल्य वर्धित विधि'], ['Income Method', 'आय विधि'], ['Method', 'विधि']
    ],
    'macro-money-supply': [
        ['Items', 'मदें'], ['Currency issued', 'जारी करेंसी'], ['Cash in bank vaults (not counted)', 'बैंक तिजोरी में नकद (गिना नहीं जाता)'], ['Currency held by the public', 'जनता के पास करेंसी'],
        ['Demand deposits (gross)', 'माँग जमा (सकल)'], ['Inter-bank deposits (not counted)', 'अंतर-बैंक जमा (गिनी नहीं जाती)'], ['Net demand deposits', 'निवल माँग जमा'], ['Money supply', 'मुद्रा पूर्ति'],
        ['Component', 'घटक'], ['Amount (₹ crore)', 'राशि (₹ करोड़)']
    ],
    'macro-reserve-instruments': [
        ['Baseline (CRR 4%, SLR 18%, no OMO, margin 25%)', 'आधार-रेखा (CRR 4%, SLR 18%, OMO नहीं, सीमांत आवश्यकता 25%)'], ['With your settings', 'आपकी सेटिंग के साथ'],
        ['Lendable funds with banks (₹ crore)', 'बैंकों के पास उधार योग्य निधि (₹ करोड़)'], ['Potential money-supply change from OMO (₹ crore)', 'OMO से मुद्रा पूर्ति में संभावित परिवर्तन (₹ करोड़)'],
        ['Loan against ₹1,000 collateral (₹)', '₹1,000 की जमानत पर ऋण (₹)'], ['Measure', 'माप'], ['Amount', 'राशि']
    ],
    'macro-policy-rates': [
        ['Baseline (repo 6.5%)', 'आधार-रेखा (रेपो 6.5%)'], ['With your settings', 'आपकी सेटिंग के साथ'], ['Reverse repo rate', 'रिवर्स रेपो दर'], ['Repo rate', 'रेपो दर'],
        ['Bank rate', 'बैंक दर'], ['Bank lending rate', 'बैंक की उधार दर'], ['Interest rate (% per year)', 'ब्याज दर (% प्रति वर्ष)'], ['Rate', 'दर']
    ],
    'macro-equilibrium-si': [
        ['Saving (S)', 'बचत (S)'], ['Planned investment (I)', 'नियोजित निवेश (I)'], ['Equilibrium (S = I)', 'संतुलन (S = I)'], ['Output chosen', 'चुना गया उत्पादन'],
        ['Gap = unplanned inventory change', 'अंतर = मालसूची में अनियोजित परिवर्तन'], ['Output / Income (Y, ₹ crore)', 'उत्पादन / आय (Y, ₹ करोड़)'], ['Saving / Investment (₹ crore)', 'बचत / निवेश (₹ करोड़)']
    ],
    'macro-gap-correction': [
        ['Aggregate Supply (45° line)', 'समग्र पूर्ति (45° रेखा)'], ['AD before policy', 'नीति से पहले AD'], ['AD after policy', 'नीति के बाद AD'], ['AD that gives full employment', 'पूर्ण रोज़गार देने वाली AD'],
        ['Full employment (Y_F)', 'पूर्ण रोज़गार (Y_F)'], ['Remaining inflationary gap', 'शेष स्फीतिक अंतराल'], ['Remaining deflationary gap', 'शेष अवस्फीतिक अंतराल'],
        ['Income / Output (Y, ₹ crore)', 'आय / उत्पादन (Y, ₹ करोड़)'], ['Aggregate Demand (₹ crore)', 'समग्र माँग (₹ करोड़)']
    ],
    'macro-budget-balance': [
        ['Public debt', 'सार्वजनिक ऋण'], ['Interest payments that year', 'उस वर्ष का ब्याज भुगतान'], ['Opening debt', 'प्रारंभिक ऋण'], ['Years from now', 'अब से वर्ष'], ['₹ thousand crore', '₹ हज़ार करोड़']
    ],
    'macro-bop-balance': [
        ['Trade balance (goods)', 'व्यापार संतुलन (वस्तुएँ)'], ['Services and transfers', 'सेवाएँ और अंतरण'], ['Current account', 'चालू खाता'], ['Capital account', 'पूँजी खाता'], ['Errors and omissions', 'त्रुटियाँ और चूक'], ['Overall BoP', 'कुल BoP'], ['Balance', 'शेष'], ['$ billion', '$ अरब']
    ],
    'macro-exrate-regimes': [
        ['Demand for $', '$ की माँग'], ['Supply of $', '$ की पूर्ति'], ['Rate in force', 'प्रचलित दर'], ['Market-clearing rate', 'बाज़ार-संतुलन दर'], ['Central bank intervention', 'केंद्रीय बैंक का दख़ल'],
        ['Quantity of US$ (millions)', 'US$ की मात्रा (मिलियन)'], ['Exchange Rate (₹/$)', 'विनिमय दर (₹/$)']
    ],
    'macro-aggregates': [
        ['Aggregates', 'समुच्चय'], ['GDP at market price', 'बाज़ार कीमत पर GDP'], ['GNP at market price', 'बाज़ार कीमत पर GNP'], ['NDP at market price', 'बाज़ार कीमत पर NDP'],
        ['NNP at market price', 'बाज़ार कीमत पर NNP'], ['GDP at factor cost', 'साधन लागत पर GDP'], ['NNP at factor cost (National Income)', 'साधन लागत पर NNP (राष्ट्रीय आय)'],
        ['Aggregate', 'समुच्चय'], ['Value (₹ crore)', 'मूल्य (₹ करोड़)']
    ],
    'macro-real-nominal': [
        ['Nominal GDP', 'मौद्रिक GDP'], ['Real GDP (base-year prices)', 'वास्तविक GDP (आधार-वर्ष कीमतें)'], ['GDP deflator (right axis)', 'GDP अपस्फीतिक (दायाँ अक्ष)'],
        ['GDP deflator (base = 100)', 'GDP अपस्फीतिक (आधार = 100)'], ['GDP (₹ thousand crore)', 'GDP (₹ हज़ार करोड़)'], ['Year', 'वर्ष']
    ],
    'macro-propensity': [['Fitted Consumption Line', 'आसंजित उपभोग रेखा']],
    'ied-wpr-labour': [
        ['Per 1,000 people', 'प्रति 1,000 लोग'], ['Formal workers', 'औपचारिक कामगार'], ['Informal workers', 'अनौपचारिक कामगार'], ['Unemployed', 'बेरोज़गार'], ['Outside the labour force', 'श्रम बल से बाहर'], ['People per 1,000', 'प्रति 1,000 लोग']
    ],
    'ied-rural-credit-debt': [
        ['Moneylender loan', 'साहूकार का ऋण'], ['Institutional loan', 'संस्थागत ऋण'], ['Years from now', 'अब से वर्ष'], ['₹ thousand owed', '₹ हज़ार बकाया']
    ],
    'ied-resource-sustainability': [
        ['Resource stock', 'संसाधन भंडार'], ['Carrying capacity', 'वहन-क्षमता'], ['Years from now', 'अब से वर्ष'], ['Stock (% of the original)', 'भंडार (मूल का %)']
    ],
    "ied-growth-per-capita": [["Income per person", "प्रति व्यक्ति आय"], ["Population", "जनसंख्या"], ["Years from now", "अब से वर्ष"], ["Index (start = 100)", "सूचकांक (आरंभ = 100)"]],
    "ied-hdi-calculator": [["Index (0 to 1)", "सूचकांक (0 से 1)"], ["Education", "शिक्षा"], ["Health", "स्वास्थ्य"], ["Income", "आय"], ["Index", "सूचकांक"]],
    "ied-sectoral-structure": [["Share of employment (%)", "रोज़गार में हिस्सा (%)"], ["Share of GDP (%)", "GDP में हिस्सा (%)"], ["Share (%)", "हिस्सा (%)"], ["Agriculture", "कृषि"], ["Industry", "उद्योग"], ["Services", "सेवाएँ"]],
    'stats-intro-simplify': [["Pocket money (₹ a month)", "जेब-खर्ची (₹ मासिक)"], ["Households (B)", "परिवार (B)"], ["Households", "परिवार"], ["Average", "औसत"], ["Area A", "क्षेत्र A"], ["Area B", "क्षेत्र B"]],
    'ied-gst-cascade': [
        ['Manufacturer', 'निर्माता'], ['Wholesaler', 'थोक व्यापारी'], ['Retailer', 'खुदरा विक्रेता'],
        ['Without input credit (tax on tax)', 'आगत क्रेडिट के बिना (कर पर कर)'], ['GST (value added only)', 'GST (केवल मूल्यवर्धन)'], ['₹ tax paid at the stage', '₹ उस चरण पर चुकाया कर']
    ],
    'ied-comparison-neighbours': [
        ['GDP Growth Rate', 'GDP संवृद्धि दर'], ['Value (% or HDI × 100)', 'मान (% या HDI × 100)'], ['Agriculture Share of GDP', 'GDP में कृषि का हिस्सा'],
        ['Country', 'देश'], ['Agriculture Share', 'कृषि का हिस्सा']
    ]
};

const DATALAB_ROWS_HI = {
    'stats-weighted-mean': { Food: 'खाद्य', Fuel: 'ईंधन', Clothing: 'वस्त्र', Rent: 'किराया' },
    'stats-index-numbers': {
        'Rice (per kg)': 'चावल (प्रति kg)', 'Wheat (per kg)': 'गेहूँ (प्रति kg)', 'Milk (per litre)': 'दूध (प्रति लीटर)',
        'Petrol (per litre)': 'पेट्रोल (प्रति लीटर)', 'Sugar (per kg)': 'चीनी (प्रति kg)'
    },
    'stats-central-tendency': {
        Aarav: 'आरव', Diya: 'दीया', Kabir: 'कबीर', Meera: 'मीरा', Ishaan: 'ईशान', Ananya: 'अनन्या', Vihaan: 'विहान', Sara: 'सारा'
    },
    'stats-data-presentation': {
        Food: 'भोजन', Housing: 'आवास', Education: 'शिक्षा', Transport: 'परिवहन', Health: 'स्वास्थ्य', Other: 'अन्य'
    },
    'macro-national-income-methods': { 'Farmer (wheat)': 'किसान (गेहूँ)', 'Flour Mill': 'आटा मिल', Bakery: 'बेकरी' },
    'macro-propensity': { 'Year 1': 'वर्ष 1', 'Year 2': 'वर्ष 2', 'Year 3': 'वर्ष 3', 'Year 4': 'वर्ष 4', 'Year 5': 'वर्ष 5', 'Year 6': 'वर्ष 6' },
    'ied-comparison-neighbours': { India: 'भारत', Pakistan: 'पाकिस्तान', China: 'चीन' }
};

// Readings and formula lines that compute() builds and that had slipped past
// READINGS_I18N_HI. Prepended, because translateReadings() applies pairs in
// order: a whole sentence must be replaced before an older pair rewrites one
// word inside it and leaves the rest of the sentence unmatched.
(function () {
    if (typeof READINGS_I18N_HI === 'undefined') return;
    const EXTRA = {
        'micro-market-structures': [
            ['As N rises, each firm has less market power and undercutting rivals matters more — price is pushed down toward marginal cost. At N=1 (monopoly) price is highest and output lowest; the blue P(N) curve approaches, but never touches, the green MC line — it gets arbitrarily close only in the limit N→∞.',
                'जैसे-जैसे N बढ़ता है, हर फ़र्म की बाज़ार शक्ति घटती है और प्रतिद्वंद्वियों से सस्ता बेचना अधिक मायने रखने लगता है — कीमत सीमांत लागत की ओर नीचे धकेली जाती है। N=1 (एकाधिकार) पर कीमत सबसे ऊँची और उत्पादन सबसे कम है; नीला P(N) वक्र हरी MC रेखा के पास आता जाता है, पर उसे कभी छूता नहीं — वह केवल सीमा N→∞ में मनचाहे ढंग से पास पहुँचता है।']
        ],
        'macro-money-creation': [
            ['The orange cumulative line climbs toward, but never quite reaches, the green Total Money Created line — an infinite number of ever-shrinking rounds sums to a FINITE total.',
                'नारंगी संचयी रेखा हरी "कुल सृजित मुद्रा" रेखा की ओर चढ़ती है, पर उस तक कभी पूरी तरह नहीं पहुँचती — लगातार छोटे होते अनगिनत दौरों का योग एक सीमित (FINITE) कुल बनता है।']
        ],
        'stats-dispersion': [
            ["Range and QD only use the extreme/positional values, so they're quick but ignore most of the data. SD and CV use every value, so they're more reliable — CV is best for comparing the consistency of two datasets with different means.",
                'परिसर और QD केवल चरम/स्थितीय मानों का उपयोग करते हैं, इसलिए वे जल्दी निकल आते हैं पर अधिकांश आँकड़ों को अनदेखा करते हैं। SD और CV हर मान का उपयोग करते हैं, इसलिए अधिक विश्वसनीय हैं — अलग-अलग माध्य वाले दो आँकड़ा-समूहों की स्थिरता की तुलना के लिए CV सबसे अच्छा है।']
        ],
        'micro-consumer-equilibrium': [['Total Utility (your bundle)', 'कुल उपयोगिता (आपका बंडल)']],
        'micro-producer-costs': [
            [' units (AC', ' इकाई (AC'],
            ['(raises AC at every Q, but never changes MC)', '(हर Q पर AC बढ़ाती है, पर MC को कभी नहीं बदलती)'],
            ['Fixed Cost = ₹', 'स्थिर लागत = ₹'],
            ['TP = f(L), other factors fixed', 'TP = f(L), अन्य साधन स्थिर'],
            ['Law of Variable Proportions: MP rises, then falls, then turns negative', 'परिवर्ती अनुपात का नियम: MP पहले बढ़ता है, फिर घटता है, फिर ऋणात्मक हो जाता है']
        ],
        'macro-inflation-gap': [[' cr)', ' करोड़)'], [' cr<', ' करोड़<']],
        'india-employment-structure': [
            ['Structural Transformation: labour shifts from Agriculture → Industry & Services as the economy develops', 'संरचनात्मक परिवर्तन: अर्थव्यवस्था के विकास के साथ श्रम कृषि से उद्योग और सेवाओं की ओर जाता है'],
            ['Informal Sector: no job/social security, often self-employed or casual labour', 'अनौपचारिक क्षेत्र: नौकरी/सामाजिक सुरक्षा नहीं, प्रायः स्व-रोज़गार या अनियत श्रम'],
            ['Formal Sector: registered enterprises, regular wages, legal & social protection', 'औपचारिक क्षेत्र: पंजीकृत उद्यम, नियमित मज़दूरी, कानूनी और सामाजिक सुरक्षा']
        ],
        'micro-elasticity': [
            ['Determinants of Ed: substitutes, necessity vs luxury, share of income, time period', 'Ed के निर्धारक: स्थानापन्न, आवश्यकता बनाम विलासिता, आय में हिस्सा, समयावधि'],
            ['(X and Y are substitutes)', '(X और Y स्थानापन्न हैं)'], ['(normal good)', '(सामान्य वस्तु)'],
            ['Point elasticity:', 'बिंदु लोच:'], ['Demand: ', 'माँग: ']
        ]
    };
    Object.keys(EXTRA).forEach(id => { READINGS_I18N_HI[id] = EXTRA[id].concat(READINGS_I18N_HI[id] || []); });
})();

// The two simulator PREDICT cards (sim.predict), read through hiPath().
(function () {
    if (typeof SIM_I18N_HI === 'undefined') return;
    const PREDICT = {
        'micro-elasticity': {
            prompt: '"निकट स्थानापन्नों की संख्या" खींचने से पहले अनुमान लगाइए: माँग की कीमत लोच का क्या होगा?',
            choices: [{ label: '📈 माँग अधिक लोचदार होती है (|Ed| बढ़ता है)' }, { label: '📉 माँग कम लोचदार होती है (|Ed| घटता है)' }]
        },
        'micro-ppf': {
            prompt: '"सीमा पर" रहते हुए, वस्तु X का उत्पादन बढ़ाने से पहले अनुमान लगाइए: X की एक और इकाई की अवसर लागत का क्या होगा?',
            choices: [{ label: '📈 अवसर लागत बढ़ती है' }, { label: '📉 अवसर लागत घटती है' }]
        }
    };
    Object.keys(PREDICT).forEach(id => { SIM_I18N_HI[id] = SIM_I18N_HI[id] || {}; SIM_I18N_HI[id].predict = PREDICT[id]; });
})();
