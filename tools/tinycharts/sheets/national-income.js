// National income by three methods, as a sankey (CBSE Class XII Macro,
// Unit 1, XII-A-U1-METHODS: value added, income and expenditure methods).
// A farmer sells wheat to a mill, the mill sells flour to a bakery, and the
// bakery sells bread to households. Every band is to scale. Left: every sale
// (520). Next: what each firm added itself (260), with what it bought from
// other firms split off: counting that again is double counting. Then the
// incomes the value added pays (260), then the final spending on bread (260).
// One rupee at a time follows its band. Same rows as the National Income
// Data Lab (macro-national-income-methods in js/simulations_macro_datalab.js).
const ABOUT = 'where each rupee of a sale ends up, and which ones count';
const FIRMS = [
  { id: 'farmer', output: 100, ic: 0, wages: 20, rent: 10, interest: 5 },
  { id: 'mill', output: 160, ic: 100, wages: 25, rent: 5, interest: 5 },
  { id: 'bakery', output: 260, ic: 160, wages: 40, rent: 10, interest: 10 },
];
const MORE = 20, N = 10;
const INCOMES = ['wages', 'rent', 'interest', 'profit'];
const VA = { farmer: 'vaFarmer', mill: 'vaMill', bakery: 'vaBakery' };
const S = 0.9, TOP = 340, G = 22, BW = 20;
const XS = [210, 520, 830, 1140];
const NAMES = {
  till: 'every sale', farmer: 'the farmer sells wheat', mill: 'the mill sells flour', bakery: 'the bakery sells bread', bought: 'bought from other firms',
  vaFarmer: 'value added by the farmer', vaMill: 'value added by the mill', vaBakery: 'value added by the bakery',
  wages: 'wages', rent: 'rent', interest: 'interest', profit: 'profit', bread: 'bread bought by households',
};
const COL = { farmer: '#e9d9a6', mill: '#efe6d2', bakery: '#d9b48f', bought: '#ddd7cd', wages: PAL.sky, rent: PAL.lilac, interest: PAL.mint, profit: '#efc3b4', bread: '#d9b48f' };
// a firm's value added has the firm's colour
COL.vaFarmer = COL.farmer; COL.vaMill = COL.mill; COL.vaBakery = COL.bakery;
let AT = 'till';
let V = { k: 7, more: false };

// ---- the model: the same as national-income.check.mjs
const firmsOf = v => FIRMS.map(f => {
  const g = { ...f, wages: f.wages + (v.more && f.id === 'mill' ? MORE : 0) };
  return { ...g, va: g.output - g.ic, profit: g.output - g.ic - g.wages - g.rent - g.interest };
});
const sum = (fs, key) => fs.reduce((a, f) => a + f[key], 0);
const EFFECT = {
  'next rupee': v => ({ ...v, k: (v.k + 3) % N }),
  'pay the mill workers more': v => ({ ...v, more: !v.more }),
};
// rupee k of N, and where its band runs in every column (sheet y)
function track(v) {
  const fs = firmsOf(v), y = layout(v), total = sum(fs, 'output');
  let p = (v.k + 0.5) / N * total, icBefore = 0;
  for (let i = 0; i < fs.length; i++) {
    const f = fs[i];
    if (p >= f.output) { p -= f.output; icBefore += f.ic; continue; }
    const y0 = y[f.id] + p * S;
    if (p < f.ic) return { firm: f.id, bought: true, y0, y1: y.bought + (icBefore + p) * S };
    let q = p - f.ic;
    const y1 = y[VA[f.id]] + q * S;
    for (let j = 0; j < INCOMES.length; j++) {
      const inc = INCOMES[j];
      if (q >= f[inc]) { q -= f[inc]; continue; }
      const before = fs.slice(0, i).reduce((a, g) => a + g[inc], 0) + q;
      const incBefore = INCOMES.slice(0, j).reduce((a, x) => a + sum(fs, x), 0);
      return { firm: f.id, bought: false, income: inc, y0, y1, y2: y[inc] + before * S, y3: y.bread + (incBefore + before) * S };
    }
  }
}
const pick = v => track(v);

// where each node's bar starts, top to bottom in its column
function layout(v) {
  const fs = firmsOf(v), y = {};
  let t = TOP;
  for (const f of fs) { y[f.id] = t; t += f.output * S + G; }
  t = TOP;
  for (const f of fs) { y[VA[f.id]] = t; t += f.va * S + G; }
  y.bought = t + 18;
  t = TOP;
  for (const inc of INCOMES) { y[inc] = t; t += sum(fs, inc) * S + G; }
  y.bread = TOP + (t - G - TOP - sum(fs, 'va') * S) / 2;
  return y;
}

const ease = t => t * t * (3 - 2 * t);
function ribbon(x0, a0, b0, x1, a1, b1, col) {
  const n = 24, top = [], bot = [];
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, e = ease(t); top.push([x, a0 + (a1 - a0) * e]); bot.push([x, b0 + (b1 - b0) * e]); }
  const pts = [...top, ...bot.reverse()];
  fill(pts, col, { amp: 0.5 });
  out.push(`<path d="${pathOf(pts, true)}" fill="none" stroke="${shadeOf(col)}" stroke-width=".8"/>`);
}

function bands(fs, y) {
  // sales: the part bought from other firms goes to "bought", the rest is value added
  let icAt = y.bought;
  for (const f of fs) {
    if (f.ic) { ribbon(XS[0] + BW, y[f.id], y[f.id] + f.ic * S, XS[1], icAt, icAt + f.ic * S, COL.bought); icAt += f.ic * S; }
    ribbon(XS[0] + BW, y[f.id] + f.ic * S, y[f.id] + f.output * S, XS[1], y[VA[f.id]], y[VA[f.id]] + f.va * S, COL[f.id]);
  }
  // value added: each firm pays wages, rent, interest, and keeps the rest as profit
  const into = {}; for (const inc of INCOMES) into[inc] = y[inc];
  for (const f of fs) {
    let from = y[VA[f.id]];
    for (const inc of INCOMES) {
      if (f[inc] > 0) ribbon(XS[1] + BW, from, from + f[inc] * S, XS[2], into[inc], into[inc] + f[inc] * S, COL[f.id]);
      from += f[inc] * S; into[inc] += f[inc] * S;
    }
  }
  // incomes: all of it spent on the one final good
  let at = y.bread;
  for (const inc of INCOMES) { const h = sum(fs, inc) * S; ribbon(XS[2] + BW, y[inc], y[inc] + h, XS[3], at, at + h, COL[inc]); at += h; }
}

// the chain below: farm, mill, bakery, home
const VIG = { farm: [250, 1052], mill: [560, 1052], bakery: [870, 1052], home: [1180, 1052] }, VR = 64;
const VIG_OF = { farmer: 'farm', vaFarmer: 'farm', mill: 'mill', vaMill: 'mill', bakery: 'bakery', vaBakery: 'bakery', bread: 'home' };
const vdisc = (id, grow = 0) => oval(VIG[id][0], VIG[id][1], VR + grow, VR + grow, 44);
const inHand = ([x, y]) => shape([[x - 6, y - 4], [x + 6, y - 4], [x + 6, y + 4], [x - 6, y + 4]], '#b9d4a6', { w: 0.6 });
const ground = col => flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], col);
const loaf = (x, y, z) => { const [sx, sy] = P(x, y, z); out.push(`<ellipse cx="${n1(sx)}" cy="${n1(sy)}" rx="7" ry="4" fill="#c8955f" stroke="${INK}" stroke-width=".7"/>`); };
const SCENES = {
  farm() {
    ground('#e6dcbf');
    put(10, 0, () => flat([P(-70, -70), P(10, -70), P(10, 10), P(-70, 10)], '#e3cf8f'));
    put(20, 0, () => { for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) line([P(-62 + i * 13, -60 + j * 20, 0), P(-62 + i * 13, -60 + j * 20, 14)], { w: 0.9, col: '#b8953f', over: 0 }); });
    put(110, 0, () => box(24, 14, 0, 14, 10, 12, { left: '#efe6d2', top: '#f7f1e3', marks: false }));
    put(120, 0, () => who(30, 40, { shirt: PAL.sage, pants: PAL.bark, hair: 'cap', arm: 'hold', look: -1 }));
    flush();
  },
  mill() {
    ground('#e3e0d8');
    put(30, 0, () => gable(-56, -50, 50, 40, 34, 20, { wall: PAL.stone, roof: PAL.bark }));
    put(110, 0, () => { for (const [x, y, z] of [[20, 10, 0], [34, 10, 0], [27, 10, 10]]) box(x, y, z, 12, 10, 10, { left: '#efe6d2', top: '#f7f1e3', marks: false }); });
    put(130, 0, () => who(30, 40, { shirt: PAL.blue, pants: PAL.slate, hair: 'short', arm: 'hold', look: -1 }));
    flush();
  },
  bakery() {
    ground('#ece0d4');
    put(30, 0, () => {
      box(-50, -40, 0, 50, 26, 16, { left: PAL.wood, top: PAL.tan, marks: false });
      for (const [px, py] of [[-50, -14], [0, -14]]) line([P(px, py, 16), P(px, py, 38)], { w: 1, col: PAL.bark, over: 0 });
      box(-52, -42, 38, 54, 30, 3, { left: PAL.rose, top: litOf(PAL.rose), marks: false });
      for (let i = 0; i < 4; i++) loaf(-42 + i * 11, -28, 17);
    });
    put(120, 0, () => who(16, 30, { shirt: '#fffdf6', pants: PAL.navy, hair: 'bun', arm: 'out', look: -1 }));
    flush();
  },
  home() {
    ground('#e6dcbf');
    put(30, 0, () => gable(-60, -50, 46, 36, 28, 16, { wall: PAL.butter, roof: PAL.brick }));
    put(100, 0, () => { box(10, 6, 0, 30, 20, 12, { left: PAL.wood, top: PAL.tan, marks: false }); loaf(24, 16, 13); });
    put(130, 0, () => who(-4, 40, { shirt: PAL.rose, pants: PAL.navy, hair: 'long', arm: 'hold', look: 1, hold: inHand }));
    put(150, 0, () => who(40, 46, { shirt: PAL.mustard, pants: PAL.bark, hair: 'bob', arm: 'wave', look: -1, kid: true }));
    flush();
  },
};
function chain(fs) {
  const goods = [['farm', 'mill', `wheat ${fs[0].output}`], ['mill', 'bakery', `flour ${fs[1].output}`], ['bakery', 'home', `bread ${fs[2].output}`]];
  for (const [a, b, t] of goods) {
    const [ax, ay] = VIG[a], [bx] = VIG[b];
    flowArrow([[ax + VR + 8, ay], [bx - VR - 10, ay]], { w: 1.5, col: INK });
    pill((ax + bx) / 2, ay - 22, t);
  }
  for (const id of Object.keys(VIG)) {
    const [cx, cy] = VIG[id];
    fill(vdisc(id), '#f1ead9', { amp: 0.3 });
    clipped(vdisc(id), () => { OX = cx; OY = cy + 10; SCENES[id](); OX = 700; OY = 0; });
    rim(vdisc(id), 1.3);
    _text(cx, cy + VR + 20, id, { size: 15, col: LEAD, anchor: 'middle' });
  }
}

function node(x, yy, h, col, dash) {
  out.push(`<rect x="${x}" y="${n1(yy)}" width="${BW}" height="${n1(Math.max(h, 2))}" fill="${col}" stroke="${INK}" stroke-width="1"${dash ? ' stroke-dasharray="3 3"' : ''}/>`);
}
const COLUMN = { farmer: 0, mill: 0, bakery: 0, vaFarmer: 1, vaMill: 1, vaBakery: 1, bought: 1, wages: 2, rent: 2, interest: 2, profit: 2, bread: 3 };
function sizeOf(id, fs) {
  const f = fs.find(g => g.id === id);
  if (f) return f.output;
  const g = fs.find(h => VA[h.id] === id);
  if (g) return g.va;
  if (id === 'bought') return sum(fs, 'ic');
  if (INCOMES.includes(id)) return sum(fs, id);
  return sum(fs, 'va');
}
function labelOf(id, fs) {
  const v = sizeOf(id, fs);
  return { vaFarmer: `farmer adds ${v}`, vaMill: `mill adds ${v}`, vaBakery: `bakery adds ${v}`, bought: `bought in ${v}`, wages: `wages ${v}`, rent: `rent ${v}`, interest: `interest ${v}`, profit: `profit ${v}` }[id];
}

function draw(seed) {
  begin(seed);
  OX = 700; OY = 0;
  const fs = firmsOf(V), y = layout(V), va = sum(fs, 'va'), sales = sum(fs, 'output');
  bands(fs, y);
  chain(fs);

  // column heads; the first is the till, a state of its own
  _text(XS[1] + BW / 2, 300, `VALUE ADDED ${va}`, { size: 13, cls: 'cap', col: LEAD, anchor: 'middle' });
  _text(XS[2] + BW / 2, 300, `INCOMES ${INCOMES.reduce((a, i) => a + sum(fs, i), 0)}`, { size: 13, cls: 'cap', col: LEAD, anchor: 'middle' });
  _text(XS[3] + BW / 2, 300, `FINAL SPENDING ${fs[2].output}`, { size: 13, cls: 'cap', col: LEAD, anchor: 'middle' });

  for (const id of Object.keys(NAMES)) group(`data-state="${id}"`, () => {
    let b;
    if (id === 'till') {
      const w = textW(`every sale ${sales}`, 15) + 26;
      out.push(`<rect x="${n1(XS[0] + BW / 2 - w / 2)}" y="282" width="${n1(w)}" height="28" rx="6" fill="#fffdf6" stroke="${INK}" stroke-width="1.1"/>`);
      _text(XS[0] + BW / 2, 301, `every sale ${sales}`, { size: 15, anchor: 'middle' });
      b = [[XS[0] + BW / 2 - w / 2 - 4, 278], [XS[0] + BW / 2 + w / 2 + 4, 278], [XS[0] + BW / 2 + w / 2 + 4, 314], [XS[0] + BW / 2 - w / 2 - 4, 314]];
    } else {
      const c = COLUMN[id], h = sizeOf(id, fs) * S, x = XS[c];
      node(x, y[id], h, COL[id], id === 'bought');
      if (c === 0) {
        _text(x - 12, y[id] + h / 2 - 2, id, { size: 16, anchor: 'end' });
        _text(x - 12, y[id] + h / 2 + 18, `sells ${sizeOf(id, fs)}`, { size: 14, anchor: 'end', col: LEAD });
      } else if (c === 3) {
        _text(x + BW + 12, y[id] + h / 2 - 2, 'bread', { size: 16 });
        _text(x + BW + 12, y[id] + h / 2 + 18, `households pay ${sizeOf(id, fs)}`, { size: 14, col: LEAD });
      } else pill(x - 88, y[id] + Math.max(h, 18) / 2, labelOf(id, fs));
      if (id === 'bought') _text(x + BW + 12, y[id] + h / 2 + 5, 'already counted in the sales', { size: 13, col: LEAD });
      b = [[x - 4, y[id] - 4], [x + BW + 4, y[id] - 4], [x + BW + 4, y[id] + Math.max(h, 16) + 4], [x - 4, y[id] + Math.max(h, 16) + 4]];
    }
    out.push('<g class="on">');
    litRing(b);
    nowTag(b[1][0] - 8, b[1][1] - 6);
    if (VIG_OF[id]) litRing(vdisc(VIG_OF[id], 5));
    out.push('</g>');
  });

  // the rupee
  group('id="coin"', () => {
    const [x, yy] = coinAt(AT, track(V));
    out.push(`<g transform="translate(${n1(x)} ${n1(yy)})"><circle r="9" fill="#e8c766" stroke="${INK}" stroke-width="1.1"/><circle r="5.5" fill="none" stroke="${INK}" stroke-width=".6"/></g>`);
  });

  title('national income', 'One loaf, counted three ways');
  subtitle('every band to scale: value added = incomes = final spending');
  status(NAMES[AT], `GDP ${va} · all sales ${sales}${V.more ? ' · raise on' : ''}`);
  footnote(`Illustrative: the default rows of the National Income Data Lab in EconSim Pro (rupees). Value added is sales minus what a firm bought from other firms; profit is what is left of it after wages, rent and interest. Bread is the only final good, and households spend all their income on it. Adding up every sale (${sales}) counts the wheat and the flour twice.`);
  finish();
}

function coinAt(id, t) {
  if (id === 'till') return [XS[0] + BW / 2, 322];
  const c = COLUMN[id];
  return [XS[c] + BW / 2, [t.y0, t.y1, t.y2, t.y3][c]];
}

function init(ctx) {
  const $ = id => document.getElementById(id);
  const redraw = () => { draw(33); ctx.state(AT); };
  const leg = (a, b, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * ease(t)]; });
  const go = (to, v = V) => {
    const t = track(v), A = coinAt(AT, t), B = coinAt(to, t);
    const land = () => { V = v; AT = to; redraw(); };
    const pts = to === 'till' || AT === 'till' ? [A, [(A[0] + B[0]) / 2 + 30, Math.min(A[1], B[1]) - 20], B] : leg(A, B);
    walk(ctx, $('coin'), pts.map(p => [...at(...p), 0]), { bob: 0, ms: 1400, then: land });
  };
  const TO_SAY = { wages: 'It is paid out as wages.', rent: 'It is paid out as rent.', interest: 'It is paid out as interest.', profit: 'It is left over: profit.' };
  ctx.button('follow the rupee', () => {
    const t = track(V);
    if (AT === 'till') { const v = EFFECT['next rupee'](V), w = track(v); ctx.say(`Rupee ${v.k + 1} of ${N}: one rupee of the ${w.firm}'s sales.`); return go(w.firm, v); }
    if (COLUMN[AT] === 0) {
      if (t.bought) { ctx.say(`It paid for ${t.firm === 'mill' ? 'wheat from the farmer' : 'flour from the mill'}: already counted in that firm's sales.`); return go('bought'); }
      ctx.say(`It is value the ${t.firm} added itself.`); return go(VA[t.firm]);
    }
    if (AT.startsWith('va')) { ctx.say(TO_SAY[t.income]); return go(t.income); }
    if (INCOMES.includes(AT)) { ctx.say('Households spend it on bread, the final good.'); return go('bread'); }
    ctx.say(AT === 'bought' ? 'Not counted again. Back to the till.' : 'Counted once, three ways. Back to the till.');
    go('till');
  });
  ctx.button('pay the mill workers more', () => {
    if (AT !== 'till') return ctx.no('Change the numbers between rupees, at the till.');
    V = EFFECT['pay the mill workers more'](V); redraw();
    const m = firmsOf(V)[1], base = firmsOf({ ...V, more: false })[1], gdp = sum(firmsOf(V), 'va');
    ctx.say(V.more ? `The mill pays ${MORE} more in wages. Its profit falls from ${base.profit} to ${m.profit}; GDP stays ${gdp}.` : `Mill wages back to ${m.wages}, profit back to ${m.profit}.`);
  });
  ctx.hint('Press Play all, or follow the rupee. Then pay the mill workers more.');
  redraw();

  // [state, rupee, raise]: a rupee that becomes rent, one bought in, one that becomes profit
  const STORY = [['till', 7, false], ['farmer', 0, false], ['vaFarmer', 0, false], ['rent', 0, false], ['bread', 0, false], ['till', 0, false],
    ['mill', 3, false], ['bought', 3, false], ['till', 3, false], ['bakery', 6, false], ['bought', 6, false], ['till', 6, false],
    ['bakery', 9, false], ['vaBakery', 9, false], ['profit', 9, false], ['bread', 9, false], ['till', 9, false]];
  let si = -1;
  return {
    goto(id, play) {
      let j = play ? STORY.findIndex((s, k) => k > si && s[0] === id) : -1;
      if (j < 0) j = STORY.findIndex(s => s[0] === id);
      if (j < 0) { const w = { k: { vaMill: 4, wages: 8, interest: 4 }[id] ?? 0, more: false }; ctx.say(`${NAMES[id]}.`); V = w; AT = id; return redraw(); }
      si = j;
      const [, k, more] = STORY[j], v = { k, more };
      ctx.say(`${NAMES[id]}.`);
      if (play && id !== AT) go(id, v);
      else { V = v; AT = id; redraw(); }
    },
    story: STORY.map(s => s[0]),
  };
}
