// Money creation by the commercial banking system, deposit by deposit (CBSE
// Class XII Macro, Unit 2, XII-A-U2-CREATION: Money and Banking). A household
// deposits new cash once; the bank keeps the Legal Reserve Ratio (LRR) share
// in reserve and lends the rest; the borrower spends the loan at a shop, and
// the shop banks it, so it becomes the next deposit. Each deposit is
// (1 - LRR) times the one before, so the deposits shrink and the total
// settles at the money multiplier 1 / LRR times the first deposit.
// Same numbers as the macro-money-creation simulation in js/simulations_extended.js.
const ABOUT = 'a loop of lending, and the one way off it';
const D0 = 5000, MIN = 1000, LRRS = [0.2, 0.1];
const C0 = [720, 836], R = 320, RD = 84;
const ANG = { bank: -45, reserve: 45, loan: 135, shop: 225 };
const RING = ['bank', 'reserve', 'loan', 'shop'];
const OFF = { cash: [1196, 404], settled: [222, 404] };
const DIAMOND = 270;
const NAMES = { cash: 'the first deposit', bank: 'into a bank', reserve: 'kept in reserve', loan: 'lent out', shop: 'spent at a shop', settled: 'every round added' };
const NOTES = { cash: 'Rs 5,000 of new cash', bank: 'it becomes a deposit', reserve: 'LRR of it is kept', loan: 'the rest is lent', shop: 'the shop banks the sale', settled: 'deposits 1 / LRR times' };
const TINT = { cash: '#ece3cf', bank: '#e3e6ee', reserve: '#e6e1ec', loan: '#f3e6c4', shop: '#ece0e4', settled: '#e3ebe6' };
let AT = 'cash';

// ---- the model: the same steps as money-creation.check.mjs
const fresh = r => ({ r, n: 0, amt: 0, D: 0, Res: 0, L: 0, done: false });
const finalize = v => {
  const nx = (1 - v.r) * v.amt;
  return { ...v, D: v.D + nx / v.r, Res: v.Res + nx, L: v.L + (1 - v.r) * nx / v.r, amt: 0, done: true };
};
const EFFECT = {
  'change LRR': v => fresh(v.r === LRRS[0] ? LRRS[1] : LRRS[0]),
  'deposit the cash': v => ({ ...fresh(v.r), n: 1, amt: D0, D: D0 }),
  'keep the reserve': v => ({ ...v, Res: v.Res + v.r * v.amt }),
  'lend the rest': v => ({ ...v, L: v.L + (1 - v.r) * v.amt }),
  'spend the loan': v => v,
  'bank the sales': v => ((1 - v.r) * v.amt < MIN ? finalize(v) : { ...v, n: v.n + 1, amt: (1 - v.r) * v.amt, D: v.D + (1 - v.r) * v.amt }),
  'add up the rest': v => finalize(v),
  'start again': v => fresh(v.r),
};
let V = fresh(LRRS[0]);
const mOf = r => 1 / r;
const pct = r => `${Math.round(r * 100)}%`;
// whole rupees with Indian digit grouping: 1,638 · 25,000 · 1,00,000
const rs = v => {
  const s = String(Math.round(v)), last = s.slice(-3), rest = s.slice(0, -3);
  return 'Rs ' + (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last : last);
};
// every deposit walked one by one: D0, D0 (1 - r), D0 (1 - r)^2, ... while at least MIN
const depositsOf = r => { const a = []; for (let x = D0; x >= MIN; x *= 1 - r) a.push(x); return a; };

const rad = a => a * Math.PI / 180;
const onRing = (a, r = R) => [C0[0] + r * Math.cos(rad(a)), C0[1] + r * Math.sin(rad(a))];
const centre = id => OFF[id] || onRing(ANG[id]);
const radius = id => (OFF[id] ? 80 : RD);
const disc = (id, grow = 0) => { const [x, y] = centre(id); return oval(x, y, radius(id) + grow, radius(id) + grow, 48); };
const arc = (a0, a1, r = R, n = 18) => Array.from({ length: n + 1 }, (_, k) => onRing(a0 + (a1 - a0) * k / n, r));
const quad = (a, c, b, n = 20) => Array.from({ length: n + 1 }, (_, k) => { const t = k / n; return [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]]; });

// a small bundle of rupee notes, at a sheet point
function bundle(sx, sy, s = 1) {
  out.push(`<g transform="translate(${n1(sx)} ${n1(sy)}) scale(${s})">`);
  for (let k = 2; k >= 0; k--) shape([[-15 + k * 2, -9 - k * 3], [15 + k * 2, -9 - k * 3], [15 + k * 2, 9 - k * 3], [-15 + k * 2, 9 - k * 3]], k ? '#cfe0c0' : '#b9d4a6', { w: 0.9 });
  out.push(`<circle cx="0" cy="0" r="5" fill="none" stroke="${INK}" stroke-width=".8"/>`);
  out.push('</g>');
}
// a note in a person's hand
const inHand = ([x, y]) => shape([[x - 6, y - 4], [x + 6, y - 4], [x + 6, y + 4], [x - 6, y + 4]], '#b9d4a6', { w: 0.6 });

const ground = col => flat([P(-80, -80), P(80, -80), P(80, 80), P(-80, 80)], col);

// the bank's front: steps, four columns, a roof slab
function bankFront() {
  box(-56, -44, 0, 64, 44, 6, { left: PAL.stone, top: '#ece7dd', marks: false });
  for (const x of [-48, -32, -16, 0]) cyl(x, 0, 6, 3.5, 26, '#f3efe6');
  box(-60, -48, 32, 72, 52, 8, { left: PAL.stone, top: '#ece7dd', marks: false });
}

const SCENES = {
  cash() {
    ground('#e2d6bb');
    put(30, 0, () => gable(-60, -44, 50, 40, 30, 18, { wall: PAL.butter, roof: PAL.brick }));
    put(40, 0, () => tree(36, -52, 20, 0, PAL.leaf));
    put(110, 0, () => { for (const [x, y, z] of [[36, 22, 0], [48, 22, 0], [42, 22, 6]]) box(x, y, z, 10, 8, 5, { left: '#b9d4a6', top: '#cfe0c0', marks: false }); });
    put(120, 0, () => who(10, 40, { shirt: PAL.rose, pants: PAL.navy, hair: 'long', arm: 'hold', look: 1, hold: inHand }));
    put(140, 0, () => who(-20, 56, { shirt: PAL.mustard, pants: PAL.bark, hair: 'bob', arm: 'wave', look: 1, kid: true }));
    flush();
  },
  bank() {
    ground('#d9dde4');
    put(30, 0, bankFront);
    put(110, 0, () => box(20, 16, 0, 40, 10, 14, { left: PAL.wood, top: PAL.tan, marks: false }));
    put(100, 0, () => who(40, 6, { shirt: PAL.navy, pants: PAL.slate, hair: 'short', arm: 'out', look: 1 }));
    put(150, 0, () => who(40, 46, { shirt: PAL.rose, pants: PAL.navy, hair: 'long', arm: 'hold', look: -1, hold: inHand }));
    flush();
  },
  reserve() {
    ground('#ddd8e4');
    put(30, 0, () => {
      box(-50, -40, 0, 56, 46, 50, { left: PAL.slate, top: PAL.grey, marks: false });
      // the vault door, on the front face
      rule([[P(-42, 6, 8), P(-6, 6, 8)], [P(-6, 6, 8), P(-6, 6, 42)], [P(-6, 6, 42), P(-42, 6, 42)], [P(-42, 6, 42), P(-42, 6, 8)]], PAL.grey, 1.4);
      const [hx, hy] = P(-14, 6, 25);
      out.push(`<circle cx="${n1(hx)}" cy="${n1(hy)}" r="4" fill="${PAL.mustard}" stroke="${INK}" stroke-width=".8"/>`);
    });
    put(110, 0, () => { for (const [x, y, z] of [[24, 16, 0], [36, 16, 0], [24, 28, 0], [36, 28, 0], [30, 22, 6]]) box(x, y, z, 10, 8, 6, { left: '#b9d4a6', top: '#cfe0c0', marks: false }); });
    put(140, 0, () => who(50, 40, { shirt: PAL.navy, pants: PAL.slate, hair: 'bun', arm: 'hold', look: -1 }));
    flush();
  },
  loan() {
    ground('#e6dcbf');
    put(40, 0, () => box(-20, -10, 0, 44, 24, 16, { left: PAL.wood, top: PAL.tan, marks: false }));
    put(50, 0, () => box(-6, -4, 16, 14, 10, 1, { left: '#fffdf6', top: '#fffdf6', marks: false }));
    put(30, 0, () => who(-4, -36, { shirt: PAL.navy, pants: PAL.slate, hair: 'short', arm: 'out', look: 1 }));
    put(130, 0, () => who(10, 40, { shirt: PAL.sage, pants: PAL.bark, hair: 'cap', arm: 'hold', look: -1, hold: inHand }));
    put(60, 0, () => tree(-56, 30, 16, 0, PAL.leaf));
    flush();
  },
  shop() {
    ground('#e6d8dc');
    const stall = (x, y, awning) => {
      box(x, y, 0, 34, 22, 14, { left: PAL.wood, top: PAL.tan, marks: false });
      for (const [px, py] of [[x, y + 22], [x + 34, y + 22]]) line([P(px, py, 14), P(px, py, 34)], { w: 1, col: PAL.bark, over: 0 });
      box(x - 2, y - 2, 34, 38, 28, 3, { left: awning, top: litOf(awning), marks: false });
      for (let k = 0; k < 5; k++) { const [sx, sy] = P(x + 5 + k * 6, y + 8, 15); out.push(`<circle cx="${n1(sx)}" cy="${n1(sy)}" r="2.6" fill="${[PAL.brick, PAL.mustard, PAL.leaf][k % 3]}" stroke="${INK}" stroke-width=".5"/>`); }
    };
    put(30, 0, () => stall(-60, -50, PAL.rose));
    put(40, 0, () => stall(4, -54, PAL.sky));
    put(110, 0, () => who(-10, 30, { shirt: PAL.sage, pants: PAL.bark, hair: 'cap', arm: 'hold', look: -1, hold: inHand }));
    put(130, 0, () => who(30, 18, { shirt: PAL.mustard, pants: PAL.slate, hair: 'bun', arm: 'out', look: -1 }));
    flush();
  },
  settled() {
    ground('#d7e3da');
    put(20, 0, () => gable(-64, -50, 34, 30, 24, 14, { wall: PAL.rose, roof: PAL.brick }));
    put(30, 0, () => { box(-4, -64, 0, 44, 30, 4, { left: PAL.stone, top: '#ece7dd', marks: false }); for (const x of [0, 12, 24, 36]) cyl(x, -38, 4, 2.6, 18, '#f3efe6'); box(-6, -66, 22, 48, 34, 5, { left: PAL.stone, top: '#ece7dd', marks: false }); });
    put(60, 0, () => gable(-60, 10, 34, 30, 24, 14, { wall: PAL.butter, roof: PAL.bark }));
    put(70, 0, () => tree(30, 10, 18, 0, PAL.leaf));
    put(140, 0, () => who(20, 50, { shirt: PAL.navy, pants: PAL.slate, hair: 'short', arm: 'wave', look: -1 }));
    put(150, 0, () => who(50, 36, { shirt: PAL.rose, pants: PAL.navy, hair: 'bun', arm: 'down', look: -1 }));
    flush();
  },
};

function station(id) {
  const [cx, cy] = centre(id), r = radius(id);
  group(`data-state="${id}"`, () => {
    fill(disc(id), TINT[id], { amp: 0.3 });
    clipped(disc(id), () => { OX = cx; OY = cy + 14; SCENES[id](); OX = 700; OY = 0; });
    rim(disc(id), 1.4);
    out.push('<g class="on">');
    litRing(disc(id, 6));
    nowTag(cx + r * 0.62, cy - r * 0.78);
    out.push('</g>');
    const w = Math.max(textW(NAMES[id], 18), textW(NOTES[id], 13)) + 30;
    out.push(`<rect x="${n1(cx - w / 2)}" y="${n1(cy + r - 18)}" width="${n1(w)}" height="46" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`);
    _text(cx, cy + r + 3, NAMES[id], { size: 18, anchor: 'middle' });
    _text(cx, cy + r + 21, NOTES[id], { size: 13, col: LEAD, anchor: 'middle' });
  });
}

// the event pill sits just outside the ring, between two stations
function legArrow(a0, a1, text, pa = (a0 + a1) / 2) {
  flowArrow(arc(a0, a1, R - 2), { w: 1.6, col: INK });
  pill(...onRing(pa, R + 40), text);
}

// the centre: LRR and the multiplier, the deposit, a bar for each deposit, the totals
function counter() {
  const [x, y] = C0, r = V.r, m = mOf(r), deps = depositsOf(r), n = deps.length;
  out.push(`<circle cx="${x}" cy="${y}" r="172" fill="${PAPER}" stroke="${INK}" stroke-width=".9" stroke-dasharray="4 5"/>`);
  _text(x, y - 92, `LRR ${pct(r)} · multiplier ${m}`, { size: 15, col: LEAD, anchor: 'middle' });
  const big = AT === 'cash' ? 'before the deposit' : AT === 'settled' ? 'every deposit added' : `deposit ${V.n}: ${rs(V.amt)}`;
  _text(x, y - 62, big, { size: 25, anchor: 'middle' });
  // one bar per deposit, to scale: Rs 5,000 is 70 px tall
  const base = y + 30, gap = 3, bw = Math.min(18, Math.floor(196 / n) - gap), x0 = x - (n * (bw + gap) - gap) / 2;
  deps.forEach((v, i) => {
    const h = v / D0 * 70, bx = x0 + i * (bw + gap), k = i + 1;
    const now = k === V.n && AT !== 'cash' && AT !== 'settled';
    const done = AT === 'settled' || k < V.n || (now && AT !== 'bank');
    out.push(`<rect x="${n1(bx)}" y="${n1(base - h)}" width="${bw}" height="${n1(h)}" fill="${now ? '#f6d9cf' : done ? '#cfe0c0' : 'none'}" stroke="${now ? RED : done ? INK : '#c4bbae'}" stroke-width="${now ? 1.6 : 0.9}"${done || now ? '' : ' stroke-dasharray="3 3"'}/>`);
  });
  out.push(`<line x1="${n1(x0 - 6)}" y1="${base}" x2="${n1(x0 + n * (bw + gap) + 3)}" y2="${base}" stroke="${INK}" stroke-width="1"/>`);
  _text(x, base + 19, `${n} deposits of Rs 1,000 or more, then the rest`, { size: 12.5, col: LEAD, anchor: 'middle' });
  _text(x, base + 46, `deposits ${rs(V.D)} of ${rs(D0 * m)}`, { size: 15.5, anchor: 'middle' });
  _text(x, base + 68, `in reserve ${rs(V.Res)} of ${rs(D0)}`, { size: 14, col: AT === 'reserve' ? RED : LEAD, anchor: 'middle' });
  _text(x, base + 89, `lent ${rs(V.L)} of ${rs(D0 * m - D0)}`, { size: 14, col: AT === 'loan' ? RED : LEAD, anchor: 'middle' });
}

function draw(seed) {
  begin(seed);
  OX = 700; OY = 0;
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R}" fill="none" stroke="#e4d9c4" stroke-width="40"/>`);
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R + 20}" fill="none" stroke="#cdbfa7" stroke-width=".8"/>`);
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R - 20}" fill="none" stroke="#cdbfa7" stroke-width=".8"/>`);
  counter();

  // the ring, clockwise; the diamond at the top, before the bank
  const gap = 18;
  legArrow(ANG.bank + gap, ANG.reserve - gap, 'keep the reserve');
  legArrow(ANG.reserve + gap, ANG.loan - gap, 'lend the rest');
  legArrow(ANG.loan + gap, ANG.shop - gap, 'spend the loan');
  flowArrow(arc(ANG.shop + gap, DIAMOND - 6, R - 2, 8), { w: 1.6, col: INK });
  pill(...onRing(246, R + 44), 'bank the sales');
  flowArrow(arc(DIAMOND + 6, ANG.bank + 360 - gap, R - 2, 8), { w: 1.6, col: INK });
  pill(...onRing(296, R + 46), '[next deposit 1,000 or more]');
  const [dx, dy] = onRing(DIAMOND), small = V.done || (AT === 'shop' && (1 - V.r) * V.amt < MIN);
  group('class="diamond"', () => shape([[dx, dy - 15], [dx + 15, dy], [dx, dy + 15], [dx - 15, dy]], small ? '#f6e6e0' : '#fffdf6', { w: 1.3 }));

  // the one way off: deposits too small to walk are added up
  const [sx, sy] = OFF.settled, [ix, iy] = OFF.cash;
  flowArrow([[dx - 14, dy - 8], [560, 440], [sx + 86, sy + 4]], { w: 1.6 });
  pill(440, 424, '[else]');
  // the shortcut from the shop, dashed
  flowArrow(quad(onRing(ANG.shop - 22, R - 6), [330, 560], [sx + 40, sy + 112]), { dashed: true, w: 1.5 });
  pill(318, 586, 'add up the rest');
  // the first deposit, and back to it for another go
  flowArrow([[ix - 96, iy + 110], [ix - 134, iy + 150], [ix - 164, iy + 190]], { w: 1.6, col: INK });
  pill(ix - 40, iy + 152, 'deposit the cash');
  flowArrow(quad([sx + 20, sy - 92], [710, 236], [ix - 40, iy - 96]), { w: 1.6, col: INK });
  pill(710, 316, 'start again');
  // the LRR can change only before the deposit
  flowArrow([[ix + 70, iy - 44], [ix + 128, iy - 28], [ix + 130, iy + 26], [ix + 82, iy + 36]], { w: 1.4, col: INK });
  pill(ix + 110, iy - 128, 'change LRR');

  // start
  out.push(`<circle cx="${ix + 20}" cy="252" r="6" fill="${INK}"/>`);
  flowArrow([[ix + 20, 258], [ix + 12, iy - 88]], { w: 1.4, col: INK });

  for (const id of ['cash', ...RING, 'settled']) station(id);
  group('id="cash-bundle"', () => { const [x, y] = cashAt(AT); bundle(x, y, 1.15); });

  title('money creation', 'One deposit, many loans');
  subtitle('each deposit: the LRR share is kept, the rest is lent and comes back');
  status(NAMES[AT], AT === 'cash' ? `LRR ${pct(V.r)} · multiplier ${mOf(V.r)}` : `deposits ${rs(V.D)} · lent ${rs(V.L)}`);
  footnote('Illustrative: the textbook model behind the Credit / Money Creation simulation in EconSim Pro: a first deposit of Rs 5,000 and a Legal Reserve Ratio (LRR) of 20% or 10%. Banks keep only the legal reserve and lend the rest, and every loan comes back to a bank as a deposit (the public holds no extra cash). Deposits under Rs 1,000 are added up in one go, so deposits rise to 1 / LRR times the first deposit and reserves to the first deposit.');
  finish();
}

function cashAt(id) { const [x, y] = centre(id), r = radius(id); return [x - r * 0.78, y - r * 0.62]; }

// the bundle's way between two places, as sheet points
function wayOf(a, b) {
  const A = cashAt(a), B = cashAt(b);
  if (a === 'cash') return [A, [OFF.cash[0] - 134, OFF.cash[1] + 150], B];
  if (b === 'cash') return [A, [710, 250], B];
  if (b === 'settled' && a === 'shop') return [A, [330, 540], B];
  if (b === 'settled') return [A, onRing(DIAMOND, R + 30), B];
  const a0 = ANG[a], a1 = ANG[b] < ANG[a] ? ANG[b] + 360 : ANG[b];
  return [A, ...arc(a0 + 14, a1 - 14, R + 30, 3), B];
}

function init(ctx) {
  const $ = id => document.getElementById(id);
  const redraw = () => { draw(21); ctx.state(AT); };
  const go = (to, change = () => {}) => {
    walk(ctx, $('cash-bundle'), spline(wayOf(AT, to), false, 6).map(p => [...at(...p), 0]), { bob: 3, then: () => { change(); AT = to; redraw(); } });
  };
  const step = (ev, to, words) => { ctx.say(words); go(to, () => { V = EFFECT[ev](V); }); };
  ctx.button('next step', () => {
    if (AT === 'settled') return ctx.no('Every deposit is added. Press start again.');
    if (AT === 'cash') return step('deposit the cash', 'bank', `A household deposits ${rs(D0)} of cash in a bank.`);
    if (AT === 'bank') return step('keep the reserve', 'reserve', `The bank keeps ${rs(V.r * V.amt)} (LRR ${pct(V.r)}) of the ${rs(V.amt)} in reserve.`);
    if (AT === 'reserve') return step('lend the rest', 'loan', `It lends the other ${rs((1 - V.r) * V.amt)} to a borrower.`);
    if (AT === 'loan') return step('spend the loan', 'shop', `The borrower spends the ${rs((1 - V.r) * V.amt)} at a shop.`);
    const next = EFFECT['bank the sales'](V);
    if (next.done) {
      ctx.say(`The next deposit is under ${rs(MIN)}. Every later one is added up in one go.`);
      return go('settled', () => { V = next; });
    }
    ctx.say(`The shop banks its sales: deposit ${next.n} is ${rs(next.amt)}.`);
    go('bank', () => { V = next; });
  });
  ctx.button('add up the rest', () => {
    if (AT !== 'shop') return ctx.no('Finish the round first. The rest is added up at the shop.');
    ctx.say(`The deposits still to come add up to ${rs((1 - V.r) * V.amt / V.r)}. Deposits reach ${rs(D0 * mOf(V.r))} in all.`);
    go('settled', () => { V = EFFECT['add up the rest'](V); });
  });
  ctx.button('change LRR', () => {
    if (AT !== 'cash') return ctx.no('Set the LRR before the cash is deposited.');
    V = EFFECT['change LRR'](V); redraw();
    ctx.say(`LRR ${pct(V.r)}: the money multiplier is ${mOf(V.r)}.`);
  });
  ctx.button('start again', () => {
    if (AT !== 'settled') return ctx.no('Add up the rest first.');
    ctx.say('Back to the first deposit, with the same LRR.');
    go('cash', () => { V = EFFECT['start again'](V); });
  });
  ctx.hint('Press Play all for three deposits and the sum, or take it step by step.');
  redraw();

  // the story: three deposits walked one by one, then the rest added up
  const EVENTS = ['deposit the cash', 'keep the reserve', 'lend the rest', 'spend the loan', 'bank the sales', 'keep the reserve', 'lend the rest', 'spend the loan',
    'bank the sales', 'keep the reserve', 'lend the rest', 'spend the loan', 'add up the rest', 'start again'];
  const TO = { 'deposit the cash': 'bank', 'keep the reserve': 'reserve', 'lend the rest': 'loan', 'spend the loan': 'shop', 'bank the sales': 'bank', 'add up the rest': 'settled', 'start again': 'cash' };
  const STORY = [['cash', fresh(LRRS[0])]];
  for (const ev of EVENTS) STORY.push([TO[ev], EFFECT[ev](STORY[STORY.length - 1][1])]);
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
