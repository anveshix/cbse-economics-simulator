// The rules of the two-sector circular flow. Run with bun (via
// tools/tinycharts/make.js) to write circular-flow.json. The numbers are the
// Circular Flow simulation's (macro-gdp in js/simulations.js), 2-Sector:
// Consumption Rs 90B; with the Financial Market on, Savings = Investment
// Rs 30B, so Factor Payments Y = C + S = Rs 120B; without it Y = C = Rs 90B.
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
export const C = 90, S_ON = 30;
const EPS = 1e-9;

// the flows of each economy: no banks (Y = C), or banks (Y = C + S, I = S)
const economy = banks => { const S = banks ? S_ON : 0; return { banks, C, S, I: S, Y: C + S, m: 0 }; };

export const result = check({
  mmd: HERE + 'circular-flow.mmd',
  init: economy(false),
  guard: { 'banks on': v => v.banks },
  effect: {
    'change banks': v => economy(!v.banks),
    'start the flow': v => ({ ...v, m: v.C + v.S }),
    // the money that moves on: with banks, the saved part (via the bank);
    // without, everything households earned (all of it is spent)
    spend: v => ({ ...v, m: v.banks ? v.S : v.C }),
    'lend for investment': v => ({ ...v, m: v.C + v.I }),
    'take the sales': v => v,
    'hire factors': v => v,
    'pay incomes': v => v,
    stop: v => ({ ...v, m: 0 }),
  },
  rules: [
    {
      rule: 'Money in equals money out at every stop',
      says: 'Households, the goods market, firms and the factor market each pass on all the money they receive, so the same Y goes round; the banks pass on exactly what is saved, I = S.',
      holds: s => s.at === 'economy' || (s.at === 'bank' ? Math.abs(s.m - s.S) < EPS && Math.abs(s.S - s.I) < EPS : Math.abs(s.m - s.Y) < EPS),
    },
    {
      rule: 'Without banks Y = C; with banks Y = C + S = C + I',
      says: 'With no leakage households spend all they earn. With banks they spend C and save S, and the banks lend S to firms as investment, so spending at the market is still Y.',
      holds: s => (s.banks ? Math.abs(s.Y - s.C - s.S) < EPS && Math.abs(s.Y - s.C - s.I) < EPS : s.S === 0 && s.I === 0 && Math.abs(s.Y - s.C) < EPS),
    },
  ],
  mutants: { 'banks on': true },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'circular-flow.json', result);
