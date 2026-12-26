// The investment multiplier, round by round (Class XII Macro, Unit 3, XII-A-U3-MULTIPLIER).
// A new factory is ordered once. Each round of spending becomes income; 1 − MPC of it is
// saved and MPC of it is spent, which is the next round. Original EconSim Pro code.
// Same numbers as the macro-multiplier simulation in js/simulations.js.
const DI = 20, MIN = 1, MPCS = [0.8, 0.6];

// ---- model (pure; tools/test-explainers.js runs it against the simulator)
const fresh = c => ({ c: c == null ? MPCS[0] : c, r: 0, inc: 0, Y: 0, S: 0, C: 0, done: false });
const kOf = c => 1 / (1 - c);
const roundsOf = c => { const out = []; for (let x = DI; x >= MIN; x *= c) out.push(x); return out; };
function closeOut(v) {
  // every round still to come, added in one go: next = c × this round, a geometric series
  const nextRound = v.c * v.inc;
  return { ...v, Y: v.Y + nextRound / (1 - v.c), S: v.S + nextRound, C: v.C + v.c * nextRound / (1 - v.c), inc: 0, done: true };
}
// ph: how far the current round has got (0 ordered, 1 paid out, 2 saved, 3 spent)
const EFFECT = {
  'place the order': v => ({ ...fresh(v.c), r: 1, inc: DI, ph: 0 }),
  'pay out': v => ({ ...v, Y: v.Y + v.inc, ph: 1 }),
  'save a part': v => ({ ...v, S: v.S + (1 - v.c) * v.inc, ph: 2 }),
  'spend the rest': v => ({ ...v, C: v.C + v.c * v.inc, ph: 3 }),
  'next round': v => (v.c * v.inc < MIN ? closeOut(v) : { ...v, r: v.r + 1, inc: v.c * v.inc, ph: 0 }),
  'add up the rest': v => {
    // finish this round's steps first, then add every later round in one go
    if (v.ph < 1) v = EFFECT['pay out'](v);
    if (v.ph < 2) v = EFFECT['save a part'](v);
    if (v.ph < 3) v = EFFECT['spend the rest'](v);
    return closeOut(v);
  },
};

// ---- view
const b = x => `Rs ${(Math.round(x * 10) / 10).toFixed(1)}B`;
const ORDER = ['pay out', 'save a part', 'spend the rest', 'next round'];
const VIEW = {
  title: 'The multiplier, round by round', titleHi: 'गुणक, एक-एक चक्र करके',
  intro: { en: `A firm orders a new factory worth Rs ${DI}B, once. Follow the money round by round.`, hi: `एक फ़र्म एक बार Rs ${DI}B की नई फ़ैक्ट्री का ऑर्डर देती है। पैसे को चक्र-दर-चक्र देखें।` },
  firstLabel: 'Place the order',
  options: { values: MPCS, label: c => `MPC ${c} (k = ${Math.round(kOf(c) * 100) / 100}) · change` },
  startNode: 'produce',
  ring: ['produce', 'income', 'save', 'spend'],
  nodes: {
    produce: { angle: -90, label: 'Firms make goods', icon: '🏭', tint: '#e3e6ee', amount: v => (v.inc ? b(v.inc) : '') },
    income: { angle: 0, label: 'Wages and profits', icon: '💰', tint: '#f3e6c4', amount: v => (v.r ? 'Y ' + b(v.Y) : '') },
    save: { angle: 90, label: 'Saved at the bank', icon: '🏦', tint: '#dfe9cf', amount: v => (v.r ? 'S ' + b(v.S) : '') },
    spend: { angle: 180, label: 'Spent at the shops', icon: '🛒', tint: '#ece0e4', amount: v => (v.r ? 'C ' + b(v.C) : '') },
  },
  edgeOn: (from, to, active) => to === active,
  nextEvent: (last, v) => (last == null ? 'place the order' : ORDER[(ORDER.indexOf(last) + 1) % ORDER.length] || 'pay out'),
  nodeFor: (ev, v) => (v.done ? 'income' : { 'place the order': 'produce', 'pay out': 'income', 'save a part': 'save', 'spend the rest': 'spend', 'next round': 'produce' }[ev]),
  canAddUp: v => v.r >= 1 && !v.done,
  ended: v => v.done,
  say(ev, v) {
    if (v.done) return { en: `Income rose by ${b(v.Y)} = k × ${b(DI)}, with k = 1 ÷ (1 − ${v.c}) = ${Math.round(kOf(v.c) * 100) / 100}. New saving ${b(v.S)} equals the new investment.`, hi: `आय ${b(v.Y)} बढ़ी = k × ${b(DI)}। नई बचत ${b(v.S)} = नया निवेश।` };
    const t = {
      'place the order': [`Round 1: the builders produce goods worth ${b(v.inc)}.`, `चक्र 1: ${b(v.inc)} का उत्पादन।`],
      'pay out': [`That ${b(v.inc)} becomes wages and profits: someone's income.`, `${b(v.inc)} किसी की आय बनती है।`],
      'save a part': [`1 − MPC = ${Math.round((1 - v.c) * 10) / 10} of it, ${b((1 - v.c) * v.inc)}, is saved. Saving leaves the loop.`, `${b((1 - v.c) * v.inc)} बचत होती है और चक्र से बाहर जाती है।`],
      'spend the rest': [`MPC = ${v.c} of it, ${b(v.c * v.inc)}, is spent at the shops.`, `${b(v.c * v.inc)} दुकानों पर ख़र्च होता है।`],
      'next round': [`Round ${v.r}: the shops' sales of ${b(v.inc)} are the next round of output.`, `चक्र ${v.r}: ${b(v.inc)} का नया उत्पादन।`],
    }[ev];
    return { en: t[0], hi: t[1] };
  },
  ledger: v => [['Round', v.done ? 'all' : String(v.r || 0)], ['Rise in income ΔY', b(v.Y)], ['Spent ΔC', b(v.C)], ['Saved ΔS', b(v.S), `investment ${b(DI)}`], ['Target k × ΔI', b(kOf(v.c) * DI)]],
  chips: v => roundsOf(v.c).map((x, i) => ({ t: b(x), on: v.done || i < v.r })),
};
const SHEET = { fresh, EFFECT, VIEW };
