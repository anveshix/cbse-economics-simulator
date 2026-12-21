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
    QUIZ_BANK['macro-money-functions'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Which of these is a function of money?', hi: 'इनमें से कौन मुद्रा का कार्य है?' },
                options: [
                    { en: 'Medium of exchange', hi: 'विनिमय का माध्यम' },
                    { en: 'Producing goods', hi: 'वस्तुएँ बनाना' },
                    { en: 'Collecting taxes', hi: 'कर वसूलना' },
                    { en: 'Fixing prices by law', hi: 'कानून से कीमतें तय करना' }
                ],
                correctIndex: 0,
                explain: { en: 'Money serves as a medium of exchange, unit of account, store of value and standard of deferred payment.', hi: 'मुद्रा विनिमय का माध्यम, मूल्य की इकाई, मूल्य का संचय और आस्थगित भुगतानों का मान है।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'remember',
                question: { en: 'Money as a \'unit of account\' means…', hi: 'मुद्रा के \'मूल्य की इकाई\' होने का अर्थ है…' },
                options: [
                    { en: 'it is a common measure in which all prices are expressed', hi: 'यह एक साझा माप है जिसमें सभी कीमतें व्यक्त होती हैं' },
                    { en: 'it can be stored for the future', hi: 'इसे भविष्य के लिए रखा जा सकता है' },
                    { en: 'it settles future debts', hi: 'यह भविष्य के ऋण निपटाती है' },
                    { en: 'it is accepted in exchange', hi: 'यह विनिमय में स्वीकार की जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'A unit of account lets us compare the value of different goods in the same unit.', hi: 'मूल्य की इकाई अलग-अलग वस्तुओं के मूल्य की तुलना एक ही इकाई में करने देती है।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'remember',
                question: { en: 'Which problem of barter does the medium-of-exchange function remove?', hi: 'विनिमय के माध्यम का कार्य वस्तु-विनिमय की कौन-सी समस्या हटाता है?' },
                options: [
                    { en: 'Double coincidence of wants', hi: 'आवश्यकताओं का दोहरा संयोग' },
                    { en: 'Taxation', hi: 'कराधान' },
                    { en: 'Inflation', hi: 'मुद्रास्फीति' },
                    { en: 'Unemployment', hi: 'बेरोज़गारी' }
                ],
                correctIndex: 0,
                explain: { en: 'With money, a seller need not find a buyer who also has what the seller wants.', hi: 'मुद्रा के साथ विक्रेता को ऐसा क्रेता नहीं खोजना पड़ता जिसके पास वही हो जो विक्रेता को चाहिए।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'understand',
                question: { en: 'A fixed deposit that keeps value for use after five years shows money as a…', hi: 'पाँच वर्ष बाद उपयोग के लिए मूल्य रखने वाली सावधि जमा मुद्रा को क्या दिखाती है…' },
                options: [
                    { en: 'store of value', hi: 'मूल्य का संचय' },
                    { en: 'medium of exchange', hi: 'विनिमय का माध्यम' },
                    { en: 'unit of account', hi: 'मूल्य की इकाई' },
                    { en: 'standard of deferred payment', hi: 'आस्थगित भुगतानों का मान' }
                ],
                correctIndex: 0,
                explain: { en: 'Holding money over time carries purchasing power into the future.', hi: 'समय के साथ मुद्रा रखना क्रय-शक्ति को भविष्य तक ले जाता है।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'understand',
                question: { en: 'A loan of ₹50,000 to be repaid in rupees after one year uses money as a…', hi: 'एक वर्ष बाद रुपयों में चुकाए जाने वाला ₹50,000 का ऋण मुद्रा को क्या बनाता है…' },
                options: [
                    { en: 'standard of deferred payment', hi: 'आस्थगित भुगतानों का मान' },
                    { en: 'store of value only', hi: 'केवल मूल्य का संचय' },
                    { en: 'unit of account only', hi: 'केवल मूल्य की इकाई' },
                    { en: 'medium of exchange only', hi: 'केवल विनिमय का माध्यम' }
                ],
                correctIndex: 0,
                explain: { en: 'Future debts are fixed and settled in money.', hi: 'भविष्य के ऋण मुद्रा में तय और निपटाए जाते हैं।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'apply',
                question: { en: 'A shopkeeper marks every item with a price in rupees. Which function of money is this?', hi: 'एक दुकानदार हर वस्तु पर रुपयों में कीमत लिखता है। यह मुद्रा का कौन-सा कार्य है?' },
                options: [
                    { en: 'Unit of account', hi: 'मूल्य की इकाई' },
                    { en: 'Store of value', hi: 'मूल्य का संचय' },
                    { en: 'Deferred payment', hi: 'आस्थगित भुगतान' },
                    { en: 'Bank of issue', hi: 'निर्गम बैंक' }
                ],
                correctIndex: 0,
                explain: { en: 'Price tags express value in a common unit.', hi: 'कीमत के पर्चे मूल्य को साझा इकाई में व्यक्त करते हैं।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'apply',
                question: { en: 'A tailor needs wheat but the farmer wants cloth only from a weaver. Money helps because…', hi: 'एक दर्ज़ी को गेहूँ चाहिए पर किसान केवल बुनकर से कपड़ा चाहता है। मुद्रा इसलिए मदद करती है क्योंकि…' },
                options: [
                    { en: 'the tailor can sell for money and buy wheat from anyone', hi: 'दर्ज़ी मुद्रा में बेचकर किसी से भी गेहूँ खरीद सकता है' },
                    { en: 'it fixes the price of wheat', hi: 'यह गेहूँ की कीमत तय करती है' },
                    { en: 'it removes the need for farmers', hi: 'यह किसानों की ज़रूरत हटा देती है' },
                    { en: 'it prevents trade', hi: 'यह व्यापार रोकती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Exchange is split into a sale and a purchase through money.', hi: 'मुद्रा के द्वारा विनिमय बिक्री और खरीद में बँट जाता है।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'analyse',
                question: { en: 'Why does high inflation weaken money as a store of value?', hi: 'ऊँची मुद्रास्फीति मुद्रा के मूल्य-संचय कार्य को कमज़ोर क्यों करती है?' },
                options: [
                    { en: 'Because the same money buys less later', hi: 'क्योंकि वही मुद्रा बाद में कम खरीदती है' },
                    { en: 'Because people stop earning', hi: 'क्योंकि लोग कमाना बंद कर देते हैं' },
                    { en: 'Because banks close', hi: 'क्योंकि बैंक बंद हो जाते हैं' },
                    { en: 'It does not', hi: 'ऐसा नहीं होता' }
                ],
                correctIndex: 0,
                explain: { en: 'Rising prices cut purchasing power.', hi: 'बढ़ती कीमतें क्रय-शक्ति घटाती हैं।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'analyse',
                question: { en: 'Which statement is correct?', hi: 'कौन-सा कथन सही है?' },
                options: [
                    { en: 'Money is wanted because it is generally accepted, not for its own use', hi: 'मुद्रा इसलिए चाही जाती है कि वह सामान्यतः स्वीकार्य है, अपने उपयोग के लिए नहीं' },
                    { en: 'Money is valuable only if it is made of gold', hi: 'मुद्रा तभी मूल्यवान है जब वह सोने की हो' },
                    { en: 'Money must be consumed', hi: 'मुद्रा का उपभोग करना पड़ता है' },
                    { en: 'Money cannot be saved', hi: 'मुद्रा बचाई नहीं जा सकती' }
                ],
                correctIndex: 0,
                explain: { en: 'General acceptability is the key property of money.', hi: 'सामान्य स्वीकार्यता मुद्रा का मुख्य गुण है।' },
                syllabusId: 'XII-A-U2-MONEY'
            },
            {
                level: 'analyse',
                question: { en: 'Which function is performed when a ₹500 note is used to buy vegetables?', hi: 'सब्ज़ियाँ खरीदने में ₹500 के नोट का उपयोग मुद्रा का कौन-सा कार्य करता है?' },
                options: [
                    { en: 'Medium of exchange', hi: 'विनिमय का माध्यम' },
                    { en: 'Store of value', hi: 'मूल्य का संचय' },
                    { en: 'Standard of deferred payment', hi: 'आस्थगित भुगतानों का मान' },
                    { en: 'Central banking', hi: 'केंद्रीय बैंकिंग' }
                ],
                correctIndex: 0,
                explain: { en: 'Handing over money for goods is the exchange function.', hi: 'वस्तुओं के लिए मुद्रा देना विनिमय का कार्य है।' },
                syllabusId: 'XII-A-U2-MONEY'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-money-supply'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'In this syllabus, money supply is…', hi: 'इस पाठ्यक्रम में मुद्रा पूर्ति है…' },
                options: [
                    { en: 'currency held by the public + net demand deposits of commercial banks', hi: 'जनता के पास करेंसी + वाणिज्यिक बैंकों की निवल माँग जमा' },
                    { en: 'currency issued only', hi: 'केवल जारी करेंसी' },
                    { en: 'bank reserves only', hi: 'केवल बैंक भंडार' },
                    { en: 'government borrowing', hi: 'सरकारी उधार' }
                ],
                correctIndex: 0,
                explain: { en: 'Money supply = currency held by the public + net demand deposits.', hi: 'मुद्रा पूर्ति = जनता के पास करेंसी + निवल माँग जमा।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'remember',
                question: { en: 'Cash kept in bank vaults is…', hi: 'बैंक तिजोरियों में रखा नकद…' },
                options: [
                    { en: 'not counted as currency held by the public', hi: 'जनता के पास करेंसी में नहीं गिना जाता' },
                    { en: 'counted twice', hi: 'दो बार गिना जाता है' },
                    { en: 'part of net demand deposits', hi: 'निवल माँग जमा का भाग है' },
                    { en: 'counted in full', hi: 'पूरा गिना जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Only currency actually held by the public counts.', hi: 'केवल वास्तव में जनता के पास रखी करेंसी गिनी जाती है।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'Why are inter-bank deposits removed from demand deposits?', hi: 'अंतर-बैंक जमा को माँग जमा से क्यों घटाया जाता है?' },
                options: [
                    { en: 'To avoid double counting', hi: 'दोहरी गिनती से बचने के लिए' },
                    { en: 'Because they are illegal', hi: 'क्योंकि वे अवैध हैं' },
                    { en: 'Because banks pay no interest', hi: 'क्योंकि बैंक ब्याज नहीं देते' },
                    { en: 'Because they are currency', hi: 'क्योंकि वे करेंसी हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Inter-bank deposits are not money held by the public; counting them would count the same money twice.', hi: 'अंतर-बैंक जमा जनता की मुद्रा नहीं है; उसे गिनने से वही मुद्रा दो बार गिनी जाती।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'Net demand deposits means…', hi: 'निवल माँग जमा का अर्थ है…' },
                options: [
                    { en: 'demand deposits minus inter-bank deposits', hi: 'माँग जमा घटा अंतर-बैंक जमा' },
                    { en: 'demand deposits plus currency', hi: 'माँग जमा जमा करेंसी' },
                    { en: 'time deposits minus loans', hi: 'सावधि जमा घटा ऋण' },
                    { en: 'reserves minus deposits', hi: 'भंडार घटा जमा' }
                ],
                correctIndex: 0,
                explain: { en: 'The word net refers to removing inter-bank deposits.', hi: '\'निवल\' का अर्थ अंतर-बैंक जमा हटाना है।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'apply',
                question: { en: 'Currency issued = ₹2,000, vault cash = ₹150. Currency held by the public is…', hi: 'जारी करेंसी = ₹2,000, तिजोरी का नकद = ₹150। जनता के पास करेंसी है…' },
                options: [
                    { en: '₹1,850', hi: '₹1,850' },
                    { en: '₹2,150', hi: '₹2,150' },
                    { en: '₹2,000', hi: '₹2,000' },
                    { en: '₹150', hi: '₹150' }
                ],
                correctIndex: 0,
                explain: { en: '2,000 − 150 = 1,850.', hi: '2,000 − 150 = 1,850।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'apply',
                question: { en: 'Demand deposits = ₹1,500 and inter-bank deposits = ₹100. Net demand deposits are…', hi: 'माँग जमा = ₹1,500 और अंतर-बैंक जमा = ₹100। निवल माँग जमा है…' },
                options: [
                    { en: '₹1,400', hi: '₹1,400' },
                    { en: '₹1,600', hi: '₹1,600' },
                    { en: '₹1,500', hi: '₹1,500' },
                    { en: '₹100', hi: '₹100' }
                ],
                correctIndex: 0,
                explain: { en: '1,500 − 100 = 1,400.', hi: '1,500 − 100 = 1,400।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'apply',
                question: { en: 'People deposit ₹100 cash in a bank, which keeps it in the vault. Money supply…', hi: 'लोग बैंक में ₹100 नकद जमा करते हैं, जिसे बैंक तिजोरी में रखता है। मुद्रा पूर्ति…' },
                options: [
                    { en: 'is unchanged', hi: 'अपरिवर्तित रहती है' },
                    { en: 'rises by ₹100', hi: '₹100 बढ़ती है' },
                    { en: 'falls by ₹100', hi: '₹100 घटती है' },
                    { en: 'doubles', hi: 'दुगुनी हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Currency with the public falls by 100 and net demand deposits rise by 100.', hi: 'जनता के पास करेंसी 100 घटती है और निवल माँग जमा 100 बढ़ती है।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'When do banks actually increase the money supply?', hi: 'बैंक वास्तव में मुद्रा पूर्ति कब बढ़ाते हैं?' },
                options: [
                    { en: 'When they lend and new deposits are created', hi: 'जब वे उधार देते हैं और नई जमा बनती है' },
                    { en: 'When they accept a cash deposit', hi: 'जब वे नकद जमा स्वीकार करते हैं' },
                    { en: 'When they keep cash in vaults', hi: 'जब वे तिजोरी में नकद रखते हैं' },
                    { en: 'When they pay salaries', hi: 'जब वे वेतन देते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Lending creates deposits; mere conversion of cash into deposits does not.', hi: 'उधार देने से जमा बनती है; नकद को जमा में बदलने भर से नहीं।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'Which of these is NOT part of money supply as defined here?', hi: 'यहाँ परिभाषित मुद्रा पूर्ति का भाग इनमें से कौन नहीं है?' },
                options: [
                    { en: 'Cash lying in bank vaults', hi: 'बैंक तिजोरियों में पड़ा नकद' },
                    { en: 'Notes held by households', hi: 'परिवारों के पास रखे नोट' },
                    { en: 'Net demand deposits', hi: 'निवल माँग जमा' },
                    { en: 'Coins in a shopkeeper\'s till', hi: 'दुकानदार के गल्ले में सिक्के' }
                ],
                correctIndex: 0,
                explain: { en: 'Vault cash is held by banks, not the public.', hi: 'तिजोरी का नकद बैंकों के पास है, जनता के पास नहीं।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'If inter-bank deposits rise while everything else stays the same, the money supply (as computed here)…', hi: 'यदि बाकी सब समान रहे और अंतर-बैंक जमा बढ़े, तो (यहाँ की गणना में) मुद्रा पूर्ति…' },
                options: [
                    { en: 'falls', hi: 'घटती है' },
                    { en: 'rises', hi: 'बढ़ती है' },
                    { en: 'is unchanged', hi: 'अपरिवर्तित रहती है' },
                    { en: 'becomes zero', hi: 'शून्य हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Net demand deposits = gross − inter-bank, so a larger inter-bank figure lowers it.', hi: 'निवल माँग जमा = सकल − अंतर-बैंक, इसलिए बड़ा अंतर-बैंक आँकड़ा उसे घटाता है।' },
                syllabusId: 'XII-A-U2-SUPPLY'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.moneySupply !== 'number') return null;
                    const correct = Math.round(metrics.moneySupply);
                    const options = quizNumericOptions(correct, [state.issued + state.demand, state.issued - state.vault + state.demand, correct + 100], { round: 0, prefix: '₹' });
                    return {
                        question: { en: `Currency issued = ${state.issued}, vault cash = ${state.vault}, demand deposits = ${state.demand}, inter-bank deposits = ${state.interbank} (₹ crore). What is the money supply?`, hi: `जारी करेंसी = ${state.issued}, तिजोरी का नकद = ${state.vault}, माँग जमा = ${state.demand}, अंतर-बैंक जमा = ${state.interbank} (₹ करोड़)। मुद्रा पूर्ति क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `(${state.issued} − ${state.vault}) + (${state.demand} − ${state.interbank}) = ${correct}.`, hi: `(${state.issued} − ${state.vault}) + (${state.demand} − ${state.interbank}) = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-central-bank'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Which is NOT a core function of the RBI?', hi: 'इनमें से RBI का मुख्य कार्य कौन-सा नहीं है?' },
                options: [
                    { en: 'Lending to households for retail purchases', hi: 'परिवारों को खुदरा खरीद के लिए उधार देना' },
                    { en: 'Bank of issue', hi: 'निर्गम बैंक' },
                    { en: 'Government\'s bank', hi: 'सरकार का बैंक' },
                    { en: 'Banker\'s bank', hi: 'बैंकों का बैंक' }
                ],
                correctIndex: 0,
                explain: { en: 'Retail lending is done by commercial banks.', hi: 'खुदरा ऋण वाणिज्यिक बैंक देते हैं।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'remember',
                question: { en: 'The RBI is the bank of issue because it…', hi: 'RBI निर्गम बैंक इसलिए है क्योंकि वह…' },
                options: [
                    { en: 'issues currency notes', hi: 'करेंसी नोट जारी करता है' },
                    { en: 'accepts public deposits', hi: 'जनता की जमा स्वीकार करता है' },
                    { en: 'collects income tax', hi: 'आयकर वसूलता है' },
                    { en: 'sets school fees', hi: 'स्कूल फ़ीस तय करता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Note issue is a central bank\'s basic function.', hi: 'नोट निर्गम केंद्रीय बैंक का बुनियादी कार्य है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'remember',
                question: { en: 'As the government\'s bank, the RBI…', hi: 'सरकार के बैंक के रूप में RBI…' },
                options: [
                    { en: 'keeps government accounts and manages its debt', hi: 'सरकार के खाते रखता है और उसके ऋण का प्रबंध करता है' },
                    { en: 'competes with commercial banks', hi: 'वाणिज्यिक बैंकों से प्रतिस्पर्धा करता है' },
                    { en: 'prints only coins', hi: 'केवल सिक्के छापता है' },
                    { en: 'fixes wages', hi: 'मज़दूरी तय करता है' }
                ],
                correctIndex: 0,
                explain: { en: 'It receives, pays and borrows on behalf of the government.', hi: 'वह सरकार की ओर से लेता, चुकाता और उधार लेता है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'understand',
                question: { en: 'Why is the RBI called the \'banker\'s bank\'?', hi: 'RBI को \'बैंकों का बैंक\' क्यों कहते हैं?' },
                options: [
                    { en: 'It keeps banks\' reserves and lends to them in need', hi: 'वह बैंकों के भंडार रखता है और ज़रूरत पर उन्हें उधार देता है' },
                    { en: 'It owns all banks', hi: 'वह सभी बैंकों का मालिक है' },
                    { en: 'It lends to households', hi: 'वह परिवारों को उधार देता है' },
                    { en: 'It sells insurance', hi: 'वह बीमा बेचता है' }
                ],
                correctIndex: 0,
                explain: { en: 'It is custodian of cash reserves and the lender of last resort.', hi: 'वह नकद भंडार का संरक्षक और अंतिम ऋणदाता है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'understand',
                question: { en: 'The RBI is called the lender of last resort because…', hi: 'RBI को अंतिम ऋणदाता इसलिए कहते हैं क्योंकि…' },
                options: [
                    { en: 'it lends to banks when they cannot get funds elsewhere', hi: 'जब बैंकों को कहीं और से धन न मिले तब वह उन्हें उधार देता है' },
                    { en: 'it lends only to the poor', hi: 'वह केवल ग़रीबों को उधार देता है' },
                    { en: 'it never lends', hi: 'वह कभी उधार नहीं देता' },
                    { en: 'it lends at zero interest', hi: 'वह शून्य ब्याज पर उधार देता है' }
                ],
                correctIndex: 0,
                explain: { en: 'It provides emergency funds to the banking system.', hi: 'वह बैंकिंग प्रणाली को आपात निधि देता है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'apply',
                question: { en: 'The RBI auctions government securities to raise funds for the government. This is its role as…', hi: 'RBI सरकार के लिए धन जुटाने हेतु सरकारी प्रतिभूतियों की नीलामी करता है। यह उसकी भूमिका है…' },
                options: [
                    { en: 'the government\'s bank', hi: 'सरकार के बैंक की' },
                    { en: 'bank of issue', hi: 'निर्गम बैंक की' },
                    { en: 'a commercial lender', hi: 'वाणिज्यिक ऋणदाता की' },
                    { en: 'a tax collector', hi: 'कर संग्राहक की' }
                ],
                correctIndex: 0,
                explain: { en: 'Public debt management is a government\'s-bank function.', hi: 'सार्वजनिक ऋण प्रबंधन सरकार के बैंक का कार्य है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'apply',
                question: { en: 'Banks deposit part of their funds with the RBI as CRR. Which role is shown?', hi: 'बैंक अपनी निधि का एक भाग CRR के रूप में RBI के पास जमा करते हैं। कौन-सी भूमिका दिखती है?' },
                options: [
                    { en: 'Banker\'s bank', hi: 'बैंकों का बैंक' },
                    { en: 'Bank of issue', hi: 'निर्गम बैंक' },
                    { en: 'Government\'s bank', hi: 'सरकार का बैंक' },
                    { en: 'Insurer', hi: 'बीमाकर्ता' }
                ],
                correctIndex: 0,
                explain: { en: 'RBI keeps the reserves of commercial banks.', hi: 'RBI वाणिज्यिक बैंकों के भंडार रखता है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'analyse',
                question: { en: 'Why is it useful to give note issue to a single authority?', hi: 'नोट निर्गम एक ही संस्था को देना उपयोगी क्यों है?' },
                options: [
                    { en: 'It keeps currency uniform and lets the central bank control money supply', hi: 'इससे मुद्रा एकरूप रहती है और केंद्रीय बैंक मुद्रा पूर्ति को नियंत्रित कर सकता है' },
                    { en: 'It lowers bank deposits', hi: 'इससे बैंक जमा घटती है' },
                    { en: 'It raises taxes', hi: 'इससे कर बढ़ते हैं' },
                    { en: 'It ends inflation', hi: 'इससे मुद्रास्फीति समाप्त होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'A single issuer avoids competing notes.', hi: 'एक निर्गमकर्ता प्रतिस्पर्धी नोटों से बचाता है।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'analyse',
                question: { en: 'Which of the following is a credit-control role of the RBI?', hi: 'इनमें से RBI की साख-नियंत्रण भूमिका कौन-सी है?' },
                options: [
                    { en: 'Changing CRR and the repo rate', hi: 'CRR और रेपो दर बदलना' },
                    { en: 'Paying salaries', hi: 'वेतन देना' },
                    { en: 'Building roads', hi: 'सड़कें बनाना' },
                    { en: 'Setting taxes', hi: 'कर तय करना' }
                ],
                correctIndex: 0,
                explain: { en: 'Monetary instruments regulate credit.', hi: 'मौद्रिक उपकरण साख को नियंत्रित करते हैं।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            },
            {
                level: 'analyse',
                question: { en: 'Which institution issues ₹500 notes in India?', hi: 'भारत में ₹500 के नोट कौन जारी करता है?' },
                options: [
                    { en: 'Reserve Bank of India', hi: 'भारतीय रिज़र्व बैंक' },
                    { en: 'State Bank of India', hi: 'भारतीय स्टेट बैंक' },
                    { en: 'A private bank', hi: 'कोई निजी बैंक' },
                    { en: 'NABARD', hi: 'नाबार्ड' }
                ],
                correctIndex: 0,
                explain: { en: 'Only the RBI issues notes (other than the ₹1 note).', hi: 'केवल RBI नोट जारी करता है (₹1 के नोट को छोड़कर)।' },
                syllabusId: 'XII-A-U2-CENTRAL-BANK'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-reserve-instruments'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'CRR is the share of deposits that banks must keep…', hi: 'CRR जमा का वह भाग है जो बैंकों को रखना पड़ता है…' },
                options: [
                    { en: 'as cash with the RBI', hi: 'RBI के पास नकद' },
                    { en: 'as gold with the government', hi: 'सरकार के पास सोने में' },
                    { en: 'as loans to the public', hi: 'जनता को ऋण के रूप में' },
                    { en: 'in their own vault only', hi: 'केवल अपनी तिजोरी में' }
                ],
                correctIndex: 0,
                explain: { en: 'CRR is held as balances with the RBI.', hi: 'CRR RBI के पास शेष के रूप में रखी जाती है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'remember',
                question: { en: 'SLR must be held in…', hi: 'SLR रखनी पड़ती है…' },
                options: [
                    { en: 'liquid assets such as government securities', hi: 'सरकारी प्रतिभूतियों जैसी तरल परिसंपत्तियों में' },
                    { en: 'real estate', hi: 'भू-संपत्ति में' },
                    { en: 'foreign currency only', hi: 'केवल विदेशी मुद्रा में' },
                    { en: 'equity shares', hi: 'इक्विटी शेयरों में' }
                ],
                correctIndex: 0,
                explain: { en: 'SLR is a liquid-asset requirement.', hi: 'SLR एक तरल परिसंपत्ति की आवश्यकता है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'understand',
                question: { en: 'An increase in CRR will…', hi: 'CRR बढ़ने से…' },
                options: [
                    { en: 'reduce the funds banks can lend', hi: 'बैंकों के पास उधार देने की निधि घटेगी' },
                    { en: 'increase lendable funds', hi: 'उधार योग्य निधि बढ़ेगी' },
                    { en: 'leave credit unchanged', hi: 'साख अपरिवर्तित रहेगी' },
                    { en: 'raise the money multiplier', hi: 'मुद्रा गुणक बढ़ेगा' }
                ],
                correctIndex: 0,
                explain: { en: 'A bigger share is locked up as reserve.', hi: 'बड़ा हिस्सा आरक्षित में बँध जाता है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'understand',
                question: { en: 'When the RBI sells government securities in the open market, bank reserves…', hi: 'जब RBI खुले बाज़ार में सरकारी प्रतिभूतियाँ बेचता है, तो बैंक भंडार…' },
                options: [
                    { en: 'fall', hi: 'घटते हैं' },
                    { en: 'rise', hi: 'बढ़ते हैं' },
                    { en: 'stay unchanged', hi: 'अपरिवर्तित रहते हैं' },
                    { en: 'become negative', hi: 'ऋणात्मक हो जाते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Banks pay for the securities with reserves.', hi: 'बैंक प्रतिभूतियों का भुगतान भंडार से करते हैं।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'understand',
                question: { en: 'The margin requirement is the difference between…', hi: 'सीमांत आवश्यकता किसके बीच का अंतर है…' },
                options: [
                    { en: 'the value of the security and the loan given against it', hi: 'प्रतिभूति के मूल्य और उसके बदले दिए ऋण' },
                    { en: 'repo and reverse repo', hi: 'रेपो और रिवर्स रेपो' },
                    { en: 'CRR and SLR', hi: 'CRR और SLR' },
                    { en: 'deposits and loans', hi: 'जमा और ऋण' }
                ],
                correctIndex: 0,
                explain: { en: 'Loan = collateral × (1 − margin).', hi: 'ऋण = जमानत × (1 − सीमांत आवश्यकता)।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'apply',
                question: { en: 'Deposits are ₹10,000 crore. CRR rises from 4% to 6%. Lendable funds fall by…', hi: 'जमा ₹10,000 करोड़ है। CRR 4% से 6% होती है। उधार योग्य निधि घटती है…' },
                options: [
                    { en: '₹200 crore', hi: '₹200 करोड़' },
                    { en: '₹2,000 crore', hi: '₹2,000 करोड़' },
                    { en: '₹20 crore', hi: '₹20 करोड़' },
                    { en: '₹600 crore', hi: '₹600 करोड़' }
                ],
                correctIndex: 0,
                explain: { en: '2% of 10,000 = 200.', hi: '10,000 का 2% = 200।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'apply',
                question: { en: 'A loan against shares worth ₹1,000 with a 40% margin requirement is…', hi: '₹1,000 मूल्य के शेयरों पर 40% सीमांत आवश्यकता के साथ ऋण है…' },
                options: [
                    { en: '₹600', hi: '₹600' },
                    { en: '₹400', hi: '₹400' },
                    { en: '₹1,400', hi: '₹1,400' },
                    { en: '₹1,000', hi: '₹1,000' }
                ],
                correctIndex: 0,
                explain: { en: '1,000 × (1 − 0.40) = 600.', hi: '1,000 × (1 − 0.40) = 600।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'apply',
                question: { en: 'To fight inflation the RBI could…', hi: 'मुद्रास्फीति से लड़ने के लिए RBI कर सकता है…' },
                options: [
                    { en: 'raise CRR and sell securities', hi: 'CRR बढ़ाना और प्रतिभूतियाँ बेचना' },
                    { en: 'lower CRR and buy securities', hi: 'CRR घटाना और प्रतिभूतियाँ खरीदना' },
                    { en: 'lower the margin requirement', hi: 'सीमांत आवश्यकता घटाना' },
                    { en: 'do nothing', hi: 'कुछ न करना' }
                ],
                correctIndex: 0,
                explain: { en: 'These reduce credit and demand.', hi: 'ये साख और माँग घटाते हैं।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'analyse',
                question: { en: 'Why is the margin requirement called a selective tool?', hi: 'सीमांत आवश्यकता को चयनात्मक उपकरण क्यों कहते हैं?' },
                options: [
                    { en: 'It can be set for particular types of credit such as loans against shares', hi: 'इसे विशेष प्रकार की साख, जैसे शेयरों पर ऋण, के लिए तय किया जा सकता है' },
                    { en: 'It applies to all deposits equally', hi: 'यह सभी जमा पर समान लागू होता है' },
                    { en: 'It changes the repo rate', hi: 'यह रेपो दर बदलता है' },
                    { en: 'It is set by banks', hi: 'इसे बैंक तय करते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'CRR and SLR are general; margin targets specific credit.', hi: 'CRR और SLR सामान्य हैं; सीमांत आवश्यकता विशेष साख को लक्षित करती है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'analyse',
                question: { en: 'If CRR + SLR = 25%, the credit multiplier is about…', hi: 'यदि CRR + SLR = 25% है, तो साख गुणक लगभग है…' },
                options: [
                    { en: '4', hi: '4' },
                    { en: '25', hi: '25' },
                    { en: '0.25', hi: '0.25' },
                    { en: '100', hi: '100' }
                ],
                correctIndex: 0,
                explain: { en: '1 ÷ 0.25 = 4.', hi: '1 ÷ 0.25 = 4।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.lendable !== 'number') return null;
                    const correct = Math.round(metrics.lendable);
                    const options = quizNumericOptions(correct, [correct + 400, correct - 400, 10000], { round: 0, prefix: '₹' });
                    return {
                        question: { en: `Deposits are ₹10,000 crore, CRR = ${state.crr}%, SLR = ${state.slr}%, OMO = ${state.omo}. What are the lendable funds (₹ crore)?`, hi: `जमा ₹10,000 करोड़ है, CRR = ${state.crr}%, SLR = ${state.slr}%, OMO = ${state.omo}। उधार योग्य निधि (₹ करोड़) क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `10,000 × (1 − ${state.crr}% − ${state.slr}%) + ${state.omo} = ${correct}.`, hi: `10,000 × (1 − ${state.crr}% − ${state.slr}%) + ${state.omo} = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-policy-rates'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The repo rate is the rate at which…', hi: 'रेपो दर वह दर है जिस पर…' },
                options: [
                    { en: 'the RBI lends short-term funds to banks', hi: 'RBI बैंकों को अल्पकालिक धन उधार देता है' },
                    { en: 'banks lend to households', hi: 'बैंक परिवारों को उधार देते हैं' },
                    { en: 'the RBI borrows from banks', hi: 'RBI बैंकों से उधार लेता है' },
                    { en: 'the government borrows', hi: 'सरकार उधार लेती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Repo = the RBI lending against securities.', hi: 'रेपो = प्रतिभूतियों के बदले RBI का उधार देना।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'remember',
                question: { en: 'The reverse repo rate is the rate at which…', hi: 'रिवर्स रेपो दर वह दर है जिस पर…' },
                options: [
                    { en: 'the RBI borrows from banks', hi: 'RBI बैंकों से उधार लेता है' },
                    { en: 'the RBI lends to banks', hi: 'RBI बैंकों को उधार देता है' },
                    { en: 'banks lend to firms', hi: 'बैंक फ़र्मों को उधार देते हैं' },
                    { en: 'firms borrow abroad', hi: 'फ़र्में विदेश से उधार लेती हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Reverse repo absorbs surplus funds from banks.', hi: 'रिवर्स रेपो बैंकों की अतिरिक्त निधि सोखता है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'understand',
                question: { en: 'Which is normally higher?', hi: 'सामान्यतः कौन ऊँची होती है?' },
                options: [
                    { en: 'Repo rate', hi: 'रेपो दर' },
                    { en: 'Reverse repo rate', hi: 'रिवर्स रेपो दर' },
                    { en: 'They are always equal', hi: 'ये सदा बराबर होती हैं' },
                    { en: 'Neither is a rate', hi: 'इनमें से कोई दर नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'The RBI charges more when it lends than it pays when it borrows.', hi: 'RBI उधार देते समय उधार लेने से अधिक वसूलता है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'understand',
                question: { en: 'A higher repo rate generally…', hi: 'ऊँची रेपो दर सामान्यतः…' },
                options: [
                    { en: 'raises bank lending rates', hi: 'बैंक की उधार दरें बढ़ाती है' },
                    { en: 'lowers bank lending rates', hi: 'बैंक की उधार दरें घटाती है' },
                    { en: 'has no effect on borrowing', hi: 'उधार पर असर नहीं डालती' },
                    { en: 'raises the money supply directly', hi: 'सीधे मुद्रा पूर्ति बढ़ाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Banks\' cost of funds rises and is passed on.', hi: 'बैंकों की निधि लागत बढ़ती है और आगे बढ़ाई जाती है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'understand',
                question: { en: 'The bank rate is the rate at which the RBI…', hi: 'बैंक दर वह दर है जिस पर RBI…' },
                options: [
                    { en: 'gives longer-term loans to banks', hi: 'बैंकों को दीर्घ अवधि के ऋण देता है' },
                    { en: 'accepts deposits from the public', hi: 'जनता से जमा स्वीकार करता है' },
                    { en: 'sets taxes', hi: 'कर तय करता है' },
                    { en: 'pays salaries', hi: 'वेतन देता है' }
                ],
                correctIndex: 0,
                explain: { en: 'It is a policy rate for lending to banks.', hi: 'यह बैंकों को उधार देने की नीतिगत दर है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'apply',
                question: { en: 'A bank lends ₹10 lakh at 9% a year. Yearly interest is…', hi: 'एक बैंक ₹10 लाख 9% वार्षिक पर उधार देता है। वार्षिक ब्याज है…' },
                options: [
                    { en: '₹90,000', hi: '₹90,000' },
                    { en: '₹9,000', hi: '₹9,000' },
                    { en: '₹9,00,000', hi: '₹9,00,000' },
                    { en: '₹19 lakh', hi: '₹19 लाख' }
                ],
                correctIndex: 0,
                explain: { en: '10,00,000 × 9% = 90,000.', hi: '10,00,000 × 9% = 90,000।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'apply',
                question: { en: 'The repo rate is cut by 0.5 percentage points and banks pass it fully on. Interest on a ₹10 lakh loan falls by…', hi: 'रेपो दर 0.5 प्रतिशत अंक घटाई जाती है और बैंक पूरा लाभ आगे देते हैं। ₹10 लाख ऋण का ब्याज घटता है…' },
                options: [
                    { en: '₹5,000', hi: '₹5,000' },
                    { en: '₹50,000', hi: '₹50,000' },
                    { en: '₹500', hi: '₹500' },
                    { en: '₹50', hi: '₹50' }
                ],
                correctIndex: 0,
                explain: { en: '0.5% of 10,00,000 = 5,000.', hi: '10,00,000 का 0.5% = 5,000।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'apply',
                question: { en: 'To check rising prices, the RBI will usually…', hi: 'बढ़ती कीमतों पर रोक के लिए RBI सामान्यतः…' },
                options: [
                    { en: 'raise the repo rate', hi: 'रेपो दर बढ़ाएगा' },
                    { en: 'lower the repo rate', hi: 'रेपो दर घटाएगा' },
                    { en: 'lower the bank rate', hi: 'बैंक दर घटाएगा' },
                    { en: 'do nothing', hi: 'कुछ नहीं करेगा' }
                ],
                correctIndex: 0,
                explain: { en: 'Costlier credit lowers spending and demand.', hi: 'महँगा ऋण व्यय और माँग घटाता है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'analyse',
                question: { en: 'Why must the reverse repo rate be below the repo rate?', hi: 'रिवर्स रेपो दर, रेपो दर से कम क्यों होनी चाहिए?' },
                options: [
                    { en: 'The RBI pays banks less than it charges them', hi: 'RBI बैंकों को उससे कम देता है जितना उनसे लेता है' },
                    { en: 'Banks prefer losses', hi: 'बैंक हानि पसंद करते हैं' },
                    { en: 'It is a legal accident', hi: 'यह कानूनी संयोग है' },
                    { en: 'It is not necessary', hi: 'यह आवश्यक नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Otherwise banks could earn risk-free profit by borrowing and parking.', hi: 'वरना बैंक उधार लेकर और रखकर बिना जोखिम लाभ कमा लेते।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            },
            {
                level: 'analyse',
                question: { en: 'If the repo rate falls, the likely effect on investment and growth is…', hi: 'यदि रेपो दर घटती है, तो निवेश और वृद्धि पर संभावित प्रभाव है…' },
                options: [
                    { en: 'a rise, because borrowing becomes cheaper', hi: 'वृद्धि, क्योंकि उधार सस्ता हो जाता है' },
                    { en: 'a fall, because loans are costlier', hi: 'गिरावट, क्योंकि ऋण महँगे हैं' },
                    { en: 'no effect at all', hi: 'कोई प्रभाव नहीं' },
                    { en: 'an end to inflation', hi: 'मुद्रास्फीति का अंत' }
                ],
                correctIndex: 0,
                explain: { en: 'Cheaper credit encourages borrowing and spending.', hi: 'सस्ता ऋण उधार और व्यय को प्रोत्साहित करता है।' },
                syllabusId: 'XII-A-U2-CREDIT-CONTROL'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.lending !== 'number') return null;
                    const correct = Math.round(metrics.loanCost);
                    const options = quizNumericOptions(correct, [Math.round(correct / 10), correct * 2, Math.round(correct * 0.5)], { round: 0, prefix: '₹' });
                    return {
                        question: { en: `The repo rate is ${state.repo}% and the bank's spread is ${state.spread} points. What is the yearly interest on a ₹10 lakh loan?`, hi: `रेपो दर ${state.repo}% है और बैंक का स्प्रेड ${state.spread} अंक है। ₹10 लाख के ऋण पर वार्षिक ब्याज क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Lending rate = ${state.repo} + ${state.spread} = ${Math.round(metrics.lending * 100) / 100}%; interest = ₹10,00,000 × rate = ${correct}.`, hi: `उधार दर = ${state.repo} + ${state.spread} = ${Math.round(metrics.lending * 100) / 100}%; ब्याज = ₹10,00,000 × दर = ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['macro-employment-demand'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Aggregate demand in an open economy is…', hi: 'खुली अर्थव्यवस्था में समग्र माँग है…' },
                options: [
                    { en: 'C + I + G + (X − M)', hi: 'C + I + G + (X − M)' },
                    { en: 'C + S + T', hi: 'C + S + T' },
                    { en: 'Y − C', hi: 'Y − C' },
                    { en: 'S + T + M', hi: 'S + T + M' }
                ],
                correctIndex: 0,
                explain: { en: 'Consumption + investment + government spending + net exports.', hi: 'उपभोग + निवेश + सरकारी व्यय + निवल निर्यात।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'remember',
                question: { en: 'Involuntary unemployment means people who…', hi: 'अनैच्छिक बेरोज़गारी का अर्थ वे लोग हैं जो…' },
                options: [
                    { en: 'are willing to work at the going wage but cannot find jobs', hi: 'प्रचलित मज़दूरी पर काम करने को तैयार हैं पर नौकरी नहीं पा रहे' },
                    { en: 'do not want to work', hi: 'काम नहीं करना चाहते' },
                    { en: 'are changing jobs', hi: 'नौकरी बदल रहे हैं' },
                    { en: 'are retired', hi: 'सेवानिवृत्त हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'The key is willingness to work at the existing wage.', hi: 'मुख्य बात प्रचलित मज़दूरी पर काम करने की इच्छा है।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'At full employment, which kind of unemployment is zero?', hi: 'पूर्ण रोज़गार पर किस प्रकार की बेरोज़गारी शून्य होती है?' },
                options: [
                    { en: 'Involuntary', hi: 'अनैच्छिक' },
                    { en: 'Voluntary', hi: 'स्वैच्छिक' },
                    { en: 'Frictional', hi: 'संघर्षात्मक' },
                    { en: 'All kinds', hi: 'सभी प्रकार की' }
                ],
                correctIndex: 0,
                explain: { en: 'Full employment rules out involuntary unemployment; some frictional or voluntary unemployment may remain.', hi: 'पूर्ण रोज़गार में अनैच्छिक बेरोज़गारी नहीं होती; कुछ संघर्षात्मक या स्वैच्छिक रह सकती है।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Excess demand arises when…', hi: 'अधिक माँग तब उत्पन्न होती है जब…' },
                options: [
                    { en: 'AD at full employment exceeds full-employment output', hi: 'पूर्ण रोज़गार पर AD, पूर्ण रोज़गार उत्पादन से अधिक हो' },
                    { en: 'AD is below full-employment output', hi: 'AD पूर्ण रोज़गार उत्पादन से कम हो' },
                    { en: 'saving is zero', hi: 'बचत शून्य हो' },
                    { en: 'exports fall', hi: 'निर्यात घटें' }
                ],
                correctIndex: 0,
                explain: { en: 'Spending plans exceed what the economy can supply.', hi: 'व्यय योजनाएँ अर्थव्यवस्था की पूर्ति से अधिक होती हैं।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Deficient demand leads mainly to…', hi: 'अपर्याप्त माँग मुख्यतः किस ओर ले जाती है…' },
                options: [
                    { en: 'fall in output and employment', hi: 'उत्पादन और रोज़गार में गिरावट' },
                    { en: 'rise in prices', hi: 'कीमतों में वृद्धि' },
                    { en: 'rise in exports', hi: 'निर्यात में वृद्धि' },
                    { en: 'higher full-employment output', hi: 'ऊँचा पूर्ण रोज़गार उत्पादन' }
                ],
                correctIndex: 0,
                explain: { en: 'Firms produce less when demand is short.', hi: 'माँग कम होने पर फ़र्में कम उत्पादन करती हैं।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'apply',
                question: { en: 'Which measure corrects excess demand?', hi: 'अधिक माँग को कौन-सा उपाय ठीक करता है?' },
                options: [
                    { en: 'Raise taxes', hi: 'कर बढ़ाना' },
                    { en: 'Raise government spending', hi: 'सरकारी व्यय बढ़ाना' },
                    { en: 'Cut taxes', hi: 'कर घटाना' },
                    { en: 'Cut CRR', hi: 'CRR घटाना' }
                ],
                correctIndex: 0,
                explain: { en: 'Higher taxes reduce disposable income and consumption.', hi: 'ऊँचे कर प्रयोज्य आय और उपभोग घटाते हैं।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'apply',
                question: { en: 'Which measure corrects deficient demand?', hi: 'अपर्याप्त माँग को कौन-सा उपाय ठीक करता है?' },
                options: [
                    { en: 'Lower the repo rate and raise government spending', hi: 'रेपो दर घटाना और सरकारी व्यय बढ़ाना' },
                    { en: 'Raise CRR', hi: 'CRR बढ़ाना' },
                    { en: 'Raise taxes', hi: 'कर बढ़ाना' },
                    { en: 'Sell securities', hi: 'प्रतिभूतियाँ बेचना' }
                ],
                correctIndex: 0,
                explain: { en: 'Both raise aggregate demand.', hi: 'दोनों समग्र माँग बढ़ाते हैं।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'apply',
                question: { en: 'Government cuts income tax in a recession. This is…', hi: 'मंदी में सरकार आयकर घटाती है। यह है…' },
                options: [
                    { en: 'a fiscal measure', hi: 'राजकोषीय उपाय' },
                    { en: 'a monetary measure', hi: 'मौद्रिक उपाय' },
                    { en: 'a trade measure', hi: 'व्यापार उपाय' },
                    { en: 'a banking measure', hi: 'बैंकिंग उपाय' }
                ],
                correctIndex: 0,
                explain: { en: 'Taxes belong to fiscal policy.', hi: 'कर राजकोषीय नीति का भाग हैं।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'analyse',
                question: { en: 'Why can an economy have unemployment even though there are plenty of jobs it could do?', hi: 'अर्थव्यवस्था में करने को काम होने पर भी बेरोज़गारी क्यों हो सकती है?' },
                options: [
                    { en: 'Because demand is too low for firms to hire', hi: 'क्योंकि माँग इतनी कम है कि फ़र्में भर्ती नहीं करतीं' },
                    { en: 'Because workers refuse all wages', hi: 'क्योंकि कामगार हर मज़दूरी ठुकराते हैं' },
                    { en: 'Because taxes are zero', hi: 'क्योंकि कर शून्य हैं' },
                    { en: 'Because prices fall', hi: 'क्योंकि कीमतें गिरती हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Employment depends on aggregate demand in the short run.', hi: 'अल्पकाल में रोज़गार समग्र माँग पर निर्भर है।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            },
            {
                level: 'analyse',
                question: { en: 'Why does the RBI raise the repo rate when there is excess demand?', hi: 'अधिक माँग होने पर RBI रेपो दर क्यों बढ़ाता है?' },
                options: [
                    { en: 'To make credit costlier and reduce spending', hi: 'साख महँगी कर व्यय घटाने के लिए' },
                    { en: 'To raise government spending', hi: 'सरकारी व्यय बढ़ाने के लिए' },
                    { en: 'To raise exports', hi: 'निर्यात बढ़ाने के लिए' },
                    { en: 'To create jobs directly', hi: 'सीधे रोज़गार बनाने के लिए' }
                ],
                correctIndex: 0,
                explain: { en: 'Higher interest rates discourage borrowing and spending.', hi: 'ऊँची ब्याज दरें उधार और व्यय को हतोत्साहित करती हैं।' },
                syllabusId: 'XII-A-U3-EMPLOYMENT'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-equilibrium-si'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Short-run equilibrium output in a two-sector economy is where…', hi: 'द्वि-क्षेत्रक अर्थव्यवस्था में अल्पकालिक संतुलन उत्पादन वहाँ है जहाँ…' },
                options: [
                    { en: 'planned saving equals planned investment', hi: 'नियोजित बचत = नियोजित निवेश' },
                    { en: 'saving is zero', hi: 'बचत शून्य' },
                    { en: 'investment is zero', hi: 'निवेश शून्य' },
                    { en: 'consumption is zero', hi: 'उपभोग शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'S = I is equivalent to AD = AS.', hi: 'S = I, AD = AS के समतुल्य है।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'remember',
                question: { en: 'Equilibrium income with C̄ = 60, MPC = 0.6, I = 40 is…', hi: 'C̄ = 60, MPC = 0.6, I = 40 के साथ संतुलन आय है…' },
                options: [
                    { en: '₹250 crore', hi: '₹250 करोड़' },
                    { en: '₹100 crore', hi: '₹100 करोड़' },
                    { en: '₹167 crore', hi: '₹167 करोड़' },
                    { en: '₹400 crore', hi: '₹400 करोड़' }
                ],
                correctIndex: 0,
                explain: { en: 'Y* = (60 + 40) ÷ (1 − 0.6) = 250.', hi: 'Y* = (60 + 40) ÷ (1 − 0.6) = 250।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'understand',
                question: { en: 'If output is above equilibrium, unplanned inventories…', hi: 'यदि उत्पादन संतुलन से ऊपर है, तो अनियोजित मालसूची…' },
                options: [
                    { en: 'rise', hi: 'बढ़ती है' },
                    { en: 'fall', hi: 'घटती है' },
                    { en: 'stay zero', hi: 'शून्य रहती है' },
                    { en: 'become negative', hi: 'ऋणात्मक हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'AD is less than output, so goods go unsold.', hi: 'AD उत्पादन से कम है, इसलिए माल बिना बिके रहता है।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'understand',
                question: { en: 'If output is below equilibrium, firms will…', hi: 'यदि उत्पादन संतुलन से नीचे है, तो फ़र्में…' },
                options: [
                    { en: 'increase output', hi: 'उत्पादन बढ़ाएँगी' },
                    { en: 'decrease output', hi: 'उत्पादन घटाएँगी' },
                    { en: 'leave output unchanged', hi: 'उत्पादन नहीं बदलेंगी' },
                    { en: 'close down', hi: 'बंद हो जाएँगी' }
                ],
                correctIndex: 0,
                explain: { en: 'AD exceeds output and stocks fall below plan.', hi: 'AD उत्पादन से अधिक है और माल योजना से नीचे गिरता है।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'understand',
                question: { en: 'Why do the AD = AS and S = I approaches give the same equilibrium?', hi: 'AD = AS और S = I के तरीके एक ही संतुलन क्यों देते हैं?' },
                options: [
                    { en: 'Because Y = C + S, so Y = C + I exactly when S = I', hi: 'क्योंकि Y = C + S, इसलिए Y = C + I ठीक तब है जब S = I' },
                    { en: 'Because I is always equal to S', hi: 'क्योंकि I सदा S के बराबर है' },
                    { en: 'Because C is zero', hi: 'क्योंकि C शून्य है' },
                    { en: 'They do not', hi: 'वे नहीं देते' }
                ],
                correctIndex: 0,
                explain: { en: 'Income is either consumed or saved.', hi: 'आय या तो उपभोग होती है या बचत।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'apply',
                question: { en: 'At output ₹350 crore planned saving is ₹80 crore and planned investment is ₹40 crore. Unplanned inventory change is…', hi: '₹350 करोड़ उत्पादन पर नियोजित बचत ₹80 करोड़ और नियोजित निवेश ₹40 करोड़ है। मालसूची में अनियोजित परिवर्तन है…' },
                options: [
                    { en: '+₹40 crore', hi: '+₹40 करोड़' },
                    { en: '−₹40 crore', hi: '−₹40 करोड़' },
                    { en: '₹80 crore', hi: '₹80 करोड़' },
                    { en: 'zero', hi: 'शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'Y − AD = S − I = 80 − 40 = 40 of unsold goods.', hi: 'Y − AD = S − I = 80 − 40 = 40 का अनबिका माल।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'apply',
                question: { en: 'Planned investment rises by ₹20 crore and MPC = 0.6. Equilibrium output rises by…', hi: 'नियोजित निवेश ₹20 करोड़ बढ़ता है और MPC = 0.6 है। संतुलन उत्पादन बढ़ता है…' },
                options: [
                    { en: '₹50 crore', hi: '₹50 करोड़' },
                    { en: '₹20 crore', hi: '₹20 करोड़' },
                    { en: '₹12 crore', hi: '₹12 करोड़' },
                    { en: '₹80 crore', hi: '₹80 करोड़' }
                ],
                correctIndex: 0,
                explain: { en: 'Multiplier = 1 ÷ 0.4 = 2.5; 20 × 2.5 = 50.', hi: 'गुणक = 1 ÷ 0.4 = 2.5; 20 × 2.5 = 50।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'analyse',
                question: { en: 'Planned investment exceeds planned saving at the current output. What will happen?', hi: 'वर्तमान उत्पादन पर नियोजित निवेश नियोजित बचत से अधिक है। क्या होगा?' },
                options: [
                    { en: 'Inventories fall and output will rise', hi: 'मालसूची घटेगी और उत्पादन बढ़ेगा' },
                    { en: 'Inventories rise and output will fall', hi: 'मालसूची बढ़ेगी और उत्पादन घटेगा' },
                    { en: 'Nothing', hi: 'कुछ नहीं' },
                    { en: 'Saving will be zero', hi: 'बचत शून्य होगी' }
                ],
                correctIndex: 0,
                explain: { en: 'AD exceeds output.', hi: 'AD उत्पादन से अधिक है।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'analyse',
                question: { en: 'Which statement is correct about equilibrium output?', hi: 'संतुलन उत्पादन के बारे में कौन-सा कथन सही है?' },
                options: [
                    { en: 'Planned S = planned I, and there is no unplanned change in inventories', hi: 'नियोजित S = नियोजित I, और मालसूची में कोई अनियोजित परिवर्तन नहीं' },
                    { en: 'Actual saving exceeds investment', hi: 'वास्तविक बचत निवेश से अधिक है' },
                    { en: 'Firms always hold zero stock', hi: 'फ़र्मों के पास सदा शून्य माल रहता है' },
                    { en: 'It is always at full employment', hi: 'यह सदा पूर्ण रोज़गार पर होता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Equilibrium need not be at full employment.', hi: 'संतुलन का पूर्ण रोज़गार पर होना ज़रूरी नहीं।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            },
            {
                level: 'analyse',
                question: { en: 'If MPC rises (with the same C̄ and I), equilibrium output…', hi: 'यदि MPC बढ़े (C̄ और I समान), तो संतुलन उत्पादन…' },
                options: [
                    { en: 'rises, because the multiplier is larger', hi: 'बढ़ता है, क्योंकि गुणक बड़ा है' },
                    { en: 'falls', hi: 'घटता है' },
                    { en: 'is unchanged', hi: 'अपरिवर्तित रहता है' },
                    { en: 'becomes zero', hi: 'शून्य हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Y* = (C̄ + I) ÷ (1 − MPC).', hi: 'Y* = (C̄ + I) ÷ (1 − MPC)।' },
                syllabusId: 'XII-A-U3-EQUILIBRIUM'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.Ystar !== 'number') return null;
                    const correct = Math.round(metrics.Ystar);
                    const options = quizNumericOptions(correct, [Math.round(correct * 0.8), Math.round(correct * 1.25), state.cbar + state.inv], { round: 0, prefix: '₹' });
                    return {
                        question: { en: `C̄ = ${state.cbar}, MPC = ${state.mpc}, planned investment = ${state.inv} (₹ crore). What is equilibrium output?`, hi: `C̄ = ${state.cbar}, MPC = ${state.mpc}, नियोजित निवेश = ${state.inv} (₹ करोड़)। संतुलन उत्पादन क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Y* = (${state.cbar} + ${state.inv}) ÷ (1 − ${state.mpc}) = ${correct}.`, hi: `Y* = (${state.cbar} + ${state.inv}) ÷ (1 − ${state.mpc}) = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-gap-correction'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A deflationary gap is the amount by which…', hi: 'अवस्फीतिक अंतराल वह राशि है जिससे…' },
                options: [
                    { en: 'AD at full employment falls short of full-employment output', hi: 'पूर्ण रोज़गार पर AD पूर्ण रोज़गार उत्पादन से कम है' },
                    { en: 'AD exceeds full-employment output', hi: 'AD पूर्ण रोज़गार उत्पादन से अधिक है' },
                    { en: 'prices fall', hi: 'कीमतें गिरती हैं' },
                    { en: 'exports fall', hi: 'निर्यात घटता है' }
                ],
                correctIndex: 0,
                explain: { en: 'It is measured vertically at full-employment income.', hi: 'यह पूर्ण रोज़गार आय पर ऊर्ध्वाधर मापा जाता है।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'remember',
                question: { en: 'An inflationary gap is another name for…', hi: 'स्फीतिक अंतराल दूसरा नाम है…' },
                options: [
                    { en: 'excess demand', hi: 'अधिक माँग' },
                    { en: 'deficient demand', hi: 'अपर्याप्त माँग' },
                    { en: 'involuntary unemployment', hi: 'अनैच्छिक बेरोज़गारी' },
                    { en: 'a budget surplus', hi: 'बजट अधिशेष' }
                ],
                correctIndex: 0,
                explain: { en: 'AD above full-employment output.', hi: 'पूर्ण रोज़गार उत्पादन से ऊपर AD।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'understand',
                question: { en: 'A rise in government spending of ₹30 crore changes AD (first round) by…', hi: '₹30 करोड़ की सरकारी व्यय वृद्धि AD को (पहले चरण में) बदलती है…' },
                options: [
                    { en: '₹30 crore', hi: '₹30 करोड़' },
                    { en: '₹18 crore', hi: '₹18 करोड़' },
                    { en: '₹50 crore', hi: '₹50 करोड़' },
                    { en: 'zero', hi: 'शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'Government spending is a direct component of AD.', hi: 'सरकारी व्यय AD का सीधा घटक है।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'understand',
                question: { en: 'A tax cut of ₹50 crore with MPC = 0.6 raises AD (first round) by…', hi: 'MPC = 0.6 के साथ ₹50 करोड़ की कर कटौती AD को (पहले चरण में) बढ़ाती है…' },
                options: [
                    { en: '₹30 crore', hi: '₹30 करोड़' },
                    { en: '₹50 crore', hi: '₹50 करोड़' },
                    { en: '₹20 crore', hi: '₹20 करोड़' },
                    { en: '₹83 crore', hi: '₹83 करोड़' }
                ],
                correctIndex: 0,
                explain: { en: 'Only MPC × 50 = 30 is spent; the rest is saved.', hi: 'केवल MPC × 50 = 30 खर्च होता है; बाकी बचता है।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'understand',
                question: { en: 'To close a gap, why must a tax change be larger than a government-spending change?', hi: 'अंतराल भरने के लिए कर परिवर्तन सरकारी व्यय परिवर्तन से बड़ा क्यों होना चाहिए?' },
                options: [
                    { en: 'Only the MPC share of a tax change reaches consumption', hi: 'कर परिवर्तन का केवल MPC भाग उपभोग तक पहुँचता है' },
                    { en: 'Taxes are always larger', hi: 'कर सदा बड़े होते हैं' },
                    { en: 'Spending affects only prices', hi: 'व्यय केवल कीमतों को प्रभावित करता है' },
                    { en: 'There is no difference', hi: 'कोई अंतर नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'ΔT needed = gap ÷ MPC.', hi: 'आवश्यक ΔT = अंतराल ÷ MPC।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'apply',
                question: { en: 'Deficient demand of ₹30 crore, MPC = 0.6. Government spending needed to close the gap is…', hi: '₹30 करोड़ की अपर्याप्त माँग, MPC = 0.6। अंतराल भरने के लिए आवश्यक सरकारी व्यय है…' },
                options: [
                    { en: '₹30 crore', hi: '₹30 करोड़' },
                    { en: '₹50 crore', hi: '₹50 करोड़' },
                    { en: '₹75 crore', hi: '₹75 करोड़' },
                    { en: '₹18 crore', hi: '₹18 करोड़' }
                ],
                correctIndex: 0,
                explain: { en: 'The gap measured vertically equals the required rise in AD.', hi: 'ऊर्ध्वाधर मापा अंतराल AD में आवश्यक वृद्धि के बराबर है।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'apply',
                question: { en: 'Excess demand of ₹30 crore, MPC = 0.6. Using taxes alone, the tax rise needed is…', hi: '₹30 करोड़ की अधिक माँग, MPC = 0.6। केवल करों से आवश्यक कर वृद्धि है…' },
                options: [
                    { en: '₹50 crore', hi: '₹50 करोड़' },
                    { en: '₹30 crore', hi: '₹30 करोड़' },
                    { en: '₹18 crore', hi: '₹18 करोड़' },
                    { en: '₹75 crore', hi: '₹75 करोड़' }
                ],
                correctIndex: 0,
                explain: { en: '30 ÷ 0.6 = 50.', hi: '30 ÷ 0.6 = 50।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'apply',
                question: { en: 'Which combination corrects excess demand?', hi: 'कौन-सा मेल अधिक माँग को ठीक करता है?' },
                options: [
                    { en: 'Cut G and raise CRR', hi: 'G घटाना और CRR बढ़ाना' },
                    { en: 'Raise G and cut CRR', hi: 'G बढ़ाना और CRR घटाना' },
                    { en: 'Cut taxes and buy securities', hi: 'कर घटाना और प्रतिभूतियाँ खरीदना' },
                    { en: 'Raise G and cut taxes', hi: 'G बढ़ाना और कर घटाना' }
                ],
                correctIndex: 0,
                explain: { en: 'All the first-listed measures cut AD.', hi: 'पहले-सूचीबद्ध सभी उपाय AD घटाते हैं।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'analyse',
                question: { en: 'With an inflationary gap, why does output not rise beyond full employment?', hi: 'स्फीतिक अंतराल में उत्पादन पूर्ण रोज़गार से आगे क्यों नहीं बढ़ता?' },
                options: [
                    { en: 'The economy has no spare resources; excess demand pushes up prices instead', hi: 'अर्थव्यवस्था के पास अतिरिक्त संसाधन नहीं; अधिक माँग इसके बजाय कीमतें बढ़ाती है' },
                    { en: 'Firms refuse to produce', hi: 'फ़र्में उत्पादन से मना करती हैं' },
                    { en: 'Taxes are too low', hi: 'कर बहुत कम हैं' },
                    { en: 'Imports are zero', hi: 'आयात शून्य हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Real output is capped by capacity.', hi: 'वास्तविक उत्पादन क्षमता से सीमित है।' },
                syllabusId: 'XII-A-U3-GAPS'
            },
            {
                level: 'analyse',
                question: { en: 'Monetary policy to fight deficient demand works by…', hi: 'अपर्याप्त माँग से लड़ने वाली मौद्रिक नीति कैसे काम करती है…' },
                options: [
                    { en: 'making credit cheaper so investment and consumption rise', hi: 'साख सस्ती कर निवेश और उपभोग बढ़ाकर' },
                    { en: 'raising taxes', hi: 'कर बढ़ाकर' },
                    { en: 'cutting government spending', hi: 'सरकारी व्यय घटाकर' },
                    { en: 'raising CRR', hi: 'CRR बढ़ाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'Easy money raises borrowing and spending.', hi: 'सस्ता धन उधार और व्यय बढ़ाता है।' },
                syllabusId: 'XII-A-U3-GAPS'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.needT !== 'number') return null;
                    const correct = Math.round(Math.abs(metrics.needT));
                    const options = quizNumericOptions(correct, [Math.round(correct * 0.6), Math.round(correct * 1.6), Math.round(correct * 0.4)], { round: 0, prefix: '₹' });
                    const what = state.situation === 'excess' ? ['excess demand', 'raised', 'अधिक माँग', 'बढ़ाए'] : ['deficient demand', 'cut', 'अपर्याप्त माँग', 'घटाए'];
                    return {
                        question: { en: `The economy has ${what[0]} of ₹${state.size} crore and MPC = 0.6. By how much (₹ crore) must taxes be ${what[1]} to close it using taxes alone?`, hi: `अर्थव्यवस्था में ₹${state.size} करोड़ की ${what[2]} है और MPC = 0.6। केवल करों से इसे भरने के लिए करों को कितना (₹ करोड़) ${what[3]} जाना चाहिए?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Tax change = gap ÷ MPC = ${state.size} ÷ 0.6 = ${correct}.`, hi: `कर परिवर्तन = अंतराल ÷ MPC = ${state.size} ÷ 0.6 = ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['macro-budget-objectives'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The government budget is…', hi: 'सरकारी बजट है…' },
                options: [
                    { en: 'an annual statement of estimated receipts and expenditure', hi: 'अनुमानित प्राप्तियों और व्ययों का वार्षिक विवरण' },
                    { en: 'a record of past profits only', hi: 'केवल पिछले लाभ का रिकॉर्ड' },
                    { en: 'a list of bank rates', hi: 'बैंक दरों की सूची' },
                    { en: 'a trade agreement', hi: 'एक व्यापार समझौता' }
                ],
                correctIndex: 0,
                explain: { en: 'It is prepared for one financial year.', hi: 'यह एक वित्तीय वर्ष के लिए तैयार होता है।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'remember',
                question: { en: 'Which is NOT an objective of the government budget?', hi: 'इनमें से बजट का उद्देश्य कौन-सा नहीं है?' },
                options: [
                    { en: 'Setting the repo rate', hi: 'रेपो दर तय करना' },
                    { en: 'Allocation of resources', hi: 'संसाधनों का आवंटन' },
                    { en: 'Redistribution of income', hi: 'आय का पुनर्वितरण' },
                    { en: 'Economic stability', hi: 'आर्थिक स्थिरता' }
                ],
                correctIndex: 0,
                explain: { en: 'The repo rate is set by the RBI, not the budget.', hi: 'रेपो दर RBI तय करता है, बजट नहीं।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'understand',
                question: { en: 'A surplus budget is one in which…', hi: 'आधिक्य बजट वह है जिसमें…' },
                options: [
                    { en: 'receipts exceed expenditure', hi: 'प्राप्तियाँ व्यय से अधिक हैं' },
                    { en: 'expenditure exceeds receipts', hi: 'व्यय प्राप्तियों से अधिक है' },
                    { en: 'receipts equal expenditure', hi: 'प्राप्तियाँ व्यय के बराबर हैं' },
                    { en: 'there is no expenditure', hi: 'कोई व्यय नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Receipts > expenditure.', hi: 'प्राप्तियाँ > व्यय।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'understand',
                question: { en: 'Revenue deficit equals…', hi: 'राजस्व घाटा बराबर है…' },
                options: [
                    { en: 'revenue expenditure − revenue receipts', hi: 'राजस्व व्यय − राजस्व प्राप्तियाँ' },
                    { en: 'total expenditure − total receipts', hi: 'कुल व्यय − कुल प्राप्तियाँ' },
                    { en: 'fiscal deficit − interest', hi: 'राजकोषीय घाटा − ब्याज' },
                    { en: 'capital receipts − capital expenditure', hi: 'पूँजीगत प्राप्तियाँ − पूँजीगत व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'It compares current spending with current receipts.', hi: 'यह चालू व्यय की तुलना चालू प्राप्तियों से करता है।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'understand',
                question: { en: 'Fiscal deficit equals…', hi: 'राजकोषीय घाटा बराबर है…' },
                options: [
                    { en: 'total expenditure − total receipts excluding borrowing', hi: 'कुल व्यय − उधार छोड़कर कुल प्राप्तियाँ' },
                    { en: 'revenue expenditure − revenue receipts', hi: 'राजस्व व्यय − राजस्व प्राप्तियाँ' },
                    { en: 'interest payments', hi: 'ब्याज भुगतान' },
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'It equals the government\'s borrowing requirement.', hi: 'यह सरकार की उधार आवश्यकता के बराबर है।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'apply',
                question: { en: 'Total expenditure = ₹500, total receipts excluding borrowing = ₹420. Fiscal deficit is…', hi: 'कुल व्यय = ₹500, उधार छोड़कर कुल प्राप्तियाँ = ₹420। राजकोषीय घाटा है…' },
                options: [
                    { en: '₹80', hi: '₹80' },
                    { en: '₹920', hi: '₹920' },
                    { en: '₹420', hi: '₹420' },
                    { en: '₹500', hi: '₹500' }
                ],
                correctIndex: 0,
                explain: { en: '500 − 420 = 80.', hi: '500 − 420 = 80।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'apply',
                question: { en: 'Fiscal deficit = ₹80 and interest payments = ₹30. Primary deficit is…', hi: 'राजकोषीय घाटा = ₹80 और ब्याज भुगतान = ₹30। प्राथमिक घाटा है…' },
                options: [
                    { en: '₹50', hi: '₹50' },
                    { en: '₹110', hi: '₹110' },
                    { en: '₹80', hi: '₹80' },
                    { en: '₹30', hi: '₹30' }
                ],
                correctIndex: 0,
                explain: { en: '80 − 30 = 50.', hi: '80 − 30 = 50।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'apply',
                question: { en: 'A government cuts taxes on essential medicines and taxes tobacco more. This reflects the objective of…', hi: 'एक सरकार आवश्यक दवाओं पर कर घटाती है और तंबाकू पर बढ़ाती है। यह किस उद्देश्य को दर्शाता है…' },
                options: [
                    { en: 'allocation', hi: 'आवंटन' },
                    { en: 'redistribution only', hi: 'केवल पुनर्वितरण' },
                    { en: 'stabilisation only', hi: 'केवल स्थिरीकरण' },
                    { en: 'none of these', hi: 'इनमें से कोई नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'It steers resources towards merit goods and away from demerit goods.', hi: 'यह संसाधनों को योग्य वस्तुओं की ओर और हानिकारक वस्तुओं से दूर ले जाता है।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'analyse',
                question: { en: 'A primary deficit of zero with outstanding debt means the fiscal deficit equals…', hi: 'बकाया ऋण के साथ शून्य प्राथमिक घाटे का अर्थ है कि राजकोषीय घाटा बराबर है…' },
                options: [
                    { en: 'the interest payments', hi: 'ब्याज भुगतान के' },
                    { en: 'zero', hi: 'शून्य के' },
                    { en: 'revenue receipts', hi: 'राजस्व प्राप्तियों के' },
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय के' }
                ],
                correctIndex: 0,
                explain: { en: 'Fiscal deficit = primary deficit + interest.', hi: 'राजकोषीय घाटा = प्राथमिक घाटा + ब्याज।' },
                syllabusId: 'XII-A-U4-BUDGET'
            },
            {
                level: 'analyse',
                question: { en: 'Why does the fiscal deficit matter for future budgets?', hi: 'राजकोषीय घाटा भावी बजटों के लिए क्यों मायने रखता है?' },
                options: [
                    { en: 'Borrowing adds to debt, and interest on it adds to future expenditure', hi: 'उधार ऋण बढ़ाता है और उस पर ब्याज भावी व्यय बढ़ाता है' },
                    { en: 'It reduces interest', hi: 'यह ब्याज घटाता है' },
                    { en: 'It lowers taxes automatically', hi: 'यह अपने-आप कर घटाता है' },
                    { en: 'It does not matter', hi: 'यह मायने नहीं रखता' }
                ],
                correctIndex: 0,
                explain: { en: 'Deficits feed debt and interest.', hi: 'घाटे ऋण और ब्याज को बढ़ाते हैं।' },
                syllabusId: 'XII-A-U4-BUDGET'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-receipts-classify'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Which of these is a revenue receipt?', hi: 'इनमें से कौन राजस्व प्राप्ति है?' },
                options: [
                    { en: 'Income tax collected', hi: 'वसूला गया आयकर' },
                    { en: 'Money from selling bonds', hi: 'बॉन्ड बेचने से मिला धन' },
                    { en: 'Sale of public sector shares', hi: 'सार्वजनिक क्षेत्र के शेयरों की बिक्री' },
                    { en: 'Recovery of a loan', hi: 'ऋण की वसूली' }
                ],
                correctIndex: 0,
                explain: { en: 'Taxes create no liability and reduce no asset.', hi: 'कर न दायित्व बनाते हैं न संपत्ति घटाते हैं।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'remember',
                question: { en: 'Which of these is a capital receipt?', hi: 'इनमें से कौन पूँजीगत प्राप्ति है?' },
                options: [
                    { en: 'Borrowing from the public', hi: 'जनता से उधार' },
                    { en: 'GST collection', hi: 'GST वसूली' },
                    { en: 'Dividend from a PSU', hi: 'PSU से लाभांश' },
                    { en: 'Fees for a passport', hi: 'पासपोर्ट शुल्क' }
                ],
                correctIndex: 0,
                explain: { en: 'Borrowing creates a liability.', hi: 'उधार दायित्व बनाता है।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'understand',
                question: { en: 'A capital receipt is one that…', hi: 'पूँजीगत प्राप्ति वह है जो…' },
                options: [
                    { en: 'creates a liability or reduces an asset', hi: 'दायित्व बनाती है या संपत्ति घटाती है' },
                    { en: 'creates an asset', hi: 'संपत्ति बनाती है' },
                    { en: 'is a tax', hi: 'एक कर है' },
                    { en: 'is spent on salaries', hi: 'वेतन पर खर्च होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'This is the standard test.', hi: 'यह मानक कसौटी है।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'understand',
                question: { en: 'Revenue expenditure is expenditure that…', hi: 'राजस्व व्यय वह है जो…' },
                options: [
                    { en: 'neither creates an asset nor reduces a liability', hi: 'न संपत्ति बनाता है न दायित्व घटाता है' },
                    { en: 'creates an asset', hi: 'संपत्ति बनाता है' },
                    { en: 'repays debt', hi: 'ऋण चुकाता है' },
                    { en: 'gives a loan', hi: 'ऋण देता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Examples: salaries, interest, subsidies.', hi: 'उदाहरण: वेतन, ब्याज, सब्सिडी।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'apply',
                question: { en: 'Payment of pensions is…', hi: 'पेंशन का भुगतान है…' },
                options: [
                    { en: 'revenue expenditure', hi: 'राजस्व व्यय' },
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय' },
                    { en: 'a capital receipt', hi: 'पूँजीगत प्राप्ति' },
                    { en: 'a revenue receipt', hi: 'राजस्व प्राप्ति' }
                ],
                correctIndex: 0,
                explain: { en: 'It creates no asset.', hi: 'इससे कोई संपत्ति नहीं बनती।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'apply',
                question: { en: 'Construction of a dam is…', hi: 'बाँध का निर्माण है…' },
                options: [
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय' },
                    { en: 'revenue expenditure', hi: 'राजस्व व्यय' },
                    { en: 'a revenue receipt', hi: 'राजस्व प्राप्ति' },
                    { en: 'a subsidy', hi: 'सब्सिडी' }
                ],
                correctIndex: 0,
                explain: { en: 'It creates an asset.', hi: 'इससे संपत्ति बनती है।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'apply',
                question: { en: 'Disinvestment of a PSU is a…', hi: 'किसी PSU का विनिवेश है…' },
                options: [
                    { en: 'capital receipt', hi: 'पूँजीगत प्राप्ति' },
                    { en: 'revenue receipt', hi: 'राजस्व प्राप्ति' },
                    { en: 'revenue expenditure', hi: 'राजस्व व्यय' },
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'It reduces the government\'s assets.', hi: 'इससे सरकार की संपत्ति घटती है।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'apply',
                question: { en: 'Customs duty is a…', hi: 'सीमा शुल्क है…' },
                options: [
                    { en: 'revenue receipt (indirect tax)', hi: 'राजस्व प्राप्ति (अप्रत्यक्ष कर)' },
                    { en: 'capital receipt', hi: 'पूँजीगत प्राप्ति' },
                    { en: 'direct tax', hi: 'प्रत्यक्ष कर' },
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'Customs duty is an indirect tax and so a revenue receipt.', hi: 'सीमा शुल्क अप्रत्यक्ष कर है, इसलिए राजस्व प्राप्ति।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'analyse',
                question: { en: 'Why is repayment of a loan\'s principal capital expenditure and not revenue expenditure?', hi: 'ऋण के मूलधन का चुकाना पूँजीगत व्यय क्यों है, राजस्व व्यय क्यों नहीं?' },
                options: [
                    { en: 'It reduces a liability', hi: 'इससे दायित्व घटता है' },
                    { en: 'It creates an asset', hi: 'इससे संपत्ति बनती है' },
                    { en: 'It is a tax', hi: 'यह एक कर है' },
                    { en: 'It is a grant', hi: 'यह एक अनुदान है' }
                ],
                correctIndex: 0,
                explain: { en: 'Revenue expenditure must not reduce a liability.', hi: 'राजस्व व्यय दायित्व नहीं घटाता।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            },
            {
                level: 'analyse',
                question: { en: 'Interest payments are revenue expenditure because…', hi: 'ब्याज भुगतान राजस्व व्यय है क्योंकि…' },
                options: [
                    { en: 'they create no asset and reduce no liability', hi: 'इनसे न संपत्ति बनती है न दायित्व घटता है' },
                    { en: 'they repay debt', hi: 'ये ऋण चुकाते हैं' },
                    { en: 'they build roads', hi: 'ये सड़कें बनाते हैं' },
                    { en: 'they are taxes', hi: 'ये कर हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Interest is the cost of using borrowed money; the principal is separate.', hi: 'ब्याज उधार धन के उपयोग की लागत है; मूलधन अलग है।' },
                syllabusId: 'XII-A-U4-RECEIPTS'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-budget-balance'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Fiscal deficit equals…', hi: 'राजकोषीय घाटा बराबर है…' },
                options: [
                    { en: 'non-interest spending + interest − receipts', hi: 'ब्याज-भिन्न व्यय + ब्याज − प्राप्तियाँ' },
                    { en: 'receipts − spending', hi: 'प्राप्तियाँ − व्यय' },
                    { en: 'debt ÷ GDP', hi: 'ऋण ÷ GDP' },
                    { en: 'taxes only', hi: 'केवल कर' }
                ],
                correctIndex: 0,
                explain: { en: 'It is what the government must borrow.', hi: 'यह वही है जो सरकार को उधार लेना पड़ता है।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'remember',
                question: { en: 'Debt next year equals…', hi: 'अगले वर्ष का ऋण बराबर है…' },
                options: [
                    { en: 'debt this year + fiscal deficit', hi: 'इस वर्ष का ऋण + राजकोषीय घाटा' },
                    { en: 'debt this year − fiscal deficit', hi: 'इस वर्ष का ऋण − राजकोषीय घाटा' },
                    { en: 'fiscal deficit only', hi: 'केवल राजकोषीय घाटा' },
                    { en: 'interest only', hi: 'केवल ब्याज' }
                ],
                correctIndex: 0,
                explain: { en: 'Borrowing adds to debt.', hi: 'उधार ऋण बढ़ाता है।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'understand',
                question: { en: 'Primary deficit equals…', hi: 'प्राथमिक घाटा बराबर है…' },
                options: [
                    { en: 'fiscal deficit − interest payments', hi: 'राजकोषीय घाटा − ब्याज भुगतान' },
                    { en: 'fiscal deficit + interest payments', hi: 'राजकोषीय घाटा + ब्याज भुगतान' },
                    { en: 'revenue deficit', hi: 'राजस्व घाटा' },
                    { en: 'capital expenditure', hi: 'पूँजीगत व्यय' }
                ],
                correctIndex: 0,
                explain: { en: 'It removes interest to show the deficit from this year\'s own choices.', hi: 'यह ब्याज हटाकर इस वर्ष के अपने निर्णयों से बना घाटा दिखाता है।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'understand',
                question: { en: 'If receipts exceed all expenditure including interest, the budget is in…', hi: 'यदि प्राप्तियाँ ब्याज सहित सभी व्यय से अधिक हैं, तो बजट है…' },
                options: [
                    { en: 'surplus', hi: 'आधिक्य' },
                    { en: 'deficit', hi: 'घाटे में' },
                    { en: 'balance', hi: 'संतुलन में' },
                    { en: 'default', hi: 'चूक में' }
                ],
                correctIndex: 0,
                explain: { en: 'No borrowing is needed.', hi: 'उधार की आवश्यकता नहीं।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'apply',
                question: { en: 'Receipts = 200, non-interest spending = 190, debt = 500, interest rate = 7%. Fiscal deficit is…', hi: 'प्राप्तियाँ = 200, ब्याज-भिन्न व्यय = 190, ऋण = 500, ब्याज दर = 7%। राजकोषीय घाटा है…' },
                options: [
                    { en: '25', hi: '25' },
                    { en: '−10', hi: '−10' },
                    { en: '35', hi: '35' },
                    { en: '0', hi: '0' }
                ],
                correctIndex: 0,
                explain: { en: 'Primary deficit = 190 − 200 = −10; interest = 35; fiscal deficit = 25.', hi: 'प्राथमिक घाटा = 190 − 200 = −10; ब्याज = 35; राजकोषीय घाटा = 25।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'apply',
                question: { en: 'With the same figures, debt after one year is…', hi: 'उन्हीं आँकड़ों के साथ एक वर्ष बाद ऋण है…' },
                options: [
                    { en: '525', hi: '525' },
                    { en: '490', hi: '490' },
                    { en: '535', hi: '535' },
                    { en: '500', hi: '500' }
                ],
                correctIndex: 0,
                explain: { en: '500 + 25 = 525.', hi: '500 + 25 = 525।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'apply',
                question: { en: 'Which change reduces the fiscal deficit?', hi: 'कौन-सा परिवर्तन राजकोषीय घाटा घटाता है?' },
                options: [
                    { en: 'Higher tax receipts', hi: 'ऊँची कर प्राप्तियाँ' },
                    { en: 'A higher interest rate', hi: 'ऊँची ब्याज दर' },
                    { en: 'More subsidies', hi: 'अधिक सब्सिडी' },
                    { en: 'More salaries', hi: 'अधिक वेतन' }
                ],
                correctIndex: 0,
                explain: { en: 'Higher receipts reduce the gap.', hi: 'ऊँची प्राप्तियाँ अंतर घटाती हैं।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'analyse',
                question: { en: 'With a primary deficit of zero and positive debt, debt…', hi: 'शून्य प्राथमिक घाटे और धनात्मक ऋण के साथ, ऋण…' },
                options: [
                    { en: 'still rises by the interest bill', hi: 'फिर भी ब्याज के बिल जितना बढ़ता है' },
                    { en: 'stays constant', hi: 'स्थिर रहता है' },
                    { en: 'falls', hi: 'घटता है' },
                    { en: 'becomes zero', hi: 'शून्य हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Fiscal deficit = interest.', hi: 'राजकोषीय घाटा = ब्याज।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'analyse',
                question: { en: 'To keep debt constant (ignoring GDP growth) the government needs…', hi: 'ऋण स्थिर रखने के लिए (GDP वृद्धि छोड़कर) सरकार को चाहिए…' },
                options: [
                    { en: 'a primary surplus equal to interest', hi: 'ब्याज के बराबर प्राथमिक आधिक्य' },
                    { en: 'a primary deficit equal to interest', hi: 'ब्याज के बराबर प्राथमिक घाटा' },
                    { en: 'zero receipts', hi: 'शून्य प्राप्तियाँ' },
                    { en: 'a revenue deficit', hi: 'राजस्व घाटा' }
                ],
                correctIndex: 0,
                explain: { en: 'Fiscal deficit must be zero.', hi: 'राजकोषीय घाटा शून्य होना चाहिए।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            },
            {
                level: 'analyse',
                question: { en: 'A rise in the interest rate on existing debt, with everything else unchanged, will…', hi: 'मौजूदा ऋण पर ब्याज दर बढ़ने से, बाकी सब समान रहने पर…' },
                options: [
                    { en: 'raise the fiscal deficit but not the primary deficit', hi: 'राजकोषीय घाटा बढ़ेगा, प्राथमिक नहीं' },
                    { en: 'raise both equally', hi: 'दोनों समान बढ़ेंगे' },
                    { en: 'raise only the primary deficit', hi: 'केवल प्राथमिक घाटा बढ़ेगा' },
                    { en: 'lower both', hi: 'दोनों घटेंगे' }
                ],
                correctIndex: 0,
                explain: { en: 'Primary deficit excludes interest.', hi: 'प्राथमिक घाटे में ब्याज शामिल नहीं।' },
                syllabusId: 'XII-A-U4-DEFICITS'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.fd1 !== 'number') return null;
                    const correct = Math.round(metrics.fd1 * 10) / 10;
                    const options = quizNumericOptions(correct, [Math.round(metrics.pd1 * 10) / 10, Math.round(state.rate / 100 * state.debt0 * 10) / 10, correct + 20], { round: 1 });
                    return {
                        question: { en: `Receipts = ${state.rec}, non-interest expenditure = ${state.exp}, debt = ${state.debt0}, interest rate = ${state.rate}%. What is the fiscal deficit (negative = surplus)?`, hi: `प्राप्तियाँ = ${state.rec}, ब्याज-भिन्न व्यय = ${state.exp}, ऋण = ${state.debt0}, ब्याज दर = ${state.rate}%। राजकोषीय घाटा क्या है (ऋणात्मक = आधिक्य)?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Fiscal deficit = ${state.exp} − ${state.rec} + ${state.rate}% × ${state.debt0} = ${correct}.`, hi: `राजकोषीय घाटा = ${state.exp} − ${state.rec} + ${state.rate}% × ${state.debt0} = ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['macro-bop-classify'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The balance of payments records…', hi: 'भुगतान संतुलन दर्ज करता है…' },
                options: [
                    { en: 'all economic transactions between residents of a country and the rest of the world in a year', hi: 'एक वर्ष में किसी देश के निवासियों और शेष विश्व के बीच सभी आर्थिक लेन-देन' },
                    { en: 'only the exports of a country', hi: 'केवल देश के निर्यात' },
                    { en: 'only the government\'s foreign loans', hi: 'केवल सरकार के विदेशी ऋण' },
                    { en: 'the budget of the government', hi: 'सरकार का बजट' }
                ],
                correctIndex: 0,
                explain: { en: 'The BoP covers every economic transaction with the rest of the world during the year.', hi: 'BoP वर्ष भर में शेष विश्व के साथ हर आर्थिक लेन-देन को दर्ज करता है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'remember',
                question: { en: 'Which of these belongs to the current account?', hi: 'इनमें से कौन चालू खाते का भाग है?' },
                options: [
                    { en: 'Exports and imports of goods and services', hi: 'वस्तुओं और सेवाओं का निर्यात और आयात' },
                    { en: 'Foreign direct investment', hi: 'प्रत्यक्ष विदेशी निवेश' },
                    { en: 'Portfolio investment', hi: 'पोर्टफ़ोलियो निवेश' },
                    { en: 'External commercial borrowing', hi: 'बाह्य वाणिज्यिक उधार' }
                ],
                correctIndex: 0,
                explain: { en: 'Trade in goods and services, income and transfers are current account items; investment and borrowing flows are capital account items.', hi: 'वस्तुओं-सेवाओं का व्यापार, आय और अंतरण चालू खाते की मदें हैं; निवेश और उधार के प्रवाह पूँजी खाते की मदें हैं।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'remember',
                question: { en: 'Which of these belongs to the capital account?', hi: 'इनमें से कौन पूँजी खाते का भाग है?' },
                options: [
                    { en: 'Foreign direct investment', hi: 'प्रत्यक्ष विदेशी निवेश' },
                    { en: 'Export of software', hi: 'सॉफ़्टवेयर का निर्यात' },
                    { en: 'Remittances from abroad', hi: 'विदेश से प्रेषित धन' },
                    { en: 'Import of crude oil', hi: 'कच्चे तेल का आयात' }
                ],
                correctIndex: 0,
                explain: { en: 'FDI is a capital flow.', hi: 'FDI पूँजी का प्रवाह है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'understand',
                question: { en: 'A transaction that brings foreign exchange into the country is recorded as a…', hi: 'जो लेन-देन देश में विदेशी मुद्रा लाता है वह दर्ज होता है एक…' },
                options: [
                    { en: 'credit (+)', hi: 'जमा (+)' },
                    { en: 'debit (−)', hi: 'नामे (−)' },
                    { en: 'capital outflow', hi: 'पूँजी बहिर्वाह' },
                    { en: 'transfer payment', hi: 'अंतरण भुगतान' }
                ],
                correctIndex: 0,
                explain: { en: 'Receipts of foreign exchange are credits; payments are debits.', hi: 'विदेशी मुद्रा की प्राप्तियाँ जमा हैं; भुगतान नामे।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'understand',
                question: { en: 'Visible items in the current account are…', hi: 'चालू खाते की दृश्य मदें हैं…' },
                options: [
                    { en: 'exports and imports of goods', hi: 'वस्तुओं के निर्यात और आयात' },
                    { en: 'exports and imports of services', hi: 'सेवाओं के निर्यात और आयात' },
                    { en: 'unilateral transfers', hi: 'एकपक्षीय अंतरण' },
                    { en: 'capital inflows', hi: 'पूँजी अंतर्वाह' }
                ],
                correctIndex: 0,
                explain: { en: 'Goods can be seen and checked; services and transfers are invisible items.', hi: 'वस्तुओं को देखा और जाँचा जा सकता है; सेवाएँ और अंतरण अदृश्य मदें हैं।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'apply',
                question: { en: 'Remittances sent by Indians working abroad to their families in India are recorded in the…', hi: 'विदेश में काम करने वाले भारतीयों द्वारा परिवारों को भेजा धन दर्ज होता है…' },
                options: [
                    { en: 'current account, as a credit', hi: 'चालू खाते में, जमा के रूप में' },
                    { en: 'capital account, as a credit', hi: 'पूँजी खाते में, जमा के रूप में' },
                    { en: 'current account, as a debit', hi: 'चालू खाते में, नामे के रूप में' },
                    { en: 'capital account, as a debit', hi: 'पूँजी खाते में, नामे के रूप में' }
                ],
                correctIndex: 0,
                explain: { en: 'Remittances are unilateral transfers: a current account credit.', hi: 'प्रेषित धन एकपक्षीय अंतरण है: चालू खाते का जमा।' },
                syllabusId: 'XII-A-U5-BOP',
                misconceptions: { 1: { en: 'Transfers that buy nothing in return are current account items, not capital flows.', hi: 'जिन अंतरणों के बदले कुछ नहीं मिलता वे चालू खाते की मदें हैं, पूँजी प्रवाह नहीं।' } }
            },
            {
                level: 'apply',
                question: { en: 'Interest paid by India to a foreign lender is recorded in the…', hi: 'भारत द्वारा विदेशी ऋणदाता को चुकाया ब्याज दर्ज होता है…' },
                options: [
                    { en: 'current account, as a debit', hi: 'चालू खाते में, नामे के रूप में' },
                    { en: 'capital account, as a debit', hi: 'पूँजी खाते में, नामे के रूप में' },
                    { en: 'current account, as a credit', hi: 'चालू खाते में, जमा के रूप में' },
                    { en: 'capital account, as a credit', hi: 'पूँजी खाते में, जमा के रूप में' }
                ],
                correctIndex: 0,
                explain: { en: 'Interest is investment income, a current account item; paying it sends foreign exchange out.', hi: 'ब्याज निवेश आय है, चालू खाते की मद; इसके भुगतान से विदेशी मुद्रा बाहर जाती है।' },
                syllabusId: 'XII-A-U5-BOP',
                misconceptions: { 1: { en: 'The loan is in the capital account, but the interest on it is investment income in the current account.', hi: 'ऋण पूँजी खाते में है, पर उसका ब्याज चालू खाते की निवेश आय है।' } }
            },
            {
                level: 'apply',
                question: { en: 'Balance of trade differs from the current account balance because it…', hi: 'व्यापार संतुलन चालू खाता शेष से इस प्रकार भिन्न है कि वह…' },
                options: [
                    { en: 'counts goods only', hi: 'केवल वस्तुएँ गिनता है' },
                    { en: 'counts capital flows too', hi: 'पूँजी प्रवाह भी गिनता है' },
                    { en: 'counts services only', hi: 'केवल सेवाएँ गिनता है' },
                    { en: 'is always zero', hi: 'सदा शून्य रहता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Balance of trade = exports − imports of goods; the current account also includes services, income and transfers.', hi: 'व्यापार संतुलन = वस्तुओं का निर्यात − आयात; चालू खाते में सेवाएँ, आय और अंतरण भी शामिल हैं।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'analyse',
                question: { en: 'Why is an Indian firm\'s purchase of a foreign company a capital account debit?', hi: 'भारतीय फ़र्म द्वारा विदेशी कंपनी की खरीद पूँजी खाते का नामे क्यों है?' },
                options: [
                    { en: 'It sends foreign exchange out to acquire a foreign asset', hi: 'यह विदेशी संपत्ति पाने के लिए विदेशी मुद्रा बाहर भेजती है' },
                    { en: 'It is a payment for imported goods', hi: 'यह आयातित वस्तुओं का भुगतान है' },
                    { en: 'It is a gift to a foreign government', hi: 'यह विदेशी सरकार को उपहार है' },
                    { en: 'It increases exports', hi: 'इससे निर्यात बढ़ते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Acquiring foreign assets is a capital outflow, recorded as a debit.', hi: 'विदेशी संपत्ति का अधिग्रहण पूँजी बहिर्वाह है, नामे के रूप में दर्ज।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'analyse',
                question: { en: 'What does the item \'errors and omissions\' do in the BoP?', hi: 'BoP में \'त्रुटियाँ और चूक\' मद क्या करती है?' },
                options: [
                    { en: 'It absorbs the statistical mismatch between recorded receipts and payments', hi: 'यह दर्ज प्राप्तियों और भुगतानों के बीच सांख्यिकीय अंतर को समाहित करती है' },
                    { en: 'It records illegal trade', hi: 'यह अवैध व्यापार दर्ज करती है' },
                    { en: 'It measures the trade deficit', hi: 'यह व्यापार घाटा मापती है' },
                    { en: 'It adds up to the current account', hi: 'यह चालू खाते का जोड़ है' }
                ],
                correctIndex: 0,
                explain: { en: 'Different data sources rarely match exactly, so a balancing item is needed.', hi: 'अलग-अलग आँकड़े स्रोत शायद ही ठीक मेल खाते हैं, इसलिए संतुलनकारी मद चाहिए।' },
                syllabusId: 'XII-A-U5-BOP'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['macro-bop-balance'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Balance of trade equals…', hi: 'व्यापार संतुलन बराबर है…' },
                options: [
                    { en: 'exports of goods − imports of goods', hi: 'वस्तुओं का निर्यात − वस्तुओं का आयात' },
                    { en: 'exports of goods + imports of goods', hi: 'वस्तुओं का निर्यात + वस्तुओं का आयात' },
                    { en: 'current account + capital account', hi: 'चालू खाता + पूँजी खाता' },
                    { en: 'exports of services − imports of services', hi: 'सेवाओं का निर्यात − सेवाओं का आयात' }
                ],
                correctIndex: 0,
                explain: { en: 'It looks only at visible trade in goods.', hi: 'यह केवल वस्तुओं के दृश्य व्यापार को देखता है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'remember',
                question: { en: 'Overall BoP balance equals…', hi: 'कुल BoP शेष बराबर है…' },
                options: [
                    { en: 'current account + capital account + errors and omissions', hi: 'चालू खाता + पूँजी खाता + त्रुटियाँ और चूक' },
                    { en: 'current account − capital account', hi: 'चालू खाता − पूँजी खाता' },
                    { en: 'exports − imports', hi: 'निर्यात − आयात' },
                    { en: 'capital account only', hi: 'केवल पूँजी खाता' }
                ],
                correctIndex: 0,
                explain: { en: 'The two accounts and the balancing item together decide the overall position.', hi: 'दोनों खाते और संतुलनकारी मद मिलकर कुल स्थिति तय करते हैं।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'understand',
                question: { en: 'A BoP surplus means that…', hi: 'BoP आधिक्य का अर्थ है कि…' },
                options: [
                    { en: 'foreign exchange coming in exceeds foreign exchange going out, so reserves rise', hi: 'आने वाली विदेशी मुद्रा जाने वाली से अधिक है, इसलिए भंडार बढ़ता है' },
                    { en: 'reserves fall', hi: 'भंडार घटता है' },
                    { en: 'imports exceed exports', hi: 'आयात निर्यात से अधिक है' },
                    { en: 'the government has a budget surplus', hi: 'सरकार का बजट आधिक्य में है' }
                ],
                correctIndex: 0,
                explain: { en: 'A surplus adds to the central bank\'s holdings of foreign exchange.', hi: 'आधिक्य केंद्रीय बैंक की विदेशी मुद्रा बढ़ाता है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'understand',
                question: { en: 'A trade deficit can sit beside a current account surplus when…', hi: 'व्यापार घाटे के साथ चालू खाता आधिक्य तब हो सकता है जब…' },
                options: [
                    { en: 'net services and transfers are larger than the trade deficit', hi: 'निवल सेवाएँ और अंतरण व्यापार घाटे से बड़े हों' },
                    { en: 'capital inflows are large', hi: 'पूँजी अंतर्वाह बड़ा हो' },
                    { en: 'imports of services are large', hi: 'सेवाओं का आयात बड़ा हो' },
                    { en: 'the BoP is balanced', hi: 'BoP संतुलित हो' }
                ],
                correctIndex: 0,
                explain: { en: 'The current account adds invisibles to the trade balance, so large software exports and remittances can outweigh a goods deficit.', hi: 'चालू खाता व्यापार संतुलन में अदृश्य मदें जोड़ता है, इसलिए बड़े सॉफ़्टवेयर निर्यात और प्रेषित धन वस्तु-घाटे से भारी पड़ सकते हैं।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'apply',
                question: { en: 'Exports of goods = 150, imports of goods = 230. The trade balance is…', hi: 'वस्तुओं का निर्यात = 150, आयात = 230। व्यापार संतुलन है…' },
                options: [
                    { en: '−80', hi: '−80' },
                    { en: '+80', hi: '+80' },
                    { en: '380', hi: '380' },
                    { en: '−230', hi: '−230' }
                ],
                correctIndex: 0,
                explain: { en: '150 − 230 = −80, a trade deficit.', hi: '150 − 230 = −80, व्यापार घाटा।' },
                syllabusId: 'XII-A-U5-BOP',
                misconceptions: { 1: { en: 'Sign reversed: when imports exceed exports the balance is negative.', hi: 'चिह्न उलटा है: आयात निर्यात से अधिक हो तो शेष ऋणात्मक है।' } }
            },
            {
                level: 'apply',
                question: { en: 'Trade balance = −80, net services = +50, net transfers = +25. The current account balance is…', hi: 'व्यापार संतुलन = −80, निवल सेवाएँ = +50, निवल अंतरण = +25। चालू खाता शेष है…' },
                options: [
                    { en: '−5', hi: '−5' },
                    { en: '+5', hi: '+5' },
                    { en: '−80', hi: '−80' },
                    { en: '+75', hi: '+75' }
                ],
                correctIndex: 0,
                explain: { en: '−80 + 50 + 25 = −5.', hi: '−80 + 50 + 25 = −5।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'apply',
                question: { en: 'Current account = −5, capital account = +30, errors and omissions = 0. The overall BoP is…', hi: 'चालू खाता = −5, पूँजी खाता = +30, त्रुटियाँ और चूक = 0। कुल BoP है…' },
                options: [
                    { en: '+25 (surplus)', hi: '+25 (आधिक्य)' },
                    { en: '−25 (deficit)', hi: '−25 (घाटा)' },
                    { en: '+35 (surplus)', hi: '+35 (आधिक्य)' },
                    { en: '0 (balanced)', hi: '0 (संतुलित)' }
                ],
                correctIndex: 0,
                explain: { en: '−5 + 30 + 0 = +25, so reserves rise by 25.', hi: '−5 + 30 + 0 = +25, इसलिए भंडार 25 बढ़ता है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'apply',
                question: { en: 'The overall BoP is −40. What happens to the central bank\'s forex reserves?', hi: 'कुल BoP −40 है। केंद्रीय बैंक के विदेशी मुद्रा भंडार का क्या होता है?' },
                options: [
                    { en: 'They fall by 40', hi: 'वे 40 घटते हैं' },
                    { en: 'They rise by 40', hi: 'वे 40 बढ़ते हैं' },
                    { en: 'They do not change', hi: 'वे नहीं बदलते' },
                    { en: 'They double', hi: 'वे दोगुने हो जाते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'A BoP deficit is financed from reserves (or by borrowing).', hi: 'BoP घाटे का वित्तपोषण भंडार से (या उधार से) होता है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'analyse',
                question: { en: 'A country has a large current account deficit but a BoP surplus. What must be true?', hi: 'एक देश का चालू खाता घाटा बड़ा है पर BoP में आधिक्य है। क्या सत्य होना चाहिए?' },
                options: [
                    { en: 'Net capital inflow is larger than the current account deficit', hi: 'निवल पूँजी अंतर्वाह चालू खाता घाटे से बड़ा है' },
                    { en: 'Exports are larger than imports', hi: 'निर्यात आयात से बड़े हैं' },
                    { en: 'Errors and omissions are zero', hi: 'त्रुटियाँ और चूक शून्य हैं' },
                    { en: 'Reserves must have fallen', hi: 'भंडार अवश्य घटा होगा' }
                ],
                correctIndex: 0,
                explain: { en: 'Overall = current + capital + errors; a positive total with a negative current account requires a bigger positive capital account.', hi: 'कुल = चालू + पूँजी + त्रुटियाँ; ऋणात्मक चालू खाते के साथ धनात्मक योग के लिए पूँजी खाते का और बड़ा धनात्मक होना ज़रूरी है।' },
                syllabusId: 'XII-A-U5-BOP'
            },
            {
                level: 'analyse',
                question: { en: 'Why is a current account deficit financed by capital inflows not necessarily safe?', hi: 'पूँजी अंतर्वाह से वित्तपोषित चालू खाता घाटा आवश्यक रूप से सुरक्षित क्यों नहीं?' },
                options: [
                    { en: 'Capital inflows can reverse suddenly, leaving the deficit uncovered', hi: 'पूँजी अंतर्वाह अचानक पलट सकते हैं, जिससे घाटा बिना वित्तपोषण रह जाता है' },
                    { en: 'Capital inflows are illegal', hi: 'पूँजी अंतर्वाह अवैध हैं' },
                    { en: 'Imports always fall when capital comes in', hi: 'पूँजी आने पर आयात सदा घटते हैं' },
                    { en: 'Deficits never matter', hi: 'घाटे कभी मायने नहीं रखते' }
                ],
                correctIndex: 0,
                explain: { en: 'If inflows stop, the BoP turns to deficit and reserves or the exchange rate must absorb the gap.', hi: 'यदि अंतर्वाह रुक जाए तो BoP घाटे में बदल जाता है और अंतर को भंडार या विनिमय दर को सोखना पड़ता है।' },
                syllabusId: 'XII-A-U5-BOP'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.ca !== 'number') return null;
                    const correct = metrics.ca;
                    const dl = (x) => x - correct;
                    const options = quizNumericOptions(correct, [dl(metrics.bot) || 15, dl(metrics.ka) || -15, dl(metrics.bop) || 25], { round: 0 });
                    return {
                        question: { en: `Exports of goods = ${state.xg}, imports of goods = ${state.mg}, services receipts = ${state.xs}, services payments = ${state.ms}, net transfers = ${state.tr} (all $ billion). What is the current account balance?`, hi: `वस्तुओं का निर्यात = ${state.xg}, आयात = ${state.mg}, सेवाओं की प्राप्तियाँ = ${state.xs}, सेवाओं के भुगतान = ${state.ms}, निवल अंतरण = ${state.tr} (सब $ अरब)। चालू खाता शेष क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Current account = (${state.xg} − ${state.mg}) + (${state.xs} − ${state.ms}) + ${state.tr} = ${correct}.`, hi: `चालू खाता = (${state.xg} − ${state.mg}) + (${state.xs} − ${state.ms}) + ${state.tr} = ${correct}।` }
                    };
                }
            },
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.bop !== 'number') return null;
                    const correct = metrics.bop;
                    const options = quizNumericOptions(correct, [metrics.ca - correct || 10, -2 * correct || -10, 20], { round: 0 });
                    return {
                        question: { en: `The current account balance is ${metrics.ca}, the capital account balance is ${state.ka} and errors and omissions are ${state.eo} ($ billion). What is the overall BoP balance (negative = deficit)?`, hi: `चालू खाता शेष ${metrics.ca}, पूँजी खाता शेष ${state.ka} और त्रुटियाँ व चूक ${state.eo} ($ अरब) हैं। कुल BoP शेष क्या है (ऋणात्मक = घाटा)?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Overall BoP = ${metrics.ca} + ${state.ka} + ${state.eo} = ${correct}.`, hi: `कुल BoP = ${metrics.ca} + ${state.ka} + ${state.eo} = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-exrate-regimes'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Under a flexible exchange rate the rate is set by…', hi: 'लचीली विनिमय दर में दर तय होती है…' },
                options: [
                    { en: 'demand and supply of foreign exchange', hi: 'विदेशी मुद्रा की माँग और पूर्ति से' },
                    { en: 'the central bank\'s order', hi: 'केंद्रीय बैंक के आदेश से' },
                    { en: 'the IMF', hi: 'IMF द्वारा' },
                    { en: 'the budget', hi: 'बजट द्वारा' }
                ],
                correctIndex: 0,
                explain: { en: 'With no intervention, the market sets the rate.', hi: 'दख़ल न होने पर बाज़ार दर तय करता है।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'remember',
                question: { en: 'Under a fixed exchange rate, if demand for dollars exceeds supply at the official rate, the central bank…', hi: 'स्थिर विनिमय दर में आधिकारिक दर पर डॉलर की माँग पूर्ति से अधिक हो तो केंद्रीय बैंक…' },
                options: [
                    { en: 'sells dollars from its reserves', hi: 'अपने भंडार से डॉलर बेचता है' },
                    { en: 'buys dollars', hi: 'डॉलर खरीदता है' },
                    { en: 'lets the rate rise', hi: 'दर को बढ़ने देता है' },
                    { en: 'does nothing', hi: 'कुछ नहीं करता' }
                ],
                correctIndex: 0,
                explain: { en: 'It supplies the missing dollars to hold the rate.', hi: 'दर बनाए रखने के लिए वह कम पड़ रहे डॉलर देता है।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'understand',
                question: { en: 'Which system uses the most reserves when demand for dollars rises?', hi: 'डॉलर की माँग बढ़ने पर किस प्रणाली में सबसे अधिक भंडार लगता है?' },
                options: [
                    { en: 'Fixed', hi: 'स्थिर' },
                    { en: 'Flexible', hi: 'लचीली' },
                    { en: 'None — all use the same', hi: 'कोई नहीं — सब बराबर लगाती हैं' },
                    { en: 'Managed floating always', hi: 'प्रबंधित प्लवमान सदा' }
                ],
                correctIndex: 0,
                explain: { en: 'Fixed holds the rate entirely by intervention; flexible uses none; managed uses part.', hi: 'स्थिर प्रणाली दर पूरी तरह दख़ल से रखती है; लचीली कुछ नहीं लगाती; प्रबंधित कुछ।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'understand',
                question: { en: 'Under a flexible system, reserves do not change in this model because…', hi: 'इस मॉडल में लचीली प्रणाली में भंडार नहीं बदलता क्योंकि…' },
                options: [
                    { en: 'the rate adjusts until demand equals supply', hi: 'दर तब तक बदलती है जब तक माँग = पूर्ति' },
                    { en: 'the central bank hides the change', hi: 'केंद्रीय बैंक बदलाव छिपाता है' },
                    { en: 'there is no demand for dollars', hi: 'डॉलर की कोई माँग नहीं' },
                    { en: 'exports are zero', hi: 'निर्यात शून्य हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'At the market-clearing rate Qd = Qs, so there is nothing left for the central bank to buy or sell.', hi: 'बाज़ार-संतुलन दर पर Qd = Qs, इसलिए केंद्रीय बैंक के खरीदने-बेचने को कुछ नहीं बचता।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'apply',
                question: { en: 'Demand for dollars Qd = (90 − R) ÷ 0.5 and supply Qs = (R − 40) ÷ 0.5. The market-clearing rate is…', hi: 'डॉलर की माँग Qd = (90 − R) ÷ 0.5 और पूर्ति Qs = (R − 40) ÷ 0.5। बाज़ार-संतुलन दर है…' },
                options: [
                    { en: '₹65', hi: '₹65' },
                    { en: '₹50', hi: '₹50' },
                    { en: '₹90', hi: '₹90' },
                    { en: '₹40', hi: '₹40' }
                ],
                correctIndex: 0,
                explain: { en: 'Qd = Qs ⇒ 90 − R = R − 40 ⇒ R = 65.', hi: 'Qd = Qs ⇒ 90 − R = R − 40 ⇒ R = 65।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'apply',
                question: { en: 'Same market, a shock raises the demand intercept to 100. The new market-clearing rate is…', hi: 'वही बाज़ार, झटके से माँग का अंतःखंड 100 हो जाता है। नई बाज़ार-संतुलन दर है…' },
                options: [
                    { en: '₹70', hi: '₹70' },
                    { en: '₹65', hi: '₹65' },
                    { en: '₹100', hi: '₹100' },
                    { en: '₹60', hi: '₹60' }
                ],
                correctIndex: 0,
                explain: { en: '(100 + 40) ÷ 2 = 70: the rupee depreciates.', hi: '(100 + 40) ÷ 2 = 70: रुपये का मूल्यह्रास।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'apply',
                question: { en: 'The rate is fixed at ₹65 and the demand intercept becomes 100. At ₹65 the demand for dollars is 70 and the supply is 50. Reserves change by…', hi: 'दर ₹65 पर स्थिर है और माँग का अंतःखंड 100 हो जाता है। ₹65 पर डॉलर की माँग 70 और पूर्ति 50 है। भंडार में परिवर्तन है…' },
                options: [
                    { en: '−20', hi: '−20' },
                    { en: '+20', hi: '+20' },
                    { en: '0', hi: '0' },
                    { en: '−70', hi: '−70' }
                ],
                correctIndex: 0,
                explain: { en: 'Reserves change = supply − demand = 50 − 70 = −20: the central bank sells 20 dollars.', hi: 'भंडार में परिवर्तन = पूर्ति − माँग = 50 − 70 = −20: केंद्रीय बैंक 20 डॉलर बेचता है।' },
                syllabusId: 'XII-A-U5-EXRATE',
                misconceptions: { 1: { en: 'The sign is reversed: excess demand means the central bank sells, so reserves fall.', hi: 'चिह्न उलटा है: अधिक माँग में केंद्रीय बैंक बेचता है, इसलिए भंडार घटता है।' } }
            },
            {
                level: 'apply',
                question: { en: 'Managed floating with official rate ₹65, band ±3, and a market-clearing rate of ₹70. The rate in force is…', hi: 'प्रबंधित प्लवमान, आधिकारिक दर ₹65, पट्टी ±3, बाज़ार-संतुलन दर ₹70। प्रचलित दर है…' },
                options: [
                    { en: '₹68', hi: '₹68' },
                    { en: '₹70', hi: '₹70' },
                    { en: '₹65', hi: '₹65' },
                    { en: '₹62', hi: '₹62' }
                ],
                correctIndex: 0,
                explain: { en: 'The market rate is outside the band, so the rate is held at the top edge: 65 + 3 = 68.', hi: 'बाज़ार दर पट्टी से बाहर है, इसलिए दर ऊपरी किनारे पर रखी जाती है: 65 + 3 = 68।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'analyse',
                question: { en: 'Why is the weak point of a fixed exchange rate the size of reserves?', hi: 'स्थिर विनिमय दर की कमज़ोर कड़ी भंडार का आकार क्यों है?' },
                options: [
                    { en: 'Defending the rate against excess demand uses up reserves, which are limited', hi: 'अधिक माँग के विरुद्ध दर की रक्षा भंडार खर्च करती है, जो सीमित हैं' },
                    { en: 'Reserves are illegal to hold', hi: 'भंडार रखना अवैध है' },
                    { en: 'Reserves raise the rate automatically', hi: 'भंडार दर को अपने-आप बढ़ा देते हैं' },
                    { en: 'Reserves are the same as the budget', hi: 'भंडार और बजट एक ही हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'If reserves run out, the peg cannot be defended and must be devalued.', hi: 'भंडार चुक जाएँ तो खूँटे की रक्षा नहीं हो सकती और अवमूल्यन करना पड़ता है।' },
                syllabusId: 'XII-A-U5-EXRATE'
            },
            {
                level: 'analyse',
                question: { en: 'Why does managed floating use fewer reserves than a fixed rate for the same shock?', hi: 'उसी झटके पर प्रबंधित प्लवमान स्थिर दर से कम भंडार क्यों लगाता है?' },
                options: [
                    { en: 'The rate is allowed to move partly, so less excess demand has to be met', hi: 'दर को आंशिक रूप से चलने दिया जाता है, इसलिए कम अधिक माँग पूरी करनी पड़ती है' },
                    { en: 'Because the central bank prints dollars', hi: 'क्योंकि केंद्रीय बैंक डॉलर छापता है' },
                    { en: 'Because demand for dollars disappears', hi: 'क्योंकि डॉलर की माँग समाप्त हो जाती है' },
                    { en: 'Because the band is a tax', hi: 'क्योंकि पट्टी एक कर है' }
                ],
                correctIndex: 0,
                explain: { en: 'The nearer the rate in force is to the market-clearing rate, the smaller the gap between demand and supply.', hi: 'प्रचलित दर बाज़ार-संतुलन दर के जितनी निकट होती है, माँग और पूर्ति का अंतर उतना छोटा होता है।' },
                syllabusId: 'XII-A-U5-EXRATE'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.pStar !== 'number') return null;
                    const correct = Math.round(metrics.pStar * 10) / 10;
                    const options = quizNumericOptions(correct, [-10, 5, 15], { round: 1 });
                    return {
                        question: { en: `Demand for dollars is Qd = (${90 + state.shock} − R) ÷ 0.5 and supply is Qs = (R − 40) ÷ 0.5. What is the market-clearing exchange rate (₹ per $)?`, hi: `डॉलर की माँग Qd = (${90 + state.shock} − R) ÷ 0.5 और पूर्ति Qs = (R − 40) ÷ 0.5 है। बाज़ार-संतुलन विनिमय दर (₹ प्रति $) क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Qd = Qs ⇒ ${90 + state.shock} − R = R − 40 ⇒ R = ${correct}.`, hi: `Qd = Qs ⇒ ${90 + state.shock} − R = R − 40 ⇒ R = ${correct}।` }
                    };
                }
            },
            {
                level: 'apply',
                build(state, metrics) {
                    if (state.regime !== 'fixed' || !metrics || typeof metrics.reserves !== 'number') return null;
                    const correct = Math.round(metrics.reserves);
                    const options = quizNumericOptions(correct, [-correct * 2 || 10, 10, -10], { round: 0 });
                    return {
                        question: { en: `The rate is fixed at ₹${state.peg} per dollar and the demand intercept is ${90 + state.shock} (supply: Qs = (R − 40) ÷ 0.5). By how many million dollars do the central bank's reserves change (negative = fall)?`, hi: `दर ₹${state.peg} प्रति डॉलर पर स्थिर है और माँग का अंतःखंड ${90 + state.shock} है (पूर्ति: Qs = (R − 40) ÷ 0.5)। केंद्रीय बैंक के भंडार में कितने मिलियन डॉलर का परिवर्तन होता है (ऋणात्मक = कमी)?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Reserves change = Qs − Qd at ₹${state.peg} = ${correct}.`, hi: `भंडार में परिवर्तन = ₹${state.peg} पर Qs − Qd = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['macro-exrate-evaluation'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A fixed exchange rate is…', hi: 'स्थिर विनिमय दर है…' },
                options: [
                    { en: 'set officially and defended by the central bank', hi: 'आधिकारिक रूप से तय और केंद्रीय बैंक द्वारा रक्षित' },
                    { en: 'set by demand and supply alone', hi: 'केवल माँग और पूर्ति से तय' },
                    { en: 'always zero', hi: 'सदा शून्य' },
                    { en: 'set by importers', hi: 'आयातकों द्वारा तय' }
                ],
                correctIndex: 0,
                explain: { en: 'The authorities choose the rate and buy or sell foreign exchange to hold it.', hi: 'अधिकारी दर चुनते हैं और उसे बनाए रखने को विदेशी मुद्रा खरीदते-बेचते हैं।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'remember',
                question: { en: 'Devaluation means…', hi: 'अवमूल्यन का अर्थ है…' },
                options: [
                    { en: 'an official reduction in the value of the currency under a fixed rate', hi: 'स्थिर दर में मुद्रा के मूल्य में आधिकारिक कमी' },
                    { en: 'a market-driven fall in the currency\'s value', hi: 'मुद्रा के मूल्य में बाज़ार से गिरावट' },
                    { en: 'a rise in the currency\'s value', hi: 'मुद्रा के मूल्य में वृद्धि' },
                    { en: 'an increase in exports', hi: 'निर्यात में वृद्धि' }
                ],
                correctIndex: 0,
                explain: { en: 'Devaluation is a policy decision.', hi: 'अवमूल्यन एक नीतिगत निर्णय है।' },
                syllabusId: 'XII-A-U5-EVALUATION',
                misconceptions: { 1: { en: 'A market-driven fall is depreciation, not devaluation.', hi: 'बाज़ार से गिरावट मूल्यह्रास है, अवमूल्यन नहीं।' } }
            },
            {
                level: 'understand',
                question: { en: 'Managed floating combines…', hi: 'प्रबंधित प्लवमान जोड़ता है…' },
                options: [
                    { en: 'market determination with occasional official intervention', hi: 'बाज़ार निर्धारण और कभी-कभार आधिकारिक दख़ल' },
                    { en: 'a permanent peg with price controls', hi: 'स्थायी खूँटे के साथ कीमत नियंत्रण' },
                    { en: 'no market and no central bank', hi: 'न बाज़ार न केंद्रीय बैंक' },
                    { en: 'only fixed rates', hi: 'केवल स्थिर दरें' }
                ],
                correctIndex: 0,
                explain: { en: 'It lies between the fixed and flexible systems.', hi: 'यह स्थिर और लचीली प्रणालियों के बीच है।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'understand',
                question: { en: 'A merit of a flexible exchange rate is that…', hi: 'लचीली विनिमय दर का गुण है कि…' },
                options: [
                    { en: 'a BoP deficit tends to correct itself through depreciation', hi: 'BoP घाटा मूल्यह्रास से स्वयं सुधरने लगता है' },
                    { en: 'traders know the future rate exactly', hi: 'व्यापारियों को भावी दर ठीक पता होती है' },
                    { en: 'it needs a huge reserve', hi: 'इसे बड़ा भंडार चाहिए' },
                    { en: 'it stops all imports', hi: 'यह सारे आयात रोक देती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Depreciation makes exports cheaper and imports dearer, which narrows the deficit.', hi: 'मूल्यह्रास निर्यात सस्ते और आयात महँगे बनाता है, जिससे घाटा घटता है।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'understand',
                question: { en: 'A demerit of a flexible exchange rate is that…', hi: 'लचीली विनिमय दर का दोष है कि…' },
                options: [
                    { en: 'it can be volatile and encourage speculation', hi: 'यह अस्थिर हो सकती है और सट्टेबाज़ी को बढ़ावा दे सकती है' },
                    { en: 'it needs large reserves', hi: 'इसके लिए बड़े भंडार चाहिए' },
                    { en: 'it is fixed by law', hi: 'यह क़ानून से तय होती है' },
                    { en: 'it prevents trade', hi: 'यह व्यापार रोकती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Uncertainty about future rates makes trade and investment decisions harder.', hi: 'भावी दरों की अनिश्चितता व्यापार और निवेश के निर्णय कठिन बनाती है।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'understand',
                question: { en: 'A merit of a fixed exchange rate is that…', hi: 'स्थिर विनिमय दर का गुण है कि…' },
                options: [
                    { en: 'it gives certainty to traders and investors', hi: 'यह व्यापारियों और निवेशकों को निश्चितता देती है' },
                    { en: 'it corrects the BoP automatically', hi: 'यह BoP को अपने-आप ठीक करती है' },
                    { en: 'it needs no reserves', hi: 'इसे भंडार की ज़रूरत नहीं' },
                    { en: 'it is set by the market', hi: 'यह बाज़ार से तय होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Predictable rates reduce risk.', hi: 'पूर्वानुमेय दरें जोखिम घटाती हैं।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'apply',
                question: { en: 'The government officially lowers the rupee price of the dollar under a fixed system. This is…', hi: 'स्थिर प्रणाली में सरकार आधिकारिक रूप से डॉलर का रुपया-मूल्य घटाती है। यह है…' },
                options: [
                    { en: 'revaluation', hi: 'पुनर्मूल्यन' },
                    { en: 'devaluation', hi: 'अवमूल्यन' },
                    { en: 'depreciation', hi: 'मूल्यह्रास' },
                    { en: 'appreciation', hi: 'मूल्यवृद्धि' }
                ],
                correctIndex: 0,
                explain: { en: 'An official rise in the value of the currency is revaluation.', hi: 'मुद्रा के मूल्य में आधिकारिक वृद्धि पुनर्मूल्यन है।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'apply',
                question: { en: 'Under a flexible system the demand for dollars rises and the rupee price of a dollar goes up by market forces. The rupee has…', hi: 'लचीली प्रणाली में डॉलर की माँग बढ़ती है और बाज़ार शक्तियों से डॉलर का रुपया-मूल्य बढ़ता है। रुपये का…' },
                options: [
                    { en: 'depreciated', hi: 'मूल्यह्रास हुआ है' },
                    { en: 'appreciated', hi: 'मूल्यवृद्धि हुई है' },
                    { en: 'been devalued', hi: 'अवमूल्यन हुआ है' },
                    { en: 'been revalued', hi: 'पुनर्मूल्यन हुआ है' }
                ],
                correctIndex: 0,
                explain: { en: 'A market-driven fall in the rupee\'s value is depreciation.', hi: 'रुपये के मूल्य में बाज़ार से गिरावट मूल्यह्रास है।' },
                syllabusId: 'XII-A-U5-EVALUATION',
                misconceptions: { 2: { en: 'Devaluation is an official act under a fixed rate, not a market outcome.', hi: 'अवमूल्यन स्थिर दर में आधिकारिक कृत्य है, बाज़ार का परिणाम नहीं।' } }
            },
            {
                level: 'analyse',
                question: { en: 'Why can a fixed exchange rate be attacked by speculators?', hi: 'स्थिर विनिमय दर पर सट्टेबाज़ हमला क्यों कर सकते हैं?' },
                options: [
                    { en: 'If they expect devaluation they sell the currency, draining reserves', hi: 'यदि उन्हें अवमूल्यन की आशंका हो तो वे मुद्रा बेचते हैं, जिससे भंडार खाली होता है' },
                    { en: 'Because the rate is secret', hi: 'क्योंकि दर गुप्त है' },
                    { en: 'Because reserves are unlimited', hi: 'क्योंकि भंडार असीमित हैं' },
                    { en: 'Because exports are fixed', hi: 'क्योंकि निर्यात तय हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Expecting the peg to break makes defending it costly.', hi: 'खूँटा टूटने की अपेक्षा उसकी रक्षा महँगी बना देती है।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            },
            {
                level: 'analyse',
                question: { en: 'Why does depreciation help correct a BoP deficit?', hi: 'मूल्यह्रास BoP घाटा सुधारने में सहायक क्यों है?' },
                options: [
                    { en: 'Exports become cheaper abroad and imports dearer at home', hi: 'निर्यात विदेश में सस्ते और आयात देश में महँगे हो जाते हैं' },
                    { en: 'Exports become dearer and imports cheaper', hi: 'निर्यात महँगे और आयात सस्ते हो जाते हैं' },
                    { en: 'It raises reserves directly', hi: 'यह सीधे भंडार बढ़ाता है' },
                    { en: 'It reduces domestic prices to zero', hi: 'यह घरेलू कीमतें शून्य कर देता है' }
                ],
                correctIndex: 0,
                explain: { en: 'A cheaper currency raises exports and cuts imports, narrowing the gap.', hi: 'सस्ती मुद्रा निर्यात बढ़ाती और आयात घटाती है, जिससे अंतर घटता है।' },
                syllabusId: 'XII-A-U5-EVALUATION'
            }
        ],
        applyTemplates: []
    };
}
