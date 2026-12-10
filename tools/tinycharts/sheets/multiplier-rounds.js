// The investment multiplier, round by round (CBSE Class XII Macro, Unit 3, XII-A-U3-MULTIPLIER:
// Determination of Income and Employment). A new factory is ordered once;
// that spending becomes someone's income, a share of it is saved, the rest
// is spent at the shops, and the shops' sales become the next round. Each
// round is MPC times the one before, so the rounds shrink and the total
// settles at k = 1 / (1 - MPC) times the new investment.
// Same numbers as the macro-multiplier simulation in js/simulations.js.
const ABOUT = 'a loop of spending, and the one way off it';
const DI = 20, MIN = 1, MPCS = [0.8, 0.6];
const C0 = [720, 836], R = 320, RD = 84;
const ANG = { produce: -45, income: 45, save: 135, spend: 225 };
const RING = ['produce', 'income', 'save', 'spend'];
const OFF = { invest: [1196, 404], settled: [222, 404] };
const DIAMOND = 270;
const NAMES = { invest: 'the new factory', produce: 'firms make goods', income: 'wages and profits', save: 'into the bank', spend: 'at the shops', settled: 'the new equilibrium' };
const NOTES = { invest: 'new investment, once', produce: 'output worth this round', income: 'the round becomes income', save: '1 - MPC of it is saved', spend: 'MPC of it is spent', settled: 'income up k times' };
const TINT = { invest: '#ece3cf', produce: '#e3e6ee', income: '#f3e6c4', save: '#dfe9cf', spend: '#ece0e4', settled: '#e3ebe6' };
let AT = 'invest';

// ---- the model: the same steps as multiplier-rounds.check.mjs
const fresh = c => ({ c, r: 0, inc: 0, Y: 0, S: 0, C: 0, done: false });
const finalize = v => {
  const nx = v.c * v.inc;
  return { ...v, Y: v.Y + nx / (1 - v.c), S: v.S + nx, C: v.C + v.c * nx / (1 - v.c), inc: 0, done: true };
};
const EFFECT = {
  'change MPC': v => fresh(v.c === MPCS[0] ? MPCS[1] : MPCS[0]),
  'place the order': v => ({ ...fresh(v.c), r: 1, inc: DI }),
  'pay out': v => ({ ...v, Y: v.Y + v.inc }),
  'save a part': v => ({ ...v, S: v.S + (1 - v.c) * v.inc }),
  'spend the rest': v => ({ ...v, C: v.C + v.c * v.inc }),
  'next round': v => (v.c * v.inc < MIN ? finalize(v) : { ...v, r: v.r + 1, inc: v.c * v.inc }),
  'add up the rest': v => finalize(v),
  'start again': v => fresh(v.c),
};
let V = fresh(MPCS[0]);
const kOf = c => 1 / (1 - c);
const f1 = v => (Math.round(v * 10) / 10).toFixed(1);
const kText = c => String(Math.round(kOf(c) * 100) / 100);
// every round walked one by one: DI, DI c, DI c^2, ... while at least MIN
const roundsOf = c => { const a = []; for (let x = DI; x >= MIN; x *= c) a.push(x); return a; };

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

const SCENES = {
  invest() {
    ground('#e2d6bb');
    put(20, 0, () => { for (const [x, y] of [[-60, 30], [-50, 44], [-62, 52]]) box(x, y, 0, 12, 8, 6, { left: PAL.brick, top: '#d99a83', marks: false }); });
    put(40, 0, () => {
      box(-30, -40, 0, 56, 44, 18, { left: PAL.stone, top: '#e9e4da', marks: false });
      for (const [x, y] of [[-30, -40], [26, -40], [-30, 4], [26, 4]]) line([P(x, y, 18), P(x, y, 46)], { w: 1.2, col: PAL.bark, over: 0 });
      rule([[P(-30, 4, 32), P(26, 4, 32)], [P(26, -40, 32), P(26, 4, 32)], [P(-30, 4, 46), P(26, 4, 46)]], PAL.bark, 1);
    });
    put(10, 0, () => {
      line([P(52, -56, 0), P(52, -56, 108)], { w: 2, col: PAL.mustard, over: 0 });
      line([P(52, -56, 108), P(-26, -56, 108)], { w: 2, col: PAL.mustard, over: 0 });
      line([P(-10, -56, 108), P(-10, -56, 70)], { w: 0.8, col: INK, over: 0 });
      box(-14, -60, 62, 8, 8, 6, { left: PAL.slate, top: PAL.grey, marks: false });
    });
    put(130, 0, () => who(30, 40, { shirt: PAL.mustard, pants: PAL.navy, hair: 'cap', arm: 'out', look: -1 }));
    put(150, 0, () => who(56, 18, { shirt: PAL.mustard, pants: PAL.slate, hair: 'cap', arm: 'hold', look: -1 }));
    put(120, 0, () => who(-4, 56, { shirt: '#fffdf6', pants: PAL.bark, hair: 'short', arm: 'wave', look: 1, hold: inHand }));
    flush();
  },
  produce() {
    ground('#d9dde4');
    put(30, 0, () => {
      box(-56, -46, 0, 70, 50, 34, { left: PAL.sky, top: '#e8eef2', marks: false });
      cyl(6, -34, 34, 6, 30, PAL.brick);
    });
    put(110, 0, () => { for (const [x, y, z] of [[30, 20, 0], [44, 20, 0], [30, 34, 0], [37, 27, 12]]) box(x, y, z, 12, 12, 12, { left: PAL.wood, top: PAL.tan, marks: false }); });
    put(100, 0, () => who(10, 42, { shirt: PAL.sage, pants: PAL.navy, hair: 'bun', arm: 'hold', look: 1 }));
    put(150, 0, () => who(60, 50, { shirt: PAL.blue, pants: PAL.slate, hair: 'cap', arm: 'out', look: -1 }));
    flush();
  },
  income() {
    ground('#e6dcbf');
    put(40, 0, () => gable(-60, -40, 50, 40, 30, 18, { wall: PAL.butter, roof: PAL.brick }));
    put(40, 0, () => tree(40, -50, 20, 0, PAL.leaf));
    put(110, 0, () => who(4, 34, { shirt: PAL.rose, pants: PAL.navy, hair: 'long', arm: 'hold', look: 1, hold: inHand }));
    put(130, 0, () => who(34, 30, { shirt: PAL.lilac, pants: PAL.slate, hair: 'short', arm: 'hold', look: -1, hold: inHand }));
    put(150, 0, () => who(22, 56, { shirt: PAL.mustard, pants: PAL.bark, hair: 'bob', arm: 'wave', look: 1, kid: true }));
    flush();
  },
  save() {
    ground('#d5e2c6');
    put(30, 0, () => {
      box(-56, -44, 0, 64, 44, 6, { left: PAL.stone, top: '#ece7dd', marks: false });
      for (const x of [-48, -32, -16, 0]) cyl(x, 0, 6, 3.5, 26, '#f3efe6');
      box(-60, -48, 32, 72, 52, 8, { left: PAL.stone, top: '#ece7dd', marks: false });
    });
    put(110, 0, () => turn(40, 30, 0, [[10, 0], [11, 6], [11, 18], [8, 22], [8, 24]], '#cfe0e8', { cap: false }));
    put(120, 0, () => who(20, 44, { shirt: PAL.navy, pants: PAL.slate, hair: 'bun', arm: 'hold', look: -1, hold: inHand }));
    put(150, 0, () => who(56, 0, { shirt: '#fffdf6', pants: PAL.bark, hair: 'short', arm: 'down', look: -1 }));
    flush();
  },
  spend() {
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
    put(150, 0, () => who(50, 50, { shirt: PAL.lilac, pants: PAL.bark, hair: 'bob', arm: 'wave', look: 1, kid: true }));
    flush();
  },
  settled() {
    ground('#d7e3da');
    put(20, 0, () => gable(-64, -50, 34, 30, 24, 14, { wall: PAL.rose, roof: PAL.brick }));
    put(30, 0, () => box(0, -60, 0, 40, 30, 30, { left: PAL.sky, top: '#e8eef2', marks: false }));
    put(35, 0, () => cyl(30, -50, 30, 5, 20, PAL.brick));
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

// the centre: MPC and k, the round, the bars of every round, the totals
function counter() {
  const [x, y] = C0, c = V.c, k = kOf(c), rounds = roundsOf(c), n = rounds.length;
  out.push(`<circle cx="${x}" cy="${y}" r="172" fill="${PAPER}" stroke="${INK}" stroke-width=".9" stroke-dasharray="4 5"/>`);
  _text(x, y - 94, `MPC ${c} · k = ${kText(c)}`, { size: 15, col: LEAD, anchor: 'middle' });
  const big = AT === 'invest' ? 'before round 1' : AT === 'settled' ? 'every round added' : `round ${V.r}: ${f1(V.inc)}B`;
  _text(x, y - 58, big, { size: 26, anchor: 'middle' });
  // one bar per round, to scale: 20B is 74 px tall
  const base = y + 40, gap = 3, bw = Math.min(18, Math.floor(196 / n) - gap), x0 = x - (n * (bw + gap) - gap) / 2;
  rounds.forEach((v, i) => {
    const h = v / DI * 74, bx = x0 + i * (bw + gap), r = i + 1;
    const now = r === V.r && AT !== 'invest' && AT !== 'settled';
    const done = AT === 'settled' || r < V.r || (now && AT !== 'produce');
    out.push(`<rect x="${n1(bx)}" y="${n1(base - h)}" width="${bw}" height="${n1(h)}" fill="${now ? '#f6d9cf' : done ? '#cfe0c0' : 'none'}" stroke="${now ? RED : done ? INK : '#c4bbae'}" stroke-width="${now ? 1.6 : 0.9}"${done || now ? '' : ' stroke-dasharray="3 3"'}/>`);
  });
  out.push(`<line x1="${n1(x0 - 6)}" y1="${base}" x2="${n1(x0 + n * (bw + gap) + 3)}" y2="${base}" stroke="${INK}" stroke-width="1"/>`);
  _text(x, base + 19, `${n} rounds of 1B or more, then the rest`, { size: 12.5, col: LEAD, anchor: 'middle' });
  _text(x, base + 46, `income so far ${f1(V.Y)}B of ${f1(DI * k)}B`, { size: 15.5, anchor: 'middle' });
  _text(x, base + 68, `saved so far ${f1(V.S)}B of ${DI}B`, { size: 14, col: AT === 'save' ? RED : LEAD, anchor: 'middle' });
}

function draw(seed) {
  begin(seed);
  OX = 700; OY = 0;
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R}" fill="none" stroke="#e4d9c4" stroke-width="40"/>`);
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R + 20}" fill="none" stroke="#cdbfa7" stroke-width=".8"/>`);
  out.push(`<circle cx="${C0[0]}" cy="${C0[1]}" r="${R - 20}" fill="none" stroke="#cdbfa7" stroke-width=".8"/>`);
  counter();

  // the ring, clockwise; the diamond at the top, before the factories
  const gap = 18;
  legArrow(ANG.produce + gap, ANG.income - gap, 'pay out');
  legArrow(ANG.income + gap, ANG.save - gap, 'save a part');
  legArrow(ANG.save + gap, ANG.spend - gap, 'spend the rest');
  flowArrow(arc(ANG.spend + gap, DIAMOND - 6, R - 2, 8), { w: 1.6, col: INK });
  pill(...onRing(246, R + 44), 'next round');
  flowArrow(arc(DIAMOND + 6, ANG.produce + 360 - gap, R - 2, 8), { w: 1.6, col: INK });
  pill(...onRing(293, R + 42), '[next round 1B or more]');
  const [dx, dy] = onRing(DIAMOND), small = V.done || (AT === 'spend' && V.c * V.inc < MIN);
  group('class="diamond"', () => shape([[dx, dy - 15], [dx + 15, dy], [dx, dy + 15], [dx - 15, dy]], small ? '#f6e6e0' : '#fffdf6', { w: 1.3 }));

  // the one way off: rounds too small to walk are added up
  const [sx, sy] = OFF.settled, [ix, iy] = OFF.invest;
  flowArrow([[dx - 14, dy - 8], [560, 440], [sx + 86, sy + 4]], { w: 1.6 });
  pill(440, 424, '[else]');
  // the shortcut from the shops, dashed
  flowArrow(quad(onRing(ANG.spend - 22, R - 6), [330, 560], [sx + 40, sy + 112]), { dashed: true, w: 1.5 });
  pill(318, 586, 'add up the rest');
  // the new factory, and back to it for another go
  flowArrow([[ix - 96, iy + 110], [ix - 134, iy + 150], [ix - 164, iy + 190]], { w: 1.6, col: INK });
  pill(ix - 46, iy + 152, 'place the order');
  flowArrow(quad([sx + 20, sy - 92], [710, 236], [ix - 40, iy - 96]), { w: 1.6, col: INK });
  pill(710, 316, 'start again');
  // MPC can change only before the order
  flowArrow([[ix + 70, iy - 44], [ix + 128, iy - 28], [ix + 130, iy + 26], [ix + 82, iy + 36]], { w: 1.4, col: INK });
  pill(ix + 110, iy - 128, 'change MPC');

  // start
  out.push(`<circle cx="${ix + 20}" cy="252" r="6" fill="${INK}"/>`);
  flowArrow([[ix + 20, 258], [ix + 12, iy - 88]], { w: 1.4, col: INK });

  for (const id of ['invest', ...RING, 'settled']) station(id);
  group('id="cash"', () => { const [x, y] = cashAt(AT); bundle(x, y, 1.15); });

  title('the multiplier', 'One order, many incomes');
  subtitle('a new factory, then each round of spending is MPC times the last');
  status(NAMES[AT], AT === 'invest' ? `MPC ${V.c} · k = ${kText(V.c)}` : `income ${f1(V.Y)}B · saved ${f1(V.S)}B`);
  footnote('Illustrative: a made-up economy with the numbers of the Investment Multiplier simulation in EconSim Pro: new investment of 20B (rupees billion), MPC 0.8 or 0.6. Rounds under 1B are added up in one go, so income rises by k = 1 / (1 - MPC) times the new investment, and new saving equals it.');
  finish();
}

function cashAt(id) { const [x, y] = centre(id), r = radius(id); return [x - r * 0.78, y - r * 0.62]; }

// the bundle's way between two places, as sheet points
function wayOf(a, b) {
  const A = cashAt(a), B = cashAt(b);
  if (a === 'invest') return [A, [OFF.invest[0] - 134, OFF.invest[1] + 150], B];
  if (b === 'invest') return [A, [710, 250], B];
  if (b === 'settled' && a === 'spend') return [A, [330, 540], B];
  if (b === 'settled') return [A, onRing(DIAMOND, R + 30), B];
  const a0 = ANG[a], a1 = ANG[b] < ANG[a] ? ANG[b] + 360 : ANG[b];
  return [A, ...arc(a0 + 14, a1 - 14, R + 30, 3), B];
}

function init(ctx) {
  const $ = id => document.getElementById(id);
  const redraw = () => { draw(15); ctx.state(AT); };
  const go = (to, change = () => {}) => {
    walk(ctx, $('cash'), spline(wayOf(AT, to), false, 6).map(p => [...at(...p), 0]), { bob: 3, then: () => { change(); AT = to; redraw(); } });
  };
  const step = (ev, to, words) => { ctx.say(words); go(to, () => { V = EFFECT[ev](V); }); };
  ctx.button('next step', () => {
    if (AT === 'settled') return ctx.no('Every round is added. Press start again.');
    if (AT === 'invest') return step('place the order', 'produce', `A ${DI}B order for a new factory. Builders get to work.`);
    if (AT === 'produce') return step('pay out', 'income', `${f1(V.inc)}B of output is paid out as wages, rent, interest and profit.`);
    if (AT === 'income') return step('save a part', 'save', `${f1((1 - V.c) * V.inc)}B (1 - MPC) of the ${f1(V.inc)}B is saved.`);
    if (AT === 'save') return step('spend the rest', 'spend', `${f1(V.c * V.inc)}B (MPC) of it is spent at the shops.`);
    const next = EFFECT['next round'](V);
    if (next.done) {
      ctx.say(`The next round is under ${MIN}B. Every later round is added up in one go.`);
      return go('settled', () => { V = next; });
    }
    ctx.say(`The shops' sales are round ${next.r}: ${f1(next.inc)}B of new output.`);
    go('produce', () => { V = next; });
  });
  ctx.button('add up the rest', () => {
    if (AT !== 'spend') return ctx.no('Finish the round first. The rest is added up at the shops.');
    ctx.say(`The rounds still to come add up to ${f1(V.c * V.inc / (1 - V.c))}B. Income rises ${f1(DI * kOf(V.c))}B in all.`);
    go('settled', () => { V = EFFECT['add up the rest'](V); });
  });
  ctx.button('change MPC', () => {
    if (AT !== 'invest') return ctx.no('Set the MPC before the order is placed.');
    V = EFFECT['change MPC'](V); redraw();
    ctx.say(`MPC ${V.c}: the multiplier k is ${kText(V.c)}.`);
  });
  ctx.button('start again', () => {
    if (AT !== 'settled') return ctx.no('Add up the rest first.');
    ctx.say('Back to the order, with the same MPC.');
    go('invest', () => { V = EFFECT['start again'](V); });
  });
  ctx.hint('Press Play all for three rounds and the sum, or take it step by step.');
  redraw();

  // the story: three rounds walked one by one, then the rest added up
  const EVENTS = ['place the order', 'pay out', 'save a part', 'spend the rest', 'next round', 'pay out', 'save a part', 'spend the rest',
    'next round', 'pay out', 'save a part', 'spend the rest', 'add up the rest', 'start again'];
  const TO = { 'place the order': 'produce', 'pay out': 'income', 'save a part': 'save', 'spend the rest': 'spend', 'next round': 'produce', 'add up the rest': 'settled', 'start again': 'invest' };
  const STORY = [['invest', fresh(MPCS[0])]];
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
