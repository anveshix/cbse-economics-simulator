// The circular flow of income in a two-sector economy (CBSE Class XII Macro,
// Unit 1, XII-A-U1: two-sector model and the circular flow mechanism).
// Money goes round clockwise: households spend at the goods market, firms
// take the sales, hire factors in the factor market, and the factor market
// pays the incomes back to households. Real flows (goods and services,
// factor services) go round the other way. With banks, households save a
// part; the banks lend it to firms as investment, so spending at the market
// is C + I, still all of income: Y = C + S = C + I.
// Same numbers as the macro-gdp simulation (2-Sector) in js/simulations.js.
const ABOUT = 'a loop of money, and the detour through the banks';
const C = 90, S_ON = 30;
const C0 = [720, 836], R = 320, RD = 84;
const ANG = { goods: -45, firms: 45, factors: 135, households: 225 };
const RING = ['households', 'goods', 'firms', 'factors'];
const OFF = { economy: [222, 404], bank: [720, 324] };
const DIAMOND = 270;
const NAMES = { economy: 'the economy', households: 'households', bank: 'banks', goods: 'goods market', firms: 'firms', factors: 'factor market' };
const NOTES = { economy: 'two sectors, one loop', households: 'income in, spending out', bank: 'saving in, loans out', goods: 'all spending lands here', firms: 'sales pay for factors', factors: 'wages, rent, interest, profit' };
const TINT = { economy: '#e3ebe6', households: '#f3e6c4', bank: '#e3e6ee', goods: '#ece0e4', firms: '#e3e6ee', factors: '#dfe9cf' };
let AT = 'economy';

// ---- the model: the same steps as circular-flow.check.mjs
const economy = banks => { const S = banks ? S_ON : 0; return { banks, C, S, I: S, Y: C + S, m: 0 }; };
const EFFECT = {
  'change banks': v => economy(!v.banks),
  'start the flow': v => ({ ...v, m: v.C + v.S }),
  spend: v => ({ ...v, m: v.banks ? v.S : v.C }),
  'lend for investment': v => ({ ...v, m: v.C + v.I }),
  'take the sales': v => v,
  'hire factors': v => v,
  'pay incomes': v => v,
  stop: v => ({ ...v, m: 0 }),
};
let V = economy(false);
const rs = v => `Rs ${Math.round(v)}B`;

const rad = a => a * Math.PI / 180;
const onRing = (a, r = R) => [C0[0] + r * Math.cos(rad(a)), C0[1] + r * Math.sin(rad(a))];
const centre = id => OFF[id] || onRing(ANG[id]);
const radius = id => (OFF[id] ? 80 : RD);
const disc = (id, grow = 0) => { const [x, y] = centre(id); return oval(x, y, radius(id) + grow, radius(id) + grow, 48); };
const arc = (a0, a1, r = R, n = 18) => Array.from({ length: n + 1 }, (_, k) => onRing(a0 + (a1 - a0) * k / n, r));

// a small bundle of rupee notes, at a sheet point
function bundle(sx, sy, s = 1) {
  out.push(`<g transform="translate(${n1(sx)} ${n1(sy)}) scale(${s})">`);
  for (let k = 2; k >= 0; k--) shape([[-15 + k * 2, -9 - k * 3], [15 + k * 2, -9 - k * 3], [15 + k * 2, 9 - k * 3], [-15 + k * 2, 9 - k * 3]], k ? '#cfe0c0' : '#b9d4a6', { w: 0.9 });
  out.push(`<circle cx="0" cy="0" r="5" fill="none" stroke="${INK}" stroke-width=".8"/>`);
  out.push('</g>');
}
const inHand = ([x, y]) => shape([[x - 6, y - 4], [x + 6, y - 4], [x + 6, y + 4], [x - 6, y + 4]], '#b9d4a6', { w: 0.6 });
const ground = col => flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], col);

const SCENES = {
  economy() {
    ground('#d7e3da');
    put(20, 0, () => gable(-64, -50, 34, 30, 24, 14, { wall: PAL.rose, roof: PAL.brick }));
    put(30, 0, () => box(0, -60, 0, 40, 30, 30, { left: PAL.sky, top: '#e8eef2', marks: false }));
    put(35, 0, () => cyl(30, -50, 30, 5, 20, PAL.brick));
    put(60, 0, () => gable(-60, 10, 34, 30, 24, 14, { wall: PAL.butter, roof: PAL.bark }));
    put(70, 0, () => tree(30, 10, 18, 0, PAL.leaf));
    put(140, 0, () => who(20, 50, { shirt: PAL.navy, pants: PAL.slate, hair: 'short', arm: 'wave', look: -1 }));
    flush();
  },
  households() {
    ground('#e6dcbf');
    put(40, 0, () => gable(-60, -40, 50, 40, 30, 18, { wall: PAL.butter, roof: PAL.brick }));
    put(40, 0, () => tree(40, -50, 20, 0, PAL.leaf));
    put(110, 0, () => who(4, 34, { shirt: PAL.rose, pants: PAL.navy, hair: 'long', arm: 'hold', look: 1, hold: inHand }));
    put(130, 0, () => who(34, 30, { shirt: PAL.lilac, pants: PAL.slate, hair: 'short', arm: 'hold', look: -1, hold: inHand }));
    put(150, 0, () => who(22, 56, { shirt: PAL.mustard, pants: PAL.bark, hair: 'bob', arm: 'wave', look: 1, kid: true }));
    flush();
  },
  bank() {
    ground('#d9dde4');
    put(30, 0, () => {
      box(-56, -44, 0, 64, 44, 6, { left: PAL.stone, top: '#ece7dd', marks: false });
      for (const x of [-48, -32, -16, 0]) cyl(x, 0, 6, 3.5, 26, '#f3efe6');
      box(-60, -48, 32, 72, 52, 8, { left: PAL.stone, top: '#ece7dd', marks: false });
    });
    put(120, 0, () => who(30, 40, { shirt: PAL.navy, pants: PAL.slate, hair: 'bun', arm: 'hold', look: -1, hold: inHand }));
    flush();
  },
  goods() {
    ground('#e6d8dc');
    const stall = (x, y, awning) => {
      box(x, y, 0, 34, 22, 14, { left: PAL.wood, top: PAL.tan, marks: false });
      for (const [px, py] of [[x, y + 22], [x + 34, y + 22]]) line([P(px, py, 14), P(px, py, 34)], { w: 1, col: PAL.bark, over: 0 });
      box(x - 2, y - 2, 34, 38, 28, 3, { left: awning, top: litOf(awning), marks: false });
      for (let k = 0; k < 5; k++) { const [sx, sy] = P(x + 5 + k * 6, y + 8, 15); out.push(`<circle cx="${n1(sx)}" cy="${n1(sy)}" r="2.6" fill="${[PAL.brick, PAL.mustard, PAL.leaf][k % 3]}" stroke="${INK}" stroke-width=".5"/>`); }
    };
    put(30, 0, () => stall(-60, -50, PAL.rose));
    put(40, 0, () => stall(4, -54, PAL.sky));
    put(110, 0, () => who(-10, 30, { shirt: PAL.mustard, pants: PAL.navy, hair: 'long', arm: 'hold', look: -1, hold: inHand }));
    put(130, 0, () => who(30, 20, { shirt: PAL.sage, pants: PAL.slate, hair: 'cap', arm: 'out', look: -1 }));
    flush();
  },
  firms() {
    ground('#d9dde4');
    put(30, 0, () => {
      box(-56, -46, 0, 70, 50, 34, { left: PAL.sky, top: '#e8eef2', marks: false });
      cyl(6, -34, 34, 6, 30, PAL.brick);
    });
    put(110, 0, () => { for (const [x, y, z] of [[30, 20, 0], [44, 20, 0], [30, 34, 0], [37, 27, 12]]) box(x, y, z, 12, 12, 12, { left: PAL.wood, top: PAL.tan, marks: false }); });
    put(100, 0, () => who(10, 42, { shirt: PAL.sage, pants: PAL.navy, hair: 'bun', arm: 'hold', look: 1 }));
    flush();
  },
  factors() {
    ground('#d5e2c6');
    put(20, 0, () => flat([P(-70, -60), P(-10, -60), P(-10, -10), P(-70, -10)], '#c9dbb0'));
    put(30, 0, () => { for (const x of [-60, -45, -30]) line([P(x, -55, 0), P(x, -15, 0)], { w: 0.8, col: PAL.leaf, over: 0 }); });
    put(40, 0, () => tree(30, -50, 18, 0, PAL.leaf));
    put(60, 0, () => box(20, -10, 0, 22, 16, 14, { left: PAL.slate, top: PAL.grey, marks: false }));
    put(110, 0, () => who(-20, 30, { shirt: PAL.blue, pants: PAL.slate, hair: 'cap', arm: 'hold', look: 1 }));
    put(130, 0, () => who(16, 44, { shirt: PAL.rose, pants: PAL.navy, hair: 'bun', arm: 'out', look: 1 }));
    put(150, 0, () => who(50, 30, { shirt: '#fffdf6', pants: PAL.bark, hair: 'short', arm: 'hold', look: -1, hold: inHand }));
    flush();
  },
};

function station(id) {
  const [cx, cy] = centre(id), r = radius(id);
  const off = id === 'bank' && !V.banks;
  group(`data-state="${id}"`, () => {
    fill(disc(id), off ? '#efebe3' : TINT[id], { amp: 0.3 });
    clipped(disc(id), () => { OX = cx; OY = cy + 14; SCENES[id](); OX = 700; OY = 0; });
    if (off) out.push(`<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${r}" fill="${PAPER}" opacity=".62"/>`);
    rim(disc(id), 1.4);
    out.push('<g class="on">');
    litRing(disc(id, 6));
    nowTag(cx + r * 0.62, cy - r * 0.78);
    out.push('</g>');
    const note = off ? 'closed: banks are off' : NOTES[id];
    const w = Math.max(textW(NAMES[id], 18), textW(note, 13)) + 30;
    out.push(`<rect x="${n1(cx - w / 2)}" y="${n1(cy + r - 18)}" width="${n1(w)}" height="46" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`);
    _text(cx, cy + r + 3, NAMES[id], { size: 18, anchor: 'middle' });
    _text(cx, cy + r + 21, note, { size: 13, col: LEAD, anchor: 'middle' });
  });
}

// money: clockwise on the ring, pill outside; real flow: dashed, inside, the other way
function moneyLeg(a0, a1, text, pa = (a0 + a1) / 2) {
  flowArrow(arc(a0, a1, R - 2), { w: 1.6, col: INK });
  pill(...onRing(pa, R + 40), text);
}
function realLeg(a0, a1, text) {
  flowArrow(arc(a0, a1, R - 58, 14), { dashed: true, w: 1.3, col: LEAD });
  if (text) pill(...onRing((a0 + a1) / 2, R - 86), text);
}

// the centre: two stacked bars, what households earn and what is spent at the market
function counter() {
  const [x, y] = C0, on = V.banks;
  out.push(`<circle cx="${x}" cy="${y}" r="172" fill="${PAPER}" stroke="${INK}" stroke-width=".9" stroke-dasharray="4 5"/>`);
  _text(x, y - 96, on ? 'Y = C + S = C + I' : 'no banks: Y = C', { size: 15, col: LEAD, anchor: 'middle' });
  const BIG = { economy: 'before the flow', households: `income ${rs(V.Y)}`, bank: `in ${rs(V.S)}, out ${rs(V.I)}`, goods: `spent ${rs(V.C + V.I)}`, firms: `sales ${rs(V.m)}`, factors: `paid out ${rs(V.m)}` };
  _text(x, y - 64, BIG[AT], { size: 25, anchor: 'middle' });
  // to scale: Rs 120B is 96 px tall
  const base = y + 56, k = 0.8, bw = 46;
  const bar = (bx, parts, label, lit) => {
    let top = base;
    for (const [v, name, col, hot] of parts) {
      if (!v) continue;
      const h = v * k;
      out.push(`<rect x="${n1(bx)}" y="${n1(top - h)}" width="${bw}" height="${n1(h)}" fill="${col}" stroke="${hot ? RED : INK}" stroke-width="${hot ? 1.6 : 0.9}"/>`);
      _text(bx + bw / 2, top - h / 2 + 5, `${name} ${Math.round(v)}`, { size: 13, anchor: 'middle' });
      top -= h;
    }
    _text(bx + bw / 2, base + 18, label, { size: 13, col: lit ? RED : LEAD, anchor: 'middle' });
  };
  bar(x - 78, [[V.C, 'C', '#cfe0c0', false], [V.S, 'S', '#d6e2ee', AT === 'bank']], 'earned', AT === 'households');
  bar(x + 32, [[V.C, 'C', '#cfe0c0', false], [V.I, 'I', '#ecdcc0', AT === 'bank']], 'spent', AT === 'goods');
  _text(x, y - 4, '=', { size: 22, col: LEAD, anchor: 'middle' });
  out.push(`<line x1="${x - 96}" y1="${base}" x2="${x + 96}" y2="${base}" stroke="${INK}" stroke-width="1"/>`);
  _text(x, base + 44, `the same ${rs(V.Y)} goes round`, { size: 15.5, anchor: 'middle' });
  _text(x, base + 66, on ? `S ${rs(V.S)} leaks out, I ${rs(V.I)} comes in` : 'nothing leaks out', { size: 13.5, col: LEAD, anchor: 'middle' });
}

function draw(seed) {
  begin(seed);
  OX = 700; OY = 0;
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R}" fill="none" stroke="#e4d9c4" stroke-width="40"/>`);
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R + 20}" fill="none" stroke="#cdbfa7" stroke-width=".8"/>`);
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R - 20}" fill="none" stroke="#cdbfa7" stroke-width=".8"/>`);
  counter();

  // money, clockwise; the choice at the top, after households
  const gap = 18;
  flowArrow(arc(ANG.households + gap, DIAMOND - 6, R - 2, 8), { w: 1.6, col: INK });
  pill(...onRing(246, R + 44), 'spend');
  flowArrow(arc(DIAMOND + 6, ANG.goods + 360 - gap, R - 2, 8), { w: 1.6, col: INK });
  pill(...onRing(294, R + 42), '[else]');
  moneyLeg(ANG.goods + gap, ANG.firms - gap, 'take the sales');
  moneyLeg(ANG.firms + gap, ANG.factors - gap, 'hire factors');
  moneyLeg(ANG.factors + gap, ANG.households - gap, 'pay incomes');
  const [dx, dy] = onRing(DIAMOND);
  group('class="diamond"', () => shape([[dx, dy - 15], [dx + 15, dy], [dx, dy + 15], [dx - 15, dy]], V.banks ? '#e6eef6' : '#fffdf6', { w: 1.3 }));

  // real flows, the other way round
  // (labelled at the top and bottom only: at the sides the money pills sit)
  realLeg(ANG.firms - gap, ANG.goods + gap);
  realLeg(ANG.goods - gap, ANG.households - 360 + gap, 'goods and services');
  realLeg(ANG.households - gap, ANG.factors + gap);
  realLeg(ANG.factors - gap, ANG.firms + gap, 'factor services');

  // the detour through the banks: saving up, lending down to the market
  const [bx, by] = OFF.bank, [ex, ey] = OFF.economy, [hx, hy] = centre('households'), [gx, gy] = centre('goods');
  flowArrow([[dx - 4, dy - 16], [dx - 30, dy - 50], [bx - 40, by + 120]], { w: 1.6, col: V.banks ? INK : '#b9b0a2' });
  pill(dx - 140, dy - 50, '[banks on]');
  flowArrow([[bx + 60, by + 56], [gx - 70, gy - 160], [gx - 30, gy - 92]], { w: 1.6, col: V.banks ? INK : '#b9b0a2' });
  pill(gx - 4, gy - 190, 'lend for investment');

  // the economy: start, stop, banks on or off
  flowArrow([[ex + 70, ey + 40], [hx - 120, hy - 70], [hx - 66, hy - 52]], { w: 1.6, col: INK });
  pill(ex + 196, ey + 56, 'start the flow');
  flowArrow([[hx - 84, hy + 4], [ex + 40, ey + 190], [ex + 6, ey + 128]], { w: 1.4, col: INK });
  pill(ex + 92, ey + 222, 'stop');
  flowArrow([[ex - 70, ey - 44], [ex - 128, ey - 28], [ex - 130, ey + 26], [ex - 82, ey + 36]], { w: 1.4, col: INK });
  pill(ex - 60, ey - 126, 'change banks');
  out.push(`<circle cx="${ex + 20}" cy="252" r="6" fill="${INK}"/>`);
  flowArrow([[ex + 20, 258], [ex + 12, ey - 88]], { w: 1.4, col: INK });

  // key
  const kx = 1010, ky = 296;
  out.push(`<line x1="${kx}" y1="${ky}" x2="${kx + 44}" y2="${ky}" stroke="${INK}" stroke-width="1.6"/>`);
  _text(kx + 56, ky + 5, 'money, clockwise', { size: 14 });
  out.push(`<line x1="${kx}" y1="${ky + 28}" x2="${kx + 44}" y2="${ky + 28}" stroke="${LEAD}" stroke-width="1.3" stroke-dasharray="5 4"/>`);
  _text(kx + 56, ky + 33, 'goods, factors: other way', { size: 14, col: LEAD });

  for (const id of ['economy', 'bank', ...RING]) station(id);
  group('id="cash"', () => { const [x, y] = cashAt(AT); bundle(x, y, 1.15); });

  title('the circular flow', 'One loop of money');
  subtitle('two sectors: what households earn comes back to firms as spending');
  status(NAMES[AT], AT === 'economy' ? (V.banks ? 'banks on' : 'no banks') : `income ${rs(V.Y)} · saved ${rs(V.S)}`);
  footnote('Illustrative: the two-sector model of the Circular Flow simulation in EconSim Pro, with its Consumption of Rs 90B and Savings of Rs 30B (rupees billion). With no banks nothing leaks out, so Y = C. With banks, households save S, and the banks lend it to firms as investment, I = S, so spending at the goods market is still all of income: Y = C + S = C + I.');
  finish();
}

function cashAt(id) { const [x, y] = centre(id), r = radius(id); return [x - r * 0.78, y - r * 0.62]; }

// the bundle's way between two places, as sheet points
function wayOf(a, b) {
  const A = cashAt(a), B = cashAt(b), [dx, dy] = onRing(DIAMOND, R + 30);
  if (a === 'economy' || b === 'economy') return [A, [OFF.economy[0] + 150, OFF.economy[1] + 150], B];
  if (b === 'bank') return [A, [dx, dy], [dx - 20, dy - 60], B];
  if (a === 'bank') return [A, [OFF.bank[0] + 160, OFF.bank[1] + 120], B];
  const a0 = ANG[a], a1 = ANG[b] < ANG[a] ? ANG[b] + 360 : ANG[b];
  return [A, ...arc(a0 + 14, a1 - 14, R + 30, 3), B];
}

function init(ctx) {
  const $ = id => document.getElementById(id);
  const redraw = () => { draw(27); ctx.state(AT); };
  const go = (to, change = () => {}) => {
    walk(ctx, $('cash'), spline(wayOf(AT, to), false, 6).map(p => [...at(...p), 0]), { bob: 3, then: () => { change(); AT = to; redraw(); } });
  };
  const step = (ev, to, words) => { ctx.say(words); go(to, () => { V = EFFECT[ev](V); }); };
  ctx.button('next step', () => {
    if (AT === 'economy') return step('start the flow', 'households', `Households earn ${rs(V.C + V.S)} as wages, rent, interest and profit.`);
    if (AT === 'households') {
      if (V.banks) return step('spend', 'bank', `They spend ${rs(V.C)} and save ${rs(V.S)}. The saving goes to the banks.`);
      return step('spend', 'goods', `With no banks they spend all ${rs(V.C)} at the goods market.`);
    }
    if (AT === 'bank') return step('lend for investment', 'goods', `The banks lend the ${rs(V.S)} to firms, who spend it on machines: I = ${rs(V.I)}. With C, ${rs(V.C + V.I)} is spent.`);
    if (AT === 'goods') return step('take the sales', 'firms', `Firms take ${rs(V.m)} of sales.`);
    if (AT === 'firms') return step('hire factors', 'factors', `They pay all ${rs(V.m)} for labour, land, capital and enterprise.`);
    return step('pay incomes', 'households', `The ${rs(V.m)} reaches households as income again. Same as last round.`);
  });
  ctx.button('banks on / off', () => {
    if (AT !== 'economy') return ctx.no('Stop the flow first, then switch the banks.');
    V = EFFECT['change banks'](V); redraw();
    ctx.say(V.banks ? `Banks on: households save ${rs(V.S)}, and firms borrow it to invest.` : 'No banks: households spend all they earn.');
  });
  ctx.button('stop', () => {
    if (AT !== 'households') return ctx.no('The flow stops at households, between rounds.');
    ctx.say('Back to the economy.');
    go('economy', () => { V = EFFECT.stop(V); });
  });
  ctx.hint('Press Play all for a round with no banks, then a round with banks.');
  redraw();

  // the story: a round with no banks, then switch the banks on, a round with banks
  const EVENTS = ['start the flow', 'spend', 'take the sales', 'hire factors', 'pay incomes', 'stop', 'change banks',
    'start the flow', 'spend', 'lend for investment', 'take the sales', 'hire factors', 'pay incomes', 'stop', 'change banks'];
  const STORY = [['economy', economy(false)]];
  for (const ev of EVENTS) {
    const v = STORY[STORY.length - 1][1];
    const to = { 'start the flow': 'households', spend: v.banks ? 'bank' : 'goods', 'lend for investment': 'goods', 'take the sales': 'firms', 'hire factors': 'factors', 'pay incomes': 'households', stop: 'economy', 'change banks': 'economy' }[ev];
    STORY.push([to, EFFECT[ev](v)]);
  }
  let si = -1;
  return {
    goto(id, play) {
      let j = play ? STORY.findIndex((s, k) => k > si && s[0] === id) : -1;
      if (j < 0) j = STORY.findIndex(s => s[0] === id);
      si = j;
      const vars = STORY[j][1];
      ctx.say(`${NAMES[id]}: ${NOTES[id]}.`);
      if (play && id !== AT) go(id, () => { V = vars; });
      else { V = vars; AT = id; redraw(); }
    },
    story: STORY.map(s => s[0]),
  };
}
