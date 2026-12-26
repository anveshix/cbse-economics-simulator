// Three ways to measure national income (Class XII Macro, Unit 1, XII-A-U1-METHODS).
// A farmer, a flour mill and a bakery: all sales, value added, the incomes paid out, and
// final spending on bread give the same GDP. Original EconSim Pro code.
// Same rows as the macro-national-income-methods Data Lab (js/simulations_macro_datalab.js).
const FIRMS = [
  { id: 'farmer', firm: 'Farmer (wheat)', output: 100, ic: 0, wages: 20, rent: 10, interest: 5 },
  { id: 'mill', firm: 'Flour Mill', output: 160, ic: 100, wages: 25, rent: 5, interest: 5 },
  { id: 'bakery', firm: 'Bakery', output: 260, ic: 160, wages: 40, rent: 10, interest: 10 },
];
const MORE = 20;
const INCOMES = ['wages', 'rent', 'interest', 'profit'];

// ---- model (pure; tools/test-explainers.js runs it against the Data Lab)
const firmsOf = more => FIRMS.map(f => {
  const wages = f.wages + (more && f.id === 'mill' ? MORE : 0);
  const va = f.output - f.ic;
  return { ...f, wages, va, profit: va - wages - f.rent - f.interest };
});
const sum = (fs, k) => fs.reduce((a, f) => a + f[k], 0);
const fresh = more => ({ more: !!more, step: 0 });
const EFFECT = {
  'show the sales': v => ({ ...v, step: 1 }),
  'take out what was bought': v => ({ ...v, step: 2 }),
  'pay the incomes': v => ({ ...v, step: 3 }),
  'buy the bread': v => ({ ...v, step: 4 }),
};

// ---- view: three columns of bars drawn to scale
const r = x => `Rs ${x}`;
const VIEW = {
  title: 'Three ways to count GDP', titleHi: 'GDP गिनने के तीन तरीक़े',
  intro: { en: 'Wheat becomes flour, flour becomes bread. Count the same economy three ways.', hi: 'गेहूँ से आटा, आटे से रोटी। एक ही अर्थव्यवस्था को तीन तरह गिनें।' },
  firstLabel: 'Show the sales',
  options: { values: [false, true], label: m => (m ? 'Mill workers paid Rs 20 more · undo' : 'Pay the mill workers more') },
  startNode: '',
  nextEvent: last => ({ undefined: 'show the sales', 'show the sales': 'take out what was bought', 'take out what was bought': 'pay the incomes', 'pay the incomes': 'buy the bread' }[last]),
  nodeFor: () => '',
  ended: v => v.step >= 4,
  draw(svg, el, v) {
    svg.textContent = '';
    const fs = firmsOf(v.more), S = 1.55, base = 500, colW = 150;
    const col = (x, title, parts, show) => {
      svg.appendChild(el('svg:text', { x: x + colW / 2, y: 34, 'text-anchor': 'middle', class: 'lab', text: title }));
      if (!show) return;
      let y = base;
      parts.forEach(p => {
        const h = p.v * S; y -= h;
        svg.appendChild(el('svg:rect', { x, y, width: colW, height: h, rx: 6, class: 'bar', style: `--tint:${p.c}` }));
        if (h > 16) svg.appendChild(el('svg:text', { x: x + colW / 2, y: y + h / 2 + 5, 'text-anchor': 'middle', class: 'amt', text: `${p.t} ${p.v}` }));
      });
      svg.appendChild(el('svg:text', { x: x + colW / 2, y: y - 10, 'text-anchor': 'middle', class: 'lab', text: r(parts.reduce((a, p) => a + p.v, 0)) }));
    };
    const C = ['#e3e6ee', '#f3e6c4', '#ece0e4'];
    col(10, 'All sales', fs.map((f, i) => ({ t: f.id, v: f.output, c: C[i] })), v.step >= 1);
    col(170, 'Value added', [{ t: 'bought in', v: sum(fs, 'ic'), c: '#ddd' }, ...fs.map((f, i) => ({ t: f.id, v: f.va, c: C[i] }))].filter((p, i) => v.step >= 2 || i > 0), v.step >= 2);
    col(330, 'Incomes', INCOMES.map((k, i) => ({ t: k, v: sum(fs, k), c: ['#dfe9cf', '#e3ebe6', '#e3e6ee', '#f3e6c4'][i] })), v.step >= 3);
    col(490, 'Spent on bread', [{ t: 'bread', v: fs[2].output, c: '#ece0e4' }], v.step >= 4);
  },
  say(ev, v) {
    const fs = firmsOf(v.more), va = sum(fs, 'va');
    const t = {
      'show the sales': [`All sales add up to ${r(sum(fs, 'output'))}, but that counts wheat and flour more than once.`, `कुल बिक्री ${r(sum(fs, 'output'))}, पर गेहूँ और आटा दो बार गिने गए।`],
      'take out what was bought': [`Take out the ${r(sum(fs, 'ic'))} each firm bought from another. Value added: ${r(va)}.`, `ख़रीदा गया माल ${r(sum(fs, 'ic'))} हटाएँ। मूल्य वर्धन: ${r(va)}।`],
      'pay the incomes': [`Value added is paid out as wages ${sum(fs, 'wages')}, rent ${sum(fs, 'rent')}, interest ${sum(fs, 'interest')} and profit ${sum(fs, 'profit')}: ${r(va)}.`, `मूल्य वर्धन आय के रूप में बँटता है: ${r(va)}।`],
      'buy the bread': [`Households spend ${r(fs[2].output)} on the final good, bread. All three ways give GDP = ${r(va)}.`, `अंतिम वस्तु रोटी पर ख़र्च ${r(fs[2].output)}। तीनों तरीक़ों से GDP = ${r(va)}।`],
    }[ev];
    return { en: t[0], hi: t[1] };
  },
  ledger: v => { const fs = firmsOf(v.more); return [['Value added method', r(sum(fs, 'va'))], ['Income method', r(INCOMES.reduce((a, k) => a + sum(fs, k), 0))], ['Expenditure method', r(fs[2].output)], ['Mill wages', r(fs[1].wages)], ['Mill profit', r(fs[1].profit)]]; },
};
const SHEET = { fresh, EFFECT, VIEW };
