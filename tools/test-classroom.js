// Classroom codec: round-trips, tamper detection, hostile input, formula-injection-safe CSV,
// and every shipped sim id/control survives an assignment round-trip.
const vm = require('vm');
module.exports = function ({ context, ok: okRaw, SIMS }) {
    // The shared harness's ok() is (condition, label); this file reads better label-first.
    const ok = (label, cond, detail) => okRaw(!!cond, detail === undefined ? label : `${label} — ${detail}`);
    const C = vm.runInContext('Classroom', context);
    const eq = (n, a, b) => ok(n, JSON.stringify(a) === JSON.stringify(b), `${JSON.stringify(a)} vs ${JSON.stringify(b)}`);
    const a = C.decodeAssignment(C.encodeAssignment({ simId: 'micro-ppf', lang: 'hi', controls: { x: 3.5, m: 'on' }, note: 'पहले predict करें ✓' }));
    eq('classroom: assignment round-trip (Hindi note)', a, { simId: 'micro-ppf', lang: 'hi', controls: { x: 3.5, m: 'on' }, note: 'पहले predict करें ✓' });
    ['', 'x', '!!', 'A', 'eyJ2IjoyfQ', null].forEach(j => ok('classroom: junk assignment → null', C.decodeAssignment(j) === null));
    ok('classroom: markup stripped from note', !/[<>]/.test(C.decodeAssignment(C.encodeAssignment({ simId: 's', note: '<img onerror=x>' })).note));
    const code = C.encodeTicket({ simId: 'micro-ppf', name: 'Asha', score: 7, total: 10, day: 20261211, lang: 'en' });
    const t = C.decodeTicket(code);
    ok('classroom: ticket round-trip', t.ok && t.score === 7 && t.total === 10 && t.name === 'Asha' && t.simId === 'micro-ppf');
    const parts = code.split('.');
    const forged = C.encodeTicket({ simId: 'micro-ppf', name: 'Asha', score: 10, total: 10 }).split('.')[1];
    ok('classroom: edited payload fails checksum', C.decodeTicket(`ES1.${forged}.${parts[2]}`).reason === 'checksum');
    ok('classroom: score clamped to total', C.decodeTicket(C.encodeTicket({ simId: 's', name: '', score: 99, total: 5 })).score === 5);
    const sum = C.summarise(`${code} ${code} bad ${C.encodeTicket({ simId: 'micro-ppf', name: 'Ravi', score: 3, total: 10 })}`);
    ok('classroom: duplicates counted once, junk counted', sum.rows.length === 2 && sum.duplicates === 1 && sum.bad === 1 && sum.bySim['micro-ppf'].pct === 50);
    ok('classroom: CSV neutralises formulas', C.toCSV([{ name: '=HYPERLINK("x")', simId: 's', score: 1, total: 2, day: 0 }]).includes("\"'=HYPERLINK"));
    let bad = 0;
    SIMS.forEach(s => { const r = C.decodeAssignment(C.encodeAssignment({ simId: s.id })); if (!r || r.simId !== s.id) bad++; });
    ok('classroom: every sim id round-trips', bad === 0);
    // ── missed topics ───────────────────────────────────────
    const mk = (n, score, missed) => C.encodeTicket({ simId: 'micro-ppf', name: n, score, total: 10, missed });
    const m = C.decodeTicket(mk('A', 8, ['XI-B-U5-DEMAND', 'XI-B-U5-DEMAND']));
    eq('classroom: missed topics round-trip', m.missed, ['XI-B-U5-DEMAND', 'XI-B-U5-DEMAND']);
    ok('classroom: ticket without missed still decodes (old tickets)', C.decodeTicket(mk('B', 10)).missed.length === 0);
    ok('classroom: hostile topic ids dropped', C.decodeTicket(mk('C', 9, ['<script>', 'a b', 'OK-1'])).missed.join() === 'OK-1');
    const rawBad = C.encodeTicket({ simId: 's', name: 'x', score: 9, total: 10, missed: ['A', 'B', 'C'] });
    ok('classroom: more misses than wrong answers is rejected', rawBad.startsWith('ES1.') && C.decodeTicket(rawBad).ok === false);
    const sm = C.summarise([mk('A', 8, ['T1', 'T1']), mk('B', 9, ['T1']), mk('C', 9, ['T2'])].join('\n'));
    ok('classroom: topic heatmap counts students once, wrong answers all', sm.byTopic.T1.students === 2 && sm.byTopic.T1.wrong === 3 && sm.byTopic.T2.students === 1);
    ok('classroom: CSV carries missed topics', C.toCSV(sm.rows).includes('T1 T1'));

    // ── PREDICT confidence bets (js/calibration.js) ─────────
    const K = vm.runInContext('Calibration', context);
    const mem = () => { const d = {}; return { getItem: k => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); } }; };
    const st = mem();
    K.record('a', 3, false, st); K.record('a', 3, true, st); K.record('b', 1, true, st); K.record('b', 2, true, st);
    const S = K.stats(st);
    ok('calibration: stats count per confidence level', S[3].n === 2 && S[3].right === 1 && S[1].n === 1 && S[2].right === 1);
    ok('calibration: invalid level not stored', K.record('a', 9, true, st) === false && K.load(st).length === 4);
    const junk = mem(); junk.setItem(K.KEY, '{"x":1}');
    ok('calibration: corrupt storage reads as empty', K.load(junk).length === 0);
    for (let i = 0; i < 250; i++) K.record('a', 2, true, st);
    ok('calibration: history capped', K.load(st).length === 200);
    ok('calibration: feedback matrix', K.feedbackKind(3, false) === 'sureWrong' && K.feedbackKind(3, true) === 'sureRight' && K.feedbackKind(1, true) === 'guessRight' && K.feedbackKind(1, false) === 'guessWrong' && K.feedbackKind(2, true) === null);
    const HI = vm.runInContext('I18N_HI', context);
    ['gl.confLabel', 'gl.confGuess', 'gl.confFairly', 'gl.confSure', 'gl.fbSureWrong', 'gl.fbSureRight', 'gl.fbGuessRight', 'gl.fbGuessWrong', 'gl.fbCalib'].forEach(k =>
        ok('calibration: Hindi for ' + k, /[\u0900-\u097F]/.test(HI[k] || '')));
    ok('calibration: Hindi keeps {r}/{n} placeholders', HI['gl.fbCalib'].includes('{r}') && HI['gl.fbCalib'].includes('{n}'));
};
