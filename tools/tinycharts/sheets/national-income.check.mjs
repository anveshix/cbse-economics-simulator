// The rules of national income by three methods. Run with bun (via
// tools/tinycharts/make.js) to write national-income.json. The numbers are the
// default rows of the National Income Data Lab (macro-national-income-methods
// in js/simulations_macro_datalab.js): a farmer, a flour mill and a bakery.
// "Pay the mill workers more" is the lab's practice task: the mill's wages go
// from 25 to 45, so its profit, the residual, falls from 25 to 5.
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
export const FIRMS = [
  { id: 'farmer', output: 100, ic: 0, wages: 20, rent: 10, interest: 5 },
  { id: 'mill', output: 160, ic: 100, wages: 25, rent: 5, interest: 5 },
  { id: 'bakery', output: 260, ic: 160, wages: 40, rent: 10, interest: 10 },
];
export const MORE = 20, N = 10;
const INCOMES = ['wages', 'rent', 'interest', 'profit'];

// each firm's numbers, with the mill's raise if it is on; profit is the residual
export const firmsOf = v => FIRMS.map(f => {
  const g = { ...f, wages: f.wages + (v.more && f.id === 'mill' ? MORE : 0) };
  return { ...g, va: g.output - g.ic, profit: g.output - g.ic - g.wages - g.rent - g.interest };
});
// rupee k of N is the one at (k + 0.5) / N of the way down every sale
export const pick = v => {
  const fs = firmsOf(v), total = fs.reduce((a, f) => a + f.output, 0);
  let p = (v.k + 0.5) / N * total;
  for (const f of fs) {
    if (p >= f.output) { p -= f.output; continue; }
    if (p < f.ic) return { firm: f.id, bought: true };
    let q = p - f.ic;
    for (const inc of INCOMES) { if (q < f[inc]) return { firm: f.id, bought: false, income: inc }; q -= f[inc]; }
  }
  throw new Error('no band');
};
const sum = (fs, key) => fs.reduce((a, f) => a + f[key], 0);

export const result = check({
  mmd: HERE + 'national-income.mmd',
  init: { k: 7, more: false },
  guard: {
    'from the farmer': v => pick(v).firm === 'farmer',
    'from the mill': v => pick(v).firm === 'mill',
    'bought from the farmer': v => pick(v).bought,
    'bought from the mill': v => pick(v).bought,
    'as wages': v => pick(v).income === 'wages',
    'as rent': v => pick(v).income === 'rent',
    'as interest': v => pick(v).income === 'interest',
  },
  effect: {
    'next rupee': v => ({ ...v, k: (v.k + 3) % N }),
    'pay the mill workers more': v => ({ ...v, more: !v.more }),
  },
  rules: [
    {
      rule: 'Three methods, one total',
      says: 'Value added (sales minus what was bought from other firms), incomes (wages, rent, interest, profit) and final spending on bread all come to 260. Adding up every sale gives 520: that counts the wheat and flour twice.',
      holds: s => {
        const fs = firmsOf(s), va = sum(fs, 'va');
        return va === sum(fs, 'output') - sum(fs, 'ic') && va === INCOMES.reduce((a, i) => a + sum(fs, i), 0) && va === FIRMS[2].output && sum(fs, 'output') === 520;
      },
    },
    {
      rule: 'Profit is what is left',
      says: 'A firm pays wages, rent and interest out of its value added; profit is the rest. A raise for the mill workers takes from its profit, not from the total.',
      holds: s => firmsOf(s).every(f => f.profit >= 0 && f.profit === f.va - f.wages - f.rent - f.interest),
    },
    {
      rule: 'Bought-in goods are not counted again',
      says: 'A rupee the mill or the bakery paid for wheat or flour goes to "bought from other firms" and stops there. It never becomes an income or a second sale of bread.',
      holds: s => (s.at === 'bought' ? pick(s).bought : !['wages', 'rent', 'interest', 'profit', 'bread', 'vaFarmer', 'vaMill', 'vaBakery'].includes(s.at) || !pick(s).bought),
    },
    {
      rule: 'Each rupee keeps to its band',
      says: 'A rupee goes to the firm, and then the income, whose band it is in, and nowhere else.',
      holds: s => (['farmer', 'mill', 'bakery'].includes(s.at) ? pick(s).firm === s.at : !INCOMES.includes(s.at) || pick(s).income === s.at)
        && (!s.at.startsWith('va') || pick(s).firm === s.at.slice(2).toLowerCase()),
    },
  ],
  mutants: { 'from the farmer': true, 'from the mill': true, 'bought from the farmer': true, 'bought from the mill': true, 'as wages': true, 'as rent': true, 'as interest': true },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'national-income.json', result);
