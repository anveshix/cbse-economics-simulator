// Quiz banks for the 4 sims defined in js/simulations_ied_class12.js.
// See js/quiz-engine.js's header for the QUIZ_BANK data contract.
// ied-five-year-plans, ied-rural-development and ied-sustainable-development are
// explorer-mode (timeline/scenario, no compute()/dataLab) so each carries 10 static
// questions with no applyTemplates. ied-comparison-neighbours is datalab-mode, so it
// gets static questions plus apply-templates driven by its own calculate() metrics.

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['ied-five-year-plans'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'India adopted which type of economy in the post-Independence period?', hi: 'स्वतंत्रता के बाद के काल में भारत ने किस प्रकार की अर्थव्यवस्था अपनाई?' },
                options: [
                    { en: 'A Mixed Economy (public and private sectors coexisting)', hi: 'एक मिश्रित अर्थव्यवस्था (सार्वजनिक और निजी क्षेत्र साथ-साथ)' },
                    { en: 'A purely state-run (command) economy', hi: 'पूर्णतः राज्य-संचालित (कमांड) अर्थव्यवस्था' },
                    { en: 'A purely free-market economy', hi: 'पूर्णतः मुक्त-बाजार अर्थव्यवस्था' },
                    { en: 'A barter economy', hi: 'वस्तु-विनिमय अर्थव्यवस्था' }
                ],
                correctIndex: 0,
                explain: { en: 'India chose a Mixed Economy, with the Planning Commission designing Five-Year Plans and the state taking the lead in heavy industry and infrastructure.', hi: 'भारत ने मिश्रित अर्थव्यवस्था चुनी, योजना आयोग ने पंचवर्षीय योजनाएँ बनाईं और राज्य ने भारी उद्योग व अवसंरचना में अगुवाई की।' },
                syllabusId: 'XII-B-U6-SYSTEM'
            },
            {
                level: 'remember',
                question: { en: 'Which of these was NOT one of the four recurring goals of the Five-Year Plans?', hi: 'इनमें से कौन-सा पंचवर्षीय योजनाओं का बार-बार दोहराया गया लक्ष्य नहीं था?' },
                options: [
                    { en: 'Maximising foreign debt', hi: 'विदेशी ऋण को अधिकतम करना' },
                    { en: 'Growth', hi: 'संवृद्धि (Growth)' },
                    { en: 'Modernisation', hi: 'आधुनिकीकरण' },
                    { en: 'Equity', hi: 'समता (Equity)' }
                ],
                correctIndex: 0,
                explain: { en: 'The four recurring goals were Growth, Modernisation, Self-Reliance and Equity — never maximising foreign debt, which the Plans generally tried to avoid.', hi: 'चार बार-बार दोहराए गए लक्ष्य थे: संवृद्धि, आधुनिकीकरण, आत्मनिर्भरता और समता — विदेशी ऋण को अधिकतम करना कभी नहीं, जिससे योजनाएँ आम तौर पर बचती थीं।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'The "New Agricultural Strategy" (Green Revolution) relied mainly on…', hi: '"नई कृषि रणनीति" (हरित क्रांति) मुख्यतः किस पर निर्भर थी…' },
                options: [
                    { en: 'HYV seeds, irrigation and fertilisers', hi: 'HYV बीज, सिंचाई और उर्वरक' },
                    { en: 'Abolishing all land ownership', hi: 'सभी भूमि स्वामित्व को समाप्त करना' },
                    { en: 'Importing all foodgrain from abroad', hi: 'सारा खाद्यान्न विदेश से आयात करना' },
                    { en: 'Banning the use of machinery in farms', hi: 'खेतों में मशीनरी के उपयोग पर प्रतिबंध' }
                ],
                correctIndex: 0,
                explain: { en: 'High-Yielding Variety (HYV) seeds, expanded irrigation and chemical fertilisers sharply raised foodgrain output, mainly in Punjab, Haryana and western UP.', hi: 'उच्च-उपज किस्म (HYV) बीज, विस्तारित सिंचाई और रासायनिक उर्वरकों ने खाद्यान्न उत्पादन में तेज़ी से वृद्धि की, मुख्यतः पंजाब, हरियाणा और पश्चिमी UP में।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: '"Import Substitution", the trade policy followed before 1991, aimed to…', hi: '1991 से पहले अपनाई गई व्यापार नीति "आयात प्रतिस्थापन" का उद्देश्य था…' },
                options: [
                    { en: 'Produce domestically what was previously imported, to reduce dependence on foreign goods', hi: 'घरेलू स्तर पर वह उत्पादन करना जो पहले आयात होता था, ताकि विदेशी वस्तुओं पर निर्भरता कम हो' },
                    { en: 'Maximise imports of every category of good', hi: 'हर श्रेणी की वस्तु का आयात अधिकतम करना' },
                    { en: 'Remove all tariffs on imports immediately', hi: 'आयात पर सभी शुल्क तुरंत हटाना' },
                    { en: 'Encourage foreign firms to dominate Indian industry', hi: 'विदेशी फर्मों को भारतीय उद्योग पर हावी होने के लिए प्रोत्साहित करना' }
                ],
                correctIndex: 0,
                explain: { en: 'Import substitution meant building domestic capacity to make goods India would otherwise import, protected by tariffs and licensing.', hi: 'आयात प्रतिस्थापन का अर्थ था उन वस्तुओं के लिए घरेलू क्षमता बनाना जो भारत अन्यथा आयात करता, शुल्क और लाइसेंसिंग द्वारा संरक्षित।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'apply',
                question: { en: 'A country\'s foreign exchange reserves fall to barely cover a few weeks of imports, and it must airlift gold to secure an emergency loan. This describes India\'s situation in…', hi: 'एक देश का विदेशी मुद्रा भंडार गिरकर आयात के कुछ हफ्तों को भी बमुश्किल कवर करता है, और उसे आपातकालीन ऋण सुरक्षित करने के लिए सोना हवाई मार्ग से भेजना पड़ता है। यह भारत की स्थिति का वर्णन करता है…' },
                options: [
                    { en: '1991', hi: '1991' },
                    { en: '1950', hi: '1950' },
                    { en: '2017', hi: '2017' },
                    { en: '1947', hi: '1947' }
                ],
                correctIndex: 0,
                explain: { en: 'This was the 1991 Balance of Payments crisis — the immediate trigger for the LPG reforms.', hi: 'यह 1991 का भुगतान संतुलन संकट था — LPG सुधारों का तात्कालिक कारण।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'apply',
                question: { en: 'Which LPG reform most directly reverses the earlier "License-Permit-Quota Raj" of heavy industrial licensing?', hi: 'कौन-सा LPG सुधार भारी औद्योगिक लाइसेंसिंग के पहले के "लाइसेंस-परमिट-कोटा राज" को सबसे सीधे उलटता है?' },
                options: [
                    { en: 'Liberalisation', hi: 'उदारीकरण (Liberalisation)' },
                    { en: 'Privatisation', hi: 'निजीकरण (Privatisation)' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण (Globalisation)' },
                    { en: 'Demonetisation', hi: 'विमुद्रीकरण (Demonetisation)' }
                ],
                correctIndex: 0,
                explain: { en: 'Liberalisation scrapped industrial licensing for most industries and moved interest/exchange rates closer to market determination.', hi: 'उदारीकरण ने अधिकांश उद्योगों के लिए औद्योगिक लाइसेंसिंग समाप्त की और ब्याज/विनिमय दरों को बाजार निर्धारण के करीब लाया।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'analyse',
                question: { en: 'How do the pre-1991 policies and the post-1991 LPG reforms relate to each other?', hi: '1991-पूर्व नीतियाँ और 1991-पश्चात LPG सुधार एक-दूसरे से किस प्रकार संबंधित हैं?' },
                options: [
                    { en: 'LPG reforms largely reverse the earlier tools — licensing, public-sector dominance, and import substitution — with liberalisation, privatisation and globalisation respectively', hi: 'LPG सुधार बड़े पैमाने पर पहले के उपकरणों — लाइसेंसिंग, सार्वजनिक-क्षेत्र प्रभुत्व, और आयात प्रतिस्थापन — को क्रमशः उदारीकरण, निजीकरण और वैश्वीकरण से उलटते हैं' },
                    { en: 'LPG reforms are identical in method to the pre-1991 policies', hi: 'LPG सुधार पद्धति में 1991-पूर्व नीतियों के समान हैं' },
                    { en: 'There is no relationship between the two periods', hi: 'दोनों कालों के बीच कोई संबंध नहीं है' },
                    { en: 'LPG reforms increased licensing requirements further', hi: 'LPG सुधारों ने लाइसेंसिंग आवश्यकताओं को और बढ़ाया' }
                ],
                correctIndex: 0,
                explain: { en: 'Each LPG pillar directly targets a specific pre-1991 tool: Liberalisation ↔ licensing, Privatisation ↔ public-sector dominance, Globalisation ↔ import substitution.', hi: 'हर LPG स्तंभ एक विशिष्ट 1991-पूर्व उपकरण को सीधे लक्षित करता है: उदारीकरण ↔ लाइसेंसिंग, निजीकरण ↔ सार्वजनिक-क्षेत्र प्रभुत्व, वैश्वीकरण ↔ आयात प्रतिस्थापन।' }
            },
            {
                level: 'analyse',
                question: { en: 'What is a key difference between Demonetisation (2016) and the LPG reforms (1991 onward)?', hi: 'विमुद्रीकरण (2016) और LPG सुधारों (1991 से) के बीच एक प्रमुख अंतर क्या है?' },
                options: [
                    { en: 'Demonetisation was a sudden monetary/administrative move; LPG was a gradual structural reform package', hi: 'विमुद्रीकरण एक अचानक मौद्रिक/प्रशासनिक कदम था; LPG एक क्रमिक संरचनात्मक सुधार पैकेज था' },
                    { en: 'They are the same kind of policy, just at different dates', hi: 'ये एक ही प्रकार की नीति हैं, बस अलग-अलग तारीखों पर' },
                    { en: 'Demonetisation lasted three decades', hi: 'विमुद्रीकरण तीन दशकों तक चला' },
                    { en: 'LPG happened overnight with no transition', hi: 'LPG रातोंरात बिना किसी परिवर्तन काल के हुआ' }
                ],
                correctIndex: 0,
                explain: { en: 'Demonetisation withdrew high-value notes overnight to curb black money and fake currency; LPG was a multi-year structural shift in industrial, trade and public-sector policy.', hi: 'विमुद्रीकरण ने काला धन और नकली मुद्रा पर अंकुश के लिए उच्च-मूल्य नोट रातोंरात वापस लिए; LPG औद्योगिक, व्यापार और सार्वजनिक-क्षेत्र नीति में एक बहु-वर्षीय संरचनात्मक बदलाव था।' }
            },
            {
                level: 'evaluate',
                question: { en: 'The LPG reforms are credited with raising GDP growth and foreign investment, but also critiqued for slower agricultural growth and rising inequality. What does this balanced appraisal tell you about evaluating any major reform?', hi: 'LPG सुधारों का श्रेय GDP संवृद्धि और विदेशी निवेश बढ़ाने को दिया जाता है, पर धीमी कृषि संवृद्धि और बढ़ती असमानता के लिए आलोचना भी होती है। यह संतुलित मूल्यांकन किसी भी बड़े सुधार का आकलन करने के बारे में क्या बताता है?' },
                options: [
                    { en: 'A reform can raise aggregate growth while its benefits are unevenly distributed across sectors and groups — both effects need to be weighed together', hi: 'एक सुधार समग्र संवृद्धि बढ़ा सकता है जबकि इसके लाभ क्षेत्रों और समूहों में असमान रूप से वितरित होते हैं — दोनों प्रभावों को साथ तौला जाना चाहिए' },
                    { en: 'Any reform that raises GDP growth has no downsides', hi: 'कोई भी सुधार जो GDP संवृद्धि बढ़ाता है, उसका कोई नकारात्मक पक्ष नहीं होता' },
                    { en: 'Agricultural growth and GDP growth always move together', hi: 'कृषि संवृद्धि और GDP संवृद्धि हमेशा साथ-साथ चलती हैं' },
                    { en: 'Inequality is irrelevant to judging economic reforms', hi: 'आर्थिक सुधारों का आकलन करने में असमानता अप्रासंगिक है' }
                ],
                correctIndex: 0,
                explain: { en: 'A genuinely useful appraisal weighs both the aggregate gains (growth, investment) and the distributional/sectoral costs (agriculture, inequality) — the syllabus explicitly expects both sides.', hi: 'एक वास्तविक रूप से उपयोगी मूल्यांकन समग्र लाभ (संवृद्धि, निवेश) और वितरणात्मक/क्षेत्रीय लागत (कृषि, असमानता) दोनों को तौलता है — पाठ्यक्रम स्पष्ट रूप से दोनों पक्षों की अपेक्षा करता है।' }
            },
            {
                level: 'evaluate',
                question: { en: 'Why is GST (2017) described as belonging on this timeline "alongside, not the same as" the original 1991 LPG package?', hi: 'GST (2017) को इस समयरेखा पर मूल 1991 LPG पैकेज के "साथ, समान नहीं" के रूप में क्यों वर्णित किया गया है?' },
                options: [
                    { en: 'GST is a major structural reform (unifying indirect taxes) in its own right, arriving 26 years after LPG, not a component of the original 1991 package', hi: 'GST स्वयं में एक बड़ा संरचनात्मक सुधार है (अप्रत्यक्ष करों को एकीकृत करना), जो LPG के 26 वर्ष बाद आया, मूल 1991 पैकेज का घटक नहीं' },
                    { en: 'GST and LPG are identical policies under different names', hi: 'GST और LPG अलग-अलग नामों के तहत समान नीतियाँ हैं' },
                    { en: 'GST reversed all the LPG reforms', hi: 'GST ने सभी LPG सुधारों को उलट दिया' },
                    { en: 'GST predates the 1991 reforms', hi: 'GST 1991 के सुधारों से पहले का है' }
                ],
                correctIndex: 0,
                explain: { en: 'GST replaced a patchwork of central and state indirect taxes with a single system — significant enough to be "the most significant tax reform since 1991", but a separate, later structural reform rather than part of the original LPG package.', hi: 'GST ने केंद्रीय और राज्य अप्रत्यक्ष करों की पच्चीकारी को एक ही प्रणाली से बदला — यह "1991 के बाद का सबसे महत्वपूर्ण कर सुधार" कहलाने योग्य है, पर यह मूल LPG पैकेज का हिस्सा नहीं बल्कि एक अलग, बाद का संरचनात्मक सुधार है।' }
            }
        ]
    };

    QUIZ_BANK['ied-rural-development'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Rural Development, as used in this unit, means…', hi: 'इस इकाई में प्रयुक्त ग्रामीण विकास का अर्थ है…' },
                options: [
                    { en: 'Raising the standard of living of the rural population', hi: 'ग्रामीण जनसंख्या के जीवन स्तर को ऊँचा उठाना' },
                    { en: 'Building only new roads in cities', hi: 'केवल शहरों में नई सड़कें बनाना' },
                    { en: 'Moving all rural residents to urban areas', hi: 'सभी ग्रामीण निवासियों को शहरी क्षेत्रों में स्थानांतरित करना' },
                    { en: 'Reducing agricultural output', hi: 'कृषि उत्पादन को कम करना' }
                ],
                correctIndex: 0,
                explain: { en: 'Rural development means raising the standard of living of the rural population, which in India is still predominantly agricultural.', hi: 'ग्रामीण विकास का अर्थ है ग्रामीण जनसंख्या के जीवन स्तर को ऊँचा उठाना, जो भारत में अभी भी मुख्यतः कृषि पर निर्भर है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'remember',
                question: { en: 'Historically, rural credit was dominated by…', hi: 'ऐतिहासिक रूप से, ग्रामीण ऋण पर किसका प्रभुत्व था…' },
                options: [
                    { en: 'Moneylenders charging very high interest', hi: 'बहुत ऊँची ब्याज दर वसूलने वाले साहूकार' },
                    { en: 'Only large commercial banks', hi: 'केवल बड़े वाणिज्यिक बैंक' },
                    { en: 'The stock market', hi: 'शेयर बाजार' },
                    { en: 'Foreign direct investment', hi: 'प्रत्यक्ष विदेशी निवेश' }
                ],
                correctIndex: 0,
                explain: { en: 'Informal moneylenders historically dominated rural credit, often trapping farmers in generational debt cycles at exploitative interest rates.', hi: 'अनौपचारिक साहूकारों का ऐतिहासिक रूप से ग्रामीण ऋण पर प्रभुत्व था, जो अक्सर शोषणकारी ब्याज दरों पर किसानों को पीढ़ी-दर-पीढ़ी ऋण चक्रों में फँसाते थे।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'NABARD\'s role in rural development is best described as…', hi: 'ग्रामीण विकास में NABARD की भूमिका का सबसे अच्छा वर्णन है…' },
                options: [
                    { en: 'An apex institution financing agriculture and rural development', hi: 'कृषि और ग्रामीण विकास को वित्तपोषित करने वाली एक शीर्ष संस्था' },
                    { en: 'A private moneylending firm', hi: 'एक निजी साहूकारी फर्म' },
                    { en: 'A body that only regulates urban housing', hi: 'एक निकाय जो केवल शहरी आवास को विनियमित करता है' },
                    { en: 'A foreign aid agency', hi: 'एक विदेशी सहायता एजेंसी' }
                ],
                correctIndex: 0,
                explain: { en: 'NABARD (National Bank for Agriculture and Rural Development) is the apex institution channelling formal credit into agriculture and rural development.', hi: 'NABARD (राष्ट्रीय कृषि और ग्रामीण विकास बैंक) कृषि और ग्रामीण विकास में औपचारिक ऋण पहुँचाने वाली शीर्ष संस्था है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Minimum Support Price (MSP) is best understood, in microeconomic terms, as…', hi: 'न्यूनतम समर्थन मूल्य (MSP) को सूक्ष्मअर्थशास्त्रीय रूप में सबसे अच्छा समझा जाता है…' },
                options: [
                    { en: 'A price floor protecting farmers from distress sales at very low prices', hi: 'किसानों को बहुत कम कीमतों पर संकटपूर्ण बिक्री से बचाने वाला एक मूल्य तल (price floor)' },
                    { en: 'A price ceiling limiting how much a farmer can charge', hi: 'एक मूल्य सीमा (price ceiling) जो सीमित करती है कि किसान कितना शुल्क ले सकता है' },
                    { en: 'A tax on agricultural exports', hi: 'कृषि निर्यात पर एक कर' },
                    { en: 'A subsidy paid only to urban consumers', hi: 'केवल शहरी उपभोक्ताओं को दी जाने वाली एक सब्सिडी' }
                ],
                correctIndex: 0,
                explain: { en: 'MSP guarantees a minimum price to farmers for key crops — exactly the real-world counterpart of the "price floor" concept from Class XI Microeconomics.', hi: 'MSP प्रमुख फसलों के लिए किसानों को न्यूनतम मूल्य की गारंटी देता है — यह कक्षा XI सूक्ष्मअर्थशास्त्र की "मूल्य तल" अवधारणा का वास्तविक-जगत समकक्ष है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'apply',
                question: { en: 'A dairy cooperative like AMUL lets individual small farmers collectively bargain for better prices and processing access. This is an example of which lever of rural development?', hi: 'AMUL जैसी डेयरी सहकारी समिति व्यक्तिगत छोटे किसानों को बेहतर कीमतों और प्रसंस्करण पहुँच के लिए सामूहिक रूप से मोलभाव करने देती है। यह ग्रामीण विकास के किस लीवर का उदाहरण है?' },
                options: [
                    { en: 'Role of Cooperatives', hi: 'सहकारी समितियों की भूमिका' },
                    { en: 'Rural Credit', hi: 'ग्रामीण ऋण' },
                    { en: 'Organic Farming', hi: 'जैविक खेती' },
                    { en: 'Global Warming mitigation', hi: 'वैश्विक तापन शमन' }
                ],
                correctIndex: 0,
                explain: { en: 'AMUL-style dairy cooperatives (Operation Flood) are NCERT\'s flagship success story for the cooperative lever — pooling resources for collective marketing and processing.', hi: 'AMUL-शैली की डेयरी सहकारी समितियाँ (ऑपरेशन फ्लड) सहकारी लीवर की NCERT की प्रमुख सफलता कहानी हैं — सामूहिक विपणन और प्रसंस्करण के लिए संसाधन इकट्ठा करना।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'apply',
                question: { en: 'A farming household starts a small poultry and dairy business alongside its usual crop farming, so a bad crop year hurts less. This best illustrates…', hi: 'एक कृषि परिवार अपनी सामान्य फसल खेती के साथ एक छोटा मुर्गी पालन और डेयरी व्यवसाय शुरू करता है, ताकि एक बुरा फसल वर्ष कम नुकसान करे। यह सबसे अच्छा उदाहरण है…' },
                options: [
                    { en: 'Agricultural Diversification', hi: 'कृषि विविधीकरण' },
                    { en: 'Rural Marketing', hi: 'ग्रामीण विपणन' },
                    { en: 'Rural Credit', hi: 'ग्रामीण ऋण' },
                    { en: 'Global Warming', hi: 'वैश्विक तापन' }
                ],
                correctIndex: 0,
                explain: { en: 'Diversification into allied activities (dairy, poultry, fisheries, horticulture) or non-farm work spreads risk away from dependence on crop farming alone.', hi: 'सहायक गतिविधियों (डेयरी, मुर्गी पालन, मत्स्य पालन, बागवानी) या गैर-कृषि कार्य में विविधीकरण अकेले फसल खेती पर निर्भरता से जोखिम को फैलाता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'analyse',
                question: { en: 'Why does the explorer link Rural Marketing directly to the Price Floor simulator from Class XI Microeconomics rather than to Rural Credit?', hi: 'यह एक्सप्लोरर ग्रामीण विपणन को ग्रामीण ऋण के बजाय कक्षा XI सूक्ष्मअर्थशास्त्र के मूल्य तल सिम्युलेटर से सीधे क्यों जोड़ता है?' },
                options: [
                    { en: 'Because MSP (a Rural Marketing tool) IS a real-world price floor, while Rural Credit addresses a completely different problem (input finance, not output price)', hi: 'क्योंकि MSP (एक ग्रामीण विपणन उपकरण) एक वास्तविक-जगत मूल्य तल ही है, जबकि ग्रामीण ऋण एक पूरी तरह अलग समस्या (इनपुट वित्त, आउटपुट कीमत नहीं) को संबोधित करता है' },
                    { en: 'Because credit and marketing are always the same thing', hi: 'क्योंकि ऋण और विपणन हमेशा एक ही चीज़ हैं' },
                    { en: 'Because Rural Credit has nothing to do with farmers', hi: 'क्योंकि ग्रामीण ऋण का किसानों से कोई लेना-देना नहीं है' },
                    { en: 'There is no real connection intended', hi: 'कोई वास्तविक संबंध अभिप्रेत नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Rural Marketing tools (MSP, regulated markets) act on the OUTPUT price a farmer receives — the exact mechanism of a price floor — while Rural Credit addresses financing INPUTS before production, a separate problem.', hi: 'ग्रामीण विपणन उपकरण (MSP, विनियमित बाजार) किसान को मिलने वाली आउटपुट कीमत पर कार्य करते हैं — मूल्य तल का ठीक वही तंत्र — जबकि ग्रामीण ऋण उत्पादन से पहले इनपुट के वित्तपोषण को संबोधित करता है, एक अलग समस्या।' }
            },
            {
                level: 'analyse',
                question: { en: 'What connects Organic Farming (in this explorer) to Sustainable Economic Development (the next topic)?', hi: 'इस एक्सप्लोरर में जैविक खेती को स्थायी आर्थिक विकास (अगला विषय) से क्या जोड़ता है?' },
                options: [
                    { en: 'Organic farming avoids synthetic chemicals, reducing environmental damage — directly linking a rural-development lever to sustainability concerns', hi: 'जैविक खेती कृत्रिम रसायनों से बचती है, जिससे पर्यावरणीय क्षति कम होती है — यह एक ग्रामीण विकास लीवर को स्थायित्व संबंधी चिंताओं से सीधे जोड़ता है' },
                    { en: 'Organic farming always yields more than chemical farming', hi: 'जैविक खेती हमेशा रासायनिक खेती से अधिक उपज देती है' },
                    { en: 'They are unrelated topics placed next to each other by coincidence', hi: 'ये असंबंधित विषय हैं जो संयोगवश एक-दूसरे के बगल में रखे गए हैं' },
                    { en: 'Sustainable development only concerns urban areas', hi: 'स्थायी विकास केवल शहरी क्षेत्रों से संबंधित है' }
                ],
                correctIndex: 0,
                explain: { en: 'Organic farming\'s environmental sustainability (no chemical runoff) is exactly the kind of resource/environment trade-off explored in depth in the Sustainable Economic Development topic.', hi: 'जैविक खेती की पर्यावरणीय स्थिरता (कोई रासायनिक बहाव नहीं) ठीक उसी प्रकार का संसाधन/पर्यावरण व्यापार-बंद है जिसकी गहराई से पड़ताल स्थायी आर्थिक विकास विषय में होती है।' }
            },
            {
                level: 'evaluate',
                question: { en: 'A policymaker has a limited budget and must choose ONE lever to prioritise first for farmers who already have credit access but still sell at distress prices right after harvest. Which is the better choice, and why?', hi: 'एक नीति निर्माता के पास सीमित बजट है और उसे उन किसानों के लिए पहले प्राथमिकता देने हेतु एक लीवर चुनना है जिनकी ऋण तक पहुँच पहले से है पर फिर भी वे फसल कटाई के तुरंत बाद संकटपूर्ण कीमतों पर बेचते हैं। कौन-सा बेहतर विकल्प है, और क्यों?' },
                options: [
                    { en: 'Rural Marketing (storage, MSP, regulated markets) — it directly targets the stated problem, since credit is already adequate', hi: 'ग्रामीण विपणन (भंडारण, MSP, विनियमित बाजार) — यह बताई गई समस्या को सीधे लक्षित करता है, क्योंकि ऋण पहले से पर्याप्त है' },
                    { en: 'Rural Credit — more loans always solve every rural problem', hi: 'ग्रामीण ऋण — अधिक ऋण हमेशा हर ग्रामीण समस्या हल करते हैं' },
                    { en: 'Global Warming mitigation — unrelated to the stated problem but always the top priority', hi: 'वैश्विक तापन शमन — बताई गई समस्या से असंबंधित पर हमेशा शीर्ष प्राथमिकता' },
                    { en: 'None of the levers can help', hi: 'कोई भी लीवर मदद नहीं कर सकता' }
                ],
                correctIndex: 0,
                explain: { en: 'Since the stated bottleneck is distress selling at harvest (not lack of finance), storage/warehousing, MSP and regulated markets — the Rural Marketing lever — address the actual constraint; more credit would not fix a marketing/storage problem.', hi: 'चूँकि बताई गई बाधा फसल कटाई पर संकटपूर्ण बिक्री है (वित्त की कमी नहीं), भंडारण/वेयरहाउसिंग, MSP और विनियमित बाजार — ग्रामीण विपणन लीवर — वास्तविक बाधा को संबोधित करते हैं; अधिक ऋण एक विपणन/भंडारण समस्या को हल नहीं करेगा।' }
            },
            {
                level: 'evaluate',
                question: { en: 'Why might relying on Agricultural Diversification alone NOT be a sufficient rural-development strategy for a region with poor rural roads and no cold storage?', hi: 'खराब ग्रामीण सड़कों और शीत भंडारण की कमी वाले क्षेत्र के लिए केवल कृषि विविधीकरण पर निर्भर रहना पर्याप्त ग्रामीण-विकास रणनीति क्यों नहीं हो सकती?' },
                options: [
                    { en: 'New activities like dairy or horticulture still need marketing infrastructure (roads, storage) to reach buyers before spoiling — diversification alone doesn\'t fix that gap', hi: 'डेयरी या बागवानी जैसी नई गतिविधियों को भी खराब होने से पहले खरीदारों तक पहुँचने के लिए विपणन अवसंरचना (सड़कें, भंडारण) चाहिए — केवल विविधीकरण यह अंतर नहीं भरता' },
                    { en: 'Diversification automatically builds roads', hi: 'विविधीकरण स्वतः सड़कें बना देता है' },
                    { en: 'Diversification eliminates the need for any marketing at all', hi: 'विविधीकरण किसी भी विपणन की आवश्यकता को समाप्त कर देता है' },
                    { en: 'Poor infrastructure has no effect on perishable goods', hi: 'खराब अवसंरचना का नाशवान वस्तुओं पर कोई प्रभाव नहीं होता' }
                ],
                correctIndex: 0,
                explain: { en: 'Levers interact: diversifying into perishable products (dairy, horticulture) without complementary marketing infrastructure (roads, storage) can leave farmers as exposed to distress sales as before — a well-rounded strategy typically combines multiple levers.', hi: 'लीवर परस्पर क्रिया करते हैं: पूरक विपणन अवसंरचना (सड़कें, भंडारण) के बिना नाशवान उत्पादों (डेयरी, बागवानी) में विविधीकरण किसानों को पहले जितना ही संकटपूर्ण बिक्री के प्रति उजागर छोड़ सकता है — एक सुसंतुलित रणनीति सामान्यतः कई लीवरों को मिलाती है।' }
            }
        ]
    };

    QUIZ_BANK['ied-sustainable-development'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Sustainable Development is best defined as development that…', hi: 'स्थायी विकास को सबसे अच्छा इस प्रकार परिभाषित किया जाता है जो…' },
                options: [
                    { en: 'Meets the needs of the present without compromising future generations\' ability to meet their own needs', hi: 'भविष्य की पीढ़ियों की अपनी आवश्यकताओं को पूरा करने की क्षमता से समझौता किए बिना वर्तमान की आवश्यकताओं को पूरा करता है' },
                    { en: 'Maximises resource extraction today regardless of the future', hi: 'भविष्य की परवाह किए बिना आज संसाधन निष्कर्षण को अधिकतम करता है' },
                    { en: 'Only concerns industrialised countries', hi: 'केवल औद्योगीकृत देशों से संबंधित है' },
                    { en: 'Means stopping all economic growth permanently', hi: 'हमेशा के लिए सभी आर्थिक संवृद्धि को रोकने का अर्थ है' }
                ],
                correctIndex: 0,
                explain: { en: 'This is the anchor definition — growth today should not permanently deplete the resource base future generations depend on.', hi: 'यह मूल परिभाषा है — आज की संवृद्धि को उस संसाधन आधार को स्थायी रूप से समाप्त नहीं करना चाहिए जिस पर भविष्य की पीढ़ियाँ निर्भर हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'remember',
                question: { en: 'Which of these is classified as a NON-renewable resource?', hi: 'इनमें से किसे अनवीकरणीय (non-renewable) संसाधन के रूप में वर्गीकृत किया जाता है?' },
                options: [
                    { en: 'Fossil fuels', hi: 'जीवाश्म ईंधन' },
                    { en: 'Forests', hi: 'वन' },
                    { en: 'Fisheries', hi: 'मत्स्य संपदा' },
                    { en: 'Groundwater (if managed sustainably)', hi: 'भूजल (यदि स्थायी रूप से प्रबंधित हो)' }
                ],
                correctIndex: 0,
                explain: { en: 'Fossil fuels are finite by definition — unlike forests, fisheries or groundwater, which can regenerate if not overused.', hi: 'जीवाश्म ईंधन परिभाषा से ही सीमित हैं — वनों, मत्स्य संपदा या भूजल के विपरीत, जो अत्यधिक उपयोग न होने पर पुनर्जनित हो सकते हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Groundwater depletion from intensive irrigation is an example of…', hi: 'गहन सिंचाई से भूजल की कमी किसका उदाहरण है…' },
                options: [
                    { en: 'The effects of development placing pressure on resources', hi: 'संसाधनों पर दबाव डालने वाले विकास के प्रभाव' },
                    { en: 'Global warming directly', hi: 'सीधे वैश्विक तापन' },
                    { en: 'A strategy for sustainability', hi: 'स्थिरता के लिए एक रणनीति' },
                    { en: 'A renewable, inexhaustible process', hi: 'एक नवीकरणीय, अक्षय प्रक्रिया' }
                ],
                correctIndex: 0,
                explain: { en: 'Rising production and consumption place direct pressure on land, water, forests and minerals — groundwater depletion from intensive irrigation is a textbook example.', hi: 'बढ़ता उत्पादन और उपभोग भूमि, जल, वनों और खनिजों पर सीधा दबाव डालता है — गहन सिंचाई से भूजल की कमी एक पाठ्यपुस्तक उदाहरण है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Global Warming is primarily caused by…', hi: 'वैश्विक तापन मुख्यतः किसके कारण होता है…' },
                options: [
                    { en: 'Rising greenhouse gas concentrations, mainly from burning fossil fuels', hi: 'बढ़ती ग्रीनहाउस गैस सांद्रता, मुख्यतः जीवाश्म ईंधन जलाने से' },
                    { en: 'Increased rainfall alone', hi: 'केवल बढ़ी हुई वर्षा' },
                    { en: 'A decrease in ocean levels', hi: 'महासागर स्तरों में कमी' },
                    { en: 'Excess afforestation', hi: 'अत्यधिक वनरोपण' }
                ],
                correctIndex: 0,
                explain: { en: 'Rising greenhouse gas concentrations trap more heat, raising global temperatures — with consequences like extreme weather and rising sea levels.', hi: 'बढ़ती ग्रीनहाउस गैस सांद्रता अधिक ऊष्मा को रोकती है, जिससे वैश्विक तापमान बढ़ता है — जिसके परिणाम चरम मौसम और बढ़ता समुद्र स्तर हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'apply',
                question: { en: 'A village replaces firewood/dung-cake cooking fuel with LPG/CNG, and switches street lighting to solar. Which sustainability strategy does this illustrate?', hi: 'एक गाँव खाना पकाने के ईंधन के रूप में लकड़ी/उपले को LPG/CNG से बदलता है, और सड़क की रोशनी को सौर ऊर्जा में बदलता है। यह किस स्थिरता रणनीति को दर्शाता है?' },
                options: [
                    { en: 'Shifting to renewable/cleaner energy sources', hi: 'नवीकरणीय/स्वच्छ ऊर्जा स्रोतों की ओर स्थानांतरण' },
                    { en: 'Increasing fossil fuel dependence', hi: 'जीवाश्म ईंधन पर निर्भरता बढ़ाना' },
                    { en: 'Deforestation for urban expansion', hi: 'शहरी विस्तार के लिए वनोन्मूलन' },
                    { en: 'Ignoring environmental costs entirely', hi: 'पर्यावरणीय लागतों को पूरी तरह अनदेखा करना' }
                ],
                correctIndex: 0,
                explain: { en: 'Substituting cleaner fuels (LPG/CNG) for biomass and shifting to solar energy are named strategies for sustainability — reducing both resource depletion and pollution.', hi: 'जैव ईंधन के बदले स्वच्छ ईंधन (LPG/CNG) और सौर ऊर्जा की ओर स्थानांतरण स्थिरता के लिए नामित रणनीतियाँ हैं — जो संसाधन क्षय और प्रदूषण दोनों को कम करती हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'apply',
                question: { en: 'The Chipko movement, where villagers hugged trees to prevent logging, is an example of which sustainability strategy?', hi: 'चिपको आंदोलन, जिसमें ग्रामीणों ने कटाई रोकने के लिए पेड़ों को गले लगाया, किस स्थिरता रणनीति का उदाहरण है?' },
                options: [
                    { en: 'Afforestation and community forest protection', hi: 'वनरोपण और सामुदायिक वन संरक्षण' },
                    { en: 'Fossil fuel expansion', hi: 'जीवाश्म ईंधन विस्तार' },
                    { en: 'Import substitution', hi: 'आयात प्रतिस्थापन' },
                    { en: 'Demonetisation', hi: 'विमुद्रीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Chipko is NCERT\'s named example of community forest protection — a grassroots strategy to prevent deforestation.', hi: 'चिपको सामुदायिक वन संरक्षण का NCERT का नामित उदाहरण है — वनोन्मूलन रोकने की एक जमीनी रणनीति।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'analyse',
                question: { en: 'Why is global warming described as "a problem no single country can solve alone"?', hi: 'वैश्विक तापन को "एक समस्या जिसे कोई एक देश अकेले हल नहीं कर सकता" के रूप में क्यों वर्णित किया जाता है?' },
                options: [
                    { en: 'Greenhouse gases mix in the shared atmosphere, so emissions anywhere affect the climate everywhere — a genuinely global externality', hi: 'ग्रीनहाउस गैसें साझा वायुमंडल में मिलती हैं, इसलिए कहीं भी उत्सर्जन हर जगह जलवायु को प्रभावित करता है — एक वास्तविक वैश्विक बाह्यता' },
                    { en: 'Every country experiences global warming identically and independently', hi: 'हर देश वैश्विक तापन को समान रूप से और स्वतंत्र रूप से अनुभव करता है' },
                    { en: 'Only one country in the world emits greenhouse gases', hi: 'दुनिया में केवल एक देश ग्रीनहाउस गैसें उत्सर्जित करता है' },
                    { en: 'Global warming has no cross-border effects', hi: 'वैश्विक तापन का कोई सीमा-पार प्रभाव नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Because emissions mix globally regardless of source, one country\'s development choices impose costs on all others — requiring coordinated, not unilateral, action.', hi: 'क्योंकि स्रोत चाहे जो हो, उत्सर्जन वैश्विक रूप से मिलते हैं, एक देश की विकास पसंद अन्य सभी पर लागत थोपती है — जिसके लिए समन्वित, न कि एकतरफा, कार्रवाई आवश्यक है।' }
            },
            {
                level: 'analyse',
                question: { en: 'Why does the explorer note that "environmental damage is often a cost borne by people who did not benefit from the activity that caused it"?', hi: 'एक्सप्लोरर यह क्यों नोट करता है कि "पर्यावरणीय क्षति अक्सर उन लोगों द्वारा वहन की जाने वाली लागत है जिन्हें उस गतिविधि से लाभ नहीं हुआ जिसने इसे उत्पन्न किया"?' },
                options: [
                    { en: 'It highlights an equity dimension — those downstream/downwind of pollution often gain nothing from the polluting activity itself', hi: 'यह एक समता आयाम को उजागर करता है — प्रदूषण के डाउनस्ट्रीम/डाउनविंड लोगों को अक्सर प्रदूषणकारी गतिविधि से स्वयं कोई लाभ नहीं मिलता' },
                    { en: 'It means pollution always benefits everyone equally', hi: 'इसका अर्थ है प्रदूषण हमेशा सभी को समान रूप से लाभान्वित करता है' },
                    { en: 'It implies environmental costs never matter economically', hi: 'इसका अर्थ है पर्यावरणीय लागतें आर्थिक रूप से कभी मायने नहीं रखतीं' },
                    { en: 'Only the polluter ever suffers the consequences', hi: 'केवल प्रदूषणकर्ता को ही परिणाम भुगतने पड़ते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'This is an equity point the syllabus expects: the party enjoying an activity\'s benefits and the party bearing its environmental cost are often different people — a classic externality problem.', hi: 'यह पाठ्यक्रम द्वारा अपेक्षित एक समता बिंदु है: किसी गतिविधि के लाभ का आनंद लेने वाला पक्ष और उसकी पर्यावरणीय लागत वहन करने वाला पक्ष अक्सर अलग-अलग लोग होते हैं — एक क्लासिक बाह्यता समस्या।' }
            },
            {
                level: 'evaluate',
                question: { en: 'A region has two options: (A) grow using only fossil fuels for cheaper short-run energy, or (B) invest more upfront in renewable energy. Evaluate which choice better serves sustainable development, and why.', hi: 'एक क्षेत्र के पास दो विकल्प हैं: (A) सस्ती अल्पकालिक ऊर्जा के लिए केवल जीवाश्म ईंधन का उपयोग करके विकास करना, या (B) नवीकरणीय ऊर्जा में अधिक अग्रिम निवेश करना। मूल्यांकन करें कि कौन-सा विकल्प स्थायी विकास की बेहतर सेवा करता है, और क्यों।' },
                options: [
                    { en: 'Option B — a higher upfront cost avoids compounding fossil-fuel depletion and emissions, protecting future generations\' resource base as the definition requires', hi: 'विकल्प B — एक उच्च अग्रिम लागत जीवाश्म ईंधन क्षय और उत्सर्जन के संचय से बचाती है, परिभाषा की आवश्यकतानुसार भविष्य की पीढ़ियों के संसाधन आधार की रक्षा करती है' },
                    { en: 'Option A — cheaper short-run energy always means better long-run development', hi: 'विकल्प A — सस्ती अल्पकालिक ऊर्जा का अर्थ हमेशा बेहतर दीर्घकालिक विकास होता है' },
                    { en: 'Both options are identical in their effect on future generations', hi: 'दोनों विकल्पों का भविष्य की पीढ़ियों पर प्रभाव समान है' },
                    { en: 'Sustainability considerations do not apply to energy choices', hi: 'स्थिरता संबंधी विचार ऊर्जा विकल्पों पर लागू नहीं होते' }
                ],
                correctIndex: 0,
                explain: { en: 'The core definition of sustainable development is exactly this trade-off: accepting some near-term cost (B\'s higher upfront investment) to avoid permanently depleting the resource base and emissions burden future generations inherit.', hi: 'स्थायी विकास की मूल परिभाषा ठीक यही व्यापार-बंद है: कुछ निकट-अवधि लागत (B का उच्च अग्रिम निवेश) स्वीकार करना ताकि संसाधन आधार को स्थायी रूप से समाप्त होने और भविष्य की पीढ़ियों को विरासत में मिलने वाले उत्सर्जन बोझ से बचा जा सके।' }
            },
            {
                level: 'evaluate',
                question: { en: 'A strategy is proposed that shifts to renewable energy AND simultaneously reduces greenhouse gas emissions. Why does the explorer highlight this as a particularly effective strategy compared to single-purpose fixes?', hi: 'एक ऐसी रणनीति प्रस्तावित है जो नवीकरणीय ऊर्जा की ओर स्थानांतरित करती है और साथ ही ग्रीनहाउस गैस उत्सर्जन को कम करती है। एक्सप्लोरर इसे एकल-उद्देश्यीय समाधानों की तुलना में विशेष रूप से प्रभावी रणनीति के रूप में क्यों उजागर करता है?' },
                options: [
                    { en: 'It addresses BOTH resource depletion (moving away from finite fossil fuels) AND global warming (cutting emissions) at once, rather than trading one problem off against the other', hi: 'यह संसाधन क्षय (सीमित जीवाश्म ईंधन से दूर जाना) और वैश्विक तापन (उत्सर्जन में कटौती) दोनों को एक साथ संबोधित करती है, न कि एक समस्या को दूसरी के बदले में' },
                    { en: 'It only helps resource depletion, not global warming at all', hi: 'यह केवल संसाधन क्षय में मदद करती है, वैश्विक तापन में बिल्कुल नहीं' },
                    { en: 'It has no effect on either problem', hi: 'इसका किसी भी समस्या पर कोई प्रभाव नहीं है' },
                    { en: 'Single-purpose fixes are always more effective', hi: 'एकल-उद्देश्यीय समाधान हमेशा अधिक प्रभावी होते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Renewable energy is a rare "double win": it reduces dependence on a depletable resource (fossil fuels) while also cutting the greenhouse gas emissions that drive global warming — two problems addressed by one strategy.', hi: 'नवीकरणीय ऊर्जा एक दुर्लभ "दोहरी जीत" है: यह एक क्षयशील संसाधन (जीवाश्म ईंधन) पर निर्भरता कम करती है और साथ ही उन ग्रीनहाउस गैस उत्सर्जनों में भी कटौती करती है जो वैश्विक तापन को बढ़ाते हैं — एक रणनीति से दो समस्याएँ संबोधित।' }
            }
        ]
    };

    QUIZ_BANK['ied-comparison-neighbours'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The Human Development Index (HDI) combines which three dimensions?', hi: 'मानव विकास सूचकांक (HDI) किन तीन आयामों को जोड़ता है?' },
                options: [
                    { en: 'Income, education and life expectancy', hi: 'आय, शिक्षा और जीवन प्रत्याशा' },
                    { en: 'Only GDP growth rate', hi: 'केवल GDP संवृद्धि दर' },
                    { en: 'Population and area alone', hi: 'केवल जनसंख्या और क्षेत्रफल' },
                    { en: 'Military spending and exports', hi: 'सैन्य व्यय और निर्यात' }
                ],
                correctIndex: 0,
                explain: { en: 'HDI combines income, education and life-expectancy indicators into a single 0–1 score, giving a broader picture than income alone.', hi: 'HDI आय, शिक्षा और जीवन प्रत्याशा संकेतकों को एक ही 0-1 स्कोर में जोड़ता है, जो अकेले आय से व्यापक तस्वीर देता है।' },
                syllabusId: 'XII-B-U8-COMPARISON'
            },
            {
                level: 'understand',
                question: { en: 'Which development strategy is China generally associated with, compared to India\'s more gradual reform path?', hi: 'भारत के अधिक क्रमिक सुधार पथ की तुलना में चीन आम तौर पर किस विकास रणनीति से जुड़ा है?' },
                options: [
                    { en: 'State-led, export-oriented industrialisation, moving earliest and fastest', hi: 'राज्य-नेतृत्व वाला, निर्यात-उन्मुख औद्योगीकरण, जो सबसे पहले और सबसे तेज़ी से आगे बढ़ा' },
                    { en: 'A purely agricultural economy with no industry', hi: 'बिना किसी उद्योग के पूर्णतः कृषि अर्थव्यवस्था' },
                    { en: 'Complete economic isolation from world trade', hi: 'विश्व व्यापार से पूर्ण आर्थिक अलगाव' },
                    { en: 'Reliance mainly on remittances', hi: 'मुख्यतः प्रेषण पर निर्भरता' }
                ],
                correctIndex: 0,
                explain: { en: 'China\'s state-led, export-oriented industrialisation moved earliest and fastest among the three, contrasted with India\'s democratic, gradual reform path and Pakistan\'s more volatile growth.', hi: 'चीन का राज्य-नेतृत्व वाला, निर्यात-उन्मुख औद्योगीकरण तीनों में सबसे पहले और सबसे तेज़ी से आगे बढ़ा, जो भारत के लोकतांत्रिक, क्रमिक सुधार पथ और पाकिस्तान की अधिक अस्थिर संवृद्धि के विपरीत है।' },
                syllabusId: 'XII-B-U8-COMPARISON'
            },
            {
                level: 'analyse',
                question: { en: 'If a country shows fast GDP growth but a comparatively low HDI relative to a slower-growing neighbour, what does this suggest?', hi: 'यदि एक देश तेज़ GDP संवृद्धि दिखाता है परंतु धीमी गति से बढ़ते पड़ोसी की तुलना में अपेक्षाकृत निम्न HDI रखता है, तो यह क्या सुझाता है?' },
                options: [
                    { en: 'Fast growth has not fully translated into health, education and income gains for the population', hi: 'तेज़ संवृद्धि जनसंख्या के लिए स्वास्थ्य, शिक्षा और आय लाभ में पूरी तरह परिवर्तित नहीं हुई है' },
                    { en: 'HDI and GDP growth always move in perfect lockstep', hi: 'HDI और GDP संवृद्धि हमेशा पूर्ण तालमेल में चलते हैं' },
                    { en: 'The country\'s population must be shrinking', hi: 'देश की जनसंख्या अवश्य घट रही होगी' },
                    { en: 'HDI has nothing to do with growth at all', hi: 'HDI का संवृद्धि से कोई लेना-देना ही नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Fast growth and high human development do not automatically move together — growth has to translate into health, education and income gains to raise HDI, exactly the interpretation this Data Lab computes.', hi: 'तेज़ संवृद्धि और उच्च मानव विकास स्वतः साथ-साथ नहीं चलते — HDI बढ़ाने के लिए संवृद्धि को स्वास्थ्य, शिक्षा और आय लाभ में परिवर्तित होना चाहिए, ठीक वही व्याख्या जो यह डेटा लैब गणना करती है।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!Array.isArray(rows) || rows.length === 0) return null;
                    const byHDI = [...rows].sort((a, b) => b.hdi - a.hdi);
                    const top = byHDI[0];
                    if (!top || typeof top.hdi !== 'number') return null;
                    const options = quizShuffle(rows.map(r => ({ en: r.country, hi: r.country }))).slice(0, Math.min(4, rows.length));
                    if (!options.some(o => o.en === top.country)) options[0] = { en: top.country, hi: top.country };
                    const correctIndex = options.findIndex(o => o.en === top.country);
                    return {
                        question: { en: 'For the country data currently shown in the table, which country has the HIGHEST HDI?', hi: 'तालिका में वर्तमान में दिखाए गए देश डेटा के लिए, किस देश का HDI सबसे अधिक है?' },
                        options,
                        correctIndex,
                        explain: { en: `Read the "Highest HDI" row in Live Readings/Stats: ${top.country} (${Math.round(top.hdi * 100) / 100}).`, hi: `Live Readings/Stats में "Highest HDI" पंक्ति पढ़ें: ${top.country} (${Math.round(top.hdi * 100) / 100})।` }
                    };
                }
            },
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!Array.isArray(rows) || rows.length === 0) return null;
                    const byGrowth = [...rows].sort((a, b) => b.growth - a.growth);
                    const top = byGrowth[0];
                    if (!top || typeof top.growth !== 'number') return null;
                    const options = quizShuffle(rows.map(r => ({ en: r.country, hi: r.country }))).slice(0, Math.min(4, rows.length));
                    if (!options.some(o => o.en === top.country)) options[0] = { en: top.country, hi: top.country };
                    const correctIndex = options.findIndex(o => o.en === top.country);
                    return {
                        question: { en: 'For the country data currently shown in the table, which country has the FASTEST GDP Growth Rate?', hi: 'तालिका में वर्तमान में दिखाए गए देश डेटा के लिए, किस देश की GDP संवृद्धि दर सबसे तेज़ है?' },
                        options,
                        correctIndex,
                        explain: { en: `Read the "Fastest GDP Growth" row in Live Readings/Stats: ${top.country} (${Math.round(top.growth * 10) / 10}%).`, hi: `Live Readings/Stats में "Fastest GDP Growth" पंक्ति पढ़ें: ${top.country} (${Math.round(top.growth * 10) / 10}%)।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['ied-colonial-legacy'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'Under colonial rule the main aim of Britain\'s economic policy in India was to…', hi: 'औपनिवेशिक शासन में भारत में ब्रिटेन की आर्थिक नीति का मुख्य उद्देश्य था…' },
                options: [
                    { en: 'Serve British industrial and commercial interests', hi: 'ब्रिटेन के औद्योगिक और वाणिज्यिक हितों की पूर्ति करना' },
                    { en: 'Industrialise India quickly', hi: 'भारत का तेज़ी से औद्योगीकरण करना' },
                    { en: 'Raise the living standards of Indians', hi: 'भारतीयों का जीवन-स्तर ऊँचा उठाना' }
                ],
                correctIndex: 0,
                explain: { en: 'India was run as a supplier of raw materials and a market for British manufactured goods.', hi: 'भारत को कच्चे माल के आपूर्तिकर्ता और ब्रिटिश निर्मित माल के बाज़ार के रूप में चलाया गया।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'India\'s traditional handicraft industries declined mainly because of…', hi: 'भारत के परंपरागत हस्तशिल्प उद्योग मुख्यतः क्यों नष्ट हुए?' },
                options: [
                    { en: 'Competition from cheap machine-made British goods and discriminatory tariffs', hi: 'सस्ते मशीन-निर्मित ब्रिटिश माल से प्रतिस्पर्धा और भेदभावपूर्ण शुल्क' },
                    { en: 'A fall in Indian demand for cloth', hi: 'भारतीय कपड़े की माँग में गिरावट' },
                    { en: 'Government support for handicraft exports', hi: 'हस्तशिल्प निर्यात को सरकारी सहायता' }
                ],
                correctIndex: 0,
                explain: { en: 'British policy opened India to cheap factory goods while taxing Indian finished goods abroad.', hi: 'ब्रिटिश नीति ने भारत को सस्ते कारख़ाना-माल के लिए खोल दिया जबकि भारतीय तैयार माल पर विदेश में शुल्क लगाए।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: '\'De-industrialisation\' under colonial rule means…', hi: 'औपनिवेशिक काल में \'अनौद्योगीकरण\' का अर्थ है…' },
                options: [
                    { en: 'The decline of India\'s traditional industries without modern industry replacing them', hi: 'भारत के परंपरागत उद्योगों का पतन, जबकि आधुनिक उद्योग उनका स्थान नहीं ले सके' },
                    { en: 'Factories closing because of strikes', hi: 'हड़तालों के कारण कारख़ानों का बंद होना' },
                    { en: 'Workers moving from services to agriculture', hi: 'श्रमिकों का सेवाओं से कृषि में जाना' }
                ],
                correctIndex: 0,
                explain: { en: 'Old crafts shrank, but a modern industrial base was not built in their place.', hi: 'पुराने शिल्प सिकुड़ गए, पर उनकी जगह आधुनिक औद्योगिक आधार नहीं बना।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'In the colonial period India mainly exported…', hi: 'औपनिवेशिक काल में भारत मुख्यतः निर्यात करता था…' },
                options: [
                    { en: 'Raw materials such as cotton, jute and indigo', hi: 'कपास, जूट और नील जैसे कच्चे माल' },
                    { en: 'Machinery and capital goods', hi: 'मशीनरी और पूँजीगत माल' },
                    { en: 'Finished cotton cloth', hi: 'तैयार सूती कपड़ा' }
                ],
                correctIndex: 0,
                explain: { en: 'India supplied raw materials to British industry.', hi: 'भारत ब्रिटिश उद्योग को कच्चा माल देता था।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'In the colonial period India mainly imported…', hi: 'औपनिवेशिक काल में भारत मुख्यतः आयात करता था…' },
                options: [
                    { en: 'Finished consumer goods such as cloth and light machinery from Britain', hi: 'ब्रिटेन से कपड़ा और हल्की मशीनरी जैसा तैयार उपभोक्ता माल' },
                    { en: 'Raw cotton and jute', hi: 'कच्ची कपास और जूट' },
                    { en: 'Only foodgrains', hi: 'केवल अनाज' }
                ],
                correctIndex: 0,
                explain: { en: 'India was a market for British manufactures.', hi: 'भारत ब्रिटिश निर्मित माल का बाज़ार था।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'India had a large export surplus in the colonial period, yet it did not bring wealth into the country because it was used to…', hi: 'औपनिवेशिक काल में भारत का निर्यात आधिक्य बड़ा था, फिर भी देश में धन नहीं आया, क्योंकि उसका उपयोग हुआ…' },
                options: [
                    { en: 'Pay for Britain\'s administrative costs, wars, interest and pensions (the \'drain of wealth\')', hi: 'ब्रिटेन के प्रशासनिक खर्चों, युद्धों, ब्याज और पेंशन चुकाने में (\'धन का निकास\')' },
                    { en: 'Build Indian factories', hi: 'भारतीय कारख़ाने बनाने में' },
                    { en: 'Pay Indian farmers', hi: 'भारतीय किसानों को भुगतान में' }
                ],
                correctIndex: 0,
                explain: { en: 'The surplus was drained to Britain without equal return.', hi: 'आधिक्य बिना बराबर प्रतिफल के ब्रिटेन चला गया।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'At Independence the occupational structure of India was…', hi: 'स्वतंत्रता के समय भारत की व्यावसायिक संरचना थी…' },
                options: [
                    { en: 'Most workers depended on agriculture, with small shares in industry and services', hi: 'अधिकांश कामगार कृषि पर निर्भर थे, उद्योग और सेवाओं में छोटे हिस्से के साथ' },
                    { en: 'Most workers were in manufacturing', hi: 'अधिकांश कामगार विनिर्माण में थे' },
                    { en: 'Most workers were in services', hi: 'अधिकांश कामगार सेवाओं में थे' }
                ],
                correctIndex: 0,
                explain: { en: 'A very large share of the workforce depended on farming.', hi: 'कामगारों का बहुत बड़ा हिस्सा खेती पर निर्भर था।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'The Zamindari system kept farm productivity low mainly because…', hi: 'ज़मींदारी प्रथा ने कृषि उत्पादकता को मुख्यतः इसलिए कम रखा क्योंकि…' },
                options: [
                    { en: 'Zamindars collected rent but invested little in the land, and cultivators had little security', hi: 'ज़मींदार लगान वसूलते थे पर भूमि में निवेश कम करते थे, और काश्तकारों को सुरक्षा नहीं थी' },
                    { en: 'Zamindars invested heavily in irrigation', hi: 'ज़मींदार सिंचाई में भारी निवेश करते थे' },
                    { en: 'Farmers owned the land and paid no revenue', hi: 'किसान भूमि के मालिक थे और राजस्व नहीं देते थे' }
                ],
                correctIndex: 0,
                explain: { en: 'Little incentive or security meant little improvement.', hi: 'प्रोत्साहन और सुरक्षा कम थी, इसलिए सुधार भी कम हुआ।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'British-built railways mainly…', hi: 'अंग्रेज़ों द्वारा बनाई रेलों ने मुख्यतः…' },
                options: [
                    { en: 'Served colonial interests by moving raw materials to ports and troops, though they also linked markets', hi: 'औपनिवेशिक हितों की सेवा की — कच्चा माल बंदरगाहों और सेना को पहुँचाया, यद्यपि बाज़ारों को भी जोड़ा' },
                    { en: 'Were built to promote Indian manufacturing', hi: 'भारतीय विनिर्माण को बढ़ावा देने के लिए बनीं' },
                    { en: 'Were free for Indian traders', hi: 'भारतीय व्यापारियों के लिए मुफ़्त थीं' }
                ],
                correctIndex: 0,
                explain: { en: 'Infrastructure was built for the colonial economy first.', hi: 'बुनियादी ढाँचा पहले औपनिवेशिक अर्थव्यवस्था के लिए बना।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'Which describes India\'s demography at Independence?', hi: 'स्वतंत्रता के समय भारत की जनांकिकीय स्थिति का वर्णन कौन-सा है?' },
                options: [
                    { en: 'High birth and death rates, very high infant mortality and low literacy', hi: 'ऊँची जन्म और मृत्यु दरें, बहुत ऊँची शिशु मृत्यु दर और कम साक्षरता' },
                    { en: 'Low birth rate and high literacy', hi: 'नीची जन्म दर और ऊँची साक्षरता' },
                    { en: 'Low death rate and long life expectancy', hi: 'नीची मृत्यु दर और लंबी आयु-संभाव्यता' }
                ],
                correctIndex: 0,
                explain: { en: 'Health and education indicators were very poor.', hi: 'स्वास्थ्य और शिक्षा के संकेतक बहुत ख़राब थे।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'Indian agriculture at Independence was…', hi: 'स्वतंत्रता के समय भारतीय कृषि थी…' },
                options: [
                    { en: 'Stagnant, with low productivity despite being the main livelihood', hi: 'मुख्य आजीविका होते हुए भी स्थिर और कम उत्पादकता वाली' },
                    { en: 'Highly mechanised and growing fast', hi: 'अत्यधिक मशीनीकृत और तेज़ी से बढ़ती' },
                    { en: 'Fully irrigated', hi: 'पूरी तरह सिंचित' }
                ],
                correctIndex: 0,
                explain: { en: 'Low productivity and little investment kept it stagnant.', hi: 'कम उत्पादकता और कम निवेश ने इसे स्थिर रखा।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            },
            {
                level: 'understand',
                question: { en: 'Modern industry at Independence was…', hi: 'स्वतंत्रता के समय आधुनिक उद्योग था…' },
                options: [
                    { en: 'Limited, with a weak capital-goods base', hi: 'सीमित, पूँजीगत माल का कमज़ोर आधार लिए' },
                    { en: 'Strong in capital goods', hi: 'पूँजीगत माल में मज़बूत' },
                    { en: 'Mostly state-owned', hi: 'अधिकांशतः राज्य-स्वामित्व वाला' }
                ],
                correctIndex: 0,
                explain: { en: 'Later plans stressed heavy industry to correct this.', hi: 'बाद की योजनाओं ने इसे सुधारने के लिए भारी उद्योग पर बल दिया।' },
                syllabusId: 'XII-B-U6-INDEPENDENCE'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-system-planning'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'An economy in which public and private sectors exist together is a…', hi: 'जिस अर्थव्यवस्था में सार्वजनिक और निजी क्षेत्र साथ-साथ हों, वह है…' },
                options: [
                    { en: 'Mixed economy', hi: 'मिश्रित अर्थव्यवस्था' },
                    { en: 'Capitalist economy', hi: 'पूँजीवादी अर्थव्यवस्था' },
                    { en: 'Socialist economy', hi: 'समाजवादी अर्थव्यवस्था' }
                ],
                correctIndex: 0,
                explain: { en: 'India adopted a mixed economy.', hi: 'भारत ने मिश्रित अर्थव्यवस्था अपनाई।' },
                syllabusId: 'XII-B-U6-SYSTEM'
            },
            {
                level: 'understand',
                question: { en: 'India chose a mixed economy because it wanted…', hi: 'भारत ने मिश्रित अर्थव्यवस्था इसलिए चुनी क्योंकि वह चाहता था…' },
                options: [
                    { en: 'State-led development of basic industries and a role for private enterprise', hi: 'बुनियादी उद्योगों का राज्य-नेतृत्व में विकास और निजी उद्यम की भूमिका' },
                    { en: 'No private firms', hi: 'कोई निजी फ़र्म नहीं' },
                    { en: 'A free market with no government role', hi: 'सरकार की भूमिका के बिना मुक्त बाज़ार' }
                ],
                correctIndex: 0,
                explain: { en: 'It combined state direction with private initiative.', hi: 'इसमें राज्य के निर्देश और निजी पहल का मेल था।' },
                syllabusId: 'XII-B-U6-SYSTEM'
            },
            {
                level: 'understand',
                question: { en: 'In a capitalist economy resources are mainly…', hi: 'पूँजीवादी अर्थव्यवस्था में संसाधन मुख्यतः…' },
                options: [
                    { en: 'Privately owned and allocated through markets', hi: 'निजी स्वामित्व में और बाज़ार द्वारा आवंटित' },
                    { en: 'Owned by the state and allocated by planners', hi: 'राज्य के स्वामित्व में और योजनाकारों द्वारा आवंटित' },
                    { en: 'Allocated by custom', hi: 'रीति-रिवाज से आवंटित' }
                ],
                correctIndex: 0,
                explain: { en: 'Markets and prices guide allocation.', hi: 'बाज़ार और कीमतें आवंटन को दिशा देती हैं।' },
                syllabusId: 'XII-B-U6-SYSTEM'
            },
            {
                level: 'understand',
                question: { en: 'In a socialist economy…', hi: 'समाजवादी अर्थव्यवस्था में…' },
                options: [
                    { en: 'The state owns the means of production and decides what, how and for whom to produce', hi: 'राज्य उत्पादन के साधनों का स्वामी है और तय करता है कि क्या, कैसे और किसके लिए उत्पादन हो' },
                    { en: 'All production is for export', hi: 'सारा उत्पादन निर्यात के लिए होता है' },
                    { en: 'Prices alone decide everything', hi: 'केवल कीमतें सब कुछ तय करती हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Central decisions replace market decisions.', hi: 'बाज़ार के निर्णयों की जगह केंद्रीय निर्णय लेते हैं।' },
                syllabusId: 'XII-B-U6-SYSTEM'
            },
            {
                level: 'understand',
                question: { en: 'The body set up in 1950 to prepare Five-Year Plans was the…', hi: '1950 में पंचवर्षीय योजनाएँ बनाने के लिए गठित निकाय था…' },
                options: [
                    { en: 'Planning Commission', hi: 'योजना आयोग' },
                    { en: 'Finance Commission', hi: 'वित्त आयोग' },
                    { en: 'Reserve Bank of India', hi: 'भारतीय रिज़र्व बैंक' }
                ],
                correctIndex: 0,
                explain: { en: 'The Planning Commission designed the Plans.', hi: 'योजना आयोग योजनाएँ बनाता था।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'Raising the economy\'s capacity to produce goods and services is the goal of…', hi: 'अर्थव्यवस्था की वस्तुएँ और सेवाएँ उत्पादित करने की क्षमता बढ़ाना किस लक्ष्य का हिस्सा है?' },
                options: [
                    { en: 'Growth', hi: 'संवृद्धि' },
                    { en: 'Modernisation', hi: 'आधुनिकीकरण' },
                    { en: 'Self-reliance', hi: 'आत्मनिर्भरता' },
                    { en: 'Equity', hi: 'समता (इक्विटी)' }
                ],
                correctIndex: 0,
                explain: { en: 'Growth means rising productive capacity and output.', hi: 'संवृद्धि का अर्थ है उत्पादन-क्षमता और उत्पादन का बढ़ना।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'Adopting new technology and a changed social outlook, such as women\'s role in work, is…', hi: 'नई तकनीक अपनाना और सामाजिक दृष्टिकोण बदलना (जैसे महिलाओं की कार्य में भूमिका) है…' },
                options: [
                    { en: 'Modernisation', hi: 'आधुनिकीकरण' },
                    { en: 'Growth', hi: 'संवृद्धि' },
                    { en: 'Self-reliance', hi: 'आत्मनिर्भरता' },
                    { en: 'Equity', hi: 'समता (इक्विटी)' }
                ],
                correctIndex: 0,
                explain: { en: 'Modernisation covers both technology and social change.', hi: 'आधुनिकीकरण में तकनीक और सामाजिक परिवर्तन दोनों आते हैं।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'Reducing dependence on imports, especially of food and capital goods, is…', hi: 'आयात पर निर्भरता घटाना, विशेषकर खाद्यान्न और पूँजीगत माल के, है…' },
                options: [
                    { en: 'Self-reliance', hi: 'आत्मनिर्भरता' },
                    { en: 'Growth', hi: 'संवृद्धि' },
                    { en: 'Modernisation', hi: 'आधुनिकीकरण' },
                    { en: 'Equity', hi: 'समता (इक्विटी)' }
                ],
                correctIndex: 0,
                explain: { en: 'Self-reliance means producing key goods at home.', hi: 'आत्मनिर्भरता का अर्थ है ज़रूरी माल घर में बनाना।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'Ensuring that the benefits of growth reach the poor and inequality falls is…', hi: 'यह सुनिश्चित करना कि संवृद्धि का लाभ निर्धनों तक पहुँचे और असमानता घटे, है…' },
                options: [
                    { en: 'Equity', hi: 'समता (इक्विटी)' },
                    { en: 'Growth', hi: 'संवृद्धि' },
                    { en: 'Modernisation', hi: 'आधुनिकीकरण' },
                    { en: 'Self-reliance', hi: 'आत्मनिर्भरता' }
                ],
                correctIndex: 0,
                explain: { en: 'Equity concerns the fair sharing of gains.', hi: 'समता का संबंध लाभों के न्यायसंगत बँटवारे से है।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'Heavy industry and basic infrastructure were mainly assigned to the…', hi: 'भारी उद्योग और बुनियादी ढाँचा मुख्यतः किसे सौंपा गया?' },
                options: [
                    { en: 'Public sector', hi: 'सार्वजनिक क्षेत्र' },
                    { en: 'Private sector', hi: 'निजी क्षेत्र' },
                    { en: 'Household sector', hi: 'परिवार क्षेत्र' }
                ],
                correctIndex: 0,
                explain: { en: 'The state took the lead in heavy industry.', hi: 'भारी उद्योग में राज्य ने नेतृत्व किया।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'analyse',
                question: { en: 'Why do planners pursue several goals together rather than only growth?', hi: 'योजनाकार केवल संवृद्धि नहीं, कई लक्ष्य एक साथ क्यों अपनाते हैं?' },
                options: [
                    { en: 'Growth alone may leave the poor behind; the goals are meant to support each other', hi: 'केवल संवृद्धि निर्धनों को पीछे छोड़ सकती है; लक्ष्य एक-दूसरे के पूरक होने चाहिए' },
                    { en: 'Because growth is unimportant', hi: 'क्योंकि संवृद्धि महत्वहीन है' },
                    { en: 'Because the law requires four goals', hi: 'क्योंकि क़ानून चार लक्ष्य माँगता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Balanced development needs more than output growth.', hi: 'संतुलित विकास के लिए केवल उत्पादन वृद्धि पर्याप्त नहीं।' },
                syllabusId: 'XII-B-U6-PLANS'
            },
            {
                level: 'understand',
                question: { en: 'Which of these was NOT a goal of the Five-Year Plans?', hi: 'इनमें से कौन पंचवर्षीय योजनाओं का लक्ष्य नहीं था?' },
                options: [
                    { en: 'Maximising foreign debt', hi: 'विदेशी ऋण को अधिकतम करना' },
                    { en: 'Growth', hi: 'संवृद्धि' },
                    { en: 'Equity', hi: 'समता' },
                    { en: 'Self-reliance', hi: 'आत्मनिर्भरता' }
                ],
                correctIndex: 0,
                explain: { en: 'Debt was never a goal; self-reliance aimed to avoid dependence.', hi: 'ऋण कभी लक्ष्य नहीं था; आत्मनिर्भरता का उद्देश्य निर्भरता से बचना था।' },
                syllabusId: 'XII-B-U6-PLANS'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-agriculture-reforms'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'Abolition of zamindari (intermediaries) is a…', hi: 'ज़मींदारी (बिचौलियों) की समाप्ति है एक…' },
                options: [
                    { en: 'Land reform (institutional change)', hi: 'भूमि सुधार (संस्थागत परिवर्तन)' },
                    { en: 'Green Revolution technology', hi: 'हरित क्रांति की तकनीक' },
                    { en: 'Price support measure', hi: 'मूल्य समर्थन उपाय' }
                ],
                correctIndex: 0,
                explain: { en: 'It changed who holds rights over land.', hi: 'इसने भूमि पर अधिकार रखने वाले को बदला।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'A legal limit on how much land one person may own is a…', hi: 'एक व्यक्ति कितनी भूमि रख सकता है, उसकी क़ानूनी सीमा है…' },
                options: [
                    { en: 'Land ceiling', hi: 'भूमि की अधिकतम सीमा' },
                    { en: 'Tenancy reform', hi: 'काश्तकारी सुधार' },
                    { en: 'Consolidation of holdings', hi: 'जोतों की चकबंदी' }
                ],
                correctIndex: 0,
                explain: { en: 'Ceilings aim to spread land more evenly.', hi: 'अधिकतम सीमा भूमि को अधिक समान रूप से बाँटने का प्रयास है।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'Giving tenants security of tenure and fair rent is…', hi: 'काश्तकारों को कार्यकाल की सुरक्षा और उचित लगान देना है…' },
                options: [
                    { en: 'Tenancy reform', hi: 'काश्तकारी सुधार' },
                    { en: 'Land ceiling', hi: 'भूमि की अधिकतम सीमा' },
                    { en: 'Consolidation of holdings', hi: 'जोतों की चकबंदी' }
                ],
                correctIndex: 0,
                explain: { en: 'Tenancy reform protects those who farm rented land.', hi: 'काश्तकारी सुधार किराये की भूमि जोतने वालों को सुरक्षा देता है।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'Joining scattered small plots into a compact holding is…', hi: 'बिखरे छोटे खेतों को मिलाकर एक सघन जोत बनाना है…' },
                options: [
                    { en: 'Consolidation of holdings', hi: 'जोतों की चकबंदी' },
                    { en: 'Land ceiling', hi: 'भूमि की अधिकतम सीमा' },
                    { en: 'Tenancy reform', hi: 'काश्तकारी सुधार' }
                ],
                correctIndex: 0,
                explain: { en: 'Consolidation reduces fragmentation of land.', hi: 'चकबंदी भूमि के विखंडन को घटाती है।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'Which of these is a technological, not an institutional, change?', hi: 'इनमें से कौन तकनीकी परिवर्तन है, संस्थागत नहीं?' },
                options: [
                    { en: 'High-yielding variety (HYV) seeds', hi: 'उच्च उपज किस्म (HYV) के बीज' },
                    { en: 'Abolition of zamindari', hi: 'ज़मींदारी की समाप्ति' },
                    { en: 'Land ceiling', hi: 'भूमि की अधिकतम सीमा' }
                ],
                correctIndex: 0,
                explain: { en: 'Seeds and inputs are technology; land rights are institutions.', hi: 'बीज और आगत तकनीक हैं; भूमि अधिकार संस्थाएँ।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'The Green Revolution relied mainly on…', hi: 'हरित क्रांति मुख्यतः किस पर निर्भर थी?' },
                options: [
                    { en: 'HYV seeds, chemical fertilisers and assured irrigation', hi: 'HYV बीज, रासायनिक उर्वरक और सुनिश्चित सिंचाई' },
                    { en: 'Textile mills', hi: 'कपड़ा मिलें' },
                    { en: 'Foodgrain imports', hi: 'अनाज का आयात' }
                ],
                correctIndex: 0,
                explain: { en: 'New seeds needed fertiliser and water to deliver high yields.', hi: 'नए बीजों को ऊँची उपज के लिए उर्वरक और पानी चाहिए था।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'The Green Revolution of the mid-1960s first succeeded mainly in…', hi: '1960 के दशक के मध्य की हरित क्रांति पहले मुख्यतः किसमें सफल हुई?' },
                options: [
                    { en: 'Wheat, in Punjab, Haryana and western Uttar Pradesh', hi: 'गेहूँ में, पंजाब, हरियाणा और पश्चिमी उत्तर प्रदेश में' },
                    { en: 'Pulses everywhere', hi: 'हर जगह दालों में' },
                    { en: 'Jute in Bengal', hi: 'बंगाल में जूट में' }
                ],
                correctIndex: 0,
                explain: { en: 'Benefits were concentrated in certain crops and regions.', hi: 'लाभ कुछ फ़सलों और क्षेत्रों में केंद्रित रहे।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'An economic implication of the Green Revolution was…', hi: 'हरित क्रांति का एक आर्थिक निहितार्थ था…' },
                options: [
                    { en: 'Higher foodgrain output and marketable surplus, reducing food imports', hi: 'अनाज उत्पादन और विपणन योग्य अधिशेष में वृद्धि, खाद्य आयात में कमी' },
                    { en: 'Lower food production', hi: 'खाद्य उत्पादन में कमी' },
                    { en: 'Less fertiliser use', hi: 'उर्वरक उपयोग में कमी' }
                ],
                correctIndex: 0,
                explain: { en: 'India moved towards self-sufficiency in foodgrains.', hi: 'भारत अनाज में आत्मनिर्भरता की ओर बढ़ा।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'A criticism of the Green Revolution is that…', hi: 'हरित क्रांति की एक आलोचना यह है कि…' },
                options: [
                    { en: 'Benefits were uneven across regions, crops and farm sizes', hi: 'लाभ क्षेत्रों, फ़सलों और जोत-आकारों में असमान रहे' },
                    { en: 'It raised no output', hi: 'इसने उत्पादन नहीं बढ़ाया' },
                    { en: 'It abolished irrigation', hi: 'इसने सिंचाई समाप्त कर दी' }
                ],
                correctIndex: 0,
                explain: { en: 'Regional and farm-size inequalities widened.', hi: 'क्षेत्रीय और जोत-आकार की असमानताएँ बढ़ीं।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'Marketable surplus is…', hi: 'विपणन योग्य अधिशेष है…' },
                options: [
                    { en: 'The part of farm output that farmers sell in the market', hi: 'कृषि उत्पादन का वह भाग जो किसान बाज़ार में बेचते हैं' },
                    { en: 'Total farm output', hi: 'कुल कृषि उत्पादन' },
                    { en: 'Output kept for own use', hi: 'अपने उपयोग के लिए रखा उत्पादन' }
                ],
                correctIndex: 0,
                explain: { en: 'More output per farm raises what reaches the market.', hi: 'प्रति खेत अधिक उत्पादन बाज़ार तक पहुँचने वाला भाग बढ़ाता है।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'A Minimum Support Price (MSP) is…', hi: 'न्यूनतम समर्थन मूल्य (MSP) है…' },
                options: [
                    { en: 'A floor price at which the government buys specified crops', hi: 'वह न्यूनतम कीमत जिस पर सरकार निर्दिष्ट फ़सलें खरीदती है' },
                    { en: 'A ceiling price', hi: 'अधिकतम कीमत' },
                    { en: 'A free seed scheme', hi: 'मुफ़्त बीज योजना' }
                ],
                correctIndex: 0,
                explain: { en: 'It protects farmers from price falls.', hi: 'यह किसानों को कीमत गिरने से बचाता है।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'Subsidies on fertiliser, power and credit were given to…', hi: 'उर्वरक, बिजली और ऋण पर सब्सिडी दी गई ताकि…' },
                options: [
                    { en: 'Encourage farmers to adopt new technology', hi: 'किसान नई तकनीक अपनाने को प्रोत्साहित हों' },
                    { en: 'Discourage input use', hi: 'आगतों का उपयोग हतोत्साहित हो' },
                    { en: 'Reduce output', hi: 'उत्पादन घटे' }
                ],
                correctIndex: 0,
                explain: { en: 'Lower input costs made new methods affordable.', hi: 'आगत की लागत घटने से नई विधियाँ सुलभ हुईं।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'analyse',
                question: { en: 'Why did the share of workers in agriculture fall only slowly while its GDP share fell fast?', hi: 'कृषि का GDP में हिस्सा तेज़ी से घटा पर कामगारों में हिस्सा धीरे-धीरे क्यों घटा?' },
                options: [
                    { en: 'Industry and services did not create enough jobs to absorb surplus farm labour', hi: 'उद्योग और सेवाएँ अतिरिक्त कृषि श्रम को खपाने जितने रोज़गार नहीं बना सके' },
                    { en: 'Farm work became more productive for everyone', hi: 'कृषि कार्य सबके लिए अधिक उत्पादक हो गया' },
                    { en: 'Workers preferred agriculture', hi: 'कामगार कृषि को पसंद करते थे' }
                ],
                correctIndex: 0,
                explain: { en: 'Jobs outside agriculture grew too slowly.', hi: 'कृषि के बाहर रोज़गार बहुत धीरे बढ़े।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            },
            {
                level: 'understand',
                question: { en: 'Land reforms had limited success in many states mainly because of…', hi: 'कई राज्यों में भूमि सुधार को सीमित सफलता मिली, मुख्यतः…' },
                options: [
                    { en: 'Weak implementation, landlord resistance and legal loopholes', hi: 'कमज़ोर क्रियान्वयन, भूस्वामियों के विरोध और क़ानूनी खामियों के कारण' },
                    { en: 'Excellent implementation', hi: 'उत्कृष्ट क्रियान्वयन' },
                    { en: 'An abundance of land', hi: 'भूमि की प्रचुरता' }
                ],
                correctIndex: 0,
                explain: { en: 'Laws existed but enforcement was uneven.', hi: 'क़ानून थे पर लागू करना असमान रहा।' },
                syllabusId: 'XII-B-U6-AGRICULTURE'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-industry-policy'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'The Industrial Policy Resolution 1956 divided industries into…', hi: 'औद्योगिक नीति प्रस्ताव 1956 ने उद्योगों को बाँटा…' },
                options: [
                    { en: 'Three schedules (A, B and C)', hi: 'तीन अनुसूचियों (A, B और C) में' },
                    { en: 'Two lists', hi: 'दो सूचियों में' },
                    { en: 'No categories', hi: 'किसी श्रेणी में नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'The schedules set the roles of state and private sector.', hi: 'अनुसूचियों ने राज्य और निजी क्षेत्र की भूमिकाएँ तय कीं।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'Industries in Schedule A of IPR 1956 were…', hi: 'IPR 1956 की अनुसूची A के उद्योग थे…' },
                options: [
                    { en: 'Reserved for the state (exclusive public sector)', hi: 'राज्य के लिए आरक्षित (विशुद्ध सार्वजनिक क्षेत्र)' },
                    { en: 'Left to the private sector', hi: 'निजी क्षेत्र के लिए छोड़े गए' },
                    { en: 'Open to all', hi: 'सबके लिए खुले' }
                ],
                correctIndex: 0,
                explain: { en: 'Schedule A: state-owned industries.', hi: 'अनुसूची A: राज्य के स्वामित्व वाले उद्योग।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'In Schedule B industries the state would set up new units but…', hi: 'अनुसूची B के उद्योगों में राज्य नई इकाइयाँ लगाता, परंतु…' },
                options: [
                    { en: 'Private firms could supplement the state\'s effort', hi: 'निजी फ़र्में राज्य के प्रयास की पूरक हो सकती थीं' },
                    { en: 'Only foreign firms could operate', hi: 'केवल विदेशी फ़र्में चल सकती थीं' },
                    { en: 'Nobody else could join', hi: 'कोई और शामिल नहीं हो सकता था' }
                ],
                correctIndex: 0,
                explain: { en: 'Schedule B was state-led with private supplementation.', hi: 'अनुसूची B राज्य-नेतृत्व वाली थी, निजी पूरकता के साथ।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'Industries in Schedule C were…', hi: 'अनुसूची C के उद्योग थे…' },
                options: [
                    { en: 'Left to the private sector, subject to licensing and regulation', hi: 'निजी क्षेत्र के लिए छोड़े गए, लाइसेंस और नियमन के अधीन' },
                    { en: 'Run only by the state', hi: 'केवल राज्य द्वारा संचालित' },
                    { en: 'Banned', hi: 'प्रतिबंधित' }
                ],
                correctIndex: 0,
                explain: { en: 'The rest of industry stayed private but regulated.', hi: 'शेष उद्योग निजी रहे पर नियंत्रित।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'Industrial licensing required firms to…', hi: 'औद्योगिक लाइसेंसिंग के अनुसार फ़र्मों को…' },
                options: [
                    { en: 'Obtain government permission to start, expand or change products', hi: 'उद्योग शुरू करने, बढ़ाने या उत्पाद बदलने के लिए सरकारी अनुमति लेनी होती थी' },
                    { en: 'Register their exports only', hi: 'केवल निर्यात पंजीकृत कराना होता था' },
                    { en: 'Pay no taxes', hi: 'कोई कर नहीं देना होता था' }
                ],
                correctIndex: 0,
                explain: { en: 'Licences controlled entry and capacity.', hi: 'लाइसेंस प्रवेश और क्षमता को नियंत्रित करते थे।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'A small-scale industry is defined mainly by…', hi: 'लघु उद्योग की परिभाषा मुख्यतः किस पर आधारित थी?' },
                options: [
                    { en: 'A limit on investment in plant and machinery', hi: 'संयंत्र और मशीनरी में निवेश की सीमा' },
                    { en: 'The number of customers', hi: 'ग्राहकों की संख्या' },
                    { en: 'The owner\'s nationality', hi: 'स्वामी की राष्ट्रीयता' }
                ],
                correctIndex: 0,
                explain: { en: 'The investment ceiling decided the category.', hi: 'निवेश सीमा श्रेणी तय करती थी।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'A key role of small-scale industries is…', hi: 'लघु उद्योगों की एक प्रमुख भूमिका है…' },
                options: [
                    { en: 'Generating employment, since they use more labour per unit of capital', hi: 'रोज़गार सृजन, क्योंकि वे प्रति इकाई पूँजी अधिक श्रम लगाते हैं' },
                    { en: 'Capital-intensive mass production', hi: 'पूँजी-प्रधान बड़े पैमाने का उत्पादन' },
                    { en: 'Creating monopolies', hi: 'एकाधिकार बनाना' }
                ],
                correctIndex: 0,
                explain: { en: 'They are labour-intensive.', hi: 'वे श्रम-प्रधान होते हैं।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'Certain products were reserved for small-scale producers to…', hi: 'कुछ उत्पाद लघु उत्पादकों के लिए आरक्षित किए गए ताकि…' },
                options: [
                    { en: 'Protect them from large-firm competition and promote employment', hi: 'उन्हें बड़ी फ़र्मों की प्रतिस्पर्धा से बचाया जाए और रोज़गार बढ़े' },
                    { en: 'Discourage them', hi: 'उन्हें हतोत्साहित किया जाए' },
                    { en: 'Increase imports', hi: 'आयात बढ़ें' }
                ],
                correctIndex: 0,
                explain: { en: 'Reservation was a protective policy.', hi: 'आरक्षण एक संरक्षणात्मक नीति थी।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'Import substitution protected domestic industry by…', hi: 'आयात प्रतिस्थापन ने घरेलू उद्योग को संरक्षण दिया…' },
                options: [
                    { en: 'Imposing tariffs and quotas on imports', hi: 'आयात पर शुल्क और कोटा लगाकर' },
                    { en: 'Subsidising imports', hi: 'आयात पर सब्सिडी देकर' },
                    { en: 'Removing all tariffs', hi: 'सभी शुल्क हटाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'Imports became costlier or limited.', hi: 'आयात महँगे या सीमित हो गए।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'A problem of the pre-1991 licensing regime was…', hi: '1991 से पहले की लाइसेंसिंग व्यवस्था की एक समस्या थी…' },
                options: [
                    { en: 'Delays, red tape and weak competition (the \'Licence-Permit-Quota Raj\')', hi: 'देरी, लालफ़ीताशाही और कमज़ोर प्रतिस्पर्धा (\'लाइसेंस-परमिट-कोटा राज\')' },
                    { en: 'Too many exports', hi: 'बहुत अधिक निर्यात' },
                    { en: 'Excess competition', hi: 'अत्यधिक प्रतिस्पर्धा' }
                ],
                correctIndex: 0,
                explain: { en: 'Controls slowed investment and efficiency.', hi: 'नियंत्रणों ने निवेश और कुशलता को धीमा किया।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'The MRTP Act 1969 aimed to…', hi: 'MRTP अधिनियम 1969 का उद्देश्य था…' },
                options: [
                    { en: 'Prevent concentration of economic power in large business houses', hi: 'बड़े व्यावसायिक घरानों में आर्थिक शक्ति का संकेंद्रण रोकना' },
                    { en: 'Promote monopolies', hi: 'एकाधिकार को बढ़ावा देना' },
                    { en: 'Encourage imports', hi: 'आयात को प्रोत्साहित करना' }
                ],
                correctIndex: 0,
                explain: { en: 'It was meant to curb monopoly power.', hi: 'इसका उद्देश्य एकाधिकार शक्ति पर अंकुश था।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'Public sector enterprises were expected to…', hi: 'सार्वजनिक क्षेत्र के उद्यमों से अपेक्षा थी कि वे…' },
                options: [
                    { en: 'Build basic and heavy industries and infrastructure that private firms might not undertake', hi: 'ऐसे बुनियादी और भारी उद्योग व ढाँचा बनाएँ जिन्हें निजी फ़र्में शायद न अपनाएँ' },
                    { en: 'Make profit only', hi: 'केवल लाभ कमाएँ' },
                    { en: 'Provide only consumer goods', hi: 'केवल उपभोक्ता माल दें' }
                ],
                correctIndex: 0,
                explain: { en: 'The state filled gaps in capital and heavy industry.', hi: 'राज्य ने पूँजी और भारी उद्योग की कमी भरी।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            },
            {
                level: 'understand',
                question: { en: 'A common criticism of public sector enterprises was…', hi: 'सार्वजनिक क्षेत्र के उद्यमों की एक आम आलोचना थी…' },
                options: [
                    { en: 'Many ran at a loss with poor efficiency', hi: 'कई घाटे में चलते थे और कुशलता कम थी' },
                    { en: 'They were too profitable', hi: 'वे बहुत अधिक लाभकारी थे' },
                    { en: 'They employed nobody', hi: 'वे किसी को रोज़गार नहीं देते थे' }
                ],
                correctIndex: 0,
                explain: { en: 'Weak incentives hurt performance.', hi: 'कमज़ोर प्रोत्साहनों ने प्रदर्शन को नुक़सान पहुँचाया।' },
                syllabusId: 'XII-B-U6-INDUSTRY'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-foreign-trade-policy'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'Import substitution means…', hi: 'आयात प्रतिस्थापन का अर्थ है…' },
                options: [
                    { en: 'Producing at home goods that would otherwise be imported', hi: 'जो माल अन्यथा आयात होता, उसे घर में बनाना' },
                    { en: 'Importing everything', hi: 'सब कुछ आयात करना' },
                    { en: 'Subsidising exports only', hi: 'केवल निर्यात को सब्सिडी देना' }
                ],
                correctIndex: 0,
                explain: { en: 'Domestic production replaces imports.', hi: 'घरेलू उत्पादन आयात की जगह लेता है।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'Which are tools of import substitution?', hi: 'आयात प्रतिस्थापन के उपकरण कौन-से हैं?' },
                options: [
                    { en: 'Tariffs and import quotas', hi: 'शुल्क और आयात कोटा' },
                    { en: 'Free trade agreements', hi: 'मुक्त व्यापार समझौते' },
                    { en: 'Export subsidies only', hi: 'केवल निर्यात सब्सिडी' }
                ],
                correctIndex: 0,
                explain: { en: 'Both restrict imports.', hi: 'दोनों आयात को सीमित करते हैं।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'A tariff is…', hi: 'शुल्क (टैरिफ़) है…' },
                options: [
                    { en: 'A tax on imports', hi: 'आयात पर कर' },
                    { en: 'A limit on the quantity imported', hi: 'आयातित मात्रा की सीमा' },
                    { en: 'A subsidy on exports', hi: 'निर्यात पर सब्सिडी' }
                ],
                correctIndex: 0,
                explain: { en: 'Tariffs raise the price of imports.', hi: 'शुल्क आयात की कीमत बढ़ाते हैं।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'A quota is…', hi: 'कोटा है…' },
                options: [
                    { en: 'A limit on the quantity of a good that may be imported', hi: 'किसी वस्तु की आयात योग्य मात्रा की सीमा' },
                    { en: 'A tax on imports', hi: 'आयात पर कर' },
                    { en: 'A gift from abroad', hi: 'विदेश से उपहार' }
                ],
                correctIndex: 0,
                explain: { en: 'Quotas cap physical quantities.', hi: 'कोटा भौतिक मात्रा सीमित करता है।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: '\'Export pessimism\' was the belief that…', hi: '\'निर्यात निराशावाद\' यह विश्वास था कि…' },
                options: [
                    { en: 'India\'s exports, mostly primary goods, had poor growth prospects, so growth should not depend on them', hi: 'भारत के निर्यात, जो अधिकतर प्राथमिक माल थे, की संभावनाएँ ख़राब हैं, इसलिए संवृद्धि उन पर निर्भर न हो' },
                    { en: 'Exports would grow rapidly', hi: 'निर्यात तेज़ी से बढ़ेंगे' },
                    { en: 'India should export nothing', hi: 'भारत को कुछ निर्यात नहीं करना चाहिए' }
                ],
                correctIndex: 0,
                explain: { en: 'This view supported inward-looking policy.', hi: 'इस दृष्टिकोण ने अंतर्मुखी नीति का समर्थन किया।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'A result of import substitution was…', hi: 'आयात प्रतिस्थापन का एक परिणाम था…' },
                options: [
                    { en: 'Protected domestic industries but weaker pressure to be efficient', hi: 'घरेलू उद्योग संरक्षित हुए पर कुशल बनने का दबाव कम हुआ' },
                    { en: 'Rapidly rising exports', hi: 'निर्यात का तेज़ी से बढ़ना' },
                    { en: 'No domestic industry', hi: 'घरेलू उद्योग का न होना' }
                ],
                correctIndex: 0,
                explain: { en: 'Protection reduced competition.', hi: 'संरक्षण ने प्रतिस्पर्धा घटाई।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'The 1991 BoP crisis was linked to…', hi: '1991 का BoP संकट जुड़ा था…' },
                options: [
                    { en: 'Low foreign exchange reserves, a large deficit and a rising oil import bill', hi: 'कम विदेशी मुद्रा भंडार, बड़े घाटे और बढ़ते तेल आयात बिल से' },
                    { en: 'A big trade surplus', hi: 'बड़े व्यापार आधिक्य से' },
                    { en: 'Excess foreign exchange', hi: 'अत्यधिक विदेशी मुद्रा से' }
                ],
                correctIndex: 0,
                explain: { en: 'Reserves fell to a few weeks of imports.', hi: 'भंडार कुछ सप्ताह के आयात जितना रह गया।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'India\'s imports in the 1950s and 60s included…', hi: '1950 और 60 के दशक में भारत के आयात में शामिल थे…' },
                options: [
                    { en: 'Foodgrains, machinery and capital goods', hi: 'अनाज, मशीनरी और पूँजीगत माल' },
                    { en: 'Software services', hi: 'सॉफ़्टवेयर सेवाएँ' },
                    { en: 'Only luxury goods', hi: 'केवल विलासिता का माल' }
                ],
                correctIndex: 0,
                explain: { en: 'Development needed machinery, and food was short.', hi: 'विकास को मशीनरी चाहिए थी और अनाज की कमी थी।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'Protecting domestic industry from foreign competition is called…', hi: 'घरेलू उद्योग को विदेशी प्रतिस्पर्धा से बचाना कहलाता है…' },
                options: [
                    { en: 'Protectionism', hi: 'संरक्षणवाद' },
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Protectionism uses tariffs, quotas and bans.', hi: 'संरक्षणवाद शुल्क, कोटा और प्रतिबंध अपनाता है।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'analyse',
                question: { en: 'Why was foreign exchange scarcity a worry for planners?', hi: 'योजनाकारों के लिए विदेशी मुद्रा की कमी चिंता क्यों थी?' },
                options: [
                    { en: 'Essential imports such as oil and capital goods had to be paid for in foreign exchange', hi: 'तेल और पूँजीगत माल जैसे ज़रूरी आयातों का भुगतान विदेशी मुद्रा में करना पड़ता था' },
                    { en: 'Because India had too much of it', hi: 'क्योंकि भारत के पास बहुत अधिक थी' },
                    { en: 'Because the rupee was not used', hi: 'क्योंकि रुपया चलता नहीं था' }
                ],
                correctIndex: 0,
                explain: { en: 'Scarcity limited what could be imported.', hi: 'कमी से आयात की सीमा तय होती थी।' },
                syllabusId: 'XII-B-U6-TRADE'
            },
            {
                level: 'understand',
                question: { en: 'A feature of pre-1991 trade policy was…', hi: '1991 से पहले की व्यापार नीति की एक विशेषता थी…' },
                options: [
                    { en: 'Inward-looking, with state control over trade and foreign exchange', hi: 'अंतर्मुखी, व्यापार और विदेशी मुद्रा पर राज्य के नियंत्रण के साथ' },
                    { en: 'Open and export-led', hi: 'खुली और निर्यात-प्रधान' },
                    { en: 'No regulation at all', hi: 'कोई नियमन नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'Trade was tightly regulated.', hi: 'व्यापार पर कड़ा नियमन था।' },
                syllabusId: 'XII-B-U6-TRADE'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-reforms-lpg'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'Abolishing industrial licensing for most industries is…', hi: 'अधिकांश उद्योगों के लिए औद्योगिक लाइसेंसिंग समाप्त करना है…' },
                options: [
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Privatisation', hi: 'निजीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Licensing removal reduces government control over industry.', hi: 'लाइसेंस हटाने से उद्योग पर सरकारी नियंत्रण घटता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'The government sells part of its shares in a public sector company (disinvestment).', hi: 'सरकार किसी सार्वजनिक क्षेत्र की कंपनी के कुछ शेयर बेचती है (विनिवेश)।' },
                options: [
                    { en: 'Privatisation', hi: 'निजीकरण' },
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Disinvestment reduces the public sector\'s role.', hi: 'विनिवेश सार्वजनिक क्षेत्र की भूमिका घटाता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'An Indian company handles customer calls for a firm in the USA (outsourcing).', hi: 'एक भारतीय कंपनी अमेरिका की किसी फ़र्म के ग्राहक-कॉल सँभालती है (बाह्य स्रोतीकरण)।' },
                options: [
                    { en: 'Globalisation', hi: 'वैश्वीकरण' },
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Privatisation', hi: 'निजीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Outsourcing links the economy with the world economy.', hi: 'बाह्य स्रोतीकरण अर्थव्यवस्था को विश्व अर्थव्यवस्था से जोड़ता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'Banks are allowed to fix many of their own interest rates (financial sector reform).', hi: 'बैंकों को अपनी कई ब्याज दरें स्वयं तय करने की अनुमति (वित्तीय क्षेत्र सुधार)।' },
                options: [
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Privatisation', hi: 'निजीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Deregulation is liberalisation.', hi: 'नियंत्रण-मुक्ति उदारीकरण है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'The list of industries reserved for the public sector is cut sharply.', hi: 'सार्वजनिक क्षेत्र के लिए आरक्षित उद्योगों की सूची में भारी कटौती।' },
                options: [
                    { en: 'Privatisation', hi: 'निजीकरण' },
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Opening reserved areas to private firms is privatisation.', hi: 'आरक्षित क्षेत्र निजी फ़र्मों के लिए खोलना निजीकरण है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'India joins the World Trade Organization (1995).', hi: 'भारत विश्व व्यापार संगठन (1995) में शामिल होता है।' },
                options: [
                    { en: 'Globalisation', hi: 'वैश्वीकरण' },
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Privatisation', hi: 'निजीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Joining the WTO integrates India into world trade rules.', hi: 'WTO में शामिल होना भारत को विश्व व्यापार नियमों से जोड़ता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'Entry restrictions and many price controls on firms are removed.', hi: 'फ़र्मों पर प्रवेश-प्रतिबंध और कई मूल्य नियंत्रण हटाए जाते हैं।' },
                options: [
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Privatisation', hi: 'निजीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Removing controls is liberalisation.', hi: 'नियंत्रण हटाना उदारीकरण है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'A majority stake in a public sector firm is sold to private investors.', hi: 'सार्वजनिक क्षेत्र की एक फ़र्म की बहुसंख्यक हिस्सेदारी निजी निवेशकों को बेची जाती है।' },
                options: [
                    { en: 'Privatisation', hi: 'निजीकरण' },
                    { en: 'Liberalisation', hi: 'उदारीकरण' },
                    { en: 'Globalisation', hi: 'वैश्वीकरण' }
                ],
                correctIndex: 0,
                explain: { en: 'Ownership moves from the state to private hands.', hi: 'स्वामित्व राज्य से निजी हाथों में जाता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'The 1991 reforms were triggered mainly by…', hi: '1991 के सुधारों का तात्कालिक कारण मुख्यतः था…' },
                options: [
                    { en: 'A balance of payments crisis with very low forex reserves', hi: 'बहुत कम विदेशी मुद्रा भंडार के साथ भुगतान संतुलन संकट' },
                    { en: 'A good harvest', hi: 'अच्छी फ़सल' },
                    { en: 'A trade surplus', hi: 'व्यापार आधिक्य' }
                ],
                correctIndex: 0,
                explain: { en: 'The crisis made reform urgent.', hi: 'संकट ने सुधारों को ज़रूरी बना दिया।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'A merit claimed for the LPG reforms is…', hi: 'LPG सुधारों का एक दावा किया गया लाभ है…' },
                options: [
                    { en: 'Faster GDP growth, more foreign investment and larger forex reserves', hi: 'तेज़ GDP संवृद्धि, अधिक विदेशी निवेश और बड़ा विदेशी मुद्रा भंडार' },
                    { en: 'A boom in agriculture', hi: 'कृषि में उछाल' },
                    { en: 'The end of inequality', hi: 'असमानता का अंत' }
                ],
                correctIndex: 0,
                explain: { en: 'Growth and external strength improved.', hi: 'संवृद्धि और बाह्य मज़बूती बढ़ी।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'A criticism of the LPG reforms is…', hi: 'LPG सुधारों की एक आलोचना है…' },
                options: [
                    { en: 'Weak growth in agriculture, jobless growth and widening inequality', hi: 'कृषि में कमज़ोर संवृद्धि, रोज़गारविहीन संवृद्धि और बढ़ती असमानता' },
                    { en: 'Slower growth', hi: 'धीमी संवृद्धि' },
                    { en: 'Smaller forex reserves', hi: 'छोटा विदेशी मुद्रा भंडार' }
                ],
                correctIndex: 0,
                explain: { en: 'Gains were uneven across sectors and groups.', hi: 'लाभ क्षेत्रों और समूहों में असमान रहे।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'Demonetisation (November 2016) withdrew…', hi: 'विमुद्रीकरण (नवंबर 2016) ने वापस लिए…' },
                options: [
                    { en: '₹500 and ₹1000 notes as legal tender', hi: '₹500 और ₹1000 के नोट वैध मुद्रा के रूप में' },
                    { en: 'All coins', hi: 'सभी सिक्के' },
                    { en: 'Only ₹10 notes', hi: 'केवल ₹10 के नोट' }
                ],
                correctIndex: 0,
                explain: { en: 'High-value notes ceased to be legal tender overnight.', hi: 'उच्च मूल्य के नोट रातोंरात वैध मुद्रा नहीं रहे।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'A stated aim of demonetisation was to…', hi: 'विमुद्रीकरण का एक घोषित उद्देश्य था…' },
                options: [
                    { en: 'Curb black money and counterfeit currency and encourage digital payments', hi: 'काले धन और जाली मुद्रा पर अंकुश और डिजिटल भुगतान को बढ़ावा' },
                    { en: 'Raise cash holdings', hi: 'नकदी धारण बढ़ाना' },
                    { en: 'Cut income tax', hi: 'आयकर घटाना' }
                ],
                correctIndex: 0,
                explain: { en: 'It targeted cash-based illegality.', hi: 'इसका लक्ष्य नकदी-आधारित अवैधता थी।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'GST replaced…', hi: 'GST ने किसकी जगह ली?' },
                options: [
                    { en: 'A set of central and state indirect taxes with one destination-based tax', hi: 'केंद्र और राज्यों के अनेक अप्रत्यक्ष करों की जगह एक गंतव्य-आधारित कर' },
                    { en: 'Income tax', hi: 'आयकर' },
                    { en: 'Customs duty', hi: 'सीमा शुल्क' }
                ],
                correctIndex: 0,
                explain: { en: 'Excise, VAT, service tax and others were merged.', hi: 'उत्पाद शुल्क, VAT, सेवा कर आदि मिला दिए गए।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'remember',
                question: { en: 'GST is a…', hi: 'GST है एक…' },
                options: [
                    { en: 'Indirect tax', hi: 'अप्रत्यक्ष कर' },
                    { en: 'Direct tax', hi: 'प्रत्यक्ष कर' }
                ],
                correctIndex: 0,
                explain: { en: 'The tax is collected from sellers but borne through prices by buyers.', hi: 'कर विक्रेताओं से वसूला जाता है पर कीमत के रूप में क्रेता वहन करते हैं।' },
                syllabusId: 'XII-B-U6-LPG'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-gst-cascade'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Cascading of taxes means…', hi: 'करों के सोपानी प्रभाव का अर्थ है…' },
                options: [
                    { en: 'tax is charged on tax already paid at earlier stages', hi: 'पहले के चरणों में चुकाए कर पर भी कर लगना' },
                    { en: 'tax is charged only once', hi: 'कर केवल एक बार लगना' },
                    { en: 'taxes are cut at every stage', hi: 'हर चरण पर कर घटना' },
                    { en: 'tax is paid only by the consumer', hi: 'कर केवल उपभोक्ता का चुकाना' }
                ],
                correctIndex: 0,
                explain: { en: 'Without credit, an earlier stage\'s tax is part of the next stage\'s cost and is taxed again.', hi: 'क्रेडिट के बिना पहले चरण का कर अगले चरण की लागत का भाग बनकर फिर कर-ग्रस्त होता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'remember',
                question: { en: 'GST is levied on…', hi: 'GST लगाया जाता है…' },
                options: [
                    { en: 'the value added at each stage, through input tax credit', hi: 'आगत-कर क्रेडिट के द्वारा हर चरण के मूल्यवर्धन पर' },
                    { en: 'only the final price without credit', hi: 'क्रेडिट के बिना केवल अंतिम कीमत पर' },
                    { en: 'profits only', hi: 'केवल लाभ पर' },
                    { en: 'incomes of households', hi: 'परिवारों की आय पर' }
                ],
                correctIndex: 0,
                explain: { en: 'Input tax credit means each seller is taxed only on what it adds.', hi: 'आगत-कर क्रेडिट के कारण हर विक्रेता पर केवल उसके जोड़े मूल्य पर कर लगता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'Input tax credit allows a seller to…', hi: 'आगत-कर क्रेडिट विक्रेता को अनुमति देता है कि वह…' },
                options: [
                    { en: 'subtract the tax paid on purchases from the tax collected on sales', hi: 'बिक्री पर वसूले कर में से खरीद पर चुकाया कर घटा दे' },
                    { en: 'avoid all tax', hi: 'सारा कर टाल दे' },
                    { en: 'pay tax twice', hi: 'दो बार कर चुकाए' },
                    { en: 'claim income tax refunds', hi: 'आयकर वापसी माँगे' }
                ],
                correctIndex: 0,
                explain: { en: 'Only the net tax is paid to the government.', hi: 'सरकार को केवल शुद्ध कर चुकाया जाता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'understand',
                question: { en: 'Under GST the total tax on a good equals…', hi: 'GST में किसी वस्तु पर कुल कर बराबर है…' },
                options: [
                    { en: 'the rate × the sum of the value added at all stages', hi: 'दर × सभी चरणों के मूल्यवर्धन का योग' },
                    { en: 'the rate × the final price including tax', hi: 'दर × कर सहित अंतिम कीमत' },
                    { en: 'the rate × the first stage only', hi: 'दर × केवल पहला चरण' },
                    { en: 'zero', hi: 'शून्य' }
                ],
                correctIndex: 0,
                explain: { en: 'Summing rate × value added over the stages gives rate × the pre-tax price of the final good.', hi: 'चरणों पर दर × मूल्यवर्धन जोड़ने से दर × अंतिम वस्तु का कर-पूर्व मूल्य मिलता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'apply',
                question: { en: 'Values added are ₹100, ₹20 and ₹30 and the GST rate is 18%. Total GST is…', hi: 'मूल्यवर्धन ₹100, ₹20 और ₹30 हैं और GST दर 18% है। कुल GST है…' },
                options: [
                    { en: '₹27', hi: '₹27' },
                    { en: '₹77.55', hi: '₹77.55' },
                    { en: '₹150', hi: '₹150' },
                    { en: '₹18', hi: '₹18' }
                ],
                correctIndex: 0,
                explain: { en: '18% × 150 = ₹27.', hi: '18% × 150 = ₹27।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'apply',
                question: { en: 'With no credit, the same chain at 18% collects about…', hi: 'क्रेडिट न होने पर वही शृंखला 18% पर लगभग वसूलेगी…' },
                options: [
                    { en: '₹77.55', hi: '₹77.55' },
                    { en: '₹27', hi: '₹27' },
                    { en: '₹150', hi: '₹150' },
                    { en: '₹18', hi: '₹18' }
                ],
                correctIndex: 0,
                explain: { en: 'Tax is charged at each stage on the tax-inclusive cost: 18 + 24.84 + 34.71 ≈ 77.55.', hi: 'हर चरण पर कर-सहित लागत पर कर लगता है: 18 + 24.84 + 34.71 ≈ 77.55।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'apply',
                question: { en: 'Manufacturer\'s tax is ₹18 and it is added to the wholesaler\'s cost. With no credit the wholesaler\'s tax base includes…', hi: 'निर्माता का कर ₹18 है और थोक व्यापारी की लागत में जुड़ जाता है। क्रेडिट न होने पर थोक व्यापारी का कर-आधार शामिल करता है…' },
                options: [
                    { en: 'that ₹18 of earlier tax', hi: 'पहले के उस ₹18 कर को' },
                    { en: 'nothing from the previous stage', hi: 'पिछले चरण का कुछ नहीं' },
                    { en: 'only its own margin', hi: 'केवल अपना मार्जिन' },
                    { en: 'only profits', hi: 'केवल लाभ' }
                ],
                correctIndex: 0,
                explain: { en: 'That is the tax-on-tax effect.', hi: 'यही कर-पर-कर प्रभाव है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'analyse',
                question: { en: 'Why does cascading raise the consumer\'s price above the GST price for the same margins?', hi: 'समान मार्जिन पर सोपानी प्रभाव उपभोक्ता की कीमत GST कीमत से अधिक क्यों करता है?' },
                options: [
                    { en: 'Earlier-stage tax is taxed again at each later stage', hi: 'पहले चरण का कर हर आगामी चरण पर फिर कर-ग्रस्त होता है' },
                    { en: 'Margins are larger', hi: 'मार्जिन बड़े होते हैं' },
                    { en: 'The rate is higher', hi: 'दर अधिक होती है' },
                    { en: 'Consumers pay income tax', hi: 'उपभोक्ता आयकर चुकाते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'The compounding of tax on tax adds to the final price.', hi: 'कर पर कर का चक्रवृद्धि प्रभाव अंतिम कीमत में जुड़ता है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'analyse',
                question: { en: 'Which change widens the gap between the no-credit total tax and the GST total tax?', hi: 'कौन-सा परिवर्तन क्रेडिट-रहित कुल कर और GST कुल कर के अंतर को बढ़ाता है?' },
                options: [
                    { en: 'A higher tax rate', hi: 'ऊँची कर दर' },
                    { en: 'A lower tax rate', hi: 'नीची कर दर' },
                    { en: 'Removing a stage\'s margin', hi: 'किसी चरण का मार्जिन हटाना' },
                    { en: 'Nothing — the gap is fixed', hi: 'कुछ नहीं — अंतर स्थिर है' }
                ],
                correctIndex: 0,
                explain: { en: 'Compounding grows faster at a higher rate.', hi: 'ऊँची दर पर चक्रवृद्धि तेज़ बढ़ती है।' },
                syllabusId: 'XII-B-U6-LPG'
            },
            {
                level: 'analyse',
                question: { en: 'The old tax system actually allowed some credits. So the lab\'s no-credit figures show…', hi: 'पुरानी कर व्यवस्था में कुछ क्रेडिट मिलता था। अतः लैब के क्रेडिट-रहित आँकड़े दिखाते हैं…' },
                options: [
                    { en: 'the worst case, giving the direction and logic of the problem', hi: 'सबसे बुरी स्थिति, जो समस्या की दिशा और तर्क देती है' },
                    { en: 'the exact old tax bill', hi: 'पुराने कर का सटीक बिल' },
                    { en: 'the exact GST bill', hi: 'GST का सटीक बिल' },
                    { en: 'nothing useful', hi: 'कुछ उपयोगी नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'It is an illustrative upper bound, not a replica of the old regime.', hi: 'यह एक उदाहरणात्मक ऊपरी सीमा है, पुरानी व्यवस्था की प्रतिकृति नहीं।' },
                syllabusId: 'XII-B-U6-LPG'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.taxGst !== 'number') return null;
                    const correct = Math.round(metrics.taxGst * 100) / 100;
                    const base = state.v1 + state.v2 + state.v3;
                    const options = quizNumericOptions(correct, [base - correct, Math.round((metrics.taxOld - correct) * 100) / 100 || 10, 10], { round: 2 });
                    return {
                        question: { en: `Values added are ₹${state.v1}, ₹${state.v2} and ₹${state.v3} and the GST rate is ${state.rate}%. What is the total GST collected on the good?`, hi: `मूल्यवर्धन ₹${state.v1}, ₹${state.v2} और ₹${state.v3} हैं और GST दर ${state.rate}% है। वस्तु पर कुल GST क्या वसूला जाएगा?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `GST = ${state.rate}% × (${state.v1} + ${state.v2} + ${state.v3}) = ₹${correct}.`, hi: `GST = ${state.rate}% × (${state.v1} + ${state.v2} + ${state.v3}) = ₹${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['ied-human-capital-concepts'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'Human capital is…', hi: 'मानव पूँजी है…' },
                options: [
                    { en: 'The skills, knowledge and health embodied in people that raise their productivity', hi: 'लोगों में निहित कौशल, ज्ञान और स्वास्थ्य जो उनकी उत्पादकता बढ़ाते हैं' },
                    { en: 'Machinery and buildings used in production', hi: 'उत्पादन में प्रयुक्त मशीनें और इमारतें' },
                    { en: 'Money held by households', hi: 'परिवारों के पास रखा धन' }
                ],
                correctIndex: 0,
                explain: { en: 'People become a resource when investment raises their productive ability.', hi: 'निवेश से लोगों की उत्पादन-क्षमता बढ़ने पर वे संसाधन बनते हैं।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Human capital differs from physical capital because it…', hi: 'मानव पूँजी भौतिक पूँजी से इस प्रकार भिन्न है कि वह…' },
                options: [
                    { en: 'Is embodied in people and cannot be separated from the person', hi: 'लोगों में निहित है और व्यक्ति से अलग नहीं की जा सकती' },
                    { en: 'Is made of machines', hi: 'मशीनों से बनी है' },
                    { en: 'Can be sold separately from its owner', hi: 'अपने स्वामी से अलग बेची जा सकती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Skills travel with the person, unlike a machine.', hi: 'कौशल व्यक्ति के साथ चलते हैं, मशीन की तरह नहीं।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Which is a source of human capital formation?', hi: 'इनमें से मानव पूँजी निर्माण का स्रोत कौन-सा है?' },
                options: [
                    { en: 'Spending on education', hi: 'शिक्षा पर व्यय' },
                    { en: 'Spending on luxury cars', hi: 'विलासिता की कारों पर व्यय' },
                    { en: 'Hoarding gold', hi: 'सोना जमा करना' }
                ],
                correctIndex: 0,
                explain: { en: 'Education builds knowledge and skills.', hi: 'शिक्षा ज्ञान और कौशल बनाती है।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Spending on health raises human capital by…', hi: 'स्वास्थ्य पर व्यय मानव पूँजी बढ़ाता है…' },
                options: [
                    { en: 'Increasing workers\' efficiency and productive years', hi: 'कामगारों की कुशलता और उत्पादक वर्ष बढ़ाकर' },
                    { en: 'Reducing the population', hi: 'जनसंख्या घटाकर' },
                    { en: 'Reducing demand', hi: 'माँग घटाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'Healthier people work better and longer.', hi: 'स्वस्थ लोग बेहतर और अधिक समय काम करते हैं।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'On-the-job training raises human capital by…', hi: 'कार्य पर प्रशिक्षण मानव पूँजी बढ़ाता है…' },
                options: [
                    { en: 'Adding job-specific skills', hi: 'कार्य-विशिष्ट कौशल जोड़कर' },
                    { en: 'Reducing the workforce', hi: 'कार्यबल घटाकर' },
                    { en: 'Raising rents', hi: 'किराया बढ़ाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'Training builds skills while working.', hi: 'काम करते हुए प्रशिक्षण कौशल बनाता है।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'A person moves from a village to a city to earn more. Which source of human capital formation is this?', hi: 'एक व्यक्ति अधिक कमाने के लिए गाँव से शहर जाता है। यह मानव पूँजी निर्माण का कौन-सा स्रोत है?' },
                options: [
                    { en: 'Migration', hi: 'प्रवास' },
                    { en: 'Education', hi: 'शिक्षा' },
                    { en: 'Health', hi: 'स्वास्थ्य' }
                ],
                correctIndex: 0,
                explain: { en: 'Migration costs are an investment for higher earnings.', hi: 'प्रवास की लागत ऊँची आय के लिए एक निवेश है।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Spending on finding out about jobs, wages and courses is…', hi: 'नौकरियों, वेतन और पाठ्यक्रमों की जानकारी पाने पर व्यय है…' },
                options: [
                    { en: 'Investment in information', hi: 'सूचना में निवेश' },
                    { en: 'Investment in health', hi: 'स्वास्थ्य में निवेश' },
                    { en: 'Investment in migration', hi: 'प्रवास में निवेश' }
                ],
                correctIndex: 0,
                explain: { en: 'Better information helps people use their skills well.', hi: 'बेहतर सूचना लोगों को अपने कौशल का अच्छा उपयोग करने में मदद देती है।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Brain drain means…', hi: 'प्रतिभा पलायन (ब्रेन ड्रेन) का अर्थ है…' },
                options: [
                    { en: 'Emigration of highly skilled people to other countries', hi: 'अत्यधिक कुशल लोगों का अन्य देशों में प्रवास' },
                    { en: 'Arrival of unskilled workers', hi: 'अकुशल कामगारों का आना' },
                    { en: 'A rise in student numbers', hi: 'छात्रों की संख्या बढ़ना' }
                ],
                correctIndex: 0,
                explain: { en: 'The home country loses the skills it paid to build.', hi: 'देश उन कौशलों को खो देता है जिन्हें बनाने में उसने व्यय किया।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Human capital formation raises growth mainly by…', hi: 'मानव पूँजी निर्माण संवृद्धि को मुख्यतः बढ़ाता है…' },
                options: [
                    { en: 'Raising labour productivity and enabling new technology to be used', hi: 'श्रम उत्पादकता बढ़ाकर और नई तकनीक के उपयोग को संभव बनाकर' },
                    { en: 'Lowering savings', hi: 'बचत घटाकर' },
                    { en: 'Cutting the workforce', hi: 'कार्यबल घटाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'Skilled workers produce more and adopt technology.', hi: 'कुशल कामगार अधिक उत्पादन करते हैं और तकनीक अपनाते हैं।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'Education can be both consumption and investment because it…', hi: 'शिक्षा उपभोग और निवेश दोनों हो सकती है क्योंकि वह…' },
                options: [
                    { en: 'Gives satisfaction now and raises earning capacity later', hi: 'अभी संतुष्टि देती है और आगे आय-क्षमता बढ़ाती है' },
                    { en: 'Never raises earnings', hi: 'आय कभी नहीं बढ़ाती' },
                    { en: 'Is only a cost', hi: 'केवल एक लागत है' }
                ],
                correctIndex: 0,
                explain: { en: 'Both benefits arise from the same spending.', hi: 'दोनों लाभ एक ही व्यय से मिलते हैं।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'The two most emphasised sources of human capital are…', hi: 'मानव पूँजी के दो सर्वाधिक ज़ोर दिए जाने वाले स्रोत हैं…' },
                options: [
                    { en: 'Education and health', hi: 'शिक्षा और स्वास्थ्य' },
                    { en: 'Gold and land', hi: 'सोना और भूमि' },
                    { en: 'Transport and storage', hi: 'परिवहन और भंडारण' }
                ],
                correctIndex: 0,
                explain: { en: 'They raise skills and the capacity to work.', hi: 'वे कौशल और काम करने की क्षमता बढ़ाते हैं।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'The Right to Education Act (2009) provides…', hi: 'शिक्षा का अधिकार अधिनियम (2009) प्रदान करता है…' },
                options: [
                    { en: 'Free and compulsory elementary education for children aged 6–14', hi: '6–14 वर्ष के बच्चों के लिए निःशुल्क और अनिवार्य प्रारंभिक शिक्षा' },
                    { en: 'Free college education for all', hi: 'सबके लिए निःशुल्क महाविद्यालय शिक्षा' },
                    { en: 'The closing of private schools', hi: 'निजी स्कूलों को बंद करना' }
                ],
                correctIndex: 0,
                explain: { en: 'It made elementary education a legal right.', hi: 'इसने प्रारंभिक शिक्षा को क़ानूनी अधिकार बनाया।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            },
            {
                level: 'understand',
                question: { en: 'The growth of India\'s education sector since Independence has been marked by…', hi: 'स्वतंत्रता के बाद भारत के शिक्षा क्षेत्र की वृद्धि की विशेषता है…' },
                options: [
                    { en: 'A large expansion in schools, colleges and enrolment, with gaps in quality and access remaining', hi: 'विद्यालयों, महाविद्यालयों और नामांकन में बड़ा विस्तार, गुणवत्ता और पहुँच में कमियाँ शेष' },
                    { en: 'No change in enrolment', hi: 'नामांकन में कोई परिवर्तन नहीं' },
                    { en: 'Closure of universities', hi: 'विश्वविद्यालयों का बंद होना' }
                ],
                correctIndex: 0,
                explain: { en: 'Quantity grew faster than quality in many places.', hi: 'कई जगह मात्रा गुणवत्ता से तेज़ बढ़ी।' },
                syllabusId: 'XII-B-U7-HUMAN-CAPITAL'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-employment-types'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A worker in a registered firm with a regular wage and social security is in the…', hi: 'पंजीकृत फ़र्म में नियमित वेतन और सामाजिक सुरक्षा वाला कामगार है…' },
                options: [
                    { en: 'Formal sector', hi: 'औपचारिक क्षेत्र में' },
                    { en: 'Informal sector', hi: 'अनौपचारिक क्षेत्र में' }
                ],
                correctIndex: 0,
                explain: { en: 'Formal work has registration, regular pay and protection.', hi: 'औपचारिक कार्य में पंजीकरण, नियमित वेतन और सुरक्षा होती है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'remember',
                question: { en: 'A street vendor with no social security is in the…', hi: 'बिना सामाजिक सुरक्षा वाला रेहड़ी-विक्रेता है…' },
                options: [
                    { en: 'Informal sector', hi: 'अनौपचारिक क्षेत्र में' },
                    { en: 'Formal sector', hi: 'औपचारिक क्षेत्र में' }
                ],
                correctIndex: 0,
                explain: { en: 'Informal workers lack job security and legal protection.', hi: 'अनौपचारिक कामगारों को रोज़गार-सुरक्षा और क़ानूनी संरक्षण नहीं मिलता।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'A construction labourer hired by the day is a…', hi: 'दिहाड़ी पर रखा निर्माण-मज़दूर है…' },
                options: [
                    { en: 'Casual wage labourer', hi: 'आकस्मिक मज़दूर' },
                    { en: 'Regular salaried employee', hi: 'नियमित वेतनभोगी कर्मचारी' },
                    { en: 'Self-employed', hi: 'स्व-नियोजित' }
                ],
                correctIndex: 0,
                explain: { en: 'Casual workers are hired for short periods.', hi: 'आकस्मिक कामगार थोड़े समय के लिए रखे जाते हैं।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'A farmer cultivating his own land is…', hi: 'अपनी भूमि जोतने वाला किसान है…' },
                options: [
                    { en: 'Self-employed', hi: 'स्व-नियोजित' },
                    { en: 'Regular salaried employee', hi: 'नियमित वेतनभोगी कर्मचारी' },
                    { en: 'Casual wage labourer', hi: 'आकस्मिक मज़दूर' }
                ],
                correctIndex: 0,
                explain: { en: 'Self-employed people run their own enterprise.', hi: 'स्व-नियोजित लोग अपना उद्यम स्वयं चलाते हैं।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'A teacher in a government school paid a monthly salary is a…', hi: 'मासिक वेतन पाने वाला सरकारी स्कूल का शिक्षक है…' },
                options: [
                    { en: 'Regular salaried employee', hi: 'नियमित वेतनभोगी कर्मचारी' },
                    { en: 'Casual wage labourer', hi: 'आकस्मिक मज़दूर' },
                    { en: 'Self-employed', hi: 'स्व-नियोजित' }
                ],
                correctIndex: 0,
                explain: { en: 'Regular salaried work has a fixed wage and continuity.', hi: 'नियमित वेतनभोगी कार्य में निश्चित वेतन और निरंतरता होती है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'The workforce participation rate (WPR) is…', hi: 'कार्यबल सहभागिता दर (WPR) है…' },
                options: [
                    { en: 'Workers as a percentage of the population', hi: 'जनसंख्या के प्रतिशत के रूप में कामगार' },
                    { en: 'Workers as a percentage of the labour force', hi: 'श्रम बल के प्रतिशत के रूप में कामगार' },
                    { en: 'Unemployed as a percentage of the labour force', hi: 'श्रम बल के प्रतिशत के रूप में बेरोज़गार' }
                ],
                correctIndex: 0,
                explain: { en: 'WPR = workers ÷ population × 100.', hi: 'WPR = कामगार ÷ जनसंख्या × 100।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'remember',
                question: { en: 'The unemployment rate is…', hi: 'बेरोज़गारी दर है…' },
                options: [
                    { en: 'Unemployed as a percentage of the labour force', hi: 'श्रम बल के प्रतिशत के रूप में बेरोज़गार' },
                    { en: 'Unemployed as a percentage of the population', hi: 'जनसंख्या के प्रतिशत के रूप में बेरोज़गार' }
                ],
                correctIndex: 0,
                explain: { en: 'The labour force is employed plus unemployed.', hi: 'श्रम बल = नियोजित + बेरोज़गार।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'A full-time student who is not looking for work is…', hi: 'काम न ढूँढने वाला पूर्णकालिक विद्यार्थी है…' },
                options: [
                    { en: 'Outside the labour force', hi: 'श्रम बल से बाहर' },
                    { en: 'Unemployed', hi: 'बेरोज़गार' },
                    { en: 'Employed', hi: 'नियोजित' }
                ],
                correctIndex: 0,
                explain: { en: 'Only those working or seeking work are in the labour force.', hi: 'केवल काम करने या काम ढूँढने वाले श्रम बल में आते हैं।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Jobless growth means…', hi: 'रोज़गारविहीन संवृद्धि का अर्थ है…' },
                options: [
                    { en: 'Output grows without a matching rise in employment', hi: 'उत्पादन बढ़ता है पर रोज़गार उसी अनुपात में नहीं बढ़ता' },
                    { en: 'Employment grows faster than output', hi: 'रोज़गार उत्पादन से तेज़ बढ़ता है' },
                    { en: 'Output falls', hi: 'उत्पादन घटता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Growth does not automatically create jobs.', hi: 'संवृद्धि अपने-आप रोज़गार नहीं बनाती।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Casualisation of the workforce means…', hi: 'कार्यबल के आकस्मिकीकरण का अर्थ है…' },
                options: [
                    { en: 'A shift from regular salaried jobs to casual wage work', hi: 'नियमित वेतनभोगी नौकरियों से आकस्मिक मज़दूरी की ओर बदलाव' },
                    { en: 'More regular jobs', hi: 'अधिक नियमित नौकरियाँ' },
                    { en: 'Only more self-employment', hi: 'केवल अधिक स्व-नियोजन' }
                ],
                correctIndex: 0,
                explain: { en: 'Job quality can fall even when jobs exist.', hi: 'नौकरियाँ होने पर भी रोज़गार की गुणवत्ता गिर सकती है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Most Indian workers being in the informal sector means…', hi: 'अधिकांश भारतीय कामगार अनौपचारिक क्षेत्र में होने का अर्थ है…' },
                options: [
                    { en: 'Many lack job security, social security and legal protection', hi: 'कई को रोज़गार-सुरक्षा, सामाजिक सुरक्षा और क़ानूनी संरक्षण नहीं मिलता' },
                    { en: 'Most receive pensions', hi: 'अधिकांश को पेंशन मिलती है' },
                    { en: 'All work in registered firms', hi: 'सभी पंजीकृत फ़र्मों में काम करते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'Informality is a quality-of-work problem.', hi: 'अनौपचारिकता कार्य की गुणवत्ता की समस्या है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Disguised unemployment means…', hi: 'प्रच्छन्न बेरोज़गारी का अर्थ है…' },
                options: [
                    { en: 'More people work on a task than needed, so removing some would not reduce output', hi: 'काम में ज़रूरत से अधिक लोग लगे हैं, कुछ हटाने से उत्पादन नहीं घटेगा' },
                    { en: 'Workers are paid nothing', hi: 'कामगारों को कुछ नहीं मिलता' },
                    { en: 'Unemployed workers are clearly visible', hi: 'बेरोज़गार कामगार साफ़ दिखते हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'It is common in over-crowded agriculture.', hi: 'यह भीड़-भरी कृषि में आम है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'An example of a rural employment policy is…', hi: 'ग्रामीण रोज़गार नीति का एक उदाहरण है…' },
                options: [
                    { en: 'A scheme guaranteeing days of wage work to rural households (MGNREGA)', hi: 'ग्रामीण परिवारों को मज़दूरी वाले कार्य-दिवस की गारंटी देने वाली योजना (मनरेगा)' },
                    { en: 'A ban on farm work', hi: 'खेती के काम पर प्रतिबंध' },
                    { en: 'A tax on farming', hi: 'खेती पर कर' }
                ],
                correctIndex: 0,
                explain: { en: 'The state can create work directly.', hi: 'राज्य सीधे काम सृजित कर सकता है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'Skill development programmes aim to…', hi: 'कौशल विकास कार्यक्रमों का उद्देश्य है…' },
                options: [
                    { en: 'Raise the employability of the workforce', hi: 'कार्यबल की रोज़गार-योग्यता बढ़ाना' },
                    { en: 'Reduce education', hi: 'शिक्षा घटाना' },
                    { en: 'Raise prices', hi: 'कीमतें बढ़ाना' }
                ],
                correctIndex: 0,
                explain: { en: 'Skills match workers to available jobs.', hi: 'कौशल कामगारों को उपलब्ध रोज़गार से जोड़ते हैं।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-rural-levers'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A farmer borrows from a village moneylender at a very high interest rate. This is…', hi: 'एक किसान गाँव के साहूकार से बहुत ऊँची ब्याज दर पर उधार लेता है। यह है…' },
                options: [
                    { en: 'Informal (non-institutional) credit', hi: 'अनौपचारिक (गैर-संस्थागत) ऋण' },
                    { en: 'Institutional credit', hi: 'संस्थागत ऋण' }
                ],
                correctIndex: 0,
                explain: { en: 'Moneylenders are the main informal source.', hi: 'साहूकार अनौपचारिक स्रोत हैं।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'remember',
                question: { en: 'Regional Rural Banks and NABARD are sources of…', hi: 'क्षेत्रीय ग्रामीण बैंक और नाबार्ड हैं…' },
                options: [
                    { en: 'Institutional rural credit', hi: 'संस्थागत ग्रामीण ऋण के स्रोत' },
                    { en: 'Moneylender credit', hi: 'साहूकार ऋण के स्रोत' }
                ],
                correctIndex: 0,
                explain: { en: 'Formal institutions lend at regulated, lower rates.', hi: 'औपचारिक संस्थाएँ नियंत्रित, कम दर पर उधार देती हैं।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Self-help groups (SHGs) are…', hi: 'स्वयं सहायता समूह (SHG) हैं…' },
                options: [
                    { en: 'Small groups of poor people, often women, who pool savings and lend to members', hi: 'निर्धन लोगों, प्रायः महिलाओं, के छोटे समूह जो बचत जोड़ते और सदस्यों को उधार देते हैं' },
                    { en: 'Large commercial banks', hi: 'बड़े वाणिज्यिक बैंक' },
                    { en: 'Government departments', hi: 'सरकारी विभाग' }
                ],
                correctIndex: 0,
                explain: { en: 'SHGs bring small loans within reach.', hi: 'SHG छोटे ऋण सुलभ बनाते हैं।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Regulated markets (mandis) aim to…', hi: 'विनियमित बाज़ार (मंडी) का उद्देश्य है…' },
                options: [
                    { en: 'Ensure fair, transparent prices and curb exploitation by traders', hi: 'उचित, पारदर्शी कीमतें सुनिश्चित करना और व्यापारियों के शोषण पर अंकुश' },
                    { en: 'Ban sales of crops', hi: 'फ़सलों की बिक्री पर रोक' },
                    { en: 'Raise middlemen\'s margins', hi: 'बिचौलियों का मार्जिन बढ़ाना' }
                ],
                correctIndex: 0,
                explain: { en: 'Regulation improves the farmer\'s bargaining position.', hi: 'नियमन किसान की सौदेबाज़ी की स्थिति सुधारता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Lack of storage forces many farmers to…', hi: 'भंडारण की कमी कई किसानों को बाध्य करती है…' },
                options: [
                    { en: 'Sell immediately after harvest at low prices', hi: 'कटाई के तुरंत बाद कम कीमत पर बेचने को' },
                    { en: 'Hold the crop until prices rise', hi: 'कीमत बढ़ने तक फ़सल रोके रखने को' },
                    { en: 'Export directly', hi: 'सीधे निर्यात करने को' }
                ],
                correctIndex: 0,
                explain: { en: 'Distress sales depress farm incomes.', hi: 'मजबूरी की बिक्री कृषि आय घटाती है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'A cooperative is…', hi: 'सहकारी समिति है…' },
                options: [
                    { en: 'A voluntary association where members pool resources for a common benefit', hi: 'स्वैच्छिक संगठन जिसमें सदस्य साझा लाभ के लिए संसाधन जोड़ते हैं' },
                    { en: 'A government department', hi: 'सरकारी विभाग' },
                    { en: 'A private monopoly', hi: 'निजी एकाधिकार' }
                ],
                correctIndex: 0,
                explain: { en: 'Collective action gives small producers bargaining power.', hi: 'सामूहिक कार्य छोटे उत्पादकों को सौदेबाज़ी की शक्ति देता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Operation Flood is associated with…', hi: 'ऑपरेशन फ़्लड जुड़ा है…' },
                options: [
                    { en: 'Dairy cooperatives (AMUL)', hi: 'दुग्ध सहकारी समितियों (अमूल) से' },
                    { en: 'Flood relief', hi: 'बाढ़ राहत से' },
                    { en: 'Fisheries', hi: 'मत्स्य पालन से' }
                ],
                correctIndex: 0,
                explain: { en: 'It is the flagship cooperative success story.', hi: 'यह सहकारिता की प्रमुख सफलता-कथा है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Agricultural diversification means…', hi: 'कृषि विविधीकरण का अर्थ है…' },
                options: [
                    { en: 'Moving some resources into allied and non-farm activities, away from dependence on crops alone', hi: 'कुछ संसाधनों को केवल फ़सलों पर निर्भरता से हटाकर संबद्ध और गैर-कृषि गतिविधियों में लगाना' },
                    { en: 'Growing only one crop', hi: 'केवल एक फ़सल उगाना' },
                    { en: 'Abandoning farming completely', hi: 'खेती पूरी तरह छोड़ देना' }
                ],
                correctIndex: 0,
                explain: { en: 'It spreads risk and raises income.', hi: 'यह जोखिम बाँटता और आय बढ़ाता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Which is an allied activity?', hi: 'इनमें से संबद्ध गतिविधि कौन-सी है?' },
                options: [
                    { en: 'Animal husbandry', hi: 'पशुपालन' },
                    { en: 'A textile mill', hi: 'कपड़ा मिल' },
                    { en: 'Software services', hi: 'सॉफ़्टवेयर सेवाएँ' }
                ],
                correctIndex: 0,
                explain: { en: 'Dairy, poultry and fisheries are allied activities.', hi: 'डेयरी, मुर्गीपालन और मत्स्य पालन संबद्ध गतिविधियाँ हैं।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Non-farm activities help reduce rural poverty by…', hi: 'गैर-कृषि गतिविधियाँ ग्रामीण निर्धनता घटाती हैं…' },
                options: [
                    { en: 'Giving alternative income and absorbing surplus farm labour', hi: 'वैकल्पिक आय देकर और अतिरिक्त कृषि श्रम को खपाकर' },
                    { en: 'Raising crop prices', hi: 'फ़सलों की कीमत बढ़ाकर' },
                    { en: 'Banning migration', hi: 'प्रवास पर रोक लगाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'They relieve pressure on agriculture.', hi: 'वे कृषि पर दबाव घटाती हैं।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Organic farming avoids…', hi: 'जैविक खेती से बचती है…' },
                options: [
                    { en: 'Synthetic chemical fertilisers and pesticides', hi: 'कृत्रिम रासायनिक उर्वरकों और कीटनाशकों से' },
                    { en: 'All inputs', hi: 'सभी आगतों से' },
                    { en: 'Water', hi: 'पानी से' }
                ],
                correctIndex: 0,
                explain: { en: 'It relies on natural inputs.', hi: 'यह प्राकृतिक आगतों पर निर्भर है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'A challenge for organic farmers is…', hi: 'जैविक किसानों के लिए एक चुनौती है…' },
                options: [
                    { en: 'Lower yields in the transition period and the cost of certification', hi: 'संक्रमण काल में कम उपज और प्रमाणन की लागत' },
                    { en: 'Excessive profit', hi: 'अत्यधिक लाभ' },
                    { en: 'No possible market', hi: 'कोई संभव बाज़ार न होना' }
                ],
                correctIndex: 0,
                explain: { en: 'Benefits take time to arrive.', hi: 'लाभ आने में समय लगता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'A Minimum Support Price helps farmers by…', hi: 'न्यूनतम समर्थन मूल्य किसानों की मदद करता है…' },
                options: [
                    { en: 'Guaranteeing a floor price for specified crops', hi: 'निर्दिष्ट फ़सलों के लिए न्यूनतम कीमत की गारंटी देकर' },
                    { en: 'Fixing a maximum price', hi: 'अधिकतम कीमत तय करके' },
                    { en: 'Banning sales', hi: 'बिक्री पर रोक लगाकर' }
                ],
                correctIndex: 0,
                explain: { en: 'It is a price floor.', hi: 'यह एक मूल्य-तल (प्राइस फ़्लोर) है।' },
                syllabusId: 'XII-B-U7-RURAL'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-sustainability-concepts'] = {
        static: [
            {
                level: 'understand',
                question: { en: 'Sustainable development meets the needs of the present generation…', hi: 'सतत विकास वर्तमान पीढ़ी की आवश्यकताएँ पूरी करता है…' },
                options: [
                    { en: 'Without compromising the ability of future generations to meet theirs', hi: 'भावी पीढ़ियों की अपनी आवश्यकताएँ पूरी करने की क्षमता को क्षति पहुँचाए बिना' },
                    { en: 'By using up all resources quickly', hi: 'सब संसाधन शीघ्र खपाकर' },
                    { en: 'Only in rich countries', hi: 'केवल धनी देशों में' }
                ],
                correctIndex: 0,
                explain: { en: 'This is the core definition.', hi: 'यही मूल परिभाषा है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Which is a renewable resource?', hi: 'इनमें से नवीकरणीय संसाधन कौन-सा है?' },
                options: [
                    { en: 'Solar energy', hi: 'सौर ऊर्जा' },
                    { en: 'Coal', hi: 'कोयला' },
                    { en: 'Petroleum', hi: 'पेट्रोलियम' }
                ],
                correctIndex: 0,
                explain: { en: 'Solar energy is replenished continuously.', hi: 'सौर ऊर्जा लगातार पुनः उपलब्ध होती है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Which is a non-renewable resource?', hi: 'इनमें से अनवीकरणीय संसाधन कौन-सा है?' },
                options: [
                    { en: 'Coal', hi: 'कोयला' },
                    { en: 'Solar energy', hi: 'सौर ऊर्जा' },
                    { en: 'Wind', hi: 'पवन' }
                ],
                correctIndex: 0,
                explain: { en: 'Coal takes millions of years to form.', hi: 'कोयला बनने में करोड़ों वर्ष लगते हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Excessive irrigation can lead to…', hi: 'अत्यधिक सिंचाई से हो सकता है…' },
                options: [
                    { en: 'Groundwater depletion', hi: 'भूजल का क्षय' },
                    { en: 'More rainfall', hi: 'अधिक वर्षा' },
                    { en: 'Larger forests', hi: 'बड़े वन' }
                ],
                correctIndex: 0,
                explain: { en: 'Water is withdrawn faster than it is recharged.', hi: 'पानी पुनर्भरण से तेज़ निकाला जाता है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'A cost of industrial growth that market prices often ignore is…', hi: 'औद्योगिक संवृद्धि की वह लागत जिसे बाज़ार कीमतें प्रायः अनदेखा करती हैं…' },
                options: [
                    { en: 'Pollution borne by others (a negative externality)', hi: 'दूसरों द्वारा सहा जाने वाला प्रदूषण (ऋणात्मक बाह्यता)' },
                    { en: 'Higher wages', hi: 'ऊँची मज़दूरी' },
                    { en: 'Lower taxes', hi: 'कम कर' }
                ],
                correctIndex: 0,
                explain: { en: 'Those harmed are often not those who gain.', hi: 'जिन्हें हानि होती है वे प्रायः लाभ पाने वाले नहीं होते।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Global warming is mainly driven by…', hi: 'भूमंडलीय तापन मुख्यतः चलता है…' },
                options: [
                    { en: 'Rising greenhouse-gas concentrations from burning fossil fuels', hi: 'जीवाश्म ईंधन जलाने से बढ़ती ग्रीनहाउस गैस सांद्रता से' },
                    { en: 'Declining population', hi: 'घटती जनसंख्या से' },
                    { en: 'Cooler oceans', hi: 'ठंडे महासागरों से' }
                ],
                correctIndex: 0,
                explain: { en: 'Burning fossil fuels adds heat-trapping gases.', hi: 'जीवाश्म ईंधन जलाने से ऊष्मा रोकने वाली गैसें बढ़ती हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'A consequence of global warming is…', hi: 'भूमंडलीय तापन का एक परिणाम है…' },
                options: [
                    { en: 'Rising sea levels and more extreme weather', hi: 'समुद्र-स्तर में वृद्धि और अधिक चरम मौसम' },
                    { en: 'Falling sea levels', hi: 'समुद्र-स्तर में गिरावट' },
                    { en: 'Fewer storms', hi: 'कम तूफ़ान' }
                ],
                correctIndex: 0,
                explain: { en: 'Heat changes ice cover and weather patterns.', hi: 'ऊष्मा बर्फ़ की परत और मौसम के ढर्रे बदलती है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Switching from coal to solar power helps sustainability because…', hi: 'कोयले से सौर ऊर्जा की ओर जाना सतत विकास में सहायक है क्योंकि…' },
                options: [
                    { en: 'It reduces fossil-fuel depletion and emissions', hi: 'इससे जीवाश्म ईंधन का क्षय और उत्सर्जन घटता है' },
                    { en: 'It increases pollution', hi: 'इससे प्रदूषण बढ़ता है' },
                    { en: 'It ends all energy use', hi: 'इससे सारा ऊर्जा उपयोग समाप्त हो जाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'It addresses depletion and warming together.', hi: 'यह क्षय और तापन दोनों को संबोधित करता है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'analyse',
                question: { en: 'Why can one country not solve global warming alone?', hi: 'एक देश अकेले भूमंडलीय तापन क्यों नहीं सुलझा सकता?' },
                options: [
                    { en: 'Emissions anywhere affect the whole atmosphere', hi: 'कहीं का भी उत्सर्जन पूरे वायुमंडल को प्रभावित करता है' },
                    { en: 'It is a purely local problem', hi: 'यह पूरी तरह स्थानीय समस्या है' },
                    { en: 'It is not real', hi: 'यह वास्तविक नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'The atmosphere is a shared resource.', hi: 'वायुमंडल एक साझा संसाधन है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Using a renewable resource faster than it regenerates leads to…', hi: 'नवीकरणीय संसाधन को पुनर्जनन से तेज़ उपयोग करने पर…' },
                options: [
                    { en: 'A falling stock and eventually depletion', hi: 'भंडार घटता है और अंततः समाप्त हो जाता है' },
                    { en: 'A rising stock', hi: 'भंडार बढ़ता है' },
                    { en: 'No change', hi: 'कोई परिवर्तन नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'Stock falls whenever harvest exceeds growth.', hi: 'जब कटाई वृद्धि से अधिक हो तो भंडार घटता है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Organic farming and cleaner cooking fuels (LPG/CNG) are examples of…', hi: 'जैविक खेती और स्वच्छ खाना पकाने के ईंधन (LPG/CNG) उदाहरण हैं…' },
                options: [
                    { en: 'Strategies for sustainable development', hi: 'सतत विकास की रणनीतियों के' },
                    { en: 'Causes of deforestation', hi: 'वन-कटाई के कारणों के' },
                    { en: 'Non-economic activities', hi: 'अ-आर्थिक गतिविधियों के' }
                ],
                correctIndex: 0,
                explain: { en: 'They reduce pressure on resources and the environment.', hi: 'वे संसाधनों और पर्यावरण पर दबाव घटाते हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'Rapid urban growth worsens environmental pressure through…', hi: 'तेज़ शहरी वृद्धि पर्यावरणीय दबाव बढ़ाती है…' },
                options: [
                    { en: 'Waste and pollution that outpace disposal capacity', hi: 'अपशिष्ट और प्रदूषण से जो निपटान-क्षमता से आगे निकल जाते हैं' },
                    { en: 'Fewer vehicles', hi: 'कम वाहनों से' },
                    { en: 'Lower water demand', hi: 'पानी की कम माँग से' }
                ],
                correctIndex: 0,
                explain: { en: 'Cities concentrate waste and emissions.', hi: 'शहर अपशिष्ट और उत्सर्जन केंद्रित करते हैं।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            }
        ],
        applyTemplates: []
    };

    QUIZ_BANK['ied-wpr-labour'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The workforce participation rate (WPR) is…', hi: 'कार्यबल सहभागिता दर (WPR) है…' },
                options: [
                    { en: 'workers as a percentage of the population', hi: 'जनसंख्या के प्रतिशत के रूप में कामगार' },
                    { en: 'unemployed as a percentage of the labour force', hi: 'श्रम बल के प्रतिशत के रूप में बेरोज़गार' },
                    { en: 'workers as a percentage of the labour force', hi: 'श्रम बल के प्रतिशत के रूप में कामगार' },
                    { en: 'the share of informal workers', hi: 'अनौपचारिक कामगारों का हिस्सा' }
                ],
                correctIndex: 0,
                explain: { en: 'WPR = workers ÷ population × 100.', hi: 'WPR = कामगार ÷ जनसंख्या × 100।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'remember',
                question: { en: 'The labour force consists of…', hi: 'श्रम बल में शामिल हैं…' },
                options: [
                    { en: 'workers and the unemployed who are looking for work', hi: 'कामगार और काम ढूँढ रहे बेरोज़गार' },
                    { en: 'all people in the population', hi: 'जनसंख्या के सभी लोग' },
                    { en: 'only formal workers', hi: 'केवल औपचारिक कामगार' },
                    { en: 'only students', hi: 'केवल विद्यार्थी' }
                ],
                correctIndex: 0,
                explain: { en: 'Labour force = employed + unemployed.', hi: 'श्रम बल = नियोजित + बेरोज़गार।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'The unemployment rate is calculated by dividing the unemployed by…', hi: 'बेरोज़गारी दर निकालने के लिए बेरोज़गारों को भाग दिया जाता है…' },
                options: [
                    { en: 'the labour force', hi: 'श्रम बल से' },
                    { en: 'the population', hi: 'जनसंख्या से' },
                    { en: 'the number of workers', hi: 'कामगारों की संख्या से' },
                    { en: 'the informal sector', hi: 'अनौपचारिक क्षेत्र से' }
                ],
                correctIndex: 0,
                explain: { en: 'Only people in the labour force can be unemployed.', hi: 'केवल श्रम बल के लोग ही बेरोज़गार हो सकते हैं।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'understand',
                question: { en: 'A homemaker not looking for paid work is counted…', hi: 'वेतन वाला काम न ढूँढने वाली गृहिणी गिनी जाती है…' },
                options: [
                    { en: 'outside the labour force', hi: 'श्रम बल से बाहर' },
                    { en: 'as unemployed', hi: 'बेरोज़गार' },
                    { en: 'as a worker', hi: 'कामगार' },
                    { en: 'as informal labour', hi: 'अनौपचारिक श्रमिक' }
                ],
                correctIndex: 0,
                explain: { en: 'She is neither working for pay nor seeking work.', hi: 'वह न वेतन पर काम कर रही है, न काम ढूँढ रही है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'apply',
                question: { en: 'Out of 1,000 people, 400 are workers. WPR is…', hi: '1,000 लोगों में 400 कामगार हैं। WPR है…' },
                options: [
                    { en: '40%', hi: '40%' },
                    { en: '60%', hi: '60%' },
                    { en: '4%', hi: '4%' },
                    { en: '400%', hi: '400%' }
                ],
                correctIndex: 0,
                explain: { en: '400 ÷ 1,000 × 100 = 40%.', hi: '400 ÷ 1,000 × 100 = 40%।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'apply',
                question: { en: '400 workers and 25 unemployed per 1,000 people. The unemployment rate is about…', hi: 'प्रति 1,000 लोगों में 400 कामगार और 25 बेरोज़गार। बेरोज़गारी दर लगभग है…' },
                options: [
                    { en: '5.9%', hi: '5.9%' },
                    { en: '2.5%', hi: '2.5%' },
                    { en: '25%', hi: '25%' },
                    { en: '6.25%', hi: '6.25%' }
                ],
                correctIndex: 0,
                explain: { en: 'Labour force = 425; 25 ÷ 425 × 100 ≈ 5.9%.', hi: 'श्रम बल = 425; 25 ÷ 425 × 100 ≈ 5.9%।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'apply',
                question: { en: 'If 80% of 400 workers are informal, the number of informal workers is…', hi: 'यदि 400 कामगारों में 80% अनौपचारिक हैं, तो अनौपचारिक कामगारों की संख्या है…' },
                options: [
                    { en: '320', hi: '320' },
                    { en: '80', hi: '80' },
                    { en: '400', hi: '400' },
                    { en: '20', hi: '20' }
                ],
                correctIndex: 0,
                explain: { en: '80% × 400 = 320.', hi: '80% × 400 = 320।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'analyse',
                question: { en: 'The unemployment rate falls when jobless people stop looking for work. Employment has not changed. What happens to the labour force participation rate?', hi: 'जब बेरोज़गार लोग काम ढूँढना छोड़ देते हैं तो बेरोज़गारी दर घटती है। रोज़गार नहीं बदला। श्रम बल सहभागिता दर का क्या होता है?' },
                options: [
                    { en: 'It falls', hi: 'वह घटती है' },
                    { en: 'It rises', hi: 'वह बढ़ती है' },
                    { en: 'It is unchanged', hi: 'वह नहीं बदलती' },
                    { en: 'It becomes 100%', hi: 'वह 100% हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Those people leave the labour force, so the participation rate falls.', hi: 'वे लोग श्रम बल से निकल जाते हैं, इसलिए सहभागिता दर घटती है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'analyse',
                question: { en: 'Why is the unemployment rate alone a poor measure of job quality?', hi: 'केवल बेरोज़गारी दर रोज़गार की गुणवत्ता का कमज़ोर माप क्यों है?' },
                options: [
                    { en: 'It counts informal and insecure jobs as employed', hi: 'यह अनौपचारिक और असुरक्षित रोज़गार को भी नियोजित गिनती है' },
                    { en: 'It counts everyone as unemployed', hi: 'यह सबको बेरोज़गार गिनती है' },
                    { en: 'It ignores the labour force', hi: 'यह श्रम बल को अनदेखा करती है' },
                    { en: 'It includes only formal workers', hi: 'यह केवल औपचारिक कामगारों को गिनती है' }
                ],
                correctIndex: 0,
                explain: { en: 'A worker in a poor, insecure job still counts as employed.', hi: 'ख़राब, असुरक्षित नौकरी वाला कामगार भी नियोजित गिना जाता है।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            },
            {
                level: 'analyse',
                question: { en: 'A rise in WPR together with a rising informal share suggests…', hi: 'WPR का बढ़ना और साथ में अनौपचारिक हिस्से का बढ़ना सुझाता है…' },
                options: [
                    { en: 'more people working, but in jobs with less security', hi: 'अधिक लोग काम कर रहे हैं, पर कम सुरक्षा वाले रोज़गारों में' },
                    { en: 'better jobs for everyone', hi: 'सबके लिए बेहतर रोज़गार' },
                    { en: 'falling population', hi: 'घटती जनसंख्या' },
                    { en: 'a fall in the labour force', hi: 'श्रम बल में गिरावट' }
                ],
                correctIndex: 0,
                explain: { en: 'Quantity of work can rise while its quality falls.', hi: 'काम की मात्रा बढ़ सकती है जबकि उसकी गुणवत्ता गिरे।' },
                syllabusId: 'XII-B-U7-EMPLOYMENT'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.ur !== 'number') return null;
                    const correct = Math.round(metrics.ur * 10) / 10;
                    const options = quizNumericOptions(correct, [metrics.wpr - correct, state.unemp / 10, 4], { round: 1 });
                    return {
                        question: { en: `Per 1,000 people there are ${state.emp} workers and ${state.unemp} unemployed people looking for work. What is the unemployment rate (%)?`, hi: `प्रति 1,000 लोगों में ${state.emp} कामगार और ${state.unemp} काम ढूँढ रहे बेरोज़गार हैं। बेरोज़गारी दर (%) क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Labour force = ${state.emp} + ${state.unemp}; rate = ${state.unemp} ÷ ${state.emp + state.unemp} × 100 = ${correct}%.`, hi: `श्रम बल = ${state.emp} + ${state.unemp}; दर = ${state.unemp} ÷ ${state.emp + state.unemp} × 100 = ${correct}%।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['ied-rural-credit-debt'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'In a debt trap the debt grows because…', hi: 'ऋण-जाल में ऋण इसलिए बढ़ता है क्योंकि…' },
                options: [
                    { en: 'the repayment is smaller than the interest', hi: 'भुगतान ब्याज से कम है' },
                    { en: 'the interest rate is zero', hi: 'ब्याज दर शून्य है' },
                    { en: 'the loan is large', hi: 'ऋण बड़ा है' },
                    { en: 'the farmer repays too much', hi: 'किसान बहुत अधिक चुकाता है' }
                ],
                correctIndex: 0,
                explain: { en: 'The unpaid interest is added to the balance.', hi: 'न चुकाया ब्याज शेष में जुड़ जाता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'remember',
                question: { en: 'Next year\'s balance equals…', hi: 'अगले वर्ष का शेष बराबर है…' },
                options: [
                    { en: 'balance × (1 + rate) − repayment', hi: 'शेष × (1 + दर) − भुगतान' },
                    { en: 'balance + repayment', hi: 'शेष + भुगतान' },
                    { en: 'balance × rate', hi: 'शेष × दर' },
                    { en: 'repayment ÷ rate', hi: 'भुगतान ÷ दर' }
                ],
                correctIndex: 0,
                explain: { en: 'Interest is added and the repayment subtracted.', hi: 'ब्याज जुड़ता है और भुगतान घटता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'Why does access to institutional credit matter to a small farmer?', hi: 'छोटे किसान के लिए संस्थागत ऋण तक पहुँच क्यों मायने रखती है?' },
                options: [
                    { en: 'It is cheaper, so debt is easier to repay', hi: 'यह सस्ता है, इसलिए ऋण चुकाना आसान है' },
                    { en: 'It never has to be repaid', hi: 'इसे कभी चुकाना नहीं पड़ता' },
                    { en: 'It is free', hi: 'यह मुफ़्त है' },
                    { en: 'It has no interest ever', hi: 'इसमें कभी ब्याज नहीं लगता' }
                ],
                correctIndex: 0,
                explain: { en: 'Lower rates leave more of each repayment for the principal.', hi: 'कम दर से हर भुगतान का अधिक भाग मूलधन घटाता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'understand',
                question: { en: 'A moneylender charges 36% on ₹50 thousand. The first-year interest is…', hi: 'साहूकार ₹50 हज़ार पर 36% लेता है। प्रथम वर्ष का ब्याज है…' },
                options: [
                    { en: '₹18 thousand', hi: '₹18 हज़ार' },
                    { en: '₹36 thousand', hi: '₹36 हज़ार' },
                    { en: '₹1.8 thousand', hi: '₹1.8 हज़ार' },
                    { en: '₹86 thousand', hi: '₹86 हज़ार' }
                ],
                correctIndex: 0,
                explain: { en: '36% × 50 = 18.', hi: '36% × 50 = 18।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'apply',
                question: { en: 'With 36% interest, ₹50 thousand loan and ₹12 thousand repaid in the year, the balance after one year is…', hi: '36% ब्याज, ₹50 हज़ार ऋण और वर्ष में ₹12 हज़ार भुगतान पर, एक वर्ष बाद शेष है…' },
                options: [
                    { en: '₹56 thousand', hi: '₹56 हज़ार' },
                    { en: '₹38 thousand', hi: '₹38 हज़ार' },
                    { en: '₹68 thousand', hi: '₹68 हज़ार' },
                    { en: '₹50 thousand', hi: '₹50 हज़ार' }
                ],
                correctIndex: 0,
                explain: { en: '50 × 1.36 − 12 = 56.', hi: '50 × 1.36 − 12 = 56।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'apply',
                question: { en: 'At 7% on ₹50 thousand with ₹12 thousand repaid, the balance after one year is…', hi: '₹50 हज़ार पर 7% और ₹12 हज़ार भुगतान पर एक वर्ष बाद शेष है…' },
                options: [
                    { en: '₹41.5 thousand', hi: '₹41.5 हज़ार' },
                    { en: '₹38 thousand', hi: '₹38 हज़ार' },
                    { en: '₹53.5 thousand', hi: '₹53.5 हज़ार' },
                    { en: '₹44 thousand', hi: '₹44 हज़ार' }
                ],
                correctIndex: 0,
                explain: { en: '50 × 1.07 − 12 = 41.5.', hi: '50 × 1.07 − 12 = 41.5।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'apply',
                question: { en: 'What repayment is needed just to stop a ₹50 thousand loan at 36% from growing?', hi: '₹50 हज़ार के 36% ऋण को बढ़ने से रोकने के लिए कम से कम कितना भुगतान चाहिए?' },
                options: [
                    { en: '₹18 thousand', hi: '₹18 हज़ार' },
                    { en: '₹12 thousand', hi: '₹12 हज़ार' },
                    { en: '₹36 thousand', hi: '₹36 हज़ार' },
                    { en: '₹50 thousand', hi: '₹50 हज़ार' }
                ],
                correctIndex: 0,
                explain: { en: 'Repayment must equal the interest: 36% × 50 = 18.', hi: 'भुगतान ब्याज के बराबर होना चाहिए: 36% × 50 = 18।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'analyse',
                question: { en: 'Same loan and repayment, but the rate is lower. Which statement is true?', hi: 'ऋण और भुगतान वही, पर दर कम। कौन-सा कथन सत्य है?' },
                options: [
                    { en: 'The debt is repaid sooner', hi: 'ऋण जल्दी चुकता होता है' },
                    { en: 'The debt is repaid later', hi: 'ऋण देर से चुकता होता है' },
                    { en: 'The debt grows faster', hi: 'ऋण तेज़ बढ़ता है' },
                    { en: 'Nothing changes', hi: 'कुछ नहीं बदलता' }
                ],
                correctIndex: 0,
                explain: { en: 'Less of each payment goes to interest.', hi: 'हर भुगतान का कम भाग ब्याज में जाता है।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'analyse',
                question: { en: 'Which measure would help a farmer escape a moneylender\'s debt trap?', hi: 'साहूकार के ऋण-जाल से निकलने में किसान की कौन-सा उपाय मदद करेगा?' },
                options: [
                    { en: 'Cheaper institutional credit and better prices for his crop', hi: 'सस्ता संस्थागत ऋण और फ़सल का बेहतर दाम' },
                    { en: 'A higher moneylender rate', hi: 'साहूकार की ऊँची दर' },
                    { en: 'Selling immediately after harvest at a low price', hi: 'कटाई के तुरंत बाद कम दाम पर बेचना' },
                    { en: 'Borrowing more from the moneylender', hi: 'साहूकार से और उधार लेना' }
                ],
                correctIndex: 0,
                explain: { en: 'Lower borrowing cost and higher income both help.', hi: 'कम उधार-लागत और ऊँची आय दोनों मदद करती हैं।' },
                syllabusId: 'XII-B-U7-RURAL'
            },
            {
                level: 'analyse',
                question: { en: 'Why do borrowers often turn to moneylenders even when institutional credit exists?', hi: 'संस्थागत ऋण होने पर भी उधार लेने वाले प्रायः साहूकार के पास क्यों जाते हैं?' },
                options: [
                    { en: 'Easy access and no paperwork, though at a very high cost', hi: 'आसान पहुँच और कागज़ी कार्रवाई नहीं, यद्यपि बहुत ऊँची लागत पर' },
                    { en: 'Moneylenders charge less', hi: 'साहूकार कम लेते हैं' },
                    { en: 'Institutions are illegal', hi: 'संस्थाएँ अवैध हैं' },
                    { en: 'Banks never lend', hi: 'बैंक कभी उधार नहीं देते' }
                ],
                correctIndex: 0,
                explain: { en: 'Reach and awareness of institutional credit remain uneven.', hi: 'संस्थागत ऋण की पहुँच और जागरूकता असमान है।' },
                syllabusId: 'XII-B-U7-RURAL'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.interestM !== 'number') return null;
                    const correct = Math.round(metrics.interestM * 10) / 10;
                    const options = quizNumericOptions(correct, [metrics.interestF - correct, 10, -correct / 2], { round: 1 });
                    return {
                        question: { en: `A moneylender charges ${state.mrate}% a year on a loan of ₹${state.loan} thousand. What is the first-year interest (₹ thousand)?`, hi: `साहूकार ₹${state.loan} हज़ार के ऋण पर ${state.mrate}% वार्षिक लेता है। प्रथम वर्ष का ब्याज (₹ हज़ार) क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `${state.mrate}% × ${state.loan} = ${correct}.`, hi: `${state.mrate}% × ${state.loan} = ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['ied-resource-sustainability'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The carrying capacity of a resource is…', hi: 'किसी संसाधन की वहन-क्षमता है…' },
                options: [
                    { en: 'the largest stock the environment can maintain', hi: 'पर्यावरण जो सबसे बड़ा भंडार बनाए रख सके' },
                    { en: 'the amount harvested each year', hi: 'हर वर्ष की कटाई' },
                    { en: 'the growth rate', hi: 'वृद्धि दर' },
                    { en: 'zero stock', hi: 'शून्य भंडार' }
                ],
                correctIndex: 0,
                explain: { en: 'At that level natural growth stops.', hi: 'उस स्तर पर प्राकृतिक वृद्धि रुक जाती है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'remember',
                question: { en: 'The maximum sustainable harvest in this model is…', hi: 'इस मॉडल में अधिकतम टिकाऊ कटाई है…' },
                options: [
                    { en: 'r × K ÷ 4', hi: 'r × K ÷ 4' },
                    { en: 'r × K', hi: 'r × K' },
                    { en: 'K ÷ r', hi: 'K ÷ r' },
                    { en: 'r + K', hi: 'r + K' }
                ],
                correctIndex: 0,
                explain: { en: 'Growth r·S(1 − S/K) is largest at S = K/2, giving rK/4.', hi: 'वृद्धि r·S(1 − S/K) S = K/2 पर सबसे अधिक है, जो rK/4 देती है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'A harvest below the maximum sustainable harvest…', hi: 'अधिकतम टिकाऊ कटाई से कम कटाई…' },
                options: [
                    { en: 'lets the stock settle at a steady level', hi: 'भंडार को स्थिर स्तर पर टिकने देती है' },
                    { en: 'always exhausts the stock', hi: 'भंडार को सदा समाप्त कर देती है' },
                    { en: 'makes the stock grow forever', hi: 'भंडार को सदा बढ़ाती है' },
                    { en: 'has no effect', hi: 'कोई प्रभाव नहीं डालती' }
                ],
                correctIndex: 0,
                explain: { en: 'Regrowth can match the harvest.', hi: 'पुनर्वृद्धि कटाई के बराबर हो सकती है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'understand',
                question: { en: 'A harvest above the maximum sustainable harvest…', hi: 'अधिकतम टिकाऊ कटाई से अधिक कटाई…' },
                options: [
                    { en: 'cannot be kept up; the stock keeps falling', hi: 'बनाए नहीं रखी जा सकती; भंडार घटता रहता है' },
                    { en: 'is always safe', hi: 'सदा सुरक्षित है' },
                    { en: 'raises regrowth', hi: 'पुनर्वृद्धि बढ़ाती है' },
                    { en: 'is required for growth', hi: 'वृद्धि के लिए आवश्यक है' }
                ],
                correctIndex: 0,
                explain: { en: 'Regrowth can never match it.', hi: 'पुनर्वृद्धि कभी उसके बराबर नहीं हो सकती।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'apply',
                question: { en: 'r = 20% and K = 100. The maximum sustainable harvest is…', hi: 'r = 20% और K = 100। अधिकतम टिकाऊ कटाई है…' },
                options: [
                    { en: '5', hi: '5' },
                    { en: '20', hi: '20' },
                    { en: '10', hi: '10' },
                    { en: '25', hi: '25' }
                ],
                correctIndex: 0,
                explain: { en: '0.2 × 100 ÷ 4 = 5.', hi: '0.2 × 100 ÷ 4 = 5।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'apply',
                question: { en: 'r = 40% and K = 100. The maximum sustainable harvest is…', hi: 'r = 40% और K = 100। अधिकतम टिकाऊ कटाई है…' },
                options: [
                    { en: '10', hi: '10' },
                    { en: '40', hi: '40' },
                    { en: '20', hi: '20' },
                    { en: '25', hi: '25' }
                ],
                correctIndex: 0,
                explain: { en: '0.4 × 100 ÷ 4 = 10.', hi: '0.4 × 100 ÷ 4 = 10।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'apply',
                question: { en: 'With r = 20%, a harvest of 7 a year is…', hi: 'r = 20% पर 7 प्रति वर्ष की कटाई…' },
                options: [
                    { en: 'above the sustainable limit', hi: 'टिकाऊ सीमा से ऊपर है' },
                    { en: 'below the sustainable limit', hi: 'टिकाऊ सीमा से नीचे है' },
                    { en: 'exactly sustainable', hi: 'ठीक टिकाऊ है' },
                    { en: 'impossible', hi: 'असंभव है' }
                ],
                correctIndex: 0,
                explain: { en: '7 > 5.', hi: '7 > 5।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'analyse',
                question: { en: 'A resource that regrows quickly can support a larger sustainable harvest because…', hi: 'तेज़ी से पुनः बढ़ने वाला संसाधन बड़ी टिकाऊ कटाई सह सकता है क्योंकि…' },
                options: [
                    { en: 'the maximum sustainable harvest rises with r', hi: 'अधिकतम टिकाऊ कटाई r के साथ बढ़ती है' },
                    { en: 'it never needs regrowth', hi: 'उसे पुनर्वृद्धि की कभी ज़रूरत नहीं' },
                    { en: 'its carrying capacity is zero', hi: 'उसकी वहन-क्षमता शून्य है' },
                    { en: 'harvest has no effect', hi: 'कटाई का कोई प्रभाव नहीं' }
                ],
                correctIndex: 0,
                explain: { en: 'MSY = rK/4.', hi: 'MSY = rK/4।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'analyse',
                question: { en: 'Why can a harvest slightly above the sustainable limit look safe for years?', hi: 'सतत सीमा से थोड़ी ऊपर कटाई वर्षों तक सुरक्षित क्यों दिख सकती है?' },
                options: [
                    { en: 'The large initial stock hides the slow decline until it collapses', hi: 'बड़ा प्रारंभिक भंडार धीमी गिरावट को तब तक छिपाता है जब तक वह ढह न जाए' },
                    { en: 'Because the stock is rising', hi: 'क्योंकि भंडार बढ़ रहा है' },
                    { en: 'Because growth is infinite', hi: 'क्योंकि वृद्धि अनंत है' },
                    { en: 'Because harvest is free', hi: 'क्योंकि कटाई मुफ़्त है' }
                ],
                correctIndex: 0,
                explain: { en: 'Depletion is gradual at first, then fast.', hi: 'क्षय पहले धीमा, फिर तेज़ होता है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            },
            {
                level: 'analyse',
                question: { en: 'This simple model connects to the idea of sustainable development because it shows…', hi: 'यह सरल मॉडल सतत विकास के विचार से इसलिए जुड़ता है क्योंकि यह दिखाता है…' },
                options: [
                    { en: 'that use today must stay within regrowth to leave a resource for the future', hi: 'कि आज का उपयोग पुनर्वृद्धि के भीतर रहना चाहिए ताकि भविष्य के लिए संसाधन बचे' },
                    { en: 'that resources are infinite', hi: 'कि संसाधन अनंत हैं' },
                    { en: 'that harvest has no cost', hi: 'कि कटाई की कोई लागत नहीं' },
                    { en: 'that growth is always negative', hi: 'कि वृद्धि सदा ऋणात्मक है' }
                ],
                correctIndex: 0,
                explain: { en: 'Staying within the sustainable limit leaves the stock for future generations.', hi: 'टिकाऊ सीमा के भीतर रहना भावी पीढ़ियों के लिए भंडार छोड़ता है।' },
                syllabusId: 'XII-B-U7-SUSTAINABLE'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.msy !== 'number') return null;
                    const correct = Math.round(metrics.msy * 10) / 10;
                    const options = quizNumericOptions(correct, [correct, -correct / 2 || 1, 10], { round: 1 });
                    return {
                        question: { en: `A resource has a natural growth rate of ${state.r}% a year and a carrying capacity of 100. What is the maximum sustainable harvest per year?`, hi: `एक संसाधन की प्राकृतिक वृद्धि दर ${state.r}% वार्षिक और वहन-क्षमता 100 है। अधिकतम टिकाऊ वार्षिक कटाई क्या है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `r × K ÷ 4 = ${state.r / 100} × 100 ÷ 4 = ${correct}.`, hi: `r × K ÷ 4 = ${state.r / 100} × 100 ÷ 4 = ${correct}।` }
                    };
                }
            }
        ]
    };
    QUIZ_BANK['ied-neighbours-strategies'] = {
        static: [
            {
                "level": "remember",
                "question": {
                    "en": "In which year did China begin its market-oriented reforms?",
                    "hi": "चीन ने अपने बाज़ार-उन्मुख सुधार किस वर्ष शुरू किए?"
                },
                "options": [
                    {
                        "en": "1978",
                        "hi": "1978"
                    },
                    {
                        "en": "1949",
                        "hi": "1949"
                    },
                    {
                        "en": "1991",
                        "hi": "1991"
                    },
                    {
                        "en": "1965",
                        "hi": "1965"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "China's reforms began in 1978, ahead of Pakistan (1988) and India (1991).",
                    "hi": "चीन के सुधार 1978 में शुरू हुए — पाकिस्तान (1988) और भारत (1991) से पहले।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "remember",
                "question": {
                    "en": "Pakistan's major economic reforms began in…",
                    "hi": "पाकिस्तान के प्रमुख आर्थिक सुधार शुरू हुए…"
                },
                "options": [
                    {
                        "en": "1988",
                        "hi": "1988"
                    },
                    {
                        "en": "1978",
                        "hi": "1978"
                    },
                    {
                        "en": "1991",
                        "hi": "1991"
                    },
                    {
                        "en": "1950",
                        "hi": "1950"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Pakistan began liberalising in 1988; India followed in 1991.",
                    "hi": "पाकिस्तान ने 1988 में उदारीकरण शुरू किया; भारत ने 1991 में।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Special Economic Zones in China were set up to…",
                    "hi": "चीन में विशेष आर्थिक क्षेत्र बनाए गए थे…"
                },
                "options": [
                    {
                        "en": "attract foreign investment and raise exports under more liberal rules",
                        "hi": "अधिक उदार नियमों के अंतर्गत विदेशी निवेश आकर्षित करने और निर्यात बढ़ाने के लिए"
                    },
                    {
                        "en": "keep out foreign firms",
                        "hi": "विदेशी फ़र्मों को बाहर रखने के लिए"
                    },
                    {
                        "en": "protect subsistence farming",
                        "hi": "निर्वाह खेती की रक्षा के लिए"
                    },
                    {
                        "en": "nationalise private industry",
                        "hi": "निजी उद्योग का राष्ट्रीयकरण करने के लिए"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "SEZs let China test openness region by region.",
                    "hi": "SEZ ने चीन को क्षेत्र-दर-क्षेत्र खुलेपन को आज़माने दिया।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "China's Great Leap Forward (1958) aimed to…",
                    "hi": "चीन की महान अग्रगामी छलाँग (1958) का उद्देश्य था…"
                },
                "options": [
                    {
                        "en": "industrialise rapidly through mass mobilisation into village industry and communes",
                        "hi": "जन-संघटन द्वारा ग्राम-उद्योग और कम्यूनों के माध्यम से तेज़ औद्योगीकरण"
                    },
                    {
                        "en": "open the economy to foreign investment",
                        "hi": "अर्थव्यवस्था को विदेशी निवेश के लिए खोलना"
                    },
                    {
                        "en": "privatise farms",
                        "hi": "खेतों का निजीकरण"
                    },
                    {
                        "en": "cut the working population",
                        "hi": "कार्यशील जनसंख्या घटाना"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "The campaign disrupted farm output and is judged a failure.",
                    "hi": "इस अभियान से कृषि उत्पादन बाधित हुआ और इसे विफल माना जाता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "China's one-child policy aimed to…",
                    "hi": "चीन की एक-बच्चा नीति का उद्देश्य था…"
                },
                "options": [
                    {
                        "en": "slow population growth, with the later effect of an ageing population",
                        "hi": "जनसंख्या वृद्धि धीमी करना, जिसका बाद का प्रभाव वृद्ध होती जनसंख्या है"
                    },
                    {
                        "en": "raise the birth rate",
                        "hi": "जन्म दर बढ़ाना"
                    },
                    {
                        "en": "encourage migration abroad",
                        "hi": "विदेश प्रवास को प्रोत्साहित करना"
                    },
                    {
                        "en": "raise the number of workers quickly",
                        "hi": "कामगारों की संख्या शीघ्र बढ़ाना"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Lower fertility helped income per person, but ageing is now a concern.",
                    "hi": "कम प्रजनन ने प्रति व्यक्ति आय में मदद की, पर अब वृद्ध होती जनसंख्या चिंता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Country A has agriculture at 7% of GDP and Country B at 22%. Which is more likely to be the more industrialised economy?",
                    "hi": "देश A में कृषि GDP का 7% और देश B में 22% है। कौन-सी अर्थव्यवस्था अधिक औद्योगीकृत होने की संभावना रखती है?"
                },
                "options": [
                    {
                        "en": "Country A",
                        "hi": "देश A"
                    },
                    {
                        "en": "Country B",
                        "hi": "देश B"
                    },
                    {
                        "en": "Both equally",
                        "hi": "दोनों समान"
                    },
                    {
                        "en": "Cannot be said at all",
                        "hi": "बिल्कुल नहीं कहा जा सकता"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A smaller farm share generally signals more industry and services.",
                    "hi": "कम कृषि हिस्सा आमतौर पर अधिक उद्योग और सेवाओं का संकेत देता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Pakistan's population grows faster than China's. If GDP growth were equal, income per person would grow…",
                    "hi": "पाकिस्तान की जनसंख्या चीन से तेज़ बढ़ती है। GDP संवृद्धि समान हो तो प्रति व्यक्ति आय बढ़ेगी…"
                },
                "options": [
                    {
                        "en": "more slowly in Pakistan",
                        "hi": "पाकिस्तान में अधिक धीरे"
                    },
                    {
                        "en": "faster in Pakistan",
                        "hi": "पाकिस्तान में अधिक तेज़"
                    },
                    {
                        "en": "at the same rate",
                        "hi": "समान दर से"
                    },
                    {
                        "en": "not at all in China",
                        "hi": "चीन में बिल्कुल नहीं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Income per person grows roughly as GDP growth minus population growth.",
                    "hi": "प्रति व्यक्ति आय लगभग GDP संवृद्धि घटा जनसंख्या वृद्धि के बराबर बढ़ती है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Which best explains why a country with high GDP growth can still have a lower HDI than a slower-growing neighbour?",
                    "hi": "उच्च GDP संवृद्धि वाले देश का HDI धीमी संवृद्धि वाले पड़ोसी से कम क्यों हो सकता है — सबसे अच्छी व्याख्या?"
                },
                "options": [
                    {
                        "en": "Growth may not reach health and education, or may be shared unevenly",
                        "hi": "संवृद्धि स्वास्थ्य और शिक्षा तक न पहुँचे, या असमान बँटे"
                    },
                    {
                        "en": "HDI ignores income",
                        "hi": "HDI आय को नहीं गिनता"
                    },
                    {
                        "en": "HDI always equals the growth rate",
                        "hi": "HDI सदा संवृद्धि दर के बराबर होता है"
                    },
                    {
                        "en": "Slow growth always raises HDI",
                        "hi": "धीमी संवृद्धि सदा HDI बढ़ाती है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Growth is a means; human development depends on what it is spent on and who benefits.",
                    "hi": "संवृद्धि साधन है; मानव विकास इस पर निर्भर है कि उसे किस पर खर्च किया गया और लाभ किसे मिला।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "remember",
                "question": {
                    "en": "India's major economic reforms (liberalisation, privatisation, globalisation) began in…",
                    "hi": "भारत के प्रमुख आर्थिक सुधार (उदारीकरण, निजीकरण, वैश्वीकरण) शुरू हुए…"
                },
                "options": [
                    {
                        "en": "1991",
                        "hi": "1991"
                    },
                    {
                        "en": "1978",
                        "hi": "1978"
                    },
                    {
                        "en": "1988",
                        "hi": "1988"
                    },
                    {
                        "en": "1969",
                        "hi": "1969"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "India's reforms of 1991 came after China (1978) and Pakistan (1988).",
                    "hi": "भारत के 1991 के सुधार चीन (1978) और पाकिस्तान (1988) के बाद आए।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Compared with China's state-led, export-oriented push, India's development path is generally described as…",
                    "hi": "चीन के राज्य-नेतृत्व वाले, निर्यात-उन्मुख प्रयास की तुलना में भारत का विकास-मार्ग आमतौर पर कहा जाता है…"
                },
                "options": [
                    {
                        "en": "democratic and more gradual",
                        "hi": "लोकतांत्रिक और अधिक क्रमिक"
                    },
                    {
                        "en": "a single-party command economy",
                        "hi": "एक-दलीय आदेश अर्थव्यवस्था"
                    },
                    {
                        "en": "fully closed to trade",
                        "hi": "व्यापार के लिए पूर्णतः बंद"
                    },
                    {
                        "en": "based only on remittances",
                        "hi": "केवल प्रेषण पर आधारित"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Political system and pace of reform differ between the two.",
                    "hi": "दोनों के बीच राजनीतिक व्यवस्था और सुधार की गति भिन्न हैं।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "remember",
                "question": {
                    "en": "The comparison of India with Pakistan and China covers which dimensions?",
                    "hi": "भारत की पाकिस्तान और चीन से तुलना में कौन-से आयाम आते हैं?"
                },
                "options": [
                    {
                        "en": "Economic growth, population, sectoral development and human development indicators",
                        "hi": "आर्थिक संवृद्धि, जनसंख्या, क्षेत्रीय विकास और मानव विकास संकेतक"
                    },
                    {
                        "en": "Only military strength",
                        "hi": "केवल सैन्य शक्ति"
                    },
                    {
                        "en": "Only exports",
                        "hi": "केवल निर्यात"
                    },
                    {
                        "en": "Only the exchange rate",
                        "hi": "केवल विनिमय दर"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "These four dimensions give a rounded comparison.",
                    "hi": "ये चार आयाम एक संतुलित तुलना देते हैं।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "A country grows 8% a year but its HDI barely moves. What would you check first?",
                    "hi": "एक देश 8% वार्षिक बढ़ता है पर उसका HDI मुश्किल से बदलता है। पहले क्या जाँचेंगे?"
                },
                "options": [
                    {
                        "en": "Spending and outcomes in health and education, and how widely income is shared",
                        "hi": "स्वास्थ्य और शिक्षा पर व्यय और परिणाम, और आय कितनी व्यापक रूप से बँटी है"
                    },
                    {
                        "en": "The colour of the currency",
                        "hi": "मुद्रा का रंग"
                    },
                    {
                        "en": "The number of airports only",
                        "hi": "केवल हवाई अड्डों की संख्या"
                    },
                    {
                        "en": "Nothing — GDP already tells everything",
                        "hi": "कुछ नहीं — GDP से सब पता चल जाता है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "HDI rises only when growth reaches health, schooling and incomes.",
                    "hi": "HDI तभी बढ़ता है जब संवृद्धि स्वास्थ्य, शिक्षा और आय तक पहुँचे।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            }
        ]
    };
    QUIZ_BANK['ied-growth-per-capita'] = {
        static: [
            {
                "level": "remember",
                "question": {
                    "en": "Income per person grows approximately by…",
                    "hi": "प्रति व्यक्ति आय लगभग बढ़ती है…"
                },
                "options": [
                    {
                        "en": "GDP growth rate minus population growth rate",
                        "hi": "GDP संवृद्धि दर घटा जनसंख्या वृद्धि दर"
                    },
                    {
                        "en": "GDP growth rate plus population growth rate",
                        "hi": "GDP संवृद्धि दर जमा जनसंख्या वृद्धि दर"
                    },
                    {
                        "en": "GDP growth rate times population growth rate",
                        "hi": "GDP संवृद्धि दर गुणा जनसंख्या वृद्धि दर"
                    },
                    {
                        "en": "population growth rate alone",
                        "hi": "केवल जनसंख्या वृद्धि दर"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Output is shared among more people when population grows.",
                    "hi": "जनसंख्या बढ़ने पर उत्पादन अधिक लोगों में बँटता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "GDP grows 6% a year and population 1%. Income per person grows by about…",
                    "hi": "GDP 6% वार्षिक और जनसंख्या 1% बढ़ती है। प्रति व्यक्ति आय लगभग बढ़ेगी…"
                },
                "options": [
                    {
                        "en": "5%",
                        "hi": "5%"
                    },
                    {
                        "en": "7%",
                        "hi": "7%"
                    },
                    {
                        "en": "6%",
                        "hi": "6%"
                    },
                    {
                        "en": "1%",
                        "hi": "1%"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "(1.06 ÷ 1.01) − 1 ≈ 5%.",
                    "hi": "(1.06 ÷ 1.01) − 1 ≈ 5%।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "GDP and population both grow 3% a year. Income per person…",
                    "hi": "GDP और जनसंख्या दोनों 3% वार्षिक बढ़ती हैं। प्रति व्यक्ति आय…"
                },
                "options": [
                    {
                        "en": "stays the same",
                        "hi": "वही रहती है"
                    },
                    {
                        "en": "rises by 6%",
                        "hi": "6% बढ़ती है"
                    },
                    {
                        "en": "rises by 3%",
                        "hi": "3% बढ़ती है"
                    },
                    {
                        "en": "falls by 3%",
                        "hi": "3% घटती है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Growth is exactly used up in sharing among more people.",
                    "hi": "संवृद्धि ठीक उतनी अधिक लोगों में बँटने में खप जाती है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Two countries both grow GDP at 6%. Country X's population grows 0.2% and Y's 2%. Which has the faster rise in living standards?",
                    "hi": "दो देश GDP 6% बढ़ाते हैं। X की जनसंख्या 0.2% और Y की 2% बढ़ती है। जीवन-स्तर में तेज़ वृद्धि किसकी होगी?"
                },
                "options": [
                    {
                        "en": "X",
                        "hi": "X"
                    },
                    {
                        "en": "Y",
                        "hi": "Y"
                    },
                    {
                        "en": "Both equal",
                        "hi": "दोनों समान"
                    },
                    {
                        "en": "Neither",
                        "hi": "कोई नहीं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Slower population growth leaves more growth for each person.",
                    "hi": "धीमी जनसंख्या वृद्धि प्रत्येक व्यक्ति के लिए अधिक संवृद्धि छोड़ती है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Why is income per person a better guide to living standards than GDP alone?",
                    "hi": "जीवन-स्तर का बेहतर संकेतक प्रति व्यक्ति आय क्यों है, केवल GDP क्यों नहीं?"
                },
                "options": [
                    {
                        "en": "GDP ignores how many people share the output",
                        "hi": "GDP यह नहीं देखता कि उत्पादन कितने लोगों में बँटता है"
                    },
                    {
                        "en": "GDP is always smaller",
                        "hi": "GDP सदा छोटा होता है"
                    },
                    {
                        "en": "Income per person ignores prices",
                        "hi": "प्रति व्यक्ति आय कीमतें नहीं देखती"
                    },
                    {
                        "en": "GDP only counts exports",
                        "hi": "GDP केवल निर्यात गिनता है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A large GDP can still mean low income per person in a very populous country.",
                    "hi": "बहुत अधिक आबादी वाले देश में बड़े GDP के बावजूद प्रति व्यक्ति आय कम हो सकती है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "By the rule of 70, GDP growing 7% a year doubles in about…",
                    "hi": "70 के नियम से 7% वार्षिक बढ़ता GDP लगभग कितने वर्ष में दोगुना होगा?"
                },
                "options": [
                    {
                        "en": "10 years",
                        "hi": "10 वर्ष"
                    },
                    {
                        "en": "7 years",
                        "hi": "7 वर्ष"
                    },
                    {
                        "en": "14 years",
                        "hi": "14 वर्ष"
                    },
                    {
                        "en": "70 years",
                        "hi": "70 वर्ष"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "70 ÷ 7 = 10 (the lab gives 10.2 exactly).",
                    "hi": "70 ÷ 7 = 10 (लैब में सटीक मान 10.2 है)।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "GDP grows 4% and population 2% a year. Income per person grows by about…",
                    "hi": "GDP 4% और जनसंख्या 2% वार्षिक बढ़ती हैं। प्रति व्यक्ति आय लगभग बढ़ेगी…"
                },
                "options": [
                    {
                        "en": "2%",
                        "hi": "2%"
                    },
                    {
                        "en": "6%",
                        "hi": "6%"
                    },
                    {
                        "en": "4%",
                        "hi": "4%"
                    },
                    {
                        "en": "0.5%",
                        "hi": "0.5%"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "(1.04 ÷ 1.02) − 1 ≈ 1.96%.",
                    "hi": "(1.04 ÷ 1.02) − 1 ≈ 1.96%।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Income per person grows 2% a year. By the rule of 70 it doubles in about…",
                    "hi": "प्रति व्यक्ति आय 2% वार्षिक बढ़ती है। 70 के नियम से वह लगभग कितने वर्ष में दोगुनी होगी?"
                },
                "options": [
                    {
                        "en": "35 years",
                        "hi": "35 वर्ष"
                    },
                    {
                        "en": "2 years",
                        "hi": "2 वर्ष"
                    },
                    {
                        "en": "70 years",
                        "hi": "70 वर्ष"
                    },
                    {
                        "en": "14 years",
                        "hi": "14 वर्ष"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "70 ÷ 2 = 35.",
                    "hi": "70 ÷ 2 = 35।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Without changing GDP growth, which change makes income per person double sooner?",
                    "hi": "GDP संवृद्धि बदले बिना कौन-सा परिवर्तन प्रति व्यक्ति आय को जल्दी दोगुना करेगा?"
                },
                "options": [
                    {
                        "en": "A lower population growth rate",
                        "hi": "जनसंख्या वृद्धि दर का कम होना"
                    },
                    {
                        "en": "A higher population growth rate",
                        "hi": "जनसंख्या वृद्धि दर का अधिक होना"
                    },
                    {
                        "en": "A lower GDP level",
                        "hi": "GDP स्तर का कम होना"
                    },
                    {
                        "en": "Nothing can change it",
                        "hi": "कुछ भी इसे नहीं बदल सकता"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Less sharing of the same output raises each person's income faster.",
                    "hi": "उसी उत्पादन को कम लोगों में बाँटने से हर व्यक्ति की आय तेज़ बढ़ती है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "If population grows faster than GDP, income per person…",
                    "hi": "यदि जनसंख्या GDP से तेज़ बढ़ती है तो प्रति व्यक्ति आय…"
                },
                "options": [
                    {
                        "en": "falls",
                        "hi": "घटती है"
                    },
                    {
                        "en": "rises",
                        "hi": "बढ़ती है"
                    },
                    {
                        "en": "stays constant",
                        "hi": "स्थिर रहती है"
                    },
                    {
                        "en": "doubles",
                        "hi": "दोगुनी होती है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "The same output is shared among proportionally more people.",
                    "hi": "वही उत्पादन अनुपात में अधिक लोगों में बँटता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            }
        ]
    };
    QUIZ_BANK['ied-hdi-calculator'] = {
        static: [
            {
                "level": "remember",
                "question": {
                    "en": "In the HDI, the health dimension is measured by…",
                    "hi": "HDI में स्वास्थ्य आयाम मापा जाता है…"
                },
                "options": [
                    {
                        "en": "life expectancy at birth",
                        "hi": "जन्म के समय जीवन प्रत्याशा से"
                    },
                    {
                        "en": "hospital beds per person",
                        "hi": "प्रति व्यक्ति अस्पताल बिस्तरों से"
                    },
                    {
                        "en": "number of doctors",
                        "hi": "डॉक्टरों की संख्या से"
                    },
                    {
                        "en": "health spending alone",
                        "hi": "केवल स्वास्थ्य व्यय से"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Life expectancy at birth stands for a long and healthy life.",
                    "hi": "जन्म के समय जीवन प्रत्याशा लंबे और स्वस्थ जीवन की प्रतीक है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "remember",
                "question": {
                    "en": "Which pair measures the education dimension of the HDI?",
                    "hi": "HDI के शिक्षा आयाम को कौन-सा युग्म मापता है?"
                },
                "options": [
                    {
                        "en": "Mean years and expected years of schooling",
                        "hi": "औसत और प्रत्याशित स्कूली वर्ष"
                    },
                    {
                        "en": "Number of schools and teachers",
                        "hi": "विद्यालयों और शिक्षकों की संख्या"
                    },
                    {
                        "en": "Literacy and exam marks",
                        "hi": "साक्षरता और परीक्षा अंक"
                    },
                    {
                        "en": "Enrolment in colleges only",
                        "hi": "केवल महाविद्यालयों में नामांकन"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Adults' actual schooling and children's expected schooling are averaged.",
                    "hi": "वयस्कों की वास्तविक और बच्चों की प्रत्याशित शिक्षा का औसत लिया जाता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Income enters the HDI through a logarithm because…",
                    "hi": "आय HDI में लघुगणक के रूप में आती है क्योंकि…"
                },
                "options": [
                    {
                        "en": "extra income adds less well-being the richer a person already is",
                        "hi": "जितना व्यक्ति अमीर होता है, अतिरिक्त आय उतना कम कल्याण जोड़ती है"
                    },
                    {
                        "en": "income is not important",
                        "hi": "आय महत्त्वपूर्ण नहीं है"
                    },
                    {
                        "en": "it makes all countries equal",
                        "hi": "इससे सभी देश बराबर हो जाते हैं"
                    },
                    {
                        "en": "it lowers the score of rich countries to zero",
                        "hi": "इससे अमीर देशों का स्कोर शून्य हो जाता है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Diminishing returns: ₹1,000 matters more to a poor household than a rich one.",
                    "hi": "ह्रासमान प्रतिफल: ₹1,000 का महत्त्व गरीब परिवार के लिए अमीर से अधिक है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "An HDI of 0.79 compared with 0.54 means…",
                    "hi": "HDI 0.79 की तुलना में 0.54 का अर्थ है…"
                },
                "options": [
                    {
                        "en": "the first country has higher human development",
                        "hi": "पहले देश का मानव विकास अधिक है"
                    },
                    {
                        "en": "the first country has lower human development",
                        "hi": "पहले देश का मानव विकास कम है"
                    },
                    {
                        "en": "the first country has a larger population",
                        "hi": "पहले देश की जनसंख्या अधिक है"
                    },
                    {
                        "en": "nothing, HDI is not comparable",
                        "hi": "कुछ नहीं, HDI की तुलना नहीं हो सकती"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "HDI runs from 0 to 1 and a higher score means higher human development.",
                    "hi": "HDI 0 से 1 के बीच होता है और अधिक स्कोर का अर्थ अधिक मानव विकास है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "A country has high health and income indices but a very low education index. Compared with a simple average, its HDI (geometric mean) is…",
                    "hi": "किसी देश के स्वास्थ्य और आय सूचकांक ऊँचे हैं पर शिक्षा सूचकांक बहुत कम। सरल औसत की तुलना में उसका HDI (गुणोत्तर माध्य)…"
                },
                "options": [
                    {
                        "en": "lower",
                        "hi": "कम होता है"
                    },
                    {
                        "en": "higher",
                        "hi": "अधिक होता है"
                    },
                    {
                        "en": "exactly equal",
                        "hi": "ठीक बराबर होता है"
                    },
                    {
                        "en": "always 1",
                        "hi": "सदा 1 होता है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "The geometric mean penalises an unbalanced profile.",
                    "hi": "गुणोत्तर माध्य असंतुलित स्थिति को दंडित करता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Doubling GNI per person raises the income index by about…",
                    "hi": "प्रति व्यक्ति GNI दोगुनी होने पर आय सूचकांक लगभग कितना बढ़ता है?"
                },
                "options": [
                    {
                        "en": "0.10",
                        "hi": "0.10"
                    },
                    {
                        "en": "0.50",
                        "hi": "0.50"
                    },
                    {
                        "en": "0.01",
                        "hi": "0.01"
                    },
                    {
                        "en": "1.00",
                        "hi": "1.00"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "ln 2 ÷ ln 750 ≈ 0.105 for any starting income.",
                    "hi": "किसी भी प्रारंभिक आय पर ln 2 ÷ ln 750 ≈ 0.105।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Life expectancy rises from 60 to 70.5 years. The health index rises by about…",
                    "hi": "जीवन प्रत्याशा 60 से 70.5 वर्ष हो जाती है। स्वास्थ्य सूचकांक लगभग कितना बढ़ता है?"
                },
                "options": [
                    {
                        "en": "0.16",
                        "hi": "0.16"
                    },
                    {
                        "en": "0.10",
                        "hi": "0.10"
                    },
                    {
                        "en": "0.50",
                        "hi": "0.50"
                    },
                    {
                        "en": "1.00",
                        "hi": "1.00"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "10.5 ÷ (85 − 20) ≈ 0.16.",
                    "hi": "10.5 ÷ (85 − 20) ≈ 0.16।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Why is GNI per person measured in PPP US$?",
                    "hi": "प्रति व्यक्ति GNI को PPP US$ में क्यों मापा जाता है?"
                },
                "options": [
                    {
                        "en": "To adjust for price-level differences so purchasing power is comparable across countries",
                        "hi": "ताकि कीमत-स्तर के अंतर को समायोजित कर देशों में क्रय-शक्ति की तुलना हो सके"
                    },
                    {
                        "en": "To make all incomes equal",
                        "hi": "ताकि सभी आय बराबर हो जाएँ"
                    },
                    {
                        "en": "To remove education from the index",
                        "hi": "ताकि शिक्षा सूचकांक से हट जाए"
                    },
                    {
                        "en": "Because dollars never change in value",
                        "hi": "क्योंकि डॉलर का मूल्य कभी नहीं बदलता"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A rupee buys different amounts in different countries.",
                    "hi": "एक रुपया अलग-अलग देशों में अलग मात्रा खरीदता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "If one of the three indices were 0, the HDI (a geometric mean) would be…",
                    "hi": "यदि तीन सूचकांकों में से एक 0 हो तो HDI (गुणोत्तर माध्य) होगा…"
                },
                "options": [
                    {
                        "en": "0",
                        "hi": "0"
                    },
                    {
                        "en": "the average of the other two",
                        "hi": "अन्य दो का औसत"
                    },
                    {
                        "en": "1",
                        "hi": "1"
                    },
                    {
                        "en": "0.5",
                        "hi": "0.5"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A product with a zero factor is zero.",
                    "hi": "किसी शून्य गुणक वाला गुणनफल शून्य होता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "remember",
                "question": {
                    "en": "The HDI is published every year by…",
                    "hi": "HDI प्रतिवर्ष प्रकाशित करता है…"
                },
                "options": [
                    {
                        "en": "the United Nations Development Programme (UNDP)",
                        "hi": "संयुक्त राष्ट्र विकास कार्यक्रम (UNDP)"
                    },
                    {
                        "en": "the RBI",
                        "hi": "भारतीय रिज़र्व बैंक"
                    },
                    {
                        "en": "the WTO",
                        "hi": "विश्व व्यापार संगठन"
                    },
                    {
                        "en": "the Planning Commission of India",
                        "hi": "भारत का योजना आयोग"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "The UNDP's Human Development Report carries the ranking.",
                    "hi": "UNDP की मानव विकास रिपोर्ट में रैंकिंग छपती है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            }
        ]
    };
    QUIZ_BANK['ied-sectoral-structure'] = {
        static: [
            {
                "level": "remember",
                "question": {
                    "en": "The three sectors of the economy are…",
                    "hi": "अर्थव्यवस्था के तीन क्षेत्रक हैं…"
                },
                "options": [
                    {
                        "en": "agriculture, industry and services",
                        "hi": "कृषि, उद्योग और सेवाएँ"
                    },
                    {
                        "en": "public, private and joint",
                        "hi": "सार्वजनिक, निजी और संयुक्त"
                    },
                    {
                        "en": "exports, imports and trade",
                        "hi": "निर्यात, आयात और व्यापार"
                    },
                    {
                        "en": "formal, informal and rural",
                        "hi": "औपचारिक, अनौपचारिक और ग्रामीण"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Primary, secondary and tertiary sectors.",
                    "hi": "प्राथमिक, द्वितीयक और तृतीयक क्षेत्रक।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Output per worker in a sector, relative to the economy, equals…",
                    "hi": "किसी क्षेत्रक में प्रति कामगार उत्पादन, अर्थव्यवस्था की तुलना में, बराबर है…"
                },
                "options": [
                    {
                        "en": "share of GDP ÷ share of employment",
                        "hi": "GDP में हिस्सा ÷ रोज़गार में हिस्सा"
                    },
                    {
                        "en": "share of employment ÷ share of GDP",
                        "hi": "रोज़गार में हिस्सा ÷ GDP में हिस्सा"
                    },
                    {
                        "en": "share of GDP × share of employment",
                        "hi": "GDP में हिस्सा × रोज़गार में हिस्सा"
                    },
                    {
                        "en": "share of GDP − share of employment",
                        "hi": "GDP में हिस्सा − रोज़गार में हिस्सा"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A value below 1 means the sector's workers produce less than average.",
                    "hi": "1 से कम मान का अर्थ है कि उस क्षेत्रक के कामगार औसत से कम उत्पादन करते हैं।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Agriculture is 17% of GDP and employs 44% of workers. Its relative output per worker is about…",
                    "hi": "कृषि GDP का 17% है और 44% कामगारों को रोज़गार देती है। उसका सापेक्ष प्रति कामगार उत्पादन लगभग…"
                },
                "options": [
                    {
                        "en": "0.4",
                        "hi": "0.4"
                    },
                    {
                        "en": "2.6",
                        "hi": "2.6"
                    },
                    {
                        "en": "1.0",
                        "hi": "1.0"
                    },
                    {
                        "en": "0.17",
                        "hi": "0.17"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "17 ÷ 44 ≈ 0.39 — well below the economy's average.",
                    "hi": "17 ÷ 44 ≈ 0.39 — अर्थव्यवस्था के औसत से काफ़ी कम।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "If workers move from agriculture to a sector with higher output per worker, output per worker for the whole economy…",
                    "hi": "यदि कामगार कृषि से अधिक प्रति कामगार उत्पादन वाले क्षेत्रक में जाएँ तो पूरी अर्थव्यवस्था का प्रति कामगार उत्पादन…"
                },
                "options": [
                    {
                        "en": "rises",
                        "hi": "बढ़ता है"
                    },
                    {
                        "en": "falls",
                        "hi": "घटता है"
                    },
                    {
                        "en": "is unchanged",
                        "hi": "अपरिवर्तित रहता है"
                    },
                    {
                        "en": "becomes zero",
                        "hi": "शून्य हो जाता है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "More workers now produce at the higher level.",
                    "hi": "अब अधिक कामगार उच्च स्तर पर उत्पादन करते हैं।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "A sector's share of GDP equals its share of employment. Its output per worker is…",
                    "hi": "किसी क्षेत्रक का GDP में हिस्सा उसके रोज़गार हिस्से के बराबर है। उसका प्रति कामगार उत्पादन…"
                },
                "options": [
                    {
                        "en": "equal to the economy average",
                        "hi": "अर्थव्यवस्था के औसत के बराबर"
                    },
                    {
                        "en": "zero",
                        "hi": "शून्य"
                    },
                    {
                        "en": "double the average",
                        "hi": "औसत का दोगुना"
                    },
                    {
                        "en": "half the average",
                        "hi": "औसत का आधा"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "The ratio is 1 when the two shares match.",
                    "hi": "दोनों हिस्से समान होने पर अनुपात 1 होता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Which pattern is typical as an economy develops?",
                    "hi": "अर्थव्यवस्था के विकास के साथ कौन-सा पैटर्न आम है?"
                },
                "options": [
                    {
                        "en": "The farm share of GDP falls, and the farm share of employment usually falls more slowly",
                        "hi": "कृषि का GDP हिस्सा घटता है और रोज़गार हिस्सा आमतौर पर अधिक धीरे घटता है"
                    },
                    {
                        "en": "The farm share of GDP rises steadily",
                        "hi": "कृषि का GDP हिस्सा लगातार बढ़ता है"
                    },
                    {
                        "en": "Services disappear",
                        "hi": "सेवाएँ लुप्त हो जाती हैं"
                    },
                    {
                        "en": "All sectors stay the same size",
                        "hi": "सभी क्षेत्रक समान आकार के रहते हैं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Output shifts out of farming first; workers follow more slowly.",
                    "hi": "उत्पादन पहले कृषि से बाहर जाता है; कामगार धीरे-धीरे पीछे आते हैं।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Industry is 28% of GDP and 25% of employment. Its relative output per worker is about…",
                    "hi": "उद्योग GDP का 28% और रोज़गार का 25% है। उसका सापेक्ष प्रति कामगार उत्पादन लगभग…"
                },
                "options": [
                    {
                        "en": "1.1",
                        "hi": "1.1"
                    },
                    {
                        "en": "0.9",
                        "hi": "0.9"
                    },
                    {
                        "en": "2.8",
                        "hi": "2.8"
                    },
                    {
                        "en": "0.25",
                        "hi": "0.25"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "28 ÷ 25 = 1.12 — a little above average.",
                    "hi": "28 ÷ 25 = 1.12 — औसत से थोड़ा ऊपर।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Services are 55% of GDP and 31% of employment. Output per worker relative to the economy is about…",
                    "hi": "सेवाएँ GDP का 55% और रोज़गार का 31% हैं। अर्थव्यवस्था के सापेक्ष प्रति कामगार उत्पादन लगभग…"
                },
                "options": [
                    {
                        "en": "1.8",
                        "hi": "1.8"
                    },
                    {
                        "en": "0.6",
                        "hi": "0.6"
                    },
                    {
                        "en": "1.0",
                        "hi": "1.0"
                    },
                    {
                        "en": "24",
                        "hi": "24"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "55 ÷ 31 ≈ 1.77.",
                    "hi": "55 ÷ 31 ≈ 1.77।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Farm output per worker rises when…",
                    "hi": "कृषि में प्रति कामगार उत्पादन बढ़ता है जब…"
                },
                "options": [
                    {
                        "en": "farm output holds and fewer people work on farms",
                        "hi": "कृषि उत्पादन बना रहे और खेतों पर कम लोग काम करें"
                    },
                    {
                        "en": "more people crowd onto the same farms",
                        "hi": "उन्हीं खेतों पर अधिक लोग भीड़ लगाएँ"
                    },
                    {
                        "en": "farm output falls and employment stays",
                        "hi": "कृषि उत्पादन घटे और रोज़गार वही रहे"
                    },
                    {
                        "en": "farms are closed down with no change elsewhere",
                        "hi": "खेत बंद हों और अन्यत्र कुछ न बदले"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Output per worker is output divided by workers.",
                    "hi": "प्रति कामगार उत्पादन = उत्पादन ÷ कामगार।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            },
            {
                "level": "understand",
                "question": {
                    "en": "A relative output per worker of 2 for services means…",
                    "hi": "सेवाओं के लिए सापेक्ष प्रति कामगार उत्पादन 2 का अर्थ है…"
                },
                "options": [
                    {
                        "en": "services workers produce twice the economy's average",
                        "hi": "सेवा कामगार अर्थव्यवस्था के औसत का दोगुना उत्पादन करते हैं"
                    },
                    {
                        "en": "services are 2% of GDP",
                        "hi": "सेवाएँ GDP का 2% हैं"
                    },
                    {
                        "en": "services employ twice as many workers as farms",
                        "hi": "सेवाएँ खेतों से दोगुने कामगारों को रोज़गार देती हैं"
                    },
                    {
                        "en": "services have no workers",
                        "hi": "सेवाओं में कोई कामगार नहीं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A ratio above 1 means above-average productivity.",
                    "hi": "1 से ऊपर का अनुपात औसत से अधिक उत्पादकता दर्शाता है।"
                },
                "syllabusId": "XII-B-U8-COMPARISON"
            }
        ]
    };
}
