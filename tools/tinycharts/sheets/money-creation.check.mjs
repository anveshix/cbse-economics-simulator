// The rules of credit creation. Run with bun (via tools/tinycharts/make.js)
// to write money-creation.json. The numbers are the same as the Credit /
// Money Creation simulation (macro-money-creation in js/simulations_extended.js):
// a first deposit of Rs 5,000 and a Legal Reserve Ratio of 20% (the app's
// start; money multiplier 1/LRR = 5) or 10% (multiplier 10).
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
export const D0 = 5000, MIN = 1000, LRRS = [0.2, 0.1];
const EPS = 1e-6;

const fresh = r => ({ r, n: 0, amt: 0, D: 0, Res: 0, L: 0, done: false });
// The deposits still to come, added up in one go: a geometric series.
// Called at the shop, when this round's loan has been spent.
const finalize = v => {
  const nx = (1 - v.r) * v.amt;
  return { ...v, D: v.D + nx / v.r, Res: v.Res + nx, L: v.L + (1 - v.r) * nx / v.r, amt: 0, done: true };
};
// A deposit taken in but not yet split into reserve and loan, by station.
// At the reserve this round's reserve is kept, its loan not yet made.
const unsplit = s => ({ bank: s.amt, reserve: (1 - s.r) * s.amt }[s.at] || 0);

export const result = check({
  mmd: HERE + 'money-creation.mmd',
  init: fresh(LRRS[0]),
  guard: { 'next deposit at least 1000': v => !v.done },
  effect: {
    'change LRR': v => fresh(v.r === LRRS[0] ? LRRS[1] : LRRS[0]),
    'deposit the cash': v => ({ ...fresh(v.r), n: 1, amt: D0, D: D0 }),
    'keep the reserve': v => ({ ...v, Res: v.Res + v.r * v.amt }),
    'lend the rest': v => ({ ...v, L: v.L + (1 - v.r) * v.amt }),
    'spend the loan': v => v,
    'bank the sales': v => ((1 - v.r) * v.amt < MIN ? finalize(v) : { ...v, n: v.n + 1, amt: (1 - v.r) * v.amt, D: v.D + (1 - v.r) * v.amt }),
    'add up the rest': v => finalize(v),
    'start again': v => fresh(v.r),
  },
  rules: [
    {
      rule: 'Every deposit is kept in reserve or lent',
      says: 'Of each deposit, the LRR share is kept in reserve and the rest is lent. Reserves plus loans always add up to the deposits taken in.',
      holds: s => Math.abs(s.D - s.Res - s.L - unsplit(s)) < EPS && Math.abs(s.Res - s.r * (s.at === 'bank' ? s.D - s.amt : s.D)) < EPS,
    },
    {
      rule: 'Only deposits of 1000 or more go round',
      says: 'A deposit under 1000 is not walked one by one. It and every later deposit are added up in one go.',
      holds: s => s.at !== 'bank' || s.amt >= MIN,
    },
    {
      rule: 'In the end, deposits are 1/LRR times the first one and reserves equal it',
      says: 'Deposits rise to the first deposit times the money multiplier 1 / LRR, reserves add up to the first deposit of 5000, and the rest is new credit.',
      holds: s => s.at !== 'settled' || (Math.abs(s.D - D0 / s.r) < EPS && Math.abs(s.Res - D0) < EPS && Math.abs(s.L - (D0 / s.r - D0)) < EPS),
    },
  ],
  mutants: { 'next deposit at least 1000': true },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'money-creation.json', result);
