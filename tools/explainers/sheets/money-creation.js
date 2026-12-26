// Money creation by banks, deposit by deposit (Class XII Macro, Unit 2, XII-A-U2-CREATION).
// New cash is deposited; the bank keeps LRR of it as reserve and lends the rest; the loan is
// spent at a shop, which deposits it again. Original EconSim Pro code.
// Same numbers as the macro-money-creation simulation in js/simulations_extended.js.
const D0 = 5000, MIN = 1000, LRRS = [0.2, 0.1];

// ---- model (pure; tools/test-explainers.js runs it against the simulator)
const fresh = r => ({ r: r == null ? LRRS[0] : r, n: 0, amt: 0, D: 0, Res: 0, L: 0, done: false });
const mOf = r => 1 / r;
const depositsOf = r => { const out = []; for (let x = D0; x >= MIN; x *= 1 - r) out.push(x); return out; };
function rs(x) {
  // whole rupees with Indian digit grouping: 1,00,000
  const s = String(Math.round(x));
  if (s.length <= 3) return 'Rs ' + s;
  const last3 = s.slice(-3), rest = s.slice(0, -3);
  return 'Rs ' + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}
function closeOut(v) {
  // every later deposit at once: next, next(1 − r), ... sums to next ÷ r
  const next = (1 - v.r) * v.amt, all = next / v.r;
  return { ...v, D: v.D + all, Res: v.Res + v.r * all, L: v.L + (1 - v.r) * all, amt: 0, done: true };
}
// ph: how far the current deposit has got (0 deposited, 1 reserve kept, 2 lent)
const EFFECT = {
  'deposit the cash': v => ({ ...fresh(v.r), n: 1, amt: D0, D: D0, ph: 0 }),
  'keep the reserve': v => ({ ...v, Res: v.Res + v.r * v.amt, ph: 1 }),
  'lend the rest': v => ({ ...v, L: v.L + (1 - v.r) * v.amt, ph: 2 }),
  'spend the loan': v => v,
  'bank the sales': v => { const next = (1 - v.r) * v.amt; return next < MIN ? closeOut(v) : { ...v, n: v.n + 1, amt: next, D: v.D + next, ph: 0 }; },
  'add up the rest': v => {
    // finish this deposit's steps first, then add every later deposit in one go
    if (v.ph < 1) v = EFFECT['keep the reserve'](v);
    if (v.ph < 2) v = EFFECT['lend the rest'](v);
    return closeOut(v);
  },
};

// ---- view
const ORDER = ['keep the reserve', 'lend the rest', 'spend the loan', 'bank the sales'];
const VIEW = {
  title: 'How banks create money', titleHi: 'बैंक मुद्रा कैसे बनाते हैं',
  intro: { en: `A household deposits ${rs(D0)} of new cash in a bank. Follow the deposits.`, hi: `एक परिवार बैंक में ${rs(D0)} नक़द जमा करता है। जमाओं को देखें।` },
  firstLabel: 'Deposit the cash',
  options: { values: LRRS, label: r => `LRR ${Math.round(r * 100)}% (multiplier ${mOf(r)}) · change` },
  startNode: 'bank',
  ring: ['bank', 'reserve', 'loan', 'shop'],
  nodes: {
    bank: { angle: -90, label: 'Deposit in a bank', icon: '🏦', tint: '#e3e6ee', amount: v => (v.amt ? rs(v.amt) : '') },
    reserve: { angle: 0, label: 'Kept as reserve', icon: '🔒', tint: '#dfe9cf', amount: v => (v.n ? rs(v.Res) : '') },
    loan: { angle: 90, label: 'Lent to a borrower', icon: '🤝', tint: '#f3e6c4', amount: v => (v.n ? rs(v.L) : '') },
    shop: { angle: 180, label: 'Spent at a shop', icon: '🛒', tint: '#ece0e4' },
  },
  edgeOn: (from, to, active) => to === active,
  nextEvent: last => (last == null ? 'deposit the cash' : ORDER[(ORDER.indexOf(last) + 1) % ORDER.length]),
  nodeFor: (ev, v) => (v.done ? 'bank' : { 'deposit the cash': 'bank', 'keep the reserve': 'reserve', 'lend the rest': 'loan', 'spend the loan': 'shop', 'bank the sales': 'bank' }[ev]),
  canAddUp: v => v.n >= 1 && !v.done,
  ended: v => v.done,
  say(ev, v) {
    if (v.done) return { en: `Deposits reach ${rs(v.D)} = ${rs(D0)} × 1 ÷ LRR (${mOf(v.r)}). Reserves are ${rs(v.Res)}, all of the first deposit; loans are ${rs(v.L)}.`, hi: `कुल जमा ${rs(v.D)} = ${rs(D0)} × 1/LRR। आरक्षित ${rs(v.Res)}, ऋण ${rs(v.L)}।` };
    const t = {
      'deposit the cash': [`Deposit 1: ${rs(v.amt)} goes into a bank.`, `जमा 1: ${rs(v.amt)} बैंक में।`],
      'keep the reserve': [`The bank keeps LRR ${Math.round(v.r * 100)}% of it, ${rs(v.r * v.amt)}, as reserve.`, `बैंक ${rs(v.r * v.amt)} आरक्षित रखता है।`],
      'lend the rest': [`It lends the rest, ${rs((1 - v.r) * v.amt)}.`, `बाक़ी ${rs((1 - v.r) * v.amt)} उधार देता है।`],
      'spend the loan': [`The borrower spends the loan at a shop.`, `उधार लेने वाला दुकान पर ख़र्च करता है।`],
      'bank the sales': [`Deposit ${v.n}: the shop banks its sales of ${rs(v.amt)}.`, `जमा ${v.n}: दुकान ${rs(v.amt)} जमा करती है।`],
    }[ev];
    return { en: t[0], hi: t[1] };
  },
  ledger: v => [['Deposit', v.done ? 'all' : String(v.n || 0)], ['Total deposits', rs(v.D)], ['Reserves', rs(v.Res)], ['Loans', rs(v.L)], ['Target first deposit ÷ LRR', rs(D0 * mOf(v.r))]],
  chips: v => depositsOf(v.r).map((x, i) => ({ t: rs(x), on: v.done || i < v.n })),
};
const SHEET = { fresh, EFFECT, VIEW };
