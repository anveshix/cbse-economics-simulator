// ══════════════════════════════════════════════════════════════
// Cutaway scenes (js/cutaway.js), in a simulated page (jsdom).
// Runs as part of `npm test`.
//
// 1. The Correlation scene's maths: Karl Pearson's r by deviations
//    matches the textbook formula, each story has the sign it teaches,
//    "mixed-up days" weakens it, and no count goes below zero.
// 2. The scene opens at the top of the Correlation lab, is removed when
//    another lab opens, and every button works in English and Hindi.
//
// CW_DUMP=dir writes the scene as SVG for a look.
// ══════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SCRIPTS = [
    'js/state-machine.js', 'js/curriculum-data.js', 'js/panel-collapse.js', 'js/transition-layer.js',
    'js/sim-engine.js', 'js/datalab-engine.js', 'js/explorer-engine.js', 'js/live-graph.js', 'js/flipbook.js', 'js/cutaway.js', 'js/graph-export.js',
    'js/simulations.js', 'js/simulations_extended.js', 'js/simulations_statistics_datalab.js', 'js/simulations_macro_datalab.js',
    'js/i18n_engine.js', 'js/i18n_hi.js', 'js/i18n_hi_extended.js', 'js/i18n_hi_statistics.js',
    'js/i18n_hi_metrics.js', 'js/i18n_hi_charts.js'
];

function openPage(lang) {
    const { JSDOM } = require('jsdom');
    const body = `<div class="sim-left"><div class="canvas-shell" id="canvas-shell"><canvas id="sim-canvas"></canvas><div id="sim-dom-overlay"></div></div><div id="controls-panel"></div></div>
        <div id="concept-body"></div><div id="readings-body"></div><div id="formula-body"></div><div id="challenge-body"></div>`;
    const pre = `let currentLang = ${JSON.stringify(lang)}; var currentSim = null; function localize(v){ if (v && typeof v === 'object') return (currentLang==='hi' && v.hi) ? v.hi : v.en; return v == null ? '' : String(v); }`;
    const scripts = SCRIPTS.map(f => `<script>${fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<\/script>/g, '<\\/script>')}</script>`).join('\n');
    const errors = [];
    const dom = new JSDOM(`<!DOCTYPE html><html><head></head><body>${body}<script>${pre}</script>${scripts}</body></html>`, {
        runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.test/',
        beforeParse(w) {
            w.Plotly = { react: () => Promise.resolve(), purge() {} };
            w.HTMLElement.prototype.scrollIntoView = function () {};
            w.matchMedia = () => ({ matches: true, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
            w.addEventListener('error', e => errors.push(e.message));
        }
    });
    const w = dom.window;
    w.eval('if (typeof mergeSimTranslations === "function") mergeSimTranslations();');
    w.__errors = errors;
    return w;
}
function click(w, el) { el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); }

module.exports = function testCutaway({ ok }) {
    try { require.resolve('jsdom'); } catch (e) { ok(false, 'Cutaway: jsdom is not installed (run npm ci)'); return; }
    const cw = require(path.join(ROOT, 'js', 'cutaway.js'));
    const hasHindi = s => /[\u0900-\u097F]/.test(s);

    // ── Every text has English and Hindi ──
    Object.keys(cw.CW_TEXT).forEach(k => {
        const p = cw.CW_TEXT[k];
        ok(Array.isArray(p) && p.length === 2 && p[0] && hasHindi(p[1]), `Cutaway: "${k}" has English and Hindi text`);
    });
    // ── The kite bazaar: text in both languages and the lab's own numbers ──
    Object.keys(cw.CWM_TEXT).forEach(k => {
        const p = cw.CWM_TEXT[k];
        ok(Array.isArray(p) && p.length === 2 && p[0] && hasHindi(p[1]), `Cutaway: market text "${k}" has English and Hindi`);
    });
    cw.CWM_FORM_IDS.forEach(id => ok(hasHindi(cw.CWM_FORMS[id].hi) && cw.CWM_FORMS[id].chip, `Cutaway: market form ${id} has a chip and a Hindi name`));
    [[1, 20, 60, 40], [3, 20, 40, 60], [10, 20, 27.27, 72.73], [30, 20, 22.58, 77.42], [1, 60, 80, 20]].forEach(([n, mc, P, Q]) => {
        const m = cw.cwmMarket(n, mc);
        ok(Math.abs(m.P - P) < 0.01 && Math.abs(m.Q - Q) < 0.01 && Math.abs(m.q * n - m.Q) < 1e-9 && Math.abs(m.gap - (m.P - mc)) < 1e-9, `Cutaway: ${n} sellers at cost ₹${mc} gives price ₹${P}, ${Q} kites (got ₹${m.P.toFixed(2)})`);
    });
    ok(cw.cwmForm(1) === 'mono' && cw.cwmForm(2) === 'oligo' && cw.cwmForm(10) === 'oligo' && cw.cwmForm(11) === 'many', 'Cutaway: 1 seller is a monopoly, 2 to 10 an oligopoly, more is many sellers');
    ok(cw.CWM_QUIZ.opts.filter(o => o.ok).length === 1, 'Cutaway: the market question has one right answer');

    cw.CW_STORY_IDS.forEach(id => {
        const s = cw.CW_STORIES[id];
        ok([s.chip, s.x, s.y, s.unit, s.msg].every(p => p[0] && hasHindi(p[1])), `Cutaway: the ${id} story has English and Hindi for every line`);
    });
    ok(cw.CW_QUIZ.opts.filter(o => o.ok).length === 1 && [cw.CW_QUIZ.q, ...cw.CW_QUIZ.opts.flatMap(o => [o.t, o.why])].every(p => hasHindi(p[1])),
        'Cutaway: the look-and-answer question has one right answer and Hindi text');

    // ── Karl Pearson's r ──
    // Textbook example: X = 1..5, Y = 2,4,5,4,5 gives Σxy = 6, Σx² = 10, Σy² = 6, r = 6/√60.
    const t = cw.cwPearson([1, 2, 3, 4, 5], [2, 4, 5, 4, 5]);
    ok(Math.abs(t.sxy - 6) < 1e-9 && Math.abs(t.sxx - 10) < 1e-9 && Math.abs(t.syy - 6) < 1e-9 && Math.abs(t.r - 6 / Math.sqrt(60)) < 1e-12,
        `Cutaway: Karl Pearson's r by deviations matches the textbook working (r = ${t.r.toFixed(4)})`);
    ok(Math.abs(cw.cwPearson([1, 2, 3], [6, 4, 2]).r + 1) < 1e-12, 'Cutaway: a perfect falling line gives r = −1');
    ok(cw.cwPearson([1, 2, 3], [5, 5, 5]).r === 0, 'Cutaway: a flat Y gives r = 0, not a divide-by-zero');

    // Each story teaches the sign it says, and more mixed-up days weakens it.
    const r = (id, k) => { const d = cw.cwData(id, k); return cw.cwPearson(d.xs, d.ys).r; };
    ok(r('tea', 0) < -0.99 && r('tea', 0.3) < -0.9, `Cutaway: tea and heat is strongly negative (r = ${r('tea', 0.3).toFixed(2)} at 30%)`);
    ok(r('kulfi', 0) > 0.99 && r('kulfi', 0.3) > 0.9, `Cutaway: kulfi and heat is strongly positive (r = ${r('kulfi', 0.3).toFixed(2)} at 30%)`);
    ok(r('rain', 0.3) > 0.85, `Cutaway: umbrellas and pakodas move together (r = ${r('rain', 0.3).toFixed(2)} at 30%)`);
    ok([0, 0.3, 0.6, 1].every(k => Math.abs(r('paper', k)) < 0.2), 'Cutaway: newspapers and heat stay near zero at every setting');
    ['tea', 'kulfi', 'rain'].forEach(id => {
        const a = [0, 0.3, 0.6, 1].map(k => Math.abs(r(id, k)));
        ok(a[0] > a[1] && a[1] > a[2] && a[2] > a[3], `Cutaway: more mixed-up days weakens ${id} (|r| ${a.map(v => v.toFixed(2)).join(' → ')})`);
    });
    // The hidden cause: both sides of the rain story follow rain itself.
    const d30 = cw.cwData('rain', 0.3);
    ok(cw.cwPearson(cw.CW_RAIN, d30.xs).r > 0.9 && cw.cwPearson(cw.CW_RAIN, d30.ys).r > 0.9, 'Cutaway: rain drives both umbrellas and pakodas (the hidden cause)');
    ok(cw.CW_STORY_IDS.every(id => [0, 0.5, 1].every(k => { const d = cw.cwData(id, k); return d.xs.length === 12 && d.ys.length === 12 && [...d.xs, ...d.ys].every(v => Number.isInteger(v) && v >= 0); })),
        'Cutaway: every story gives 12 whole, non-negative counts at every setting');
    ok(cw.cwWords(-0.96).kind === 'neg' && cw.cwWords(0.92).kind === 'pos' && cw.cwWords(0.08).kind === 'zero' && cw.cwWords(-0.96).strength[0] === 'very strong',
        'Cutaway: the words for r match its size and sign');

    // ── Dispersion: the numbers ──
    ['title', 'sub', 'spread', 'big', 'pavilion', 'board', 'more', 'same', 'example'].forEach(k => ok(hasHindi(cw.CWD_TEXT[k][1]), `Cutaway: dispersion "${k}" has Hindi text`));
    cw.CWD_MEASURE_IDS.forEach(id => ok(hasHindi(cw.CWD_MEASURES[id].msg[1]) && hasHindi(cw.CWD_MEASURES[id].chip[1]), `Cutaway: the ${id} measure has English and Hindi`));
    ok(cw.CWD_QUIZ.opts.filter(o => o.ok).length === 1, 'Cutaway: the dispersion question has one right answer');
    const dm = (spread, big, who) => cw.cwdMeasures(cw.cwdData(spread, big)[who]);
    const A = dm(1, false, 'a'), B = dm(1, false, 'b');
    ok(A.mean === 40 && [0, 0.2, 0.4, 0.6, 0.8, 1].every(sp => dm(sp, false, 'b').mean === 40 && cw.cwdData(sp, false).b.every(Number.isInteger)),
        "Cutaway: both batters average 40 and Meena's scores stay whole at every ups-and-downs setting");
    // Hand-worked: Raju sorted 36,37,38,39,40,40,41,42,43,44 → Q1 = 37 + 0.75 = 37.75, Q3 = 42 + 0.25 = 42.25.
    ok(A.range === 8 && A.q1 === 37.75 && A.q3 === 42.25 && A.qd === 2.25 && Math.abs(A.sd - Math.sqrt(60 / 10)) < 1e-12,
        `Cutaway: Raju's Range 8, QD 2.25 and σ = √6 match the hand working (σ = ${A.sd.toFixed(3)})`);
    // Meena sorted 5,10,15,25,45,50,50,60,65,75 → Q1 = 10 + 0.75×5 = 13.75, Q3 = 60 + 0.25×5 = 61.25; Σ(x−x̄)² = 5450.
    ok(B.range === 70 && B.q1 === 13.75 && B.q3 === 61.25 && B.qd === 23.75 && B.sumSq === 5450 && Math.abs(B.cv - Math.sqrt(545) / 40 * 100) < 1e-9,
        `Cutaway: Meena's Range 70, QD 23.75, σ = √545 and CV match the hand working (CV ${B.cv.toFixed(1)}%)`);
    ok(dm(0, false, 'b').sd === 0 && dm(0, false, 'b').range === 0, 'Cutaway: with no ups and downs Meena scores 40 every time, so every measure is 0');
    const Bbig = dm(1, true, 'b');
    const grow = k => Bbig[k] / B[k];
    ok(Bbig.max === 100 && grow('range') > grow('sd') && grow('sd') > grow('qd') && grow('qd') < 1.2,
        `Cutaway: one big innings stretches Range most, then σ, and QD least (×${grow('range').toFixed(2)}, ×${grow('sd').toFixed(2)}, ×${grow('qd').toFixed(2)})`);
    // The lab's own quartile rule gives the same Q1 and Q3.
    const corrLabLike = xs => { const s = xs.slice().sort((p, q) => p - q); const q = p => { const pos = Math.min(Math.max(p * (s.length + 1), 1), s.length); const lo = Math.floor(pos), f = pos - lo; return s[lo - 1] + (s[Math.min(lo, s.length - 1)] - s[lo - 1]) * f; }; return [q(0.25), q(0.75)]; };
    ok(corrLabLike(cw.cwdData(1, false).a).join() === [A.q1, A.q3].join(), 'Cutaway: quartiles follow the same NCERT (N+1)/4 rule as the Dispersion lab');

    // ── In the page ──
    ['en', 'hi'].forEach(lang => {
        const w = openPage(lang);
        const doc = w.document;
        const sims = w.eval('SIMS');
        const corr = sims.find(x => x.id === 'stats-correlation');
        w.currentSim = corr;
        w.renderSim(corr);
        const card = doc.querySelector('.cw-card');
        ok(!!card, `Cutaway (${lang}): the Correlation lab opens with the chai stall scene`);
        if (!card) { w.close(); return; }
        const left = doc.querySelector('.sim-left');
        ok(left.firstElementChild === card, `Cutaway (${lang}): the scene sits at the top, above the lab's graph and table`);
        ok(doc.querySelectorAll('.cw-chip').length === 4 && doc.querySelectorAll('.cw-chip[aria-pressed="true"]').length === 1, `Cutaway (${lang}): four stories, one picked`);
        const svg = () => doc.getElementById('cw-svg');
        const dots = () => svg().querySelectorAll('.cw-dot').length;
        const rText = () => doc.getElementById('cw-rtext').textContent;
        ok(dots() === 12 && rText() === `r = ${'−0.96'}`, `Cutaway (${lang}): tea shows 12 dots and r = −0.96 (${rText()})`);
        ok(/−0\.96/.test(doc.querySelector('.cw-meaning').textContent), `Cutaway (${lang}): the meaning card states the same r`);
        if (lang === 'hi') ok(/ऋणात्मक/.test(doc.querySelector('.cw-meaning').textContent) && /चाय की टपरी/.test(card.textContent), 'Cutaway (hi): the scene reads in Hindi');
        else ok(/very strong negative \(बहुत प्रबल ऋणात्मक\)/.test(doc.querySelector('.cw-meaning').textContent), 'Cutaway (en): English with the Hindi term in brackets');

        // The working table adds up to the same r.
        const formula = doc.querySelector('.cw-formula').textContent;
        ok(/= −0\.96$/.test(formula.trim()) && doc.querySelectorAll('.cw-table tbody tr').length === 12, `Cutaway (${lang}): the Karl Pearson working ends in r = −0.96 over 12 months`);

        // Step through months.
        click(w, doc.getElementById('cw-step'));
        ok(dots() === 1 && rText() === 'r = …', `Cutaway (${lang}): +1 month after a full year starts again at one dot, r waits for 3 points`);
        click(w, doc.getElementById('cw-step')); click(w, doc.getElementById('cw-step'));
        ok(dots() === 3 && /^r = [−\d]/.test(rText()), `Cutaway (${lang}): at three months r appears (${rText()})`);

        // Stories.
        const pick = id => click(w, doc.querySelector(`.cw-chip[data-story="${id}"]`));
        pick('kulfi'); ok(rText() === 'r = 0.96' && dots() === 12, `Cutaway (${lang}): kulfi gives r = 0.96`);
        pick('rain'); ok(rText() === 'r = 0.92' && svg().textContent.includes(lang === 'hi' ? 'छिपा कारण' : 'Hidden cause'), `Cutaway (${lang}): umbrellas and pakodas give r = 0.92 and name the hidden cause`);
        pick('paper'); ok(rText() === 'r = 0.08', `Cutaway (${lang}): newspapers give r = 0.08`);
        // Mixed-up days.
        pick('tea');
        const mix = doc.getElementById('cw-mix');
        mix.value = '100'; mix.dispatchEvent(new w.Event('input', { bubbles: true }));
        ok(rText() === 'r = −0.69' && doc.getElementById('cw-mixv').textContent === '100%', `Cutaway (${lang}): 100% mixed-up days weakens tea to r = −0.69`);
        mix.value = '0'; mix.dispatchEvent(new w.Event('input', { bubbles: true }));
        ok(rText() === 'r = −1.00', `Cutaway (${lang}): 0% gives a perfect line, r = −1.00`);

        // Play the year (timer) and pause.
        const play = doc.getElementById('cw-play');
        click(w, play);
        ok(dots() === 1 && /⏸/.test(play.textContent), `Cutaway (${lang}): Play starts the year from January`);
        click(w, play);
        ok(/▶/.test(play.textContent), `Cutaway (${lang}): pressing again pauses`);

        // The look-and-answer question.
        const opts = doc.querySelectorAll('.cw-opt');
        click(w, opts[1]);
        ok(opts[1].classList.contains('wrong') && doc.querySelector('.cw-why').classList.contains('wrong'), `Cutaway (${lang}): a wrong answer is marked and explained`);
        click(w, opts[0]);
        ok(opts[0].classList.contains('right') && !opts[1].classList.contains('wrong'), `Cutaway (${lang}): the right answer turns green`);

        // Hide and show.
        click(w, doc.getElementById('cw-hide'));
        ok(doc.getElementById('cw-inner').hidden && doc.getElementById('cw-hide').getAttribute('aria-expanded') === 'false', `Cutaway (${lang}): the scene can be hidden`);
        click(w, doc.getElementById('cw-hide'));
        ok(!doc.getElementById('cw-inner').hidden, `Cutaway (${lang}): and shown again`);

        // The lab's own table and graph are still there.
        ok(!!doc.querySelector('#controls-panel .datalab-table'), `Cutaway (${lang}): the lab's own data table is still below`);

        if (process.env.CW_DUMP) {
            fs.mkdirSync(process.env.CW_DUMP, { recursive: true });
            ['tea', 'rain'].forEach(id => {
                pick(id);
                mix.value = '30'; mix.dispatchEvent(new w.Event('input', { bubbles: true }));
                fs.writeFileSync(path.join(process.env.CW_DUMP, `cutaway-${id}-${lang}.svg`), svg().outerHTML.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
            });
        }

        // ── The Dispersion lab's scene ──
        const disp = sims.find(x => x.id === 'stats-dispersion');
        w.currentSim = disp;
        w.renderSim(disp);
        const dcard = doc.querySelector('.cw-card');
        ok(!!dcard && doc.querySelectorAll('.cw-card').length === 1 && doc.querySelector('.sim-left').firstElementChild === dcard, `Cutaway (${lang}): the Dispersion lab opens with the cricket scene, replacing the chai stall`);
        if (dcard) {
            const res = () => doc.getElementById('cwd-result').textContent;
            const verdict = () => doc.getElementById('cwd-verdict').textContent;
            const nm = lang === 'hi' ? ['राजू', 'मीना'] : ['Raju', 'Meena'];
            ok(res().includes(`${nm[0]} 2.4`) && res().includes(`${nm[1]} 23.3`) && verdict().startsWith(nm[0]), `Cutaway (${lang}): SD shows Raju 2.4 and Meena 23.3, Raju more consistent (${res()})`);
            ok(svg().querySelectorAll('.cw-stick').length === 20, `Cutaway (${lang}): SD draws a stick from each of the 20 dots to its mean`);
            const pickM = id => click(w, doc.querySelector(`.cw-chip[data-measure="${id}"]`));
            pickM('range'); ok(res().includes(`${nm[0]} 8`) && res().includes(`${nm[1]} 70`) && svg().querySelectorAll('.cw-stick').length === 0, `Cutaway (${lang}): Range shows 8 and 70`);
            click(w, doc.getElementById('cwd-big'));
            ok(res().includes(`${nm[1]} 95`) && doc.getElementById('cwd-big').getAttribute('aria-pressed') === 'true', `Cutaway (${lang}): one big innings stretches Meena's Range to 95`);
            pickM('qd'); ok(res().includes(`${nm[1]} 26.9`), `Cutaway (${lang}): her QD only moves to 26.9`);
            click(w, doc.getElementById('cwd-big'));
            pickM('cv'); ok(res().includes('6.1%') && res().includes('58.4%'), `Cutaway (${lang}): CV shows 6.1% and 58.4%`);
            const sp = doc.getElementById('cwd-spread');
            sp.value = '0'; sp.dispatchEvent(new w.Event('input', { bubbles: true }));
            ok(res().includes(`${nm[1]} 0%`) && verdict().startsWith(nm[1]), `Cutaway (${lang}): with no ups and downs Meena's CV is 0% and she is the steadier one`);
            sp.value = '100'; sp.dispatchEvent(new w.Event('input', { bubbles: true }));
            click(w, doc.getElementById('cwd-step'));
            ok(res().includes('…') && svg().querySelectorAll('circle.cw-dot').length === 2, `Cutaway (${lang}): +1 innings after all ten starts again at innings 1`);
            const dplay = doc.getElementById('cwd-play');
            click(w, dplay); ok(/⏸/.test(dplay.textContent), `Cutaway (${lang}): Play the innings starts`); click(w, dplay);
            ok(/=\s*2\.4/.test(doc.querySelector('#cw-work-body').textContent) && /5450/.test(doc.querySelector('#cw-work-body').textContent.replace(/,/g, '')), `Cutaway (${lang}): the working shows σ = 2.4 for Raju and Σ(x − x̄)² = 5450 for Meena`);
            const dopts = doc.querySelectorAll('.cw-opt');
            click(w, dopts[0]); ok(dopts[0].classList.contains('right'), `Cutaway (${lang}): Raju is the right answer to the look question`);
            if (lang === 'hi') ok(/मानक विचलन/.test(dcard.textContent) && /परिक्षेपण/.test(dcard.textContent), 'Cutaway (hi): the cricket scene reads in Hindi');
            if (process.env.CW_DUMP) {
                pickM('sd'); fs.writeFileSync(path.join(process.env.CW_DUMP, `dispersion-sd-${lang}.svg`), svg().outerHTML.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
                pickM('qd'); fs.writeFileSync(path.join(process.env.CW_DUMP, `dispersion-qd-${lang}.svg`), svg().outerHTML.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
            }
        }

        // ── The Market Structures lab's scene ──
        const mkt = sims.find(x => x.id === 'micro-market-structures');
        w.currentSim = mkt;
        w.renderSim(mkt);
        const mcard = doc.querySelector('.cw-card');
        ok(!!mcard && doc.querySelectorAll('.cw-card').length === 1 && doc.querySelector('.sim-left').firstElementChild === mcard, `Cutaway (${lang}): the Market Structures lab opens with the kite bazaar scene`);
        if (mcard) {
            const mres = () => doc.getElementById('cwm-result').textContent;
            const nIn = doc.getElementById('cwm-n'), mcIn = doc.getElementById('cwm-mc');
            const setRange = (el, v) => { el.value = String(v); el.dispatchEvent(new w.Event('input', { bubbles: true })); };
            ok(mres().includes('₹60') && mres().includes('₹40'), `Cutaway (${lang}): one seller at cost ₹20 charges ₹60, ₹40 above cost (${mres()})`);
            ok(doc.querySelector('.cw-chip[data-form="mono"]').getAttribute('aria-pressed') === 'true', `Cutaway (${lang}): the Monopoly chip starts pressed`);
            ok(doc.getElementById('cwm-remove').disabled && !doc.getElementById('cwm-add').disabled, `Cutaway (${lang}): −1 is off at one seller, +1 is on`);
            click(w, doc.getElementById('cwm-add')); click(w, doc.getElementById('cwm-add'));
            ok(nIn.value === '3' && mres().includes('₹40') && mres().includes('₹20'), `Cutaway (${lang}): +1 twice gives 3 sellers at ₹40 (${mres()})`);
            ok(doc.querySelector('.cw-chip[data-form="oligo"]').getAttribute('aria-pressed') === 'true', `Cutaway (${lang}): 3 sellers presses the Oligopoly chip`);
            setRange(nIn, 10); ok(mres().includes('₹27.3'), `Cutaway (${lang}): 10 sellers charge ₹27.3 (${mres()})`);
            click(w, doc.querySelector('.cw-chip[data-form="many"]'));
            ok(nIn.value === '30' && mres().includes('₹22.6') && doc.getElementById('cwm-add').disabled, `Cutaway (${lang}): the many-sellers chip jumps to 30 sellers at ₹22.6, and +1 is off`);
            click(w, doc.querySelector('.cw-chip[data-form="mono"]'));
            setRange(mcIn, 60);
            ok(doc.getElementById('cwm-mcv').textContent === '₹60' && mres().includes('₹80') && mres().includes('₹20'), `Cutaway (${lang}): at cost ₹60 the monopoly price is ₹80 (${mres()})`);
            setRange(mcIn, 20);
            const work = () => doc.querySelector('#cw-work-body').textContent;
            ok(/27\.3/.test(work()) && /22\.6/.test(work()) && doc.querySelectorAll('#cw-work-body tr.cw-now').length === 1, `Cutaway (${lang}): the working table lists the prices and marks the current row`);
            setRange(nIn, 4);
            ok(doc.querySelector('#cw-work-body tr.cw-now') && /36/.test(doc.querySelector('#cw-work-body tr.cw-now').textContent), `Cutaway (${lang}): a seller count not in the table (4, ₹36) gets its own row`);
            ok(svg().querySelectorAll('.cw-dot.cw-new').length === 1, `Cutaway (${lang}): the blackboard marks the current price with one dot`);
            const mplay = doc.getElementById('cwm-play');
            click(w, mplay); ok(/⏸/.test(mplay.textContent), `Cutaway (${lang}): Open the bazaar starts`); click(w, mplay);
            ok(!/⏸/.test(mplay.textContent), `Cutaway (${lang}): pressing again pauses it`);
            const mopts = doc.querySelectorAll('.cw-opt');
            click(w, mopts[0]); ok(mopts[0].classList.contains('right'), `Cutaway (${lang}): "1 to 10 sellers" is the right answer`);
            if (lang === 'hi') ok(/एकाधिकार/.test(mcard.textContent) && /अल्पाधिकार/.test(mcard.textContent), 'Cutaway (hi): the kite bazaar reads in Hindi');
            ok(!!doc.querySelector('#controls-panel .lg-card, #controls-panel [class*="live-graph"], .sim-left [class*="lg-"]') || !!w.eval('LIVE_GRAPHS')['micro-market-structures'], `Cutaway (${lang}): the live graph is still registered alongside the scene`);
            ok(!!w.eval('FLIPBOOKS')['micro-market-structures'], `Cutaway (${lang}): the flipbook pages are still registered alongside the scene`);
            if (process.env.CW_DUMP) {
                [[1, 20], [3, 20], [8, 20], [30, 20], [1, 60]].forEach(([n, mc]) => {
                    setRange(mcIn, mc); setRange(nIn, n);
                    fs.writeFileSync(path.join(process.env.CW_DUMP, `markets-${n}-${mc}-${lang}.svg`), svg().outerHTML.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
                });
            }
        }

        // Opening another lab removes the scene.
        const other = sims.find(x => x.id === 'stats-central-tendency') || sims.find(x => !w.eval('CUTAWAYS')[x.id] && x.mode === 'datalab');
        w.currentSim = other;
        w.renderSim(other);
        ok(!doc.querySelector('.cw-card'), `Cutaway (${lang}): opening ${other.id} removes the scene`);
        ok(!w.eval('cutawayAvailable(SIMS.find(x => x.id === "micro-price-controls"))'), `Cutaway (${lang}): labs without a scene stay as they were`);
        ok(w.__errors.length === 0, `Cutaway (${lang}): no page errors${w.__errors.length ? ': ' + w.__errors.join('; ') : ''}`);
        w.close();
    });
};

if (require.main === module) {
    let passed = 0, failed = 0;
    module.exports({ ok(c, msg) { if (c) passed++; else { failed++; console.error('✗ ' + msg); } } });
    console.log(`cutaway: ${passed} passed, ${failed} failed`);
    if (failed) process.exit(1);
}
