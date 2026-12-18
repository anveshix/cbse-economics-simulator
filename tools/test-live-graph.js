// ══════════════════════════════════════════════════════════════
// Live Graph (js/live-graph.js) in a simulated page (jsdom).
// Runs as part of `npm test`. It opens each Statistics Data Lab the way
// the app does (renderDataLab), then drags dots and bars and presses
// arrow keys, and checks that the table, Live Readings and the graph all
// move together and agree with each lab's own calculate().
//
// jsdom has no layout, so the SVG is drawn at its fallback size and a
// pointer's clientX/clientY are read as SVG units.
//
// LG_DUMP=dir node tools/test-live-graph.js writes each graph as an SVG
// file (English and Hindi) for a visual check.
// ══════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SCRIPTS = [
    'js/state-machine.js', 'js/curriculum-data.js', 'js/panel-collapse.js', 'js/transition-layer.js',
    'js/sim-engine.js', 'js/datalab-engine.js', 'js/explorer-engine.js', 'js/live-graph.js', 'js/graph-export.js',
    'js/simulations.js', 'js/simulations_extended.js', 'js/simulations_statistics_datalab.js', 'js/simulations_macro_datalab.js',
    'js/i18n_engine.js', 'js/i18n_hi.js', 'js/i18n_hi_extended.js', 'js/i18n_hi_statistics.js',
    'js/i18n_hi_metrics.js', 'js/i18n_hi_charts.js'
];
const LIVE_IDS = ['stats-correlation', 'stats-central-tendency', 'stats-index-numbers', 'stats-data-organisation', 'stats-data-presentation'];

function openPage(lang, opts) {
    const { JSDOM } = require('jsdom');
    const o = opts || {};
    const body = `<div id="controls-panel"></div><div class="canvas-shell"><canvas id="sim-canvas"></canvas><div id="sim-dom-overlay"></div></div>
        <div id="readings-body"></div><div id="formula-body"></div><div id="challenge-body"></div>`;
    const pre = `let currentLang = ${JSON.stringify(lang)}; var currentSim = null; function localize(v){ if (v && typeof v === 'object') return (currentLang==='hi' && v.hi) ? v.hi : v.en; return v == null ? '' : String(v); }`;
    const scripts = SCRIPTS.map(f => `<script>${fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<\/script>/g, '<\\/script>')}</script>`).join('\n');
    const dom = new JSDOM(`<!DOCTYPE html><html><head></head><body>${body}<script>${pre}</script>${scripts}</body></html>`, {
        runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.test/',
        beforeParse(w) {
            w.Plotly = { react: () => Promise.resolve(), purge() {} };
            if (o.classic) w.localStorage.setItem('econsim-classic-chart', '1');
            w.HTMLElement.prototype.scrollIntoView = function () {};
        }
    });
    const w = dom.window;
    if (o.size) {
        const ov = w.document.getElementById('sim-dom-overlay');
        Object.defineProperty(ov, 'clientWidth', { get: () => o.size[0] });
        Object.defineProperty(ov, 'clientHeight', { get: () => o.size[1] });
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
function center(el) {
    const m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(el.getAttribute('transform') || '');
    return m ? { x: +m[1], y: +m[2] } : { x: 0, y: 0 };
}

module.exports = function testLiveGraph({ ok }) {
    try { require.resolve('jsdom'); } catch (e) { ok(false, 'Live Graph: jsdom is not installed (run npm ci)'); return; }

    const pure = require(path.join(ROOT, 'js', 'live-graph.js'));
    ok(JSON.stringify(pure.lgTicks(0, 100, 5)) === JSON.stringify([0, 20, 40, 60, 80, 100]), 'Live Graph: ticks 0–100 in steps of 20');
    ok(pure.lgSnap(7.26, { step: 0.5, min: 0, max: 40 }) === 7.5 && pure.lgSnap(55, { step: 0.5, min: 0, max: 40 }) === 40, 'Live Graph: snap rounds to the column step and keeps inside min/max');
    const q = pure.lgQuadrantTerms([1, 2, 3], [1, 2, 3]);
    ok(q.xbar === 2 && q.terms[0] > 0 && q.terms[1] === 0 && q.terms[2] > 0, 'Live Graph: (x − x̄)(y − ȳ) is positive in the matching quadrants');
    const lv = pure.lgStackLevels([10, 10, 10, 50], 20);
    ok(lv[0] === 0 && lv[1] === 1 && lv[2] === 2 && lv[3] === 0, 'Live Graph: equal values stack, a far value stays on the line');
    const d = pure.lgDomain(45, 60, { min: 0, max: 100, pad: 3, minSpan: 20 });
    ok(d[0] <= 42 && d[1] >= 63 && d[0] >= 0 && d[1] <= 100, `Live Graph: the dot line zooms to the data (${d.join('–')})`);
    const s = pure.lgScale(0, 10, 100, 200);
    ok(s(5) === 150 && Math.abs(s.invert(150) - 5) < 1e-9, 'Live Graph: scale and its inverse agree');
    Object.keys(pure.LG_TEXT).forEach(k => {
        const p = pure.LG_TEXT[k];
        if (!(Array.isArray(p) && p.length === 2 && p[0] && p[1] && p[0] !== p[1])) ok(false, `Live Graph: "${k}" has English and Hindi text`);
    });
    ok(true, `Live Graph: all ${Object.keys(pure.LG_TEXT).length} labels have English and Hindi text`);

    const dump = process.env.LG_DUMP;
    ['en', 'hi'].forEach(lang => {
        const size = process.env.LG_SIZE ? process.env.LG_SIZE.split('x').map(Number) : null;
        const w = openPage(lang, { size });
        const doc = w.document;
        const SIMS = w.eval('SIMS');
        LIVE_IDS.forEach(id => {
            const sim = SIMS.find(x => x.id === id);
            w.currentSim = sim;
            w.renderDataLab(sim);
            const svg = doc.querySelector('#sim-dom-overlay .lg-shell svg.lg-svg');
            ok(!!svg, `Live Graph (${lang}): ${id} draws a live SVG graph`);
            if (!svg) return;
            const handles = svg.querySelectorAll('.lg-handle');
            const rows = w.eval('dataLabRows.length');
            const perRow = id === 'stats-index-numbers' ? 2 : 1;
            ok(handles.length === rows * perRow, `Live Graph (${lang}): ${id} has one handle per value (${handles.length})`);
            ok([...handles].every(h => h.getAttribute('tabindex') === '0' && /\S/.test(h.getAttribute('aria-label') || '')), `Live Graph (${lang}): ${id} handles are focusable and named`);
            ok(svg.querySelectorAll('.lg-hit').length === handles.length, `Live Graph (${lang}): ${id} every handle has a large hit area`);
            ok(!!doc.querySelector('#controls-panel .lg-switch'), `Live Graph (${lang}): ${id} shows the Live graph / Classic chart switch`);
            if (lang === 'hi') {
                const txt = svg.textContent;
                ok(/[\u0900-\u097F]/.test(txt), `Live Graph (hi): ${id} graph labels are in Hindi`);
            }
            if (dump) {
                fs.mkdirSync(dump, { recursive: true });
                const css = fs.readFileSync(path.join(ROOT, 'css', 'live-graph.css'), 'utf8');
                const vb = svg.getAttribute('viewBox').split(' ');
                fs.writeFileSync(path.join(dump, `${id}-${lang}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[2]}" height="${vb[3]}" viewBox="${vb.join(' ')}"><style>${css}</style>${svg.innerHTML}</svg>`);
            }
        });
        w.close();
    });

    // ── Correlation: drag, keys, add a pair, challenge ──
    {
        const w = openPage('en');
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-correlation');
        w.currentSim = sim;
        w.renderDataLab(sim);
        const svg = () => doc.querySelector('svg.lg-svg');
        const reading = label => {
            const row = [...doc.querySelectorAll('#readings-body .reading-row')].find(r => r.textContent.includes(label));
            return row ? parseFloat(row.querySelector('b').textContent) : NaN;
        };
        const r0 = reading("Karl Pearson's r");
        ok(r0 > 0.9, `Live Graph: correlation starts strongly positive (r = ${r0})`);
        ok(svg().querySelectorAll('.lg-pt.pos').length >= 6, 'Live Graph: most points sit in the + quadrants at the start');
        ok(/Karl Pearson's r = \+0\.99/.test(svg().textContent), 'Live Graph: the r meter shows r = +0.99');

        // Drag point 1 (2 h, 45%) up to the top-left corner: r falls.
        const p1 = svg().querySelector('[data-lg-i="0"]');
        const c = center(p1);
        pointer(w, p1, 'pointerdown', c.x, c.y);
        const geom = w.eval('lgState.geom');
        const target = { x: geom.sx(2), y: geom.sy(98) };
        pointer(w, svg(), 'pointermove', target.x, target.y);
        ok(w.eval('dataLabRows[0].y') === 98 && w.eval('dataLabRows[0].x') === 2, 'Live Graph: dragging point 1 writes (2, 98) into the data');
        ok(doc.querySelector('.datalab-cell[data-row="0"][data-col="y"]').value === '98', 'Live Graph: the table cell shows 98 while dragging');
        const r1 = reading("Karl Pearson's r");
        ok(r1 < r0 - 0.3, `Live Graph: an outlier in the − quadrant pulls r down (${r0} → ${r1})`);
        ok(svg().querySelector('[data-lg-i="0"]').classList.contains('neg'), 'Live Graph: the dragged point turns into a − quadrant point');
        pointer(w, svg(), 'pointerup', target.x, target.y);
        ok(w.eval('lgDragging') === false && w.eval('lgState.drag') === null, 'Live Graph: the drag ends on pointer up');
        // calculate() agrees with the readings
        const res = sim.dataLab.calculate(w.eval('dataLabValidate(currentSim, dataLabRows)'));
        ok(Math.abs(res.metrics.pearsonR - r1) < 0.006, 'Live Graph: Live Readings match calculate() after the drag');

        // Keyboard: focus point 2 and press ArrowUp 3 times (+3%), ArrowRight once (+0.5 h).
        const p2 = svg().querySelector('[data-lg-i="1"]');
        p2.focus();
        const y0 = w.eval('dataLabRows[1].y'), x0 = w.eval('dataLabRows[1].x');
        key(w, p2, 'ArrowUp');
        key(w, doc.activeElement, 'ArrowUp');
        key(w, doc.activeElement, 'ArrowUp');
        key(w, doc.activeElement, 'ArrowRight');
        ok(w.eval('dataLabRows[1].y') === y0 + 3 && w.eval('dataLabRows[1].x') === x0 + 0.5, 'Live Graph: arrow keys move a point by one step each');
        ok(doc.activeElement && doc.activeElement.getAttribute('data-lg-i') === '1', 'Live Graph: focus stays on the same point after each redraw');

        // Tap empty paper to add a pair.
        const n0 = w.eval('dataLabRows.length');
        const paper = svg().querySelector('[data-lg-paper]');
        const gg = w.eval('lgState.geom');
        pointer(w, paper, 'pointerdown', gg.sx(9), gg.sy(30));
        pointer(w, svg(), 'pointerup', gg.sx(9), gg.sy(30));
        ok(w.eval('dataLabRows.length') === n0 + 1, 'Live Graph: tapping the paper adds a pair');
        ok(doc.querySelectorAll('.datalab-cell[data-col="x"]').length === n0 + 1, 'Live Graph: the table grows a row for the new pair');
        const last = w.eval('dataLabRows[dataLabRows.length - 1]');
        ok(last.x === 9 && last.y === 30, `Live Graph: the new pair is where it was tapped (${last.x}, ${last.y})`);

        // Drag every point onto a falling line: the challenge (r < −0.1) is met.
        const nn = w.eval('dataLabRows.length');
        for (let i = 0; i < nn; i++) {
            const h = svg().querySelector(`[data-lg-i="${i}"]`);
            const cc = center(h);
            pointer(w, h, 'pointerdown', cc.x, cc.y);
            const g2 = w.eval('lgState.geom');
            pointer(w, svg(), 'pointermove', g2.sx(i + 1), g2.sy(95 - i * 7));
            pointer(w, svg(), 'pointerup', 0, 0);
        }
        const r2 = reading("Karl Pearson's r");
        ok(r2 < -0.9, `Live Graph: dots on a falling line give strong negative r (${r2})`);
        ok(/Strong negative/.test(svg().textContent), 'Live Graph: the meter says Strong negative');
        w.close();
    }

    // ── Central tendency: mean as the balance point, median as the middle ──
    {
        const w = openPage('en');
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-central-tendency');
        w.currentSim = sim;
        w.renderDataLab(sim);
        const svg = () => doc.querySelector('svg.lg-svg');
        ok(/Mean x̄ = 53/.test(svg().textContent) && /Median = 52/.test(svg().textContent) && /Mode = 52/.test(svg().textContent), 'Live Graph: the dot line labels Mean 53, Median 52, Mode 52');
        ok(svg().querySelectorAll('.lg-chip.is-mid').length === 2, 'Live Graph: with 8 students the two middle values are highlighted');
        ok(svg().querySelectorAll('.lg-person.is-mode').length === 3, 'Live Graph: the three students on the mode are marked');
        // Drag Meera (60) to 100: mean jumps, median stays.
        const meera = svg().querySelector('[data-lg-i="3"]');
        const c = center(meera);
        pointer(w, meera, 'pointerdown', c.x, c.y);
        const g = w.eval('lgState.geom');
        ok(Array.isArray(g.xd), 'Live Graph: the axis is locked while dragging');
        pointer(w, svg(), 'pointermove', 10000, c.y);
        pointer(w, svg(), 'pointerup', 10000, c.y);
        ok(w.eval('dataLabRows[3].value') === 100, 'Live Graph: dragging past the end stops at the column maximum (100)');
        ok(/Mean x̄ = 58/.test(svg().textContent) && /Median = 52/.test(svg().textContent), 'Live Graph: an outlier moves the mean (58) but not the median (52)');
        w.close();
    }

    // ── Index numbers: drag a price bar, the index follows ──
    {
        const w = openPage('en');
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-index-numbers');
        w.currentSim = sim;
        w.renderDataLab(sim);
        const svg = () => doc.querySelector('svg.lg-svg');
        const idx0 = sim.dataLab.calculate(w.eval('dataLabValidate(currentSim, dataLabRows)')).metrics.index;
        ok(svg().querySelector('.lg-gauge-num').textContent === (Math.round(idx0 * 10) / 10).toString(), `Live Graph: the gauge shows the index ${idx0.toFixed(1)}`);
        const petrol = svg().querySelector('[data-lg-i="3"][data-lg-col="p1"]');
        petrol.focus();
        for (let k = 0; k < 10; k++) key(w, doc.activeElement, 'ArrowDown');
        ok(w.eval('dataLabRows[3].p1') === 92, 'Live Graph: ten ArrowDown presses take petrol from ₹102 to ₹92');
        const idx1 = sim.dataLab.calculate(w.eval('dataLabValidate(currentSim, dataLabRows)')).metrics.index;
        ok(idx1 < idx0 && svg().querySelector('.lg-gauge-num').textContent === (Math.round(idx1 * 10) / 10).toString(), `Live Graph: the index falls with petrol (${idx0.toFixed(1)} → ${idx1.toFixed(1)})`);
        const bar = svg().querySelector('[data-lg-i="0"][data-lg-col="p0"]');
        const c = center(bar);
        pointer(w, bar, 'pointerdown', c.x, c.y);
        pointer(w, svg(), 'pointermove', c.x, 100000);
        pointer(w, svg(), 'pointerup', c.x, 100000);
        ok(w.eval('dataLabRows[0].p0') === 0, 'Live Graph: a price cannot be dragged below ₹0');
        w.close();
    }

    // ── Data organisation: dots move between classes ──
    {
        const w = openPage('en');
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-data-organisation');
        w.currentSim = sim;
        w.renderDataLab(sim);
        const svg = () => doc.querySelector('svg.lg-svg');
        const freq = () => [...svg().querySelectorAll('.lg-hbar-val')].map(t => +t.textContent);
        const res0 = sim.dataLab.calculate(w.eval('dataLabValidate(currentSim, dataLabRows)'));
        ok(JSON.stringify(freq()) === JSON.stringify(res0.traces[0].y.filter(f => f > 0)), `Live Graph: histogram bars match calculate()'s frequencies (${freq().join(', ')})`);
        // Move four low values to just under the max: the top class becomes modal (the lab's challenge).
        [0, 1, 2, 3].forEach(i => {
            const h = svg().querySelector(`[data-lg-i="${i}"]`);
            const c = center(h);
            pointer(w, h, 'pointerdown', c.x, c.y);
            pointer(w, svg(), 'pointermove', w.eval('lgState.geom.xd') && w.eval('lgScaleTest = lgScale(lgState.geom.xd[0], lgState.geom.xd[1], 46, lgState.W - 16)') && w.eval('lgScaleTest(54)'), c.y);
            pointer(w, svg(), 'pointerup', 0, 0);
        });
        const res1 = sim.dataLab.calculate(w.eval('dataLabValidate(currentSim, dataLabRows)'));
        ok(res1.metrics.modalClassIndex === res1.metrics.numClasses - 1, 'Live Graph: dragging four dots to the top makes the highest class modal');
        ok(svg().querySelectorAll('.lg-hbar.is-modal').length === 1, 'Live Graph: the modal class bar is marked');
        w.close();
    }

    // ── Data presentation: one bar drag changes the pie ──
    {
        const w = openPage('en');
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-data-presentation');
        w.currentSim = sim;
        w.renderDataLab(sim);
        const svg = () => doc.querySelector('svg.lg-svg');
        ok(svg().querySelectorAll('.lg-slice').length === 6, 'Live Graph: six pie slices from six rows');
        ok(/Total = 100 = 360°/.test(svg().textContent), 'Live Graph: the pie says Total = 100 = 360°');
        const food = svg().querySelector('[data-lg-i="0"]');
        food.focus();
        for (let k = 0; k < 65; k++) key(w, doc.activeElement, 'ArrowUp');
        ok(w.eval('dataLabRows[0].value') === 100 && /Total = 165/.test(svg().textContent), 'Live Graph: raising Food to 100 makes the total 165');
        const pct = [...svg().querySelectorAll('.lg-slice-text')].map(t => t.textContent);
        ok(pct[0] === '61%', `Live Graph: Food's slice now shows 61% (${pct[0]})`);
        w.close();
    }

    // ── Dispersion (a simulator): the graph moves the Spread Factor ──
    ['en', 'hi'].forEach(lang => {
        const w = openPage(lang, { size: process.env.LG_SIZE ? process.env.LG_SIZE.split('x').map(Number) : null });
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-dispersion');
        w.currentSim = sim;
        w.buildControls(sim);
        w.renderSimChart(sim);
        const svg = () => doc.querySelector('#sim-dom-overlay svg.lg-svg');
        ok(!!svg(), `Live Graph (${lang}): stats-dispersion draws a live SVG graph`);
        if (!svg()) { w.close(); return; }
        ok(!!doc.querySelector('#controls-panel .lg-switch'), `Live Graph (${lang}): stats-dispersion shows the Live graph / Classic chart switch`);
        const hs = svg().querySelectorAll('.lg-handle');
        ok(hs.length === 2 && [...hs].every(h => h.getAttribute('tabindex') === '0' && h.getAttribute('role') === 'slider'), `Live Graph (${lang}): dispersion has two focusable grips, on the tallest and shortest bars`);
        ok(svg().querySelectorAll('.lg-dev').length === 7, `Live Graph (${lang}): dispersion draws each value's deviation from the mean`);
        if (lang === 'hi') ok(/परास/.test(svg().textContent) && /मानक विचलन/.test(svg().textContent), 'Live Graph (hi): dispersion labels Range and SD in Hindi');
        if (process.env.LG_DUMP) {
            const css = fs.readFileSync(path.join(ROOT, 'css', 'live-graph.css'), 'utf8');
            const vb = svg().getAttribute('viewBox').split(' ');
            fs.writeFileSync(path.join(process.env.LG_DUMP, `stats-dispersion-${lang}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[2]}" height="${vb[3]}" viewBox="${vb.join(' ')}"><style>${css}</style>${svg().innerHTML}</svg>`);
        }
        if (lang === 'en') {
            const expect = sim.compute({ spread: 4 }).metrics;
            ok(svg().textContent.includes(`SD σ = ${expect.sd.toFixed(2)}`), `Live Graph: dispersion SD on the graph matches compute() (${expect.sd.toFixed(2)})`);
            // Drag the tallest bar up: spread grows, slider and readings follow.
            const top = [...hs].find(h => center(h).y === Math.min(...[...hs].map(x => center(x).y)));
            const c = center(top);
            pointer(w, top, 'pointerdown', c.x, c.y);
            pointer(w, svg(), 'pointermove', c.x, c.y - 60);
            pointer(w, svg(), 'pointerup', c.x, c.y - 60);
            const sp = w.eval('simEngineState.spread');
            ok(sp > 4 && doc.getElementById('ctl-spread').value === String(sp) && doc.getElementById('ctl-spread-num').value === String(sp), `Live Graph: dragging the tallest bar up widens the spread and moves the slider (spread ${sp})`);
            ok(/What changed/.test(doc.getElementById('readings-body').textContent), 'Live Graph: dispersion readings say what changed after a drag');
            ok(svg().querySelectorAll('.lg-ghostdot').length > 0, 'Live Graph: dispersion shows the values from before as dashed rings');
            const m2 = sim.compute({ spread: sp }).metrics;
            ok(svg().textContent.includes(`SD σ = ${m2.sd.toFixed(2)}`), 'Live Graph: SD on the graph follows the new spread');
            // Keys: End sets the widest spread, Home the narrowest.
            const g = svg().querySelector('.lg-handle');
            g.focus();
            key(w, doc.activeElement, 'End');
            ok(w.eval('simEngineState.spread') === 10, 'Live Graph: End key sets the widest spread (10)');
            key(w, doc.activeElement, 'ArrowDown');
            ok(w.eval('simEngineState.spread') === 9 && doc.activeElement && doc.activeElement.classList.contains('lg-handle'), 'Live Graph: down arrow pulls the spread in by one and keeps focus on the grip');
            ok(!sim.challenge.check({ spread: 8 }, sim.compute({ spread: 8 }).metrics) && sim.challenge.check({ spread: 9 }, sim.compute({ spread: 9 }).metrics), 'Live Graph: a wide spread meets the CV above 20% challenge');
            // Classic chart switch inside the controls panel.
            doc.querySelector('.lg-switch-btn[data-lg-view="classic"]').dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
            ok(!svg() && w.localStorage.getItem('econsim-classic-chart') === '1', 'Live Graph: Classic chart brings back the Plotly chart for dispersion');
        }
        w.close();
    });

    // ── Data Collection: sample vs census picture ──
    {
        ok(pure.LG_POCKET.length === 100 && pure.LG_POCKET.every(v => v % 5 === 0 && v >= 40 && v <= 250), 'Live Graph: 100 pocket-money values in ₹5 steps');
        const smp = pure.lgDrawSample(10);
        ok(smp.length === 10 && new Set(smp).size === 10 && smp.every(i => i >= 0 && i < 100), 'Live Graph: a sample of 10 picks 10 different students');
        ['en', 'hi'].forEach(lang => {
            const w = openPage(lang);
            const doc = w.document;
            const sim = w.eval('SIMS').find(x => x.id === 'stats-data-collection');
            w.currentSim = sim;
            w.renderExplorer(sim);
            ok(!doc.querySelector('.lg-sampler'), `Live Graph (${lang}): the sampler is not shown on the first scenario`);
            const btns = [...doc.querySelectorAll('#explorer-scenario-group .segmented-btn')];
            btns[btns.length - 1].dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
            ok(!!doc.querySelector('.lg-sampler svg'), `Live Graph (${lang}): Sampling vs Census shows the sample-vs-census picture`);
            const take = n => doc.querySelector(`.lg-sample-btn[data-lg-n="${n}"]`).dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
            take(10);
            ok(doc.querySelectorAll('.lg-kid.on').length === 10, `Live Graph (${lang}): a sample of 10 lights up 10 students`);
            if (lang === 'en') {
                ok(/10 students asked, off by ₹/.test(doc.querySelector('.lg-sampler-read').textContent), 'Live Graph: the sampler says how far the sample mean is from the true mean');
                take(100);
                const txt = doc.querySelector('.lg-sampler').textContent;
                const tm = pure.lgMean(pure.LG_POCKET).toFixed(1);
                ok(doc.querySelectorAll('.lg-kid.on').length === 100 && /exact/.test(txt) && [...doc.querySelectorAll('.lg-sampler .lg-pill text')].some(t => t.textContent === `Sample mean ₹${+tm}`), `Live Graph: a census asks all 100 and matches the true mean (₹${tm})`);
                ok(doc.querySelectorAll('.lg-past').length === 2, 'Live Graph: earlier sample means stay on the line');
            } else {
                ok(/[\u0900-\u097F]/.test(doc.querySelector('.lg-sampler').textContent), 'Live Graph (hi): the sampler text is in Hindi');
            }
            w.close();
        });
    }

    // ── Classic chart switch ──
    {
        const w = openPage('en', { classic: true });
        const doc = w.document;
        const sim = w.eval('SIMS').find(x => x.id === 'stats-correlation');
        w.currentSim = sim;
        w.renderDataLab(sim);
        ok(!doc.querySelector('svg.lg-svg'), 'Live Graph: with Classic chart on, the Plotly chart is used');
        const btn = doc.querySelector('.lg-switch-btn[data-lg-view="live"]');
        btn.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
        ok(!!doc.querySelector('svg.lg-svg') && w.localStorage.getItem('econsim-classic-chart') === '0', 'Live Graph: pressing Live graph brings the live graph back and remembers it');
        // A Data Lab with no live graph keeps Plotly and no switch.
        const other = w.eval('SIMS').find(x => x.mode === 'datalab' && !['stats-correlation', 'stats-central-tendency', 'stats-index-numbers', 'stats-data-organisation', 'stats-data-presentation'].includes(x.id));
        w.currentSim = other;
        w.eval('document.getElementById("sim-dom-overlay").innerHTML = ""');
        w.renderDataLab(other);
        ok(!doc.querySelector('svg.lg-svg') && !doc.querySelector('.lg-switch'), `Live Graph: other Data Labs (${other.id}) keep the Plotly chart`);
        w.close();
    }
};

if (require.main === module) {
    let failed = 0, passed = 0;
    module.exports({ ok(cond, msg) { if (cond) passed++; else { failed++; console.log('FAIL', msg); } } });
    console.log(`live graph: ${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
}
