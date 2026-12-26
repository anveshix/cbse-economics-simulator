// The circular flow of income, two sectors (Class XII Macro, Unit 1, XII-A-U1-CIRCULAR-FLOW).
// Money goes round clockwise: households → goods market → firms → factor market → households.
// With banks, households save a part and banks lend it to firms as investment, so spending
// still equals income. Original EconSim Pro code. Same numbers as macro-gdp (2-Sector).
const C = 90, S_ON = 30;

// ---- model (pure; tools/test-explainers.js runs it against the simulator)
const economy = banks => { const S = banks ? S_ON : 0; return { banks: !!banks, C, S, I: S, Y: C + S, m: 0, at: '' }; };
const fresh = banks => economy(banks);
const EFFECT = {
  'start the flow': v => ({ ...v, m: v.C + v.S, at: 'households' }),
  spend: v => ({ ...v, m: v.banks ? v.S : v.C, at: v.banks ? 'banks' : 'goods' }),
  'lend for investment': v => ({ ...v, m: v.C + v.I, at: 'goods' }),
  'take the sales': v => ({ ...v, m: v.C + v.I, at: 'firms' }),
  'hire factors': v => ({ ...v, m: v.Y, at: 'factors' }),
  'pay incomes': v => ({ ...v, m: v.Y, at: 'households', rounds: (v.rounds || 0) + 1 }),
  'change banks': v => economy(!v.banks),
};

// ---- view
const rb = x => `Rs ${Math.round(x)}B`;
const VIEW = {
  title: 'The circular flow of income', titleHi: 'आय का चक्रीय प्रवाह',
  intro: { en: 'Money goes round clockwise. Goods and factor services go the other way.', hi: 'पैसा घड़ी की दिशा में घूमता है; वस्तुएँ और साधन सेवाएँ उल्टी दिशा में।' },
  firstLabel: 'Start the flow',
  options: { values: [false, true], label: b => (b ? 'Banks on · turn off' : 'No banks · turn on') },
  startNode: 'households',
  ring: ['households', 'goods', 'firms', 'factors'],
  nodes: {
    households: { angle: 180, label: 'Households', icon: '🏠', tint: '#f3e6c4', amount: v => (v.at === 'households' ? 'Y ' + rb(v.Y) : '') },
    goods: { angle: -90, label: 'Goods market', icon: '🛒', tint: '#ece0e4', amount: v => (v.at === 'goods' ? (v.banks ? 'C + I ' : 'C ') + rb(v.m) : '') },
    firms: { angle: 0, label: 'Firms', icon: '🏭', tint: '#e3e6ee', amount: v => (v.at === 'firms' ? rb(v.m) : '') },
    factors: { angle: 90, label: 'Factor market', icon: '👷', tint: '#dfe9cf', amount: v => (v.at === 'factors' ? rb(v.m) : '') },
    banks: { xy: [320, 280], label: 'Banks', icon: '🏦', tint: '#e3ebe6', hidden: v => !v.banks, amount: v => (v.at === 'banks' ? 'S ' + rb(v.S) : '') },
  },
  extraEdges: [
    { from: 'households', to: 'banks', hidden: v => !v.banks, on: (a, v) => v.at === 'banks' },
    { from: 'banks', to: 'goods', hidden: v => !v.banks, on: (a, v) => v.at === 'goods' && v.banks },
  ],
  edgeOn: (from, to, active) => to === active,
  nextEvent(last, v) {
    if (last == null) return 'start the flow';
    if (last === 'start the flow' || last === 'pay incomes') return 'spend';
    if (last === 'spend') return v.banks ? 'lend for investment' : 'take the sales';
    return { 'lend for investment': 'take the sales', 'take the sales': 'hire factors', 'hire factors': 'pay incomes' }[last];
  },
  nodeFor: (ev, v) => v.at,
  ended: () => false,
  say(ev, v) {
    const t = {
      'start the flow': [`Households receive income Y = ${rb(v.Y)}.`, `परिवारों को आय Y = ${rb(v.Y)}।`],
      spend: v.banks ? [`They spend C = ${rb(v.C)} and save S = ${rb(v.S)} at the banks.`, `वे C = ${rb(v.C)} ख़र्च और S = ${rb(v.S)} बचत करते हैं।`] : [`They spend all of it: C = ${rb(v.C)}.`, `पूरी आय ख़र्च: C = ${rb(v.C)}।`],
      'lend for investment': [`Banks lend the savings to firms as investment, so the goods market sees C + I = ${rb(v.m)} = Y.`, `बैंक बचत को निवेश के लिए उधार देते हैं: C + I = Y।`],
      'take the sales': [`Firms take sales of ${rb(v.m)}.`, `फ़र्मों की बिक्री ${rb(v.m)}।`],
      'hire factors': [`Firms pay ${rb(v.m)} for land, labour, capital and enterprise.`, `फ़र्में साधनों को ${rb(v.m)} देती हैं।`],
      'pay incomes': [`That ${rb(v.m)} is households' income again: rent, wages, interest and profit.`, `यही परिवारों की आय बनती है।`],
    }[ev];
    return { en: t[0], hi: t[1] };
  },
  ledger: v => [['Income Y', rb(v.Y)], ['Consumption C', rb(v.C)], ['Saving S', rb(v.S)], ['Investment I', rb(v.I)], ['Earned C + S = spent C + I', rb(v.C + v.S) + ' = ' + rb(v.C + v.I)]],
};
const SHEET = { fresh, EFFECT, VIEW };
