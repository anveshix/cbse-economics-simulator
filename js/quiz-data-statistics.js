// Quiz banks for the 4 sims defined in js/simulations_statistics_datalab.js.
// See js/quiz-engine.js's header for the QUIZ_BANK data contract.

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['stats-central-tendency'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'The Median of a dataset is…', hi: 'किसी डेटासेट की माध्यिका (Median) है…' },
                options: [
                    { en: 'The middle value when the data is sorted', hi: 'डेटा को क्रमबद्ध करने पर मध्य मान' },
                    { en: 'The sum of all values divided by n', hi: 'सभी मानों का योग n से विभाजित' },
                    { en: 'The most frequently occurring value', hi: 'सबसे अधिक बार आने वाला मान' },
                    { en: 'The largest value in the dataset', hi: 'डेटासेट में सबसे बड़ा मान' }
                ],
                correctIndex: 0,
                explain: { en: 'Sort the data; the Median is the middle value (or the average of the two middle values if n is even).', hi: 'डेटा को क्रमबद्ध करें; माध्यिका मध्य मान है (या यदि n सम है तो दो मध्य मानों का औसत)।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'understand',
                question: { en: 'Why does the Median resist outliers better than the Mean?', hi: 'माध्यिका आउटलायर्स का बेहतर प्रतिरोध माध्य की तुलना में क्यों करती है?' },
                options: [
                    { en: 'It only depends on the middle position, not the exact size of extreme values', hi: 'यह केवल मध्य स्थिति पर निर्भर करती है, चरम मानों के सटीक आकार पर नहीं' },
                    { en: 'It ignores half the data entirely', hi: 'यह आधे डेटा को पूरी तरह नज़रअंदाज़ करती है' },
                    { en: 'The Mean is always larger than the Median', hi: 'माध्य हमेशा माध्यिका से बड़ा होता है' },
                    { en: 'Median cannot be calculated with outliers present', hi: 'आउटलायर्स की उपस्थिति में माध्यिका की गणना नहीं की जा सकती' }
                ],
                correctIndex: 0,
                explain: { en: 'The Mean uses every value\'s exact size (an extreme value pulls it hard); the Median only cares about ORDER, so one huge value barely moves it.', hi: 'माध्य हर मान के सटीक आकार का उपयोग करता है (एक चरम मान इसे ज़ोर से खींचता है); माध्यिका केवल क्रम की परवाह करती है, इसलिए एक बड़ा मान इसे मुश्किल से हिलाता है।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'analyse',
                question: { en: 'If Mean > Median > Mode for a dataset, the distribution is described as…', hi: 'यदि किसी डेटासेट के लिए माध्य > माध्यिका > बहुलक है, तो वितरण का वर्णन इस प्रकार किया जाता है…' },
                options: [
                    { en: 'Positively skewed (a few high values pull the mean up)', hi: 'धनात्मक विषम (कुछ उच्च मान माध्य को ऊपर खींचते हैं)' },
                    { en: 'Negatively skewed', hi: 'ऋणात्मक विषम' },
                    { en: 'Perfectly symmetric', hi: 'पूर्णतः सममित' },
                    { en: 'Impossible to occur', hi: 'होना असंभव है' }
                ],
                correctIndex: 0,
                explain: { en: 'When a few unusually high values pull the mean above the median (which is above the mode), the distribution has a long right tail — positive skew.', hi: 'जब कुछ असामान्य रूप से उच्च मान माध्य को माध्यिका से ऊपर खींचते हैं (जो बहुलक से ऊपर है), तो वितरण की एक लंबी दाईं पूँछ होती है — धनात्मक विषमता।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'evaluate',
                question: { en: 'A dataset has every value appearing exactly once (no repeats). Which measure of central tendency is LEAST useful here?', hi: 'एक डेटासेट में हर मान बिल्कुल एक बार आता है (कोई दोहराव नहीं)। यहाँ केंद्रीय प्रवृत्ति का कौन-सा माप सबसे कम उपयोगी है?' },
                options: [
                    { en: 'Mode — with no repeats, it doesn\'t summarise the data meaningfully', hi: 'बहुलक — बिना दोहराव के, यह डेटा को सार्थक रूप से संक्षेप नहीं करता' },
                    { en: 'Mean', hi: 'माध्य' },
                    { en: 'Median', hi: 'माध्यिका' },
                    { en: 'All three are equally useless', hi: 'तीनों समान रूप से बेकार हैं' }
                ],
                correctIndex: 0,
                explain: { en: 'With every value unique, "the most common value" is not a meaningful concept — Mean or Median are much more informative here.', hi: 'हर मान अद्वितीय होने पर, "सबसे सामान्य मान" एक सार्थक अवधारणा नहीं है — माध्य या माध्यिका यहाँ बहुत अधिक जानकारीपूर्ण हैं।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.mean !== 'number') return null;
                    const correct = Math.round(metrics.mean * 100) / 100;
                    const options = quizNumericOptions(correct, [4, -4, 8], { round: 2 });
                    return {
                        question: { en: 'For the marks currently shown in the Data Lab table, what is the Mean (x̄)?', hi: 'डेटा लैब तालिका में वर्तमान में दिखाए गए अंकों के लिए, माध्य (x̄) क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Mean = Σx / n, shown directly in Live Readings: ${correct}.`, hi: `माध्य = Σx / n, Live Readings में सीधे दिखाया गया: ${correct}।` }
                    };
                }
            },
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.median !== 'number') return null;
                    const correct = Math.round(metrics.median * 100) / 100;
                    const options = quizNumericOptions(correct, [4, -4, 8], { round: 2 });
                    return {
                        question: { en: 'For the marks currently shown in the Data Lab table, what is the Median?', hi: 'डेटा लैब तालिका में वर्तमान में दिखाए गए अंकों के लिए, माध्यिका क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Sort the values and take the middle one — shown directly in Live Readings: ${correct}.`, hi: `मानों को क्रमबद्ध करें और मध्य वाला लें — Live Readings में सीधे दिखाया गया: ${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['stats-data-organisation'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Grouping raw data into class intervals with counts is called…', hi: 'कच्चे डेटा को गणना के साथ वर्ग अंतरालों में समूहित करना कहलाता है…' },
                options: [
                    { en: 'A frequency distribution', hi: 'एक बारंबारता बंटन (frequency distribution)' },
                    { en: 'A scatter diagram', hi: 'एक प्रकीर्णन आरेख' },
                    { en: 'A correlation matrix', hi: 'एक सहसंबंध आव्यूह' },
                    { en: 'A pie chart', hi: 'एक पाई चार्ट' }
                ],
                correctIndex: 0,
                explain: { en: 'A frequency distribution organises raw data into class intervals, each with a count (frequency) of observations.', hi: 'एक बारंबारता बंटन कच्चे डेटा को वर्ग अंतरालों में व्यवस्थित करता है, प्रत्येक में अवलोकनों की गणना (बारंबारता) होती है।' },
                syllabusId: 'XI-A-U2-ORG'
            },
            {
                level: 'understand',
                question: { en: 'A Histogram differs from a Bar Diagram mainly because…', hi: 'हिस्टोग्राम एक बार आरेख से मुख्यतः किस कारण भिन्न है…' },
                options: [
                    { en: 'A histogram represents continuous class intervals with no gaps between bars', hi: 'हिस्टोग्राम बारों के बीच बिना अंतराल के निरंतर वर्ग अंतरालों का प्रतिनिधित्व करता है' },
                    { en: 'A histogram is always a single bar', hi: 'हिस्टोग्राम हमेशा एक ही बार होता है' },
                    { en: 'A histogram cannot show frequency', hi: 'हिस्टोग्राम बारंबारता नहीं दिखा सकता' },
                    { en: 'There is no difference at all', hi: 'इसमें बिल्कुल भी कोई अंतर नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Because class intervals are continuous, histogram bars touch each other (no gaps), unlike a bar diagram for discrete categories.', hi: 'चूँकि वर्ग अंतराल निरंतर होते हैं, हिस्टोग्राम की बारें एक-दूसरे को छूती हैं (कोई अंतराल नहीं), जबकि असतत श्रेणियों के लिए बार आरेख में ऐसा नहीं होता।' },
                syllabusId: 'XI-A-U2-PRESENT'
            },
            {
                level: 'analyse',
                question: { en: 'An Ogive ("less than" cumulative frequency curve) is steepest exactly where…', hi: 'एक तोरण वक्र (ओजिव, "से कम" संचयी बारंबारता वक्र) ठीक वहाँ सबसे तीव्र होता है जहाँ…' },
                options: [
                    { en: 'The class with the highest frequency (the modal class) is', hi: 'सबसे अधिक बारंबारता वाला वर्ग (बहुलक वर्ग) है' },
                    { en: 'The class with the lowest frequency is', hi: 'सबसे कम बारंबारता वाला वर्ग है' },
                    { en: 'The data begins', hi: 'डेटा शुरू होता है' },
                    { en: 'It is always a flat, straight line', hi: 'यह हमेशा एक सपाट, सीधी रेखा होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Cumulative frequency climbs fastest where the most observations are added at once — the modal class.', hi: 'संचयी बारंबारता वहाँ सबसे तेज़ी से चढ़ती है जहाँ एक साथ सबसे अधिक अवलोकन जुड़ते हैं — बहुलक वर्ग।' }
            },
            {
                level: 'evaluate',
                question: { en: 'A student sets Class Width to 1 by making every observation identical. What problem does this illustrate?', hi: 'एक छात्र हर अवलोकन को समान बनाकर वर्ग चौड़ाई को 1 पर सेट करता है। यह किस समस्या को दर्शाता है?' },
                options: [
                    { en: 'A degenerate dataset (zero range) needs a safeguard so class-width calculation doesn\'t break', hi: 'एक अपभ्रष्ट डेटासेट (शून्य रेंज) को एक सुरक्षा उपाय की ज़रूरत है ताकि वर्ग-चौड़ाई गणना न टूटे' },
                    { en: 'This is always the ideal way to organise data', hi: 'यह डेटा व्यवस्थित करने का हमेशा आदर्श तरीका है' },
                    { en: 'Frequency distributions require at least 3 classes', hi: 'बारंबारता बंटन के लिए कम से कम 3 वर्गों की आवश्यकता है' },
                    { en: 'No real dataset could ever have this property', hi: 'किसी वास्तविक डेटासेट में यह गुण कभी नहीं हो सकता' }
                ],
                correctIndex: 0,
                explain: { en: 'With Range=0, naive class-width calculation (Range/Classes) would divide by zero — this lab guards against it by defaulting to a class width of 1 in that edge case.', hi: 'रेंज=0 के साथ, सरल वर्ग-चौड़ाई गणना (रेंज/वर्ग) शून्य से विभाजन करेगी — यह लैब इस किनारे की स्थिति में वर्ग चौड़ाई को 1 पर डिफ़ॉल्ट करके इससे बचाव करता है।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.modalClassIndex !== 'number' || typeof metrics.numClasses !== 'number') return null;
                    const correct = metrics.modalClassIndex + 1;
                    const distractorOffsets = [1, -1, 2].filter(d => correct + d >= 1 && correct + d <= metrics.numClasses);
                    while (distractorOffsets.length < 3) distractorOffsets.push(distractorOffsets.length + 2);
                    const options = quizNumericOptions(correct, distractorOffsets.slice(0, 3), { round: 0 });
                    return {
                        question: { en: `For the current raw data, which class interval (numbered 1 to ${metrics.numClasses}, left to right) is the Modal Class?`, hi: `वर्तमान कच्चे डेटा के लिए, कौन-सा वर्ग अंतराल (1 से ${metrics.numClasses} तक क्रमांकित, बाएँ से दाएँ) बहुलक वर्ग है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `Read the "Modal Class" row in Live Readings and count its position among the ${metrics.numClasses} classes: #${correct}.`, hi: `Live Readings में "Modal Class" पंक्ति पढ़ें और ${metrics.numClasses} वर्गों में इसकी स्थिति गिनें: #${correct}।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['stats-data-presentation'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'A Pie Diagram is best suited for showing…', hi: 'एक पाई आरेख किसे दिखाने के लिए सबसे उपयुक्त है…' },
                options: [
                    { en: "Each category's share of a total", hi: 'कुल का प्रत्येक श्रेणी का हिस्सा' },
                    { en: 'Change over many years precisely', hi: 'कई वर्षों में सटीक परिवर्तन' },
                    { en: 'Correlation between two variables', hi: 'दो चरों के बीच सहसंबंध' },
                    { en: 'Central tendency', hi: 'केंद्रीय प्रवृत्ति' }
                ],
                correctIndex: 0,
                explain: { en: 'A pie chart divides a circle proportionally, making each slice\'s SHARE of the whole immediately visible.', hi: 'एक पाई चार्ट एक वृत्त को आनुपातिक रूप से विभाजित करता है, जिससे प्रत्येक टुकड़े का पूरे में हिस्सा तुरंत दिखाई देता है।' },
                syllabusId: 'XI-A-U2-PRESENT'
            },
            {
                level: 'understand',
                question: { en: 'A Bar Diagram is generally better than a Pie Diagram for…', hi: 'एक बार आरेख सामान्यतः एक पाई आरेख से किसके लिए बेहतर है…' },
                options: [
                    { en: 'Comparing absolute values across categories at a glance', hi: 'एक नज़र में श्रेणियों में पूर्ण मानों की तुलना' },
                    { en: 'Showing percentage shares only', hi: 'केवल प्रतिशत हिस्से दिखाने के लिए' },
                    { en: 'Hiding the underlying data', hi: 'अंतर्निहित डेटा छिपाने के लिए' },
                    { en: 'Removing the need for a table', hi: 'तालिका की आवश्यकता को समाप्त करने के लिए' }
                ],
                correctIndex: 0,
                explain: { en: 'Bar height makes absolute comparison across categories easy to read directly, which a pie chart\'s angles don\'t do as precisely.', hi: 'बार की ऊँचाई श्रेणियों में पूर्ण तुलना को सीधे पढ़ना आसान बनाती है, जो एक पाई चार्ट के कोण उतनी सटीकता से नहीं करते।' },
                syllabusId: 'XI-A-U2-PRESENT'
            },
            {
                level: 'analyse',
                question: { en: 'If one category\'s Value is increased while all others stay fixed, what happens to that category\'s Share (%)?', hi: 'यदि एक श्रेणी का मान बढ़ाया जाता है जबकि बाकी सभी स्थिर रहती हैं, तो उस श्रेणी की हिस्सेदारी (%) का क्या होता है?' },
                options: [
                    { en: 'It rises, since the Total also rises but this category grows faster relative to it', hi: 'यह बढ़ती है, क्योंकि कुल भी बढ़ता है पर यह श्रेणी उसके सापेक्ष तेज़ी से बढ़ती है' },
                    { en: 'It always falls', hi: 'यह हमेशा घटती है' },
                    { en: 'It never changes', hi: 'यह कभी नहीं बदलती' },
                    { en: 'It becomes negative', hi: 'यह ऋणात्मक हो जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Share = Category Value / Total × 100 — raising the numerator (while the denominator rises by the same amount) increases the ratio.', hi: 'हिस्सा = श्रेणी मान / कुल × 100 — अंश को बढ़ाने पर (जबकि हर उतनी ही मात्रा से बढ़ता है) अनुपात बढ़ जाता है।' }
            },
            {
                level: 'evaluate',
                question: { en: 'Why does this lab draw the Bar and Pie diagram from ONE shared table instead of two separate datasets?', hi: 'यह लैब दो अलग डेटासेट के बजाय एक साझा तालिका से बार और पाई आरेख क्यों बनाता है?' },
                options: [
                    { en: 'To show they are two different VIEWS of the same underlying data, not two unrelated facts', hi: 'यह दिखाने के लिए कि वे एक ही अंतर्निहित डेटा के दो अलग-अलग दृश्य हैं, दो असंबंधित तथ्य नहीं' },
                    { en: 'Because Bar and Pie diagrams require completely different numbers', hi: 'क्योंकि बार और पाई आरेख को पूरी तरह से भिन्न संख्याओं की आवश्यकता होती है' },
                    { en: 'It is a limitation with no pedagogical purpose', hi: 'यह बिना किसी शैक्षणिक उद्देश्य के एक सीमा है' },
                    { en: 'Pie diagrams cannot use real data', hi: 'पाई आरेख वास्तविक डेटा का उपयोग नहीं कर सकते' }
                ],
                correctIndex: 0,
                explain: { en: 'The syllabus point is that tabulation and diagrammatic presentation are different ways of PRESENTING the same data — sharing one table makes that visible.', hi: 'पाठ्यक्रम का बिंदु यह है कि सारणीयन और आरेखीय प्रस्तुति एक ही डेटा को प्रस्तुत करने के भिन्न तरीके हैं — एक तालिका साझा करना इसे दृश्यमान बनाता है।' }
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(rows, metrics) {
                    if (!metrics || typeof metrics.largestShare !== 'number') return null;
                    const correct = Math.round(metrics.largestShare * 10) / 10;
                    const options = quizNumericOptions(correct, [8, -8, 15], { round: 1, suffix: '%' });
                    return {
                        question: { en: 'For the category data currently shown, what is the largest category\'s share of the total?', hi: 'वर्तमान में दिखाए गए श्रेणी डेटा के लिए, सबसे बड़ी श्रेणी का कुल में हिस्सा क्या है?' },
                        options,
                        correctIndex: 0,
                        explain: { en: `Read the "Largest Category" row in Live Readings: ${correct}%.`, hi: `Live Readings में "Largest Category" पंक्ति पढ़ें: ${correct}%।` }
                    };
                }
            }
        ]
    };

    QUIZ_BANK['stats-data-collection'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'Primary data is…', hi: 'प्राथमिक डेटा है…' },
                options: [
                    { en: 'Collected first-hand, directly for the investigator\'s own purpose', hi: 'अन्वेषक के अपने उद्देश्य के लिए सीधे प्रथम-हस्त एकत्र किया गया' },
                    { en: 'Always taken from a government report', hi: 'हमेशा एक सरकारी रिपोर्ट से लिया गया' },
                    { en: 'Never numerical', hi: 'कभी भी संख्यात्मक नहीं' },
                    { en: 'The same thing as secondary data', hi: 'द्वितीयक डेटा के समान ही' }
                ],
                correctIndex: 0,
                explain: { en: 'Primary data is collected directly by the investigator — e.g. a survey they conduct themselves.', hi: 'प्राथमिक डेटा अन्वेषक द्वारा सीधे एकत्र किया जाता है — जैसे एक सर्वेक्षण जो वे स्वयं करते हैं।' },
                syllabusId: 'XI-A-U2-COLLECTION'
            },
            {
                level: 'remember',
                question: { en: 'Secondary data is…', hi: 'द्वितीयक डेटा है…' },
                options: [
                    { en: 'Data already collected by someone else for a different purpose, and reused', hi: 'पहले से किसी और के द्वारा किसी अन्य उद्देश्य के लिए एकत्र किया गया डेटा, जिसका पुनः उपयोग किया जाता है' },
                    { en: 'Always more accurate than primary data', hi: 'हमेशा प्राथमिक डेटा से अधिक सटीक' },
                    { en: 'Collected directly by the researcher', hi: 'शोधकर्ता द्वारा सीधे एकत्र किया गया' },
                    { en: 'Never published anywhere', hi: 'कहीं भी प्रकाशित नहीं होता' }
                ],
                correctIndex: 0,
                explain: { en: 'Secondary data (e.g. Census figures, government reports) was collected by someone else, for a different purpose, and is reused.', hi: 'द्वितीयक डेटा (जैसे जनगणना आँकड़े, सरकारी रिपोर्ट) किसी और के द्वारा, किसी अन्य उद्देश्य के लिए एकत्र किया गया था, और इसका पुनः उपयोग किया जाता है।' },
                syllabusId: 'XI-A-U2-COLLECTION'
            },
            {
                level: 'understand',
                question: { en: 'The Census of India is conducted…', hi: 'भारत की जनगणना संचालित की जाती है…' },
                options: [
                    { en: 'Once every 10 years, covering every unit (complete enumeration)', hi: 'हर 10 वर्ष में एक बार, हर इकाई को कवर करते हुए (पूर्ण गणना)' },
                    { en: 'Every single day', hi: 'हर दिन' },
                    { en: 'Only in odd-numbered years', hi: 'केवल विषम-संख्या वाले वर्षों में' },
                    { en: 'Only for a small sample of people', hi: 'केवल लोगों के एक छोटे नमूने के लिए' }
                ],
                correctIndex: 0,
                explain: { en: 'The Census is a complete enumeration (covers everyone), conducted once every 10 years — the most accurate but slowest/most expensive method.', hi: 'जनगणना एक पूर्ण गणना है (हर किसी को कवर करती है), जो हर 10 वर्ष में एक बार संचालित होती है — सबसे सटीक पर सबसे धीमी/सबसे महंगी विधि।' },
                syllabusId: 'XI-A-U2-COLLECTION'
            },
            {
                level: 'understand',
                question: { en: 'The National Sample Survey Organisation (NSSO) primarily conducts…', hi: 'राष्ट्रीय प्रतिदर्श सर्वेक्षण संगठन (NSSO) मुख्यतः क्या संचालित करता है…' },
                options: [
                    { en: 'Large-scale nationwide SAMPLE surveys between Census years', hi: 'जनगणना वर्षों के बीच बड़े पैमाने पर देशव्यापी नमूना सर्वेक्षण' },
                    { en: 'A complete census every year', hi: 'हर साल एक पूर्ण जनगणना' },
                    { en: 'International trade negotiations', hi: 'अंतर्राष्ट्रीय व्यापार वार्ता' },
                    { en: 'Currency printing', hi: 'मुद्रा छपाई' }
                ],
                correctIndex: 0,
                explain: { en: 'NSSO conducts sample surveys (not a full census) to gather timely data between the decadal Census rounds.', hi: 'NSSO दशकीय जनगणना दौरों के बीच समय पर डेटा एकत्र करने के लिए नमूना सर्वेक्षण (पूर्ण जनगणना नहीं) संचालित करता है।' },
                syllabusId: 'XI-A-U2-COLLECTION'
            },
            {
                level: 'analyse',
                question: { en: 'Sampling is generally preferred over a Census when…', hi: 'जनगणना की तुलना में नमूनाकरण सामान्यतः कब पसंद किया जाता है…' },
                options: [
                    { en: 'Speed and cost matter more than covering every single unit', hi: 'हर एक इकाई को कवर करने की तुलना में गति और लागत अधिक महत्वपूर्ण हों' },
                    { en: 'Perfect accuracy is the only goal, regardless of cost', hi: 'लागत की परवाह किए बिना पूर्ण सटीकता ही एकमात्र लक्ष्य हो' },
                    { en: 'The population has exactly one member', hi: 'जनसंख्या में बिल्कुल एक सदस्य हो' },
                    { en: 'Never — a census is always better', hi: 'कभी नहीं — जनगणना हमेशा बेहतर होती है' }
                ],
                correctIndex: 0,
                explain: { en: 'Sampling trades some precision for a large gain in speed and cost — appropriate whenever a full census would be too slow/expensive for the need at hand.', hi: 'नमूनाकरण गति और लागत में बड़े लाभ के लिए कुछ सटीकता का व्यापार करता है — जब भी एक पूर्ण जनगणना आवश्यकता के लिए बहुत धीमी/महंगी होगी तब उपयुक्त है।' },
                syllabusId: 'XI-A-U2-COLLECTION'
            },
            {
                level: 'apply',
                question: { en: 'A student wants to know their own class\'s average marks. Should they use primary or secondary data?', hi: 'एक छात्र अपनी कक्षा के औसत अंक जानना चाहता है। उन्हें प्राथमिक या द्वितीयक डेटा का उपयोग करना चाहिए?' },
                options: [
                    { en: 'Primary — they would collect it themselves, directly', hi: 'प्राथमिक — वे इसे स्वयं, सीधे एकत्र करेंगे' },
                    { en: 'Secondary — from a national report', hi: 'द्वितीयक — एक राष्ट्रीय रिपोर्ट से' },
                    { en: 'Neither type applies here', hi: 'यहाँ कोई भी प्रकार लागू नहीं होता' },
                    { en: 'Census of India data only', hi: 'केवल भारत की जनगणना डेटा' }
                ],
                correctIndex: 0,
                explain: { en: 'Collecting their own class\'s marks directly, for their own purpose, is a textbook example of primary data.', hi: 'अपनी कक्षा के अंकों को सीधे, अपने उद्देश्य के लिए एकत्र करना प्राथमिक डेटा का एक विशिष्ट उदाहरण है।' }
            },
            {
                level: 'apply',
                question: { en: 'A researcher wants India\'s population by state. Should they collect primary data or use secondary data?', hi: 'एक शोधकर्ता को राज्यवार भारत की जनसंख्या चाहिए। उन्हें प्राथमिक डेटा एकत्र करना चाहिए या द्वितीयक डेटा का उपयोग करना चाहिए?' },
                options: [
                    { en: 'Secondary — use the already-published Census of India figures', hi: 'द्वितीयक — पहले से प्रकाशित भारत की जनगणना के आँकड़ों का उपयोग करें' },
                    { en: 'Primary — count every person themselves', hi: 'प्राथमिक — स्वयं हर व्यक्ति की गिनती करें' },
                    { en: 'Neither is possible', hi: 'दोनों में से कोई भी संभव नहीं है' },
                    { en: 'Only NSSO can answer this', hi: 'केवल NSSO ही इसका उत्तर दे सकता है' }
                ],
                correctIndex: 0,
                explain: { en: 'Re-counting India\'s entire population would be absurd — this is exactly what published secondary sources like the Census are for.', hi: 'भारत की पूरी जनसंख्या को फिर से गिनना बेतुका होगा — यही वह है जिसके लिए जनगणना जैसे प्रकाशित द्वितीयक स्रोत हैं।' }
            },
            {
                level: 'analyse',
                question: { en: 'Statistics is valuable to Economics mainly because it…', hi: 'सांख्यिकी अर्थशास्त्र के लिए मुख्यतः मूल्यवान है क्योंकि यह…' },
                options: [
                    { en: 'Simplifies complex data and helps test economic hypotheses with evidence', hi: 'जटिल डेटा को सरल बनाती है और प्रमाण के साथ आर्थिक परिकल्पनाओं का परीक्षण करने में मदद करती है' },
                    { en: 'Replaces the need for any economic theory', hi: 'किसी भी आर्थिक सिद्धांत की आवश्यकता को समाप्त कर देती है' },
                    { en: 'Only matters for historians', hi: 'केवल इतिहासकारों के लिए मायने रखती है' },
                    { en: 'Has no real use in economics', hi: 'अर्थशास्त्र में इसका कोई वास्तविक उपयोग नहीं है' }
                ],
                correctIndex: 0,
                explain: { en: 'Statistics presents facts in comparable form, simplifies unwieldy data, and helps formulate/test hypotheses — the analytical backbone under economic theory.', hi: 'सांख्यिकी तथ्यों को तुलनीय रूप में प्रस्तुत करती है, बोझिल डेटा को सरल बनाती है, और परिकल्पनाओं को तैयार/परीक्षण करने में मदद करती है — आर्थिक सिद्धांत के नीचे विश्लेषणात्मक रीढ़।' },
                syllabusId: 'XI-A-U1-STATS-ROLE'
            },
            {
                level: 'evaluate',
                question: { en: 'A government wants BOTH speed and reasonable accuracy to track unemployment monthly. Which approach fits best?', hi: 'एक सरकार मासिक रूप से बेरोज़गारी को ट्रैक करने के लिए गति और उचित सटीकता दोनों चाहती है। कौन-सा दृष्टिकोण सबसे उपयुक्त है?' },
                options: [
                    { en: 'A well-designed sample survey (NSSO-style), not a full census every month', hi: 'एक अच्छी तरह से डिज़ाइन किया गया नमूना सर्वेक्षण (NSSO-शैली), हर महीने पूर्ण जनगणना नहीं' },
                    { en: 'A full Census every single month', hi: 'हर महीने एक पूर्ण जनगणना' },
                    { en: 'No data collection at all', hi: 'बिल्कुल भी डेटा संग्रह नहीं' },
                    { en: 'Guessing based on last year\'s numbers only', hi: 'केवल पिछले वर्ष की संख्याओं के आधार पर अनुमान' }
                ],
                correctIndex: 0,
                explain: { en: 'A census every month would be far too slow/costly; a well-designed sample survey is exactly the trade-off that makes frequent, reasonably accurate tracking possible.', hi: 'हर महीने जनगणना बहुत धीमी/महंगी होगी; एक अच्छी तरह से डिज़ाइन किया गया नमूना सर्वेक्षण ठीक वही व्यापार-बंद है जो बार-बार, उचित सटीक ट्रैकिंग को संभव बनाता है।' }
            },
            {
                level: 'create',
                question: { en: 'Design the best data-collection plan for "average monthly household spending in a single village": which combination is most sensible?', hi: '"एक ही गाँव में औसत मासिक घरेलू खर्च" के लिए सबसे अच्छी डेटा-संग्रह योजना बनाएँ: कौन-सा संयोजन सबसे उपयुक्त है?' },
                options: [
                    { en: 'Primary data via a small direct survey of that village\'s households', hi: 'उस गाँव के घरों के एक छोटे प्रत्यक्ष सर्वेक्षण के माध्यम से प्राथमिक डेटा' },
                    { en: 'Secondary data from the full national Census only', hi: 'केवल पूर्ण राष्ट्रीय जनगणना से द्वितीयक डेटा' },
                    { en: 'No data is needed — guess the answer', hi: 'किसी डेटा की आवश्यकता नहीं — उत्तर का अनुमान लगाएँ' },
                    { en: 'Ask only one household and assume it represents everyone', hi: 'केवल एक घर से पूछें और मान लें कि यह सभी का प्रतिनिधित्व करता है' }
                ],
                correctIndex: 0,
                explain: { en: 'For a small, specific, local question, a direct primary survey of that village is both feasible and far more relevant than a national secondary source — while a single household is too small a sample to generalise from.', hi: 'एक छोटे, विशिष्ट, स्थानीय प्रश्न के लिए, उस गाँव का प्रत्यक्ष प्राथमिक सर्वेक्षण एक राष्ट्रीय द्वितीयक स्रोत की तुलना में व्यवहार्य और अधिक प्रासंगिक दोनों है — जबकि एक ही घर सामान्यीकरण के लिए बहुत छोटा नमूना है।' }
            }
        ]
    };
    QUIZ_BANK["stats-intro-economics-cards"] = {
        static: [
            {
                "level": "remember",
                "question": {
                    "en": "Economics is best described as the study of…",
                    "hi": "अर्थशास्त्र का सर्वोत्तम वर्णन है…"
                },
                "options": [
                    {
                        "en": "choices made under scarcity",
                        "hi": "दुर्लभता में किए गए चुनावों का अध्ययन"
                    },
                    {
                        "en": "only money and banks",
                        "hi": "केवल धन और बैंक"
                    },
                    {
                        "en": "only government accounts",
                        "hi": "केवल सरकारी लेखे"
                    },
                    {
                        "en": "only business profits",
                        "hi": "केवल व्यापारिक लाभ"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Scarcity forces people to choose.",
                    "hi": "दुर्लभता लोगों को चुनाव के लिए बाध्य करती है।"
                },
                "syllabusId": "XI-A-U1-ECONOMICS"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Why is economics a social science?",
                    "hi": "अर्थशास्त्र सामाजिक विज्ञान क्यों है?"
                },
                "options": [
                    {
                        "en": "It studies human behaviour in society using evidence",
                        "hi": "यह साक्ष्य के साथ समाज में मानव व्यवहार का अध्ययन करता है"
                    },
                    {
                        "en": "It studies only rocks and rivers",
                        "hi": "यह केवल चट्टानों और नदियों का अध्ययन करता है"
                    },
                    {
                        "en": "It has no connection with people",
                        "hi": "इसका लोगों से कोई संबंध नहीं"
                    },
                    {
                        "en": "It uses no data",
                        "hi": "यह कोई आँकड़ा नहीं लेता"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "People and their choices are its subject.",
                    "hi": "लोग और उनके चुनाव इसके विषय हैं।"
                },
                "syllabusId": "XI-A-U1-ECONOMICS"
            },
            {
                "level": "apply",
                "question": {
                    "en": "The decision of a single firm on how much to produce falls under…",
                    "hi": "एक फ़र्म का कितना उत्पादन करे यह निर्णय किसके अंतर्गत आता है?"
                },
                "options": [
                    {
                        "en": "microeconomics",
                        "hi": "व्यष्टि अर्थशास्त्र"
                    },
                    {
                        "en": "macroeconomics",
                        "hi": "समष्टि अर्थशास्त्र"
                    },
                    {
                        "en": "neither",
                        "hi": "दोनों में नहीं"
                    },
                    {
                        "en": "only statistics",
                        "hi": "केवल सांख्यिकी"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Micro studies individual units.",
                    "hi": "व्यष्टि अर्थशास्त्र व्यक्तिगत इकाइयों का अध्ययन करता है।"
                },
                "syllabusId": "XI-A-U1-ECONOMICS"
            },
            {
                "level": "apply",
                "question": {
                    "en": "\"The wheat harvest was 110 million tonnes.\" This is…",
                    "hi": "\"गेहूँ की फ़सल 110 मिलियन टन रही।\" यह है…"
                },
                "options": [
                    {
                        "en": "quantitative information",
                        "hi": "मात्रात्मक सूचना"
                    },
                    {
                        "en": "qualitative information",
                        "hi": "गुणात्मक सूचना"
                    },
                    {
                        "en": "an opinion",
                        "hi": "एक राय"
                    },
                    {
                        "en": "not economic",
                        "hi": "आर्थिक नहीं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "It is expressed as a number.",
                    "hi": "यह संख्या के रूप में व्यक्त है।"
                },
                "syllabusId": "XI-A-U1-ECONOMICS"
            },
            {
                "level": "apply",
                "question": {
                    "en": "\"Farmers feel the new law is unfair.\" This is…",
                    "hi": "\"किसानों को नया कानून अनुचित लगता है।\" यह है…"
                },
                "options": [
                    {
                        "en": "qualitative information",
                        "hi": "गुणात्मक सूचना"
                    },
                    {
                        "en": "quantitative information",
                        "hi": "मात्रात्मक सूचना"
                    },
                    {
                        "en": "a statistic",
                        "hi": "एक आँकड़ा"
                    },
                    {
                        "en": "a formula",
                        "hi": "एक सूत्र"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "It describes a view, with no number.",
                    "hi": "यह संख्या के बिना एक विचार बताती है।"
                },
                "syllabusId": "XI-A-U1-ECONOMICS"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Which is a statistical statement?",
                    "hi": "कौन-सा कथन सांख्यिकीय है?"
                },
                "options": [
                    {
                        "en": "Population grew from 121 crore to 138 crore.",
                        "hi": "जनसंख्या 121 करोड़ से बढ़कर 138 करोड़ हुई।"
                    },
                    {
                        "en": "Population is a big worry.",
                        "hi": "जनसंख्या बड़ी चिंता है।"
                    },
                    {
                        "en": "Many people live in cities.",
                        "hi": "कई लोग शहरों में रहते हैं।"
                    },
                    {
                        "en": "Cities are exciting.",
                        "hi": "शहर रोमांचक हैं।"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Statistical statements are definite and numerical.",
                    "hi": "सांख्यिकीय कथन निश्चित और संख्यात्मक होते हैं।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "remember",
                "question": {
                    "en": "Which is NOT a function of statistics?",
                    "hi": "इनमें से सांख्यिकी का कार्य कौन-सा नहीं है?"
                },
                "options": [
                    {
                        "en": "Hiding facts from the public",
                        "hi": "जनता से तथ्य छिपाना"
                    },
                    {
                        "en": "Simplifying complex data",
                        "hi": "जटिल आँकड़ों को सरल बनाना"
                    },
                    {
                        "en": "Comparing data",
                        "hi": "आँकड़ों की तुलना करना"
                    },
                    {
                        "en": "Forecasting",
                        "hi": "पूर्वानुमान"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Statistics presents facts; it does not hide them.",
                    "hi": "सांख्यिकी तथ्य प्रस्तुत करती है; छिपाती नहीं।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Summarising 10,000 incomes by one average shows the function of…",
                    "hi": "10,000 आयों को एक औसत से बताना किस कार्य को दर्शाता है?"
                },
                "options": [
                    {
                        "en": "simplification",
                        "hi": "सरलीकरण"
                    },
                    {
                        "en": "forecasting",
                        "hi": "पूर्वानुमान"
                    },
                    {
                        "en": "collection",
                        "hi": "संग्रह"
                    },
                    {
                        "en": "classification of goods",
                        "hi": "वस्तुओं का वर्गीकरण"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A mass of numbers is condensed to a few.",
                    "hi": "संख्याओं का विशाल समूह कुछ संख्याओं में सिमट जाता है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Why is \"unemployment is a serious problem\" weaker evidence than \"the unemployment rate is 6.5%\"?",
                    "hi": "\"बेरोज़गारी गंभीर समस्या है\" \"बेरोज़गारी दर 6.5% है\" से कमज़ोर प्रमाण क्यों है?"
                },
                "options": [
                    {
                        "en": "The first is vague and cannot be checked or compared",
                        "hi": "पहला अस्पष्ट है और उसे जाँचा या तुलना नहीं किया जा सकता"
                    },
                    {
                        "en": "The first is more precise",
                        "hi": "पहला अधिक सटीक है"
                    },
                    {
                        "en": "Numbers are never evidence",
                        "hi": "संख्याएँ कभी प्रमाण नहीं होतीं"
                    },
                    {
                        "en": "Both are identical",
                        "hi": "दोनों एकसमान हैं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A definite figure can be checked and compared.",
                    "hi": "निश्चित संख्या को जाँचा और तुलना किया जा सकता है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "How do economics and statistics relate?",
                    "hi": "अर्थशास्त्र और सांख्यिकी का आपस में क्या संबंध है?"
                },
                "options": [
                    {
                        "en": "Economics asks the questions; statistics provides tools to measure and test the answers",
                        "hi": "अर्थशास्त्र प्रश्न पूछता है; सांख्यिकी उत्तरों को मापने और परखने के उपकरण देती है"
                    },
                    {
                        "en": "They are unrelated",
                        "hi": "वे असंबद्ध हैं"
                    },
                    {
                        "en": "Statistics replaces economics",
                        "hi": "सांख्यिकी अर्थशास्त्र का स्थान ले लेती है"
                    },
                    {
                        "en": "Economics has no use for data",
                        "hi": "अर्थशास्त्र को आँकड़ों की ज़रूरत नहीं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Theory and data work together.",
                    "hi": "सिद्धांत और आँकड़े साथ काम करते हैं।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            }
        ]
    };
    QUIZ_BANK["stats-intro-simplify"] = {
        static: [
            {
                "level": "remember",
                "question": {
                    "en": "Which of these does an average do for a data set?",
                    "hi": "औसत किसी आँकड़ा-समूह के लिए क्या करता है?"
                },
                "options": [
                    {
                        "en": "Summarises it with one figure",
                        "hi": "उसे एक संख्या में संक्षिप्त करता है"
                    },
                    {
                        "en": "Shows every value",
                        "hi": "हर मान दिखाता है"
                    },
                    {
                        "en": "Shows the spread of values",
                        "hi": "मानों का बिखराव दिखाता है"
                    },
                    {
                        "en": "Removes the lowest value",
                        "hi": "सबसे कम मान हटा देता है"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "An average is a single summary figure.",
                    "hi": "औसत एक संक्षिप्त संख्या है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Ten households have pocket money of ₹500 each. The average is…",
                    "hi": "दस परिवारों की जेब-खर्ची ₹500-₹500 है। औसत है…"
                },
                "options": [
                    {
                        "en": "₹500",
                        "hi": "₹500"
                    },
                    {
                        "en": "₹5,000",
                        "hi": "₹5,000"
                    },
                    {
                        "en": "₹50",
                        "hi": "₹50"
                    },
                    {
                        "en": "₹0",
                        "hi": "₹0"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Sum ₹5,000 ÷ 10 = ₹500.",
                    "hi": "योग ₹5,000 ÷ 10 = ₹500।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Two areas have the same average pocket money. Can they still differ?",
                    "hi": "दो क्षेत्रों की औसत जेब-खर्ची समान है। क्या वे फिर भी भिन्न हो सकते हैं?"
                },
                "options": [
                    {
                        "en": "Yes — the amounts around the average may be spread very differently",
                        "hi": "हाँ — औसत के आसपास की राशियाँ बहुत अलग ढंग से बिखरी हो सकती हैं"
                    },
                    {
                        "en": "No, equal averages mean identical data",
                        "hi": "नहीं, समान औसत का अर्थ एक-सा आँकड़ा है"
                    },
                    {
                        "en": "Only if the areas are different sizes",
                        "hi": "केवल तब जब क्षेत्रों का आकार भिन्न हो"
                    },
                    {
                        "en": "No, averages are always different",
                        "hi": "नहीं, औसत सदा भिन्न होते हैं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "An average hides how values are spread.",
                    "hi": "औसत यह छिपा लेता है कि मान कैसे बिखरे हैं।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "A policy-maker sees an area's average income is above the national average. What should she remember?",
                    "hi": "नीति-निर्माता देखती है कि एक क्षेत्र की औसत आय राष्ट्रीय औसत से ऊपर है। उसे क्या याद रखना चाहिए?"
                },
                "options": [
                    {
                        "en": "Many households there could still be poor; the average does not show that",
                        "hi": "वहाँ कई परिवार फिर भी गरीब हो सकते हैं; औसत यह नहीं दिखाता"
                    },
                    {
                        "en": "Every household there is rich",
                        "hi": "वहाँ हर परिवार अमीर है"
                    },
                    {
                        "en": "Nobody there is poor",
                        "hi": "वहाँ कोई गरीब नहीं"
                    },
                    {
                        "en": "Averages are always wrong",
                        "hi": "औसत सदा गलत होते हैं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "One summary cannot replace looking at the data.",
                    "hi": "एक सार आँकड़ों को देखने का विकल्प नहीं है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "understand",
                "question": {
                    "en": "Comparing two areas by their averages uses which function of statistics?",
                    "hi": "दो क्षेत्रों की औसत से तुलना सांख्यिकी के किस कार्य का उपयोग है?"
                },
                "options": [
                    {
                        "en": "comparison",
                        "hi": "तुलना"
                    },
                    {
                        "en": "forecasting",
                        "hi": "पूर्वानुमान"
                    },
                    {
                        "en": "hypothesis testing only",
                        "hi": "केवल परिकल्पना परीक्षण"
                    },
                    {
                        "en": "printing",
                        "hi": "छपाई"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "A common summary measure makes areas comparable.",
                    "hi": "एक समान सार-माप क्षेत्रों को तुलनीय बनाता है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Area A: lowest ₹490, highest ₹510. Area B: lowest ₹340, highest ₹660. Both averages are ₹500. Which area has the poorest child?",
                    "hi": "क्षेत्र A: न्यूनतम ₹490, अधिकतम ₹510। क्षेत्र B: न्यूनतम ₹340, अधिकतम ₹660। दोनों का औसत ₹500। सबसे कम जेब-खर्ची वाला बच्चा किस क्षेत्र में है?"
                },
                "options": [
                    {
                        "en": "Area B",
                        "hi": "क्षेत्र B"
                    },
                    {
                        "en": "Area A",
                        "hi": "क्षेत्र A"
                    },
                    {
                        "en": "Both the same",
                        "hi": "दोनों में समान"
                    },
                    {
                        "en": "Cannot be known from any data",
                        "hi": "किसी आँकड़े से ज्ञात नहीं हो सकता"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "₹340 is lower than ₹490.",
                    "hi": "₹340, ₹490 से कम है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "understand",
                "question": {
                    "en": "The lab's ten values in each area always average exactly the figure you set. This shows that…",
                    "hi": "लैब में हर क्षेत्र के दस मान सदा ठीक वही औसत देते हैं जो आप तय करें। इससे पता चलता है कि…"
                },
                "options": [
                    {
                        "en": "the same average can come from many different sets of values",
                        "hi": "एक ही औसत मानों के अनेक भिन्न समूहों से आ सकता है"
                    },
                    {
                        "en": "the average fixes every value",
                        "hi": "औसत हर मान तय कर देता है"
                    },
                    {
                        "en": "spread must be zero",
                        "hi": "बिखराव शून्य होना चाहिए"
                    },
                    {
                        "en": "averages cannot be calculated",
                        "hi": "औसत की गणना नहीं हो सकती"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Many data sets share one average.",
                    "hi": "अनेक आँकड़ा-समूहों का एक ही औसत हो सकता है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "apply",
                "question": {
                    "en": "Raising every value by ₹100 changes the average by…",
                    "hi": "हर मान ₹100 बढ़ाने पर औसत बदलता है…"
                },
                "options": [
                    {
                        "en": "₹100",
                        "hi": "₹100"
                    },
                    {
                        "en": "₹10",
                        "hi": "₹10"
                    },
                    {
                        "en": "₹1,000",
                        "hi": "₹1,000"
                    },
                    {
                        "en": "nothing",
                        "hi": "कुछ नहीं"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "The average shifts by the same amount.",
                    "hi": "औसत उतना ही खिसक जाता है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "analyse",
                "question": {
                    "en": "Why do surveys report both an average and the lowest and highest values?",
                    "hi": "सर्वेक्षण औसत के साथ न्यूनतम और अधिकतम मान क्यों बताते हैं?"
                },
                "options": [
                    {
                        "en": "Together they give a fuller picture than the average alone",
                        "hi": "साथ मिलकर वे अकेले औसत से पूरी तस्वीर देते हैं"
                    },
                    {
                        "en": "Because the average is always wrong",
                        "hi": "क्योंकि औसत सदा गलत होता है"
                    },
                    {
                        "en": "To make the report longer",
                        "hi": "रिपोर्ट लंबी करने के लिए"
                    },
                    {
                        "en": "Averages cannot be reported alone by law",
                        "hi": "कानून से अकेला औसत नहीं बताया जा सकता"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Summary and extremes complement each other.",
                    "hi": "सार और चरम मान एक-दूसरे के पूरक हैं।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            },
            {
                "level": "remember",
                "question": {
                    "en": "Statistics helps economics by…",
                    "hi": "सांख्यिकी अर्थशास्त्र की मदद करती है…"
                },
                "options": [
                    {
                        "en": "turning raw data into evidence",
                        "hi": "कच्चे आँकड़ों को प्रमाण में बदलकर"
                    },
                    {
                        "en": "replacing all theory",
                        "hi": "सारे सिद्धांत को हटाकर"
                    },
                    {
                        "en": "avoiding numbers",
                        "hi": "संख्याओं से बचकर"
                    },
                    {
                        "en": "hiding trends",
                        "hi": "प्रवृत्तियाँ छिपाकर"
                    }
                ],
                "correctIndex": 0,
                "explain": {
                    "en": "Evidence comes from organised data.",
                    "hi": "प्रमाण संगठित आँकड़ों से आता है।"
                },
                "syllabusId": "XI-A-U1-STATS-ROLE"
            }
        ]
    };
}

// WPI, CPI and IIP — original questions; teacher review needed.
if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['stats-wpi-cpi-iip'] = {
        static: [
            {
                level: 'remember',
                question: { en: "Which index follows the retail prices that households pay?", hi: "कौन-सा सूचकांक परिवारों द्वारा चुकाई गई खुदरा कीमतें दिखाता है?" },
                options: [
                    { en: "CPI", hi: "CPI" },
                    { en: "WPI", hi: "WPI" },
                    { en: "IIP", hi: "IIP" },
                    { en: "None of these", hi: "इनमें से कोई नहीं" }
                ],
                correctIndex: 0,
                explain: { en: "The Consumer Price Index follows retail prices of the goods and services households buy.", hi: "उपभोक्ता कीमत सूचकांक परिवारों द्वारा खरीदी वस्तुओं और सेवाओं की खुदरा कीमतें दिखाता है।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'remember',
                question: { en: "What does the IIP measure?", hi: "IIP क्या मापता है?" },
                options: [
                    { en: "Change in the quantity of industrial output", hi: "औद्योगिक उत्पादन की मात्रा में परिवर्तन" },
                    { en: "Change in retail prices", hi: "खुदरा कीमतों में परिवर्तन" },
                    { en: "Change in factory wages", hi: "कारख़ाने की मज़दूरी में परिवर्तन" },
                    { en: "Change in wholesale prices", hi: "थोक कीमतों में परिवर्तन" }
                ],
                correctIndex: 0,
                explain: { en: "IIP covers the output of mining, manufacturing and electricity. It is a quantity index.", hi: "IIP खनन, विनिर्माण और बिजली के उत्पादन का सूचकांक है। यह मात्रा सूचकांक है।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'remember',
                question: { en: "Which index leaves out services completely?", hi: "किस सूचकांक में सेवाएँ बिल्कुल नहीं होतीं?" },
                options: [
                    { en: "WPI", hi: "WPI" },
                    { en: "CPI", hi: "CPI" },
                    { en: "Both WPI and CPI", hi: "WPI और CPI दोनों" },
                    { en: "Neither WPI nor CPI", hi: "न WPI, न CPI" }
                ],
                correctIndex: 0,
                explain: { en: "WPI covers goods in wholesale trade only.", hi: "WPI में केवल थोक व्यापार की वस्तुएँ होती हैं।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'understand',
                question: { en: "Why does each group in an index get a weight?", hi: "सूचकांक में हर समूह को भार क्यों दिया जाता है?" },
                options: [
                    { en: "To show how important the group is in that basket", hi: "यह दिखाने के लिए कि उस टोकरी में समूह कितना महत्त्वपूर्ण है" },
                    { en: "To make the index equal to 100 every year", hi: "ताकि सूचकांक हर साल 100 रहे" },
                    { en: "To convert kilograms into litres", hi: "किलोग्राम को लीटर में बदलने के लिए" },
                    { en: "To remove inflation", hi: "महँगाई हटाने के लिए" }
                ],
                correctIndex: 0,
                explain: { en: "A rise in the price of something people spend a lot on should move the index more.", hi: "जिस वस्तु पर लोग अधिक खर्च करते हैं, उसकी कीमत बढ़ने पर सूचकांक अधिक हिलना चाहिए।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'understand',
                question: { en: "A price index moves from 100 to 107. What does it mean?", hi: "कीमत सूचकांक 100 से 107 हो जाता है। इसका क्या अर्थ है?" },
                options: [
                    { en: "Prices are on average 7% higher than in the base year", hi: "कीमतें आधार वर्ष से औसतन 7% अधिक हैं" },
                    { en: "Every price rose by exactly 7%", hi: "हर कीमत ठीक 7% बढ़ी" },
                    { en: "Prices are 107% higher", hi: "कीमतें 107% अधिक हैं" },
                    { en: "Output rose by 7%", hi: "उत्पादन 7% बढ़ा" }
                ],
                correctIndex: 0,
                explain: { en: "An index is an average. Single prices may have risen more, less, or even fallen.", hi: "सूचकांक एक औसत है। अलग-अलग कीमतें अधिक, कम बढ़ी या घटी भी हो सकती हैं।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'understand',
                question: { en: "House rents rise while all other prices stay the same. What happens?", hi: "मकान का किराया बढ़ता है, बाकी सभी कीमतें समान रहती हैं। क्या होता है?" },
                options: [
                    { en: "CPI rises, WPI does not change", hi: "CPI बढ़ता है, WPI नहीं बदलता" },
                    { en: "WPI rises, CPI does not change", hi: "WPI बढ़ता है, CPI नहीं बदलता" },
                    { en: "Both rise equally", hi: "दोनों बराबर बढ़ते हैं" },
                    { en: "IIP rises", hi: "IIP बढ़ता है" }
                ],
                correctIndex: 0,
                explain: { en: "Rent is a housing service. It is in the CPI basket but not in the WPI basket.", hi: "किराया आवास सेवा है। यह CPI की टोकरी में है, WPI की टोकरी में नहीं।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'apply',
                question: { en: "Food has weight 37 in a basket of 100. Food prices rise 10% and nothing else changes. The index becomes…", hi: "100 की टोकरी में खाद्य का भार 37 है। खाद्य कीमतें 10% बढ़ती हैं और कुछ नहीं बदलता। सूचकांक हो जाता है…" },
                options: [
                    { en: "103.7", hi: "103.7" },
                    { en: "110", hi: "110" },
                    { en: "137", hi: "137" },
                    { en: "100.37", hi: "100.37" }
                ],
                correctIndex: 0,
                explain: { en: "Points added = 37 × 10 ÷ 100 = 3.7, so the index is 103.7.", hi: "जुड़े अंक = 37 × 10 ÷ 100 = 3.7, इसलिए सूचकांक 103.7 है।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'apply',
                question: { en: "Which index helps most to decide a rise in dearness allowance for workers?", hi: "श्रमिकों का महँगाई भत्ता तय करने में कौन-सा सूचकांक सबसे अधिक काम आता है?" },
                options: [
                    { en: "CPI, because it follows what families pay", hi: "CPI, क्योंकि यह वह दिखाता है जो परिवार चुकाते हैं" },
                    { en: "IIP, because it follows factories", hi: "IIP, क्योंकि यह कारख़ानों को दिखाता है" },
                    { en: "WPI, because it includes rent", hi: "WPI, क्योंकि इसमें किराया है" },
                    { en: "Any of the three", hi: "तीनों में से कोई भी" }
                ],
                correctIndex: 0,
                explain: { en: "Dearness allowance protects purchasing power, so it is linked to consumer prices.", hi: "महँगाई भत्ता क्रय-शक्ति बचाता है, इसलिए यह उपभोक्ता कीमतों से जुड़ा होता है।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'analyse',
                question: { en: "CPI inflation is 8% and WPI inflation is 3%. Which explanation fits best?", hi: "CPI महँगाई 8% और WPI महँगाई 3% है। कौन-सा कारण सबसे ठीक बैठता है?" },
                options: [
                    { en: "Food and services rose more than manufactured goods", hi: "खाद्य और सेवाएँ विनिर्मित वस्तुओं से अधिक महँगी हुईं" },
                    { en: "Manufactured goods rose more than food", hi: "विनिर्मित वस्तुएँ खाद्य से अधिक महँगी हुईं" },
                    { en: "Industrial output fell by 5%", hi: "औद्योगिक उत्पादन 5% घटा" },
                    { en: "One of the two must be wrong", hi: "दोनों में से एक ग़लत होगा" }
                ],
                correctIndex: 0,
                explain: { en: "The two baskets have different weights, so both figures can be right together.", hi: "दोनों टोकरियों के भार अलग हैं, इसलिए दोनों आँकड़े एक साथ सही हो सकते हैं।" },
                syllabusId: 'XI-A-U3-INDEX'
            },
            {
                level: 'analyse',
                question: { en: "CPI rises from 100 to 120 while IIP falls from 100 to 95. This shows…", hi: "CPI 100 से 120 और IIP 100 से 95 हो जाता है। इससे पता चलता है कि…" },
                options: [
                    { en: "prices rose while industrial output fell", hi: "कीमतें बढ़ीं जबकि औद्योगिक उत्पादन घटा" },
                    { en: "people bought 20% more goods", hi: "लोगों ने 20% अधिक वस्तुएँ खरीदीं" },
                    { en: "industry grew because prices rose", hi: "कीमतें बढ़ने से उद्योग बढ़ा" },
                    { en: "inflation was 5%", hi: "महँगाई 5% थी" }
                ],
                correctIndex: 0,
                explain: { en: "CPI speaks about prices and IIP about quantity, so they can move in opposite directions.", hi: "CPI कीमतों के बारे में बताता है और IIP मात्रा के बारे में, इसलिए दोनों विपरीत दिशा में जा सकते हैं।" },
                syllabusId: 'XI-A-U3-INDEX'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.cpi !== 'number') return null;
                    const correct = Math.round(metrics.cpi * 10) / 10;
                    const options = quizNumericOptions(correct, [2.5, -3, 6], { round: 1 });
                    return {
                        question: { en: `In this lab, CPI weights are food 37, fuel 9, manufactured goods 14, housing and services 40. Prices changed by ${state.food}%, ${state.fuel}%, ${state.goods}% and ${state.services}% in that order. What is the CPI (base = 100)?`, hi: `इस लैब में CPI के भार हैं: खाद्य 37, ईंधन 9, विनिर्मित वस्तुएँ 14, आवास व सेवाएँ 40। कीमतें इसी क्रम में ${state.food}%, ${state.fuel}%, ${state.goods}% और ${state.services}% बदलीं। CPI (आधार = 100) कितना है?` },
                        options,
                        correctIndex: 0,
                        explain: { en: `100 + (37 × ${state.food} + 9 × ${state.fuel} + 14 × ${state.goods} + 40 × ${state.services}) ÷ 100 = ${correct}.`, hi: `100 + (37 × ${state.food} + 9 × ${state.fuel} + 14 × ${state.goods} + 40 × ${state.services}) ÷ 100 = ${correct}।` },
                        syllabusId: 'XI-A-U3-INDEX'
                    };
                }
            }
        ]
    };
}

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['stats-central-tendency-grouped'] = {
        static: [
            {
                level: 'remember',
                question: { en: 'In a continuous series, the value used to represent a class when finding the mean is its…', hi: 'सतत श्रेणी में माध्य निकालते समय किसी वर्ग को किस मान से दर्शाते हैं?' },
                options: [
                    { en: 'Mid-value', hi: 'मध्य-मान' },
                    { en: 'Lower limit', hi: 'निचली सीमा' },
                    { en: 'Upper limit', hi: 'ऊपरी सीमा' },
                    { en: 'Frequency', hi: 'आवृत्ति' }
                ],
                correctIndex: 0,
                explain: { en: 'Mid-value = (lower limit + upper limit) ÷ 2.', hi: 'मध्य-मान = (निचली सीमा + ऊपरी सीमा) ÷ 2।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'remember',
                question: { en: 'In the median formula, cf stands for the cumulative frequency of the…', hi: 'माध्यिका सूत्र में cf किस वर्ग की संचयी आवृत्ति है?' },
                options: [
                    { en: 'class before the median class', hi: 'माध्यिका वर्ग से पहले वाले वर्ग की' },
                    { en: 'median class', hi: 'माध्यिका वर्ग की' },
                    { en: 'class after the median class', hi: 'माध्यिका वर्ग के बाद वाले वर्ग की' },
                    { en: 'last class', hi: 'अंतिम वर्ग की' }
                ],
                correctIndex: 0,
                explain: { en: 'cf counts the values that lie before the median class.', hi: 'cf माध्यिका वर्ग से पहले के मानों की गिनती है।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'understand',
                question: { en: 'The direct, assumed mean and step deviation methods give…', hi: 'प्रत्यक्ष, कल्पित माध्य और पद-विचलन विधियाँ देती हैं…' },
                options: [
                    { en: 'the same mean', hi: 'एक ही माध्य' },
                    { en: 'three different means', hi: 'तीन अलग माध्य' },
                    { en: 'the mean, median and mode', hi: 'माध्य, माध्यिका और बहुलक' },
                    { en: 'the same mean only if A is zero', hi: 'एक ही माध्य केवल जब A शून्य हो' }
                ],
                correctIndex: 0,
                explain: { en: 'The other two methods only make the arithmetic shorter.', hi: 'बाकी दो विधियाँ केवल गणना छोटी करती हैं।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'understand',
                question: { en: 'Why is the mean of a continuous series only an estimate?', hi: 'सतत श्रेणी का माध्य केवल अनुमान क्यों है?' },
                options: [
                    { en: 'Each value is replaced by its class mid-value', hi: 'हर मान की जगह उसके वर्ग का मध्य-मान लिया जाता है' },
                    { en: 'Frequencies are not counted', hi: 'आवृत्तियाँ गिनी नहीं जातीं' },
                    { en: 'The highest class is left out', hi: 'सबसे ऊँचा वर्ग छोड़ दिया जाता है' },
                    { en: 'The median is used in place of the mean', hi: 'माध्य की जगह माध्यिका ली जाती है' }
                ],
                correctIndex: 0,
                explain: { en: 'The original values inside a class are not known.', hi: 'वर्ग के भीतर के मूल मान ज्ञात नहीं होते।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'apply',
                question: { en: 'Classes 0–10, 10–20, 20–30 have frequencies 2, 6, 2. The mean is…', hi: 'वर्ग 0–10, 10–20, 20–30 की आवृत्तियाँ 2, 6, 2 हैं। माध्य है…' },
                options: [
                    { en: '15', hi: '15' },
                    { en: '10', hi: '10' },
                    { en: '20', hi: '20' },
                    { en: '16', hi: '16' }
                ],
                correctIndex: 0,
                explain: { en: 'Σfm = 2×5 + 6×15 + 2×25 = 150; N = 10; mean = 15.', hi: 'Σfm = 2×5 + 6×15 + 2×25 = 150; N = 10; माध्य = 15।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'apply',
                question: { en: 'Median class 20–30, N = 50, cf = 13, f = 15. The median is…', hi: 'माध्यिका वर्ग 20–30, N = 50, cf = 13, f = 15। माध्यिका है…' },
                options: [
                    { en: '28', hi: '28' },
                    { en: '25', hi: '25' },
                    { en: '22', hi: '22' },
                    { en: '30', hi: '30' }
                ],
                correctIndex: 0,
                explain: { en: '20 + ((25 − 13) ÷ 15) × 10 = 28.', hi: '20 + ((25 − 13) ÷ 15) × 10 = 28।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'apply',
                question: { en: 'Modal class 30–40 with f₁ = 20, f₀ = 12, f₂ = 8. The mode is…', hi: 'बहुलक वर्ग 30–40, f₁ = 20, f₀ = 12, f₂ = 8। बहुलक है…' },
                options: [
                    { en: '34', hi: '34' },
                    { en: '36', hi: '36' },
                    { en: '35', hi: '35' },
                    { en: '38', hi: '38' }
                ],
                correctIndex: 0,
                explain: { en: '30 + ((20 − 12) ÷ (40 − 12 − 8)) × 10 = 34.', hi: '30 + ((20 − 12) ÷ (40 − 12 − 8)) × 10 = 34।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            },
            {
                level: 'analyse',
                question: { en: 'The open top class of an income table is given a much higher upper limit. Which measure changes?', hi: 'आय तालिका के सबसे ऊँचे वर्ग की ऊपरी सीमा बहुत बढ़ा दी गई (मध्य वर्ग वही)। कौन-सा माप बदलता है?' },
                options: [
                    { en: 'Mean, but not the median', hi: 'माध्य, पर माध्यिका नहीं' },
                    { en: 'Median, but not the mean', hi: 'माध्यिका, पर माध्य नहीं' },
                    { en: 'Neither of them', hi: 'दोनों में से कोई नहीं' },
                    { en: 'Both by the same amount', hi: 'दोनों बराबर मात्रा में' }
                ],
                correctIndex: 0,
                explain: { en: 'The mean uses the top mid-value; the median uses only the median class.', hi: 'माध्य ऊपरी वर्ग के मध्य-मान का उपयोग करता है; माध्यिका केवल माध्यिका वर्ग का।' },
                syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
            }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.median !== 'number') return null;
                    const r = x => String(Math.round(x * 100) / 100);
                    const m = metrics.median;
                    return {
                        question: { en: 'For the table on screen, what is the median wage (₹)?', hi: 'स्क्रीन की तालिका के लिए माध्यिका मज़दूरी (₹) क्या है?' },
                        options: [r(m), r(m + 25), r(m - 25), r(m + 50)].map(v => ({ en: v, hi: v })),
                        correctIndex: 0,
                        explain: { en: 'Find the class where cumulative frequency first reaches N/2, then use L + ((N/2 − cf) / f) × h.', hi: 'वह वर्ग खोजें जहाँ संचयी आवृत्ति पहली बार N/2 तक पहुँचे, फिर L + ((N/2 − cf) / f) × h लगाएँ।' },
                        syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
                    };
                }
            }
        ]
    };
}

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['stats-weighted-mean'] = {
        static: [
            { level: 'remember', question: { en: 'The weighted mean is calculated as…', hi: 'भारित माध्य निकाला जाता है…' }, options: [{ en: 'Σwx ÷ Σw', hi: 'Σwx ÷ Σw' }, { en: 'Σx ÷ n', hi: 'Σx ÷ n' }, { en: 'Σwx ÷ n', hi: 'Σwx ÷ n' }, { en: 'Σw ÷ Σx', hi: 'Σw ÷ Σx' }], correctIndex: 0, explain: { en: 'Divide by the total weight.', hi: 'कुल भार से भाग दें।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'remember', question: { en: "A weight in a weighted mean shows the item's…", hi: 'भारित माध्य में भार किसी मद का क्या बताता है?' }, options: [{ en: 'relative importance', hi: 'सापेक्ष महत्त्व' }, { en: 'price', hi: 'कीमत' }, { en: 'rank in the list', hi: 'सूची में क्रम' }, { en: 'unit of measure', hi: 'माप की इकाई' }], correctIndex: 0, explain: { en: 'More important items get larger weights.', hi: 'अधिक महत्त्वपूर्ण मद को अधिक भार मिलता है।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'understand', question: { en: 'When all weights are equal, the weighted mean is…', hi: 'सभी भार बराबर हों तो भारित माध्य होता है…' }, options: [{ en: 'equal to the simple mean', hi: 'साधारण माध्य के बराबर' }, { en: 'always higher than the simple mean', hi: 'हमेशा साधारण माध्य से अधिक' }, { en: 'zero', hi: 'शून्य' }, { en: 'equal to the largest value', hi: 'सबसे बड़े मान के बराबर' }], correctIndex: 0, explain: { en: 'The common weight cancels.', hi: 'समान भार कट जाता है।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'understand', question: { en: 'Every weight is doubled. The weighted mean…', hi: 'हर भार दुगना कर दिया गया। भारित माध्य…' }, options: [{ en: 'does not change', hi: 'नहीं बदलता' }, { en: 'doubles', hi: 'दुगना होता है' }, { en: 'halves', hi: 'आधा होता है' }, { en: 'becomes the simple mean', hi: 'साधारण माध्य बन जाता है' }], correctIndex: 0, explain: { en: 'Σwx and Σw both double.', hi: 'Σwx और Σw दोनों दुगने होते हैं।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'apply', question: { en: 'Values 10 and 20 have weights 3 and 1. The weighted mean is…', hi: 'मान 10 और 20 के भार 3 और 1 हैं। भारित माध्य है…' }, options: [{ en: '12.5', hi: '12.5' }, { en: '15', hi: '15' }, { en: '17.5', hi: '17.5' }, { en: '10', hi: '10' }], correctIndex: 0, explain: { en: '(3×10 + 1×20) ÷ 4 = 12.5.', hi: '(3×10 + 1×20) ÷ 4 = 12.5।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'apply', question: { en: 'Marks 80 (weight 2) and 50 (weight 1). The weighted mean is…', hi: 'अंक 80 (भार 2) और 50 (भार 1)। भारित माध्य है…' }, options: [{ en: '70', hi: '70' }, { en: '65', hi: '65' }, { en: '60', hi: '60' }, { en: '75', hi: '75' }], correctIndex: 0, explain: { en: '(160 + 50) ÷ 3 = 70.', hi: '(160 + 50) ÷ 3 = 70।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'analyse', question: { en: 'Food has a large weight and its price rose the most. The weighted mean compared with the simple mean is likely to be…', hi: 'खाद्य का भार बड़ा है और उसकी कीमत सबसे अधिक बढ़ी। साधारण माध्य की तुलना में भारित माध्य संभवतः होगा…' }, options: [{ en: 'higher', hi: 'अधिक' }, { en: 'lower', hi: 'कम' }, { en: 'zero', hi: 'शून्य' }, { en: 'unaffected by the weights', hi: 'भार से अप्रभावित' }], correctIndex: 0, explain: { en: 'A large weight on a large rise pulls the average up.', hi: 'बड़ी वृद्धि पर बड़ा भार औसत को ऊपर खींचता है।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' },
            { level: 'analyse', question: { en: 'Why does a price index give weights to items?', hi: 'कीमत सूचकांक मदों को भार क्यों देता है?' }, options: [{ en: 'Households spend different shares on different items', hi: 'परिवार अलग-अलग मदों पर अलग हिस्सा खर्च करते हैं' }, { en: 'All prices change equally', hi: 'सभी कीमतें बराबर बदलती हैं' }, { en: 'To avoid collecting prices', hi: 'कीमतें इकट्ठी करने से बचने के लिए' }, { en: 'To make the index equal to 100', hi: 'सूचकांक को 100 के बराबर करने के लिए' }], correctIndex: 0, explain: { en: 'Weights reflect importance in the budget.', hi: 'भार बजट में महत्त्व दिखाते हैं।' }, syllabusId: 'XI-A-U3-CENTRAL-TENDENCY' }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.weighted !== 'number') return null;
                    const r = v => String(Math.round(v * 100) / 100), m = metrics.weighted;
                    return {
                        question: { en: 'For the table on screen, what is the weighted mean?', hi: 'स्क्रीन की तालिका के लिए भारित माध्य क्या है?' },
                        options: [r(m), r(m + 1.5), r(m - 1.5), r(m + 3)].map(v => ({ en: v, hi: v })),
                        correctIndex: 0,
                        explain: { en: 'Σwx ÷ Σw.', hi: 'Σwx ÷ Σw।' },
                        syllabusId: 'XI-A-U3-CENTRAL-TENDENCY'
                    };
                }
            }
        ]
    };
}

if (typeof QUIZ_BANK !== 'undefined') {
    QUIZ_BANK['stats-time-series'] = {
        static: [
            { level: 'remember', question: { en: 'In a time-series graph, time is shown on the…', hi: 'काल-श्रेणी आलेख में समय किस पर दिखाते हैं?' }, options: [{ en: 'X-axis', hi: 'X-अक्ष' }, { en: 'Y-axis', hi: 'Y-अक्ष' }, { en: 'legend', hi: 'संकेत-सूची' }, { en: 'title only', hi: 'केवल शीर्षक' }], correctIndex: 0, explain: { en: 'Time goes on the X-axis.', hi: 'समय X-अक्ष पर होता है।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'remember', question: { en: 'Another name for a time-series graph is…', hi: 'काल-श्रेणी आलेख का दूसरा नाम है…' }, options: [{ en: 'arithmetic line graph', hi: 'अंकगणितीय रेखा आलेख' }, { en: 'histogram', hi: 'आयतचित्र' }, { en: 'pie diagram', hi: 'वृत्त आरेख' }, { en: 'ogive', hi: 'तोरण' }], correctIndex: 0, explain: { en: 'It joins values plotted against time.', hi: 'यह समय के सापेक्ष मानों को जोड़ता है।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'understand', question: { en: 'A time-series graph is most useful for showing…', hi: 'काल-श्रेणी आलेख सबसे अधिक क्या दिखाने में उपयोगी है?' }, options: [{ en: 'the trend over time', hi: 'समय के साथ प्रवृत्ति' }, { en: 'shares of a total at one date', hi: 'एक तारीख पर कुल के हिस्से' }, { en: 'class frequencies', hi: 'वर्ग आवृत्तियाँ' }, { en: 'the method of sampling', hi: 'प्रतिचयन विधि' }], correctIndex: 0, explain: { en: 'The line shows how the value moves.', hi: 'रेखा दिखाती है कि मान कैसे बदलता है।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'understand', question: { en: 'The import line lies above the export line. The gap between them is a…', hi: 'आयात रेखा निर्यात रेखा से ऊपर है। उनके बीच का अंतर है…' }, options: [{ en: 'trade deficit', hi: 'व्यापार घाटा' }, { en: 'trade surplus', hi: 'व्यापार अधिशेष' }, { en: 'budget surplus', hi: 'बजट अधिशेष' }, { en: 'price index', hi: 'कीमत सूचकांक' }], correctIndex: 0, explain: { en: 'Imports exceed exports.', hi: 'आयात निर्यात से अधिक है।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'apply', question: { en: 'Exports rise from 100 to 125. The percentage change is…', hi: 'निर्यात 100 से 125 हुआ। प्रतिशत परिवर्तन है…' }, options: [{ en: '25%', hi: '25%' }, { en: '20%', hi: '20%' }, { en: '125%', hi: '125%' }, { en: '15%', hi: '15%' }], correctIndex: 0, explain: { en: '(125 − 100) ÷ 100 × 100 = 25%.', hi: '(125 − 100) ÷ 100 × 100 = 25%।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'apply', question: { en: 'Exports 150 and imports 195. The trade balance is…', hi: 'निर्यात 150, आयात 195। व्यापार शेष है…' }, options: [{ en: '−45', hi: '−45' }, { en: '45', hi: '45' }, { en: '345', hi: '345' }, { en: '0', hi: '0' }], correctIndex: 0, explain: { en: 'Exports − Imports = 150 − 195 = −45.', hi: 'निर्यात − आयात = 150 − 195 = −45।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'analyse', question: { en: 'Both lines rise but the gap widens. This means…', hi: 'दोनों रेखाएँ ऊपर जाती हैं पर अंतर बढ़ता है। इसका अर्थ है…' }, options: [{ en: 'the deficit or surplus is growing', hi: 'घाटा या अधिशेष बढ़ रहा है' }, { en: 'trade is falling', hi: 'व्यापार घट रहा है' }, { en: 'exports are zero', hi: 'निर्यात शून्य है' }, { en: 'the balance is unchanged', hi: 'शेष अपरिवर्तित है' }], correctIndex: 0, explain: { en: 'The gap is the trade balance.', hi: 'अंतर ही व्यापार शेष है।' }, syllabusId: 'XI-A-U2-PRESENT' },
            { level: 'analyse', question: { en: 'Which data should not be drawn as a time-series graph?', hi: 'किन आँकड़ों का काल-श्रेणी आलेख नहीं बनाना चाहिए?' }, options: [{ en: 'Spending of one family on five items this month', hi: 'इस महीने एक परिवार का पाँच मदों पर खर्च' }, { en: 'Yearly exports for ten years', hi: 'दस वर्षों का वार्षिक निर्यात' }, { en: 'Monthly price of rice', hi: 'चावल का मासिक भाव' }, { en: 'Population in each Census', hi: 'हर जनगणना की जनसंख्या' }], correctIndex: 0, explain: { en: 'There is no time order; use a bar or pie diagram.', hi: 'इसमें समय-क्रम नहीं; दंड या वृत्त आरेख लें।' }, syllabusId: 'XI-A-U2-PRESENT' }
        ],
        applyTemplates: [
            {
                level: 'apply',
                build(state, metrics) {
                    if (!metrics || typeof metrics.balance !== 'number') return null;
                    const r = v => String(Math.round(v * 100) / 100), b = metrics.balance;
                    return {
                        question: { en: 'For the table on screen, what is the trade balance in the last year?', hi: 'स्क्रीन की तालिका में अंतिम वर्ष का व्यापार शेष क्या है?' },
                        options: [r(b), r(b + 25), r(b - 25), r(b + 60)].map(v => ({ en: v, hi: v })),
                        correctIndex: 0,
                        explain: { en: 'Exports − Imports.', hi: 'निर्यात − आयात।' },
                        syllabusId: 'XI-A-U2-PRESENT'
                    };
                }
            }
        ]
    };
}
