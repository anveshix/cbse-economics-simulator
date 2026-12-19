// Quiz banks for the 3 sims defined in js/simulations_macro_datalab.js.
// See js/quiz-engine.js's header for the QUIZ_BANK data contract.

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['macro-national-income-methods'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The Value Added Method computes GDP as…', hi: 'मूल्य वर्धित विधि (Value Added Method) GDP की गणना इस प्रकार करती है…' },
                options: [
                    { en: 'Σ (Value of Output − Intermediate Consumption) across all firms', hi: 'सभी फर्मों में Σ (उत्पादन मूल्य − मध्यवर्ती उपभोग)' },
                    { en: 'Σ Value of Output only', hi: 'केवल Σ उत्पादन मूल्य' },
                    { en: 'C + I + G + (X−M)', hi: 'C + I + G + (X−M)' },
                    { en: 'Wages + Rent + Interest + Profit', hi: 'मज़दूरी + किराया + ब्याज + लाभ' }
                ],
                correctIndex: 0,
                explain: { en: 'Subtracting Intermediate Consumption from Output avoids double-counting the value already counted at an earlier production stage.', hi: 'आउटपुट से मध्यवर्ती उपभोग घटाना उस मूल्य के दोहरे-गणना से बचाता है जो पहले के उत्पादन चरण में पहले से गिना जा चुका है।' },
                syllabusId: 'XII-A-U1-METHODS'
            },
            {
                level: 'understand',
                question: { en: 'Why does the Income Method total ALWAYS exactly equal the Value Added Method total in this lab?', hi: 'इस लैब में आय विधि का कुल हमेशा मूल्य वर्धित विधि के कुल के बराबर क्यों होता है?' },
                options: [
                    { en: 'Because Profit is defined as the residual left after paying Wages, Rent and Interest out of Value Added', hi: 'क्योंकि लाभ को मूल्य वर्धित में से मज़दूरी, किराया और ब्याज चुकाने के बाद बचे शेष के रूप में परिभाषित किया गया है' },
                    { en: 'It is a coincidence with no reason', hi: 'यह बिना किसी कारण के एक संयोग है' },
                    { en: 'Because taxes are ignored entirely', hi: 'क्योंकि करों को पूरी तरह से नज़रअंदाज़ किया जाता है' },
                    { en: 'They are never actually equal', hi: 'वे वास्तव में कभी बराबर नहीं होते' }
                ],
                correctIndex: 0,
                explain: { en: 'Profit = Value Added − Wages − Rent − Interest by construction, so Wages+Rent+Interest+Profit automatically sums back to Value Added.', hi: 'लाभ = मूल्य वर्धित − मज़दूरी − किराया − ब्याज संरचना के अनुसार, इसलिए मज़दूरी+किराया+ब्याज+लाभ स्वतः वापस मूल्य वर्धित के बराबर हो जाता है।' },
                syllabusId: 'XII-A-U1-METHODS'
            },
            {
                level: 'analyse',
                question: { en: 'A firm\'s Intermediate Consumption rises to exactly equal its Value of Output. What happens to its Value Added?', hi: 'एक फर्म का मध्यवर्ती उपभोग बढ़कर ठीक उसके उत्पादन मूल्य के बराबर हो जाता है। इसके मूल्य वर्धित का क्या होता है?' },
                options: [
                    { en: 'It falls to zero — the firm added no new value of its own', hi: 'यह शून्य हो जाता है — फर्म ने अपना कोई नया मूल्य नहीं जोड़ा' },
                    { en: 'It doubles', hi: 'यह दोगुना हो जाता है' },
                    { en: 'It becomes infinite', hi: 'यह अनंत हो जाता है' },
                    { en: 'It is unaffected', hi: 'यह अप्रभावित रहता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Value Added = Output − Intermediate Consumption; if they are equal, the firm bought as much from others as it sold, adding nothing itself.', hi: 'मूल्य वर्धित = उत्पादन − मध्यवर्ती उपभोग; यदि वे बराबर हैं, तो फर्म ने दूसरों से उतना ही खरीदा जितना बेचा, स्वयं कुछ नहीं जोड़ा।' }
            },
            {
                level: 'evaluate',
                question: { en: 'The Expenditure Method split shown in this lab (60% C, 20% I, 15% G, 5% NX) is labelled "illustrative". Why is that an honest caveat rather than a real limitation of the method?', hi: 'इस लैब में दिखाया गया व्यय विधि विभाजन (60% C, 20% I, 15% G, 5% NX) "उदाहरणात्मक" लेबल किया गया है। यह विधि की वास्तविक सीमा के बजाय एक ईमानदार चेतावनी क्यों है?' },
                options: [
                    { en: 'Because C/I/G/NX aren\'t naturally per-firm figures the way Value Added is, so a real split needs separate expenditure-side data, not fixed shares of one total', hi: 'क्योंकि C/I/G/NX स्वाभाविक रूप से प्रति-फर्म आँकड़े नहीं हैं जैसे मूल्य वर्धित है, इसलिए वास्तविक विभाजन को एक कुल के निश्चित हिस्सों की नहीं, बल्कि अलग व्यय-पक्ष डेटा की आवश्यकता है' },
                    { en: 'Because the Expenditure Method is entirely wrong', hi: 'क्योंकि व्यय विधि पूरी तरह गलत है' },
                    { en: 'Because GDP has no relationship to expenditure at all', hi: 'क्योंकि GDP का व्यय से कोई संबंध ही नहीं है' },
                    { en: 'Because only India uses this method', hi: 'क्योंकि केवल भारत इस विधि का उपयोग करता है' }
                ],
                correctIndex: 0,
                explain: { en: 'The three methods really do arrive at the same GDP in principle — this lab is honest that its C/I/G/NX split is a simplification for this specific table, not a flaw in the Expenditure Method itself.', hi: 'तीनों विधियाँ सिद्धांततः वास्तव में समान GDP पर पहुँचती हैं — यह लैब ईमानदार है कि इसका C/I/G/NX विभाजन इस विशिष्ट तालिका के लिए एक सरलीकरण है, व्यय विधि में स्वयं कोई दोष नहीं।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.GDP_VA !== 'number') return null;
                    const correct = Math.round(metrics.GDP_VA);
                    const options = quizNumericOptions(correct, [30, -30, 60], { round: 0, prefix: '₹' });
                    return {
                        question: { en: 'For the firm data currently shown in the table, what is GDP by the Value Added Method?', hi: 'तालिका में वर्तमान में दिखाए गए फर्म डेटा के लिए, मूल्य वर्धित विधि से GDP क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Sum (Output − Intermediate Consumption) across every firm, shown in Live Readings: ₹${correct}.`, hi: `हर फर्म में (उत्पादन − मध्यवर्ती उपभोग) का योग, Live Readings में दिखाया गया: ₹${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-basic-concepts'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A Capital Good is best described as…', hi: 'एक पूँजीगत वस्तु (Capital Good) का सबसे अच्छा वर्णन है…' },
                options: [
                    { en: 'A good used as a means of further production', hi: 'आगे के उत्पादन के साधन के रूप में उपयोग की जाने वाली वस्तु' },
                    { en: 'A good consumed immediately for personal use', hi: 'व्यक्तिगत उपयोग के लिए तुरंत उपभोग की जाने वाली वस्तु' },
                    { en: 'Any good bought by a government', hi: 'सरकार द्वारा खरीदी गई कोई भी वस्तु' },
                    { en: 'A good with zero value', hi: 'शून्य मूल्य वाली वस्तु' }
                ],
                correctIndex: 0,
                explain: { en: 'A taxi driver\'s car is a capital good — it earns future income rather than being consumed for its own sake.', hi: 'एक टैक्सी चालक की कार एक पूँजीगत वस्तु है — यह भविष्य की आय अर्जित करती है, अपने लिए उपभोग नहीं होती।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'remember',
                question: { en: 'An Intermediate Good is excluded from GDP because…', hi: 'एक मध्यवर्ती वस्तु को GDP से बाहर रखा जाता है क्योंकि…' },
                options: [
                    { en: 'Counting it separately would double-count value already inside a final good\'s price', hi: 'इसे अलग से गिनने से पहले से किसी अंतिम वस्तु की कीमत के भीतर के मूल्य की दोहरी गिनती होगी' },
                    { en: 'It has no economic value at all', hi: 'इसका कोई आर्थिक मूल्य ही नहीं है' },
                    { en: 'It is always more expensive than a final good', hi: 'यह हमेशा एक अंतिम वस्तु से अधिक महंगी होती है' },
                    { en: 'The government bans it', hi: 'सरकार इसे प्रतिबंधित करती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Steel bought to build a car is already embedded in the car\'s final price — counting both would double-count the steel\'s value.', hi: 'कार बनाने के लिए खरीदा गया स्टील पहले से ही कार की अंतिम कीमत में शामिल है — दोनों को गिनने से स्टील के मूल्य की दोहरी गिनती होगी।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'understand',
                question: { en: 'A "Stock" variable (like wealth) differs from a "Flow" variable (like income) because a stock is…', hi: '"स्टॉक" चर (जैसे संपत्ति) "प्रवाह" चर (जैसे आय) से इसलिए भिन्न है क्योंकि एक स्टॉक…' },
                options: [
                    { en: 'Measured at one point in time', hi: 'एक समय बिंदु पर मापा जाता है' },
                    { en: 'Measured only over a year', hi: 'केवल एक वर्ष में मापा जाता है' },
                    { en: 'Always larger than a flow', hi: 'हमेशा एक प्रवाह से बड़ा होता है' },
                    { en: 'Never has a numerical value', hi: 'कभी भी संख्यात्मक मूल्य नहीं रखता' }
                ],
                correctIndex: 0,
                explain: { en: 'A stock (e.g. capital as on 31 March) is a snapshot at a point in time; a flow (e.g. GDP for the year) is measured over a period.', hi: 'एक स्टॉक (जैसे 31 मार्च तक पूँजी) एक समय बिंदु पर एक स्नैपशॉट है; एक प्रवाह (जैसे वर्ष के लिए GDP) एक अवधि में मापा जाता है।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'apply',
                question: { en: 'Net Investment equals…', hi: 'निवल निवेश (Net Investment) बराबर है…' },
                options: [
                    { en: 'Gross Investment − Depreciation', hi: 'सकल निवेश − मूल्यह्रास' },
                    { en: 'Gross Investment + Depreciation', hi: 'सकल निवेश + मूल्यह्रास' },
                    { en: 'Depreciation alone', hi: 'केवल मूल्यह्रास' },
                    { en: 'Consumption Expenditure', hi: 'उपभोग व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'Depreciation is capital used up through wear-and-tear; subtracting it from Gross Investment leaves only the genuinely NEW addition to capital stock.', hi: 'मूल्यह्रास टूट-फूट से इस्तेमाल हुई पूँजी है; इसे सकल निवेश से घटाने पर केवल पूँजी स्टॉक में वास्तविक नई वृद्धि बचती है।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'apply',
                question: { en: 'A car bought by a household purely for personal use is classified as a…', hi: 'एक परिवार द्वारा पूर्णतः व्यक्तिगत उपयोग के लिए खरीदी गई कार को वर्गीकृत किया जाता है…' },
                options: [
                    { en: 'Final consumption good', hi: 'अंतिम उपभोग वस्तु' },
                    { en: 'Intermediate good', hi: 'मध्यवर्ती वस्तु' },
                    { en: 'Capital good for the household', hi: 'परिवार के लिए पूँजीगत वस्तु' },
                    { en: 'Not counted anywhere in GDP', hi: 'GDP में कहीं भी नहीं गिना जाता' }
                ],
                correctIndex: 0,
                explain: { en: 'It leaves the production boundary for final personal use and is counted once, in full, in GDP.', hi: 'यह अंतिम व्यक्तिगत उपयोग के लिए उत्पादन सीमा को छोड़ती है और GDP में एक बार, पूरी तरह गिनी जाती है।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'analyse',
                question: { en: 'The SAME car could be a Consumption Good OR a Capital Good depending on…', hi: 'वही कार उपभोग वस्तु या पूँजीगत वस्तु हो सकती है, यह किस पर निर्भर करता है…' },
                options: [
                    { en: 'Who buys it and for what purpose (personal use vs. earning future income)', hi: 'इसे कौन खरीदता है और किस उद्देश्य के लिए (व्यक्तिगत उपयोग बनाम भविष्य की आय अर्जित करना)' },
                    { en: 'The car\'s colour', hi: 'कार का रंग' },
                    { en: 'The car\'s brand name only', hi: 'केवल कार का ब्रांड नाम' },
                    { en: 'It can never change classification', hi: 'यह कभी भी वर्गीकरण नहीं बदल सकती' }
                ],
                correctIndex: 0,
                explain: { en: 'Classification depends on USE, not the physical good itself — a taxi driver\'s car is capital; a household\'s personal car is consumption.', hi: 'वर्गीकरण उपयोग पर निर्भर करता है, भौतिक वस्तु पर नहीं — एक टैक्सी चालक की कार पूँजी है; एक परिवार की व्यक्तिगत कार उपभोग है।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'evaluate',
                question: { en: 'Why does GDP being "Gross" (not "Net") of depreciation matter for judging an economy\'s TRUE growth?', hi: 'एक अर्थव्यवस्था की वास्तविक वृद्धि का आकलन करने के लिए GDP का मूल्यह्रास का "सकल" (न कि "निवल") होना क्यों मायने रखता है?' },
                options: [
                    { en: 'A high Gross figure could partly just be replacing worn-out capital, not genuinely new output — NDP strips that out', hi: 'एक उच्च सकल आँकड़ा आंशिक रूप से केवल घिसी हुई पूँजी को बदल सकता है, वास्तव में नया उत्पादन नहीं — NDP इसे हटा देता है' },
                    { en: 'Gross and Net figures are always numerically identical', hi: 'सकल और निवल आँकड़े हमेशा संख्यात्मक रूप से समान होते हैं' },
                    { en: 'Depreciation never actually happens in real economies', hi: 'वास्तविक अर्थव्यवस्थाओं में मूल्यह्रास वास्तव में कभी नहीं होता' },
                    { en: 'This distinction is purely academic with no real meaning', hi: 'यह अंतर पूर्णतः शैक्षणिक है जिसका कोई वास्तविक अर्थ नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'If a country\'s Gross output just barely covers replacing worn-out machinery, its NET (genuinely new) output could be much smaller — this is exactly why NDP/NNP matter alongside GDP/GNP.', hi: 'यदि किसी देश का सकल उत्पादन घिसी हुई मशीनरी को बदलने भर के बराबर ही है, तो इसका निवल (वास्तव में नया) उत्पादन बहुत छोटा हो सकता है — यही कारण है कि GDP/GNP के साथ NDP/NNP भी मायने रखते हैं।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'remember',
                question: { en: 'A "Final Good" is one that…', hi: 'एक "अंतिम वस्तु" वह है जो…' },
                options: [
                    { en: 'Leaves the production boundary for final use, not for resale or further processing', hi: 'पुनर्विक्रय या आगे प्रसंस्करण के लिए नहीं, बल्कि अंतिम उपयोग के लिए उत्पादन सीमा को छोड़ती है' },
                    { en: 'Is always the last item produced in a factory each day', hi: 'हमेशा एक कारखाने में हर दिन उत्पादित अंतिम वस्तु होती है' },
                    { en: 'Has no further use whatsoever', hi: 'जिसका आगे कोई उपयोग नहीं है' },
                    { en: 'Is produced only by the government', hi: 'केवल सरकार द्वारा उत्पादित की जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'A final good is meant for end-use (consumption or investment), so its full value is counted once in GDP — unlike an intermediate good.', hi: 'एक अंतिम वस्तु अंतिम उपयोग (उपभोग या निवेश) के लिए होती है, इसलिए इसका पूरा मूल्य GDP में एक बार गिना जाता है — मध्यवर्ती वस्तु के विपरीत।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'understand',
                question: { en: 'Why is "Depreciation" also called a Consumption of Fixed Capital?', hi: '"मूल्यह्रास" को स्थिर पूँजी का उपभोग (Consumption of Fixed Capital) भी क्यों कहा जाता है?' },
                options: [
                    { en: 'Because fixed capital (machinery, buildings) gets gradually used up/worn out in production, just as goods get consumed', hi: 'क्योंकि स्थिर पूँजी (मशीनरी, भवन) उत्पादन में धीरे-धीरे उपयोग/घिसती जाती है, ठीक वैसे ही जैसे वस्तुएँ उपभोग होती हैं' },
                    { en: 'Because machines are literally eaten', hi: 'क्योंकि मशीनों को शाब्दिक रूप से खाया जाता है' },
                    { en: 'Because it only applies to consumer goods', hi: 'क्योंकि यह केवल उपभोक्ता वस्तुओं पर लागू होता है' },
                    { en: 'Because it is set by household demand', hi: 'क्योंकि यह घरेलू माँग द्वारा निर्धारित होता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Fixed capital wears out through normal use and the passage of time (wear-and-tear, obsolescence) — that gradual using-up is exactly what depreciation measures.', hi: 'स्थिर पूँजी सामान्य उपयोग और समय बीतने के साथ (टूट-फूट, अप्रचलन) घिसती है — यही क्रमिक उपयोग मूल्यह्रास मापता है।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            },
            {
                level: 'apply',
                question: { en: 'A farmer grows wheat, keeps some for his own family\'s meals and sells the rest in the market. The portion he keeps for self-consumption is treated in national income accounting as…', hi: 'एक किसान गेहूँ उगाता है, कुछ अपने परिवार के भोजन के लिए रखता है और बाकी बाजार में बेचता है। स्व-उपभोग के लिए रखा गया हिस्सा राष्ट्रीय आय लेखांकन में माना जाता है…' },
                options: [
                    { en: 'An imputed final good, valued at market price and included in GDP', hi: 'एक अनुमानित (imputed) अंतिम वस्तु, बाजार मूल्य पर मूल्यांकित और GDP में शामिल' },
                    { en: 'Completely excluded from GDP since no money changes hands', hi: 'GDP से पूरी तरह बाहर, क्योंकि कोई पैसा हाथ नहीं बदलता' },
                    { en: 'An intermediate good', hi: 'एक मध्यवर्ती वस्तु' },
                    { en: 'A government transfer payment', hi: 'एक सरकारी हस्तांतरण भुगतान' }
                ],
                correctIndex: 0,
                explain: { en: 'Goods produced and consumed within the same household (self-consumption of own produce) are imputed a market value and included in GDP, even without a market transaction.', hi: 'एक ही परिवार के भीतर उत्पादित और उपभोग की गई वस्तुओं (स्वयं के उत्पाद का स्व-उपभोग) का बाजार मूल्य अनुमानित किया जाता है और बिना किसी बाजार लेनदेन के भी GDP में शामिल किया जाता है।' },
                syllabusId: 'XII-A-U1-BASIC-CONCEPTS'
            }
        ]
    };

    QUIZ_BANK['macro-propensity'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Marginal Propensity to Consume (MPC) is…', hi: 'सीमांत उपभोग प्रवृत्ति (MPC) है…' },
                options: [
                    { en: 'ΔConsumption / ΔIncome', hi: 'ΔउपΔग / Δआय' },
                    { en: 'Total Consumption / Total Income', hi: 'कुल उपभोग / कुल आय' },
                    { en: 'Total Saving / Total Income', hi: 'कुल बचत / कुल आय' },
                    { en: 'A constant equal to 1 always', hi: 'हमेशा 1 के बराबर एक स्थिरांक' }
                ],
                correctIndex: 0,
                explain: { en: 'MPC is the FRACTION of an extra rupee of income that gets spent — the slope of the consumption line.', hi: 'MPC आय के एक अतिरिक्त रुपये का वह अंश है जो खर्च होता है — उपभोग रेखा की ढलान।' },
                syllabusId: 'XII-A-U3-PROPENSITY'
            },
            {
                level: 'understand',
                question: { en: 'MPC + MPS always equals…', hi: 'MPC + MPS हमेशा किसके बराबर होता है…' },
                options: [
                    { en: '1', hi: '1' },
                    { en: '0', hi: '0' },
                    { en: '100', hi: '100' },
                    { en: 'It varies randomly', hi: 'यह यादृच्छिक रूप से बदलता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Every extra rupee of income is either spent (MPC) or saved (MPS) — the two fractions must add to 1.', hi: 'आय का हर अतिरिक्त रुपया या तो खर्च होता है (MPC) या बचाया जाता है (MPS) — दोनों अंशों का योग 1 होना चाहिए।' },
                syllabusId: 'XII-A-U3-PROPENSITY'
            },
            {
                level: 'analyse',
                question: { en: 'At the Break-even Income (where the consumption line crosses the 45° line), Saving is…', hi: 'ब्रेक-ईवन आय पर (जहाँ उपभोग रेखा 45° रेखा को काटती है), बचत होती है…' },
                options: [
                    { en: 'Exactly zero', hi: 'ठीक शून्य' },
                    { en: 'At its maximum', hi: 'अपने अधिकतम पर' },
                    { en: 'Negative infinity', hi: 'ऋणात्मक अनंत' },
                    { en: 'Always equal to Income', hi: 'हमेशा आय के बराबर' }
                ],
                correctIndex: 0,
                explain: { en: 'At break-even, Consumption = Income exactly, so Saving = Income − Consumption = 0.', hi: 'ब्रेक-ईवन पर, उपभोग = आय बिल्कुल बराबर, इसलिए बचत = आय − उपभोग = 0।' },
                syllabusId: 'XII-A-U3-PROPENSITY'
            },
            {
                level: 'evaluate',
                question: { en: 'A household\'s APC exceeds 1 in a given period. What does that mean, and is it sustainable?', hi: 'एक परिवार का APC किसी अवधि में 1 से अधिक है। इसका क्या अर्थ है, और क्या यह टिकाऊ है?' },
                options: [
                    { en: 'They are dissaving (spending more than income, e.g. from past savings or borrowing) — not sustainable indefinitely', hi: 'वे बचत-अपकर्षण कर रहे हैं (आय से अधिक खर्च, जैसे पिछली बचत या उधार से) — यह अनिश्चित काल तक टिकाऊ नहीं है' },
                    { en: 'They are saving a large fraction of income', hi: 'वे आय का एक बड़ा हिस्सा बचा रहे हैं' },
                    { en: 'This is mathematically impossible', hi: 'यह गणितीय रूप से असंभव है' },
                    { en: 'Their income must be negative', hi: 'उनकी आय अवश्य ऋणात्मक होनी चाहिए' }
                ],
                correctIndex: 0,
                explain: { en: 'APC = C/Y > 1 means Consumption exceeds Income — the gap must come from drawing down savings or borrowing, which cannot continue forever.', hi: 'APC = C/Y > 1 का अर्थ है उपभोग आय से अधिक है — अंतर पिछली बचत या उधार से आना चाहिए, जो हमेशा के लिए जारी नहीं रह सकता।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.MPC !== 'number') return null;
                    const correct = Math.round(metrics.MPC * 100) / 100;
                    const options = quizNumericOptions(correct, [0.15, -0.15, 0.3], { round: 2 });
                    return {
                        question: { en: 'For the Income/Consumption data currently shown, what is the fitted MPC?', hi: 'वर्तमान में दिखाए गए आय/उपभोग डेटा के लिए, फिट किया गया MPC क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Read the "MPC (fitted slope)" row in Live Readings: ${correct}.`, hi: `Live Readings में "MPC (fitted slope)" पंक्ति पढ़ें: ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['macro-meaning'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Macroeconomics studies…', hi: 'स्थूल अर्थशास्त्र अध्ययन करता है…' },
                options: [
                    { en: 'the economy as a whole — aggregates such as total output, price level and employment', hi: 'पूरी अर्थव्यवस्था का — कुल उत्पादन, कीमत स्तर और रोज़गार जैसे समुच्चयों का' },
                    { en: 'a single consumer\'s choices', hi: 'एक अकेले उपभोक्ता के चुनावों का' },
                    { en: 'the price of one commodity in one market', hi: 'एक बाज़ार में एक वस्तु की कीमत का' },
                    { en: 'the costs of one firm', hi: 'एक फ़र्म की लागतों का' }
                ],
                correctIndex: 0,
                explain: { en: 'Macroeconomics deals with economy-wide aggregates; individual units belong to microeconomics.', hi: 'स्थूल अर्थशास्त्र अर्थव्यवस्था-स्तर के समुच्चयों से जुड़ा है; व्यक्तिगत इकाइयाँ सूक्ष्म अर्थशास्त्र की हैं।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'remember',
                question: { en: 'Which of these is a macroeconomic variable?', hi: 'इनमें से कौन-सा स्थूल आर्थिक चर है?' },
                options: [
                    { en: 'The general price level', hi: 'सामान्य कीमत स्तर' },
                    { en: 'The price of tea in one shop', hi: 'एक दुकान में चाय की कीमत' },
                    { en: 'One firm\'s profit', hi: 'एक फ़र्म का लाभ' },
                    { en: 'One household\'s budget', hi: 'एक परिवार का बजट' }
                ],
                correctIndex: 0,
                explain: { en: 'The general price level is an aggregate for the whole economy.', hi: 'सामान्य कीमत स्तर पूरी अर्थव्यवस्था का समुच्चय है।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'understand',
                question: { en: 'The question "Why did the price of onions rise in one mandi this week?" belongs to…', hi: 'प्रश्न "इस सप्ताह एक मंडी में प्याज़ की कीमत क्यों बढ़ी?" किससे संबंधित है…' },
                options: [
                    { en: 'Microeconomics', hi: 'सूक्ष्म अर्थशास्त्र' },
                    { en: 'Macroeconomics', hi: 'स्थूल अर्थशास्त्र' },
                    { en: 'Both equally', hi: 'दोनों समान रूप से' },
                    { en: 'Neither', hi: 'किसी से नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'It concerns one market and one price — microeconomics.', hi: 'यह एक बाज़ार और एक कीमत से जुड़ा है — सूक्ष्म अर्थशास्त्र।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'understand',
                question: { en: 'Why is GDP not a complete measure of welfare?', hi: 'GDP कल्याण का पूर्ण माप क्यों नहीं है?' },
                options: [
                    { en: 'It ignores income distribution, unpaid work and environmental damage', hi: 'वह आय वितरण, अवैतनिक काम और पर्यावरण को हुए नुकसान को नहीं देखती' },
                    { en: 'It counts only exports', hi: 'वह केवल निर्यात गिनती है' },
                    { en: 'It is always falling', hi: 'वह सदा गिरती रहती है' },
                    { en: 'It is measured only once a decade', hi: 'वह दशक में केवल एक बार मापी जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'GDP measures the value of production, not how it is shared or what it costs society.', hi: 'GDP उत्पादन का मूल्य मापती है, यह नहीं कि वह कैसे बँटा है या समाज को क्या कीमत चुकानी पड़ी।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'apply',
                question: { en: 'An economy\'s output rises but a river is badly polluted by the factories. GDP will…', hi: 'एक अर्थव्यवस्था का उत्पादन बढ़ता है पर कारख़ानों से एक नदी बुरी तरह प्रदूषित हो जाती है। GDP…' },
                options: [
                    { en: 'rise, without subtracting the damage', hi: 'बढ़ेगी, नुकसान घटाए बिना' },
                    { en: 'fall by the value of the damage', hi: 'नुकसान के मूल्य जितनी घटेगी' },
                    { en: 'stay unchanged', hi: 'अपरिवर्तित रहेगी' },
                    { en: 'become negative', hi: 'ऋणात्मक हो जाएगी' }
                ],
                correctIndex: 0,
                explain: { en: 'Negative externalities are not deducted from GDP.', hi: 'ऋणात्मक बाह्यताएँ GDP से घटाई नहीं जातीं।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'analyse',
                question: { en: 'Two countries have the same GDP per head. Why might welfare still differ?', hi: 'दो देशों की प्रति व्यक्ति GDP समान है। फिर भी कल्याण भिन्न क्यों हो सकता है?' },
                options: [
                    { en: 'Distribution of income, health, education and environment can differ', hi: 'आय का वितरण, स्वास्थ्य, शिक्षा और पर्यावरण भिन्न हो सकते हैं' },
                    { en: 'GDP per head cannot be the same', hi: 'प्रति व्यक्ति GDP समान हो ही नहीं सकती' },
                    { en: 'Welfare depends only on exports', hi: 'कल्याण केवल निर्यात पर निर्भर है' },
                    { en: 'It cannot differ', hi: 'भिन्न नहीं हो सकता' }
                ],
                correctIndex: 0,
                explain: { en: 'GDP per head is only an average; other aspects of well-being are not captured.', hi: 'प्रति व्यक्ति GDP केवल औसत है; कल्याण के अन्य पहलू उसमें नहीं आते।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'apply',
                question: { en: 'Which of these is a macroeconomic question?', hi: 'इनमें से कौन-सा स्थूल आर्थिक प्रश्न है?' },
                options: [
                    { en: 'What causes unemployment in the whole country?', hi: 'पूरे देश में बेरोज़गारी का कारण क्या है?' },
                    { en: 'How much should a baker charge for bread?', hi: 'एक नानबाई को ब्रेड की कीमत कितनी रखनी चाहिए?' },
                    { en: 'Which brand of shoes should Ravi buy?', hi: 'रवि को कौन-सा जूते का ब्रांड खरीदना चाहिए?' },
                    { en: 'How many workers should one shop hire?', hi: 'एक दुकान को कितने कर्मचारी रखने चाहिए?' }
                ],
                correctIndex: 0,
                explain: { en: 'Unemployment for the whole country is an aggregate, so it is a macro question.', hi: 'पूरे देश की बेरोज़गारी एक समुच्चय है, इसलिए यह स्थूल प्रश्न है।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'understand',
                question: { en: 'An \'aggregate\' in macroeconomics means…', hi: 'स्थूल अर्थशास्त्र में \'समुच्चय\' का अर्थ है…' },
                options: [
                    { en: 'a total or average for the whole economy', hi: 'पूरी अर्थव्यवस्था का कुल या औसत' },
                    { en: 'a single firm\'s data', hi: 'एक फ़र्म का आँकड़ा' },
                    { en: 'a government rule', hi: 'एक सरकारी नियम' },
                    { en: 'a type of tax', hi: 'एक प्रकार का कर' }
                ],
                correctIndex: 0,
                explain: { en: 'Aggregates sum up the many individual units into an economy-wide figure.', hi: 'समुच्चय अनेक व्यक्तिगत इकाइयों को अर्थव्यवस्था-स्तर के एक आँकड़े में जोड़ते हैं।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'remember',
                question: { en: 'Which of these is NOT counted in GDP?', hi: 'इनमें से क्या GDP में नहीं गिना जाता?' },
                options: [
                    { en: 'Unpaid housework done by family members', hi: 'परिवार के सदस्यों द्वारा किया गया अवैतनिक घरेलू काम' },
                    { en: 'A car sold to a household', hi: 'परिवार को बेची गई कार' },
                    { en: 'Wages of a school teacher', hi: 'स्कूल शिक्षक की मज़दूरी' },
                    { en: 'Government spending on roads', hi: 'सड़कों पर सरकारी व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'Non-market, unpaid work is not recorded, which is one limitation of GDP.', hi: 'बाज़ार से बाहर का अवैतनिक काम दर्ज नहीं होता — यह GDP की एक सीमा है।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            },
            {
                level: 'analyse',
                question: { en: 'GDP per head rises 6% while the top 1% receive nearly all the gain. This shows that…', hi: 'प्रति व्यक्ति GDP 6% बढ़ती है जबकि शीर्ष 1% को लगभग सारा लाभ मिलता है। इससे पता चलता है कि…' },
                options: [
                    { en: 'a higher average does not guarantee higher welfare for most people', hi: 'ऊँचा औसत अधिकांश लोगों के ऊँचे कल्याण की गारंटी नहीं है' },
                    { en: 'GDP cannot be measured', hi: 'GDP मापी नहीं जा सकती' },
                    { en: 'welfare must have risen for all', hi: 'सबका कल्याण अवश्य बढ़ा होगा' },
                    { en: 'inflation fell', hi: 'मुद्रास्फीति घटी' }
                ],
                correctIndex: 0,
                explain: { en: 'Averages hide distribution.', hi: 'औसत वितरण को छिपा देते हैं।' },
                syllabusId: 'XII-A-U1-MACRO-MEANING'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-aggregates'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'GDP at market price by the Expenditure Method is…', hi: 'व्यय विधि से बाज़ार कीमत पर GDP है…' },
                options: [
                    { en: 'C + I + G + (X − M)', hi: 'C + I + G + (X − M)' },
                    { en: 'C + I + G + (M − X)', hi: 'C + I + G + (M − X)' },
                    { en: 'C + S + T', hi: 'C + S + T' },
                    { en: 'Wages + Rent + Interest + Profit', hi: 'मज़दूरी + किराया + ब्याज + लाभ' }
                ],
                correctIndex: 0,
                explain: { en: 'Add consumption, gross investment, government spending and net exports (exports minus imports).', hi: 'उपभोग, सकल निवेश, सरकारी व्यय और निवल निर्यात (निर्यात − आयात) जोड़ें।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'remember',
                question: { en: 'GNP at market price equals…', hi: 'बाज़ार कीमत पर GNP बराबर है…' },
                options: [
                    { en: 'GDP + net factor income from abroad', hi: 'GDP + विदेशों से निवल कारक आय' },
                    { en: 'GDP − depreciation', hi: 'GDP − मूल्यह्रास' },
                    { en: 'GDP − net indirect taxes', hi: 'GDP − निवल अप्रत्यक्ष कर' },
                    { en: 'GDP + imports', hi: 'GDP + आयात' }
                ],
                correctIndex: 0,
                explain: { en: 'Domestic product becomes national product by adding NFIA.', hi: 'घरेलू उत्पाद में NFIA जोड़ने पर राष्ट्रीय उत्पाद बनता है।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'remember',
                question: { en: 'National Income is the same as…', hi: 'राष्ट्रीय आय के समान है…' },
                options: [
                    { en: 'NNP at factor cost', hi: 'साधन लागत पर NNP' },
                    { en: 'GDP at market price', hi: 'बाज़ार कीमत पर GDP' },
                    { en: 'GNP at market price', hi: 'बाज़ार कीमत पर GNP' },
                    { en: 'NDP at market price', hi: 'बाज़ार कीमत पर NDP' }
                ],
                correctIndex: 0,
                explain: { en: 'National Income = NNP at factor cost: net, national and valued at factor cost.', hi: 'राष्ट्रीय आय = साधन लागत पर NNP: निवल, राष्ट्रीय और साधन लागत पर मूल्यांकित।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'understand',
                question: { en: 'What separates a \'gross\' aggregate from the corresponding \'net\' one?', hi: '\'सकल\' समुच्चय को संबंधित \'निवल\' समुच्चय से क्या अलग करता है?' },
                options: [
                    { en: 'Depreciation', hi: 'मूल्यह्रास' },
                    { en: 'Net indirect taxes', hi: 'निवल अप्रत्यक्ष कर' },
                    { en: 'Net factor income from abroad', hi: 'विदेशों से निवल कारक आय' },
                    { en: 'Exports', hi: 'निर्यात' }
                ],
                correctIndex: 0,
                explain: { en: 'Net = Gross − depreciation (consumption of fixed capital).', hi: 'निवल = सकल − मूल्यह्रास (स्थिर पूँजी का उपभोग)।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'understand',
                question: { en: 'To convert from market price to factor cost we…', hi: 'बाज़ार कीमत से साधन लागत पर आने के लिए हम…' },
                options: [
                    { en: 'subtract net indirect taxes (indirect taxes − subsidies)', hi: 'निवल अप्रत्यक्ष कर (अप्रत्यक्ष कर − सब्सिडी) घटाते हैं' },
                    { en: 'add net indirect taxes', hi: 'निवल अप्रत्यक्ष कर जोड़ते हैं' },
                    { en: 'subtract depreciation', hi: 'मूल्यह्रास घटाते हैं' },
                    { en: 'add NFIA', hi: 'NFIA जोड़ते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Factor cost = Market price − NIT.', hi: 'साधन लागत = बाज़ार कीमत − NIT।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'apply',
                question: { en: 'C = 400, I = 100, G = 80, X = 50, M = 70. GDP at market price is…', hi: 'C = 400, I = 100, G = 80, X = 50, M = 70। बाज़ार कीमत पर GDP है…' },
                options: [
                    { en: '₹560', hi: '₹560' },
                    { en: '₹700', hi: '₹700' },
                    { en: '₹600', hi: '₹600' },
                    { en: '₹520', hi: '₹520' }
                ],
                correctIndex: 0,
                explain: { en: '400 + 100 + 80 + (50 − 70) = 560.', hi: '400 + 100 + 80 + (50 − 70) = 560।' },
                syllabusId: 'XII-A-U1-AGGREGATES',
                misconceptions: { 1: { en: '₹700 forgets to subtract imports.', hi: '₹700 में आयात घटाना छूट गया।' } }
            },
            {
                level: 'apply',
                question: { en: 'GDP at market price is ₹500 and NFIA is −₹20. GNP at market price is…', hi: 'बाज़ार कीमत पर GDP ₹500 और NFIA −₹20 है। बाज़ार कीमत पर GNP है…' },
                options: [
                    { en: '₹480', hi: '₹480' },
                    { en: '₹520', hi: '₹520' },
                    { en: '₹500', hi: '₹500' },
                    { en: '₹460', hi: '₹460' }
                ],
                correctIndex: 0,
                explain: { en: 'GNP = GDP + NFIA = 500 − 20 = 480.', hi: 'GNP = GDP + NFIA = 500 − 20 = 480।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'apply',
                question: { en: 'GNP at market price = ₹1000, depreciation = ₹100, net indirect taxes = ₹80. National Income is…', hi: 'बाज़ार कीमत पर GNP = ₹1000, मूल्यह्रास = ₹100, निवल अप्रत्यक्ष कर = ₹80। राष्ट्रीय आय है…' },
                options: [
                    { en: '₹820', hi: '₹820' },
                    { en: '₹900', hi: '₹900' },
                    { en: '₹920', hi: '₹920' },
                    { en: '₹1,180', hi: '₹1,180' }
                ],
                correctIndex: 0,
                explain: { en: 'NNP at factor cost = GNP − depreciation − NIT = 1000 − 100 − 80 = 820.', hi: 'साधन लागत पर NNP = GNP − मूल्यह्रास − NIT = 1000 − 100 − 80 = 820।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'analyse',
                question: { en: 'If NFIA is negative, which is true?', hi: 'यदि NFIA ऋणात्मक है, तो कौन-सा सही है?' },
                options: [
                    { en: 'GDP is greater than GNP', hi: 'GDP, GNP से अधिक है' },
                    { en: 'GNP is greater than GDP', hi: 'GNP, GDP से अधिक है' },
                    { en: 'GDP equals GNP', hi: 'GDP = GNP' },
                    { en: 'NDP is greater than GDP', hi: 'NDP, GDP से अधिक है' }
                ],
                correctIndex: 0,
                explain: { en: 'A negative NFIA means foreigners earn more in the country than its residents earn abroad, so GNP = GDP + NFIA < GDP.', hi: 'ऋणात्मक NFIA का अर्थ है कि विदेशी देश में निवासियों की विदेशी कमाई से अधिक कमाते हैं, इसलिए GNP = GDP + NFIA < GDP।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'analyse',
                question: { en: 'When subsidies exceed indirect taxes, factor cost is…', hi: 'जब सब्सिडी अप्रत्यक्ष करों से अधिक हो, तो साधन लागत…' },
                options: [
                    { en: 'higher than market price', hi: 'बाज़ार कीमत से अधिक होती है' },
                    { en: 'lower than market price', hi: 'बाज़ार कीमत से कम होती है' },
                    { en: 'equal to market price', hi: 'बाज़ार कीमत के बराबर होती है' },
                    { en: 'zero', hi: 'शून्य होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'NIT is negative, so subtracting it raises the figure: factor cost > market price.', hi: 'NIT ऋणात्मक है, इसलिए उसे घटाने से आँकड़ा बढ़ता है: साधन लागत > बाज़ार कीमत।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'analyse',
                question: { en: 'Why is GDP not a perfect measure of welfare?', hi: 'GDP कल्याण का पूर्ण माप क्यों नहीं है?' },
                options: [
                    { en: 'It ignores distribution, unpaid work and externalities', hi: 'वह वितरण, अवैतनिक काम और बाह्यताओं को नहीं देखती' },
                    { en: 'It includes depreciation', hi: 'उसमें मूल्यह्रास शामिल है' },
                    { en: 'It is only about exports', hi: 'वह केवल निर्यात की है' },
                    { en: 'It is always equal to NNP', hi: 'वह सदा NNP के बराबर होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'GDP measures output value, not how it is shared or its side-effects.', hi: 'GDP उत्पादन का मूल्य मापती है, उसका बँटवारा या दुष्प्रभाव नहीं।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.nnpFC !== 'number') return null;
                    const correct = Math.round(metrics.nnpFC);
                    const options = quizNumericOptions(correct, [Math.round(metrics.nnpMP), Math.round(metrics.gnpMP), Math.round(metrics.gdpMP)], { round: 0, prefix: '₹' });
                    return {
                        question: { en: `C = ${state.c}, I = ${state.inv}, G = ${state.g}, X = ${state.x}, M = ${state.m}, NFIA = ${state.nfia}, depreciation = ${state.dep}, net indirect taxes = ${state.nit}. What is National Income (NNP at factor cost)?`, hi: `C = ${state.c}, I = ${state.inv}, G = ${state.g}, X = ${state.x}, M = ${state.m}, NFIA = ${state.nfia}, मूल्यह्रास = ${state.dep}, निवल अप्रत्यक्ष कर = ${state.nit}। राष्ट्रीय आय (साधन लागत पर NNP) क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `GDP = C + I + G + (X − M) = ${Math.round(metrics.gdpMP)}; + NFIA − depreciation − NIT = ${correct}.`, hi: `GDP = C + I + G + (X − M) = ${Math.round(metrics.gdpMP)}; + NFIA − मूल्यह्रास − NIT = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-real-nominal'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Nominal GDP is measured at…', hi: 'मौद्रिक GDP किन कीमतों पर मापी जाती है…' },
                options: [
                    { en: 'current-year prices', hi: 'चालू वर्ष की कीमतों पर' },
                    { en: 'base-year prices', hi: 'आधार-वर्ष कीमतों पर' },
                    { en: 'factor cost only', hi: 'केवल साधन लागत पर' },
                    { en: 'world prices', hi: 'विश्व कीमतों पर' }
                ],
                correctIndex: 0,
                explain: { en: 'Nominal GDP uses each year\'s own prices.', hi: 'मौद्रिक GDP हर वर्ष की अपनी कीमतें प्रयोग करती है।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'remember',
                question: { en: 'Real GDP is measured at…', hi: 'वास्तविक GDP किन कीमतों पर मापी जाती है…' },
                options: [
                    { en: 'base-year prices', hi: 'आधार-वर्ष कीमतों पर' },
                    { en: 'current-year prices', hi: 'चालू वर्ष की कीमतों पर' },
                    { en: 'future prices', hi: 'भविष्य की कीमतों पर' },
                    { en: 'zero prices', hi: 'शून्य कीमतों पर' }
                ],
                correctIndex: 0,
                explain: { en: 'Fixing prices at the base year removes the effect of price changes.', hi: 'कीमतें आधार वर्ष पर स्थिर रखने से कीमत परिवर्तन का प्रभाव हट जाता है।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'remember',
                question: { en: 'The GDP deflator is…', hi: 'GDP अपस्फीतिक है…' },
                options: [
                    { en: '(Nominal GDP ÷ Real GDP) × 100', hi: '(मौद्रिक GDP ÷ वास्तविक GDP) × 100' },
                    { en: '(Real GDP ÷ Nominal GDP) × 100', hi: '(वास्तविक GDP ÷ मौद्रिक GDP) × 100' },
                    { en: 'Nominal GDP − Real GDP', hi: 'मौद्रिक GDP − वास्तविक GDP' },
                    { en: 'Real GDP × Population', hi: 'वास्तविक GDP × जनसंख्या' }
                ],
                correctIndex: 0,
                explain: { en: 'It is the ratio of nominal to real GDP, expressed as an index.', hi: 'यह मौद्रिक और वास्तविक GDP का अनुपात है, सूचकांक के रूप में।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'understand',
                question: { en: 'In the base year the GDP deflator equals…', hi: 'आधार वर्ष में GDP अपस्फीतिक बराबर होता है…' },
                options: [
                    { en: '100', hi: '100' },
                    { en: '0', hi: '0' },
                    { en: '1,000', hi: '1,000' },
                    { en: 'Nominal GDP', hi: 'मौद्रिक GDP' }
                ],
                correctIndex: 0,
                explain: { en: 'Nominal and real GDP are the same in the base year, so the ratio × 100 is 100.', hi: 'आधार वर्ष में मौद्रिक और वास्तविक GDP समान हैं, इसलिए अनुपात × 100 = 100।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'understand',
                question: { en: 'Why can nominal GDP rise even when output does not?', hi: 'उत्पादन न बढ़ने पर भी मौद्रिक GDP क्यों बढ़ सकती है?' },
                options: [
                    { en: 'Because prices rose', hi: 'क्योंकि कीमतें बढ़ीं' },
                    { en: 'Because population fell', hi: 'क्योंकि जनसंख्या घटी' },
                    { en: 'Because depreciation rose', hi: 'क्योंकि मूल्यह्रास बढ़ा' },
                    { en: 'It cannot', hi: 'ऐसा नहीं हो सकता' }
                ],
                correctIndex: 0,
                explain: { en: 'Nominal GDP = prices × quantities; higher prices raise it even with the same quantities.', hi: 'मौद्रिक GDP = कीमतें × मात्राएँ; वही मात्राओं पर भी ऊँची कीमतें इसे बढ़ाती हैं।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'apply',
                question: { en: 'Nominal GDP = ₹1,200 and real GDP = ₹1,000. The GDP deflator is…', hi: 'मौद्रिक GDP = ₹1,200 और वास्तविक GDP = ₹1,000। GDP अपस्फीतिक है…' },
                options: [
                    { en: '120', hi: '120' },
                    { en: '83.3', hi: '83.3' },
                    { en: '200', hi: '200' },
                    { en: '1.2', hi: '1.2' }
                ],
                correctIndex: 0,
                explain: { en: '(1,200 ÷ 1,000) × 100 = 120.', hi: '(1,200 ÷ 1,000) × 100 = 120।' },
                syllabusId: 'XII-A-U1-AGGREGATES',
                misconceptions: { 1: { en: '83.3 inverts the ratio.', hi: '83.3 अनुपात को उलट देता है।' } }
            },
            {
                level: 'apply',
                question: { en: 'Nominal GDP is ₹2,000 and the deflator is 125. Real GDP is…', hi: 'मौद्रिक GDP ₹2,000 और अपस्फीतिक 125 है। वास्तविक GDP है…' },
                options: [
                    { en: '₹1,600', hi: '₹1,600' },
                    { en: '₹2,500', hi: '₹2,500' },
                    { en: '₹2,125', hi: '₹2,125' },
                    { en: '₹1,875', hi: '₹1,875' }
                ],
                correctIndex: 0,
                explain: { en: 'Real GDP = Nominal ÷ Deflator × 100 = 2,000 ÷ 125 × 100 = 1,600.', hi: 'वास्तविक GDP = मौद्रिक ÷ अपस्फीतिक × 100 = 2,000 ÷ 125 × 100 = 1,600।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'analyse',
                question: { en: 'Nominal GDP grows 12% and the deflator rises 8%. Real GDP growth is about…', hi: 'मौद्रिक GDP 12% बढ़ती है और अपस्फीतिक 8% बढ़ता है। वास्तविक GDP वृद्धि लगभग है…' },
                options: [
                    { en: '4%', hi: '4%' },
                    { en: '20%', hi: '20%' },
                    { en: '8%', hi: '8%' },
                    { en: '12%', hi: '12%' }
                ],
                correctIndex: 0,
                explain: { en: 'Real growth ≈ nominal growth − inflation.', hi: 'वास्तविक वृद्धि ≈ मौद्रिक वृद्धि − मुद्रास्फीति।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'analyse',
                question: { en: 'Which is a better indicator of average living standards over time?', hi: 'समय के साथ औसत जीवन-स्तर का बेहतर सूचक कौन-सा है?' },
                options: [
                    { en: 'Real GDP per person', hi: 'प्रति व्यक्ति वास्तविक GDP' },
                    { en: 'Nominal GDP', hi: 'मौद्रिक GDP' },
                    { en: 'Nominal GDP deflator', hi: 'मौद्रिक GDP अपस्फीतिक' },
                    { en: 'Total exports', hi: 'कुल निर्यात' }
                ],
                correctIndex: 0,
                explain: { en: 'It removes the effect of price changes and of population growth — though it still misses distribution.', hi: 'यह कीमत परिवर्तन और जनसंख्या वृद्धि का प्रभाव हटाता है — पर वितरण फिर भी छूट जाता है।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            },
            {
                level: 'analyse',
                question: { en: 'Real GDP per person doubles. Can we conclude that everyone is twice as well off?', hi: 'प्रति व्यक्ति वास्तविक GDP दुगुनी हो गई। क्या हम निष्कर्ष निकाल सकते हैं कि सब दुगुने खुशहाल हैं?' },
                options: [
                    { en: 'No — it is an average and ignores distribution and non-market aspects', hi: 'नहीं — यह औसत है और वितरण तथा गैर-बाज़ार पहलुओं को नहीं देखता' },
                    { en: 'Yes, always', hi: 'हाँ, सदा' },
                    { en: 'Yes, but only for the rich', hi: 'हाँ, पर केवल अमीरों के लिए' },
                    { en: 'Only if prices fall', hi: 'केवल यदि कीमतें घटें' }
                ],
                correctIndex: 0,
                explain: { en: 'GDP per head is only a partial welfare indicator.', hi: 'प्रति व्यक्ति GDP कल्याण का केवल आंशिक सूचक है।' },
                syllabusId: 'XII-A-U1-AGGREGATES'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.deflator !== 'number') return null;
                    const correct = Math.round(metrics.deflator * 10) / 10;
                    const options = quizNumericOptions(correct, [10, -10, 25], { round: 1 });
                    return {
                        question: { en: 'For the data currently shown, what is the GDP deflator in the latest year?', hi: 'वर्तमान में दिखाए गए आँकड़ों के लिए नवीनतम वर्ष में GDP अपस्फीतिक क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Deflator = (Nominal ÷ Real) × 100 for the latest row = ${correct}.`, hi: `अपस्फीतिक = (मौद्रिक ÷ वास्तविक) × 100, नवीनतम पंक्ति के लिए = ${correct}।` }
                    };
                }
            }
        ]
    };
}
