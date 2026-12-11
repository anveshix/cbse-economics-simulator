// Classroom codec: round-trips, tamper detection, hostile input, formula-injection-safe CSV,
// and every shipped sim id/control survives an assignment round-trip.
const vm = require('vm');
module.exports = function ({ context, ok, SIMS }) {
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
};
