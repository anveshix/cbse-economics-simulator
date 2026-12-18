// ══════════════════════════════════════════════════════════════
// Flipbook (js/flipbook.js) and the Price Controls live graph, in a
// simulated page (jsdom). Runs as part of `npm test`.
//
// 1. Every number a textbook page states is checked against the sim's
//    own compute(), so the pages can never drift from the model.
// 2. The book opens above the sliders, turns pages (buttons, keys,
//    swipe), sets the sliders to each page's example, lights a page's
//    star only once its "Try" is done, and grades the quiz.
// 3. The live graph: dragging the dashed line moves the ctrl slider,
//    dragging the demand grip shifts demand, keys step by ₹5.
//
// FB_DUMP=dir writes the graph as SVG (English and Hindi) for a look.
// ══════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SCRIPTS = [
    'js/state-machine.js', 'js/curriculum-data.js', 'js/panel-collapse.js', 'js/transition-layer.js',
    'js/sim-engine.js', 'js/datalab-engine.js', 'js/explorer-engine.js', 'js/live-graph.js', 'js/flipbook.js', 'js/graph-export.js',
    'js/simulations.js', 'js/simulations_extended.js', 'js/simulations_statistics_datalab.js', 'js/simulations_macro_datalab.js',
    'js/i18n_engine.js', 'js/i18n_hi.js', 'js/i18n_hi_extended.js', 'js/i18n_hi_statistics.js',
    'js/i18n_hi_metrics.js', 'js/i18n_hi_charts.js'
];

function openPage(lang, size) {
    const { JSDOM } = require('jsdom');
    const body = `<div id="controls-panel"></div><div class="canvas-shell"><canvas id="sim-canvas"></canvas><div id="sim-dom-overlay"></div></div>
        <div id="readings-body"></div><div id="formula-body"></div><div id="challenge-body"></div>`;
    const pre = `let currentLang = ${JSON.stringify(lang)}; var currentSim = null; function localize(v){ if (v && typeof v === 'object') return (currentLang==='hi' && v.hi) ? v.hi : v.en; return v == null ? '' : String(v); }`;
    const scripts = SCRIPTS.map(f => `<script>${fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<\/script>/g, '<\\/script>')}</script>`).join('\n');
    const dom = new JSDOM(`<!DOCTYPE html><html><head></head><body>${body}<script>${pre}</script>${scripts}</body></html>`, {
        runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.test/',
        beforeParse(w) {
            w.Plotly = { react: () => Promise.resolve(), purge() {} };
            w.HTMLElement.prototype.scrollIntoView = function () {};
        }
    });
    const w = dom.window;
    if (size) {
        const ov = w.document.getElementById('sim-dom-overlay');
        Object.defineProperty(ov, 'clientWidth', { get: () => size[0] });
        Object.defineProperty(ov, 'clientHeight', { get: () => size[1] });
    }
    w.eval('if (typeof mergeSimTranslations === "function") mergeSimTranslations();');
    return w;
}
function pointer(w, el, type, x, y) {
    const e = new w.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 });
    Object.defineProperty(e, 'pointerId', { value: 1 });
    el.dispatchEvent(e);
}
function key(w, el, k) { el.dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); }
function click(w, el) { el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true })); }
function center(el) {
    const m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(el.getAttribute('transform') || '');
    return m ? { x: +m[1], y: +m[2] } : { x: 0, y: 0 };
}

module.exports = function testFlipbook({ ok }) {
    try { require.resolve('jsdom'); } catch (e) { ok(false, 'Flipbook: jsdom is not installed (run npm ci)'); return; }
    const fb = require(path.join(ROOT, 'js', 'flipbook.js'));

    // Every text has English and Hindi.
    Object.keys(fb.FB_TEXT).forEach(k => {
        const p = fb.FB_TEXT[k];
        ok(Array.isArray(p) && p.length === 2 && p[0] && p[1] && p[0] !== p[1], `Flipbook: "${k}" has English and Hindi text`);
    });
    Object.keys(fb.FLIPBOOKS).forEach(id => {
        fb.FLIPBOOKS[id].forEach((pg, i) => {
            const pairs = [pg.title, pg.body, pg.try].filter(Boolean);
            (pg.quiz || []).forEach(q => { pairs.push(q.q); q.options.forEach(o => { pairs.push(o.t, o.why); }); });
            ok(pairs.every(p => Array.isArray(p) && p[0] && p[1] && /[\u0900-\u097F]/.test(p[1])), `Flipbook: ${id} page ${i + 1} has English and Hindi for every line`);
            (pg.quiz || []).forEach((q, qi) => ok(q.options.filter(o => o.ok).length === 1, `Flipbook: ${id} quiz ${qi + 1} has exactly one right answer`));
        });
    });

    // ── The numbers on the Price Controls pages come from compute() ──
    const pageW = openPage('en');
    const sim = pageW.eval('SIMS').find(x => x.id === 'micro-price-controls');
    const pages = fb.FLIPBOOKS['micro-price-controls'];
    const run = (ctrl, demandShift) => sim.compute({ ctrl, demandShift });
    const eq = run(60, 0).traces[5];
    ok(eq.x[0] === 40 && eq.y[0] === 60, 'Flipbook: page 1, the market clears at ₹60 and 40 units');
    const c40 = run(40, 0).metrics;
    ok(c40.isCeiling && c40.gap === 40, 'Flipbook: page 2, a ₹40 ceiling leaves a shortage of 40 (Qd 60, Qs 20)');
    ok(/60 units/.test(pages[1].body[0]) && /only 20/.test(pages[1].body[0]) && /of 40/.test(pages[1].body[0]), 'Flipbook: page 2 text says 60, 20 and 40');
    ok(run(50, 0).metrics.gap === 20 && pages[1].check({ ctrl: 50, demandShift: 0 }, run(50, 0).metrics) && !pages[1].check({ ctrl: 40, demandShift: 0 }, c40), 'Flipbook: page 2 task (shortage of 20) is met only at ₹50');
    ok(/₹80/.test(pages[2].body[0]) && 100 - (40 - 20) === 80, 'Flipbook: page 3, buyers would pay ₹80 for the 20 units sold at ₹40');
    const f80 = run(80, 0).metrics;
    ok(!f80.isCeiling && f80.gap === 40 && /of 40/.test(pages[3].body[0]), 'Flipbook: page 4, an ₹80 floor leaves a surplus of 40');
    ok(pages[3].check({ ctrl: 70, demandShift: 0 }, run(70, 0).metrics) && !pages[3].check({ ctrl: 50, demandShift: 0 }, run(50, 0).metrics), 'Flipbook: page 4 task (surplus of 20) is met at ₹70, not by a ₹50 ceiling');
    ok(run(50, -15).metrics.gap > 0.5 && run(50, -20).metrics.gap < 0.5, 'Flipbook: page 5, a ₹50 ceiling stops binding once demand falls by 20');
    ok(pages[4].check({ ctrl: 50, demandShift: -20 }, run(50, -20).metrics) && !pages[4].check({ ctrl: 50, demandShift: -10 }, run(50, -10).metrics), 'Flipbook: page 5 task is met only when the shortage is gone');
    ok(pages[5].quiz[0].options.find(o => o.ok).t[0] === `${c40.gap} units`, 'Flipbook: quiz answer matches compute() (40 units)');
    const seen = {};
    ok(!pages[0].check({ ctrl: 60, demandShift: 0 }, run(60, 0).metrics, seen), 'Flipbook: page 1 is not done just by opening the lab');
    pages[0].check({ ctrl: 35, demandShift: 0 }, run(35, 0).metrics, seen);
    ok(pages[0].check({ ctrl: 60, demandShift: 0 }, run(60, 0).metrics, seen), 'Flipbook: page 1 is done after going down and back to ₹60');
    pageW.close();

    // ── The book and the live graph in the page ──
    ['en', 'hi'].forEach(lang => {
        const size = process.env.FB_SIZE ? process.env.FB_SIZE.split('x').map(Number) : null;
        const w = openPage(lang, size);
        const doc = w.document;
        const s = w.eval('SIMS').find(x => x.id === 'micro-price-controls');
        w.currentSim = s;
        w.buildControls(s);
        w.renderSimChart(s);
        const book = doc.getElementById('fb-book');
        ok(!!book, `Flipbook (${lang}): Price Controls shows textbook pages`);
        if (!book) { w.close(); return; }
        const firstRow = doc.querySelector('#controls-panel .control-row');
        ok(firstRow && (book.compareDocumentPosition(firstRow) & w.Node.DOCUMENT_POSITION_FOLLOWING), `Flipbook (${lang}): the pages sit above the sliders`);
        ok(doc.querySelectorAll('#fb-count .fb-dot').length === 6, `Flipbook (${lang}): six page dots`);
        ok(doc.getElementById('fb-prev').disabled && !doc.getElementById('fb-next').disabled, `Flipbook (${lang}): Previous is off on page 1`);
        if (lang === 'hi') ok(/पन्ना 1/.test(book.textContent) && /संतुलन/.test(book.textContent), 'Flipbook (hi): the page reads in Hindi');

        const svg = () => doc.querySelector('#sim-dom-overlay svg.lg-svg');
        ok(!!svg(), `Live Graph (${lang}): Price Controls draws a live graph`);
        if (!svg()) { w.close(); return; }
        ok(svg().querySelectorAll('.lg-handle').length === 2, `Live Graph (${lang}): two grips, the price line and the demand curve`);
        const dump = tag => {
            if (!process.env.FB_DUMP) return;
            const css = fs.readFileSync(path.join(ROOT, 'css', 'live-graph.css'), 'utf8');
            const vb = svg().getAttribute('viewBox').split(' ');
            fs.writeFileSync(path.join(process.env.FB_DUMP, `price-controls-${lang}-${tag}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[2]}" height="${vb[3]}" viewBox="${vb.join(' ')}"><style>${css}</style>${svg().innerHTML}</svg>`);
        };
        dump('eq');

        if (lang === 'en') {
            ok(/At equilibrium ₹60/.test(svg().textContent) && /Market clears/.test(svg().textContent), 'Live Graph: at ₹60 the line sits at equilibrium and the market clears');
            // Page 2 sets the ₹40 ceiling.
            click(w, doc.getElementById('fb-next'));
            ok(w.eval('simEngineState.ctrl') === 40 && doc.getElementById('ctl-ctrl').value === '40', 'Flipbook: page 2 sets the slider to the ₹40 ceiling');
            dump('ceiling');
            ok(/Ceiling ₹40/.test(svg().textContent) && /Shortage = 40 units/.test(svg().textContent), 'Live Graph: ₹40 ceiling shows a shortage of 40');
            ok(/Black market ₹80/.test(svg().textContent), 'Live Graph: the black-market price for the 20 units sold is ₹80');
            ok(!doc.querySelector('#fb-book .fb-try.is-done'), 'Flipbook: page 2 is not done yet');
            // Drag the price line up by ₹10: ₹50 ceiling, shortage 20, page done.
            const grip = svg().querySelector('.lg-ctrl-grip');
            const c = center(grip);
            const y50 = c.y - (c.y - Number(svg().querySelector('.lg-eqdot').getAttribute('cy'))) / 2;
            pointer(w, grip, 'pointerdown', c.x, c.y);
            pointer(w, svg(), 'pointermove', c.x, y50);
            pointer(w, svg(), 'pointerup', c.x, y50);
            ok(w.eval('simEngineState.ctrl') === 50 && doc.getElementById('ctl-ctrl').value === '50', `Live Graph: dragging the price line moves the slider (now ₹${w.eval('simEngineState.ctrl')})`);
            ok(/Shortage = 20 units/.test(svg().textContent), 'Live Graph: shortage falls to 20');
            ok(!!doc.querySelector('#fb-book .fb-try.is-done') && /1\/6/.test(doc.getElementById('fb-stars').textContent), 'Flipbook: doing the task on the graph lights page 2\'s star');
            ok(!!svg().querySelector('.lg-ctrl-ghost'), 'Live Graph: the old price line stays as a faint ghost');
            // Keys on the line grip.
            svg().querySelector('.lg-ctrl-grip').focus();
            key(w, doc.activeElement, 'ArrowUp');
            ok(w.eval('simEngineState.ctrl') === 55, 'Live Graph: up arrow raises the price line by ₹5');
            key(w, doc.activeElement, 'End');
            ok(w.eval('simEngineState.ctrl') === 100 && /Floor ₹100/.test(svg().textContent), 'Live Graph: End moves the line to ₹100, a price floor');
            // Demand grip shifts demand.
            svg().querySelector('.lg-demand-grip').focus();
            key(w, doc.activeElement, 'ArrowDown');
            ok(w.eval('simEngineState.demandShift') === -5 && doc.getElementById('ctl-demandShift').value === '-5', 'Live Graph: down arrow on the demand grip shifts demand down by 5');
            // Swipe to page 4: the floor example.
            const pageEl = doc.getElementById('fb-page');
            pointer(w, pageEl, 'pointerdown', 300, 50);
            pointer(w, pageEl, 'pointerup', 200, 55);
            ok(/Page 3 of 6/.test(book.textContent) && w.eval('simEngineState.ctrl') === 40 && w.eval('simEngineState.demandShift') === 0, 'Flipbook: a left swipe turns to page 3 and resets its example');
            click(w, doc.getElementById('fb-next'));
            ok(/Surplus = 40 units/.test(svg().textContent) && ((size && size[0] < 560) || /Govt buys the surplus/.test(svg().textContent)), 'Live Graph: page 4 shows the ₹80 floor with a surplus of 40');
            dump('floor');
            // Last page: the quiz.
            click(w, doc.getElementById('fb-next'));
            click(w, doc.getElementById('fb-next'));
            ok(doc.getElementById('fb-next').disabled && doc.querySelectorAll('.fb-opt').length === 5, 'Flipbook: the last page is the quick check');
            click(w, doc.querySelector('.fb-opt[data-q="0"][data-o="0"]'));
            ok(!!doc.querySelector('.fb-opt.wrong') && /Not quite/.test(book.textContent), 'Flipbook: a wrong answer says why');
            click(w, doc.querySelector('.fb-opt[data-q="0"][data-o="1"]'));
            click(w, doc.querySelector('.fb-opt[data-q="1"][data-o="0"]'));
            ok(doc.querySelectorAll('.fb-opt.right').length === 2 && /2\/6/.test(doc.getElementById('fb-stars').textContent), 'Flipbook: both answers right lights the quiz page\'s star');
            // Rebuilding the lab keeps the open page and its example.
            w.buildControls(s);
            ok(/Page 6 of 6/.test(doc.getElementById('fb-book').textContent), 'Flipbook: rebuilding the controls keeps the open page');
        }
        w.close();
    });

    // ── Forms of Market: numbers come from compute() ──
    {
        const wm = openPage('en');
        const ms = wm.eval('SIMS').find(x => x.id === 'micro-market-structures');
        const mk = fb.FLIPBOOKS['micro-market-structures'];
        const at = (mc, n) => ms.compute({ mc, n }).metrics;
        const r1 = v => Math.round(v * 10) / 10;
        ok(mk && mk.length === 6, 'Flipbook: Market Structures has six pages');
        ok(at(20, 1).P === 60 && at(20, 1).Q === 40 && /₹60/.test(mk[0].body[0]) && /40 units/.test(mk[0].body[0]) && /₹40 above cost/.test(mk[0].body[0]), 'Flipbook: page 1 monopoly numbers (₹60, 40 units, ₹40 above cost) match the model');
        ok(r1(at(20, 2).P) === 46.7 && /₹46\.7/.test(mk[1].body[0]), 'Flipbook: page 2 says ₹46.7 for 2 firms');
        ok(at(20, 8).P < 30 && at(20, 7).P >= 30 && mk[1].check({ mc: 20, n: 8 }, at(20, 8)) && !mk[1].check({ mc: 20, n: 9 }, at(20, 9)), 'Flipbook: page 2 task (smallest N below ₹30) is met only at 8 firms');
        ok(r1(at(20, 10).P) === 27.3 && /₹27\.3/.test(mk[2].body[0]), 'Flipbook: page 3 says ₹27.3 for 10 firms');
        ok(at(20, 26).P - 20 <= 3 && at(20, 25).P - 20 > 3 && mk[2].check({ mc: 20, n: 26 }, at(20, 26)) && !mk[2].check({ mc: 20, n: 10 }, at(20, 10)), 'Flipbook: page 3 task (within ₹3 of cost) needs 26 firms');
        ok(r1(at(20, 30).P) === 22.6 && /₹22\.6/.test(mk[3].body[0]) && /₹2\.6 above cost/.test(mk[3].body[0]), 'Flipbook: page 4 says ₹22.6, ₹2.6 above cost');
        ok(r1(at(40, 30).P) === 41.9 && /₹41\.9/.test(mk[4].body[0]) && at(40, 1).P === 70, 'Flipbook: page 5 says ₹41.9, and one firm at ₹40 cost charges ₹70');
        ok(mk[5].quiz[0].options.find(o => o.ok).t[0] === `₹${at(20, 1).P} a unit`, 'Flipbook: the quiz answer for one firm matches the model');
        mk.forEach((pg, i) => { if (pg.set && pg.check) ok(!pg.check(pg.set, ms.compute(pg.set).metrics, {}), `Flipbook: Market Structures page ${i + 1} is not done just by opening it`); });
        wm.close();
    }

    // ── Forms of Market in the page: book, live graph, drag and keys ──
    ['en', 'hi'].forEach(lang => {
        const size = process.env.FB_SIZE ? process.env.FB_SIZE.split('x').map(Number) : null;
        const w = openPage(lang, size);
        const doc = w.document;
        const s = w.eval('SIMS').find(x => x.id === 'micro-market-structures');
        w.currentSim = s;
        w.buildControls(s);
        w.renderSimChart(s);
        const svg = () => doc.querySelector('#sim-dom-overlay svg.lg-svg');
        const dump = tag => {
            if (!process.env.FB_DUMP) return;
            const css = fs.readFileSync(path.join(ROOT, 'css', 'live-graph.css'), 'utf8');
            const vb = svg().getAttribute('viewBox').split(' ');
            fs.writeFileSync(path.join(process.env.FB_DUMP, `markets-${lang}-${tag}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[2]}" height="${vb[3]}" viewBox="${vb.join(' ')}"><style>${css}</style>${svg().innerHTML}</svg>`);
        };
        const book = doc.getElementById('fb-book');
        ok(!!book && doc.querySelectorAll('#fb-count .fb-dot').length === 6, `Flipbook (${lang}): Market Structures shows six textbook pages`);
        ok(!!svg() && svg().querySelectorAll('.lg-handle').length === 2, `Live Graph (${lang}): Market Structures draws with a firms point and a cost line grip`);
        if (!book || !svg()) { w.close(); return; }
        if (lang === 'hi') {
            ok(/एकाधिकार/.test(svg().textContent) && /एकाधिकार/.test(book.textContent), 'Live Graph (hi): the graph and the page read in Hindi');
            w.close();
            return;
        }
        dump('mono');
        ok(/Monopoly: 1 firm/.test(svg().textContent) && /Price ₹60, quantity 40/.test(svg().textContent) && /Above cost ₹40/.test(svg().textContent), 'Live Graph: one firm shows monopoly, ₹60, quantity 40 and ₹40 above cost');
        // Drag the firms point one step right.
        const grip = svg().querySelector('.lg-firm-grip');
        const c = center(grip);
        const mcGrip = svg().querySelector('.lg-mc-grip');
        const step = (center(mcGrip).x + 14 - 52) / 30;
        pointer(w, grip, 'pointerdown', c.x, c.y);
        pointer(w, svg(), 'pointermove', c.x + step, c.y);
        pointer(w, svg(), 'pointerup', c.x + step, c.y);
        ok(w.eval('simEngineState.n') === 2 && doc.getElementById('ctl-n').value === '2', `Live Graph: dragging the point right adds a firm (now ${w.eval('simEngineState.n')})`);
        ok(/Oligopoly: 2 firms/.test(svg().textContent) && !!svg().querySelector('.lg-ghost-dot'), 'Live Graph: 2 firms reads oligopoly and leaves a ghost of the old point');
        ok(!!doc.querySelector('#fb-book .fb-try.is-done') && /1\/6/.test(doc.getElementById('fb-stars').textContent), 'Flipbook: adding the second firm lights page 1\'s star');
        // Keys.
        svg().querySelector('.lg-firm-grip').focus();
        key(w, doc.activeElement, 'End');
        ok(w.eval('simEngineState.n') === 30 && /Many sellers|Near perfect competition/.test(svg().textContent), 'Live Graph: End jumps to 30 firms, near perfect competition');
        dump('many');
        svg().querySelector('.lg-mc-grip').focus();
        key(w, doc.activeElement, 'ArrowUp');
        ok(w.eval('simEngineState.mc') === 25 && doc.getElementById('ctl-mc').value === '25', 'Live Graph: up arrow on the cost line raises cost by ₹5');
        w.close();
    });

    // Other simulators have no book.
    const w2 = openPage('en');
    const other = w2.eval('SIMS').find(x => x.id === 'macro-money-creation');
    w2.currentSim = other;
    w2.buildControls(other);
    ok(!w2.document.getElementById('fb-book'), 'Flipbook: labs without a book show none');
    w2.close();
};

if (require.main === module) {
    let failed = 0, passed = 0;
    module.exports({ ok(cond, msg) { if (cond) passed++; else { failed++; console.log('FAIL', msg); } } });
    console.log(`flipbook: ${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
}
