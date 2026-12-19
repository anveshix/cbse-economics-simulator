// Quiz banks for the 6 sims defined in js/simulations_class11_micro.js.
// See js/quiz-engine.js's header for the QUIZ_BANK data contract.

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['micro-ppf'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A point INSIDE the Production Possibility Frontier represents…', hi: 'उत्पादन संभावना सीमा (PPF) के अंदर एक बिंदु क्या दर्शाता है…' },
                options: [
                    { en: 'An inefficient use of resources (unemployed/underused)', hi: 'संसाधनों का अकुशल उपयोग (बेरोज़गार/कम उपयोग)' },
                    { en: 'The most efficient point possible', hi: 'सबसे कुशल संभव बिंदु' },
                    { en: 'An unattainable combination', hi: 'एक अप्राप्य संयोजन' },
                    { en: 'A point where more X can be had only by giving up some Y', hi: 'एक बिंदु जहाँ अधिक X केवल कुछ Y छोड़कर ही मिल सकता है' }
                ],
                correctIndex: 0,
                explain: { en: 'A point inside the frontier means resources are unemployed or badly allocated — the economy could produce more of both goods.', hi: 'सीमा के अंदर एक बिंदु का अर्थ है संसाधन बेरोज़गार हैं या ख़राब ढंग से आबंटित हैं — अर्थव्यवस्था दोनों वस्तुओं का अधिक उत्पादन कर सकती है।' },
                syllabusId: 'XI-B-U4-PPF-OC',
                // Classic mix-up: INSIDE (has the resources, just wasting
                // them — inefficient) vs OUTSIDE (doesn't have enough
                // resources yet — unattainable) get swapped constantly.
                misconceptions: {
                    2: { en: '"Unattainable" describes a point OUTSIDE the frontier — where the economy doesn\'t have enough resources/technology to produce that combination at all. A point INSIDE is the opposite problem: the resources exist, they\'re just unemployed or misallocated.', hi: '"अप्राप्य" सीमा के बाहर के बिंदु का वर्णन करता है — जहाँ अर्थव्यवस्था के पास वह संयोजन उत्पादित करने के लिए पर्याप्त संसाधन/प्रौद्योगिकी बिल्कुल नहीं है। सीमा के अंदर का बिंदु इसका उल्टा है: संसाधन मौजूद हैं, बस वे बेरोज़गार हैं या ग़लत ढंग से आबंटित हैं।' }
                }
            },
            {
                level: 'understand',
                question: { en: 'The Law of Increasing Opportunity Cost explains why the PPF is…', hi: 'बढ़ती अवसर लागत नियम यह बताता है कि PPF क्यों है…' },
                options: [
                    { en: 'Concave to the origin (bows outward)', hi: 'मूल बिंदु की ओर अवतल (बाहर की ओर मुड़ा हुआ)' },
                    { en: 'A straight line', hi: 'एक सीधी रेखा' },
                    { en: 'Convex to the origin', hi: 'मूल बिंदु की ओर उत्तल' },
                    { en: 'Always vertical', hi: 'हमेशा ऊर्ध्वाधर' }
                ],
                correctIndex: 0,
                explain: { en: 'Resources aren\'t equally suited to producing both goods — shifting more toward one good costs progressively more of the other, curving the PPF outward.', hi: 'संसाधन दोनों वस्तुओं के उत्पादन के लिए समान रूप से उपयुक्त नहीं होते — एक वस्तु की ओर अधिक शिफ्ट करने पर दूसरी वस्तु की लागत क्रमशः बढ़ती जाती है, जिससे PPF बाहर की ओर मुड़ता है।' },
                syllabusId: 'XI-B-U4-PPF-OC'
            },
            {
                level: 'analyse',
                question: { en: 'The three Central Problems every economy must answer are…', hi: 'हर अर्थव्यवस्था को हल करने वाली तीन केंद्रीय समस्याएँ हैं…' },
                options: [
                    { en: 'What to produce, How to produce, For whom to produce', hi: 'क्या उत्पादन करें, कैसे उत्पादन करें, किसके लिए उत्पादन करें' },
                    { en: 'Where to produce, When to produce, Who regulates it', hi: 'कहाँ उत्पादन करें, कब उत्पादन करें, इसे कौन नियंत्रित करता है' },
                    { en: 'Import, Export, Tax', hi: 'आयात, निर्यात, कर' },
                    { en: 'Supply, Demand, Price', hi: 'आपूर्ति, माँग, कीमत' }
                ],
                correctIndex: 0,
                explain: { en: 'Because resources are scarce relative to wants, every economy must decide What, How, and For Whom to produce.', hi: 'चूँकि संसाधन इच्छाओं की तुलना में दुर्लभ हैं, हर अर्थव्यवस्था को तय करना होता है कि क्या, कैसे, और किसके लिए उत्पादन करें।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'evaluate',
                question: { en: 'A country discovers new technology that only improves production of Good X, not Good Y. How does the PPF change?', hi: 'एक देश एक नई तकनीक खोजता है जो केवल वस्तु X के उत्पादन में सुधार करती है, वस्तु Y में नहीं। PPF कैसे बदलता है?' },
                options: [
                    { en: 'It shifts outward on the X-axis side, but not the Y-axis side (an asymmetric shift)', hi: 'यह X-अक्ष की ओर बाहर की ओर शिफ्ट होता है, पर Y-अक्ष की ओर नहीं (एक असममित शिफ्ट)' },
                    { en: 'It shrinks uniformly', hi: 'यह समान रूप से सिकुड़ता है' },
                    { en: 'It becomes a straight line', hi: 'यह एक सीधी रेखा बन जाता है' },
                    { en: 'Nothing changes', hi: 'कुछ नहीं बदलता' }
                ],
                correctIndex: 0,
                explain: { en: 'Technology specific to one good expands the maximum attainable output of just that good, pulling the frontier outward unevenly rather than uniformly.', hi: 'एक वस्तु के लिए विशिष्ट तकनीक केवल उस वस्तु के अधिकतम प्राप्य उत्पादन का विस्तार करती है, जिससे सीमा असमान रूप से बाहर की ओर खिंचती है, समान रूप से नहीं।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    // x above C is capped by the model, so 2×x/C would print false arithmetic.
                    // The question itself puts the point on the frontier, and
                    // metrics.mrt is the frontier MRT at X whatever the Point
                    // Type control says, so any Point Type works. (Requiring
                    // 'on' as well left so few usable random states that the
                    // quiz sometimes came out one question short.)
                    if (!metrics || typeof metrics.mrt !== 'number' || state.x > state.resources) return null;
                    const correct = Math.round(metrics.mrt * 100) / 100;
                    const options = quizNumericOptions(correct, [0.4, -0.4, 0.8], { round: 2 });
                    return {
                        question: { en: `On the Frontier, with Resources & Technology (C)=${state.resources} and Output of Good X=${state.x}, what is the Opportunity Cost of one more unit of X (in terms of Y)?`, hi: `सीमा पर, संसाधन व तकनीक (C)=${state.resources} और वस्तु X का उत्पादन=${state.x} के साथ, X की एक और इकाई की अवसर लागत (Y के संदर्भ में) क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Opportunity Cost = MRT = 2X/C = 2×${state.x}/${state.resources} = ${correct}.`, hi: `अवसर लागत = MRT = 2X/C = 2×${state.x}/${state.resources} = ${correct}।` }
                    };
                }
            },
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.Yfrontier !== 'number') return null;
                    const C = state.resources, X = Math.min(state.x, C); // the model caps X at C
                    const correct = Math.round(metrics.Yfrontier * 10) / 10;
                    const options = quizNumericOptions(correct, correct >= 4 ? [2, -2, 4] : [2, 4, 6], { round: 1, suffix: ' units' });
                    return {
                        question: { en: `The PPF is Y = C − X²/C with Resources & Technology (C)=${C}. If the economy makes ${X} units of Good X, what is the MOST Good Y it can make?`, hi: `PPF है Y = C − X²/C, जहाँ संसाधन व तकनीक (C)=${C}। यदि अर्थव्यवस्था वस्तु X की ${X} इकाइयाँ बनाती है, तो वह अधिकतम कितनी वस्तु Y बना सकती है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `The most Y is the point ON the frontier: Y = C − X²/C = ${C} − ${X}²/${C} = ${correct} units. Any less is inside (inefficient); any more is outside (unattainable).`, hi: `अधिकतम Y सीमा पर स्थित बिंदु है: Y = C − X²/C = ${C} − ${X}²/${C} = ${correct} इकाई। इससे कम अंदर (अकुशल) है; इससे अधिक बाहर (अप्राप्य)।` },
                        syllabusId: 'XI-B-U4-PPF-OC'
                    };
                }
            }
        ]
    };

    QUIZ_BANK['micro-positive-normative'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Positive economics deals with statements that are…', hi: 'सकारात्मक (Positive) अर्थशास्त्र किन कथनों से संबंधित है…' },
                options: [
                    { en: 'Testable against facts ("what is")', hi: 'तथ्यों के विरुद्ध परीक्षण योग्य ("क्या है")' },
                    { en: 'Value judgements ("what ought to be")', hi: 'मूल्य निर्णय ("क्या होना चाहिए")' },
                    { en: 'Always about the future only', hi: 'हमेशा केवल भविष्य के बारे में' },
                    { en: 'Never quantifiable', hi: 'कभी भी मात्रात्मक नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'Positive statements are factual and testable, e.g. "unemployment is 7%" — no value judgement involved.', hi: 'सकारात्मक कथन तथ्यात्मक और परीक्षण योग्य होते हैं, जैसे "बेरोज़गारी 7% है" — कोई मूल्य निर्णय शामिल नहीं।' },
                syllabusId: 'XI-B-U4-BRANCHES'
            },
            {
                level: 'remember',
                question: { en: 'Normative economics deals with statements that are…', hi: 'आदर्शात्मक (Normative) अर्थशास्त्र किन कथनों से संबंधित है…' },
                options: [
                    { en: 'Value judgements about what should happen', hi: 'क्या होना चाहिए इसके बारे में मूल्य निर्णय' },
                    { en: 'Purely factual and testable', hi: 'पूर्णतः तथ्यात्मक और परीक्षण योग्य' },
                    { en: 'Only about historical data', hi: 'केवल ऐतिहासिक डेटा के बारे में' },
                    { en: 'Never used in policy debates', hi: 'नीति बहसों में कभी उपयोग नहीं होते' }
                ],
                correctIndex: 0,
                explain: { en: '"Should", "ought to", "deserve" signal a normative (opinion-based) statement.', hi: '"चाहिए", "होना चाहिए", "योग्य है" जैसे शब्द एक आदर्शात्मक (राय-आधारित) कथन का संकेत देते हैं।' },
                syllabusId: 'XI-B-U4-BRANCHES'
            },
            {
                level: 'understand',
                question: { en: 'Microeconomics studies…', hi: 'सूक्ष्मअर्थशास्त्र (Microeconomics) अध्ययन करता है…' },
                options: [
                    { en: 'Individual units — a household, firm, or single market', hi: 'व्यक्तिगत इकाइयाँ — एक परिवार, फर्म, या एकल बाज़ार' },
                    { en: 'The economy as a whole', hi: 'संपूर्ण अर्थव्यवस्था' },
                    { en: 'Only international trade', hi: 'केवल अंतर्राष्ट्रीय व्यापार' },
                    { en: 'Only government policy', hi: 'केवल सरकारी नीति' }
                ],
                correctIndex: 0,
                explain: { en: 'Microeconomics zooms into individual decision-making units, unlike macroeconomics which studies aggregates.', hi: 'सूक्ष्मअर्थशास्त्र व्यक्तिगत निर्णय लेने वाली इकाइयों पर केंद्रित है, जबकि स्थूलअर्थशास्त्र समग्र चीज़ों का अध्ययन करता है।' },
                syllabusId: 'XI-B-U4-BRANCHES'
            },
            {
                level: 'understand',
                question: { en: 'Macroeconomics studies…', hi: 'स्थूलअर्थशास्त्र (Macroeconomics) अध्ययन करता है…' },
                options: [
                    { en: 'Economy-wide aggregates like national income, price level, employment', hi: 'राष्ट्रीय आय, कीमत स्तर, रोज़गार जैसे अर्थव्यवस्था-व्यापी समग्र' },
                    { en: 'One single firm\'s pricing decision', hi: 'एक ही फर्म का मूल्य निर्धारण निर्णय' },
                    { en: 'One household\'s grocery budget', hi: 'एक परिवार का किराने का बजट' },
                    { en: 'A single consumer\'s preferences', hi: 'एक उपभोक्ता की प्राथमिकताएँ' }
                ],
                correctIndex: 0,
                explain: { en: 'Macroeconomics studies the economy as a whole — aggregates, not individual units.', hi: 'स्थूलअर्थशास्त्र संपूर्ण अर्थव्यवस्था का अध्ययन करता है — समग्र, व्यक्तिगत इकाइयाँ नहीं।' },
                syllabusId: 'XI-B-U4-BRANCHES'
            },
            {
                level: 'apply',
                question: { en: '"India\'s GDP grew by 7.2% last year" is a…', hi: '"भारत की GDP पिछले साल 7.2% बढ़ी" एक…' },
                options: [
                    { en: 'Positive statement', hi: 'सकारात्मक कथन' },
                    { en: 'Normative statement', hi: 'आदर्शात्मक कथन' },
                    { en: 'Neither positive nor normative', hi: 'न तो सकारात्मक न ही आदर्शात्मक' },
                    { en: 'A microeconomic statement', hi: 'एक सूक्ष्मअर्थशास्त्रीय कथन' }
                ],
                correctIndex: 0,
                explain: { en: 'This is a factual, testable claim about a measured quantity — positive, and also a macroeconomic (aggregate) statement.', hi: 'यह एक मापी गई मात्रा के बारे में तथ्यात्मक, परीक्षण योग्य दावा है — सकारात्मक, और साथ ही एक स्थूलअर्थशास्त्रीय (समग्र) कथन भी।' }
            },
            {
                level: 'apply',
                question: { en: '"The government should reduce income inequality" is a…', hi: '"सरकार को आय असमानता कम करनी चाहिए" एक…' },
                options: [
                    { en: 'Normative statement', hi: 'आदर्शात्मक कथन' },
                    { en: 'Positive statement', hi: 'सकारात्मक कथन' },
                    { en: 'A statement with no economic content', hi: 'बिना किसी आर्थिक सामग्री वाला कथन' },
                    { en: 'A microeconomic statement about one firm', hi: 'एक फर्म के बारे में एक सूक्ष्मअर्थशास्त्रीय कथन' }
                ],
                correctIndex: 0,
                explain: { en: '"Should" signals a value judgement about what ought to happen — normative.', hi: '"चाहिए" शब्द यह दर्शाता है कि क्या होना चाहिए इसके बारे में एक मूल्य निर्णय है — आदर्शात्मक।' }
            },
            {
                level: 'apply',
                question: { en: '"How a single firm decides how much wheat to produce" belongs to…', hi: '"एक फर्म कितना गेहूँ उत्पादन करने का निर्णय कैसे लेती है" यह किसके अंतर्गत आता है…' },
                options: [
                    { en: 'Microeconomics', hi: 'सूक्ष्मअर्थशास्त्र' },
                    { en: 'Macroeconomics', hi: 'स्थूलअर्थशास्त्र' },
                    { en: 'Neither branch', hi: 'कोई भी शाखा नहीं' },
                    { en: 'International trade only', hi: 'केवल अंतर्राष्ट्रीय व्यापार' }
                ],
                correctIndex: 0,
                explain: { en: 'This is about one individual economic unit (a firm), not the whole economy — Microeconomics.', hi: 'यह एक व्यक्तिगत आर्थिक इकाई (एक फर्म) के बारे में है, संपूर्ण अर्थव्यवस्था के बारे में नहीं — सूक्ष्मअर्थशास्त्र।' }
            },
            {
                level: 'analyse',
                question: { en: 'Why can a single policy debate contain BOTH positive and normative claims?', hi: 'एक ही नीति बहस में सकारात्मक और आदर्शात्मक दोनों दावे क्यों हो सकते हैं?' },
                options: [
                    { en: 'A factual prediction (positive) is often used to justify a value judgement (normative) about what to do', hi: 'एक तथ्यात्मक भविष्यवाणी (सकारात्मक) अक्सर क्या करना है इसके बारे में एक मूल्य निर्णय (आदर्शात्मक) को उचित ठहराने के लिए उपयोग की जाती है' },
                    { en: 'They are actually the same thing', hi: 'वे वास्तव में एक ही चीज़ हैं' },
                    { en: 'Policy debates never contain positive claims', hi: 'नीति बहसों में कभी सकारात्मक दावे नहीं होते' },
                    { en: 'Policy debates never contain normative claims', hi: 'नीति बहसों में कभी आदर्शात्मक दावे नहीं होते' }
                ],
                correctIndex: 0,
                explain: { en: 'E.g. "a price ceiling causes a shortage" (positive) is often paired with "so we should/shouldn\'t impose one" (normative) — economics uses both together, but keeps them logically distinct.', hi: 'उदाहरण के लिए "एक मूल्य सीमा कमी पैदा करती है" (सकारात्मक) को अक्सर "इसलिए हमें एक लगानी चाहिए/नहीं लगानी चाहिए" (आदर्शात्मक) के साथ जोड़ा जाता है — अर्थशास्त्र दोनों को साथ उपयोग करता है, पर उन्हें तार्किक रूप से अलग रखता है।' }
            },
            {
                level: 'evaluate',
                question: { en: 'Can a normative statement ever be proven "true" or "false" the way a positive statement can?', hi: 'क्या एक आदर्शात्मक कथन को कभी भी उतना ही "सत्य" या "असत्य" साबित किया जा सकता है जितना एक सकारात्मक कथन को?' },
                options: [
                    { en: 'No — normative statements express values/opinions, which can be debated but not factually verified the way positive claims can', hi: 'नहीं — आदर्शात्मक कथन मूल्य/राय व्यक्त करते हैं, जिन पर बहस हो सकती है पर सकारात्मक दावों की तरह तथ्यात्मक रूप से सत्यापित नहीं किया जा सकता' },
                    { en: 'Yes, always, using the same methods as positive economics', hi: 'हाँ, हमेशा, सकारात्मक अर्थशास्त्र की समान विधियों का उपयोग करके' },
                    { en: 'Normative statements are always true by definition', hi: 'आदर्शात्मक कथन परिभाषा के अनुसार हमेशा सत्य होते हैं' },
                    { en: 'Normative statements are always false by definition', hi: 'आदर्शात्मक कथन परिभाषा के अनुसार हमेशा असत्य होते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'This is the key distinction the syllabus wants you to internalise: positive claims are checked against evidence; normative claims reflect values and are argued, not "proven".', hi: 'यही मुख्य अंतर है जिसे पाठ्यक्रम आपको आत्मसात करवाना चाहता है: सकारात्मक दावों की जाँच प्रमाण के विरुद्ध की जाती है; आदर्शात्मक दावे मूल्यों को दर्शाते हैं और उन पर तर्क किया जाता है, "सिद्ध" नहीं।' }
            },
            {
                level: 'create',
                question: { en: 'Which pair below correctly matches ONE positive and ONE normative statement about the same topic (inflation)?', hi: 'नीचे कौन-सा जोड़ा मुद्रास्फीति के बारे में एक सकारात्मक और एक आदर्शात्मक कथन का सही मिलान करता है?' },
                options: [
                    { en: '"Inflation rose to 6% this quarter" (positive) / "The RBI should raise interest rates" (normative)', hi: '"इस तिमाही मुद्रास्फीति 6% तक बढ़ी" (सकारात्मक) / "RBI को ब्याज दरें बढ़ानी चाहिए" (आदर्शात्मक)' },
                    { en: 'Both statements are positive', hi: 'दोनों कथन सकारात्मक हैं' },
                    { en: 'Both statements are normative', hi: 'दोनों कथन आदर्शात्मक हैं' },
                    { en: 'Neither statement is about inflation', hi: 'कोई भी कथन मुद्रास्फीति के बारे में नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'The first is a testable, factual claim; the second is a value judgement about what policy action should follow — exactly one of each.', hi: 'पहला एक परीक्षण योग्य, तथ्यात्मक दावा है; दूसरा इस बारे में एक मूल्य निर्णय है कि कौन-सी नीतिगत कार्रवाई होनी चाहिए — बिल्कुल एक-एक।' }
            }
        ]
    };

    QUIZ_BANK['micro-indifference-curve'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Consumer equilibrium under Indifference Curve analysis occurs where…', hi: 'तटस्थता वक्र (Indifference Curve) विश्लेषण के तहत उपभोक्ता संतुलन कहाँ होता है…' },
                options: [
                    { en: 'The budget line is tangent to the highest attainable indifference curve', hi: 'बजट रेखा उच्चतम प्राप्य तटस्थता वक्र की स्पर्शरेखा है' },
                    { en: 'MU = 0', hi: 'MU = 0' },
                    { en: 'Price = 0', hi: 'कीमत = 0' },
                    { en: 'Income = 0', hi: 'आय = 0' }
                ],
                correctIndex: 0,
                explain: { en: 'The tangency point is where MRS = price ratio — the consumer can\'t do better without more income.', hi: 'स्पर्श बिंदु वह है जहाँ MRS = कीमत अनुपात — उपभोक्ता बिना अधिक आय के बेहतर नहीं कर सकता।' },
                syllabusId: 'XI-B-U5-IC'
            },
            {
                level: 'understand',
                question: { en: 'At consumer equilibrium under IC analysis, the equilibrium condition MRS = Price Ratio means…', hi: 'IC विश्लेषण के तहत उपभोक्ता संतुलन पर, MRS = कीमत अनुपात संतुलन शर्त का अर्थ है…' },
                options: [
                    { en: 'The rate the consumer is willing to trade goods equals the rate the market requires', hi: 'उपभोक्ता जिस दर पर वस्तुओं का व्यापार करने को तैयार है, वह बाज़ार द्वारा आवश्यक दर के बराबर है' },
                    { en: 'The consumer has run out of money entirely', hi: 'उपभोक्ता के पास पैसे पूरी तरह खत्म हो गए हैं' },
                    { en: 'Both goods are free', hi: 'दोनों वस्तुएँ मुफ्त हैं' },
                    { en: 'The indifference curve is a straight line', hi: 'तटस्थता वक्र एक सीधी रेखा है' }
                ],
                correctIndex: 0,
                explain: { en: 'MRS is the subjective trade-off rate; the price ratio is the market\'s trade-off rate — equality means the consumer is optimally allocated.', hi: 'MRS व्यक्तिपरक विनिमय दर है; कीमत अनुपात बाज़ार की विनिमय दर है — समानता का अर्थ है उपभोक्ता का इष्टतम आबंटन है।' },
                syllabusId: 'XI-B-U5-IC'
            },
            {
                level: 'analyse',
                question: { en: 'A higher (outer) indifference curve than the one touching the budget line represents…', hi: 'बजट रेखा को छूने वाली तटस्थता वक्र से ऊँची (बाहरी) तटस्थता वक्र क्या दर्शाती है…' },
                options: [
                    { en: 'A preferred but unattainable level of satisfaction given the current budget', hi: 'वर्तमान बजट को देखते हुए एक पसंदीदा लेकिन अप्राप्य संतुष्टि स्तर' },
                    { en: 'The actual chosen equilibrium', hi: 'वास्तविक चुना गया संतुलन' },
                    { en: 'A curve with lower satisfaction', hi: 'कम संतुष्टि वाली एक वक्र' },
                    { en: 'An impossible mathematical error', hi: 'एक असंभव गणितीय त्रुटि' }
                ],
                correctIndex: 0,
                explain: { en: 'Higher indifference curves mean more satisfaction — but if the budget line doesn\'t reach it, it\'s unaffordable at current income and prices.', hi: 'ऊँची तटस्थता वक्रें अधिक संतुष्टि दर्शाती हैं — पर यदि बजट रेखा उस तक नहीं पहुँचती, तो यह वर्तमान आय और कीमतों पर वहनीय नहीं है।' }
            },
            {
                level: 'evaluate',
                question: { en: 'If Px rises while Income and Py stay fixed, what happens to Equilibrium X* under this Cobb-Douglas model?', hi: 'यदि Px बढ़ता है जबकि आय और Py स्थिर रहते हैं, तो इस कॉब-डगलस मॉडल के तहत संतुलन X* का क्या होता है?' },
                options: [
                    { en: 'X* falls, since X* = a×Income/Px', hi: 'X* घटता है, क्योंकि X* = a×आय/Px' },
                    { en: 'X* rises', hi: 'X* बढ़ता है' },
                    { en: 'X* is unaffected by Px', hi: 'X*, Px से अप्रभावित रहता है' },
                    { en: 'Y* becomes negative', hi: 'Y* ऋणात्मक हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'X* = a·Income/Px — since Px is in the denominator, a higher Px directly reduces X* (and the budget line pivots inward on the X-axis).', hi: 'X* = a·आय/Px — चूँकि Px हर में है, अधिक Px सीधे X* को घटाता है (और बजट रेखा X-अक्ष पर अंदर की ओर घूमती है)।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.X !== 'number') return null;
                    const correct = Math.round(metrics.X * 100) / 100;
                    const options = quizNumericOptions(correct, [3, -3, 6], { round: 2 });
                    return {
                        question: { en: `With Income=₹${state.income}, Px=₹${state.px}, Py=₹${state.py}, Preference Weight a=${state.pref}, what is the Equilibrium Quantity of X?`, hi: `आय=₹${state.income}, Px=₹${state.px}, Py=₹${state.py}, वरीयता भार a=${state.pref} के साथ, X की संतुलन मात्रा क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `X* = a × Income / Px = ${state.pref} × ${state.income} / ${state.px} = ${correct}.`, hi: `X* = a × आय / Px = ${state.pref} × ${state.income} / ${state.px} = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['micro-revenue-producer-equilibrium'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Under Perfect Competition, Average Revenue (AR) always equals…', hi: 'पूर्ण प्रतिस्पर्धा के तहत, औसत आय (AR) हमेशा किसके बराबर होती है…' },
                options: [
                    { en: 'Price, and also Marginal Revenue (AR=MR=P)', hi: 'कीमत, और साथ ही सीमांत आय (AR=MR=P)' },
                    { en: 'Total Cost', hi: 'कुल लागत' },
                    { en: 'Zero', hi: 'शून्य' },
                    { en: 'Marginal Cost, always', hi: 'हमेशा सीमांत लागत' }
                ],
                correctIndex: 0,
                explain: { en: 'A price-taking firm sells every unit at the market price, so AR=Price, and each extra unit adds exactly that price — so MR=Price too.', hi: 'एक कीमत-स्वीकर्ता फर्म हर इकाई बाज़ार कीमत पर बेचती है, इसलिए AR=कीमत, और हर अतिरिक्त इकाई ठीक उतनी ही कीमत जोड़ती है — इसलिए MR=कीमत भी।' },
                syllabusId: 'XI-B-U6-REVENUE'
            },
            {
                level: 'understand',
                question: { en: "A Producer's Equilibrium (profit-maximising output) occurs where…", hi: 'एक उत्पादक का संतुलन (लाभ-अधिकतमीकरण उत्पादन) कहाँ होता है…' },
                options: [
                    { en: 'MR = MC, with MC rising', hi: 'MR = MC, जहाँ MC बढ़ रही हो' },
                    { en: 'TR = TC exactly', hi: 'TR = TC बिल्कुल बराबर' },
                    { en: 'AR = AC', hi: 'AR = AC' },
                    { en: 'Price = 0', hi: 'कीमत = 0' }
                ],
                correctIndex: 0,
                explain: { en: 'Producing where MR=MC (with MC rising through that point) maximises profit — producing more or less would reduce it.', hi: 'MR=MC (जहाँ MC उस बिंदु से बढ़ रही हो) पर उत्पादन करना लाभ को अधिकतम करता है — अधिक या कम उत्पादन इसे कम कर देगा।' },
                syllabusId: 'XI-B-U6-PRODUCER-EQ'
            },
            {
                level: 'analyse',
                question: { en: 'Under a downward-sloping demand curve (contrast case), why does MR fall FASTER than AR/Price as output rises?', hi: 'नीचे की ओर ढलान वाली माँग वक्र (विरोधाभासी स्थिति) के तहत, उत्पादन बढ़ने पर MR, AR/कीमत की तुलना में तेज़ी से क्यों घटता है?' },
                options: [
                    { en: 'To sell one more unit, the firm must lower price on ALL units, not just the last one', hi: 'एक और इकाई बेचने के लिए, फर्म को सभी इकाइयों पर कीमत घटानी होती है, केवल अंतिम पर नहीं' },
                    { en: 'MR and AR are actually always identical here too', hi: 'यहाँ भी MR और AR वास्तव में हमेशा समान होते हैं' },
                    { en: 'Costs rise faster than revenue always', hi: 'लागत हमेशा आय से तेज़ी से बढ़ती है' },
                    { en: 'It is a random modelling choice with no economic reason', hi: 'यह बिना किसी आर्थिक कारण के एक यादृच्छिक मॉडलिंग विकल्प है' }
                ],
                correctIndex: 0,
                explain: { en: 'A firm facing a downward-sloping demand curve must cut price on all units sold to sell one more, so each extra unit\'s NET revenue contribution (MR) falls faster than price (AR) itself.', hi: 'नीचे की ओर ढलान वाली माँग वक्र का सामना करने वाली फर्म को एक और बेचने के लिए सभी बेची गई इकाइयों पर कीमत घटानी पड़ती है, इसलिए प्रत्येक अतिरिक्त इकाई का निवल आय योगदान (MR) कीमत (AR) से तेज़ी से घटता है।' }
            },
            {
                level: 'evaluate',
                question: { en: 'A firm is currently producing where MC > MR. What should it do to increase profit?', hi: 'एक फर्म वर्तमान में वहाँ उत्पादन कर रही है जहाँ MC > MR है। लाभ बढ़ाने के लिए उसे क्या करना चाहिए?' },
                options: [
                    { en: 'Reduce output — the last units are costing more than they earn', hi: 'उत्पादन कम करे — अंतिम इकाइयों की लागत उनकी कमाई से अधिक है' },
                    { en: 'Increase output further', hi: 'उत्पादन और बढ़ाए' },
                    { en: 'Shut down immediately regardless of costs', hi: 'लागत की परवाह किए बिना तुरंत बंद कर दे' },
                    { en: 'Raise Fixed Cost', hi: 'स्थिर लागत बढ़ाए' }
                ],
                correctIndex: 0,
                explain: { en: 'If MC exceeds MR, the last units produced cost more than they bring in — cutting back toward MR=MC raises profit.', hi: 'यदि MC, MR से अधिक है, तो उत्पादित अंतिम इकाइयों की लागत उनकी कमाई से अधिक है — MR=MC की ओर उत्पादन घटाने से लाभ बढ़ता है।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.Qstar !== 'number' || metrics.Qstar <= 0) return null;
                    const correct = Math.round(metrics.Qstar * 10) / 10;
                    const options = quizNumericOptions(correct, [3, -3, 6], { round: 1, suffix: ' units' });
                    return {
                        question: { en: `In ${state.marketType === 'perfect' ? 'Perfect Competition' : 'the downward-sloping demand'} mode${state.marketType === 'perfect' ? `, at a market price of ₹${state.price}` : ''}, with MC Base=₹${state.mcBase} and MC Slope=${state.mcSlope}, what is the Producer's Equilibrium Output?`, hi: `${state.marketType === 'perfect' ? 'पूर्ण प्रतिस्पर्धा' : 'नीचे की ओर ढलान वाली माँग'} मोड में${state.marketType === 'perfect' ? `, ₹${state.price} की बाज़ार कीमत पर` : ''}, MC आधार=₹${state.mcBase} और MC ढलान=${state.mcSlope} के साथ, उत्पादक का संतुलन उत्पादन क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `The red marker on the chart (where MR=MC) sits at Q ≈ ${correct}.`, hi: `चार्ट पर लाल चिह्न (जहाँ MR=MC) Q ≈ ${correct} पर स्थित है।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['micro-elasticity-supply'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Price Elasticity of Supply (Es) measures…', hi: 'आपूर्ति की कीमत लोच (Es) क्या मापती है…' },
                options: [
                    { en: 'How much quantity supplied responds to a price change', hi: 'आपूर्ति की मात्रा कीमत परिवर्तन पर कितनी प्रतिक्रिया देती है' },
                    { en: 'How much demand responds to income', hi: 'माँग आय पर कितनी प्रतिक्रिया देती है' },
                    { en: 'The absolute level of price', hi: 'कीमत का पूर्ण स्तर' },
                    { en: 'Total Revenue only', hi: 'केवल कुल आय' }
                ],
                correctIndex: 0,
                explain: { en: 'Es = %ΔQuantity Supplied / %ΔPrice.', hi: 'Es = आपूर्ति मात्रा में % परिवर्तन / कीमत में % परिवर्तन।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'In the "Market Period", supply is typically…', hi: '"बाज़ार अवधि" में, आपूर्ति सामान्यतः होती है…' },
                options: [
                    { en: 'Highly inelastic — output is already produced and nearly fixed', hi: 'अत्यधिक बेलोचदार — उत्पादन पहले से ही हो चुका है और लगभग स्थिर है' },
                    { en: 'Highly elastic', hi: 'अत्यधिक लोचदार' },
                    { en: 'Exactly unit elastic always', hi: 'हमेशा बिल्कुल इकाई लोचदार' },
                    { en: 'Undefined', hi: 'अपरिभाषित' }
                ],
                correctIndex: 0,
                explain: { en: 'In the very short market period, producers can\'t adjust output at all — think of a fish market with today\'s catch already fixed.', hi: 'बहुत छोटी बाज़ार अवधि में, उत्पादक बिल्कुल भी उत्पादन समायोजित नहीं कर सकते — एक मछली बाज़ार के बारे में सोचें जहाँ आज की पकड़ पहले से तय है।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'Why is supply MORE elastic in the Long Run than in the Short Run?', hi: 'दीर्घकाल में आपूर्ति अल्पकाल की तुलना में अधिक लोचदार क्यों होती है?' },
                options: [
                    { en: 'Firms can build new capacity or exit the industry, allowing a much bigger quantity response', hi: 'फर्में नई क्षमता बना सकती हैं या उद्योग से बाहर निकल सकती हैं, जिससे मात्रा में बहुत बड़ी प्रतिक्रिया संभव होती है' },
                    { en: 'Prices are fixed by law in the long run', hi: 'दीर्घकाल में कीमतें कानून द्वारा तय होती हैं' },
                    { en: 'The long run has no producers at all', hi: 'दीर्घकाल में कोई उत्पादक ही नहीं होते' },
                    { en: 'There is no difference at all', hi: 'इसमें बिल्कुल भी कोई अंतर नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'More time allows more adjustment — new plants, more workers, even new firms entering — so quantity responds much more strongly to price in the long run.', hi: 'अधिक समय अधिक समायोजन की अनुमति देता है — नए संयंत्र, अधिक श्रमिक, यहाँ तक कि नई फर्मों का प्रवेश — इसलिए दीर्घकाल में मात्रा कीमत पर बहुत अधिक तेज़ी से प्रतिक्रिया देती है।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.Es !== 'number') return null;
                    const correct = Math.round(metrics.Es * 100) / 100;
                    const options = quizNumericOptions(correct, [0.3, -0.15, 0.6], { round: 2 });
                    return {
                        question: { en: `In the "${state.period === 'market' ? 'Market Period' : state.period === 'short' ? 'Short Run' : 'Long Run'}" at Price=₹${state.price}, what is Es?`, hi: `"${state.period === 'market' ? 'बाज़ार अवधि' : state.period === 'short' ? 'अल्पकाल' : 'दीर्घकाल'}" में कीमत=₹${state.price} पर, Es क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Read the "Price Elasticity of Supply (Es)" row in Live Readings: ${correct}.`, hi: `Live Readings में "Price Elasticity of Supply (Es)" पंक्ति पढ़ें: ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['micro-market-demand'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The market demand schedule is obtained by…', hi: 'बाज़ार माँग अनुसूची प्राप्त की जाती है…' },
                options: [
                    { en: 'Adding the quantities demanded by all households at each price', hi: 'हर कीमत पर सभी परिवारों द्वारा माँगी गई मात्राओं को जोड़कर' },
                    { en: 'Adding the prices paid by all households at each quantity', hi: 'हर मात्रा पर सभी परिवारों द्वारा दी गई कीमतों को जोड़कर' },
                    { en: 'Taking the average of the individual demand schedules', hi: 'व्यक्तिगत माँग अनुसूचियों का औसत लेकर' },
                    { en: 'Multiplying price by quantity for each household', hi: 'हर परिवार के लिए कीमत को मात्रा से गुणा करके' }
                ],
                correctIndex: 0,
                explain: { en: 'Market demand = the sum of individual quantities demanded at the SAME price (horizontal summation). Prices are never added.', hi: 'बाज़ार माँग = एक ही कीमत पर व्यक्तिगत माँगी गई मात्राओं का योग (क्षैतिज योग)। कीमतें कभी नहीं जोड़ी जातीं।' },
                syllabusId: 'XI-B-U5-DEMAND'
            },
            {
                level: 'understand',
                question: { en: 'Compared with each individual demand curve, the market demand curve is…', hi: 'हर व्यक्तिगत माँग वक्र की तुलना में, बाज़ार माँग वक्र…' },
                options: [
                    { en: 'Further to the right and flatter', hi: 'अधिक दाईं ओर और अधिक चपटा होता है' },
                    { en: 'Further to the left and steeper', hi: 'अधिक बाईं ओर और अधिक ढलवाँ होता है' },
                    { en: 'Exactly the same as the largest household\'s curve', hi: 'सबसे बड़े परिवार के वक्र के बिल्कुल समान होता है' },
                    { en: 'Upward sloping', hi: 'ऊपर की ओर ढलान वाला होता है' }
                ],
                correctIndex: 0,
                explain: { en: 'At every price the market buys at least as much as any one household, and a price fall adds the extra purchases of all households, so the market curve lies to the right and is flatter.', hi: 'हर कीमत पर बाज़ार किसी भी एक परिवार जितना या उससे अधिक ख़रीदता है, और कीमत गिरने पर सभी परिवारों की अतिरिक्त ख़रीद जुड़ती है, इसलिए बाज़ार वक्र दाईं ओर और अधिक चपटा होता है।' },
                syllabusId: 'XI-B-U5-DEMAND'
            },
            {
                level: 'apply',
                question: { en: 'At ₹10, A demands 4 units, B demands 6 units and C demands 0 units. Market demand at ₹10 is…', hi: '₹10 पर, A 4 इकाई, B 6 इकाई और C 0 इकाई माँगता है। ₹10 पर बाज़ार माँग है…' },
                options: [
                    { en: '10 units', hi: '10 इकाई' },
                    { en: '30 units', hi: '30 इकाई' },
                    { en: '3.33 units', hi: '3.33 इकाई' },
                    { en: '40 units', hi: '40 इकाई' }
                ],
                correctIndex: 0,
                explain: { en: '4 + 6 + 0 = 10 units. A household that buys nothing at this price still counts as 0 in the sum.', hi: '4 + 6 + 0 = 10 इकाई। जो परिवार इस कीमत पर कुछ नहीं ख़रीदता, वह योग में 0 गिना जाता है।' },
                syllabusId: 'XI-B-U5-DEMAND'
            },
            {
                level: 'analyse',
                question: { en: 'One household leaves the market (everything else unchanged). The market demand curve…', hi: 'एक परिवार बाज़ार छोड़ देता है (बाक़ी सब अपरिवर्तित)। बाज़ार माँग वक्र…' },
                options: [
                    { en: 'Shifts to the left', hi: 'बाईं ओर खिसक जाता है' },
                    { en: 'Shifts to the right', hi: 'दाईं ओर खिसक जाता है' },
                    { en: 'Does not change — only a price change moves it', hi: 'नहीं बदलता — केवल कीमत में बदलाव इसे हिलाता है' },
                    { en: 'Becomes upward sloping', hi: 'ऊपर की ओर ढलान वाला हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'The number of buyers is a determinant of market demand: with fewer buyers, less is demanded at every price, so the whole curve shifts left (a decrease in demand).', hi: 'ख़रीदारों की संख्या बाज़ार माँग का एक निर्धारक है: कम ख़रीदारों के साथ हर कीमत पर कम माँग होती है, इसलिए पूरा वक्र बाईं ओर खिसकता है (माँग में कमी)।' },
                syllabusId: 'XI-B-U5-DEMAND'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || !Array.isArray(metrics.market) || typeof metrics.marketAtMin !== 'number') return null;
                    const correct = metrics.marketAtMin;
                    const options = quizNumericOptions(correct, [-4, 6, -8], { round: 0 });
                    return {
                        question: { en: 'For the schedules currently in the table, what is the market quantity demanded at the LOWEST price?', hi: 'तालिका में अभी दी गई अनुसूचियों के लिए, सबसे कम कीमत पर बाज़ार में माँगी गई मात्रा क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Add the three households' quantities in the lowest-price row: ${correct} units.`, hi: `सबसे कम कीमत वाली पंक्ति में तीनों परिवारों की मात्राएँ जोड़ें: ${correct} इकाई।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['micro-central-problems'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The three central problems of every economy are…', hi: 'अर्थव्यवस्था की तीन केंद्रीय समस्याएँ हैं…' },
                options: [
                    { en: 'What, How and For whom to produce', hi: 'क्या, कैसे और किसके लिए उत्पादन करें' },
                    { en: 'Inflation, unemployment and poverty', hi: 'मुद्रास्फीति, बेरोज़गारी और ग़रीबी' },
                    { en: 'Production, exports and imports', hi: 'उत्पादन, निर्यात और आयात' },
                    { en: 'Taxes, subsidies and prices', hi: 'कर, सब्सिडी और कीमतें' }
                ],
                correctIndex: 0,
                explain: { en: 'What to produce, how to produce and for whom to produce — these arise in every economy because resources are scarce.', hi: 'क्या, कैसे और किसके लिए उत्पादन करें — ये हर अर्थव्यवस्था में उत्पन्न होती हैं क्योंकि संसाधन दुर्लभ हैं।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'remember',
                question: { en: 'Central problems arise in every economy because…', hi: 'केंद्रीय समस्याएँ हर अर्थव्यवस्था में इसलिए उत्पन्न होती हैं क्योंकि…' },
                options: [
                    { en: 'resources are scarce and have alternative uses', hi: 'संसाधन दुर्लभ हैं और उनके वैकल्पिक उपयोग हैं' },
                    { en: 'people do not want many goods', hi: 'लोग बहुत वस्तुएँ नहीं चाहते' },
                    { en: 'the government controls all production', hi: 'सरकार सारा उत्पादन नियंत्रित करती है' },
                    { en: 'money is not available', hi: 'धन उपलब्ध नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Scarcity of resources relative to wants, together with their alternative uses, forces every economy to choose.', hi: 'आवश्यकताओं की तुलना में संसाधनों की दुर्लभता और उनके वैकल्पिक उपयोग हर अर्थव्यवस्था को चुनने पर मजबूर करते हैं।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'understand',
                question: { en: 'The problem of \'what to produce\' is about…', hi: '\'क्या उत्पादन करें\' की समस्या किससे संबंधित है…' },
                options: [
                    { en: 'which goods and services to produce, and in what quantities', hi: 'कौन-सी वस्तुएँ और सेवाएँ, और किस मात्रा में उत्पादित हों' },
                    { en: 'which technique of production to use', hi: 'उत्पादन की कौन-सी तकनीक अपनाई जाए' },
                    { en: 'who receives the output', hi: 'उत्पादन किसे मिले' },
                    { en: 'how to fix prices', hi: 'कीमतें कैसे तय हों' }
                ],
                correctIndex: 0,
                explain: { en: 'It is the allocation of scarce resources among alternative goods and services.', hi: 'यह दुर्लभ संसाधनों का वैकल्पिक वस्तुओं और सेवाओं के बीच आवंटन है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'understand',
                question: { en: 'The problem of \'how to produce\' is about…', hi: '\'कैसे उत्पादन करें\' की समस्या किससे संबंधित है…' },
                options: [
                    { en: 'the choice of technique, such as labour-intensive or capital-intensive', hi: 'तकनीक का चुनाव, जैसे श्रम-प्रधान या पूँजी-प्रधान' },
                    { en: 'which goods to produce', hi: 'कौन-सी वस्तुएँ उत्पादित हों' },
                    { en: 'who gets the goods', hi: 'वस्तुएँ किसे मिलें' },
                    { en: 'how much tax to collect', hi: 'कितना कर वसूला जाए' }
                ],
                correctIndex: 0,
                explain: { en: 'It is the choice among methods (combinations of inputs) of producing the chosen goods.', hi: 'यह चुनी हुई वस्तुओं के उत्पादन की विधियों (साधन-संयोजनों) में से चुनाव है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'understand',
                question: { en: 'The problem of \'for whom to produce\' is about…', hi: '\'किसके लिए उत्पादन करें\' की समस्या किससे संबंधित है…' },
                options: [
                    { en: 'how the output is distributed among the members of society', hi: 'उत्पादन समाज के सदस्यों में कैसे वितरित हो' },
                    { en: 'how many goods are produced', hi: 'कितनी वस्तुएँ उत्पादित हों' },
                    { en: 'which machines to buy', hi: 'कौन-सी मशीनें खरीदी जाएँ' },
                    { en: 'how to export more', hi: 'निर्यात कैसे बढ़ाया जाए' }
                ],
                correctIndex: 0,
                explain: { en: 'It concerns the distribution of output among individuals and groups.', hi: 'यह व्यक्तियों और समूहों के बीच उत्पादन के वितरण से संबंधित है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'apply',
                question: { en: 'A farmer can grow wheat or sugarcane on the same field this season. Which central problem is this?', hi: 'एक किसान इस मौसम में उसी खेत में गेहूँ या गन्ना उगा सकता है। यह कौन-सी केंद्रीय समस्या है?' },
                options: [
                    { en: 'What to produce', hi: 'क्या उत्पादन करें' },
                    { en: 'How to produce', hi: 'कैसे उत्पादन करें' },
                    { en: 'For whom to produce', hi: 'किसके लिए उत्पादन करें' },
                    { en: 'None — it is not an economic problem', hi: 'कोई नहीं — यह आर्थिक समस्या नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Choosing one crop in place of another on the same land is a \'what to produce\' decision.', hi: 'एक ही ज़मीन पर एक फ़सल को दूसरी की जगह चुनना \'क्या उत्पादन करें\' का निर्णय है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'apply',
                question: { en: 'A bank installs ATMs instead of employing more counter clerks. Which central problem is this?', hi: 'एक बैंक अधिक काउंटर क्लर्क रखने के बजाय ATM लगाता है। यह कौन-सी केंद्रीय समस्या है?' },
                options: [
                    { en: 'How to produce', hi: 'कैसे उत्पादन करें' },
                    { en: 'What to produce', hi: 'क्या उत्पादन करें' },
                    { en: 'For whom to produce', hi: 'किसके लिए उत्पादन करें' },
                    { en: 'A problem of inflation', hi: 'मुद्रास्फीति की समस्या' }
                ],
                correctIndex: 0,
                explain: { en: 'Substituting capital (machines) for labour is a choice of technique — \'how to produce\'.', hi: 'श्रम की जगह पूँजी (मशीनें) लाना तकनीक का चुनाव है — \'कैसे उत्पादन करें\'।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'apply',
                question: { en: 'Free school meals are given only to children from poor families. Which central problem does this address?', hi: 'मुफ़्त स्कूली भोजन केवल ग़रीब परिवारों के बच्चों को दिया जाता है। यह कौन-सी केंद्रीय समस्या दर्शाता है?' },
                options: [
                    { en: 'For whom to produce', hi: 'किसके लिए उत्पादन करें' },
                    { en: 'What to produce', hi: 'क्या उत्पादन करें' },
                    { en: 'How to produce', hi: 'कैसे उत्पादन करें' },
                    { en: 'None of the three', hi: 'तीनों में से कोई नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'Deciding which group receives the output is a \'for whom\' decision.', hi: 'यह तय करना कि उत्पादन किस वर्ग को मिले, \'किसके लिए\' का निर्णय है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            },
            {
                level: 'understand',
                question: { en: 'Scarcity in economics means…', hi: 'अर्थशास्त्र में दुर्लभता (scarcity) का अर्थ है…' },
                options: [
                    { en: 'resources are limited compared with the wants for them', hi: 'संसाधन उनकी माँग की तुलना में सीमित हैं' },
                    { en: 'only poor countries lack goods', hi: 'केवल ग़रीब देशों में वस्तुओं की कमी होती है' },
                    { en: 'goods are always overpriced', hi: 'वस्तुएँ हमेशा अधिक कीमत की होती हैं' },
                    { en: 'people are unwilling to work', hi: 'लोग काम करने को तैयार नहीं हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Scarcity is a gap between limited resources and unlimited wants — it affects rich and poor economies alike.', hi: 'दुर्लभता सीमित संसाधनों और असीमित आवश्यकताओं के बीच का अंतर है — यह अमीर और ग़रीब दोनों अर्थव्यवस्थाओं को प्रभावित करती है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS',
                misconceptions: { 1: { en: 'Scarcity is not the same as poverty: even a rich economy has limited resources compared with its wants.', hi: 'दुर्लभता ग़रीबी के समान नहीं है: समृद्ध अर्थव्यवस्था के पास भी अपनी आवश्यकताओं की तुलना में सीमित संसाधन होते हैं।' } }
            },
            {
                level: 'analyse',
                question: { en: 'Why does every \'what to produce\' choice involve an opportunity cost?', hi: 'हर \'क्या उत्पादन करें\' के चुनाव में अवसर लागत क्यों होती है?' },
                options: [
                    { en: 'Resources used for one good cannot be used for another', hi: 'जो संसाधन एक वस्तु में लगे हैं वे दूसरी में नहीं लग सकते' },
                    { en: 'Every good has the same price', hi: 'हर वस्तु की कीमत समान होती है' },
                    { en: 'Producers always make losses', hi: 'उत्पादक हमेशा हानि उठाते हैं' },
                    { en: 'The government fixes all choices', hi: 'सरकार सभी चुनाव तय करती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Because resources are scarce and have alternative uses, producing more of one good means giving up some of another.', hi: 'क्योंकि संसाधन दुर्लभ हैं और उनके वैकल्पिक उपयोग हैं, एक वस्तु अधिक बनाने का अर्थ दूसरी की कुछ मात्रा छोड़ना है।' },
                syllabusId: 'XI-B-U4-CENTRAL-PROBLEMS'
            }
        ]
    };
    QUIZ_BANK['micro-elasticity-methods'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The percentage-change method measures price elasticity of demand as…', hi: 'प्रतिशत-परिवर्तन विधि से माँग की कीमत लोच मापी जाती है…' },
                options: [
                    { en: '%ΔQ ÷ %ΔP', hi: '%ΔQ ÷ %ΔP' },
                    { en: '%ΔP ÷ %ΔQ', hi: '%ΔP ÷ %ΔQ' },
                    { en: 'ΔQ × ΔP', hi: 'ΔQ × ΔP' },
                    { en: 'P × Q', hi: 'P × Q' }
                ],
                correctIndex: 0,
                explain: { en: 'Ed = (percentage change in quantity demanded) ÷ (percentage change in price).', hi: 'Ed = (माँगी गई मात्रा में प्रतिशत परिवर्तन) ÷ (कीमत में प्रतिशत परिवर्तन)।' },
                syllabusId: 'XI-B-U5-ELASTICITY'
            },
            {
                level: 'remember',
                question: { en: 'A perfectly inelastic demand curve is…', hi: 'पूर्णतः बेलोचदार माँग वक्र होता है…' },
                options: [
                    { en: 'a vertical straight line (Ed = 0)', hi: 'ऊर्ध्वाधर सरल रेखा (Ed = 0)' },
                    { en: 'a horizontal straight line (Ed = ∞)', hi: 'क्षैतिज सरल रेखा (Ed = ∞)' },
                    { en: 'a rectangular hyperbola (Ed = 1)', hi: 'आयताकार अतिपरवलय (Ed = 1)' },
                    { en: 'a line through the origin', hi: 'मूल बिंदु से गुज़रती रेखा' }
                ],
                correctIndex: 0,
                explain: { en: 'Quantity does not change at all when price changes, so the curve is vertical and Ed = 0.', hi: 'कीमत बदलने पर मात्रा बिल्कुल नहीं बदलती, इसलिए वक्र ऊर्ध्वाधर है और Ed = 0।' },
                syllabusId: 'XI-B-U5-ELASTICITY',
                misconceptions: { 1: { en: 'A horizontal demand curve is perfectly ELASTIC (Ed = ∞), not inelastic.', hi: 'क्षैतिज माँग वक्र पूर्णतः लोचदार (Ed = ∞) होता है, बेलोचदार नहीं।' } }
            },
            {
                level: 'remember',
                question: { en: 'A perfectly elastic demand curve is…', hi: 'पूर्णतः लोचदार माँग वक्र होता है…' },
                options: [
                    { en: 'a horizontal straight line (Ed = ∞)', hi: 'क्षैतिज सरल रेखा (Ed = ∞)' },
                    { en: 'a vertical straight line (Ed = 0)', hi: 'ऊर्ध्वाधर सरल रेखा (Ed = 0)' },
                    { en: 'a downward-sloping line with Ed = 1', hi: 'Ed = 1 वाली नीचे ढलान वाली रेखा' },
                    { en: 'an upward-sloping line', hi: 'ऊपर ढलान वाली रेखा' }
                ],
                correctIndex: 0,
                explain: { en: 'At one price buyers will buy any quantity, but at a higher price nothing — a horizontal line with Ed = ∞.', hi: 'एक कीमत पर क्रेता कितनी भी मात्रा खरीदेंगे, पर उससे ऊँची कीमत पर कुछ नहीं — क्षैतिज रेखा, Ed = ∞।' },
                syllabusId: 'XI-B-U5-ELASTICITY'
            },
            {
                level: 'understand',
                question: { en: 'When the price falls and total expenditure rises, demand is…', hi: 'जब कीमत घटती है और कुल व्यय बढ़ता है, तो माँग है…' },
                options: [
                    { en: 'elastic (Ed > 1)', hi: 'लोचदार (Ed > 1)' },
                    { en: 'inelastic (Ed < 1)', hi: 'बेलोचदार (Ed < 1)' },
                    { en: 'unit elastic (Ed = 1)', hi: 'इकाई लोचदार (Ed = 1)' },
                    { en: 'perfectly inelastic', hi: 'पूर्णतः बेलोचदार' }
                ],
                correctIndex: 0,
                explain: { en: 'Quantity rose by a bigger percentage than price fell, so spending went up: elastic.', hi: 'मात्रा कीमत घटने के प्रतिशत से अधिक प्रतिशत बढ़ी, इसलिए व्यय बढ़ा: लोचदार।' },
                syllabusId: 'XI-B-U5-ELASTICITY'
            },
            {
                level: 'understand',
                question: { en: 'If total expenditure stays the same when the price changes, then Ed is…', hi: 'यदि कीमत बदलने पर कुल व्यय वही रहता है, तो Ed है…' },
                options: [
                    { en: 'equal to 1', hi: '1 के बराबर' },
                    { en: 'greater than 1', hi: '1 से अधिक' },
                    { en: 'less than 1', hi: '1 से कम' },
                    { en: 'equal to 0', hi: '0 के बराबर' }
                ],
                correctIndex: 0,
                explain: { en: '%ΔQ exactly offsets %ΔP, so P × Q is unchanged: unit elastic demand.', hi: '%ΔQ, %ΔP को ठीक संतुलित करता है, इसलिए P × Q अपरिवर्तित रहता है: इकाई लोचदार माँग।' },
                syllabusId: 'XI-B-U5-ELASTICITY'
            },
            {
                level: 'apply',
                question: { en: 'The price rises from ₹20 to ₹25 and quantity demanded falls from 100 to 90. By the percentage method, |Ed| is…', hi: 'कीमत ₹20 से ₹25 होती है और माँगी गई मात्रा 100 से 90 हो जाती है। प्रतिशत विधि से |Ed| है…' },
                options: [
                    { en: '0.4 (inelastic)', hi: '0.4 (बेलोचदार)' },
                    { en: '2.5 (elastic)', hi: '2.5 (लोचदार)' },
                    { en: '1 (unit elastic)', hi: '1 (इकाई लोचदार)' },
                    { en: '4 (elastic)', hi: '4 (लोचदार)' }
                ],
                correctIndex: 0,
                explain: { en: '%ΔQ = −10/100 = −10%; %ΔP = 5/20 = +25%; Ed = −10 ÷ 25 = −0.4, so |Ed| = 0.4 < 1: inelastic.', hi: '%ΔQ = −10/100 = −10%; %ΔP = 5/20 = +25%; Ed = −10 ÷ 25 = −0.4, अतः |Ed| = 0.4 < 1: बेलोचदार।' },
                syllabusId: 'XI-B-U5-ELASTICITY',
                misconceptions: { 1: { en: 'This is the ratio the wrong way round: Ed = %ΔQ ÷ %ΔP, not %ΔP ÷ %ΔQ.', hi: 'यह अनुपात उल्टा है: Ed = %ΔQ ÷ %ΔP, न कि %ΔP ÷ %ΔQ।' } }
            },
            {
                level: 'analyse',
                question: { en: 'The price of a good rises and total expenditure on it also rises. What does this show?', hi: 'किसी वस्तु की कीमत बढ़ती है और उस पर कुल व्यय भी बढ़ता है। यह क्या दर्शाता है?' },
                options: [
                    { en: 'Demand is inelastic', hi: 'माँग बेलोचदार है' },
                    { en: 'Demand is elastic', hi: 'माँग लोचदार है' },
                    { en: 'Demand is unit elastic', hi: 'माँग इकाई लोचदार है' },
                    { en: 'Demand is perfectly elastic', hi: 'माँग पूर्णतः लोचदार है' }
                ],
                correctIndex: 0,
                explain: { en: 'Spending moved in the same direction as price, so quantity fell by a smaller percentage than price rose: inelastic.', hi: 'व्यय कीमत की उसी दिशा में चला, अतः मात्रा कीमत बढ़ने से कम प्रतिशत घटी: बेलोचदार।' },
                syllabusId: 'XI-B-U5-ELASTICITY'
            },
            {
                level: 'analyse',
                question: { en: 'Why can the percentage method and the total-expenditure method give different verdicts for a large price change?', hi: 'बड़े कीमत परिवर्तन पर प्रतिशत विधि और कुल-व्यय विधि अलग निष्कर्ष क्यों दे सकती हैं?' },
                options: [
                    { en: 'The percentage change is measured from the starting price and quantity', hi: 'प्रतिशत परिवर्तन प्रारंभिक कीमत और मात्रा से मापा जाता है' },
                    { en: 'Total expenditure ignores quantity', hi: 'कुल व्यय मात्रा की उपेक्षा करता है' },
                    { en: 'One method is wrong for every good', hi: 'एक विधि हर वस्तु के लिए गलत है' },
                    { en: 'Demand curves change shape with price', hi: 'कीमत के साथ माँग वक्र का आकार बदल जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Ed uses the starting price as the base while TE compares the actual before and after spending; for a small change they agree.', hi: 'Ed प्रारंभिक कीमत को आधार लेता है जबकि TE पहले और बाद के वास्तविक व्यय की तुलना करता है; छोटे परिवर्तन पर दोनों सहमत होती हैं।' },
                syllabusId: 'XI-B-U5-ELASTICITY'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || metrics.kind !== 'linear' || typeof metrics.Ed !== 'number') return null;
                    const correct = Math.round(Math.abs(metrics.Ed) * 100) / 100;
                    const options = quizNumericOptions(correct, [0.5, 1.5, 2.5], { round: 2 });
                    return {
                        question: { en: `The price changes from ₹${state.p0} to ₹${state.p1} on the demand curve Q = 100 − P. By the percentage method, what is |Ed|?`, hi: `माँग वक्र Q = 100 − P पर कीमत ₹${state.p0} से ₹${state.p1} हो जाती है। प्रतिशत विधि से |Ed| क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `%ΔQ ÷ %ΔP = ${Math.round(metrics.pctQ * 10) / 10}% ÷ ${Math.round(metrics.pctP * 10) / 10}%, so |Ed| = ${correct}.`, hi: `%ΔQ ÷ %ΔP = ${Math.round(metrics.pctQ * 10) / 10}% ÷ ${Math.round(metrics.pctP * 10) / 10}%, अतः |Ed| = ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['micro-total-costs'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Total Cost (TC) is equal to…', hi: 'कुल लागत (TC) बराबर है…' },
                options: [
                    { en: 'TFC + TVC', hi: 'TFC + TVC' },
                    { en: 'TFC × TVC', hi: 'TFC × TVC' },
                    { en: 'AC × MC', hi: 'AC × MC' },
                    { en: 'TVC − TFC', hi: 'TVC − TFC' }
                ],
                correctIndex: 0,
                explain: { en: 'TC = TFC + TVC: the fixed part plus the part that varies with output.', hi: 'TC = TFC + TVC: स्थिर भाग और उत्पादन के साथ बदलने वाला भाग।' },
                syllabusId: 'XI-B-U6-COST'
            },
            {
                level: 'remember',
                question: { en: 'On a graph, the Total Fixed Cost curve is…', hi: 'ग्राफ़ पर कुल स्थिर लागत वक्र होता है…' },
                options: [
                    { en: 'a horizontal straight line', hi: 'क्षैतिज सरल रेखा' },
                    { en: 'a rising curve starting at the origin', hi: 'मूल बिंदु से शुरू होता बढ़ता वक्र' },
                    { en: 'a U-shaped curve', hi: 'U-आकार का वक्र' },
                    { en: 'a vertical straight line', hi: 'ऊर्ध्वाधर सरल रेखा' }
                ],
                correctIndex: 0,
                explain: { en: 'TFC does not change with output, so it is a horizontal line at the level of the fixed cost.', hi: 'TFC उत्पादन के साथ नहीं बदलती, इसलिए यह स्थिर लागत के स्तर पर क्षैतिज रेखा है।' },
                syllabusId: 'XI-B-U6-COST',
                misconceptions: { 1: { en: 'TVC, not TFC, starts at the origin and rises with output.', hi: 'TFC नहीं, TVC मूल बिंदु से शुरू होकर उत्पादन के साथ बढ़ती है।' } }
            },
            {
                level: 'remember',
                question: { en: 'At zero output, Total Cost equals…', hi: 'शून्य उत्पादन पर कुल लागत बराबर होती है…' },
                options: [
                    { en: 'Total Fixed Cost', hi: 'कुल स्थिर लागत' },
                    { en: 'zero', hi: 'शून्य' },
                    { en: 'Marginal Cost', hi: 'सीमांत लागत' },
                    { en: 'Total Variable Cost', hi: 'कुल परिवर्ती लागत' }
                ],
                correctIndex: 0,
                explain: { en: 'TVC is zero when nothing is produced, but fixed cost must still be paid, so TC = TFC. That is why the TC curve starts on the vertical axis at the TFC level.', hi: 'कुछ न बनाने पर TVC शून्य है, पर स्थिर लागत फिर भी चुकानी पड़ती है, इसलिए TC = TFC। इसीलिए TC वक्र ऊर्ध्वाधर अक्ष पर TFC के स्तर से शुरू होता है।' },
                syllabusId: 'XI-B-U6-COST'
            },
            {
                level: 'understand',
                question: { en: 'The vertical distance between the TC curve and the TVC curve is…', hi: 'TC वक्र और TVC वक्र के बीच ऊर्ध्वाधर दूरी है…' },
                options: [
                    { en: 'equal to TFC at every output', hi: 'हर उत्पादन स्तर पर TFC के बराबर' },
                    { en: 'equal to MC', hi: 'MC के बराबर' },
                    { en: 'growing as output grows', hi: 'उत्पादन बढ़ने पर बढ़ती हुई' },
                    { en: 'zero at every output', hi: 'हर उत्पादन स्तर पर शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'TC − TVC = TFC, and TFC is constant, so the two curves stay a fixed distance apart.', hi: 'TC − TVC = TFC और TFC स्थिर है, इसलिए दोनों वक्र एक निश्चित दूरी पर रहते हैं।' },
                syllabusId: 'XI-B-U6-COST'
            },
            {
                level: 'understand',
                question: { en: 'Marginal Cost can be read as the slope of…', hi: 'सीमांत लागत को किसकी ढलान के रूप में पढ़ा जा सकता है…' },
                options: [
                    { en: 'both the TC curve and the TVC curve', hi: 'TC वक्र और TVC वक्र दोनों की' },
                    { en: 'the TFC curve', hi: 'TFC वक्र की' },
                    { en: 'only the TC curve, not the TVC curve', hi: 'केवल TC वक्र की, TVC की नहीं' },
                    { en: 'the AC curve', hi: 'AC वक्र की' }
                ],
                correctIndex: 0,
                explain: { en: 'MC = ΔTC/ΔQ = ΔTVC/ΔQ. Both curves have the same slope because fixed cost does not change with output.', hi: 'MC = ΔTC/ΔQ = ΔTVC/ΔQ। दोनों वक्रों की ढलान समान है क्योंकि स्थिर लागत उत्पादन के साथ नहीं बदलती।' },
                syllabusId: 'XI-B-U6-COST'
            },
            {
                level: 'apply',
                question: { en: 'A firm\'s TC is ₹300 when it produces 5 units and ₹340 when it produces 6 units. The marginal cost of the 6th unit is…', hi: 'एक फ़र्म की TC 5 इकाई पर ₹300 और 6 इकाई पर ₹340 है। 6ठी इकाई की सीमांत लागत है…' },
                options: [
                    { en: '₹40', hi: '₹40' },
                    { en: '₹340', hi: '₹340' },
                    { en: '₹56.67', hi: '₹56.67' },
                    { en: '₹60', hi: '₹60' }
                ],
                correctIndex: 0,
                explain: { en: 'MC = ΔTC/ΔQ = (340 − 300)/(6 − 5) = ₹40.', hi: 'MC = ΔTC/ΔQ = (340 − 300)/(6 − 5) = ₹40।' },
                syllabusId: 'XI-B-U6-COST',
                misconceptions: { 2: { en: '₹56.67 is the average cost (340 ÷ 6), not the marginal cost.', hi: '₹56.67 औसत लागत (340 ÷ 6) है, सीमांत लागत नहीं।' } }
            },
            {
                level: 'apply',
                question: { en: 'The rent of a factory (a fixed cost) goes up. Which of these does NOT change?', hi: 'किसी कारख़ाने का किराया (स्थिर लागत) बढ़ जाता है। इनमें से क्या नहीं बदलता?' },
                options: [
                    { en: 'Marginal Cost', hi: 'सीमांत लागत' },
                    { en: 'Total Cost', hi: 'कुल लागत' },
                    { en: 'Total Fixed Cost', hi: 'कुल स्थिर लागत' },
                    { en: 'Average Cost', hi: 'औसत लागत' }
                ],
                correctIndex: 0,
                explain: { en: 'MC and TVC depend only on how cost changes with output, so a rise in fixed cost leaves them unchanged. TFC, TC and AC all rise.', hi: 'MC और TVC केवल इस पर निर्भर हैं कि उत्पादन के साथ लागत कैसे बदलती है, इसलिए स्थिर लागत बढ़ने से वे नहीं बदलते। TFC, TC और AC सब बढ़ते हैं।' },
                syllabusId: 'XI-B-U6-COST'
            },
            {
                level: 'analyse',
                question: { en: 'Why do the TC and TVC curves have the same slope at every output?', hi: 'हर उत्पादन स्तर पर TC और TVC वक्रों की ढलान समान क्यों होती है?' },
                options: [
                    { en: 'Because TFC does not change with output, so ΔTC = ΔTVC', hi: 'क्योंकि TFC उत्पादन के साथ नहीं बदलती, इसलिए ΔTC = ΔTVC' },
                    { en: 'Because TC and TVC are the same curve', hi: 'क्योंकि TC और TVC एक ही वक्र हैं' },
                    { en: 'Because MC is always constant', hi: 'क्योंकि MC सदा स्थिर रहती है' },
                    { en: 'Because TVC includes fixed cost', hi: 'क्योंकि TVC में स्थिर लागत शामिल है' }
                ],
                correctIndex: 0,
                explain: { en: 'TC = TFC + TVC and TFC is a constant, so any change in TC equals the change in TVC. The curves are parallel, one lifted above the other by TFC.', hi: 'TC = TFC + TVC और TFC स्थिर है, इसलिए TC में हर परिवर्तन TVC के परिवर्तन के बराबर है। वक्र समानांतर हैं, एक दूसरे से TFC जितना ऊपर उठा हुआ।' },
                syllabusId: 'XI-B-U6-COST'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.TC !== 'number') return null;
                    const correct = Math.round(metrics.TC * 10) / 10;
                    const options = quizNumericOptions(correct, [metrics.TVC, metrics.TFC, metrics.TC + 20], { round: 1 });
                    return {
                        question: { en: `At an output of ${state.q} units the total fixed cost is ₹${state.fc} and the total variable cost is ₹${Math.round(metrics.TVC * 10) / 10}. What is the total cost?`, hi: `${state.q} इकाई उत्पादन पर कुल स्थिर लागत ₹${state.fc} और कुल परिवर्ती लागत ₹${Math.round(metrics.TVC * 10) / 10} है। कुल लागत क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `TC = TFC + TVC = ${state.fc} + ${Math.round(metrics.TVC * 10) / 10} = ₹${correct}.`, hi: `TC = TFC + TVC = ${state.fc} + ${Math.round(metrics.TVC * 10) / 10} = ₹${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['micro-elasticity-supply-methods'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Price elasticity of supply (Es) by the percentage-change method is…', hi: 'पूर्ति की कीमत लोच (Es) प्रतिशत-परिवर्तन विधि से है…' },
                options: [
                    { en: '%ΔQs ÷ %ΔP', hi: '%ΔQs ÷ %ΔP' },
                    { en: '%ΔP ÷ %ΔQs', hi: '%ΔP ÷ %ΔQs' },
                    { en: 'ΔQs ÷ ΔP', hi: 'ΔQs ÷ ΔP' },
                    { en: 'P × Qs', hi: 'P × Qs' }
                ],
                correctIndex: 0,
                explain: { en: 'Es = (percentage change in quantity supplied) ÷ (percentage change in price).', hi: 'Es = (पूर्ति की मात्रा में प्रतिशत परिवर्तन) ÷ (कीमत में प्रतिशत परिवर्तन)।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'remember',
                question: { en: 'For an ordinary upward-sloping supply curve, Es is…', hi: 'सामान्य ऊपर की ओर ढलान वाले पूर्ति वक्र के लिए Es है…' },
                options: [
                    { en: 'positive', hi: 'धनात्मक' },
                    { en: 'negative', hi: 'ऋणात्मक' },
                    { en: 'always exactly 1', hi: 'सदा ठीक 1' },
                    { en: 'always zero', hi: 'सदा शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'Price and quantity supplied move in the same direction, so %ΔQs and %ΔP have the same sign and Es is positive.', hi: 'कीमत और पूर्ति की मात्रा एक ही दिशा में चलती हैं, इसलिए %ΔQs और %ΔP का चिह्न समान है और Es धनात्मक है।' },
                syllabusId: 'XI-B-U6-SUPPLY',
                misconceptions: { 1: { en: 'Negative elasticity belongs to demand, where price and quantity move in opposite directions.', hi: 'ऋणात्मक लोच माँग में होती है, जहाँ कीमत और मात्रा विपरीत दिशा में चलती हैं।' } }
            },
            {
                level: 'understand',
                question: { en: 'A straight-line supply curve passing through the origin has Es…', hi: 'मूल बिंदु से गुज़रने वाली सरल रेखा पूर्ति वक्र की Es होती है…' },
                options: [
                    { en: 'equal to 1 at every point', hi: 'हर बिंदु पर 1 के बराबर' },
                    { en: 'less than 1', hi: '1 से कम' },
                    { en: 'greater than 1', hi: '1 से अधिक' },
                    { en: 'equal to 0', hi: '0 के बराबर' }
                ],
                correctIndex: 0,
                explain: { en: 'On such a line Q is always proportional to P, so %ΔQ = %ΔP and Es = 1 wherever you are.', hi: 'ऐसी रेखा पर Q सदा P के अनुपात में रहती है, इसलिए %ΔQ = %ΔP और आप जहाँ भी हों Es = 1।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'A straight-line supply curve that meets the quantity axis has Es…', hi: 'मात्रा अक्ष से मिलने वाली सरल रेखा पूर्ति वक्र की Es होती है…' },
                options: [
                    { en: 'less than 1 (inelastic)', hi: '1 से कम (बेलोचदार)' },
                    { en: 'equal to 1', hi: '1 के बराबर' },
                    { en: 'greater than 1 (elastic)', hi: '1 से अधिक (लोचदार)' },
                    { en: 'equal to ∞', hi: '∞ के बराबर' }
                ],
                correctIndex: 0,
                explain: { en: 'Quantity is already large when price is low, so a given % rise in price adds a smaller % to quantity: Es < 1.', hi: 'कम कीमत पर भी मात्रा पहले से अधिक है, इसलिए कीमत में दिया गया % वृद्धि मात्रा में कम % जोड़ता है: Es < 1।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'A straight-line supply curve that meets the price axis has Es…', hi: 'कीमत अक्ष से मिलने वाली सरल रेखा पूर्ति वक्र की Es होती है…' },
                options: [
                    { en: 'greater than 1 (elastic)', hi: '1 से अधिक (लोचदार)' },
                    { en: 'less than 1 (inelastic)', hi: '1 से कम (बेलोचदार)' },
                    { en: 'equal to 1', hi: '1 के बराबर' },
                    { en: 'equal to 0', hi: '0 के बराबर' }
                ],
                correctIndex: 0,
                explain: { en: 'Quantity starts near zero, so the same rise in price is a big % change in quantity: Es > 1.', hi: 'मात्रा शून्य के निकट से शुरू होती है, इसलिए कीमत में उतनी ही वृद्धि मात्रा में बड़ा % परिवर्तन है: Es > 1।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'remember',
                question: { en: 'A vertical supply curve shows supply that is…', hi: 'ऊर्ध्वाधर पूर्ति वक्र दर्शाता है कि पूर्ति…' },
                options: [
                    { en: 'perfectly inelastic (Es = 0)', hi: 'पूर्णतः बेलोचदार (Es = 0)' },
                    { en: 'perfectly elastic (Es = ∞)', hi: 'पूर्णतः लोचदार (Es = ∞)' },
                    { en: 'unit elastic (Es = 1)', hi: 'इकाई लोचदार (Es = 1)' },
                    { en: 'elastic (Es > 1)', hi: 'लोचदार (Es > 1)' }
                ],
                correctIndex: 0,
                explain: { en: 'The quantity supplied does not respond to price at all: %ΔQs = 0, so Es = 0.', hi: 'पूर्ति की मात्रा कीमत पर बिल्कुल प्रतिक्रिया नहीं करती: %ΔQs = 0, इसलिए Es = 0।' },
                syllabusId: 'XI-B-U6-SUPPLY',
                misconceptions: { 1: { en: 'A horizontal supply curve is the perfectly elastic one.', hi: 'क्षैतिज पूर्ति वक्र पूर्णतः लोचदार होता है।' } }
            },
            {
                level: 'apply',
                question: { en: 'The price of a good rises from ₹10 to ₹12 and the quantity supplied rises from 100 to 130 units. Es is…', hi: 'किसी वस्तु की कीमत ₹10 से ₹12 होती है और पूर्ति की मात्रा 100 से 130 इकाई हो जाती है। Es है…' },
                options: [
                    { en: '1.5 (elastic)', hi: '1.5 (लोचदार)' },
                    { en: '0.67 (inelastic)', hi: '0.67 (बेलोचदार)' },
                    { en: '1 (unit elastic)', hi: '1 (इकाई लोचदार)' },
                    { en: '30 (elastic)', hi: '30 (लोचदार)' }
                ],
                correctIndex: 0,
                explain: { en: '%ΔQs = 30/100 = 30%; %ΔP = 2/10 = 20%; Es = 30 ÷ 20 = 1.5 > 1: elastic.', hi: '%ΔQs = 30/100 = 30%; %ΔP = 2/10 = 20%; Es = 30 ÷ 20 = 1.5 > 1: लोचदार।' },
                syllabusId: 'XI-B-U6-SUPPLY',
                misconceptions: { 1: { en: 'This is the ratio upside down: Es = %ΔQs ÷ %ΔP.', hi: 'यह अनुपात उल्टा है: Es = %ΔQs ÷ %ΔP।' } }
            },
            {
                level: 'analyse',
                question: { en: 'Two straight supply lines have the same slope. One meets the price axis, the other meets the quantity axis. At the same price, which is more elastic?', hi: 'दो सरल पूर्ति रेखाओं की ढलान समान है। एक कीमत अक्ष से मिलती है, दूसरी मात्रा अक्ष से। समान कीमत पर कौन अधिक लोचदार है?' },
                options: [
                    { en: 'The one meeting the price axis', hi: 'जो कीमत अक्ष से मिलती है' },
                    { en: 'The one meeting the quantity axis', hi: 'जो मात्रा अक्ष से मिलती है' },
                    { en: 'Both are equally elastic because the slope is equal', hi: 'दोनों समान लोचदार हैं क्योंकि ढलान समान है' },
                    { en: 'Neither — elasticity cannot be compared', hi: 'कोई नहीं — लोच की तुलना नहीं हो सकती' }
                ],
                correctIndex: 0,
                explain: { en: 'Elasticity is a ratio of percentage changes, not the slope. The line meeting the price axis has a smaller starting quantity at the same price, so the same change in quantity is a larger percentage: Es > 1, while the other has Es < 1.', hi: 'लोच प्रतिशत परिवर्तनों का अनुपात है, ढलान नहीं। कीमत अक्ष से मिलने वाली रेखा पर समान कीमत पर प्रारंभिक मात्रा कम होती है, इसलिए मात्रा में वही परिवर्तन बड़ा प्रतिशत है: Es > 1, जबकि दूसरी की Es < 1।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.Es !== 'number' || metrics.Es === null) return null;
                    const correct = Math.round(metrics.Es * 100) / 100;
                    const options = quizNumericOptions(correct, [0.5, 1, 2], { round: 2 });
                    return {
                        question: { en: `On this straight-line supply curve the price changes from ₹${state.p0} to ₹${state.p1}. By the percentage method, what is Es?`, hi: `इस सरल रेखा पूर्ति वक्र पर कीमत ₹${state.p0} से ₹${state.p1} हो जाती है। प्रतिशत विधि से Es क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `%ΔQs ÷ %ΔP = ${Math.round(metrics.pctQ * 10) / 10}% ÷ ${Math.round(metrics.pctP * 10) / 10}%, so Es = ${correct}.`, hi: `%ΔQs ÷ %ΔP = ${Math.round(metrics.pctQ * 10) / 10}% ÷ ${Math.round(metrics.pctP * 10) / 10}%, अतः Es = ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['micro-market-supply'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The market supply schedule is obtained by…', hi: 'बाज़ार पूर्ति अनुसूची प्राप्त की जाती है…' },
                options: [
                    { en: 'Adding the quantities supplied by all firms at each price', hi: 'हर कीमत पर सभी फ़र्मों द्वारा पूर्ति की गई मात्राओं को जोड़कर' },
                    { en: 'Adding the prices charged by all firms at each quantity', hi: 'हर मात्रा पर सभी फ़र्मों द्वारा ली गई कीमतों को जोड़कर' },
                    { en: 'Taking the average of the individual supply schedules', hi: 'व्यक्तिगत पूर्ति अनुसूचियों का औसत लेकर' },
                    { en: 'Multiplying price by quantity for each firm', hi: 'हर फ़र्म के लिए कीमत को मात्रा से गुणा करके' }
                ],
                correctIndex: 0,
                explain: { en: 'Market supply = the sum of individual quantities supplied at the SAME price (horizontal summation). Prices are never added.', hi: 'बाज़ार पूर्ति = एक ही कीमत पर व्यक्तिगत पूर्ति की गई मात्राओं का योग (क्षैतिज योग)। कीमतें कभी नहीं जोड़ी जातीं।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'remember',
                question: { en: 'The law of supply says that, other things remaining constant, as the price of a good rises, quantity supplied…', hi: 'पूर्ति का नियम कहता है कि अन्य बातें स्थिर रहने पर, वस्तु की कीमत बढ़ने पर पूर्ति की मात्रा…' },
                options: [
                    { en: 'rises', hi: 'बढ़ती है' },
                    { en: 'falls', hi: 'घटती है' },
                    { en: 'stays the same', hi: 'वही रहती है' },
                    { en: 'falls to zero', hi: 'शून्य हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Higher price makes production more profitable, so firms supply more: a positive relation, hence an upward-sloping supply curve.', hi: 'ऊँची कीमत उत्पादन को अधिक लाभकारी बनाती है, इसलिए फ़र्में अधिक पूर्ति करती हैं: धनात्मक संबंध, अतः ऊपर की ओर ढलान वाला पूर्ति वक्र।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'Compared with each individual supply curve, the market supply curve is…', hi: 'हर व्यक्तिगत पूर्ति वक्र की तुलना में, बाज़ार पूर्ति वक्र…' },
                options: [
                    { en: 'Further to the right and flatter', hi: 'अधिक दाईं ओर और अधिक चपटा होता है' },
                    { en: 'Further to the left and steeper', hi: 'अधिक बाईं ओर और अधिक ढलवाँ होता है' },
                    { en: 'Exactly the same as the largest firm\'s curve', hi: 'सबसे बड़ी फ़र्म के वक्र के बिल्कुल समान होता है' },
                    { en: 'Downward sloping', hi: 'नीचे की ओर ढलान वाला होता है' }
                ],
                correctIndex: 0,
                explain: { en: 'At every price the market supplies at least as much as any one firm, and a price rise adds the extra output of all firms, so the market curve lies to the right and is flatter.', hi: 'हर कीमत पर बाज़ार किसी एक फ़र्म से कम पूर्ति नहीं करता, और कीमत बढ़ने पर सभी फ़र्मों का अतिरिक्त उत्पादन जुड़ता है, इसलिए बाज़ार वक्र दाईं ओर और अधिक चपटा होता है।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'apply',
                question: { en: 'At ₹10, firm A supplies 4 units, firm B supplies 6 units and firm C supplies 0 units. Market supply at ₹10 is…', hi: '₹10 पर, फ़र्म A 4 इकाई, फ़र्म B 6 इकाई और फ़र्म C 0 इकाई की पूर्ति करती है। ₹10 पर बाज़ार पूर्ति है…' },
                options: [
                    { en: '10 units', hi: '10 इकाई' },
                    { en: '30 units', hi: '30 इकाई' },
                    { en: '3.33 units', hi: '3.33 इकाई' },
                    { en: '40 units', hi: '40 इकाई' }
                ],
                correctIndex: 0,
                explain: { en: '4 + 6 + 0 = 10 units: add the quantities at the same price.', hi: '4 + 6 + 0 = 10 इकाई: एक ही कीमत पर मात्राएँ जोड़ें।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'The market supply curve has a kink at a price where…', hi: 'बाज़ार पूर्ति वक्र उस कीमत पर मुड़ता है जहाँ…' },
                options: [
                    { en: 'another firm starts supplying', hi: 'कोई और फ़र्म पूर्ति शुरू करती है' },
                    { en: 'a firm stops paying tax', hi: 'कोई फ़र्म कर देना बंद कर देती है' },
                    { en: 'demand becomes elastic', hi: 'माँग लोचदार हो जाती है' },
                    { en: 'the law of supply stops holding', hi: 'पूर्ति का नियम लागू होना बंद हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Below its lowest acceptable price a firm supplies nothing. When the price reaches that level the firm joins the market and the curve becomes flatter from there on.', hi: 'अपनी न्यूनतम स्वीकार्य कीमत से नीचे फ़र्म कुछ पूर्ति नहीं करती। कीमत उस स्तर पर पहुँचने पर फ़र्म बाज़ार में आ जाती है और वहाँ से वक्र अधिक चपटा हो जाता है।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'A new firm enters the industry. What happens to the market supply curve?', hi: 'उद्योग में एक नई फ़र्म आती है। बाज़ार पूर्ति वक्र का क्या होता है?' },
                options: [
                    { en: 'It shifts to the right (increase in market supply)', hi: 'यह दाईं ओर खिसकता है (बाज़ार पूर्ति में वृद्धि)' },
                    { en: 'It shifts to the left', hi: 'यह बाईं ओर खिसकता है' },
                    { en: 'There is a movement up along the same curve', hi: 'उसी वक्र पर ऊपर संचलन होता है' },
                    { en: 'Nothing changes', hi: 'कुछ नहीं बदलता' }
                ],
                correctIndex: 0,
                explain: { en: 'The number of firms is a determinant of market supply. More firms means a larger quantity at every price: the curve shifts right.', hi: 'फ़र्मों की संख्या बाज़ार पूर्ति का निर्धारक है। अधिक फ़र्मों का अर्थ हर कीमत पर अधिक मात्रा: वक्र दाईं ओर खिसकता है।' },
                syllabusId: 'XI-B-U6-SUPPLY',
                misconceptions: { 2: { en: 'A movement along the curve needs a change in the good\'s own price, not in the number of firms.', hi: 'वक्र पर संचलन के लिए वस्तु की अपनी कीमत बदलनी चाहिए, फ़र्मों की संख्या नहीं।' } }
            },
            {
                level: 'apply',
                question: { en: 'At ₹6, firm A supplies 4 units, firm B supplies 3 units and firm C supplies 0 units. Market supply at ₹6 is…', hi: '₹6 पर, फ़र्म A 4 इकाई, फ़र्म B 3 इकाई और फ़र्म C 0 इकाई की पूर्ति करती है। ₹6 पर बाज़ार पूर्ति है…' },
                options: [
                    { en: '7 units', hi: '7 इकाई' },
                    { en: '12 units', hi: '12 इकाई' },
                    { en: '2.33 units', hi: '2.33 इकाई' },
                    { en: '4 units', hi: '4 इकाई' }
                ],
                correctIndex: 0,
                explain: { en: '4 + 3 + 0 = 7 units.', hi: '4 + 3 + 0 = 7 इकाई।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'understand',
                question: { en: 'Which of these is a determinant of MARKET supply but not of any single firm\'s supply schedule?', hi: 'इनमें से कौन बाज़ार पूर्ति का निर्धारक है पर किसी एक फ़र्म की पूर्ति अनुसूची का नहीं?' },
                options: [
                    { en: 'The number of firms', hi: 'फ़र्मों की संख्या' },
                    { en: 'Technology', hi: 'तकनीक' },
                    { en: 'Input prices', hi: 'आगत कीमतें' },
                    { en: 'Taxes on the good', hi: 'वस्तु पर कर' }
                ],
                correctIndex: 0,
                explain: { en: 'Technology, input prices and taxes change each firm\'s supply. Only the number of firms matters purely because the market adds firms up.', hi: 'तकनीक, आगत कीमतें और कर हर फ़र्म की पूर्ति बदलते हैं। केवल फ़र्मों की संख्या इसलिए मायने रखती है कि बाज़ार फ़र्मों को जोड़ता है।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'In a firm\'s schedule, the quantity supplied at ₹8 is LOWER than at ₹6. Which rule does this break?', hi: 'किसी फ़र्म की अनुसूची में ₹8 पर पूर्ति की मात्रा ₹6 से कम है। यह किस नियम को तोड़ता है?' },
                options: [
                    { en: 'The law of supply', hi: 'पूर्ति का नियम' },
                    { en: 'The law of demand', hi: 'माँग का नियम' },
                    { en: 'The law of diminishing marginal utility', hi: 'ह्रासमान सीमांत उपयोगिता का नियम' },
                    { en: 'Nothing — it is allowed', hi: 'कुछ नहीं — यह स्वीकार्य है' }
                ],
                correctIndex: 0,
                explain: { en: 'The law of supply says a higher price brings a higher (or equal) quantity supplied, other things constant.', hi: 'पूर्ति का नियम कहता है कि अन्य बातें स्थिर होने पर ऊँची कीमत पर पूर्ति की मात्रा अधिक (या समान) होती है।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            },
            {
                level: 'analyse',
                question: { en: 'Firm C leaves the market and the other firms are unchanged. At every price, market supply…', hi: 'फ़र्म C बाज़ार छोड़ देती है और अन्य फ़र्में वही रहती हैं। हर कीमत पर बाज़ार पूर्ति…' },
                options: [
                    { en: 'falls or stays the same, so the curve shifts left', hi: 'घटती है या वही रहती है, इसलिए वक्र बाईं ओर खिसकता है' },
                    { en: 'rises, so the curve shifts right', hi: 'बढ़ती है, इसलिए वक्र दाईं ओर खिसकता है' },
                    { en: 'is unchanged', hi: 'अपरिवर्तित रहती है' },
                    { en: 'becomes zero', hi: 'शून्य हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'C\'s quantity is removed from every sum, so the market supplies less at each price where C was supplying: a leftward shift.', hi: 'हर योग से C की मात्रा हट जाती है, इसलिए जिन कीमतों पर C पूर्ति करती थी वहाँ बाज़ार कम पूर्ति करता है: बाईं ओर खिसकाव।' },
                syllabusId: 'XI-B-U6-SUPPLY'
            }
        ],
        applyTemplates: []
    };
    QUIZ_BANK['micro-revenue-curves'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Average Revenue (AR) is equal to…', hi: 'औसत आगम (AR) बराबर है…' },
                options: [
                    { en: 'Price', hi: 'कीमत' },
                    { en: 'Marginal Revenue', hi: 'सीमांत आगम' },
                    { en: 'Total Revenue × Quantity', hi: 'कुल आगम × मात्रा' },
                    { en: 'Total Cost ÷ Quantity', hi: 'कुल लागत ÷ मात्रा' }
                ],
                correctIndex: 0,
                explain: { en: 'AR = TR ÷ Q = (P × Q) ÷ Q = P, so AR is the price per unit.', hi: 'AR = TR ÷ Q = (P × Q) ÷ Q = P, इसलिए AR प्रति इकाई कीमत है।' },
                syllabusId: 'XI-B-U6-REVENUE'
            },
            {
                level: 'remember',
                question: { en: 'Marginal Revenue is the…', hi: 'सीमांत आगम है…' },
                options: [
                    { en: 'addition to total revenue from selling one more unit', hi: 'एक और इकाई बेचने से कुल आगम में वृद्धि' },
                    { en: 'total revenue divided by output', hi: 'कुल आगम को उत्पादन से भाग देना' },
                    { en: 'price of the last unit only', hi: 'केवल अंतिम इकाई की कीमत' },
                    { en: 'total revenue minus total cost', hi: 'कुल आगम घटा कुल लागत' }
                ],
                correctIndex: 0,
                explain: { en: 'MR = ΔTR ÷ ΔQ — the slope of the TR curve.', hi: 'MR = ΔTR ÷ ΔQ — TR वक्र की ढलान।' },
                syllabusId: 'XI-B-U6-REVENUE',
                misconceptions: { 2: { en: 'The price of the last unit equals MR only for a price-taker.', hi: 'अंतिम इकाई की कीमत MR के बराबर केवल कीमत-स्वीकारक के लिए होती है।' } }
            },
            {
                level: 'understand',
                question: { en: 'For a firm in perfect competition (a price-taker), the relation between AR and MR is…', hi: 'पूर्ण प्रतियोगिता वाली फ़र्म (कीमत-स्वीकारक) के लिए AR और MR का संबंध है…' },
                options: [
                    { en: 'AR = MR = Price', hi: 'AR = MR = कीमत' },
                    { en: 'MR < AR', hi: 'MR < AR' },
                    { en: 'MR > AR', hi: 'MR > AR' },
                    { en: 'MR = 0', hi: 'MR = 0' }
                ],
                correctIndex: 0,
                explain: { en: 'Every extra unit sells at the same market price, so it adds exactly the price to revenue: MR = AR = P (a horizontal line).', hi: 'हर अतिरिक्त इकाई उसी बाज़ार कीमत पर बिकती है, इसलिए आगम में ठीक कीमत जुड़ती है: MR = AR = P (क्षैतिज रेखा)।' },
                syllabusId: 'XI-B-U6-REVENUE'
            },
            {
                level: 'understand',
                question: { en: 'When AR slopes downward, MR is…', hi: 'जब AR नीचे की ओर ढलान वाला हो, तब MR है…' },
                options: [
                    { en: 'below AR', hi: 'AR से नीचे' },
                    { en: 'above AR', hi: 'AR से ऊपर' },
                    { en: 'equal to AR', hi: 'AR के बराबर' },
                    { en: 'always zero', hi: 'सदा शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'To sell more, the firm lowers the price on all units, so the extra revenue is less than the price: MR < AR.', hi: 'अधिक बेचने के लिए फ़र्म सभी इकाइयों की कीमत घटाती है, इसलिए अतिरिक्त आगम कीमत से कम है: MR < AR।' },
                syllabusId: 'XI-B-U6-REVENUE'
            },
            {
                level: 'understand',
                question: { en: 'Total Revenue is at its maximum where…', hi: 'कुल आगम अधिकतम होता है जहाँ…' },
                options: [
                    { en: 'MR = 0', hi: 'MR = 0' },
                    { en: 'MR = AR', hi: 'MR = AR' },
                    { en: 'AR = 0', hi: 'AR = 0' },
                    { en: 'MR is at its maximum', hi: 'MR अधिकतम हो' }
                ],
                correctIndex: 0,
                explain: { en: 'TR rises while MR is positive and falls when MR is negative, so it peaks where MR = 0.', hi: 'जब तक MR धनात्मक है TR बढ़ता है और MR ऋणात्मक होने पर घटता है, इसलिए यह MR = 0 पर शिखर पर होता है।' },
                syllabusId: 'XI-B-U6-REVENUE',
                misconceptions: { 1: { en: 'MR = AR happens at the very first unit, not at the TR maximum.', hi: 'MR = AR पहली इकाई पर होता है, TR के अधिकतम पर नहीं।' } }
            },
            {
                level: 'apply',
                question: { en: 'A firm sells 4 units at ₹20 each and 5 units at ₹18 each. The marginal revenue of the 5th unit is…', hi: 'एक फ़र्म 4 इकाई ₹20 प्रति इकाई पर और 5 इकाई ₹18 प्रति इकाई पर बेचती है। 5वीं इकाई का सीमांत आगम है…' },
                options: [
                    { en: '₹10', hi: '₹10' },
                    { en: '₹18', hi: '₹18' },
                    { en: '₹90', hi: '₹90' },
                    { en: '₹2', hi: '₹2' }
                ],
                correctIndex: 0,
                explain: { en: 'TR at 4 units = 80; TR at 5 units = 90; MR = 90 − 80 = ₹10 (less than the price ₹18).', hi: '4 इकाई पर TR = 80; 5 इकाई पर TR = 90; MR = 90 − 80 = ₹10 (कीमत ₹18 से कम)।' },
                syllabusId: 'XI-B-U6-REVENUE',
                misconceptions: { 1: { en: '₹18 is the price (AR), not the marginal revenue.', hi: '₹18 कीमत (AR) है, सीमांत आगम नहीं।' } }
            },
            {
                level: 'analyse',
                question: { en: 'MR is negative at some output. What must be happening to TR?', hi: 'किसी उत्पादन स्तर पर MR ऋणात्मक है। TR का क्या हो रहा होगा?' },
                options: [
                    { en: 'TR is falling', hi: 'TR घट रहा है' },
                    { en: 'TR is rising', hi: 'TR बढ़ रहा है' },
                    { en: 'TR is at zero', hi: 'TR शून्य है' },
                    { en: 'TR is unchanged', hi: 'TR अपरिवर्तित है' }
                ],
                correctIndex: 0,
                explain: { en: 'MR is the slope of TR. A negative slope means each extra unit reduces total revenue.', hi: 'MR, TR की ढलान है। ऋणात्मक ढलान का अर्थ है कि हर अतिरिक्त इकाई कुल आगम घटाती है।' },
                syllabusId: 'XI-B-U6-REVENUE'
            },
            {
                level: 'analyse',
                question: { en: 'Why can a price-taking firm never reach a maximum of total revenue by selling more?', hi: 'कीमत-स्वीकारक फ़र्म अधिक बेचकर कुल आगम का अधिकतम बिंदु क्यों नहीं पा सकती?' },
                options: [
                    { en: 'MR = price > 0, so TR keeps rising with output', hi: 'MR = कीमत > 0, इसलिए TR उत्पादन के साथ बढ़ता रहता है' },
                    { en: 'Its MR is zero', hi: 'इसका MR शून्य है' },
                    { en: 'Its AR falls as output rises', hi: 'उत्पादन बढ़ने पर इसका AR घटता है' },
                    { en: 'Its TR is always constant', hi: 'इसका TR सदा स्थिर रहता है' }
                ],
                correctIndex: 0,
                explain: { en: 'With a constant price, every extra unit adds the price to TR, so TR is a rising straight line with no peak. (Output is limited by costs, not by revenue.)', hi: 'कीमत स्थिर होने पर हर अतिरिक्त इकाई TR में कीमत जोड़ती है, इसलिए TR बिना शिखर की बढ़ती सरल रेखा है। (उत्पादन लागत से सीमित होता है, आगम से नहीं।)' },
                syllabusId: 'XI-B-U6-REVENUE'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || metrics.perfect) return null;
                    const correct = Math.round(metrics.MR * 10) / 10;
                    const options = quizNumericOptions(correct, [metrics.AR, metrics.TR / state.q / 2, metrics.MR + 20], { round: 1 });
                    return {
                        question: { en: `A firm faces AR = 100 − 5Q. At Q = ${state.q}, what is marginal revenue?`, hi: `एक फ़र्म का AR = 100 − 5Q है। Q = ${state.q} पर सीमांत आगम क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `TR = 100Q − 5Q², so MR = 100 − 10Q = 100 − 10 × ${state.q} = ₹${correct} (AR is ₹${metrics.AR}).`, hi: `TR = 100Q − 5Q², इसलिए MR = 100 − 10Q = 100 − 10 × ${state.q} = ₹${correct} (AR ₹${metrics.AR} है)।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['micro-price-taker'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Which of these is a feature of perfect competition?', hi: 'इनमें से कौन पूर्ण प्रतियोगिता की विशेषता है?' },
                options: [
                    { en: 'A large number of buyers and sellers', hi: 'क्रेताओं और विक्रेताओं की बड़ी संख्या' },
                    { en: 'A single seller', hi: 'एक ही विक्रेता' },
                    { en: 'Differentiated products', hi: 'विभेदित उत्पाद' },
                    { en: 'Barriers to entry', hi: 'प्रवेश में बाधाएँ' }
                ],
                correctIndex: 0,
                explain: { en: 'Perfect competition has many buyers and sellers, identical products, free entry and exit and perfect information.', hi: 'पूर्ण प्रतियोगिता में बहुत क्रेता-विक्रेता, एकसमान उत्पाद, प्रवेश-निकास की स्वतंत्रता और पूर्ण जानकारी होती है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'remember',
                question: { en: 'A firm in perfect competition is called a price-taker because…', hi: 'पूर्ण प्रतियोगिता की फ़र्म को कीमत-स्वीकारक इसलिए कहते हैं क्योंकि…' },
                options: [
                    { en: 'the market price is set by market demand and supply and it must accept it', hi: 'बाज़ार कीमत बाज़ार माँग और पूर्ति से तय होती है और उसे वही माननी पड़ती है' },
                    { en: 'the government fixes its price', hi: 'सरकार उसकी कीमत तय करती है' },
                    { en: 'it can charge any price it likes', hi: 'वह जो चाहे कीमत ले सकती है' },
                    { en: 'it has no costs', hi: 'उसकी कोई लागत नहीं होती' }
                ],
                correctIndex: 0,
                explain: { en: 'No single firm is big enough to influence the price, so each takes the market price as given.', hi: 'कोई एक फ़र्म इतनी बड़ी नहीं कि कीमत को प्रभावित कर सके, इसलिए हर फ़र्म बाज़ार कीमत को दिया हुआ मानती है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'understand',
                question: { en: 'The demand curve facing a single firm in perfect competition is…', hi: 'पूर्ण प्रतियोगिता में एक फ़र्म के सामने माँग वक्र होता है…' },
                options: [
                    { en: 'a horizontal line at the market price', hi: 'बाज़ार कीमत पर क्षैतिज रेखा' },
                    { en: 'a vertical line', hi: 'ऊर्ध्वाधर रेखा' },
                    { en: 'downward sloping', hi: 'नीचे की ओर ढलान वाला' },
                    { en: 'upward sloping', hi: 'ऊपर की ओर ढलान वाला' }
                ],
                correctIndex: 0,
                explain: { en: 'The firm can sell any quantity at the market price and none at a higher price: a perfectly elastic (horizontal) demand curve.', hi: 'फ़र्म बाज़ार कीमत पर कोई भी मात्रा बेच सकती है और ऊँची कीमत पर कुछ नहीं: पूर्णतः लोचदार (क्षैतिज) माँग वक्र।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP',
                misconceptions: { 1: { en: 'A vertical line is perfectly inelastic demand.', hi: 'ऊर्ध्वाधर रेखा पूर्णतः बेलोचदार माँग है।' } }
            },
            {
                level: 'understand',
                question: { en: 'Why does a perfectly competitive firm that asks a price above the market price sell nothing?', hi: 'बाज़ार कीमत से ऊपर कीमत माँगने वाली पूर्ण प्रतियोगी फ़र्म कुछ क्यों नहीं बेच पाती?' },
                options: [
                    { en: 'Products are identical and buyers are informed, so buyers go to rivals', hi: 'उत्पाद एकसमान हैं और क्रेता जानकार हैं, इसलिए क्रेता प्रतिद्वंद्वियों के पास चले जाते हैं' },
                    { en: 'The law forbids it', hi: 'कानून इसे मना करता है' },
                    { en: 'Its costs are too high', hi: 'उसकी लागत बहुत अधिक है' },
                    { en: 'Demand is inelastic', hi: 'माँग बेलोचदार है' }
                ],
                correctIndex: 0,
                explain: { en: 'Identical products and perfect information mean buyers can get the same good at the market price from many other sellers.', hi: 'एकसमान उत्पाद और पूर्ण जानकारी का अर्थ है कि क्रेता वही वस्तु बाज़ार कीमत पर बहुत से अन्य विक्रेताओं से पा सकते हैं।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'apply',
                question: { en: 'A government licence limits a town to five pharmacies. Which feature of perfect competition is missing?', hi: 'सरकारी लाइसेंस किसी कस्बे को पाँच दवा दुकानों तक सीमित करता है। पूर्ण प्रतियोगिता की कौन-सी विशेषता अनुपस्थित है?' },
                options: [
                    { en: 'Free entry and exit', hi: 'प्रवेश और निकास की स्वतंत्रता' },
                    { en: 'Identical products', hi: 'एकसमान उत्पाद' },
                    { en: 'Perfect information', hi: 'पूर्ण जानकारी' },
                    { en: 'Many buyers', hi: 'बहुत से क्रेता' }
                ],
                correctIndex: 0,
                explain: { en: 'The licence is a barrier to entry.', hi: 'लाइसेंस प्रवेश में बाधा है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'apply',
                question: { en: 'A firm in perfect competition faces a market price of ₹50. What are its AR and MR?', hi: 'पूर्ण प्रतियोगिता की एक फ़र्म के सामने बाज़ार कीमत ₹50 है। उसका AR और MR क्या है?' },
                options: [
                    { en: 'AR = ₹50 and MR = ₹50', hi: 'AR = ₹50 और MR = ₹50' },
                    { en: 'AR = ₹50 and MR < ₹50', hi: 'AR = ₹50 और MR < ₹50' },
                    { en: 'AR = ₹25 and MR = ₹50', hi: 'AR = ₹25 और MR = ₹50' },
                    { en: 'AR = ₹0 and MR = ₹50', hi: 'AR = ₹0 और MR = ₹50' }
                ],
                correctIndex: 0,
                explain: { en: 'Every extra unit sells at ₹50, so MR = AR = price = ₹50.', hi: 'हर अतिरिक्त इकाई ₹50 पर बिकती है, इसलिए MR = AR = कीमत = ₹50।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'analyse',
                question: { en: 'As the number of firms in a market rises, what happens to the price effect of ONE firm doubling its output?', hi: 'बाज़ार में फ़र्मों की संख्या बढ़ने पर एक फ़र्म द्वारा उत्पादन दुगुना करने का कीमत पर असर कैसे बदलता है?' },
                options: [
                    { en: 'It becomes smaller and smaller, approaching zero', hi: 'यह छोटा होता जाता है और शून्य के निकट पहुँचता है' },
                    { en: 'It becomes larger', hi: 'यह बड़ा होता है' },
                    { en: 'It does not change', hi: 'यह नहीं बदलता' },
                    { en: 'It becomes negative', hi: 'यह ऋणात्मक हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'One firm\'s output is about 1/N of the market, so the shift in supply it causes — and the price fall — shrinks as N grows. That is why many small firms are price-takers.', hi: 'एक फ़र्म का उत्पादन बाज़ार का लगभग 1/N है, इसलिए उसके कारण पूर्ति में खिसकाव — और कीमत में गिरावट — N बढ़ने पर घटती है। इसीलिए बहुत सी छोटी फ़र्में कीमत-स्वीकारक होती हैं।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'analyse',
                question: { en: 'Why is it said that perfect competition is a benchmark rather than a description of most real markets?', hi: 'यह क्यों कहा जाता है कि पूर्ण प्रतियोगिता अधिकांश वास्तविक बाज़ारों का वर्णन नहीं, बल्कि एक मानक है?' },
                options: [
                    { en: 'Few real markets meet all four conditions at once', hi: 'कम ही वास्तविक बाज़ार एक साथ चारों शर्तें पूरी करते हैं' },
                    { en: 'Because it only applies to the long run', hi: 'क्योंकि यह केवल दीर्घकाल पर लागू है' },
                    { en: 'Because firms never earn profit in it', hi: 'क्योंकि इसमें फ़र्में कभी लाभ नहीं कमातीं' },
                    { en: 'Because the government runs it', hi: 'क्योंकि सरकार इसे चलाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Real markets usually have some branding, barriers or imperfect information. Perfect competition is the clean case used to analyse price determination.', hi: 'वास्तविक बाज़ारों में प्रायः कुछ ब्रांडिंग, बाधाएँ या अपूर्ण जानकारी होती है। पूर्ण प्रतियोगिता कीमत निर्धारण के विश्लेषण के लिए प्रयुक्त शुद्ध स्थिति है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || metrics.view !== 'market') return null;
                    const correct = Math.round(metrics.firmQ * 100) / 100;
                    const options = quizNumericOptions(correct, [metrics.Q, correct * 2, correct / 2], { round: 2 });
                    return {
                        question: { en: `The market quantity is ${Math.round(metrics.Q * 10) / 10} units and there are ${state.n} equal firms. What is each firm's output?`, hi: `बाज़ार मात्रा ${Math.round(metrics.Q * 10) / 10} इकाई है और ${state.n} समान फ़र्में हैं। हर फ़र्म का उत्पादन क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Q* ÷ N = ${Math.round(metrics.Q * 10) / 10} ÷ ${state.n} = ${correct} units — a tiny share, which is why one firm cannot move the price.`, hi: `Q* ÷ N = ${Math.round(metrics.Q * 10) / 10} ÷ ${state.n} = ${correct} इकाई — बहुत छोटा हिस्सा, इसीलिए एक फ़र्म कीमत नहीं हिला सकती।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['micro-pc-features'] = {
        static: [
            {
                level: 'understand',
                question: { en: "Why must products be homogeneous (identical) in perfect competition?", hi: "पूर्ण प्रतियोगिता में उत्पाद समरूप (एकसमान) क्यों होने चाहिए?" },
                options: [
                    { en: "So buyers have no reason to prefer one seller, and no firm can charge more than the rest", hi: "ताकि क्रेताओं के पास किसी एक विक्रेता को चुनने का कारण न रहे, और कोई फ़र्म दूसरों से अधिक कीमत न ले सके" },
                    { en: "So all firms have the same costs", hi: "ताकि सभी फ़र्मों की लागत समान हो" },
                    { en: "So the government can fix the price", hi: "ताकि सरकार कीमत तय कर सके" },
                    { en: "So there is only one seller", hi: "ताकि केवल एक विक्रेता रहे" }
                ],
                correctIndex: 0,
                explain: { en: "With identical goods, a seller asking even slightly more loses every buyer to rivals.", hi: "एकसमान वस्तुओं में थोड़ी भी ऊँची कीमत माँगने वाला विक्रेता सारे क्रेता प्रतिद्वंद्वियों के हाथों खो देता है।" }
            },
            {
                level: 'analyse',
                question: { en: "If abnormal profits are earned in a perfectly competitive market, what does free entry lead to in the long run?", hi: "यदि पूर्ण प्रतियोगी बाज़ार में असामान्य लाभ हो, तो प्रवेश की स्वतंत्रता दीर्घकाल में क्या करती है?" },
                options: [
                    { en: "New firms enter, supply rises and the price falls until abnormal profit disappears", hi: "नई फ़र्में आती हैं, पूर्ति बढ़ती है और कीमत तब तक गिरती है जब तक असामान्य लाभ समाप्त नहीं हो जाता" },
                    { en: "The price rises further", hi: "कीमत और बढ़ती है" },
                    { en: "Existing firms leave", hi: "मौजूदा फ़र्में बाहर चली जाती हैं" },
                    { en: "Nothing changes", hi: "कुछ नहीं बदलता" }
                ],
                correctIndex: 0,
                explain: { en: "Profits attract entrants; more supply pushes the price down until only normal profit remains.", hi: "लाभ नई फ़र्मों को खींचता है; अधिक पूर्ति कीमत को तब तक गिराती है जब तक केवल सामान्य लाभ नहीं बचता।" }
            },
            {
                level: 'remember',
                question: { en: 'Which of these is a feature of perfect competition?', hi: 'इनमें से कौन पूर्ण प्रतियोगिता की विशेषता है?' },
                options: [
                    { en: 'A large number of buyers and sellers', hi: 'क्रेताओं और विक्रेताओं की बड़ी संख्या' },
                    { en: 'A single seller', hi: 'एक ही विक्रेता' },
                    { en: 'Differentiated products', hi: 'विभेदित उत्पाद' },
                    { en: 'Barriers to entry', hi: 'प्रवेश में बाधाएँ' }
                ],
                correctIndex: 0,
                explain: { en: 'Perfect competition has many buyers and sellers, identical products, free entry and exit and perfect information.', hi: 'पूर्ण प्रतियोगिता में बहुत क्रेता-विक्रेता, एकसमान उत्पाद, प्रवेश-निकास की स्वतंत्रता और पूर्ण जानकारी होती है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'remember',
                question: { en: 'A firm in perfect competition is called a price-taker because…', hi: 'पूर्ण प्रतियोगिता की फ़र्म को कीमत-स्वीकारक इसलिए कहते हैं क्योंकि…' },
                options: [
                    { en: 'the market price is set by market demand and supply and it must accept it', hi: 'बाज़ार कीमत बाज़ार माँग और पूर्ति से तय होती है और उसे वही माननी पड़ती है' },
                    { en: 'the government fixes its price', hi: 'सरकार उसकी कीमत तय करती है' },
                    { en: 'it can charge any price it likes', hi: 'वह जो चाहे कीमत ले सकती है' },
                    { en: 'it has no costs', hi: 'उसकी कोई लागत नहीं होती' }
                ],
                correctIndex: 0,
                explain: { en: 'No single firm is big enough to influence the price, so each takes the market price as given.', hi: 'कोई एक फ़र्म इतनी बड़ी नहीं कि कीमत को प्रभावित कर सके, इसलिए हर फ़र्म बाज़ार कीमत को दिया हुआ मानती है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'understand',
                question: { en: 'The demand curve facing a single firm in perfect competition is…', hi: 'पूर्ण प्रतियोगिता में एक फ़र्म के सामने माँग वक्र होता है…' },
                options: [
                    { en: 'a horizontal line at the market price', hi: 'बाज़ार कीमत पर क्षैतिज रेखा' },
                    { en: 'a vertical line', hi: 'ऊर्ध्वाधर रेखा' },
                    { en: 'downward sloping', hi: 'नीचे की ओर ढलान वाला' },
                    { en: 'upward sloping', hi: 'ऊपर की ओर ढलान वाला' }
                ],
                correctIndex: 0,
                explain: { en: 'The firm can sell any quantity at the market price and none at a higher price: a perfectly elastic (horizontal) demand curve.', hi: 'फ़र्म बाज़ार कीमत पर कोई भी मात्रा बेच सकती है और ऊँची कीमत पर कुछ नहीं: पूर्णतः लोचदार (क्षैतिज) माँग वक्र।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP',
                misconceptions: { 1: { en: 'A vertical line is perfectly inelastic demand.', hi: 'ऊर्ध्वाधर रेखा पूर्णतः बेलोचदार माँग है।' } }
            },
            {
                level: 'understand',
                question: { en: 'Why does a perfectly competitive firm that asks a price above the market price sell nothing?', hi: 'बाज़ार कीमत से ऊपर कीमत माँगने वाली पूर्ण प्रतियोगी फ़र्म कुछ क्यों नहीं बेच पाती?' },
                options: [
                    { en: 'Products are identical and buyers are informed, so buyers go to rivals', hi: 'उत्पाद एकसमान हैं और क्रेता जानकार हैं, इसलिए क्रेता प्रतिद्वंद्वियों के पास चले जाते हैं' },
                    { en: 'The law forbids it', hi: 'कानून इसे मना करता है' },
                    { en: 'Its costs are too high', hi: 'उसकी लागत बहुत अधिक है' },
                    { en: 'Demand is inelastic', hi: 'माँग बेलोचदार है' }
                ],
                correctIndex: 0,
                explain: { en: 'Identical products and perfect information mean buyers can get the same good at the market price from many other sellers.', hi: 'एकसमान उत्पाद और पूर्ण जानकारी का अर्थ है कि क्रेता वही वस्तु बाज़ार कीमत पर बहुत से अन्य विक्रेताओं से पा सकते हैं।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'apply',
                question: { en: 'A government licence limits a town to five pharmacies. Which feature of perfect competition is missing?', hi: 'सरकारी लाइसेंस किसी कस्बे को पाँच दवा दुकानों तक सीमित करता है। पूर्ण प्रतियोगिता की कौन-सी विशेषता अनुपस्थित है?' },
                options: [
                    { en: 'Free entry and exit', hi: 'प्रवेश और निकास की स्वतंत्रता' },
                    { en: 'Identical products', hi: 'एकसमान उत्पाद' },
                    { en: 'Perfect information', hi: 'पूर्ण जानकारी' },
                    { en: 'Many buyers', hi: 'बहुत से क्रेता' }
                ],
                correctIndex: 0,
                explain: { en: 'The licence is a barrier to entry.', hi: 'लाइसेंस प्रवेश में बाधा है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'apply',
                question: { en: 'A firm in perfect competition faces a market price of ₹50. What are its AR and MR?', hi: 'पूर्ण प्रतियोगिता की एक फ़र्म के सामने बाज़ार कीमत ₹50 है। उसका AR और MR क्या है?' },
                options: [
                    { en: 'AR = ₹50 and MR = ₹50', hi: 'AR = ₹50 और MR = ₹50' },
                    { en: 'AR = ₹50 and MR < ₹50', hi: 'AR = ₹50 और MR < ₹50' },
                    { en: 'AR = ₹25 and MR = ₹50', hi: 'AR = ₹25 और MR = ₹50' },
                    { en: 'AR = ₹0 and MR = ₹50', hi: 'AR = ₹0 और MR = ₹50' }
                ],
                correctIndex: 0,
                explain: { en: 'Every extra unit sells at ₹50, so MR = AR = price = ₹50.', hi: 'हर अतिरिक्त इकाई ₹50 पर बिकती है, इसलिए MR = AR = कीमत = ₹50।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'analyse',
                question: { en: 'As the number of firms in a market rises, what happens to the price effect of ONE firm doubling its output?', hi: 'बाज़ार में फ़र्मों की संख्या बढ़ने पर एक फ़र्म द्वारा उत्पादन दुगुना करने का कीमत पर असर कैसे बदलता है?' },
                options: [
                    { en: 'It becomes smaller and smaller, approaching zero', hi: 'यह छोटा होता जाता है और शून्य के निकट पहुँचता है' },
                    { en: 'It becomes larger', hi: 'यह बड़ा होता है' },
                    { en: 'It does not change', hi: 'यह नहीं बदलता' },
                    { en: 'It becomes negative', hi: 'यह ऋणात्मक हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'One firm\'s output is about 1/N of the market, so the shift in supply it causes — and the price fall — shrinks as N grows. That is why many small firms are price-takers.', hi: 'एक फ़र्म का उत्पादन बाज़ार का लगभग 1/N है, इसलिए उसके कारण पूर्ति में खिसकाव — और कीमत में गिरावट — N बढ़ने पर घटती है। इसीलिए बहुत सी छोटी फ़र्में कीमत-स्वीकारक होती हैं।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            },
            {
                level: 'analyse',
                question: { en: 'Why is it said that perfect competition is a benchmark rather than a description of most real markets?', hi: 'यह क्यों कहा जाता है कि पूर्ण प्रतियोगिता अधिकांश वास्तविक बाज़ारों का वर्णन नहीं, बल्कि एक मानक है?' },
                options: [
                    { en: 'Few real markets meet all four conditions at once', hi: 'कम ही वास्तविक बाज़ार एक साथ चारों शर्तें पूरी करते हैं' },
                    { en: 'Because it only applies to the long run', hi: 'क्योंकि यह केवल दीर्घकाल पर लागू है' },
                    { en: 'Because firms never earn profit in it', hi: 'क्योंकि इसमें फ़र्में कभी लाभ नहीं कमातीं' },
                    { en: 'Because the government runs it', hi: 'क्योंकि सरकार इसे चलाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Real markets usually have some branding, barriers or imperfect information. Perfect competition is the clean case used to analyse price determination.', hi: 'वास्तविक बाज़ारों में प्रायः कुछ ब्रांडिंग, बाधाएँ या अपूर्ण जानकारी होती है। पूर्ण प्रतियोगिता कीमत निर्धारण के विश्लेषण के लिए प्रयुक्त शुद्ध स्थिति है।' },
                syllabusId: 'XI-B-U7-PERFECT-COMP'
            }
        ],
        applyTemplates: []
    };
}
