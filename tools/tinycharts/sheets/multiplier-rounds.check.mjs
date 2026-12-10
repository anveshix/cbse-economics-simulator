// The multiplier's rules. Run with bun (via tools/tinycharts/make.js) to
// write multiplier-rounds.json. The numbers are the same as the Investment
// Multiplier simulation (macro-multiplier in js/simulations.js): new
// investment of 20 (in ₹B), MPC 0.8 (k = 5) or 0.6 (k = 2.5, the app's start).
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
export const DI = 20, MIN = 1, MPCS = [0.8, 0.6];
const EPS = 1e-9;

const fresh = c => ({ c, r: 0, inc: 0, Y: 0, S: 0, C: 0, done: false });
// The rounds still to come, added up in one go: a geometric series.
// Called at the shops, when this round is spent and saved in full.
const finalize = v => {
  const nx = v.c * v.inc;
  return { ...v, Y: v.Y + nx / (1 - v.c), S: v.S + nx, C: v.C + v.c * nx / (1 - v.c), inc: 0, done: true };
};
// Income earned but not yet split into spending and saving, by station.
// At the bank this round's saving is in, its spending not yet; so saving is
// always (1 - MPC) of all income earned, except at the income station.
const unsplit = s => ({ income: s.inc, save: s.c * s.inc }[s.at] || 0);

export const result = check({
  mmd: HERE + 'multiplier-rounds.mmd',
  init: fresh(MPCS[0]),
  guard: { 'next round at least 1B': v => !v.done },
  effect: {
    'change MPC': v => fresh(v.c === MPCS[0] ? MPCS[1] : MPCS[0]),
    'place the order': v => ({ ...fresh(v.c), r: 1, inc: DI }),
    'pay out': v => ({ ...v, Y: v.Y + v.inc }),
    'save a part': v => ({ ...v, S: v.S + (1 - v.c) * v.inc }),
    'spend the rest': v => ({ ...v, C: v.C + v.c * v.inc }),
    'next round': v => (v.c * v.inc < MIN ? finalize(v) : { ...v, r: v.r + 1, inc: v.c * v.inc }),
    'add up the rest': v => finalize(v),
    'start again': v => fresh(v.c),
  },
  rules: [
    {
      rule: 'Every rupee earned is spent or saved',
      says: 'Of each round of income, the MPC share is spent and the rest is saved. Spending plus saving always adds up to the income earned.',
      holds: s => Math.abs(s.Y - s.S - s.C - unsplit(s)) < EPS && Math.abs(s.S - (1 - s.c) * (s.at === 'income' ? s.Y - s.inc : s.Y)) < EPS,
    },
    {
      rule: 'Only rounds of 1B or more go round',
      says: 'A round under 1B is not walked one by one. It and every later round are added up in one go.',
      holds: s => s.at !== 'produce' || s.inc >= MIN,
    },
    {
      rule: 'At the new equilibrium, income rises k times and saving matches investment',
      says: 'Income rises by k = 1 / (1 - MPC) times the new investment, and new saving equals the new investment of 20.',
      holds: s => s.at !== 'settled' || (Math.abs(s.Y - DI / (1 - s.c)) < 1e-6 && Math.abs(s.S - DI) < 1e-6),
    },
  ],
  mutants: { 'next round at least 1B': true },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'multiplier-rounds.json', result);
