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

        // Opening another lab removes the scene.
        const other = sims.find(x => x.id === 'stats-dispersion') || sims.find(x => x.id !== 'stats-correlation' && x.mode === 'datalab');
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
