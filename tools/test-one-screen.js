// Page-breaking (js/fit-pager.js) and progress rules (js/progress.js):
// the pure parts, run without a browser. The layout itself is checked in
// tools/smoke.js. Called from tools/test-curriculum.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const load = (file, names) => {
    const ctx = vm.createContext({ console, setTimeout, clearTimeout, localStorage: { getItem: () => null, setItem() {} } });
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', file), 'utf8') + `\n;globalThis.__x = { ${names} };`, ctx, { filename: file });
    return ctx.__x;
};

module.exports = function testOneScreen({ ok, SIMS }) {
    // ── page breaks ──
    const { fitPagerBreaks } = load('fit-pager.js', 'fitPagerBreaks');
    const lines = (n, h, top = 0) => Array.from({ length: n }, (_, i) => ({ top: top + i * h, bottom: top + (i + 1) * h, keep: false }));
    const cuts = (starts, boxes) => starts.slice(1).filter(y => boxes.some(b => b.top < y - 1 && b.bottom > y + 1));
    const arr = x => Array.from(x);

    ok(arr(fitPagerBreaks(lines(5, 20), 100, 100)).join() === '0', 'fit pager: content that fits stays on one page');
    const text = lines(50, 20), p = arr(fitPagerBreaks(text, 1000, 190));
    ok(cuts(p, text).length === 0, 'fit pager: no page ends in the middle of a text line');
    ok(p.every((y, i) => (i + 1 < p.length ? p[i + 1] : 1000) - y <= 190), 'fit pager: nothing falls between two pages');
    const card = { top: 100, bottom: 220, keep: true };
    ok(arr(fitPagerBreaks([...lines(5, 20), card, ...lines(6, 20, 100)], 300, 180))[1] === 100, 'fit pager: a card that fits on a page moves to the next page whole');
    const tall = arr(fitPagerBreaks([{ top: 0, bottom: 1000, keep: false }], 1000, 200));
    ok(tall.length === 5 && tall.every((y, i) => y === i * 200), 'fit pager: one block taller than a page is still shown completely');
    let bad = 0;
    for (let s = 1; s <= 300; s++) { // mixed heights, pseudo-random but repeatable
        let y = 0, r = s; const boxes = [];
        while (y < 1500) { r = (r * 1103515245 + 12345) % 2147483648; const h = 12 + r % 130; boxes.push({ top: y, bottom: y + h, keep: r % 3 === 0 }); y += h + r % 9; }
        const st = arr(fitPagerBreaks(boxes, y, 240));
        if (cuts(st, boxes.filter(b => !b.keep)).length || st.some((v, i) => i && (v <= st[i - 1] || v - st[i - 1] > 240)) || y - st[st.length - 1] > 241) bad++;
    }
    ok(bad === 0, `fit pager: 300 mixed layouts page forward, lose nothing and cut nothing (${bad} bad)`);

    // ── progress rules ──
    const P = load('progress.js', 'progressXP, progressLevel, progressModules, progressCounts, PROGRESS_BADGES, PROGRESS_RULES');
    const lab = (used, best) => ({ used, best, runs: 1 });
    ok(P.progressXP({ labs: {}, lives: {} }) === 0, 'progress: starts at 0 XP');
    ok(P.progressXP({ labs: { a: lab(true, 1) }, lives: {} }) === 100, 'progress: a lab used and a full quiz score is the 100 XP shown on the lab');
    ok(P.progressXP({ labs: { a: lab(false, 0.5) }, lives: { x: 1 } }) === 90, 'progress: half a quiz (40) + one Living World (50) = 90 XP');
    const L = P.progressLevel(1234);
    ok(L.level === 3 && L.into === 234, 'progress: 1234 XP is level 3 with 234 of 500 done');
    const all = { labs: {}, lives: {} };
    SIMS.forEach(s => { all.labs[s.id] = lab(true, 0.6); });
    const mods = P.progressModules(all, SIMS);
    ok(Object.values(mods).reduce((n, m) => n + m.total, 0) === SIMS.length && Object.values(mods).every(m => m.passed === m.total), 'progress: 60% passes; every lab counts in exactly one book');
    const earned = (state, id) => P.PROGRESS_BADGES.find(b => b.id === id).test(P.progressCounts(state, SIMS, 10));
    ok(earned(all, 'all') && earned(all, 'mod-stats') && !earned(all, 'perfect'), 'progress: passing every lab earns the syllabus badges, not the perfect-score badge');
    const miss = JSON.parse(JSON.stringify(all)); miss.labs[SIMS.find(s => s.module === 'stats').id].best = 0.59;
    ok(!earned(miss, 'mod-stats') && !earned(miss, 'all') && earned(miss, 'mod-micro'), 'progress: one lab at 59% holds back only its own book and the whole-syllabus badge');
};
