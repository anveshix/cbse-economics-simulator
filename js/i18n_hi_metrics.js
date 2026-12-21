// Hindi labels for the "⚡ परिणामी प्रभाव" (resulting effect) line that
// js/transition-layer.js builds from each sim's compute() metrics — and that
// Mima reads aloud. Before this file every one of those labels stayed in
// English in Hindi mode. Labels shared across chapters (Ed, AC, MRT, sd…)
// live in transition-layer.js's ECON_METRIC_LABELS_HI; the sim-specific ones
// below are merged into each sim's SIM_I18N_HI entry as `metricLabels`, read
// through the same hiPath() as every other per-sim Hindi string.
// tools/test-curriculum.js (testEffectLabelsAreTranslated) fails the build if
// any numeric metric a simulator sim produces lacks a Hindi label here or in
// the glossary, or if a key here matches no real metric.
(function () {
    if (typeof SIM_I18N_HI === 'undefined') return;
    const LABELS = {
        'micro-supply-demand': {
            equilibriumPrice: 'संतुलन कीमत', equilibriumQuantity: 'संतुलन मात्रा',
            demandShift: 'निवल माँग शिफ्ट', supplyShift: 'निवल आपूर्ति शिफ्ट (+ = आपूर्ति घटी)'
        },
        'micro-elasticity': { substitutes: 'निकट स्थानापन्नों की संख्या', Q: 'माँगी गई मात्रा', TE: 'कुल व्यय (P × Q)', choke: 'अवरोध कीमत (choke price)' },
        'micro-elasticity-supply': { Q: 'पूर्ति की गई मात्रा' },
        'macro-gdp': {
            consumption: 'उपभोग व्यय', wages: 'कारक भुगतान', saving: 'बचत (S)', investment: 'निवेश (I)',
            g: 'सरकारी व्यय (G)', nx: 'निवल निर्यात (X − M)', taxes: 'कर (T)', exportsVal: 'निर्यात (X)',
            imports: 'आयात (M)', totalInjections: 'कुल इंजेक्शन', totalLeakages: 'कुल लीकेज', gdpExp: 'GDP (व्यय विधि)'
        },
        'macro-money-supply': { currencyPublic: 'जनता के पास करेंसी', ndd: 'निवल माँग जमा', moneySupply: 'मुद्रा पूर्ति' },
        'macro-reserve-instruments': { lendable: 'बैंकों के पास उधार योग्य निधि', multiplier: 'साख गुणक', omoEffect: 'OMO से मुद्रा पूर्ति में संभावित परिवर्तन', loanPer1000: '₹1,000 की जमानत पर ऋण' },
        'macro-policy-rates': { reverse: 'रिवर्स रेपो दर', bankRate: 'बैंक दर', lending: 'बैंक की उधार दर', loanCost: '₹10 लाख के ऋण पर वार्षिक ब्याज', parkEarn: 'RBI के पास ₹100 करोड़ पर वार्षिक कमाई', borrowCost: 'RBI से ₹100 करोड़ उधार पर वार्षिक ब्याज' },
        'macro-equilibrium-si': { Ystar: 'संतुलन उत्पादन', adAtY: 'इस उत्पादन पर AD', saving: 'इस उत्पादन पर नियोजित बचत', inv: 'नियोजित निवेश', invChange: 'मालसूची में अनियोजित परिवर्तन' },
        'macro-gap-correction': { gapBefore: 'नीति से पहले अंतराल', gapAfter: 'नीति के बाद अंतराल', needG: 'आवश्यक G परिवर्तन', needT: 'आवश्यक कर परिवर्तन', Ystar: 'नीति के बाद संतुलन आय' },
        'macro-budget-balance': { fd1: 'राजकोषीय घाटा (वर्ष 1)', pd1: 'प्राथमिक घाटा (वर्ष 1)', interest1: 'ब्याज भुगतान (वर्ष 1)', debt10: '10 वर्ष बाद सार्वजनिक ऋण' },
        'macro-bop-balance': { bot: 'व्यापार संतुलन (वस्तुएँ)', invis: 'सेवाएँ और अंतरण', ca: 'चालू खाता शेष', ka: 'पूँजी खाता शेष', bop: 'कुल BoP शेष' },
        'macro-exrate-regimes': { rate: 'प्रचलित दर (₹/$)', pStar: 'बाज़ार-संतुलन दर (₹/$)', reserves: 'विदेशी मुद्रा भंडार में परिवर्तन', move: 'आधार दर के सापेक्ष रुपये की चाल (%)' },
        'macro-aggregates': { gdpMP: 'बाज़ार कीमत पर GDP', gnpMP: 'बाज़ार कीमत पर GNP', ndpMP: 'बाज़ार कीमत पर NDP', nnpMP: 'बाज़ार कीमत पर NNP', gdpFC: 'साधन लागत पर GDP', nnpFC: 'साधन लागत पर NNP (राष्ट्रीय आय)' },
        'macro-multiplier': {
            k: 'व्यय गुणक (k)', kt: 'कर गुणक (kt)', dySpending: 'व्यय से ΔY', dyTax: 'कर से ΔY', Y0: 'पुरानी संतुलन आय', Y1: 'नई संतुलन आय'
        },
        'micro-consumer-equilibrium': {
            muPerRupee: 'प्रति रुपया MU', Qstar: 'संतुलन Q* (MU = कीमत)', Qx: 'X की मात्रा (Qx)', Qy: 'Y की मात्रा (Qy)',
            muxPerRupee: 'X की प्रति रुपया MU (MUx/Px)', muyPerRupee: 'Y की प्रति रुपया MU (MUy/Py)',
            diff: 'MUx/Px − MUy/Py का अंतर', bestQx: 'समसीमांत Qx', bestQy: 'समसीमांत Qy'
        },
        'micro-producer-costs': { qStar: 'न्यूनतम-AC उत्पादन (Q*)', acStar: 'न्यूनतम बिंदु पर AC', phase: 'अवस्था (साधन के प्रतिफल)' },
        'micro-price-controls': { gap: 'कमी / अधिशेष', traded: 'वास्तव में बेची-खरीदी गई मात्रा' },
        'micro-market-structures': { P: 'बाज़ार कीमत', Q: 'बाज़ार मात्रा', N: 'फ़र्मों की संख्या' },
        'macro-money-creation': { totalMoney: 'कुल सृजित मुद्रा', creditCreated: 'सृजित साख (ऋण)' },
        'macro-govt-budget': { revenueDeficit: 'राजस्व घाटा', fiscalDeficit: 'राजकोषीय घाटा', primaryDeficit: 'प्राथमिक घाटा' },
        'ied-gst-cascade': { taxOld: 'क्रेडिट के बिना कुल कर', taxGst: 'GST में कुल कर', priceOld: 'क्रेडिट के बिना उपभोक्ता कीमत', priceGst: 'GST में उपभोक्ता कीमत' },
        "ied-growth-per-capita": {"pcg": "प्रति व्यक्ति आय की संवृद्धि (% वार्षिक)", "dblGdp": "GDP के दोगुना होने में वर्ष", "dblPc": "प्रति व्यक्ति आय के दोगुना होने में वर्ष (0 = कभी नहीं)", "pc30": "30 वर्ष बाद प्रति व्यक्ति आय (आरंभ = 100)"},
        "ied-hdi-calculator": {"hdi": "HDI सूचकांक (0–1)", "lei": "स्वास्थ्य सूचकांक", "ei": "शिक्षा सूचकांक", "ii": "आय सूचकांक"},
        "ied-sectoral-structure": {"pAg": "कृषि: प्रति कामगार उत्पादन (औसत = 1)", "pInd": "उद्योग: प्रति कामगार उत्पादन (औसत = 1)", "pServ": "सेवाएँ: प्रति कामगार उत्पादन (औसत = 1)", "gap": "सेवाएँ ÷ कृषि प्रति कामगार उत्पादन"},
        'stats-intro-simplify': {"meanA": "क्षेत्र A की औसत जेब-खर्ची (₹)", "meanB": "क्षेत्र B की औसत जेब-खर्ची (₹)", "lowA": "न्यूनतम, क्षेत्र A (₹)", "highA": "अधिकतम, क्षेत्र A (₹)", "lowB": "न्यूनतम, क्षेत्र B (₹)", "highB": "अधिकतम, क्षेत्र B (₹)"},
        'ied-wpr-labour': { wpr: 'कार्यबल सहभागिता दर (%)', lfpr: 'श्रम बल सहभागिता दर (%)', ur: 'बेरोज़गारी दर (%)', informalW: 'अनौपचारिक कामगार (प्रति 1,000 लोग)' },
        'ied-rural-credit-debt': { debtM: '10 वर्ष बाद साहूकार का ऋण', debtF: '10 वर्ष बाद औपचारिक ऋणदाता का ऋण', interestM: 'प्रथम वर्ष का ब्याज, साहूकार', interestF: 'प्रथम वर्ष का ब्याज, औपचारिक ऋणदाता' },
        'ied-resource-sustainability': { msy: 'अधिकतम टिकाऊ कटाई', stock40: '40 वर्ष बाद भंडार' },
        'macro-forex': { P: 'विनिमय दर (₹/$)', Q: 'व्यापारित US$ की मात्रा' },
        'macro-inflation-gap': {
            Ystar: 'संतुलन आय (AD = AS)', gapSize: 'अंतराल का आकार (Yfe पर ऊर्ध्वाधर)', adAtYfe: 'पूर्ण रोज़गार पर AD', output: 'उत्पादन'
        },
        'stats-dispersion': { range: 'परिसर' },
        'stats-sampling-census': { n: 'सर्वेक्षित परिवार', margin: 'त्रुटि-सीमा (±)', cost: 'सर्वेक्षण लागत', savingPct: 'जनगणना की तुलना में बचत', censusCost: 'जनगणना लागत' },
        'india-human-capital': { literacy: 'साक्षरता दर (%)', lifeExpectancy: 'जीवन प्रत्याशा (वर्ष)' },
        'india-employment-structure': {
            agri: 'कृषि (% रोज़गार)', industry: 'उद्योग (% रोज़गार)', services: 'सेवाएँ (% रोज़गार)',
            formal: 'औपचारिक क्षेत्र (%)', informal: 'अनौपचारिक क्षेत्र (%)'
        },
        'micro-revenue-curves': { TR: 'कुल आगम', AR: 'औसत आगम', MR: 'सीमांत आगम' },
        'micro-price-taker': { P: 'बाज़ार कीमत', Q: 'बाज़ार मात्रा', firmQ: 'एक फ़र्म का उत्पादन', priceEffect: 'फ़र्म उत्पादन दुगुना करे तो कीमत में गिरावट', priceEffectPct: 'कीमत में गिरावट (बाज़ार कीमत का %)', sold: 'बेची गई इकाइयाँ', revenue: 'इस माँगी कीमत पर आगम', revenueMkt: 'बाज़ार कीमत पर आगम' },
        'micro-total-costs': { TFC: 'कुल स्थिर लागत', TVC: 'कुल परिवर्ती लागत', TC: 'कुल लागत', MC: 'सीमांत लागत', gap: 'TC और TVC के बीच अंतर' },
        'micro-elasticity-supply-methods': { Es: 'पूर्ति की कीमत लोच (प्रतिशत विधि)', pctQ: 'पूर्ति की मात्रा में % परिवर्तन', pctP: 'कीमत में % परिवर्तन' },
        'micro-elasticity-methods': { Ed: 'कीमत लोच (प्रतिशत विधि)', pctQ: 'मात्रा में % परिवर्तन', pctP: 'कीमत में % परिवर्तन', TE0: 'पहले कुल व्यय', TE1: 'बाद में कुल व्यय' },
        'micro-ppf': { oppCost: 'इस बिंदु पर अवसर लागत', X: 'बिंदु पर वस्तु X', Y: 'बिंदु पर वस्तु Y', Yfrontier: 'इस X पर सीमा का Y', nextCost: 'X की अगली पूरी इकाई की लागत' },
        'micro-indifference-curve': { X: 'संतुलन पर वस्तु X', Y: 'संतुलन पर वस्तु Y', priceRatio: 'कीमत अनुपात (Px/Py)', mrsLeft: 'आधे X पर MRS', mrsRight: '1.5 गुना X पर MRS' },
        'micro-revenue-producer-equilibrium': { Qstar: 'संतुलन उत्पादन (Q*)', MRatQstar: 'Q* पर MR', MCatQstar: 'Q* पर MC', profit: 'लाभ' }
    };
    Object.keys(LABELS).forEach(id => {
        SIM_I18N_HI[id] = SIM_I18N_HI[id] || {};
        SIM_I18N_HI[id].metricLabels = Object.assign({}, SIM_I18N_HI[id].metricLabels, LABELS[id]);
    });
})();
