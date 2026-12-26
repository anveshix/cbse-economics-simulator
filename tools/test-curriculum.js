#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════
// Node-based test harness for a codebase with no bundler/test runner.
// Loads every js/*.js file into one shared vm context (mirroring how
// index.html's <script> tags share one global scope in the browser),
// then:
//   1. Validates curriculum-registry integrity (no duplicate syllabus
//      IDs, no duplicate sim IDs, no sim referencing a non-existent
//      syllabus node, no class/part mismatch between a sim and the
//      node(s) it claims to cover).
//   2. Structurally validates every SIMS entry for its declared mode.
//   3. Numerically sweeps every simulator's controls and every data
//      lab's default/edge-case data through compute()/calculate(),
//      asserting no NaN/Infinity/thrown error ever reaches the chart.
//   4. Spot-checks specific formula correctness on a representative,
//      high-value subset (documented inline).
//   5. Validates every sim's QUIZ_BANK entry: Bloom's-level tags, bilingual
//      (en/hi) question/option/explanation text, and that generateQuiz()
//      reliably produces >=10 well-formed questions across repeated
//      (randomized) trials.
//   6. Validates every sim's SIM_I18N_HI entry (js/i18n_hi*.js), when
//      present: every translated control/dataLab-column/explorer key
//      matches something real on that sim, array lengths match, and every
//      translated field actually contains Devanagari text (not an
//      accidentally-untranslated English copy).
//   7. Validates every sim's READINGS_I18N_HI dictionary (js/i18n_hi*.js)
//      against what compute()/dataLab.calculate()/customRender() actually
//      produce across a state sweep: every English pattern that appears in
//      the swept output must be fully gone after translateReadings() runs.
// Exits non-zero on any failure. See CLAUDE.md for why this replaces
// a conventional test runner.
// ══════════════════════════════════════════════════════════════
const vm = require('vm');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FILES = [
    'js/state-machine.js',
    'js/curriculum-data.js',
    'js/panel-collapse.js',
    'js/transition-layer.js',
    'js/mima-context.js',
    'js/mima-explain.js',
    'js/mima-voice.js',
    'js/sim-engine.js',
    'js/datalab-engine.js',
    'js/explorer-engine.js',
    'js/graph-lab-engine.js',
    'js/story-mode.js',
    'js/graph-export.js',
    'js/simulations.js',
    'js/simulations_extended.js',
    'js/simulations_class11_micro.js',
    'js/simulations_statistics_datalab.js',
    'js/simulations_macro_datalab.js',
    'js/simulations_ied_class12.js',
    'js/simulations_graphlab.js',
    'js/simulations_graphlab_macro.js',
    'js/quiz-engine.js',
    'js/quiz-data.js',
    'js/quiz-data-extended.js',
    'js/quiz-data-class11-micro.js',
    'js/quiz-data-statistics.js',
    'js/quiz-data-macro-datalab.js',
    'js/quiz-data-ied.js',
    'js/quiz-data-graphlab.js',
    'js/i18n_engine.js',
    'js/i18n_hi.js',
    'js/i18n_hi_extended.js',
    'js/i18n_hi_class11_micro.js',
    'js/i18n_hi_statistics.js',
    'js/i18n_hi_macro_datalab.js',
    'js/i18n_hi_ied.js',
    'js/i18n_hi_graphlab.js',
    'js/i18n_hi_metrics.js',
    'js/i18n_hi_diagram.js',
    'js/i18n_hi_chapters.js',
    'js/i18n_hi_charts.js',
    // The Living Economy — tested by tools/test-life.js against this same context.
    'js/life-engine.js',
    'js/life-worlds-micro.js',
    'js/life-worlds-macro.js',
    'js/life-worlds-more.js',
    'js/classroom.js'
];

function noop() {}
function stubEl() {
    return {
        style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
        addEventListener: noop, removeEventListener: noop, setAttribute: noop,
        querySelectorAll: () => [], querySelector: () => null, getAttribute: () => null,
        children: [],
        appendChild(child) { this.children = this.children || []; this.children.push(child); },
        get innerHTML() { return this._html || ''; }, set innerHTML(v) { this._html = v; if (v === '') this.children = []; },
        get textContent() { return (this._text || '') + this.children.map(child => child.textContent).join(''); },
        set textContent(v) { this._text = String(v); this._html = ''; this.children = []; },
        offsetWidth: 100
    };
}
const elementsMap = new Map();
function getOrCreateElement(id) {
    if (!elementsMap.has(id)) {
        elementsMap.set(id, stubEl());
    }
    return elementsMap.get(id);
}

const sandbox = {
    console,
    window: {},
    document: {
        getElementById: (id) => getOrCreateElement(id),
        querySelectorAll: () => [],
        querySelector: () => null,
        createElement: () => stubEl(),
        createTextNode: (text) => ({ textContent: String(text) }),
        addEventListener: noop,
        documentElement: { lang: 'en' }
    },
    localStorage: { getItem: () => null, setItem: noop },
    Plotly: { react: () => Promise.resolve(), purge: noop },
    Set, Map, Math, Array, Object, JSON, isFinite, isNaN, parseFloat, parseInt, String, Number,
    // Quiz engine's quizLocalize() looks these up at call-time — stub the
    // same localize() app.js provides in the browser (Hindi when
    // currentLang is 'hi', English otherwise).
    currentLang: 'en',
    localize(val) {
        if (val === undefined || val === null) return '';
        if (typeof val === 'string') return val;
        if (typeof val === 'object') return (sandbox.currentLang === 'hi' && val.hi) ? val.hi : (val.en !== undefined ? val.en : '');
        return String(val);
    }
};
sandbox.globalThis = sandbox;
const context = vm.createContext(sandbox);

FILES.forEach(f => {
    const code = fs.readFileSync(path.join(ROOT, f), 'utf8');
    vm.runInContext(code, context, { filename: f });
});

// Top-level `const`/`let` bindings (SIMS included) live in the vm
// context's global *lexical* environment, not as properties of the
// sandbox object — unlike `var`/function declarations, they aren't
// reachable as `context.SIMS`. Pull them out with one more
// runInContext call, which still sees that same lexical environment.
const SIMS = vm.runInContext('SIMS', context);
const CURRICULUM_NODES = context.window.CURRICULUM_NODES;
const validateCurriculum = context.window.validateCurriculum;
const dataLabValidate = context.dataLabValidate;
const fmt = context.fmt;
const generateQuiz = context.generateQuiz;
const QUIZ_BANK = vm.runInContext('QUIZ_BANK', context);
const SIM_I18N_HI = vm.runInContext('SIM_I18N_HI', context);
const READINGS_I18N_HI = vm.runInContext('READINGS_I18N_HI', context);
const translateReadings = context.translateReadings;
const diffMetrics = vm.runInContext('diffMetrics', context);
const buildGhostTraces = vm.runInContext('buildGhostTraces', context);
const mimaExplain = vm.runInContext('mimaExplain', context);
const storyContexts = vm.runInContext('storyContexts', context);
const renderChallengeShell = vm.runInContext('renderChallengeShell', context);

let failures = 0, checks = 0, warnings = 0;
function ok(cond, label) {
    checks++;
    if (!cond) { failures++; console.error(`❌ FAIL: ${label}`); }
    return cond;
}
function warn(cond, label) {
    if (!cond) { warnings++; console.warn(`⚠️  WARN: ${label}`); }
}
function assertFinite(n, label) {
    return ok(typeof n === 'number' && isFinite(n), `${label} is finite (got ${n})`);
}

console.log(`Loaded ${SIMS.length} SIMS entries, ${CURRICULUM_NODES.length} curriculum nodes.\n`);

// ── 1. Curriculum registry integrity ────────────────────────────
const report = validateCurriculum(SIMS);
ok(report.duplicateSyllabusIds.length === 0, `no duplicate syllabus IDs (found: ${JSON.stringify(report.duplicateSyllabusIds)})`);
ok(report.duplicateSimIds.length === 0, `no duplicate sim IDs (found: ${JSON.stringify(report.duplicateSimIds)})`);
ok(report.unknownRefs.length === 0, `every sim.syllabusIds entry resolves to a real node (found unresolved: ${JSON.stringify(report.unknownRefs)})`);
ok(report.classMismatches.length === 0, `no sim maps to a syllabus node in a different class (found: ${JSON.stringify(report.classMismatches)})`);

const nodeIds = new Set(CURRICULUM_NODES.map(n => n.id));
ok(nodeIds.size === CURRICULUM_NODES.length, 'CURRICULUM_NODES itself has no duplicate ids');

const coveredCount = CURRICULUM_NODES.length - report.uncovered.length;
console.log(`Curriculum coverage: ${coveredCount} / ${CURRICULUM_NODES.length} nodes have at least one covering sim (${(100 * coveredCount / CURRICULUM_NODES.length).toFixed(1)}%).`);
if (report.uncovered.length) {
    console.log('Uncovered nodes:');
    report.uncovered.forEach(n => console.log(`  - ${n.id}: ${n.topic}`));
}
warn(report.uncovered.length === 0, `${report.uncovered.length} curriculum node(s) have no covering sim (see list above / the Remaining Unmapped Content report)`);

// ── 2 & 3. Per-sim structural + numeric sweep ───────────────────
const simIds = new Set();
SIMS.forEach(sim => {
    ok(!simIds.has(sim.id), `sim id "${sim.id}" is unique`);
    simIds.add(sim.id);
    ok(['XI', 'XII'].includes(sim.class), `${sim.id}: class is XI or XII (got ${sim.class})`);
    ok(['A', 'B'].includes(sim.part), `${sim.id}: part is A or B (got ${sim.part})`);
    ok(['simulator', 'datalab', 'explorer', 'graphlab'].includes(sim.mode || 'simulator'), `${sim.id}: mode is simulator/datalab/explorer/graphlab`);
    ok(['micro', 'macro', 'stats', 'india'].includes(sim.module), `${sim.id}: module is a known grid key`);

    const mode = sim.mode || 'simulator';

    if (mode === 'simulator') {
        if (typeof sim.customRender === 'function') {
            const result = sim.customRender(stubEl(), collectDefaults(sim)) || {};
            ok(typeof result.readings === 'string' || result.readings === undefined, `${sim.id}: customRender returns readings`);
        } else {
            ok(typeof sim.compute === 'function', `${sim.id}: has compute()`);
            ok(Array.isArray(sim.controls) && sim.controls.length > 0, `${sim.id}: has controls`);
            sweepSimulator(sim);
        }
    } else if (mode === 'datalab') {
        ok(sim.dataLab && typeof sim.dataLab.calculate === 'function', `${sim.id}: has dataLab.calculate()`);
        ok(sim.dataLab && Array.isArray(sim.dataLab.columns) && sim.dataLab.columns.length > 0, `${sim.id}: has dataLab.columns`);
        ok(sim.dataLab && Array.isArray(sim.dataLab.defaultRows) && sim.dataLab.defaultRows.length >= (sim.dataLab.minRows || 2), `${sim.id}: defaultRows meets minRows`);
        sweepDataLab(sim);
    } else if (mode === 'explorer') {
        ok(sim.explorer && ['timeline', 'cards', 'scenario'].includes(sim.explorer.type), `${sim.id}: explorer.type is valid`);
        checkExplorer(sim);
    } else if (mode === 'graphlab') {
        ok(sim.graphLab && typeof sim.graphLab.model === 'function', `${sim.id}: has graphLab.model()`);
        ok(sim.graphLab && Array.isArray(sim.graphLab.vars) && sim.graphLab.vars.length > 0, `${sim.id}: has graphLab.vars`);
        ok(sim.graphLab && sim.graphLab.x && sim.graphLab.y, `${sim.id}: declares both axes`);
        sweepGraphLab(sim);
    }

    if (sim.enrichment) ok(typeof sim.enrichmentNote === 'string' && sim.enrichmentNote.length > 20, `${sim.id}: enrichment:true has a real enrichmentNote`);
});

function collectDefaults(sim) {
    const state = {};
    (sim.controls || []).forEach(c => { state[c.id] = c.value; });
    return state;
}

function sampleValues(c) {
    if (c.type === 'select') return c.options.map(o => o.value);
    const vals = new Set([c.min, c.max, c.value, (c.min + c.max) / 2]);
    return [...vals];
}

function sweepSimulator(sim) {
    const base = collectDefaults(sim);
    let ranAny = false;
    sim.controls.forEach(control => {
        sampleValues(control).forEach(v => {
            const state = Object.assign({}, base, { [control.id]: v });
            let result;
            try {
                result = sim.compute(state);
            } catch (e) {
                ok(false, `${sim.id}: compute() threw with ${control.id}=${v} — ${e.message}`);
                return;
            }
            ranAny = true;
            ok(result && typeof result === 'object', `${sim.id}: compute() returns an object (${control.id}=${v})`);
            (result.traces || []).forEach((tr, i) => {
                ['x', 'y'].forEach(axis => {
                    if (!Array.isArray(tr[axis])) return;
                    const bad = tr[axis].some(n => typeof n === 'number' && !isFinite(n));
                    ok(!bad, `${sim.id}: trace[${i}].${axis} has no NaN/Infinity (${control.id}=${v})`);
                });
            });
            if (result.metrics) {
                Object.entries(result.metrics).forEach(([k, v2]) => {
                    if (typeof v2 === 'number') ok(isFinite(v2), `${sim.id}: metrics.${k} is finite (${control.id}=${v})`);
                });
            }
            if (result.metrics && sim.challenge && typeof sim.challenge.check === 'function') {
                try { sim.challenge.check(state, result.metrics); } catch (e) { ok(false, `${sim.id}: challenge.check() threw — ${e.message}`); }
            }
        });
    });
    ok(ranAny, `${sim.id}: sweep executed at least one compute() call`);
}

// Graph Labs are driven by drag, so their model() is called far more often
// and with far more intermediate values than a slider-driven compute() —
// every pixel of a drag is one call. Sweeping the FULL declared domain of
// every variable (not just min/mid/max) is therefore the honest test: an
// NaN that only appears two-thirds of the way through a drag is exactly the
// kind of bug the student would hit and the coarse sweep would miss.
function sweepGraphLab(sim) {
    const cfg = sim.graphLab;
    const base = {};
    cfg.vars.forEach(v => { base[v.id] = v.value; });

    // Every handle must bind to a variable that actually exists, and every
    // curve/point/handle coordinate must be finite — an undefined bind or a
    // NaN coordinate silently produces an invisible or unmovable diagram.
    const varIds = new Set(cfg.vars.map(v => v.id));
    cfg.vars.forEach(v => {
        ok(typeof v.min === 'number' && typeof v.max === 'number' && v.max > v.min, `${sim.id}: var ${v.id} has a valid min<max range`);
        ok(typeof v.step === 'number' && v.step > 0, `${sim.id}: var ${v.id} has a positive step`);
        ok(v.value >= v.min && v.value <= v.max, `${sim.id}: var ${v.id} default sits inside its range`);
    });

    let calls = 0;
    cfg.vars.forEach(sweepVar => {
        // Walk the whole domain in <=24 steps, always including both ends.
        const n = Math.min(24, Math.max(3, Math.round((sweepVar.max - sweepVar.min) / sweepVar.step)));
        for (let i = 0; i <= n; i++) {
            const val = sweepVar.min + ((sweepVar.max - sweepVar.min) * i) / n;
            const state = Object.assign({}, base, { [sweepVar.id]: val });
            let m;
            try {
                m = cfg.model(state, { prev: base, base });
            } catch (e) {
                ok(false, `${sim.id}: graphLab.model() threw with ${sweepVar.id}=${val} — ${e.message}`);
                return;
            }
            calls++;
            ok(m && typeof m === 'object', `${sim.id}: model() returns an object (${sweepVar.id}=${val})`);

            (m.curves || []).forEach((c, ci) => {
                ok(Array.isArray(c.pts), `${sim.id}: curve[${ci}] has a pts array (${sweepVar.id}=${val})`);
                const bad = (c.pts || []).some(pt => !Array.isArray(pt) || pt.length < 2 || !isFinite(pt[0]) || !isFinite(pt[1]));
                ok(!bad, `${sim.id}: curve[${ci}] "${c.id}" has no NaN/Infinity points (${sweepVar.id}=${val})`);
            });
            (m.points || []).forEach((pt, pi) => {
                ok(isFinite(pt.x) && isFinite(pt.y), `${sim.id}: point[${pi}] "${pt.id}" is finite (${sweepVar.id}=${val})`);
            });
            (m.arrows || []).forEach((a, ai) => {
                const finite = Array.isArray(a.from) && Array.isArray(a.to) && [a.from[0], a.from[1], a.to[0], a.to[1]].every(isFinite);
                ok(finite, `${sim.id}: arrow[${ai}] endpoints are finite (${sweepVar.id}=${val})`);
            });
            (m.handles || []).forEach((h, hi) => {
                ok(varIds.has(h.bind), `${sim.id}: handle[${hi}] "${h.id}" binds to a declared var (got "${h.bind}")`);
                ok(h.axis === 'x' || h.axis === 'y', `${sim.id}: handle[${hi}] "${h.id}" declares axis x or y`);
                ok(isFinite(h.x) && isFinite(h.y), `${sim.id}: handle[${hi}] "${h.id}" is at a finite position (${sweepVar.id}=${val})`);
                // k is the data-units-per-variable-unit factor the drag divides
                // by; a zero or non-finite k makes the handle unmovable or
                // sends the variable to Infinity on the first pixel of a drag.
                if (h.k !== undefined) ok(isFinite(h.k) && h.k !== 0, `${sim.id}: handle[${hi}] "${h.id}" has a usable k (got ${h.k})`);
            });

            // Every Graph Lab must NAME what just happened — a diagram with no
            // verdict is the exact failure this mode exists to fix.
            ok(m.verdict && typeof m.verdict.title === 'string' && m.verdict.title.length > 0,
                `${sim.id}: model() returns a verdict with a title (${sweepVar.id}=${val})`);
            ok(['movement', 'shift', 'both', 'none'].includes(m.verdict.kind),
                `${sim.id}: verdict.kind is a known kind (got "${m.verdict && m.verdict.kind}")`);

            const readingsOK = Array.isArray(m.readings)
                ? m.readings.every(r => r && typeof r.label === 'string' && r.value !== undefined)
                : typeof m.readings === 'string';
            ok(readingsOK, `${sim.id}: readings are {label,value} rows or an HTML string (${sweepVar.id}=${val})`);
            if (Array.isArray(m.readings)) {
                const nan = m.readings.some(r => typeof r.value === 'string' && /NaN|Infinity|undefined/.test(r.value));
                ok(!nan, `${sim.id}: no reading renders NaN/Infinity/undefined (${sweepVar.id}=${val})`);
            }

            if (m.metrics) {
                Object.entries(m.metrics).forEach(([k, v2]) => {
                    if (typeof v2 === 'number') ok(isFinite(v2) || v2 === Infinity, `${sim.id}: metrics.${k} is not NaN (${sweepVar.id}=${val})`);
                });
                if (sim.challenge && typeof sim.challenge.check === 'function') {
                    try { sim.challenge.check(state, m.metrics); } catch (e) { ok(false, `${sim.id}: challenge.check() threw — ${e.message}`); }
                }
            }
        }
    });

    // Every declared scenario must be reachable AND actually change something
    // — a preset that sets a variable outside its own slider range would
    // leave the chip and the diagram disagreeing.
    (cfg.scenarios || []).forEach((sc, si) => {
        Object.entries(sc.set || {}).forEach(([k, v2]) => {
            const decl = cfg.vars.find(x => x.id === k);
            ok(!!decl, `${sim.id}: scenario[${si}] "${sc.label}" sets a declared var (${k})`);
            if (decl) ok(v2 >= decl.min && v2 <= decl.max, `${sim.id}: scenario[${si}] "${sc.label}" sets ${k}=${v2} inside [${decl.min}, ${decl.max}]`);
        });
        const state = Object.assign({}, base, sc.set || {});
        try { cfg.model(state, { prev: base, base }); }
        catch (e) { ok(false, `${sim.id}: scenario[${si}] "${sc.label}" threw — ${e.message}`); }
    });

    ok(calls > 0, `${sim.id}: graph-lab sweep executed at least one model() call`);
}

function sweepDataLab(sim) {
    const cols = sim.dataLab.columns;
    const runsOn = [sim.dataLab.defaultRows];

    // Edge case: every numeric cell corrupted to an invalid value —
    // dataLabValidate() must sanitize before calculate() ever sees it.
    const corrupted = sim.dataLab.defaultRows.map(r => {
        const bad = Object.assign({}, r);
        cols.forEach(c => { if (c.type !== 'text') bad[c.id] = 'not-a-number'; });
        return bad;
    });
    runsOn.push(corrupted);

    // Edge case: minimum row count, and (if room) one extra row via
    // addRowDefault, matching what "+ Add Row" would actually insert.
    const minRows = sim.dataLab.defaultRows.slice(0, sim.dataLab.minRows || 2);
    if (minRows.length) runsOn.push(minRows);

    runsOn.forEach((rows, idx) => {
        const clean = dataLabValidate(sim, rows);
        let result;
        try {
            result = sim.dataLab.calculate(clean);
        } catch (e) {
            ok(false, `${sim.id}: dataLab.calculate() threw on dataset #${idx} — ${e.message}`);
            return;
        }
        ok(result && typeof result === 'object', `${sim.id}: dataLab.calculate() returns an object (dataset #${idx})`);
        (result.stats || []).forEach(s => ok(s.label && s.value !== undefined, `${sim.id}: stat row has label+value (dataset #${idx})`));
        (result.traces || []).forEach((tr, i) => {
            ['x', 'y', 'values'].forEach(axis => {
                if (!Array.isArray(tr[axis])) return;
                const bad = tr[axis].some(n => typeof n === 'number' && !isFinite(n));
                ok(!bad, `${sim.id}: trace[${i}].${axis} has no NaN/Infinity (dataset #${idx})`);
            });
        });
        if (result.metrics && sim.challenge && typeof sim.challenge.check === 'function') {
            try { sim.challenge.check({}, result.metrics); } catch (e) { ok(false, `${sim.id}: challenge.check() threw — ${e.message}`); }
        }
    });
}

function checkExplorer(sim) {
    const ex = sim.explorer;
    if (ex.type === 'timeline') {
        ok(Array.isArray(ex.eras) && ex.eras.length >= 2, `${sim.id}: timeline has >=2 eras`);
        ex.eras.forEach((e, i) => ok(e.period && e.title && e.body, `${sim.id}: era[${i}] has period/title/body`));
    } else if (ex.type === 'cards') {
        ok(Array.isArray(ex.cards) && ex.cards.length >= 2, `${sim.id}: cards has >=2 items`);
        ex.cards.forEach((c, i) => {
            ok(c.prompt && Array.isArray(c.options) && c.options.length >= 2, `${sim.id}: card[${i}] has prompt+options`);
            ok(Number.isInteger(c.correctIndex) && c.correctIndex >= 0 && c.correctIndex < c.options.length, `${sim.id}: card[${i}].correctIndex is a valid option index`);
            ok(typeof c.explain === 'string' && c.explain.length > 10, `${sim.id}: card[${i}] has a real explanation`);
        });
    } else if (ex.type === 'scenario') {
        ok(Array.isArray(ex.scenarios) && ex.scenarios.length >= 2, `${sim.id}: scenario has >=2 options`);
        ex.scenarios.forEach((s, i) => ok(s.id && s.label && s.summary, `${sim.id}: scenario[${i}] has id/label/summary`));
    }
}

// ── 4. Targeted formula-correctness spot checks ─────────────────
function findSim(id) { return SIMS.find(s => s.id === id); }
function approx(a, b, eps, label) { return ok(Math.abs(a - b) < eps, `${label} (got ${a}, expected ≈${b})`); }

// Regression guard for the circular-flow layout-jump bug: switching the
// Economy Model (2/3/4-Sector) or the Financial Market toggle must never
// move a node that was ALREADY visible before the toggle. The bug this
// guards against was Financial Market silently sliding from bottom-centre
// to bottom-left the instant Foreign Sector was added (each sector's node
// must own one permanent (x, y) anchor, never a slot shared/recomputed
// from which OTHER sectors happen to be active) — see
// docs/economics/models/circular-flow.md.
function extractNodePos(html, label) {
    const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`<circle cx="([\\d.]+)" cy="([\\d.]+)"[^>]*><\\/circle>\\s*<text[^>]*>[^<]*<\\/text>\\s*<text[^>]*>${escapedLabel}<\\/text>`);
    const m = html.match(re);
    return m ? { x: parseFloat(m[1]), y: parseFloat(m[2]) } : null;
}
// The 2-sector identities the circular-flow model doc states: Y = C with no
// leakage; Y = C + S (households) and C + I = Y (firms) with the Financial
// Market on. With banks on, Factor Payments used to stay at its slider, so
// the defaults showed Y = 100 with C + S = 120.
(function testCircularFlowTwoSectorIdentities() {
    const sim = findSim('macro-gdp');
    let bad = null, n = 0;
    for (const bank of ['no', 'yes']) for (let c = 20; c <= 150; c += 13) for (let w = 20; w <= 150; w += 26) for (let sv = 0; sv <= 80; sv += 20) {
        const m = sim.customRender(stubEl(), Object.assign(collectDefaults(sim), { sector: '2', bank, consumption: c, wages: w, saving: sv })).metrics;
        n++;
        const Y = m.wages, okHH = Math.abs(Y - (m.consumption + m.saving)) < 1e-9, okFirm = Math.abs(m.consumption + (bank === 'yes' ? m.investment : 0) - Y) < 1e-9;
        const okGdp = Math.abs(m.gdpExp - Y) < 1e-9 && (bank === 'yes' || m.saving === 0);
        if (!(okHH && okFirm && okGdp) && !bad) bad = `bank ${bank}, C ${c}, wages slider ${w}, S ${sv}: Y ${Y}, C ${m.consumption}, S ${m.saving}, I ${m.investment}, GDP ${m.gdpExp}`;
    }
    ok(!bad, `Circular Flow: 2-sector, every slider setting (${n}): Factor Payments Y = C + S, firms' receipts C + I = Y, GDP (expenditure) = Y${bad ? ' — ' + bad : ''}`);
    const def = sim.customRender(stubEl(), Object.assign(collectDefaults(sim), { sector: '2', bank: 'yes' }));
    ok(def.metrics.wages === 120 && /Factor Payments are set to Consumption \+ Savings here/.test(def.readings), 'Circular Flow: 2-sector + banks at the defaults: Y = 90 + 30 = 120, and the readings say why the slider is overridden');
    const three = sim.customRender(stubEl(), Object.assign(collectDefaults(sim), { sector: '3', bank: 'yes', wages: 110 })).metrics;
    ok(three.wages === 110, 'Circular Flow: 3-sector keeps the Factor Payments slider (illustrative, may be out of equilibrium)');
})();

(function testCircularFlowTopology() {
    const sim = findSim('macro-gdp');
    const render = (sector, bank) => {
        const el = stubEl();
        sim.customRender(el, Object.assign(collectDefaults(sim), { sector, bank }));
        return el._html;
    };

    const html2 = render('2', 'no');
    const html3 = render('3', 'no');
    const html3bank = render('3', 'yes');
    const html4bank = render('4', 'yes');
    const html4nobank = render('4', 'no');

    const hh2 = extractNodePos(html2, 'Households'), firm2 = extractNodePos(html2, 'Firms');
    const hh3 = extractNodePos(html3, 'Households'), firm3 = extractNodePos(html3, 'Firms');
    ok(hh2 && firm2 && hh3 && firm3, 'Circular Flow: Households/Firms nodes are present in 2- and 3-sector renders');
    approx(hh2.x, hh3.x, 0.01, 'Circular Flow: Households.x unchanged 2-Sector -> 3-Sector');
    approx(hh2.y, hh3.y, 0.01, 'Circular Flow: Households.y unchanged 2-Sector -> 3-Sector');
    approx(firm2.x, firm3.x, 0.01, 'Circular Flow: Firms.x unchanged 2-Sector -> 3-Sector');
    approx(firm2.y, firm3.y, 0.01, 'Circular Flow: Firms.y unchanged 2-Sector -> 3-Sector');

    // The actual bug: Financial Market's anchor must be IDENTICAL whether
    // or not Foreign Sector also happens to be on screen.
    const bank3 = extractNodePos(html3bank, 'Financial Market (Banks)');
    const bank4 = extractNodePos(html4bank, 'Financial Market (Banks)');
    ok(bank3 && bank4, 'Circular Flow: Financial Market node is present with the bank ON in both 3- and 4-sector');
    approx(bank3.x, bank4.x, 0.01, 'Circular Flow: Financial Market.x does NOT move when Foreign Sector is added (the regression this guards)');
    approx(bank3.y, bank4.y, 0.01, 'Circular Flow: Financial Market.y does NOT move when Foreign Sector is added');

    // Symmetrically: Foreign Sector's anchor must be identical whether or
    // not the Financial Market is also switched on.
    const foreign4bank = extractNodePos(html4bank, 'Foreign Sector');
    const foreign4nobank = extractNodePos(html4nobank, 'Foreign Sector');
    ok(foreign4bank && foreign4nobank, 'Circular Flow: Foreign Sector node is present with and without the Financial Market');
    approx(foreign4bank.x, foreign4nobank.x, 0.01, 'Circular Flow: Foreign Sector.x does NOT move when Financial Market is toggled off');
    approx(foreign4bank.y, foreign4nobank.y, 0.01, 'Circular Flow: Foreign Sector.y does NOT move when Financial Market is toggled off');

    // Government's anchor must also survive every combination untouched.
    const gov3 = extractNodePos(html3, 'Government');
    const gov4 = extractNodePos(html4bank, 'Government');
    ok(gov3 && gov4, 'Circular Flow: Government node is present in 3-sector and 4-sector+bank');
    approx(gov3.x, gov4.x, 0.01, 'Circular Flow: Government.x unchanged across every combination');
    approx(gov3.y, gov4.y, 0.01, 'Circular Flow: Government.y unchanged across every combination');

    // No two simultaneously-visible nodes may collide (a hard-coded anchor
    // typo could silently overlap two nodes at the same point).
    const allNodes4 = ['Households', 'Firms', 'Government', 'Financial Market (Banks)', 'Foreign Sector']
        .map(l => ({ l, p: extractNodePos(html4bank, l) }));
    for (let i = 0; i < allNodes4.length; i++) {
        for (let j = i + 1; j < allNodes4.length; j++) {
            const a = allNodes4[i].p, b = allNodes4[j].p;
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            ok(dist > 60, `Circular Flow: ${allNodes4[i].l} and ${allNodes4[j].l} nodes do not overlap (distance ${dist.toFixed(0)})`);
        }
    }
})();

// ── Panel collapse (js/panel-collapse.js) ────────────────────────
(function testPanelCollapseStorageAndErrors() {
    const loadPanelCollapsed = vm.runInContext('loadPanelCollapsed', context);
    const savePanelCollapsed = vm.runInContext('savePanelCollapsed', context);

    const origLocalStorage = sandbox.localStorage;
    const store = {};

    // Mock functional localStorage
    sandbox.localStorage = {
        getItem: (k) => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); }
    };

    // 1. Normal retrieval
    store['econsim-panel-test1'] = '1';
    store['econsim-panel-test2'] = '0';
    ok(loadPanelCollapsed('test1', false) === true, 'loadPanelCollapsed: returns true when stored value is "1"');
    ok(loadPanelCollapsed('test2', true) === false, 'loadPanelCollapsed: returns false when stored value is "0"');

    // 2. Default fallbacks when key is missing (getItem returns null)
    ok(loadPanelCollapsed('missing', true) === true, 'loadPanelCollapsed: returns defaultCollapsed (true) when key missing');
    ok(loadPanelCollapsed('missing', false) === false, 'loadPanelCollapsed: returns defaultCollapsed (false) when key missing');
    ok(loadPanelCollapsed('missing', undefined) === false, 'loadPanelCollapsed: handles undefined defaultCollapsed correctly');

    // 3. Error handling on load (e.g., private browsing / localStorage blocked)
    sandbox.localStorage.getItem = () => { throw new Error('SecurityError: Access is denied'); };
    ok(loadPanelCollapsed('test1', true) === true, 'loadPanelCollapsed: falls back to defaultCollapsed (true) when getItem throws');
    ok(loadPanelCollapsed('test1', false) === false, 'loadPanelCollapsed: falls back to defaultCollapsed (false) when getItem throws');

    // 4. Save behavior
    let savedKey = null, savedVal = null;
    sandbox.localStorage.setItem = (k, v) => { savedKey = k; savedVal = v; };
    savePanelCollapsed('saveKey', true);
    ok(savedKey === 'econsim-panel-saveKey' && savedVal === '1', 'savePanelCollapsed: saves "1" for collapsed=true');
    savePanelCollapsed('saveKey', false);
    ok(savedKey === 'econsim-panel-saveKey' && savedVal === '0', 'savePanelCollapsed: saves "0" for collapsed=false');

    // 5. Error handling on save
    sandbox.localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
    let saveThrew = false;
    try {
        savePanelCollapsed('saveKey', true);
    } catch {
        saveThrew = true;
    }
    ok(!saveThrew, 'savePanelCollapsed: safely catches storage errors when setItem throws');

    // Restore original localStorage mock
    sandbox.localStorage = origLocalStorage;
})();

(function testInitPanelCollapseDOM() {
    const initPanelCollapse = vm.runInContext('initPanelCollapse', context);

    function makeEl() {
        const classes = new Set();
        const attrs = {};
        const listeners = {};
        return {
            classList: {
                toggle: (cls, flag) => { flag ? classes.add(cls) : classes.delete(cls); },
                contains: (cls) => classes.has(cls)
            },
            setAttribute: (k, v) => { attrs[k] = String(v); },
            getAttribute: (k) => attrs[k],
            dataset: {},
            addEventListener: (evt, fn) => {
                listeners[evt] = listeners[evt] || [];
                listeners[evt].push(fn);
            },
            _trigger: (evt, eObj = {}) => {
                (listeners[evt] || []).forEach(fn => fn(eObj));
            },
            _classes: classes,
            _attrs: attrs
        };
    }

    const panel = makeEl();
    const header = makeEl();

    initPanelCollapse(panel, header, 'domTestKey', true);
    ok(panel._classes.has('collapsed'), 'initPanelCollapse: panel gets "collapsed" class when defaultCollapsed is true');
    ok(header._attrs['aria-expanded'] === 'false', 'initPanelCollapse: header aria-expanded is "false" when collapsed');
    ok(header.dataset.collapseWired === '1', 'initPanelCollapse: marks header dataset.collapseWired = "1"');

    // Simulate click toggle
    header._trigger('click');
    ok(!panel._classes.has('collapsed'), 'initPanelCollapse: click toggle uncollapses panel');
    ok(header._attrs['aria-expanded'] === 'true', 'initPanelCollapse: click toggle sets aria-expanded = "true"');

    // Calling initPanelCollapse again on already wired header does not double wire
    initPanelCollapse(panel, header, 'domTestKey', true);
    header._trigger('click');
    ok(panel._classes.has('collapsed'), 'initPanelCollapse: idempotency prevents duplicate listener stacking on second init call');
})();

// ── Shared transition layer (js/transition-layer.js) ─────────────
// The cause→effect half of the learning loop. These assert the layer's
// two load-bearing properties: it names only effects that are real
// economic quantities that really moved, and it ghosts only the curves
// that actually moved — the second is the movement-vs-shift distinction
// generalised, so it is tested against a real model, not a fixture.
(function testTransitionLayerMetricDiff() {
    const sim = { id: 'fixture' };
    const changes = diffMetrics(sim,
        { price: 10, qty: 100, mode: 'a', flag: true, untouched: 5 },
        { price: 11, qty: 250, mode: 'b', flag: false, untouched: 5 }, 3);
    const keys = changes.map(c => c.key);
    ok(keys.indexOf('mode') === -1, 'Transition layer: string metrics (mode flags) are never reported as effects');
    ok(keys.indexOf('flag') === -1, 'Transition layer: boolean metrics are never reported as effects');
    ok(keys.indexOf('untouched') === -1, 'Transition layer: unchanged metrics are not reported as effects');
    ok(keys.indexOf('price') !== -1 && keys.indexOf('qty') !== -1, 'Transition layer: numeric metrics that moved ARE reported');
    ok(keys[0] === 'qty', 'Transition layer: effects are ranked by relative move, so the biggest mover is named first');
    ok(changes.find(c => c.key === 'price').rose === true, 'Transition layer: direction is recorded correctly for a rise');

    const capped = diffMetrics(sim, { a: 1, b: 1, c: 1, d: 1 }, { a: 2, b: 3, c: 4, d: 5 }, 2);
    ok(capped.length === 2, 'Transition layer: effect list is capped so one change cannot print a wall of numbers');

    // A move far below display precision would show as an identical
    // before → after pair in the readings, which reads as a bug.
    const noise = diffMetrics(sim, { x: 1000 }, { x: 1000.0001 }, 3);
    ok(noise.length === 0, 'Transition layer: sub-display-precision noise is not reported as an effect');
})();

(function testTransitionLayerGhostGeometry() {
    const line = (name, ys) => ({ name, mode: 'lines', x: ys.map((_, i) => i), y: ys });
    const prev = [line('Moved', [1, 2, 3, 4]), line('Stayed', [9, 9, 9, 9]), { name: 'Bars', type: 'bar', y: [1, 2, 3, 4] }];
    const next = [line('Moved', [5, 6, 7, 8]), line('Stayed', [9, 9, 9, 9]), { name: 'Bars', type: 'bar', y: [5, 6, 7, 8] }];
    const ghosts = buildGhostTraces(prev, next);
    ok(ghosts.length === 1, 'Transition layer: only the curve that MOVED gets a ghost (movement-vs-shift, generalised)');
    ok(ghosts[0].name.indexOf('Moved') === 0, 'Transition layer: the ghost belongs to the curve that moved');
    ok(JSON.stringify(ghosts[0].y) === JSON.stringify([1, 2, 3, 4]), 'Transition layer: ghost geometry IS the previous model output, not a re-derivation');
    ok(ghosts[0].showlegend === false, 'Transition layer: ghosts stay out of the legend so they read as subordinate');

    const axisPrev = [Object.assign(line('Secondary', [1, 2, 3, 4]), { yaxis: 'y2' })];
    const axisNext = [Object.assign(line('Secondary', [5, 6, 7, 8]), { yaxis: 'y2' })];
    ok(buildGhostTraces(axisPrev, axisNext)[0].yaxis === 'y2', 'Transition layer: a secondary-axis curve ghosts onto its own axis, not the primary one');
})();

(function testTransitionLayerOnRealModel() {
    // Raising the price control from equilibrium (60) to a floor (80)
    // must be reported as a real, correctly-directed economic effect.
    const pc = findSim('micro-price-controls');
    const before = pc.compute({ ctrl: 60, demandShift: 0 });
    const after = pc.compute({ ctrl: 80, demandShift: 0 });
    const effects = diffMetrics(pc, before.metrics, after.metrics, 3);
    const gapEffect = effects.find(e => e.key === 'gap');
    ok(!!gapEffect, 'Transition layer: a price floor is reported as moving the shortage/surplus metric');
    ok(gapEffect.rose === true, 'Transition layer: imposing a floor above equilibrium is reported as the surplus RISING');
    ok(gapEffect.label === 'Shortage / Surplus', "Transition layer: the sim's own metricLabels name the effect in economics terms");

    // The AD-AS lab is the sharpest test of the ghost rule: raising
    // autonomous consumption shifts AGGREGATE DEMAND and must leave
    // AGGREGATE SUPPLY exactly where it was. The layer has to work that
    // out from the model's output alone, with no per-sim hint.
    const adas = findSim('macro-inflation-gap');
    const base = { dc: 0, di: 0, dg: 0, dnx: 0 };
    const adasGhosts = buildGhostTraces(
        adas.compute(base).traces,
        adas.compute(Object.assign({}, base, { dc: 10 })).traces
    );
    const ghostNames = adasGhosts.map(g => g.name);
    ok(ghostNames.some(n => n.indexOf('Aggregate Demand') === 0), 'Transition layer: raising autonomous consumption ghosts the Aggregate Demand curve (it moved)');
    ok(!ghostNames.some(n => n.indexOf('Aggregate Supply') === 0), 'Transition layer: Aggregate Supply gets NO ghost, because a demand-side change leaves it in place');
})();

// ── Mima (js/mima-context.js, js/mima-explain.js) ────────────────
// Text and speech read from the exact same mimaExplain() call in
// js/mima-ui.js — these tests check the SOURCE that guarantee applies to,
// and that Mima never states a fact her own context doesn't contain
// (never contradicts the simulator, per CLAUDE.md's Mima section).
(function testMimaExplainNeverInventsFacts() {
    const ctx = {
        lang: 'en', mode: 'simulator', title: 'Fixture Sim', isFirstRender: false,
        changedControls: [{ id: 'price', label: 'Price', before: '40', after: '80' }],
        effects: [{ key: 'q', label: 'Quantity', before: 10, after: 25, rose: true }],
        ghostedNames: ['Demand'], allTraceNames: ['Demand', 'Supply'], verdict: null, keyIdea: null
    };
    const explain = mimaExplain(ctx, 'explain');
    ok(explain.text.indexOf('Price') !== -1 && explain.text.indexOf('40') !== -1 && explain.text.indexOf('80') !== -1,
        'Mima: the cause (control changed) is stated using the context\'s own values');
    ok(explain.text.indexOf('Quantity') !== -1 && explain.text.indexOf('25') !== -1,
        'Mima: the effect is stated using the model\'s own metric values, not invented ones');
    ok(explain.text.indexOf('Demand') !== -1, 'Mima: the curve she names as moved matches the ghosted curve the engine actually drew');

    const shiftResult = mimaExplain(ctx, 'movementOrShift');
    ok(shiftResult.text.indexOf('Demand') !== -1, 'Mima (movement/shift): names the curve that actually moved');
    ok(shiftResult.text.indexOf('Supply') !== -1, 'Mima (movement/shift): also names the curve that stayed unchanged, when there is one');

    const noEffectCtx = Object.assign({}, ctx, { effects: [], ghostedNames: [] });
    const noEffectText = mimaExplain(noEffectCtx, 'why').text;
    ok(noEffectText.indexOf('Quantity') === -1, "Mima: does not report an effect that the context says didn't happen");
})();

(function testMimaExplainReadsGraphLabVerdictVerbatim() {
    // Mima must reuse the Graph Lab's own verdict.kind, never re-derive
    // movement/shift herself — this is the literal test of "Mima must
    // never contradict the simulator."
    ['movement', 'shift', 'both', 'none'].forEach(kind => {
        const ctx = { lang: 'en', mode: 'graphlab', title: 'Fixture GraphLab', isFirstRender: false,
            changedControls: [{ id: 'price', label: 'Price', before: '50', after: '60' }],
            effects: [], verdict: { kind, title: `verdict-${kind}` }, ghostedNames: [], allTraceNames: [] };
        const text = mimaExplain(ctx, 'movementOrShift').text;
        const expectedWord = kind === 'movement' ? 'MOVEMENT' : kind === 'shift' ? 'SHIFT' : kind === 'both' ? 'BOTH' : 'Nothing has moved';
        ok(text.indexOf(expectedWord) !== -1, `Mima (graphlab verdict='${kind}'): names exactly the verdict the Graph Lab computed, not a different one`);
    });
})();

(function testMimaTextAndVoiceShareOneSource() {
    // js/mima-ui.js's Speak/Replay buttons call MimaVoice.speak(lastResult.text, lastResult.lang)
    // where lastResult IS the object shown in the text panel — asserted
    // here by construction: mimaExplain() returns {text, lang} as one
    // object, so there is no second call path that could diverge.
    const ctx = { lang: 'hi', mode: 'simulator', title: 'स्थिरता', isFirstRender: true, changedControls: [], effects: [], ghostedNames: [], allTraceNames: [] };
    const r1 = mimaExplain(ctx, 'explain');
    const r2 = mimaExplain(ctx, 'explain');
    ok(r1.text === r2.text, 'Mima: same context + same intent always produces the same text (deterministic, not generative)');
    ok(r1.lang === 'hi', "Mima: Hindi UI context produces a Hindi-tagged result for the voice layer to speak in Hindi");
})();

(function testMimaLanguageFollowsContext() {
    const base = { mode: 'simulator', title: 'X', isFirstRender: true, changedControls: [], effects: [], ghostedNames: [], allTraceNames: [] };
    const en = mimaExplain(Object.assign({}, base, { lang: 'en' }), 'explain');
    const hi = mimaExplain(Object.assign({}, base, { lang: 'hi' }), 'explain');
    ok(en.lang === 'en' && hi.lang === 'hi', 'Mima: language tag on the result matches the context language, for every intent');
    ok(en.text !== hi.text, 'Mima: English and Hindi contexts produce genuinely different text, not the same string relabelled');
})();

(function testMimaHandlesNoActiveSimulation() {
    const result = mimaExplain(null, 'explain');
    ok(typeof result.text === 'string' && result.text.length > 0, 'Mima: gives a sensible prompt when no simulation is open, rather than throwing or showing blank text');
})();

(function testRenderChallengeShellXSS() {
    const cardEl = stubEl();
    const bodyEl = stubEl();

    const elements = {
        'challenge-card': cardEl,
        'challenge-body': bodyEl
    };

    const origGetById = sandbox.document.getElementById;
    const origCreateElem = sandbox.document.createElement;

    sandbox.document.getElementById = (id) => elements[id] || null;
    sandbox.document.createElement = (tag) => {
        const el = stubEl();
        el.tagName = tag.toUpperCase();
        return el;
    };

    const simWithXSS = {
        challenge: {
            prompt: '<script>alert("XSS")</script> & MR < AR',
            check: () => false
        }
    };

    renderChallengeShell(simWithXSS);

    const promptEl = bodyEl.children.find(child => child.className === 'challenge-prompt');
    const statusEl = bodyEl.children.find(child => child.className === 'challenge-status');

    ok(!!promptEl, 'renderChallengeShell: prompt element created safely');
    ok(!!statusEl, 'renderChallengeShell: status element created safely');
    ok(promptEl && promptEl.textContent === '<script>alert("XSS")</script> & MR < AR', 'renderChallengeShell: textContent safely preserves exact prompt string without raw HTML injection');
    ok(bodyEl.innerHTML === '', 'renderChallengeShell: body.innerHTML set to empty string before appending safe DOM children');

    sandbox.document.getElementById = origGetById;
    sandbox.document.createElement = origCreateElem;
})();

// ── Graph Lab glide (js/graph-lab-engine.js glGlideSvg) ───────────
// A scenario preset or Reset no longer teleports the diagram: it glides,
// and every frame is model() run at values part-way between the old and
// new state — with SEVERAL variables moving at once, off the step grid.
// The single-variable domain sweep above never visits those combined
// in-between states, so walk the exact glide path for every scenario of
// every Graph Lab (defaults → scenario, which Reset then reverses).
(function testGraphLabGlidePathsStayFinite() {
    let paths = 0;
    SIMS.filter(sim => sim.mode === 'graphlab').forEach(sim => {
        const cfg = sim.graphLab;
        const base = {};
        cfg.vars.forEach(v => { base[v.id] = v.value; });
        (cfg.scenarios || []).forEach((sc, si) => {
            const target = Object.assign({}, base, sc.set || {});
            paths++;
            for (let i = 1; i < 12; i++) {
                const e = i / 12;
                const v = {};
                cfg.vars.forEach(cv => { v[cv.id] = base[cv.id] + (target[cv.id] - base[cv.id]) * e; });
                let m;
                try { m = cfg.model(Object.assign({}, v), { prev: target, base: target }); } catch (err) {
                    ok(false, `${sim.id}: model() threw on the glide into scenario ${si} at ${(e * 100).toFixed(0)}% — ${err.message}`);
                    return;
                }
                const finite = (m.curves || []).every(c => (c.pts || []).every(pt => isFinite(pt[0]) && isFinite(pt[1]))) &&
                    (m.points || []).every(p => isFinite(p.x) && isFinite(p.y)) &&
                    (m.handles || []).every(h => isFinite(h.x) && isFinite(h.y));
                ok(finite, `${sim.id}: glide frame into scenario ${si} at ${(e * 100).toFixed(0)}% has only finite geometry`);
            }
        });
    });
    ok(paths > 0, 'Graph Lab glide: at least one scenario glide path was exercised');
})();

// ── Producer's equilibrium = the real profit maximum ─────────────
// The lab used to require "MC rising" literally, which is only the same as
// "MC cuts MR from below" under perfect competition. Under monopoly it put
// equilibrium at MC's minimum (Q 7.55) instead of the profit maximum (4.35).
// Check the model's eqQ against a brute-force profit search everywhere.
(function testProducerEquilibriumIsProfitMax() {
    const sim = findSim('gl-revenue-producer-eq');
    const M = st => sim.graphLab.model(st, {});
    let compared = 0;
    [0, 2, 4, 7, 10].forEach(market => [20, 34, 50].forEach(price => [-6, 0, 8].forEach(cost => {
        const base = { q: 8, price, market, cost };
        const eqQ = M(base).metrics.eqQ;
        if (!eqQ) return;
        let best = { q: 1, p: -Infinity };
        for (let q = 1; q <= 19; q += 0.05) { const p = M(Object.assign({}, base, { q })).metrics.profit; if (p > best.p) best = { q, p }; }
        if (best.q <= 1.05 || best.q >= 18.95) return; // corner solution: no interior MR = MC
        compared++;
        ok(Math.abs(eqQ - best.q) <= 0.11, `Producer eq (market ${market}, price ${price}, cost ${cost}): MR = MC output ${eqQ.toFixed(2)} is the profit-maximising output ${best.q.toFixed(2)}`);
    })));
    ok(compared >= 20, `Producer eq: compared against brute-force profit maxima in ${compared} cases`);
})();

// ── Cost curves: the "minimum of AC" verdict must be reachable ─────
// It used to need |MC − AC| < 0.15 at an output the 0.5-step slider can
// land on — true in 110 of ~14,000 states, never at the defaults, and not
// at the "Read cost at min AC" scenario either. For every cost condition,
// exactly one reachable output must carry it: the one where AC is lowest.
(function testCostMinimumIsReachable() {
    const sim = findSim('gl-cost-curves');
    const qv = sim.graphLab.vars.find(v => v.id === 'q');
    let configs = 0;
    for (let tfc = 20; tfc <= 160; tfc += 20) for (let eff = -6; eff <= 6; eff += 3) {
        const grid = [];
        for (let q = qv.min; q <= qv.max + 1e-9; q += qv.step) grid.push(sim.graphLab.model({ q, tfc, eff }, {}));
        const flagged = grid.filter(m => m.metrics.atMinAC);
        const lowest = grid.reduce((a, b) => (b.metrics.ac < a.metrics.ac ? b : a));
        configs++;
        ok(flagged.length === 1, `Cost curves (TFC ${tfc}, eff ${eff}): exactly one reachable output is named AC's minimum (found ${flagged.length})`);
        ok(flagged.length === 1 && flagged[0].metrics.q === lowest.metrics.q, `Cost curves (TFC ${tfc}, eff ${eff}): it is the reachable output where AC is lowest`);
        ok(flagged.length === 1 && /minimum point/.test(flagged[0].verdict.title), `Cost curves (TFC ${tfc}, eff ${eff}): the verdict there says so`);
    }
    const sc = sim.graphLab.scenarios.find(s => /min AC/.test(s.label));
    const base = {}; sim.graphLab.vars.forEach(v => { base[v.id] = v.value; });
    ok(/minimum point/.test(sim.graphLab.model(Object.assign(base, sc.set), {}).verdict.title), 'Cost curves: the "Read cost at min AC" scenario really lands on the minimum-point verdict');
    ok(configs > 20, 'Cost curves: minimum checked across many cost conditions');
})();

// ── Effect-line labels in Hindi (js/transition-layer.js + js/i18n_hi_metrics.js) ──
// The "⚡ परिणामी प्रभाव" line — and Mima, who reads it aloud — used to show
// every metric name in English in Hindi mode (89 of 89). Every numeric metric
// a simulator sim can produce must now resolve to a Devanagari label, and the
// Hindi map must not carry keys that match no real metric (a stale entry would
// mean a renamed metric silently fell back to English).
(function testEffectLabelsAreTranslated() {
    const metricLabel = vm.runInContext('metricLabel', context);
    const hasDeva = t => /[ऀ-ॿ]/.test(t);
    vm.runInContext('mergeSimTranslations(); currentLang = "hi";', context);
    let total = 0;
    try {
        SIMS.filter(sim => (sim.mode || 'simulator') === 'simulator').forEach(sim => {
            const keys = new Set();
            const base = collectDefaults(sim);
            const states = [base];
            (sim.controls || []).filter(c => c.type === 'select').forEach(c => c.options.forEach(o => states.push(Object.assign({}, base, { [c.id]: o.value }))));
            states.forEach(st => {
                let r;
                try { r = typeof sim.compute === 'function' ? sim.compute(st) : sim.customRender(stubEl(), st); } catch (e) { return; }
                Object.entries((r && r.metrics) || {}).forEach(([k, v]) => { if (typeof v === 'number') keys.add(k); });
            });
            keys.forEach(k => {
                total++;
                const label = metricLabel(sim, k);
                ok(hasDeva(label), `${sim.id}: effect label for "${k}" is Hindi in Hindi mode (got "${label}")`);
            });
            const hiMap = (SIM_I18N_HI[sim.id] && SIM_I18N_HI[sim.id].metricLabels) || {};
            Object.keys(hiMap).forEach(k => ok(keys.has(k), `${sim.id}: Hindi metricLabels.${k} matches a real numeric metric`));
        });
    } finally {
        vm.runInContext('currentLang = "en";', context);
    }
    ok(total > 80, `Effect labels: checked ${total} metric labels across simulator sims`);
    // A Hindi effect line must also reach Mima as Hindi, not English.
    const gb = findSim('macro-govt-budget');
    vm.runInContext('currentLang = "hi";', context);
    const fx = diffMetrics(gb, gb.compute({ rr: 150, re: 180, interest: 30 }).metrics, gb.compute({ rr: 150, re: 220, interest: 30 }).metrics, 3, ['re']);
    vm.runInContext('currentLang = "en";', context);
    ok(fx.length > 0 && fx.every(e => hasDeva(e.label)), 'Effect labels: diffMetrics hands Hindi labels to the readings panel and Mima in Hindi mode');
})();

// ── Graph Lab verdicts in Hindi ─────────────────────────────────────
// Every verdict a Graph Lab can show must carry a Hindi twin built in the
// same branch from the same numbers. Sweeps every variable pair, every
// scenario and every story step. "Same numbers" is the honesty check: a
// Hindi banner that states a different figure (or drops one) than the
// English would be a second, disagreeing claim about the same model.
(function testGraphLabVerdictsAreTranslated() {
    const hasDeva = t => /[ऀ-ॿ]/.test(t);
    const plain = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
    const nums = t => (plain(t).match(/\d+(?:\.\d+)?/g) || []).sort().join(',');
    // Three or more English words in a row = an untranslated sentence.
    // Symbols such as MR, MC, IC₂, Qd, Px/Py, OP, D₁D₁ stay as they are.
    const englishRun = t => (plain(t).match(/\b[A-Za-z]{2,}\b(?:[\s,'’-]+\b[A-Za-z]{2,}\b){2,}/) || [null])[0];
    let checked = 0;
    SIMS.filter(s => s.mode === 'graphlab').forEach(sim => {
        const cfg = sim.graphLab;
        const def = {}; cfg.vars.forEach(v => { def[v.id] = v.value; });
        const vals = v => { const o = [v.value]; for (let i = 0; i <= 10; i++) o.push(+(v.min + (v.max - v.min) * i / 10).toFixed(4)); return o; };
        const states = [def];
        cfg.vars.forEach(a => vals(a).forEach(x => {
            states.push(Object.assign({}, def, { [a.id]: x }));
            cfg.vars.forEach(b => { if (b !== a) vals(b).forEach(y => states.push(Object.assign({}, def, { [a.id]: x, [b.id]: y }))); });
        }));
        (cfg.scenarios || []).forEach(sc => states.push(Object.assign({}, def, sc.set)));
        (cfg.stories || []).forEach(st => st.steps.forEach(step => states.push(Object.assign({}, def, step.set || {}))));
        const seen = new Set();
        let bad = 0;
        states.forEach(st => {
            const vd = cfg.model(st, {}).verdict;
            if (!vd) return;
            const key = plain(vd.title) + '|' + plain(vd.detail);
            if (seen.has(key)) return;
            seen.add(key);
            checked++;
            const hi = vd.hi;
            const where = `${sim.id} "${plain(vd.title).trim().slice(0, 60)}"`;
            if (!hi) { bad++; ok(false, `${where}: verdict has a Hindi twin`); return; }
            const fails = [];
            if (!hasDeva(hi.title)) fails.push('title not Hindi');
            if (vd.detail && !hasDeva(hi.detail)) fails.push('detail not Hindi');
            const run = englishRun(hi.title) || englishRun(hi.detail);
            if (run) fails.push(`English left: "${run}"`);
            if (nums(hi.title) + '|' + nums(hi.detail) !== nums(vd.title) + '|' + nums(vd.detail)) fails.push(`numbers differ: EN ${nums(vd.title)}|${nums(vd.detail)} vs HI ${nums(hi.title)}|${nums(hi.detail)}`);
            if ((vd.chips || []).length !== ((hi.chips || vd.chips) || []).length) fails.push('chip count differs');
            if (vd.chips && vd.chips.length && !(hi.chips || []).every(hasDeva)) fails.push('chips not Hindi');
            if (fails.length) { bad++; ok(false, `${where}: ${fails.join('; ')}`); }
        });
        ok(bad === 0, `${sim.id}: all ${seen.size} distinct verdicts have an honest Hindi twin`);
    });
    ok(checked > 100, `Graph Lab verdicts: checked ${checked} distinct verdict states`);
    // ...and the engine actually shows it: banner and Mima snapshot in Hindi mode.
    const demand = findSim('gl-demand-movement-shift');
    const m = demand.graphLab.model(Object.assign({}, ...demand.graphLab.vars.map(v => ({ [v.id]: v.value })), { price: demand.graphLab.vars.find(v => v.id === 'price') ? 40 : undefined }), {});
    vm.runInContext('currentLang = "hi";', context);
    let html, local;
    try {
        html = vm.runInContext('glVerdictHTML', context)(m.verdict);
        local = vm.runInContext('glLocalVerdict', context)(m.verdict);
    } finally { vm.runInContext('currentLang = "en";', context); }
    ok(hasDeva(plain(html)) && !englishRun(html.replace(/class="[^"]*"|style="[^"]*"/g, '')), 'Graph Lab verdicts: glVerdictHTML renders the Hindi banner in Hindi mode');
    ok(local.kind === m.verdict.kind && hasDeva(local.title), 'Graph Lab verdicts: glLocalVerdict keeps verdict.kind (Mima/PREDICT read it) and swaps the text');
    ok(vm.runInContext('glLocalVerdict', context)(m.verdict).title === m.verdict.title, 'Graph Lab verdicts: English mode is untouched');
    const strip = vm.runInContext('mimaStripTags', context);
    ok(strip('MC &lt; AC → <b>AC अभी घट रहा है</b>') === 'MC < AC → AC अभी घट रहा है', 'Mima: verdict entities are decoded before display/speech (no "&lt;" read aloud)');
})();

// ── Graph Lab diagram text in Hindi ─────────────────────────────────
// Axis titles, curve/point/arrow labels, ticks and handle hints are drawn
// inside the SVG from the model's own text; js/i18n_hi_diagram.js translates
// them. Sweeps every lab: after translation no English word may remain, the
// numbers in every label must survive unchanged, every pair must match some
// text the lab really draws (no dead entries), and English mode is untouched.
(function testGraphLabDiagramIsTranslated() {
    const tr = vm.runInContext('glDiagramText', context);
    const DIAG = vm.runInContext('GL_DIAGRAM_HI', context);
    const hasDeva = t => /[ऀ-ॿ]/.test(t);
    // A word with two or more lowercase letters is English prose; symbols
    // such as DD, D₁D₁, AC, MRT, IC₂, Px, Qd, Y_F, OP stay as they are.
    const englishWord = t => (String(t).match(/\b[A-Za-z][a-z]{2,}\b/) || [null])[0];
    const nums = t => (String(t).match(/\d+(?:\.\d+)?/g) || []).join(',');
    SIMS.filter(s => s.mode === 'graphlab').forEach(sim => {
        const cfg = sim.graphLab;
        const texts = new Set([cfg.x && cfg.x.label, cfg.y && cfg.y.label]);
        const def = {}; cfg.vars.forEach(v => { def[v.id] = v.value; });
        const vals = v => { const o = [v.value]; for (let i = 0; i <= 10; i++) o.push(+(v.min + (v.max - v.min) * i / 10).toFixed(4)); return o; };
        const states = [def];
        cfg.vars.forEach(a => vals(a).forEach(x => {
            states.push(Object.assign({}, def, { [a.id]: x }));
            cfg.vars.forEach(b => { if (b !== a) vals(b).forEach(y => states.push(Object.assign({}, def, { [a.id]: x, [b.id]: y }))); });
        }));
        (cfg.scenarios || []).forEach(sc => states.push(Object.assign({}, def, sc.set)));
        (cfg.stories || []).forEach(st => st.steps.forEach(step => states.push(Object.assign({}, def, step.set || {}))));
        states.forEach(st => {
            const m = cfg.model(st, {});
            (m.curves || []).forEach(c => texts.add(c.label));
            (m.points || []).forEach(p => { texts.add(p.label); texts.add(p.sub); if (typeof p.xTick === 'string') texts.add(p.xTick); if (typeof p.yTick === 'string') texts.add(p.yTick); });
            (m.arrows || []).forEach(a => texts.add(a.label));
            (m.handles || []).forEach(h => texts.add(h.hint));
        });
        texts.delete(undefined); texts.delete(null); texts.delete('');
        const pairs = DIAG[sim.id] || [];
        const used = new Set();
        vm.runInContext('currentLang = "hi";', context);
        const bad = [];
        try {
            texts.forEach(t => {
                pairs.forEach(([en]) => { if (String(t).includes(en)) used.add(en); });
                const hi = tr(t, sim);
                const w = englishWord(hi);
                if (w) bad.push(`"${t}" → "${hi}" (English "${w}" left)`);
                else if (nums(hi) !== nums(t)) bad.push(`"${t}" → "${hi}" (numbers changed)`);
            });
        } finally { vm.runInContext('currentLang = "en";', context); }
        ok(bad.length === 0, `${sim.id}: all ${texts.size} diagram texts are Hindi in Hindi mode${bad.length ? ' — ' + bad.slice(0, 3).join('; ') : ''}`);
        const dead = pairs.filter(([en]) => !used.has(en)).map(([en]) => en);
        ok(dead.length === 0, `${sim.id}: every GL_DIAGRAM_HI pair matches a real diagram text${dead.length ? ' — dead: ' + dead.join(' | ') : ''}`);
        ok(pairs.every(([, hi]) => hasDeva(hi)), `${sim.id}: every GL_DIAGRAM_HI translation is Devanagari`);
        texts.forEach(t => { if (tr(t, sim) !== t) ok(false, `${sim.id}: English mode leaves "${t}" untouched`); });
        // Chip tooltips: every English hint has a Hindi one.
        cfg.vars.filter(v => v.hint).forEach(v => {
            const h = SIM_I18N_HI[sim.id] && SIM_I18N_HI[sim.id].graphLab && SIM_I18N_HI[sim.id].graphLab.vars && SIM_I18N_HI[sim.id].graphLab.vars[v.id];
            ok(h && hasDeva(h.hint || ''), `${sim.id}: chip "${v.id}" tooltip has a Hindi hint`);
        });
    });
})();

// ── No English left in Hindi mode: chapter tags, charts, readings ───
// The older READINGS check only proves each DECLARED pattern disappears; it
// cannot see a sentence nobody declared. This sweep looks at the output
// itself: every sim's chapter tag, and — across each control's sampled
// values and every select option — every chart text (trace names, axis and
// chart titles, annotations, category labels), readings line and formula,
// after translation. Any English word left fails. Chart translations must
// keep every number, and no CHART_I18N_HI / chapter entry may be dead.
(function testHindiHasNoEnglishResidue() {
    const tc = vm.runInContext('translateChartText', context);
    const rowsHi = vm.runInContext('localDefaultRows', context);
    const CH = vm.runInContext('CHART_I18N_HI', context);
    const UNITS = vm.runInContext('UNIT_TITLES_HI', context), TOPICS = vm.runInContext('TOPIC_LABELS_HI', context), PARTS = vm.runInContext('PART_TITLES_HI', context);
    const chapter = vm.runInContext('chapterTagText', context);
    // Symbols that are notation, not English: Yfe (full-employment income), Exy (cross elasticity).
    const SYMBOLS = /\b(Yfe|Exy)\b/g;
    const plain = t => String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(SYMBOLS, ' ');
    const englishRun = t => (plain(t).match(/\b[A-Za-z][a-z]{2,}(?:[\s,'’:/()-]+[A-Za-z][a-z]{1,})*\b/) || [null])[0];
    const nums = t => (String(t).match(/\d+(?:\.\d+)?/g) || []).join(',');
    const used = {};
    vm.runInContext('mergeSimTranslations(); currentLang = "hi";', context);
    try {
        SIMS.forEach(sim => {
            const tag = chapter(sim);
            ok(!englishRun(tag), `${sim.id}: chapter tag is Hindi in Hindi mode (got "${tag}")`);
            const mode = sim.mode || 'simulator';
            const results = [];
            if (mode === 'simulator' && typeof sim.compute === 'function') {
                const base = collectDefaults(sim);
                (sim.controls || []).forEach(c => sampleValues(c).forEach(v => { try { results.push(sim.compute(Object.assign({}, base, { [c.id]: v }))); } catch (e) { /* NaN sweep covers crashes */ } }));
                // Second pass: inside every option of every select (a "view"/"type" switch),
                // sweep the other controls too — corner / edge text that only exists in a
                // non-default view (e.g. a two-good corner solution) must be covered as well.
                (sim.controls || []).filter(c => c.type === 'select').forEach(sel => sel.options.forEach(o => {
                    const inView = Object.assign({}, base, { [sel.id]: o.value });
                    (sim.controls || []).filter(c => c.id !== sel.id && c.type !== 'select').forEach(c => sampleValues(c).forEach(v => { try { results.push(sim.compute(Object.assign({}, inView, { [c.id]: v }))); } catch (e) { /* covered by NaN sweep */ } }));
                }));
            } else if (mode === 'datalab' && sim.dataLab) {
                results.push(sim.dataLab.calculate(dataLabValidate(sim, rowsHi(sim))));
            } else if (typeof sim.customRender === 'function') {
                // Hand-built SVG (the circular flow): every <text> it draws.
                const textsOf = () => {
                    const out = [];
                    const base = collectDefaults(sim);
                    const states = [base];
                    (sim.controls || []).filter(c => c.type === 'select').forEach(c => c.options.forEach(o => states.push(Object.assign({}, base, { [c.id]: o.value }))));
                    states.forEach(st => { const el = stubEl(); sim.customRender(el, st); (el.innerHTML.match(/<text[^>]*>([^<]*)<\/text>/g) || []).forEach(t => out.push(t.replace(/<[^>]+>/g, ''))); });
                    return out;
                };
                const hiTexts = textsOf();
                vm.runInContext('currentLang = "en";', context);
                const enTexts = textsOf();
                vm.runInContext('currentLang = "hi";', context);
                const bad = hiTexts.filter(t => englishRun(t));
                ok(bad.length === 0, `${sim.id}: every SVG label is Hindi in Hindi mode${bad.length ? ' — ' + [...new Set(bad)].slice(0, 4).join(' | ') : ''}`);
                (CH[sim.id] || []).forEach(([en]) => { if (enTexts.some(t => t.includes(en))) used[en + '@' + sim.id] = true; });
            }
            if (!results.length) return;
            const texts = new Set(), lines = new Set();
            results.forEach(r => {
                (r.traces || []).forEach(t => {
                    texts.add(t.name);
                    [t.text, t.labels, t.x, t.y].forEach(a => { if (Array.isArray(a)) a.forEach(v => { if (typeof v === 'string') texts.add(v); }); else if (typeof a === 'string') texts.add(a); });
                });
                const L = r.layout || {}, title = x => (x && (x.text || x));
                texts.add(title(L.title)); ['xaxis', 'yaxis', 'xaxis2', 'yaxis2'].forEach(k => L[k] && texts.add(title(L[k].title)));
                (L.annotations || []).forEach(a => texts.add(a.text));
                if (r.readings) lines.add(r.readings);
                if (r.interpretation) lines.add(r.interpretation);
                (r.stats || []).forEach(st => { lines.add(String(st.label)); lines.add(String(st.value)); });
                (r.formulas || []).forEach(f => lines.add(f));
            });
            const pairs = (CH[sim.id] || []).map(p => p[0]);
            const bad = [];
            // A shape/annotation placed BY CATEGORY NAME must still name a drawn
            // category after translation, or it silently loses its position.
            const lc = vm.runInContext('localizeChart', context);
            results.forEach(r => {
                const shown = lc(sim, r.traces || [], r.layout || {});
                const cats = new Set();
                shown.traces.forEach(t => [t.x, t.y].forEach(a => Array.isArray(a) && a.forEach(v => typeof v === 'string' && cats.add(v))));
                [...(shown.layout.annotations || []), ...(shown.layout.shapes || [])].forEach(o => ['x', 'y', 'x0', 'x1', 'y0', 'y1'].forEach(k => {
                    if (typeof o[k] === 'string' && !/^(paper|x|y)\d*$/.test(o[k]) && !cats.has(o[k])) bad.push(`anchor ${k}="${o[k]}" names no drawn category`);
                }));
            });
            texts.forEach(t => {
                if (typeof t !== 'string' || !t) return;
                pairs.concat(CH._common.map(p => p[0])).forEach(en => { if (new RegExp(`(?<![A-Za-z])${en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z])`).test(t)) used[en + '@' + (pairs.includes(en) ? sim.id : '_common')] = true; });
                const hi = tc(sim, t);
                const w = englishRun(hi);
                if (w) bad.push(`chart "${t}" → "${hi}" ("${w}")`);
                else if (nums(hi) !== nums(t)) bad.push(`chart "${t}" → "${hi}" (numbers changed)`);
            });
            lines.forEach(l => { const w = englishRun(translateReadings(sim, l)); if (w) bad.push(`text "${w}" in "${plain(l).replace(/\s+/g, ' ').trim().slice(0, 80)}"`); });
            ok(bad.length === 0, `${sim.id}: no English left in charts/readings/formulas in Hindi mode${bad.length ? ' — ' + bad.slice(0, 3).join('; ') : ''}`);
        });
    } finally { vm.runInContext('currentLang = "en";', context); }
    Object.keys(CH).forEach(id => {
        if (id !== '_common') ok(!!findSim(id), `CHART_I18N_HI: "${id}" is a real sim`);
        const dead = CH[id].filter(([en]) => !used[en + '@' + id]).map(([en]) => en);
        ok(dead.length === 0, `CHART_I18N_HI["${id}"]: every pair matches real chart text${dead.length ? ' — dead: ' + dead.join(' | ') : ''}`);
    });
    const unitsUsed = new Set(SIMS.map(s => s.unitTitle)), topicsUsed = new Set(SIMS.map(s => s.topicLabel)), partsUsed = new Set(Object.values(vm.runInContext('PART_TITLES', context)).flatMap(o => Object.values(o)));
    ok(Object.keys(UNITS).every(k => unitsUsed.has(k)) && Object.keys(TOPICS).every(k => topicsUsed.has(k)) && Object.keys(PARTS).every(k => partsUsed.has(k)), 'Chapter tags: every Hindi part/unit/topic entry names a real one (no dead entries)');
})();

// ── Quiz text in Hindi, and quiz pointers to real rows ─────────────
// In Hindi mode a quiz question may keep an English exam term only as a
// bracketed gloss after the Hindi ("मूल्यह्रास (depreciation)"). And when a
// computed question says 'read the "X" row', X must be a row the sim really
// shows — two explanations here named rows that did not exist.
(function testQuizHindiAndRowPointers() {
    const QB = vm.runInContext('QUIZ_BANK', context);
    const QH = vm.runInContext('quizHindiLabels', context);
    const quizRandomState = vm.runInContext('quizRandomState', context);
    const rowsHi = vm.runInContext('localDefaultRows', context);
    const bare = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/\([^()]*\)/g, ' ').replace(/\b(Yfe|Exy|kcal)\b/g, ' ');
    const englishRun = t => (bare(t).match(/\b[A-Za-z][a-z]{2,}(?:[\s,'’:/-]+[A-Za-z][a-z]{1,})*\b/) || [null])[0];
    const run = (sim, lang) => {
        vm.runInContext(`currentLang = "${lang}";`, context);
        try {
            const def = collectDefaults(sim);
            if (sim.mode === 'graphlab') { const st = {}; sim.graphLab.vars.forEach(v => { st[v.id] = v.value; }); return { st, out: sim.graphLab.model(st, {}) }; }
            if (sim.mode === 'datalab') { const st = lang === 'hi' ? rowsHi(sim) : sim.dataLab.defaultRows; return { st, out: sim.dataLab.calculate(dataLabValidate(sim, st)) }; }
            if (typeof sim.compute === 'function') return { st: def, out: sim.compute(def) };
            return null;
        } finally { vm.runInContext('currentLang = "en";', context); }
    };
    const bad = [];
    let pointers = 0;
    Object.keys(QB).forEach(id => {
        const sim = findSim(id); if (!sim) return;
        const b = QB[id];
        const items = [];
        (b.static || []).forEach((q, i) => items.push([`q${i}`, q]));
        const en = run(sim, 'en');
        (b.applyTemplates || []).forEach((tpl, i) => {
            if (!en) return;
            let q = null;
            vm.runInContext('currentLang = "hi";', context);
            try { const hi = run(sim, 'hi'); vm.runInContext('currentLang = "hi";', context); q = tpl.build(hi.st, (hi.out && hi.out.metrics) || {}); if (q) q = QH(sim, q); } catch (e) { q = null; } finally { vm.runInContext('currentLang = "en";', context); }
            if (q) items.push([`t${i}`, q]);
            // ...and at random states, as the real quiz builds them: some
            // branches (e.g. "depreciation" vs "appreciation") only fire
            // away from the defaults.
            if (sim.mode !== 'datalab') {
                for (let k = 0; k < 12; k++) {
                    vm.runInContext('currentLang = "hi";', context);
                    try {
                        const st = quizRandomState(sim);
                        const out = sim.mode === 'graphlab' ? sim.graphLab.model(st, { prev: st, base: st }) : (typeof sim.compute === 'function' ? sim.compute(st) : null);
                        if (!out) break;
                        const qr = tpl.build(st, out.metrics || {});
                        if (qr) items.push([`t${i}@rand`, QH(sim, qr)]);
                    } catch (e) { /* a state the template skips */ } finally { vm.runInContext('currentLang = "en";', context); }
                }
            }
            // Row pointers, checked in English against the sim's own output.
            let qe = null; try { qe = tpl.build(en.st, (en.out && en.out.metrics) || {}); } catch (e) { qe = null; }
            const ex = qe && qe.explain && qe.explain.en;
            (String(ex || '').match(/"([^"]+)" row/g) || []).forEach(m => {
                const label = m.slice(1, m.lastIndexOf('"'));
                pointers++;
                const o = en.out || {};
                const shown = [String(o.readings || ''), ...((Array.isArray(o.readings) ? o.readings : []).map(r => r.label)), ...((o.stats || []).map(st => st.label))].join(' | ');
                if (!shown.includes(label)) bad.push(`${id} t${i}: points to a "${label}" row the sim does not show`);
            });
        });
        items.forEach(([where, q]) => {
            const texts = [q.question, q.explain, ...(q.options || []), ...Object.values(q.misconceptions || {})];
            // Plain-string options (computed numbers) are shown as-is in both
            // languages, so a template's plain strings were built in Hindi mode.
            texts.forEach(v => {
                const hiText = v && typeof v.hi === 'string' ? v.hi : (where[0] === 't' && typeof v === 'string' ? v : null);
                if (hiText === null) return;
                const w = englishRun(hiText); if (w) bad.push(`${id} ${where}: Hindi has bare English "${w}" — "${hiText.slice(0, 70)}"`);
            });
        });
    });
    ok(bad.length === 0, `Quiz: Hindi text glosses English only in brackets, and every "… row" pointer names a real row (${pointers} pointers checked)${bad.length ? ' — ' + bad.slice(0, 4).join('; ') : ''}`);
})();

// ── Explicit state machines (js/state-machine.js) ───────────────────
// The primitive itself, then a STRUCTURAL audit of every machine the app
// registers (no transition to a missing state, no unreachable state, no dead
// end a user could get stuck in), then the quiz flow that used to let a
// language toggle score one question twice. Browser-level regressions for the
// app/PREDICT/voice machines live in tools/smoke.js. Map of every machine,
// explicit or still implicit: docs/architecture/state-machines.md.
(function testStateMachines() {
    const create = vm.runInContext('createMachine', context);
    const MS = vm.runInContext('ECONSIM_MACHINES', context);
    const log = [];
    const m = create({
        id: '__test', initial: 'a', context: { n: 0 },
        states: {
            a: { on: { GO: 'b', GUARDED: { target: 'b', guard: (c, p) => !!(p && p.ok) } }, exit: () => log.push('exit a') },
            b: { on: { BACK: { target: 'a', action: c => { c.n++; log.push('action'); } }, STAY: 'b' }, enter: () => log.push('enter b'), exit: () => log.push('exit b') }
        }
    });
    const seen = [];
    m.subscribe((to, from, ev) => seen.push(`${from}>${to}:${ev}`));
    ok(m.state === 'a' && !m.can('BACK') && m.can('GO'), 'FSM: starts in its initial state; can() reflects the table');
    ok(m.send('BACK') === false && m.state === 'a' && m.snapshot().lastRejected.event === 'BACK', 'FSM: an event not allowed in this state is refused, changes nothing, and is recorded');
    ok(m.send('GUARDED', { ok: false }) === false && m.state === 'a', 'FSM: a failing guard refuses the transition');
    ok(m.send('GUARDED', { ok: true }) && m.state === 'b', 'FSM: a passing guard allows it');
    m.send('STAY');
    ok(log.join(',') === 'exit a,enter b', 'FSM: exit runs before enter; a self-transition runs neither');
    m.send('BACK');
    ok(log.slice(2).join(',') === 'exit b,action' && m.context.n === 1, 'FSM: on a transition the order is exit → action → enter');
    ok(seen.join(' ') === 'a>b:GUARDED b>b:STAY b>a:BACK', 'FSM: subscribers hear every accepted transition, never a refused one');
    let threw = false; try { create({ id: 'bad', initial: 'nope', states: { a: {} } }); } catch { threw = true; }
    ok(threw, 'FSM: a machine whose initial state does not exist is rejected at definition time');
    delete MS.__test; delete MS.bad;

    // Structural audit of every real machine.
    const ids = Object.keys(MS);
    ok(['quiz', 'predictGate', 'voice'].every(id => ids.includes(id)), `FSM: quiz, predictGate and voice machines are registered (got ${ids.join(', ')})`);
    ids.forEach(id => {
        const d = MS[id].definition();
        const names = Object.keys(d.states);
        const targets = s0 => Object.values(d.states[s0]).map(t => (typeof t === 'string' ? t : (t.target || s0)));
        const missing = names.flatMap(s0 => targets(s0).filter(t => !names.includes(t)).map(t => `${s0}→${t}`));
        ok(missing.length === 0, `FSM ${id}: every transition targets a real state${missing.length ? ' — ' + missing.join(', ') : ''}`);
        const reach = new Set([d.initial]); let grew = true;
        while (grew) { grew = false; [...reach].forEach(s0 => targets(s0).forEach(t => { if (!reach.has(t)) { reach.add(t); grew = true; } })); }
        const unreachable = names.filter(n => !reach.has(n));
        ok(unreachable.length === 0, `FSM ${id}: every state is reachable from "${d.initial}"${unreachable.length ? ' — unreachable: ' + unreachable.join(', ') : ''}`);
        const deadEnds = names.filter(n => !targets(n).some(t => t !== n));
        ok(deadEnds.length === 0, `FSM ${id}: no state is a dead end (each can be left)${deadEnds.length ? ' — ' + deadEnds.join(', ') : ''}`);
    });

    // The quiz flow, through its real functions.
    const qm = MS.quiz;
    const run = code => vm.runInContext(code, context);
    const sim = findSim('micro-elasticity');
    run('closeQuiz()');
    context.__qsim = sim;
    run('openQuiz(__qsim)');
    const st = () => run('({ s: quizMachine.state, score: quizState.score, index: quizState.index, n: quizState.items.length })');
    ok(st().s === 'asking' && st().n >= 10, 'quiz FSM: opening a quiz starts asking question 1');
    const ci = run('quizView(quizState.items[0]).correctIndex');
    run(`selectQuizAnswer(${ci})`);
    ok(st().s === 'answered' && st().score === 1, 'quiz FSM: a correct answer moves to answered and scores 1');
    run('currentLang = "hi"; renderQuizQuestion();');
    const hiQ = run('quizState.questions[0].question');
    run(`selectQuizAnswer(${ci})`);
    run('currentLang = "en";');
    ok(st().s === 'answered' && st().score === 1, 'quiz FSM: a re-render (language toggle) keeps the question answered — answering again scores nothing');
    ok(/[ऀ-ॿ]/.test(hiQ), 'quiz FSM: the same question re-localizes to Hindi mid-quiz');
    const total = st().n;
    for (let i = 1; i < total; i++) { run('advanceQuiz()'); run('selectQuizAnswer(0)'); }
    ok(st().index === total - 1 && st().s === 'answered', 'quiz FSM: NEXT steps through every question');
    ok(qm.can('NEXT') === false && qm.can('FINISH') === true, 'quiz FSM: on the last question only FINISH is possible');
    run('advanceQuiz()');
    ok(st().s === 'results', 'quiz FSM: finishing the last question shows results');
    run('closeQuiz()');
    ok(st().s === 'closed', 'quiz FSM: closing returns to closed');
    delete context.__qsim;
})();

// ── Data Lab CSV in and out (js/datalab-engine.js, roadmap Step 7) ─────
// A table must survive Download → Sheets → Import unchanged, in both
// languages; real spreadsheet exports (BOM, CRLF, semicolons, tabs, quoted
// commas, "₹1,250") must read correctly; and a text cell must never reach a
// spreadsheet as a live formula.
(function testDataLabCsv() {
    const toCSV = context.dataLabToCSV, fromCSV = context.dataLabRowsFromCSV, parse = context.parseCSV;
    const labs = SIMS.filter(s => s.mode === 'datalab' && s.dataLab);
    ok(labs.length >= 9, `CSV: found ${labs.length} Data Labs`);
    ['en', 'hi'].forEach(lang => {
        vm.runInContext(`mergeSimTranslations(); currentLang = "${lang}";`, context);
        try {
            labs.forEach(sim => {
                const rows = vm.runInContext('localDefaultRows', context)(sim);
                const want = JSON.stringify(dataLabValidate(sim, rows));
                const csv = toCSV(sim, rows);
                ok(parse(csv).rows[0].length === sim.dataLab.columns.length, `CSV ${lang}: ${sim.id} header names every column`);
                const back = fromCSV(sim, csv);
                ok(!back.error && back.usedHeader && back.unmatched.length === 0 && back.badCells === 0, `CSV ${lang}: ${sim.id} reads its own file by header (${JSON.stringify(back.error || back.unmatched)})`);
                ok(!back.error && JSON.stringify(dataLabValidate(sim, back.rows)) === want, `CSV ${lang}: ${sim.id} round-trips Download → Import unchanged`);
                // The same table with its columns in reverse order still lands in the right columns.
                const q = c => (/[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c);
                const reversed = parse(csv).rows.map(r => r.slice().reverse().map(q).join(',')).join('\n');
                const rev = fromCSV(sim, reversed);
                ok(!rev.error && JSON.stringify(dataLabValidate(sim, rev.rows)) === want, `CSV ${lang}: ${sim.id} matches columns by heading, not position`);
            });
        } finally { vm.runInContext('currentLang = "en";', context); }
    });

    const md = findSim('micro-market-demand'), ct = findSim('stats-central-tendency'), idx = findSim('stats-index-numbers');
    // Spreadsheet quirks.
    const p1 = parse('\uFEFFa;b\r\n"1;5";"he said ""hi"""\r\n\r\n');
    ok(p1.sep === ';' && JSON.stringify(p1.rows) === JSON.stringify([['a', 'b'], ['1;5', 'he said "hi"']]), 'CSV: BOM, CRLF, semicolons, quotes and blank lines parse');
    ok(parse('x\ty\n1\t2\n').sep === '\t', 'CSV: a tab-separated paste is detected');
    const money = fromCSV(idx, 'Commodity,Base Year Price,Current Year Price\nRice,"₹1,250",₹1300\nOil,40,44\nDal,90,99\n');
    ok(!money.error && money.rows[0].p0 === 1250 && money.rows[0].p1 === 1300 && money.badCells === 0, 'CSV: "₹1,250" reads as 1250');
    const euro = fromCSV(idx, 'Commodity;Base Year Price;Current Year Price\nRice;12,5;13,5\nOil;40;44\nDal;90;99\n');
    ok(!euro.error && euro.rows[0].p0 === 12.5, 'CSV: a decimal comma reads correctly in a semicolon file');
    // No header: read by position. A header in words we cannot match: skipped, read by position.
    const bare = fromCSV(md, '12,0,0,0\n10,2,0,0\n8,4,3,0\n');
    ok(!bare.error && !bare.usedHeader && bare.rows.length === 3 && bare.rows[2].qb === 3, 'CSV: a file with no header row is read by position');
    const foreign = fromCSV(md, 'P,A,B,C\n12,0,0,0\n10,2,0,0\n8,4,3,0\n');
    ok(!foreign.error && foreign.rows.length === 3 && foreign.rows[0].price === 12, 'CSV: an unreadable header row is skipped, columns read by position');
    // Partial header: "Name, Marks" — Marks is matched, the name column takes what is left.
    const partial = fromCSV(ct, 'Name,Marks\nAsha,52\nRavi,61\nMeena,47\nSoham,70\n');
    ok(!partial.error && partial.rows[1].label === 'Ravi' && partial.rows[1].value === 61 && partial.unmatched.length === 1, `CSV: a matched heading wins; the unmatched column is read from the column left over (${JSON.stringify(partial)})`);
    // Shortened headings, as a student types them in Sheets.
    const short = fromCSV(md, 'Household C,Price,Household A,Household B\n0,12,0,0\n0,10,2,0\n2,6,6,6\n');
    ok(!short.error && short.unmatched.length === 0 && short.rows[2].qc === 2 && short.rows[2].price === 6 && short.rows[1].qa === 2, 'CSV: shortened headings ("Household A") still find their columns');
    // Limits and bad cells.
    ok(fromCSV(md, '').error === 'empty' && fromCSV(md, 'Price (₹ per unit)\n').error === 'empty', 'CSV: an empty file or a header alone changes nothing');
    ok(fromCSV(md, '10,1,1,1\n8,2,2,2\n').error === 'tooFew', 'CSV: fewer rows than the lab needs changes nothing');
    const many = fromCSV(md, Array.from({ length: 20 }, (_, i) => `${20 - i},${i},0,0`).join('\n'));
    ok(!many.error && many.rows.length === md.dataLab.maxRows && many.truncatedFrom === 20, 'CSV: rows beyond the lab limit are cut, and the student is told');
    const bad = fromCSV(md, '12,0,0,abc\n10,2,0,0\n8,4,3,0\n');
    ok(!bad.error && bad.badCells === 1 && dataLabValidate(md, bad.rows)[0].qc === 0, 'CSV: a non-number cell is counted and falls back to the column default');
    // Formula injection: a text cell starting with = or + must not reach Sheets as a formula, and comes back as typed.
    const evil = [{ label: '=HYPERLINK("http://x","y")', value: 50 }, { label: '+1', value: 60 }, { label: 'Ravi, Jr.', value: 70 }, { label: 'Asha', value: 80 }];
    const evilCsv = toCSV(ct, evil);
    ok(!/(^|,)[=+]/m.test(evilCsv) && evilCsv.includes('"\'=HYPERLINK(""http://x"",""y"")"') && evilCsv.includes('"Ravi, Jr."'), 'CSV: text that looks like a formula is written as plain text; commas are quoted');
    const evilBack = fromCSV(ct, evilCsv);
    ok(!evilBack.error && evilBack.rows[0].label === '=HYPERLINK("http://x","y")' && evilBack.rows[1].label === '+1' && evilBack.rows[2].label === 'Ravi, Jr.', 'CSV: those cells come back exactly as typed');
    // Messages exist in both languages.
    const I18N = vm.runInContext('I18N_HI', context);
    ['csvImport', 'csvDownload', 'csvImported', 'csvTruncated', 'csvUnmatched', 'csvBadCells', 'csvEmpty', 'csvTooFew', 'csvReadError', 'csvImportHint', 'csvDownloadHint'].forEach(k => {
        ok(/[\u0900-\u097F]/.test(I18N[`engine.${k}`] || ''), `CSV: engine.${k} has Hindi text`);
    });
    const msg = context.dataLabImportMessage({ rows: [1, 2, 3], unmatched: [], badCells: 2, truncatedFrom: 0 }, 'survey.csv');
    ok(msg.ok && msg.text.includes('3') && msg.text.includes('survey.csv') && msg.text.includes('2') && !/\{\w+\}/.test(msg.text), 'CSV: the import message fills in its numbers');
})();

// ── Save graph as PNG / SVG (js/graph-export.js, roadmap Step 8) ──────
(function testGraphExport() {
    const kind = context.graphExportKind, name = context.graphExportFileName, urls = context.svgLocalUrlRefs;
    const el = (cls, data, inner) => ({
        classList: { contains: c => (cls || []).includes(c) }, data,
        querySelector: sel => (sel.split(',').map(x => x.trim()).some(x => inner.includes(x)) ? {} : null)
    });
    ok(kind(el(['js-plotly-plot'], [{}], [])) === 'plotly', 'Graph export: a Plotly chart (Simulator / Data Lab) is saved through Plotly');
    ok(kind(el([], undefined, ['svg.gl-svg'])) === 'svg', 'Graph export: a Graph Lab diagram is saved as SVG');
    ok(kind(el([], undefined, ['svg.flow-diagram'])) === 'svg', 'Graph export: the circular-flow diagram is saved as SVG');
    ok(kind(el([], undefined, ['svg'])) === null, 'Graph export: an icon SVG (Concept Explorer card) is not a graph');
    ok(kind(el(['js-plotly-plot'], [{}], []), { mode: 'explorer' }) === null && kind(null) === null, 'Graph export: nothing to save on an Explorer or an empty screen');
    ok(name({ id: 'micro-market-demand' }, 'png', new Date(2026, 11, 6)) === 'micro-market-demand-2026-12-06.png', 'Graph export: the file is named after the sim and the date');
    ok(name(null, 'svg', new Date(2026, 0, 2)) === 'graph-2026-01-02.svg', 'Graph export: a safe name when no sim is open');
    ok(urls('url("https://x.e2b.app/index.html#gl-axis-arrow")') === 'url(#gl-axis-arrow)' && urls('url(#a)') === 'url(#a)' && urls('none') === 'none', 'Graph export: marker references point inside the saved file');
    const I18N = vm.runInContext('I18N_HI', context);
    ['common.savePng', 'common.savePngHint', 'common.saveSvgHint', 'engine.graphSaved', 'engine.graphSaveFailed', 'engine.graphNone'].forEach(k => {
        ok(/[\u0900-\u097F]/.test(I18N[k] || ''), `Graph export: ${k} has Hindi text`);
    });
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    ok(/data-graph-export="png"/.test(html) && /data-graph-export="svg"/.test(html) && /js\/graph-export\.js\?v=\d+/.test(html), 'Graph export: index.html has both buttons and loads js/graph-export.js');
})();

// ── Economic-correctness audit regressions ──────────────────────────
// Each block states the economic RULE (not the current number) behind one
// of the 14 audit findings, so the error cannot quietly come back. See
// docs/economics/validation/audit-2026-11.md for the finding behind each.
(function testAuditRegressions() {
    const sweep = (c) => { const out = []; for (let x = c.min; x <= c.max + 1e-9; x += c.step) out.push(+x.toFixed(6)); return out; };
    const ctl = (sim, id) => sim.controls.find(c => c.id === id);

    // 1. Inflation/deflationary gap: measured VERTICALLY at Yfe; output never exceeds Yfe.
    const gapSim = findSim('macro-inflation-gap');
    const g0 = { dc: 0, di: 0, dg: 0, dnx: 0 };
    const up = gapSim.compute(Object.assign({}, g0, { dc: 10 })).metrics;
    ok(up.gapType === 'Inflationary Gap' && Math.abs(up.gapSize - 10) < 1e-9, 'Gap: +₹10 cr autonomous spending at full employment = an inflationary gap of exactly ₹10 cr, measured at Yfe');
    ok(Math.abs(up.gapSize - (up.adAtYfe - up.Yfe)) < 1e-9, 'Gap: size = AD at Yfe − Yfe (vertical), not Y* − Yfe (horizontal)');
    const down = gapSim.compute({ dc: -10, di: -10, dg: -10, dnx: -10 }).metrics;
    ok(down.gapType === 'Deflationary Gap' && Math.abs((down.Yfe - down.Ystar) - down.gapSize * 2.5) < 1e-6, 'Gap: deflationary — income falls by gap × multiplier (k = 2.5)');
    let outputOk = true;
    [-10, -5, 0, 5, 10].forEach(a => [-10, 0, 10].forEach(b => { const m = gapSim.compute({ dc: a, di: b, dg: a, dnx: b }).metrics; if (m.output > m.Yfe + 1e-9) outputOk = false; }));
    ok(outputOk, 'Gap: output never exceeds full-employment income');

    // 2. Single-good consumer equilibrium: MUx = Px, so Q* = 20 − P, and price matters.
    const ce = findSim('micro-consumer-equilibrium');
    sweep(ctl(ce, 'price')).forEach(P => {
        const m = ce.compute({ view: 'single', q: 5, price: P }).metrics;
        ok(Math.abs(m.Qstar - (20 - P)) < 1e-9, `Consumer eq (single good) at P = ₹${P}: Q* = 20 − P`);
        ok(Math.abs(ce.compute({ view: 'single', q: m.Qstar, price: P }).metrics.MU - P) < 1e-9, `Consumer eq at P = ₹${P}: at Q*, MU equals the price`);
    });
    ok(!/consumer stops at MU = 0/.test(ce.formulas.join(' ')), 'Consumer eq: no formula claims the consumer stops at MU = 0');

    // 3. Elasticity of supply: market < short < long at every price; long run elastic, short run inelastic.
    const es = findSim('micro-elasticity-supply');
    sweep(ctl(es, 'price')).forEach(P => {
        const [m, sh, lg] = ['market', 'short', 'long'].map(per => es.compute({ period: per, price: P }).metrics.Es);
        ok(m < sh && sh < lg, `Es at ₹${P}: market (${m.toFixed(2)}) < short (${sh.toFixed(2)}) < long (${lg.toFixed(2)})`);
        ok(lg > 1 && sh < 1, `Es at ₹${P}: long run elastic (>1), short run inelastic (<1)`);
    });

    // 4. Returns to a factor: Phase I exactly while MP is rising.
    const pc = findSim('micro-producer-costs');
    for (let L = 2; L <= 24; L++) {
        const m = pc.compute({ view: 'product', labor: L }).metrics;
        const prevMP = pc.compute({ view: 'product', labor: L - 1 }).metrics.MP;
        const nextMP = pc.compute({ view: 'product', labor: Math.min(24, L + 1) }).metrics.MP;
        const rising = nextMP > m.MP && m.MP > prevMP;
        if (rising) ok(m.phase === 1, `LVP at L = ${L}: MP rising ⇒ Phase I`);
        if (m.MP < prevMP && m.MP >= 0) ok(m.phase === 2, `LVP at L = ${L}: MP falling but positive ⇒ Phase II`);
        if (m.MP < 0) ok(m.phase === 3, `LVP at L = ${L}: MP negative ⇒ Phase III`);
    }

    // 5. Market structures: a homogeneous-product model never claims monopolistic competition.
    const ms = findSim('micro-market-structures');
    let mono = false;
    sweep(ctl(ms, 'n')).forEach(n => { if (/Monopolistic/.test(ms.compute({ mc: 20, n }).metrics.structure)) mono = true; });
    ok(!mono, 'Market structures: no number of firms is labelled "monopolistic competition"');

    // 6. Producer equilibrium (simulator): MR = MC exactly at Q*, wherever Q* is — no chart cap.
    const rp = findSim('micro-revenue-producer-equilibrium');
    let rpOk = true, rpCount = 0;
    ['perfect', 'downward'].forEach(mt => sweep(ctl(rp, 'price')).forEach(price => [2, 10, 40].forEach(mcBase => [0.5, 2, 5].forEach(mcSlope => {
        const m = rp.compute({ marketType: mt, price, mcBase, mcSlope, fc: 20 }).metrics;
        if (m.Qstar > 0) { rpCount++; if (Math.abs(m.MRatQstar - m.MCatQstar) > 1e-6) rpOk = false; }
        else if (m.shutdown !== true) rpOk = false;
    }))));
    ok(rpOk && rpCount > 50, `Producer eq (simulator): MR = MC at every positive Q* (${rpCount} cases), and Q* = 0 is flagged as no MR = MC point`);

    // 7. Budget: interest ≤ revenue expenditure; no "deficit explained by interest" text when there is no deficit.
    const gb = findSim('macro-govt-budget');
    let gbOk = true;
    [[300, 50, 80], [150, 180, 30], [150, 180, 80], [50, 300, 0]].forEach(([rr, re, interest]) => {
        const r = gb.compute({ rr, re, interest });
        const fd = (re + 90) - (rr + 60);
        if (Math.abs(r.metrics.fiscalDeficit - fd) > 1e-9) gbOk = false;
        if (fd <= 0 && /fiscal deficit is entirely/.test(r.readings)) gbOk = false;
        if (Math.abs(r.metrics.primaryDeficit - (fd - Math.min(interest, re))) > 1e-9) gbOk = false;
    });
    ok(gbOk, 'Budget: FD = TE − (RR + non-debt CR); PD uses interest capped at revenue expenditure; surplus text is honest');

    // 8. PPF: inside points strictly inside, outside points strictly outside — at EVERY X, including X = C.
    const ppf = findSim('micro-ppf');
    let ppfOk = true;
    sweep(ctl(ppf, 'resources')).forEach(C => sweep(ctl(ppf, 'x')).forEach(x => {
        const fr = X => (X > C ? -Infinity : C - (X * X) / C);
        const inn = ppf.compute({ resources: C, x, pointType: 'inefficient' }).metrics;
        const out = ppf.compute({ resources: C, x, pointType: 'unattainable' }).metrics;
        if (!(inn.Y < fr(inn.X) - 1e-9 || (inn.X === 0 && inn.Y < C))) ppfOk = false;
        if (!(out.X > C || out.Y > fr(out.X) + 1e-9)) ppfOk = false;
        if (inn.oppCost !== 0) ppfOk = false;
    }));
    ok(ppfOk, 'PPF: "inside" is always strictly inside and "outside" strictly outside the frontier; opportunity cost at an inside point is 0');

    // 9. Elasticity of demand: never a giant fake number above the choke price.
    const el = findSim('micro-elasticity');
    let elOk = true;
    sweep(ctl(el, 'price')).forEach(price => sweep(ctl(el, 'substitutes')).forEach(substitutes => {
        const m = el.compute({ type: 'price', price, substitutes, income: 40, pricey: 40 }).metrics;
        if (m.Ed !== null && (Math.abs(m.Ed) > 1000 || !isFinite(m.Ed))) elOk = false;
    }));
    ok(elOk, 'Elasticity: Ed is a real value or honestly "not defined" (Q = 0) — never a clamped −7600');

    // 10. Dispersion: quartiles by the CBSE (N+1)/4 method.
    const dsp = findSim('stats-dispersion');
    const sorted = [45, 52, 48, 60, 55, 50, 58].sort((a, b) => a - b);
    approx(dsp.compute({ spread: 4 }).metrics.qd, (sorted[5] - sorted[1]) / 2, 1e-9, 'Dispersion: QD from the 2nd and 6th items of 7 (CBSE (N+1)/4 method)');

    // 10b. Sampling vs census: SE = (σ/√n)·√((N−n)/(N−1)); margin = 1.96·SE; census → 0; cost linear in n.
    const sc = findSim('stats-sampling-census');
    const scM = sc.compute({ pop: 1000, spread: 15, pct: 10, unitCost: 60 }).metrics; // n = 100
    approx(scM.margin, 1.96 * (15 / Math.sqrt(100)) * Math.sqrt(900 / 999), 1e-9, 'Sampling: margin of error = 1.96·(σ/√n)·√((N−n)/(N−1))');
    approx(scM.cost, 100 * 60 / 1000, 1e-9, 'Sampling: survey cost = n × cost per household');
    ok(sc.compute({ pop: 1000, spread: 15, pct: 100, unitCost: 60 }).metrics.margin === 0, 'Sampling: a census (100%) has zero sampling error');
    const scA = sc.compute({ pop: 2000, spread: 15, pct: 10, unitCost: 60 }).metrics, scB = sc.compute({ pop: 2000, spread: 15, pct: 40, unitCost: 60 }).metrics;
    ok(scB.margin < scA.margin && scB.cost > scA.cost, 'Sampling: a bigger sample lowers the error and raises the cost');
    approx(scB.cost / scA.cost, 4, 1e-9, 'Sampling: 4× the sample costs exactly 4× as much (cost is linear in n)');
    ok(scB.margin / scA.margin > 0.4 && scB.margin / scA.margin < 0.6, 'Sampling: 4× the sample roughly halves the margin (√n law, slightly less with the finite-population correction)');
    ok([...Array(99)].some((_, i) => { const m = sc.compute({ pop: 2000, spread: 15, pct: i + 2, unitCost: 60 }).metrics; return m.margin > 0 && m.margin < 1 && i + 2 < 100; }), 'Sampling: the challenge (margin below ₹1 thousand with a sample under 100%) is reachable');

    // 10c. Unit 3 audit: undefined correlation, relative skew, mode drawn, index contribution.
    const corrSim = findSim('stats-correlation').dataLab;
    const flat = corrSim.calculate([{ x: 5, y: 40 }, { x: 5, y: 55 }, { x: 5, y: 60 }, { x: 5, y: 70 }]);
    ok(flat.metrics.rDefined === false && /not defined/.test(flat.interpretation), 'Correlation: constant x → r is "not defined", not a fake 0');
    const lin = corrSim.calculate([{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 6 }, { x: 4, y: 8 }]);
    approx(lin.metrics.pearsonR, 1, 1e-12, 'Correlation: perfectly linear data → r = +1');
    ok(/close to it/.test(lin.interpretation), 'Correlation: Spearman text says "close" only when r and ρ are close');
    const odd = corrSim.calculate([{ x: 1, y: 10 }, { x: 2, y: 20 }, { x: 3, y: 30 }, { x: 4, y: 40 }, { x: 5, y: 50 }, { x: 6, y: 1 }]);
    ok(Math.abs(odd.metrics.pearsonR - odd.metrics.spearmanR) >= 0.1 ? /differs noticeably/.test(odd.interpretation) : /close to it/.test(odd.interpretation), 'Correlation: interpretation matches whether Pearson and Spearman actually agree');
    const zero = corrSim.calculate([{ x: 1, y: 1 }, { x: 2, y: -1 }, { x: 3, y: -1 }, { x: 4, y: 1 }]);
    ok(/No linear correlation/.test(zero.interpretation) && !/Positive|Negative/.test(zero.interpretation), 'Correlation: r = 0 is not called positive or negative');
    ok(/Perfect Positive/.test(lin.interpretation), 'Correlation: r = +1 is called perfect');
    const stat = (res, l) => res.stats.find(s => s.label === l).value;
    ok(stat(lin, 'Pearson: Σ(x−x̄)(y−ȳ)') === '10' && stat(lin, 'Pearson: Σ(x−x̄)², Σ(y−ȳ)²') === '5, 20' && stat(lin, 'Spearman: Σd²') === '0', 'Correlation: the working shown is the working used');
    ok(lin.stats.filter(s => s.label.startsWith('Pair ')).length === 4, 'Correlation: one working line per pair, with ranks');
    const moved = corrSim.calculate(corrSim.defaultRows.map(r => ({ x: r.x * 2 + 3, y: r.y + 10 })));
    approx(moved.metrics.pearsonR, corrSim.calculate(corrSim.defaultRows).metrics.pearsonR, 1e-12, 'Correlation: r is unchanged by a change of origin and scale');
    const ct = findSim('stats-central-tendency').dataLab;
    const mk = k => [45, 52, 52, 60, 55, 50, 58, 52].map((v, i) => ({ label: 'S' + i, value: v * k }));
    const ct1 = ct.calculate(mk(1)), ct1000 = ct.calculate(mk(1000));
    ok(ct1.interpretation.split('.')[0] === ct1000.interpretation.split('.')[0], 'Central tendency: skew verdict does not depend on the unit/scale of the data');
    ok(ct1.traces.some(t => t.name === 'Mode'), 'Central tendency: the mode is drawn on the chart');
    ok(/Roughly symmetric/.test(ct1.interpretation), 'Central tendency: the default dataset (mean 53 vs median 52, range 15) is roughly symmetric, not "skewed"');
    const skewRows = [10, 12, 12, 13, 14, 90].map((v, i) => ({ label: 'H' + i, value: v }));
    ok(/Positively skewed/.test(ct.calculate(skewRows).interpretation) && /median is usually the better/.test(ct.calculate(skewRows).interpretation), 'Central tendency: skewed data gets the economic "use the median" reading');
    const ix = findSim('stats-index-numbers').dataLab;
    const ixm = ix.calculate([{ commodity: 'A', p0: 10, p1: 12 }, { commodity: 'B', p0: 90, p1: 99 }]);
    approx(ixm.metrics.index, 111, 1e-9, 'Index: (ΣP₁/ΣP₀)×100');
    approx(ixm.metrics.topContribution, 9, 1e-9, 'Index: biggest ΔP item contributes ΔP/ΣP₀×100 index points');
    const none = ix.calculate([{ commodity: 'A', p0: 0, p1: 5 }, { commodity: 'B', p0: 0, p1: 7 }, { commodity: 'C', p0: 0, p1: 1 }]);
    ok(none.metrics.index === null && none.stats.slice(2).every(s => s.value === 'not defined') && isFinite(none.metrics.topContribution), 'Index: with ΣP₀ = 0 the readings show no figure, not a fake 100');
    const paise = ix.calculate([{ commodity: 'A', p0: 10.5, p1: 11 }, { commodity: 'B', p0: 20, p1: 21 }, { commodity: 'C', p0: 30, p1: 31 }]);
    ok(paise.stats[0].value === '₹60.5', 'Index: paise in the base-year total are not rounded away');
    const units = ix.calculate(ix.defaultRows.map(r => (/Milk/.test(r.commodity) ? { commodity: r.commodity, p0: 400, p1: 460 } : r)));
    approx(units.metrics.index, 114.49, 0.005, 'Index: practice hint, a bigger unit changes the simple aggregative index');
    ok(/not defined/.test(ix.calculate([{ commodity: 'A', p0: 0, p1: 5 }, { commodity: 'B', p0: 0, p1: 7 }, { commodity: 'C', p0: 0, p1: 1 }]).interpretation), 'Index: ΣP₀ = 0 says "not defined" instead of silently showing 100');

    // 10d. PPF: schedule opportunity cost (2X+1)/C and a tangent whose slope is −MRT.
    const ppfSim = findSim('micro-ppf');
    const pm = ppfSim.compute({ resources: 20, x: 10, pointType: 'on' });
    approx(pm.metrics.nextCost, (2 * 10 + 1) / 20, 1e-9, 'PPF: next-whole-unit cost = ΔY for ΔX = 1 = (2X+1)/C');
    const tg = pm.traces.find(t => /MRT/.test(t.name));
    ok(tg && Math.abs((tg.y[1] - tg.y[0]) / (tg.x[1] - tg.x[0]) + pm.metrics.mrt) < 1e-9, 'PPF: the drawn tangent has slope −MRT (opportunity cost is a visible slope)');
    ok(ppfSim.compute({ resources: 20, x: 10, pointType: 'inefficient' }).metrics.nextCost === null && !ppfSim.compute({ resources: 20, x: 10, pointType: 'inefficient' }).traces.some(t => /MRT/.test(t.name)), 'PPF: no tangent / schedule cost for an inside point (idle resources: cost is 0)');
    ok(ppfSim.compute({ resources: 20, x: 20, pointType: 'on' }).metrics.nextCost === null, 'PPF: no "next unit" at the end of the frontier (X = C)');

    // 10e. Unit 5 audit — MU analysis: TU peaks at MU = 0 then FALLS; corner solutions are named, not faked.
    const ceSim = findSim('micro-consumer-equilibrium');
    const mu20 = ceSim.compute({ view: 'single', q: 20, price: 5 }), mu24 = ceSim.compute({ view: 'single', q: 24, price: 5 });
    approx(mu20.metrics.TU, 200, 1e-9, 'MU analysis: TU is at its maximum (200) where MU = 0 (Q = 20)');
    ok(mu24.metrics.MU < 0 && mu24.metrics.TU < mu20.metrics.TU, 'MU analysis: beyond MU = 0, MU is negative and TU FALLS');
    ok(/TU falls/.test(mu24.readings), 'MU analysis: the readings say "MU < 0: TU falls"');
    const cnr = ceSim.compute({ view: 'twogood', income: 20, px: 5, py: 20, shareX: 50 });
    ok(cnr.metrics.corner === true && /Corner solution/.test(cnr.readings) && cnr.traces.some(t => /corner/.test(t.name)), 'Equi-marginal: when MUx/Px > MUy/Py even at Qy = 0 it is reported as a corner solution, not an equality');
    const eqm = ceSim.compute({ view: 'twogood', income: 60, px: 5, py: 5, shareX: 50 });
    ok(eqm.metrics.corner === false && Math.abs(eqm.metrics.muxPerRupee - eqm.metrics.muyPerRupee) < 1e-9, 'Equi-marginal: equal prices → 50/50 split satisfies MUx/Px = MUy/Py exactly');
    {   // Whenever it is NOT a corner, the reported bundle really satisfies the equality (within grid resolution).
        let okAll = true;
        for (const M of [20, 40, 60, 80, 100]) for (const px of [5, 8, 12, 20]) for (const py of [5, 8, 12, 20]) {
            const m = ceSim.compute({ view: 'twogood', income: M, px, py, shareX: 50 }).metrics;
            if (!m.corner && Math.abs((20 - m.bestQx) / px - (20 - m.bestQy) / py) > 0.1) okAll = false;
        }
        ok(okAll, 'Equi-marginal: every non-corner "equilibrium" satisfies MUx/Px = MUy/Py');
    }

    // 10f. Unit 5 — measuring elasticity: percentage method vs total-expenditure method (demand Q = 100 − P).
    const emSim = findSim('micro-elasticity-methods');
    const em1 = emSim.compute({ kind: 'linear', p0: 60, p1: 50 }).metrics;
    approx(em1.pctQ, 25, 1e-9, 'Elasticity methods: 60→50 gives %ΔQ = +25 (40→50)');
    approx(em1.pctP, -100 / 6, 1e-9, 'Elasticity methods: 60→50 gives %ΔP = −16.67');
    approx(em1.Ed, -1.5, 1e-9, 'Elasticity methods: 60→50 gives Ed = −1.5');
    ok(em1.TE0 === 2400 && em1.TE1 === 2500, 'Elasticity methods: TE rises 2400 → 2500 when price falls (elastic)');
    ok(em1.verdictPct === 'elastic' && em1.agree === true, 'Elasticity methods: both methods say elastic for 60→50');
    const em2 = emSim.compute({ kind: 'linear', p0: 50, p1: 40 }).metrics;
    approx(Math.abs(em2.Ed), 1, 1e-9, 'Elasticity methods: 50→40 is unit elastic by the percentage method');
    ok(em2.agree === false, 'Elasticity methods: 50→40 — the two methods disagree on a large change, and the sim says so');
    const em3 = emSim.compute({ kind: 'linear', p0: 60, p1: 60 });
    ok(em3.metrics.Ed === null && /not defined/i.test(em3.readings), 'Elasticity methods: no price change → Ed is "not defined", not 0');
    const emIn = emSim.compute({ kind: 'inelastic', p0: 60, p1: 50 }).metrics, emEl = emSim.compute({ kind: 'elastic', p0: 60, p1: 50 }).metrics;
    ok(emIn.Ed === 0 && emEl.Ed === null && emEl.EdInfinite === true, 'Elasticity methods: perfectly inelastic Ed = 0; perfectly elastic Ed = ∞ (reported as infinite, metric stays finite)');

    // 10g. Unit 5 — IC analysis: second condition (diminishing MRS) is computed on the curve, not asserted.
    const icSim = findSim('micro-indifference-curve');
    {
        let okMrs = true;
        for (const a of [0.2, 0.5, 0.8]) for (const px of [2, 5, 20]) for (const py of [2, 5, 20]) {
            const m = icSim.compute({ income: 150, px, py, pref: a }).metrics;
            if (!(m.mrsLeft > m.mrs && m.mrs > m.mrsRight)) okMrs = false;
            if (Math.abs(m.mrs - px / py) > 1e-9) okMrs = false;
        }
        ok(okMrs, 'IC analysis: MRS = Px/Py at E and MRS strictly falls along the same IC (convexity) for every preference/price state');
    }

    // 10h. Unit 5 — demand determinants: inferior goods and price expectations shift DD the right way.
    {
        const dm = findSim('gl-demand-movement-shift').graphLab;
        const base = Object.assign({}, ...dm.vars.map(v => ({ [v.id]: v.value })));
        const q0 = dm.model(base).metrics.q;
        const inf = dm.model(Object.assign({}, base, { income: -15 })), exp = dm.model(Object.assign({}, base, { expect: 15 }));
        ok(inf.verdict.kind === 'shift' && inf.metrics.q < q0, 'Demand determinants: income ↑ for an INFERIOR good (negative income effect) shifts DD left — a decrease in demand');
        ok(exp.verdict.kind === 'shift' && exp.metrics.q > q0, 'Demand determinants: expecting a higher future price shifts DD right — an increase in demand now');
        ok(dm.scenarios.length === 8 && dm.vars.some(v => v.id === 'expect'), 'Demand determinants: scenarios and control for expectations / inferior goods are present');
    }

    // 10i. Unit 6 — product and cost curves.
    {
        const pc = findSim('micro-producer-costs');
        const pm = L => pc.compute({ view: 'product', labor: L }).metrics;
        approx(pm(20).TP, 4000, 1e-9, 'Returns to a factor: TP is at its maximum (4000) where MP = 0 (L = 20)');
        ok(pm(10).MP === 300 && pm(20).MP === 0 && pm(24).MP < 0, 'Returns to a factor: MP peaks at L = 10 (300), is 0 at L = 20 and negative beyond');
        ok(pc.compute({ view: 'product', labor: 10 }).traces.some(t => /Total Product/.test(t.name) && t.yaxis === 'y2'), 'Returns to a factor: the TP curve is drawn (right axis)');
        ok(/TP falls/.test(pc.compute({ view: 'product', labor: 24 }).readings), 'Returns to a factor: beyond L = 20 the reading says TP falls');
        const ymax = pc.compute({ view: 'product', labor: 10 }).layout.yaxis.range[1];
        ok(ymax > 300, 'Returns to a factor: the AP/MP axis is tall enough to show the MP peak of 300 (it used to be clipped at 260)');
    }
    {
        const tcSim = findSim('micro-total-costs');
        let okTc = true;
        for (const F of [20, 100, 200]) for (let q = 1; q <= 20; q++) {
            const m = tcSim.compute({ q, fc: F }).metrics, m1 = tcSim.compute({ q: q + 0, fc: F + 50 }).metrics;
            if (Math.abs(m.TC - (m.TFC + m.TVC)) > 1e-9 || Math.abs(m.gap - F) > 1e-9) okTc = false;
            if (Math.abs(m1.MC - m.MC) > 1e-9 || Math.abs(m1.TVC - m.TVC) > 1e-9) okTc = false;   // fixed cost never moves MC or TVC
        }
        ok(okTc, 'Total costs: TC = TFC + TVC, the TC–TVC gap equals TFC at every output, and raising TFC never changes MC or TVC');
        const mcOf = q => tcSim.compute({ q, fc: 100 }).metrics.MC;
        ok(mcOf(5) > mcOf(6) && mcOf(6) < mcOf(7), 'Total costs: MC is lowest at the inflexion Q = 6');
        // MC = ΔTC/ΔQ: the discrete change in TC tracks the slope (derivative) used for the tangent.
        const tcAt = q => tcSim.compute({ q, fc: 100 }).metrics.TC;
        ok(Math.abs((tcAt(9) - tcAt(8)) - (mcOf(8.5) + 0.2 / 4)) < 1e-9, 'Total costs: ΔTC for one extra unit is close to the plotted MC slope');
    }
    {
        const esSim = findSim('micro-elasticity-supply-methods');
        const e = (kind, p0, p1) => esSim.compute({ kind, p0, p1 }).metrics;
        approx(e('qaxis', 20, 30).Es, (20 / 60) / (10 / 20), 1e-9, 'Supply Es: line cutting the quantity axis, ₹20→₹30 gives 0.67');
        ok(e('qaxis', 20, 30).verdictKey === 'inelastic' && e('paxis', 20, 30).verdictKey === 'elastic' && e('origin', 20, 30).verdictKey === 'unit', 'Supply Es: quantity-axis line inelastic, price-axis line elastic, origin line unit elastic');
        let allUnit = true;
        for (let a = 15; a <= 60; a += 5) for (let b = 15; b <= 60; b += 5) if (a !== b && Math.abs(e('origin', a, b).Es - 1) > 1e-9) allUnit = false;
        ok(allUnit, 'Supply Es: a line through the origin gives Es = 1 for EVERY pair of prices');
        let geo = true;
        for (let a = 15; a <= 60; a += 5) for (let b = 15; b <= 60; b += 5) if (a !== b) { if (!(e('qaxis', a, b).Es < 1) || !(e('paxis', a, b).Es > 1)) geo = false; }
        ok(geo, 'Supply Es: intercept rule holds for every price pair (quantity axis ⇒ Es < 1, price axis ⇒ Es > 1)');
        ok(e('qaxis', 20, 20).Es === null && /Not defined/.test(esSim.compute({ kind: 'qaxis', p0: 20, p1: 20 }).readings), 'Supply Es: no price change → "Not defined", not 0');
        ok(e('vertical', 20, 30).verdictKey === 'zero' && e('horizontal', 20, 30).EsInfinite === true && e('horizontal', 20, 30).Es === null, 'Supply Es: vertical Es = 0, horizontal Es = ∞ (metric stays finite)');
    }

    // 10j. Unit 6 — market supply (horizontal summation) and the supply determinants added to the Graph Lab.
    {
        const ms = findSim('micro-market-supply');
        const rows = ms.dataLab.defaultRows;
        const r = ms.dataLab.calculate(rows);
        ok(r.metrics.market.every((m, i) => m === rows[i].qa + rows[i].qb + rows[i].qc), 'Market supply: market Qs is the sum of the firms\' quantities at the SAME price');
        ok(r.metrics.lawOfSupply === true && r.metrics.marketAtMax === 28 && r.metrics.marketAtMin === 0, 'Market supply: sample data obeys the law of supply; 28 units at ₹12');
        ok(JSON.stringify(r.metrics.kinkBands) === JSON.stringify([4, 6, 6, 8]), 'Market supply: kinks where Firm B (₹4–6) and Firm C (₹6–8) start supplying');
        const bad = ms.dataLab.calculate(rows.map(x => x.price === 8 ? Object.assign({}, x, { qa: 1 }) : x));
        ok(bad.metrics.lawOfSupply === false && /law of supply/.test(bad.interpretation), 'Market supply: a firm supplying LESS at a higher price is flagged as breaking the law of supply');
        const noC = ms.dataLab.calculate(rows.map(x => Object.assign({}, x, { qc: 0 })));
        ok(noC.metrics.market.every((m, i) => m <= r.metrics.market[i]), 'Market supply: removing a firm never raises supply at any price (curve shifts left)');
        const sg = findSim('gl-supply-movement-shift').graphLab;
        const base = Object.assign({}, ...sg.vars.map(v => ({ [v.id]: v.value })));
        const q0 = sg.model(base).metrics.q;
        ok(sg.model(Object.assign({}, base, { otherGood: 15 })).metrics.q < q0 && sg.model(Object.assign({}, base, { expect: 15 })).metrics.q < q0, 'Supply determinants: dearer other goods and an expected price rise both shift SS left (decrease in supply)');
        ok(sg.scenarios.length === 7, 'Supply determinants: scenarios for other-goods price and expectations are present');
    }

    // 10k. Unit 6 — revenue: TR rises while MR > 0, peaks where MR = 0, falls after; MR below AR; price-taker AR = MR = P.
    {
        const rv = findSim('micro-revenue-curves');
        const d = q => rv.compute({ market: 'down', q, price: 60 }).metrics;
        let rel = true;
        for (let q = 2; q <= 19; q++) {
            const m = d(q), prev = d(q - 1);
            if (!(m.MR < m.AR)) rel = false;
            if (Math.abs(m.TR - q * m.AR) > 1e-9) rel = false;
            if (m.MR >= 0 && !(m.TR > prev.TR)) rel = false;
            if (m.MR < 0 && !(m.TR < prev.TR)) rel = false;
        }
        ok(rel, 'Revenue: AR = TR/Q, MR < AR at every output on a downward AR');
        ok(d(10).TR === 500 && d(10).MR === 0 && d(9).TR < 500 && d(11).TR < 500, 'Revenue: TR is at its maximum (500) at Q = 10 where MR = 0, and lower on both sides');
        ok(d(15).MR < 0 && d(15).TR < d(10).TR && /TR falls/.test(rv.compute({ market: 'down', q: 15, price: 60 }).readings), 'Revenue: MR < 0 ⇒ TR falls, and the reading says so');
        const pt = rv.compute({ market: 'perfect', q: 7, price: 60 }).metrics;
        ok(pt.AR === 60 && pt.MR === 60 && pt.TR === 420, 'Revenue: a price-taker has AR = MR = P and TR = P × Q');
    }

    // 10l. Unit 7 — price controls: binding vs non-binding, and only the short side trades.
    {
        const pcs = findSim('micro-price-controls');
        const c = (kind, ctrl, demandShift = 0) => pcs.compute({ kind, ctrl, demandShift }).metrics;
        ok(c('ceiling', 80).binding === false && c('ceiling', 80).gap === 0 && c('ceiling', 80).traded === 40, 'Price controls: a ceiling ABOVE equilibrium is not binding — no shortage, 40 units still trade');
        ok(c('floor', 30).binding === false && c('floor', 30).gap === 0 && c('floor', 30).traded === 40, 'Price controls: a floor BELOW equilibrium is not binding — no surplus');
        ok(c('ceiling', 40).binding && c('ceiling', 40).gap === 40 && c('ceiling', 40).traded === 20, 'Price controls: ceiling ₹40 ⇒ Qd 60, Qs 20, shortage 40, only Qs = 20 trades');
        ok(c('floor', 80).binding && c('floor', 80).gap === 40 && c('floor', 80).traded === 20, 'Price controls: floor ₹80 ⇒ Qd 20, Qs 60, surplus 40, only Qd = 20 trades');
        let shortSide = true;
        for (let ctrl = 20; ctrl <= 100; ctrl += 5) for (const kind of ['auto', 'ceiling', 'floor']) {
            const m = c(kind, ctrl), qd = Math.max(100 - ctrl, 0), qs = Math.max(ctrl - 20, 0);
            if (m.binding && Math.abs(m.traded - Math.min(qd, qs)) > 1e-9) shortSide = false;
            if (!m.binding && m.gap !== 0) shortSide = false;
        }
        ok(shortSide, 'Price controls: whenever a control binds, quantity traded = min(Qd, Qs); whenever it does not, the gap is zero');
        ok(pcs.compute({ ctrl: 30, demandShift: 0 }).metrics.isCeiling === true && pcs.compute({ ctrl: 90, demandShift: 0 }).metrics.isCeiling === false, 'Price controls: with no type chosen the control price still decides ceiling vs floor (original behaviour)');
    }

    // 10m. Unit 7 — price-taking: one firm's output is ~1/N, its price effect shrinks as N grows; asking above P sells nothing.
    {
        const pt = findSim('micro-price-taker');
        const m = (n, extra) => pt.compute(Object.assign({ view: 'market', n, dShift: 0, sShift: 0, ask: 0 }, extra || {})).metrics;
        ok(Math.abs(m(100).P - 52) < 1e-9 && Math.abs(m(100).Q - 40) < 1e-9, 'Price-taker: market P = 52, Q = 40 (D: 100−1.2Q, S: 20+0.8Q)');
        ok(Math.abs(m(100).firmQ - m(100).Q / 100) < 1e-12, 'Price-taker: one firm\'s output = Q*/N');
        let shrink = true;
        for (let n = 20; n <= 1000; n += 20) if (!(m(n).priceEffect < m(n - 10).priceEffect)) shrink = false;
        ok(shrink, 'Price-taker: the price effect of one firm doubling output falls steadily as N rises');
        ok(Math.abs(m(100).priceEffect - (1.2 * 0.8 / 2.0) * (m(100).Q / 100)) < 1e-12 && m(1000).priceEffectPct < 0.1 && m(10).priceEffectPct > 1, 'Price-taker: ΔP = b·d/(b+d) × Δ; negligible at N = 1000 and noticeable at N = 10');
        const f = ask => pt.compute({ view: 'firm', n: 100, dShift: 0, sShift: 0, ask }).metrics;
        ok(f(10).sold === 0 && f(10).revenue === 0 && f(0).sold > 0 && f(-10).sold === f(0).sold && f(-10).revenue < f(0).revenue, 'Price-taker: asking above the market price sells nothing; asking below sells the same for less revenue');
        ok(m(100, { dShift: 10 }).P > 52 && m(100, { sShift: 10 }).P > 52 && m(100, { dShift: -10 }).P < 52, 'Price-taker: a rise in demand or a fall in supply raises the market price');
    }

    // 11–12. No supply dead zones: every step of a supply-raising control moves the price.
    const sd = findSim('micro-supply-demand');
    let sdOk = true, prevP = Infinity;
    sweep(ctl(sd, 'tech')).forEach(tech => { const P = sd.compute({ income: 0, priceSub: 0, priceComp: 0, tastes: 0, inputCost: -10, tech, govt: -10 }).metrics.equilibriumPrice; if (!(P < prevP)) sdOk = false; prevP = P; });
    ok(sdOk, 'Supply & demand: with cheap inputs and a subsidy, every technology step still lowers the price (no dead zone)');
    const fx = findSim('macro-forex');
    let fxOk = true, prevR = Infinity;
    sweep(ctl(fx, 'exports')).forEach(exports => { const P = fx.compute({ imports: 0, exports, capOut: 0, capIn: 12 }).metrics.P; if (!(P < prevR)) fxOk = false; prevR = P; });
    ok(fxOk, 'Forex: with strong capital inflow, every rise in exports still appreciates the rupee (no dead zone)');

    // 13. Human capital: an illustrative projection must not wear real calendar years.
    const hc = findSim('india-human-capital');
    ok(!/20[0-2]\d/.test(JSON.stringify(hc.compute({ edu: 4, health: 2 }).traces.map(t => t.x))), 'Human capital: no calendar years on an illustrative projection');

    // 14. Quiz templates never print false arithmetic for clamped/edge states.
    const tpl = id => (QUIZ_BANK[id].applyTemplates || [])[0];
    ok(tpl('macro-govt-budget').build({ rr: 300, re: 50, interest: 30 }, gb.compute({ rr: 300, re: 50, interest: 30 }).metrics) === null, 'Quiz (budget): no fiscal-deficit question when there is a surplus');
    ok(tpl('micro-ppf').build({ resources: 20, x: 25, pointType: 'on' }, ppf.compute({ resources: 20, x: 25, pointType: 'on' }).metrics) === null, 'Quiz (PPF): no "2×x/C" question when x exceeds C');
    const shut = { marketType: 'perfect', price: 10, mcBase: 20, mcSlope: 2, fc: 20 };
    ok(tpl('micro-revenue-producer-equilibrium').build(shut, rp.compute(shut).metrics) === null, 'Quiz (producer): no "where MR = MC" question when Q* = 0');
    const pq = { marketType: 'perfect', price: 50, mcBase: 10, mcSlope: 2, fc: 20 };
    ok(/market price of ₹50/.test(tpl('micro-revenue-producer-equilibrium').build(pq, rp.compute(pq).metrics).question.en), 'Quiz (producer): the perfect-competition question states the market price it depends on');
})();

// ── Story Mode (js/story-mode.js) ──────────────────────────────────
// The honesty contract: a story may only CLAIM what its lab's model()
// actually produces. Each step restates its claim as check(); this runs
// every one against the real model, plus the answer key and narration.
(function testStoriesMatchTheirModels() {
    const hasDeva = s => /[\u0900-\u097F]/.test(s);
    let stories = 0;
    SIMS.filter(sim => sim.graphLab && sim.graphLab.stories).forEach(sim => {
        sim.graphLab.stories.forEach(story => {
            stories++;
            const tag = `${sim.id} story "${story.id}"`;
            ok(story.title && story.title.en && hasDeva(story.title.hi || ''), `${tag}: bilingual title`);
            ok(story.intro && hasDeva(story.intro.hi || '') && story.outro && hasDeva(story.outro.hi || ''), `${tag}: bilingual intro + outro`);
            ok(Array.isArray(story.steps) && story.steps.length >= 2, `${tag}: has at least two steps`);
            ok(!story.steps[0].ask, `${tag}: step 1 sets the scene before asking anything`);
            story.steps.forEach(step => Object.keys(step.set || {}).forEach(k => {
                const v = sim.graphLab.vars.find(x => x.id === k);
                ok(!!v && step.set[k] >= v.min && step.set[k] <= v.max, `${tag}: set.${k} is a real var inside its range`);
            }));
            let ctxs;
            try { ctxs = storyContexts(sim, story); } catch (e) { ok(false, `${tag}: storyContexts threw — ${e.message}`); return; }
            ctxs.forEach((c, i) => {
                const step = story.steps[i];
                let claim = false;
                try { claim = step.check(c); } catch (e) { ok(false, `${tag} step ${i + 1}: check() threw — ${e.message}`); }
                ok(claim === true, `${tag} step ${i + 1}: its economic claim holds in the real model`);
                ['en', 'hi'].forEach(lang => {
                    const text = step.say(c, lang === 'hi');
                    ok(typeof text === 'string' && text.length > 30 && !/NaN|undefined|Infinity|—\s*cr/.test(text), `${tag} step ${i + 1}: clean ${lang} narration`);
                    if (lang === 'hi') ok(hasDeva(text), `${tag} step ${i + 1}: Hindi narration is actually Hindi`);
                });
                if (step.ask) {
                    const opts = typeof step.ask.options === 'function' ? step.ask.options(c) : step.ask.options;
                    ok(Array.isArray(opts) && opts.length >= 2, `${tag} step ${i + 1}: offers at least two choices`);
                    ok(opts.every(o => o.en && hasDeva(o.hi || '') && !/NaN|undefined/.test(o.en)), `${tag} step ${i + 1}: every choice is bilingual and clean`);
                    ok(new Set(opts.map(o => o.en)).size === opts.length, `${tag} step ${i + 1}: no two choices read the same`);
                    const right = step.ask.correct(c);
                    ok(Number.isInteger(right) && right >= 0 && right < opts.length, `${tag} step ${i + 1}: answer key points at a real choice`);
                    ok(step.ask.q && step.ask.q.en && hasDeva(step.ask.q.hi || ''), `${tag} step ${i + 1}: bilingual question`);
                }
            });
        });
    });
    ok(stories >= 3, `Story Mode: at least three stories exist (found ${stories})`);
})();

// ── AI Tutor (js/ai-tutor.js) config on macro-multiplier ──────────
// js/ai-tutor.js itself is DOM-wiring code (chat panel, quiz buttons);
// what actually needs economic-correctness coverage is the DATA it
// consumes — sim.aiTutor.missions[*].check() and .scenarios[*] — which
// live on the sim object in js/simulations.js and can be exercised
// directly against the sim's own real compute(), exactly like a
// sim's existing `challenge.check()`.
(function testAiTutorConfig() {
    const sim = findSim('macro-multiplier');
    ok(!!sim.aiTutor, 'AI Tutor: macro-multiplier opts in with sim.aiTutor');
    if (!sim.aiTutor) return;

    const ctl = id => sim.controls.find(c => c.id === id);

    sim.aiTutor.missions.forEach(m => {
        ok(typeof m.id === 'string' && m.id.length > 0, 'AI Tutor mission has an id');
        ok(typeof m.xp === 'number' && m.xp > 0, `AI Tutor mission "${m.id}": xp is a positive number`);
        ok(typeof m.prompt === 'string' && m.prompt.length > 0, `AI Tutor mission "${m.id}": has an English prompt`);
        ok(typeof m.hiPrompt === 'string' && /[ऀ-ॿ]/.test(m.hiPrompt), `AI Tutor mission "${m.id}": has a Hindi prompt`);
        let threw = false;
        try { m.check({}, null); } catch (e) { threw = true; }
        ok(!threw, `AI Tutor mission "${m.id}": check() tolerates missing state/metrics without throwing`);
    });

    // Each mission's threshold must actually be reachable by the sim's
    // real compute() somewhere inside its controls' own declared domain
    // — never an XP goal the model can't produce.
    const highMpcState = { mpc: ctl('mpc').max, di: 0, dg: 0, dt: 0 };
    ok(sim.aiTutor.missions.find(m => m.id === 'high-mpc-multiplier').check(highMpcState, sim.compute(highMpcState).metrics),
        'AI Tutor mission "high-mpc-multiplier": reachable at the MPC control\'s own max');

    const gapState = { mpc: 0.8, di: ctl('di').max, dg: 0, dt: 0 };
    ok(sim.aiTutor.missions.find(m => m.id === 'close-gap-300').check(gapState, sim.compute(gapState).metrics),
        'AI Tutor mission "close-gap-300": reachable using ΔI alone at a plausible MPC');

    const taxState = { mpc: 0.8, di: 0, dg: 0, dt: ctl('dt').min };
    ok(sim.aiTutor.missions.find(m => m.id === 'tax-cut-boost').check(taxState, sim.compute(taxState).metrics),
        'AI Tutor mission "tax-cut-boost": reachable at the ΔT control\'s own min (largest tax cut)');

    // Scenario bank: real, non-empty text in both languages, for every
    // control the sim actually has, at both ends of its domain — a drag
    // calls this once per pixel, so a boundary-value throw would be a
    // boundary a student could actually reach.
    ['mpc', 'di', 'dg', 'dt'].forEach(id => {
        const bank = sim.aiTutor.scenarios[id];
        ok(!!bank && typeof bank.up === 'function' && typeof bank.down === 'function',
            `AI Tutor scenario bank for "${id}" has both an up() and down() generator`);
        if (!bank) return;
        const c = ctl(id);
        [c.min, c.max].forEach(v => {
            ['up', 'down'].forEach(dir => {
                const en = bank[dir](v, false);
                const hi = bank[dir](v, true);
                ok(typeof en === 'string' && en.length > 20 && !/[ऀ-ॿ]/.test(en), `AI Tutor scenario "${id}".${dir}(${v}): produces real English-only text`);
                ok(typeof hi === 'string' && /[ऀ-ॿ]/.test(hi), `AI Tutor scenario "${id}".${dir}(${v}): produces real Hindi text`);
            });
        });
    });
})();

(function testFmtUtility() {
    // Valid numbers with default d = 2
    ok(fmt(12.3456) === '12.35', 'fmt: 12.3456 defaults to 2 decimal places "12.35"');
    ok(fmt(12) === '12.00', 'fmt: integer 12 defaults to "12.00"');
    ok(fmt(0) === '0.00', 'fmt: 0 defaults to "0.00"');
    ok(fmt(-5.1) === '-5.10', 'fmt: negative -5.1 defaults to "-5.10"');

    // Valid numbers with specified d
    ok(fmt(12.3456, 0) === '12', 'fmt: 12.3456 formatted to 0 decimals is "12"');
    ok(fmt(12.3456, 1) === '12.3', 'fmt: 12.3456 formatted to 1 decimal is "12.3"');
    ok(fmt(12.3456, 3) === '12.346', 'fmt: 12.3456 formatted to 3 decimals is "12.346"');

    // Non-numeric / non-finite inputs
    ok(fmt(NaN) === '—', 'fmt: NaN returns "—"');
    ok(fmt(Infinity) === '—', 'fmt: Infinity returns "—"');
    ok(fmt(-Infinity) === '—', 'fmt: -Infinity returns "—"');
    ok(fmt("12.34") === '—', 'fmt: string "12.34" returns "—"');
    ok(fmt(null) === '—', 'fmt: null returns "—"');
    ok(fmt(undefined) === '—', 'fmt: undefined returns "—"');
    ok(fmt({}) === '—', 'fmt: object returns "—"');
    ok(fmt(true) === '—', 'fmt: boolean true returns "—"');
})();

(function testCentralTendency() {
    const sim = findSim('stats-central-tendency');
    const rows = [{ label: 'a', value: 2 }, { label: 'b', value: 4 }, { label: 'c', value: 4 }, { label: 'd', value: 6 }];
    const r = sim.dataLab.calculate(rows);
    approx(r.metrics.mean, 4, 1e-9, 'Central Tendency: mean of [2,4,4,6] is 4');
    approx(r.metrics.median, 4, 1e-9, 'Central Tendency: median of [2,4,4,6] is 4');
    approx(r.metrics.mode, 4, 1e-9, 'Central Tendency: mode of [2,4,4,6] is 4');
})();

(function testUnit2Presentation() {
    const org = findSim('stats-data-organisation').dataLab;
    const base = org.calculate(org.defaultRows);
    const table = base.stats.filter(s => s.label.startsWith('Table '));
    ok(table.length === 5 && /cf = 20$/.test(table[4].value) && /^\|\|\| → f = 3/.test(table[0].value), 'Organisation: the frequency table with tally is shown');
    ok(org.calculate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(value => ({ value }))).stats.find(s => s.label === 'Modal Class').value.split(', ').length === 5, 'Organisation: every tied modal class is named');
    const same = org.calculate(Array.from({ length: 8 }, () => ({ value: 20 })));
    ok(same.stats.filter(s => s.label.startsWith('Table ')).every(s => { const [a, b] = s.label.slice(6).split('–').map(Number); return b > a; }), 'Organisation: identical values still give classes with upper above lower');
    const pr = findSim('stats-data-presentation').dataLab;
    const p = pr.calculate(pr.defaultRows);
    const angles = p.stats.filter(s => s.label.startsWith('Table:')).map(s => parseFloat(s.value.split(', ')[1]));
    approx(angles.reduce((a, b) => a + b, 0), 360, 1e-9, 'Presentation: pie angles add to 360°');
    ok(pr.calculate([{ category: 'A', value: 0 }, { category: 'B', value: 0 }, { category: 'C', value: 0 }]).traces.length === 0, 'Presentation: all zero draws nothing and names no largest slice');
    ok(/^A, B /.test(pr.calculate([{ category: 'A', value: 5 }, { category: 'B', value: 5 }, { category: 'C', value: 1 }]).stats[1].value), 'Presentation: tied largest categories are both named');
    const ts = findSim('stats-time-series').dataLab;
    const t = ts.calculate(ts.defaultRows);
    approx(t.metrics.exportGrowth, 70, 1e-9, 'Time series: first-to-last change'); approx(t.metrics.balance, -30, 1e-9, 'Time series: trade balance');
    approx(ts.calculate(ts.defaultRows.slice().reverse()).metrics.balance, -30, 1e-9, 'Time series: rows are read in year order');
    approx(ts.calculate(ts.defaultRows.map(r => (r.year === 2025 ? { year: r.year, exports: 220, imports: r.imports } : r))).metrics.balance, 20, 1e-9, 'Time series: practice hint, surplus of 20');
    ok(ts.calculate([ts.defaultRows[0], ts.defaultRows[0], ts.defaultRows[1]]).traces.length === 0, 'Time series: a repeated year is refused');
})();

(function testOgiveMedian() {
    const sim = findSim('stats-data-organisation');
    const values = [12, 15, 18, 21, 22, 25, 27, 28, 30, 31, 33, 35, 36, 38, 40, 42, 44, 47, 50, 55];
    const rows = values.map(value => ({ value }));
    const r = sim.dataLab.calculate(rows);
    // Hand-derived with the standard grouped-median formula (l + ((N/2-cf)/f)*h):
    // 5 classes of width 8.6 over [12,55]; class boundaries 12/20.6/29.2/37.8/46.4/55;
    // frequencies 3,5,5,4,3, cumulative 3,8,13,17,20; N/2=10 falls in the third
    // class [29.2,37.8) with cf=8, f=5, h=8.6 => median = 29.2+((10-8)/5)*8.6 = 32.64.
    approx(r.metrics.median, 32.64, 0.01, 'Ogive Median: matches the standard grouped-data median formula by hand');
    ok(r.metrics.median >= 12 && r.metrics.median <= 55, 'Ogive Median: falls within the data range');
})();

(function testCorrelation() {
    const sim = findSim('stats-correlation');
    const perfect = range8().map(i => ({ x: i + 1, y: 2 * (i + 1) }));
    const r = sim.dataLab.calculate(perfect);
    approx(r.metrics.pearsonR, 1, 1e-6, "Correlation: perfectly linear data gives Pearson r = 1");
    approx(r.metrics.spearmanR, 1, 1e-6, "Correlation: perfectly monotonic data gives Spearman r = 1");
    // NCERT repeated ranks: x = 1, 2, 2, 3, 4 → ranks 1, 2.5, 2.5, 4, 5; y = 2, 1, 4, 3, 5 → ranks 2, 1, 4, 3, 5.
    // Σd² = 1 + 2.25 + 2.25 + 1 + 0 = 6.5; one pair of equal x adds (2³ − 2)/12 = 0.5 → rs = 1 − 6·7/(125 − 5) = 0.65.
    {
        const corrSim = findSim('stats-correlation');
        const tied = corrSim.dataLab.calculate(dataLabValidate(corrSim, [1, 2, 2, 3, 4].map((x, i) => ({ x, y: [2, 1, 4, 3, 5][i] }))));
        approx(tied.metrics.spearmanR, 0.65, 1e-9, 'Correlation: repeated ranks use NCERT\'s correction (m³ − m)/12 (rs = 0.65)');
    }
    // y = 2x exactly ⇒ the least-squares best-fit line drawn on the scatter
    // must recover slope=2, intercept=0 exactly, not merely "close to r=1".
    approx(r.metrics.slope, 2, 1e-9, 'Correlation: best-fit line slope matches y=2x exactly');
    approx(r.metrics.intercept, 0, 1e-9, 'Correlation: best-fit line intercept matches y=2x exactly');
    function range8() { return Array.from({ length: 8 }, (_, i) => i); }
})();

(function testIndexNumbers() {
    const sim = findSim('stats-index-numbers');
    const rows = [{ commodity: 'A', p0: 10, p1: 20 }, { commodity: 'B', p0: 10, p1: 20 }];
    const r = sim.dataLab.calculate(rows);
    approx(r.metrics.index, 200, 1e-9, 'Index Numbers: doubling every price gives an index of 200');
    approx(r.metrics.inflation, 100, 1e-9, 'Index Numbers: doubling every price gives 100% inflation');
})();

(function testNationalIncomeMethods() {
    const sim = findSim('macro-national-income-methods');
    const rows = [
        { firm: 'A', output: 100, ic: 0, wages: 20, rent: 10, interest: 5 },
        { firm: 'B', output: 250, ic: 100, wages: 40, rent: 20, interest: 10 }
    ];
    const r = sim.dataLab.calculate(rows);
    approx(r.metrics.GDP_VA, 250, 1e-9, 'National Income: Value Added Method = Σ(output − IC) = 250');
    approx(r.metrics.diff, 0, 1e-9, 'National Income: Value Added and Income methods match exactly (profit is a residual)');
    const d = sim.dataLab.calculate(rows.map(x => Object.assign({ dep: 10, nit: 5 }, x)));
    approx(d.metrics.GDP_VA, 250, 1e-9, 'National Income: depreciation and NIT are inside value added');
    approx(d.metrics.NDP_FC, 220, 1e-9, 'National Income: factor incomes give NDP at factor cost = GDP_MP − depreciation − NIT');
    approx(d.metrics.GDP_Income, 250, 1e-9, 'National Income: NDP at factor cost + depreciation + NIT = GDP at market price');
})();

(function testUnit1Aggregates() {
    const ag = findSim('macro-aggregates');
    const base = { c: 600, inv: 200, g: 150, x: 100, m: 120, nfia: 20, dep: 80, nit: 70 };
    const m = o => ag.compute(Object.assign({}, base, o)).metrics;
    const b = m({});
    approx(b.gdpMP, 930, 1e-9, 'Aggregates: GDP_MP = C + I + G + (X − M) = 930');
    approx(b.gnpMP, 950, 1e-9, 'Aggregates: GNP_MP = GDP_MP + NFIA');
    approx(b.ndpMP, 850, 1e-9, 'Aggregates: NDP_MP = GDP_MP − depreciation');
    approx(b.nnpMP, 870, 1e-9, 'Aggregates: NNP_MP = GNP_MP − depreciation');
    approx(b.gdpFC, 860, 1e-9, 'Aggregates: GDP_FC = GDP_MP − NIT');
    approx(b.nnpFC, 800, 1e-9, 'Aggregates: National Income = NNP_FC = GDP_MP + NFIA − dep − NIT');
    ok(m({ nfia: -40 }).gnpMP < m({ nfia: -40 }).gdpMP && m({ nfia: 40 }).gnpMP > m({ nfia: 40 }).gdpMP, 'Aggregates: GNP < GDP when NFIA < 0, GNP > GDP when NFIA > 0');
    approx(m({ dep: 130 }).nnpFC, b.nnpFC - 50, 1e-9, 'Aggregates: +50 depreciation lowers every net aggregate by exactly 50');
    approx(m({ dep: 130 }).gdpMP, b.gdpMP, 1e-9, 'Aggregates: depreciation does not change gross aggregates');
    ok(m({ nit: -30 }).gdpFC > m({ nit: -30 }).gdpMP, 'Aggregates: net indirect taxes < 0 (subsidies exceed taxes) ⇒ factor cost above market price');
    approx(m({ m: 160 }).gdpMP, b.gdpMP - 40, 1e-9, 'Aggregates: +40 imports lowers GDP by 40');
    const rn = findSim('macro-real-nominal');
    const rows = [{ year: 'B', nominal: 1000, real: 1000, pop: 100 }, { year: 'N', nominal: 1320, real: 1100, pop: 110 }];
    const r = rn.dataLab.calculate(rows).metrics;
    approx(r.deflator, 120, 1e-9, 'Real/Nominal: deflator = nominal ÷ real × 100 = 120');
    approx(r.nominalGrowth, 32, 1e-9, 'Real/Nominal: nominal growth 32%');
    approx(r.realGrowth, 10, 1e-9, 'Real/Nominal: real growth 10%');
    approx(r.inflation, 20, 1e-9, 'Real/Nominal: inflation = % change in deflator = 20%');
    approx(r.perCapita, 10, 1e-9, 'Real/Nominal: real GDP per person = 1100 ÷ 110 = 10');
    approx((1 + r.realGrowth / 100) * (1 + r.inflation / 100) - 1, r.nominalGrowth / 100, 1e-9, 'Real/Nominal: (1 + real growth)(1 + inflation) = 1 + nominal growth');
    const fall = rn.dataLab.calculate([{ year: 'B', nominal: 1000, real: 1000, pop: 100 }, { year: 'N', nominal: 990, real: 1100, pop: 100 }]).interpretation;
    ok(/Prices fell/.test(fall) && !/Prices rose|Check the first row/.test(fall), 'Real/Nominal: falling deflator is described as falling prices');
    ok(/Check the first row/.test(rn.dataLab.calculate([{ year: 'B', nominal: 1200, real: 1000, pop: 100 }, rows[1]]).interpretation), 'Real/Nominal: a base year with deflator ≠ 100 is flagged');
    const d0 = rn.dataLab.calculate([{ year: 'a', nominal: 100, real: 100, pop: 10 }, { year: 'b', nominal: 100, real: 100, pop: 10 }]).metrics;
    ok(d0.deflator === 100 && d0.inflation === 0, 'Real/Nominal: base-year-style row gives deflator 100');
})();

(function testUnit2MoneyBanking() {
    const ms = findSim('macro-money-supply');
    const m = o => ms.compute(Object.assign({ issued: 2000, vault: 150, demand: 1500, interbank: 100 }, o)).metrics;
    approx(m({}).currencyPublic, 1850, 1e-9, 'Money supply: currency with the public = issued − vault cash');
    approx(m({}).ndd, 1400, 1e-9, 'Money supply: net demand deposits = demand − inter-bank');
    approx(m({}).moneySupply, 3250, 1e-9, 'Money supply: M = currency with public + net demand deposits');
    approx(m({ vault: 250, demand: 1600 }).moneySupply, m({}).moneySupply, 1e-9, 'Money supply: depositing cash (vault +100, deposits +100) leaves M unchanged');
    approx(m({ interbank: 200 }).moneySupply, m({}).moneySupply - 100, 1e-9, 'Money supply: more inter-bank deposits lower net demand deposits');
    const ri = findSim('macro-reserve-instruments');
    const r = o => ri.compute(Object.assign({ crr: 4, slr: 18, omo: 0, margin: 25 }, o)).metrics;
    approx(r({}).lendable, 7800, 1e-9, 'Reserve tools: baseline lendable funds = 10,000 × (1 − 0.22) = 7,800');
    approx(r({ crr: 8 }).lendable, 7400, 1e-9, 'Reserve tools: CRR 4% → 8% lowers lendable funds by 400');
    approx(r({ omo: -300 }).lendable, 7500, 1e-9, 'Reserve tools: OMO sale of 300 lowers lendable funds by 300');
    approx(r({ omo: -300 }).omoEffect, -300 / 0.22, 1e-6, 'Reserve tools: potential money-supply change = OMO ÷ (CRR + SLR)');
    approx(r({}).multiplier, 100 / 22, 1e-9, 'Reserve tools: credit multiplier = 1 ÷ (CRR + SLR)');
    approx(r({ margin: 50 }).loanPer1000, 500, 1e-9, 'Reserve tools: loan = collateral × (1 − margin) = 500 at 50% margin');
    ok(r({ slr: 22 }).lendable < r({}).lendable && r({ omo: 200 }).lendable > r({}).lendable, 'Reserve tools: higher SLR tightens, OMO purchase loosens');
    const pr = findSim('macro-policy-rates');
    const q = o => pr.compute(Object.assign({ repo: 6.5, gap: 0.65, premium: 0.25, spread: 2.5 }, o)).metrics;
    approx(q({}).reverse, 5.85, 1e-9, 'Policy rates: reverse repo = repo − gap');
    approx(q({}).bankRate, 6.75, 1e-9, 'Policy rates: bank rate = repo + premium');
    approx(q({}).lending, 9, 1e-9, 'Policy rates: lending rate = repo + spread');
    approx(q({ repo: 7.5 }).loanCost - q({}).loanCost, 10000, 1e-6, 'Policy rates: +1 point on repo adds ₹10,000 a year on a ₹10 lakh loan');
    ok(q({}).reverse < 6.5 && q({ gap: 0.25 }).reverse < 6.5, 'Policy rates: reverse repo stays below repo');
    const mc = findSim('macro-money-creation').compute({ rr: 20, deposit: 5000 }).metrics;
    approx(mc.creditCreated, 20000, 1e-9, 'Money creation: credit created = D0/LRR − D0 = 20,000');
    ok(findSim('macro-money-creation').compute({ rr: 20, deposit: 5000 }).readings.includes('₹4000 → ₹800 + ₹3200'), 'Money creation: round 2 splits ₹4,000 into ₹800 reserve and ₹3,200 loan');
    ok(!/unchanged/.test(pr.compute({ repo: 6.5, gap: 0.65, premium: 0.25, spread: 5 }).readings), 'Policy rates: a changed spread at baseline repo is not called unchanged');
})();

(function testUnit3AxesAndBreakEven() {
    const big = findSim('macro-equilibrium-si').compute({ cbar: 120, mpc: 0.9, inv: 120, y: 350 });
    ok(big.layout.xaxis.range[1] >= 2400, 'Equilibrium S=I: the x-axis reaches an equilibrium of 2400');
    const calc = findSim('macro-propensity').dataLab.calculate;
    const one = calc([{ y: 100, c: 80 }, { y: 200, c: 180 }, { y: 300, c: 280 }]);
    ok(!isFinite(one.metrics.breakEven) && /no break-even income/.test(one.interpretation), 'Propensity: MPC = 1 has no break-even income');
    ok(/ΔC\/ΔY: 1\.00, 1\.00\./.test(one.interpretation), 'Propensity: period-by-period ΔC/ΔY is shown');
})();

(function testUnit3EquilibriumAndGaps() {
    const eq = findSim('macro-equilibrium-si');
    const e = o => eq.compute(Object.assign({ cbar: 60, mpc: 0.6, inv: 40, y: 350 }, o)).metrics;
    approx(e({}).Ystar, 250, 1e-9, 'Equilibrium S=I: Y* = (C̄ + I) ÷ (1 − MPC) = 250');
    approx(e({ y: 250 }).invChange, 0, 1e-9, 'Equilibrium S=I: at Y* there is no unplanned inventory change');
    approx(e({}).saving, 80, 1e-9, 'Equilibrium S=I: S(350) = −60 + 0.4×350 = 80');
    approx(e({}).invChange, e({}).saving - e({}).inv, 1e-9, 'Equilibrium S=I: unplanned inventory change = S − I');
    approx(e({}).invChange, 350 - e({}).adAtY, 1e-9, 'Equilibrium S=I: unplanned inventory change = Y − AD');
    ok(e({ y: 150 }).invChange < 0 && e({ y: 450 }).invChange > 0, 'Equilibrium S=I: stocks fall below Y*, rise above Y*');
    approx(e({ inv: 60 }).Ystar - e({}).Ystar, 20 / 0.4, 1e-9, 'Equilibrium S=I: ΔI = 20 raises Y* by the multiplier 2.5 × 20');
    let agree = true;
    for (const mpc of [0.5, 0.6, 0.75, 0.9]) for (const inv of [20, 60, 120]) {
        const m = e({ mpc, inv, y: 0 }); const y = m.Ystar;
        const at = e({ mpc, inv, y }); if (Math.abs(at.saving - inv) > 1e-9 || Math.abs(at.adAtY - y) > 1e-9) agree = false;
    }
    ok(agree, 'Equilibrium S=I: at Y*, S = I and AD = Y for every MPC and I tried');
    const gc = findSim('macro-gap-correction');
    const g = o => gc.compute(Object.assign({ situation: 'deficient', size: 30, dg: 0, dt: 0, dm: 0 }, o)).metrics;
    approx(g({}).gapBefore, -30, 1e-9, 'Gap correction: deficient demand of 30 is a gap of −30');
    approx(g({ dg: 30 }).gapAfter, 0, 1e-9, 'Gap correction: ΔG = gap closes it');
    approx(g({ dt: -50 }).gapAfter, 0, 1e-9, 'Gap correction: tax cut of gap ÷ MPC = 50 closes it');
    approx(g({}).needT, -50, 1e-9, 'Gap correction: reported tax change needed = gap ÷ MPC');
    approx(g({ dm: 30 }).gapAfter, 0, 1e-9, 'Gap correction: monetary investment change = gap closes it');
    approx(g({ dg: 15, dt: -25 }).gapAfter, 0, 1e-9, 'Gap correction: a mix (ΔG 15 + tax cut 25 → 15 + 15) closes it');
    approx(g({ situation: 'excess' }).gapBefore, 30, 1e-9, 'Gap correction: excess demand of 30 is a gap of +30');
    approx(g({ situation: 'excess', dg: -30 }).gapAfter, 0, 1e-9, 'Gap correction: cutting G by the gap closes excess demand');
    approx(g({ dg: 30 }).Ystar, 200, 1e-9, 'Gap correction: once closed, equilibrium income equals Y_F = 200');
    approx(g({ dg: 10 }).Ystar, (80 - 30 + 10) / 0.4, 1e-9, 'Gap correction: income after a partial fix = A ÷ (1 − MPC)');
    ok(g({ situation: 'excess', size: 60, dm: 0 }).Ystar <= 200, 'Gap correction: output never exceeds Y_F under excess demand');
})();

// A lab's own starting figures must be valid in its own table: a cell whose
// step does not fit its value shows red although nothing is wrong.
SIMS.filter(s => s.dataLab).forEach(s => s.dataLab.columns.filter(c => c.type === 'number').forEach(c => s.dataLab.defaultRows.forEach(r => {
    const v = r[c.id], n = (v - (typeof c.min === 'number' ? c.min : 0)) / (c.step || 1);
    ok(Math.abs(n - Math.round(n)) < 1e-6 && !(v < c.min) && !(v > c.max), `${s.id}: starting value ${c.id} = ${v} fits its column (step ${c.step || 1}, min ${c.min}, max ${c.max})`);
})));
(function testThreeIndices() {
    const sim = findSim('stats-wpi-cpi-iip');
    const zero = { food: 0, fuel: 0, goods: 0, services: 0, mining: 0, mfg: 0, elec: 0 };
    const m = o => sim.compute(Object.assign({}, zero, o)).metrics;
    Object.entries(vm.runInContext('INDEX_BASKETS', context)).forEach(([k, w]) => approx(Object.values(w).reduce((a, b) => a + b, 0), 100, 1e-9, `Three indices: ${k} weights add up to 100`));
    // The CPI groups are the published 2024-base divisions added up, then rounded.
    const div = { food: 36.75, tobacco: 2.99, clothing: 6.38, housingEnergy: 17.67, furnishing: 4.47, health: 6.10, transport: 8.80, communication: 3.61, recreation: 1.52, education: 3.33, eatingOut: 3.35, personal: 5.04 };
    const fuel = 6.84 + 2.33, goods = div.tobacco + div.clothing + div.furnishing, cpiW = vm.runInContext('INDEX_BASKETS.cpi', context);
    approx(Object.values(div).reduce((a, b) => a + b, 0), 100, 0.02, 'Three indices: the 12 published CPI divisions add up to 100');
    ok(Math.round(div.food) === cpiW.food && Math.round(fuel) === cpiW.fuel && Math.round(goods) === cpiW.goods && Math.round(100 - div.food - fuel - goods) === cpiW.services, 'Three indices: the lab CPI basket is those divisions, grouped and rounded');
    ok(['wpi', 'cpi', 'iip'].every(k => m({})[k] === 100), 'Three indices: no change since the base year gives exactly 100 for all three');
    approx(m({ food: 10 }).cpi, 103.7, 1e-9, 'Three indices: food +10% adds 3.7 points to CPI (weight 37)');
    approx(m({ food: 10 }).wpi, 102.3, 1e-9, 'Three indices: food +10% adds 2.3 points to WPI (weight 23)');
    approx(m({ services: 25 }).wpi, 100, 1e-9, 'Three indices: WPI ignores services');
    approx(m({ services: 25 }).cpi, 110, 1e-9, 'Three indices: CPI includes services');
    const all = m({ food: 20, fuel: 20, goods: 20, services: 20, mining: -10, mfg: -10, elec: -10 });
    approx(all.wpi, 120, 1e-9, 'Three indices: every price +20% gives WPI 120'); approx(all.cpi, 120, 1e-9, 'Three indices: … and CPI 120');
    approx(all.iip, 90, 1e-9, 'Three indices: IIP follows output, not prices');
    const d = m({ food: 10, fuel: 5, goods: 4, services: 6, mining: 2, mfg: 5, elec: 4 });
    approx(d.wpi, 105.52, 1e-9, 'Three indices: default WPI'); approx(d.cpi, 107.11, 1e-9, 'Three indices: default CPI'); approx(d.iip, 104.54, 1e-9, 'Three indices: default IIP');
    const far = { food: 5, services: 25 };
    ok(sim.challenge.check(far, m(far)) && !sim.challenge.check({}, d), 'Three indices: the challenge can be met, and is not met at the start');
    const t = sim.compute(Object.assign({}, zero, { food: 10 })).traces[0];
    approx(t.base[1] + t.y[1], 103.7, 1e-9, 'Three indices: the CPI bar runs from 100 to the index the reading shows');
})();
(function testGroupedCentralTendency() {
    const lab = findSim('stats-central-tendency-grouped').dataLab;
    const table = f => f.map((v, i) => ({ lower: i * 10, upper: (i + 1) * 10, f: v }));
    const m = rows => lab.calculate(rows).metrics;
    const a = m(table([5, 8, 15, 16, 6]));
    approx(a.mean, 27, 1e-9, 'Grouped: mean = Σfm / N'); approx(a.median, 28, 1e-9, 'Grouped: median formula'); approx(a.mode, 30 + 10 / 11, 1e-9, 'Grouped: mode formula');
    const d = m(lab.defaultRows);
    approx(d.mean, 470, 1e-9, 'Grouped: default mean'); approx(d.median, 480, 1e-9, 'Grouped: default median'); approx(d.mode, 500 + 100 / 11, 1e-9, 'Grouped: default mode');
    const three = lab.calculate(lab.defaultRows).stats.filter(s => s.label.startsWith('Mean,')).map(s => parseFloat(s.value));
    ok(three.length === 3 && three.every(v => v === 470), 'Grouped: direct, assumed mean and step deviation agree');
    const skewed = m(table([5, 8, 15, 16, 6]).concat({ lower: 50, upper: 200, f: 6 }));
    ok(skewed.mode === null && skewed.mean > skewed.median, 'Grouped: unequal widths give no mode by formula; a long top class pulls the mean up');
    approx(m(table([4, 9, 9, 2])).mode, 20, 1e-9, 'Grouped: a tie is settled by the grouping method');
    ok(vm.runInContext('groupingMarks([4, 9, 9, 2]).join()', context) === '2,5,4,1', 'Grouped: grouping method marks over six columns');
    const t = m(table([5, 16, 15, 16, 6]));
    approx(t.mode, 3 * t.median - 2 * t.mean, 1e-9, 'Grouped: a chosen class below its neighbour falls back to 3 Median − 2 Mean');
    ok(vm.runInContext('(m => m.indexOf(Math.max(...m)))(groupingMarks([5, 16, 15, 16, 6]))', context) === 2, 'Grouped: practice hint, grouping chooses the middle class');
    const w = findSim('stats-weighted-mean').dataLab, base = w.defaultRows;
    const wm = rows => w.calculate(rows).metrics;
    approx(wm(base).weighted, 8.85, 1e-9, 'Weighted mean: Σwx / Σw'); approx(wm(base).simple, 10.25, 1e-9, 'Weighted mean: simple mean');
    approx(wm(base.map(r => ({ x: r.x, w: 25 }))).weighted, 10.25, 1e-9, 'Weighted mean: equal weights give the simple mean');
    approx(wm(base.map(r => ({ x: r.x, w: r.w * 2 }))).weighted, 8.85, 1e-9, 'Weighted mean: doubling every weight changes nothing');
    approx(wm(base.map((r, i) => ({ x: r.x, w: i === 1 ? 50 : r.w }))).weighted, 1685 / 140, 1e-9, 'Weighted mean: practice hint, heavier fuel');
    ok(wm(base.map(r => ({ x: r.x, w: 0 }))).weighted === undefined, 'Weighted mean: zero total weight is refused');
    ok(m(table([9, 4, 1])).mode < 10 && m(table([1, 4, 9])).mode > 20, 'Grouped: the modal class may be first or last');
    ok(m([{ lower: 0, upper: 10, f: 2 }, { lower: 20, upper: 30, f: 2 }, { lower: 30, upper: 40, f: 2 }]).mean === undefined, 'Grouped: a gap between classes is refused, not computed');
    ok(m(table([0, 0, 0])).mean === undefined, 'Grouped: no observations is refused');
    ok(m(table([5, 8, 15, 16, 6]).reverse()).median === 28, 'Grouped: row order does not matter');
    const hint = m(lab.defaultRows.map((r, i) => (i === 4 ? { lower: r.lower, upper: r.upper, f: 26 } : r)));
    approx(hint.mean, 36500 / 70, 1e-9, 'Grouped: practice hint mean'); approx(hint.median, 543.75, 1e-9, 'Grouped: practice hint median');
    approx(m(lab.defaultRows.map((r, i) => (i === 4 ? { lower: 600, upper: 1100, f: 6 } : r))).mean, 494, 1e-9, 'Grouped: practice hint, long top class');
})();
(function testUnit4DebtFloor() {
    const rich = findSim('macro-budget-balance').compute({ rec: 400, exp: 100, debt0: 500, rate: 7 });
    ok(rich.metrics.debt10 === 0 && rich.traces[0].y.every(d => d >= 0) && rich.traces[1].y.every(i => i >= 0), 'Budget debt path: a large surplus repays the debt and never turns it negative');
    ok(/fall to zero/.test(rich.readings), 'Budget debt path: the reading says the debt is repaid');
})();

(function testUnit4Budget() {
    const bb = findSim('macro-budget-balance');
    const b = o => bb.compute(Object.assign({ rec: 200, exp: 190, debt0: 500, rate: 7 }, o)).metrics;
    approx(b({}).pd1, -10, 1e-9, 'Budget: primary deficit = non-interest expenditure − receipts');
    approx(b({}).interest1, 35, 1e-9, 'Budget: interest = rate × debt');
    approx(b({}).fd1, 25, 1e-9, 'Budget: fiscal deficit = primary deficit + interest');
    let dd = 500; for (let t = 0; t < 10; t++) dd = dd + (-10) + 0.07 * dd; // D + primary deficit + r·D
    approx(b({}).debt10, dd, 1e-6, 'Budget: debt path D(t+1) = D(t) + primary deficit + r·D(t) over ten years');
    approx(b({ exp: 200 }).fd1, b({ exp: 200 }).interest1, 1e-9, 'Budget: with a zero primary deficit the fiscal deficit equals the interest bill');
    ok(b({ exp: 200 }).debt10 > 500, 'Budget: zero primary deficit still lets debt rise');
    approx(b({ rec: 225 }).fd1, 0, 1e-9, 'Budget: receipts = non-interest spending + interest give a balanced budget');
    approx(b({ rec: 225 }).debt10, 500, 1e-6, 'Budget: a primary surplus equal to interest keeps debt constant');
    ok(b({ rec: 300 }).debt10 < 500 && b({ rate: 10 }).fd1 > b({}).fd1, 'Budget: a big surplus lowers debt; a higher rate raises the fiscal deficit');
    approx(b({ rate: 10 }).pd1, b({}).pd1, 1e-9, 'Budget: the interest rate does not change the primary deficit');
})();

(function testUnit5BoP() {
    const bb = findSim('macro-bop-balance');
    const b = o => bb.compute(Object.assign({ xg: 150, mg: 230, xs: 110, ms: 60, tr: 25, ka: 30, eo: 0 }, o)).metrics;
    approx(b({}).bot, -80, 1e-9, 'BoP: trade balance = exports of goods − imports of goods');
    approx(b({}).invis, 75, 1e-9, 'BoP: services and transfers = (services receipts − payments) + net transfers');
    approx(b({}).ca, -5, 1e-9, 'BoP: current account = trade balance + services + transfers');
    approx(b({}).bop, 25, 1e-9, 'BoP: overall balance = current + capital + errors');
    ok(b({ ka: 0 }).bop < 0, 'BoP: a current account deficit with no capital inflow is a BoP deficit');
    ok(b({ xs: 190 }).ca > 0 && b({ xs: 190 }).bot < 0, 'BoP: large services receipts can give a current account surplus beside a trade deficit');
    approx(b({ eo: 7 }).bop - b({}).bop, 7, 1e-9, 'BoP: errors and omissions enter the overall balance one for one');
    const fx = findSim('macro-exrate-regimes');
    const r = o => fx.compute(Object.assign({ regime: 'fixed', shock: 10, peg: 65, band: 3 }, o)).metrics;
    approx(r({ regime: 'flexible', shock: 0 }).rate, 65, 1e-9, 'Forex: base market-clearing rate is 65');
    approx(r({ regime: 'flexible' }).rate, 70, 1e-9, 'Forex: a +10 shock to demand lifts the flexible rate to 70');
    approx(r({ regime: 'flexible' }).reserves, 0, 1e-9, 'Forex: flexible rate needs no reserves (Qd = Qs)');
    approx(r({}).rate, 65, 1e-9, 'Forex: fixed rate stays at the peg');
    approx(r({}).reserves, -20, 1e-9, 'Forex: fixed rate with +10 shock sells 20 million dollars');
    approx(r({ shock: -10 }).reserves, 20, 1e-9, 'Forex: fixed rate with −10 shock buys 20 million dollars');
    approx(r({ regime: 'managed' }).rate, 68, 1e-9, 'Forex: managed floating holds the rate at the band edge');
    approx(r({ regime: 'managed' }).reserves, -8, 1e-9, 'Forex: managed floating uses less reserves than fixed');
    approx(r({ regime: 'managed', shock: 4 }).rate, r({ regime: 'flexible', shock: 4 }).rate, 1e-9, 'Forex: inside the band the managed rate floats freely');
    approx(r({ regime: 'managed', shock: 4 }).reserves, 0, 1e-9, 'Forex: no intervention inside the band');
})();

(function testUnit5Ranges() {
    const ctl = (sim, id) => sim.controls.find(c => c.id === id);
    const fx = findSim('macro-forex');
    const ids = ['imports', 'exports', 'capOut', 'capIn'];
    let onChart = true;
    for (let mask = 0; mask < 16; mask++) {
        const v = {};
        ids.forEach((id, i) => { const c = ctl(fx, id); v[id] = (mask >> i) & 1 ? c.max : c.min; });
        const m = fx.compute(v).metrics;
        if (!(m.Q >= 0 && m.Q <= 100 && m.P >= 0 && m.P <= 100)) onChart = false;
    }
    ok(onChart, 'Forex: every extreme of the sliders keeps the equilibrium on the chart with a non-negative quantity');
    const rg = findSim('macro-exrate-regimes');
    const peg = ctl(rg, 'peg'), shock = ctl(rg, 'shock');
    let nonNeg = true;
    [peg.min, peg.max].forEach(p => [shock.min, shock.max].forEach(s => {
        if (!((90 + s - p) / 0.5 >= 0 && (p - 40) / 0.5 >= 0)) nonNeg = false;
    }));
    ok(nonNeg, 'Forex regimes: demand and supply of dollars are never negative at the official rate');
    const cards = findSim('macro-exrate-evaluation').explorer.cards;
    ok(cards.filter(c => c.correctIndex === 0).length <= cards.length / 2, 'Exchange-rate cards: the answer is not mostly the first option');
})();

(function testExplorerCardOrder() {
    const src = require('fs').readFileSync(require('path').join(__dirname, '../js/explorer-engine.js'), 'utf8');
    const start = src.indexOf('function cardOptionOrder');
    const order = new Function(src.slice(start, src.indexOf('\n}\n', start) + 3) + 'return cardOptionOrder;')();
    let total = 0, first = 0, valid = true;
    SIMS.forEach(s => {
        const cards = s.explorer && s.explorer.cards;
        if (!cards) return;
        cards.forEach((c, i) => {
            const o = order(cards, i);
            if (o.slice().sort().join() !== c.options.map((_, k) => k).join()) valid = false;
            total++;
            if (o[0] === c.correctIndex) first++;
        });
    });
    ok(valid, 'Cards: the display order is a permutation of the options');
    ok(first / total < 0.55, `Cards: the answer is not mostly the first button (${first}/${total})`);
})();

(function testXiGraphLabRanges() {
    ['gl-demand-movement-shift', 'gl-supply-movement-shift', 'gl-revenue-producer-eq'].forEach(id => {
        const g = findSim(id).graphLab;
        let ok0 = true;
        for (let mask = 0; mask < Math.pow(2, g.vars.length); mask++) {
            const v = {};
            g.vars.forEach((c, i) => { v[c.id] = (mask >> i) & 1 ? c.max : c.min; });
            const m = g.model(v);
            if (!m.points.every(p => p.x >= -1e-9 && p.y >= -1e-9 && p.x <= g.x.max + 1e-9 && p.y <= g.y.max + 1e-9)) ok0 = false;
        }
        ok(ok0, id + ': no plotted point is negative or off the chart at any slider extreme');
    });
})();

(function testUnit6Gst() {
    const g = findSim('ied-gst-cascade');
    const m = o => g.compute(Object.assign({ rate: 18, v1: 100, v2: 20, v3: 30 }, o)).metrics;
    approx(m({}).taxGst, 27, 1e-9, 'GST: total tax = rate × sum of value added');
    approx(m({}).priceGst, 177, 1e-9, 'GST: consumer price = pre-tax value + GST');
    approx(m({}).taxOld, 18 + 0.18 * 138 + 0.18 * (138 * 1.18 + 30), 1e-9, 'GST lab: no-credit tax compounds on tax-inclusive cost');
    ok(m({}).taxOld > m({}).taxGst, 'GST lab: cascading collects more tax than GST for the same margins');
    approx(m({ rate: 0 }).taxOld, 0, 1e-9, 'GST lab: zero rate means zero tax in both systems');
    ok(m({ rate: 28 }).taxOld - m({ rate: 28 }).taxGst > m({ rate: 12 }).taxOld - m({ rate: 12 }).taxGst, 'GST lab: the cascading gap widens with the rate');
    approx(m({}).priceOld - m({}).taxOld, 150, 1e-9, 'GST lab: price without credit = pre-tax value + all tax');
    approx(m({ v2: 0, v3: 0 }).taxGst, 18, 1e-9, 'GST: with all value added at the first stage GST collects rate × that value');
    ok(m({ v2: 0, v3: 0 }).taxOld > 18, 'GST lab: without credit even a pure resale stage is taxed on the tax already paid');
})();

(function testUnit7Challenges() {
    const w = findSim('ied-wpr-labour');
    const m = o => w.compute(Object.assign({ emp: 400, unemp: 25, inf: 80 }, o)).metrics;
    approx(m({}).wpr, 40, 1e-9, 'Employment: WPR = workers ÷ population × 100');
    approx(m({}).lfpr, 42.5, 1e-9, 'Employment: labour force participation = (workers + unemployed) ÷ population');
    approx(m({}).ur, 25 / 425 * 100, 1e-9, 'Employment: unemployment rate divides by the labour force');
    approx(m({}).informalW, 320, 1e-9, 'Employment: informal workers = share × workers');
    approx(m({ unemp: 0 }).wpr, 40, 1e-9, 'Employment: fewer job-seekers does not change WPR');
    ok(m({ unemp: 0 }).lfpr < m({}).lfpr && m({ unemp: 0 }).ur === 0, 'Employment: job-seekers leaving lowers LFPR and the unemployment rate');
    const c = findSim('ied-rural-credit-debt');
    const k = o => c.compute(Object.assign({ loan: 50, mrate: 36, frate: 7, pay: 12 }, o)).metrics;
    approx(k({}).interestM, 18, 1e-9, 'Rural credit: first-year interest = rate × loan');
    ok(k({}).debtM > 50, 'Rural credit: repayment below interest makes debt grow (debt trap)');
    approx(k({}).debtF, 0, 1e-9, 'Rural credit: the cheaper loan is cleared within ten years');
    approx(k({ pay: 18 }).debtM, 50, 1e-9, 'Rural credit: repayment equal to interest keeps debt constant');
    ok(k({ mrate: 24 }).debtM <= 50 + 1e-9, 'Rural credit: a lower rate stops the growth when repayment covers interest');
    const r = findSim('ied-resource-sustainability');
    const q = o => r.compute(Object.assign({ r: 20, h: 4 }, o)).metrics;
    approx(q({}).msy, 5, 1e-9, 'Resource: maximum sustainable harvest = r × K ÷ 4');
    approx(q({ r: 30 }).msy, 7.5, 1e-9, 'Resource: faster regrowth raises the sustainable limit');
    approx(q({}).stock40, 50 * (1 + Math.sqrt(1 - 4 / 5)), 0.5, 'Resource: below the limit the stock settles at K/2 × (1 + √(1 − H/MSY))');
    ok(q({ h: 6 }).stock40 < 50, 'Resource: a harvest above the limit pushes the stock below K/2, the point of no recovery');
    approx(q({ h: 10 }).stock40, 0, 1e-9, 'Resource: a heavy harvest exhausts the stock within 40 years');
    approx(q({ h: 0 }).stock40, 100, 1e-9, 'Resource: no harvest leaves the stock at capacity');
})();

(function testUnit8Neighbours() {
    const g = findSim('ied-growth-per-capita');
    const gm = o => g.compute(Object.assign({ g: 7, n: 1 }, o)).metrics;
    approx(gm({}).pcg, (1.07 / 1.01 - 1) * 100, 1e-9, 'Neighbours: income per person grows (1+g)/(1+n) − 1');
    approx(gm({}).dblGdp, Math.log(2) / Math.log(1.07), 1e-9, 'Neighbours: GDP doubling time = ln2 / ln(1+g)');
    approx(gm({ g: 3, n: 3 }).pcg, 0, 1e-9, 'Neighbours: equal GDP and population growth leaves income per person unchanged');
    approx(gm({ g: 3, n: 3 }).dblPc, 0, 1e-9, 'Neighbours: no per-person growth means no doubling (0 = never)');
    ok(gm({ n: 2 }).pcg < gm({ n: 0.2 }).pcg, 'Neighbours: faster population growth lowers per-person growth at equal GDP growth');
    approx(gm({}).pc30, 100 * Math.pow(1.07 / 1.01, 30), 1e-6, 'Neighbours: per-person index after 30 years compounds');
    const h = findSim('ied-hdi-calculator');
    const hm = o => h.compute(Object.assign({ le: 67.7, mys: 6.6, eys: 12.6, gni: 6951 }, o)).metrics;
    ok(Math.abs(hm({}).hdi - 0.644) < 0.01, 'HDI: India-like inputs give about 0.64');
    approx(hm({ le: 85, mys: 15, eys: 18, gni: 75000 }).hdi, 1, 1e-9, 'HDI: maximum inputs give exactly 1');
    approx(hm({}).hdi, Math.cbrt(hm({}).lei * hm({}).ei * hm({}).ii), 1e-12, 'HDI is the geometric mean of the three indices');
    approx(hm({ gni: 14000 }).ii - hm({ gni: 7000 }).ii, Math.log(2) / Math.log(750), 1e-9, 'HDI: doubling income always adds ln2/ln750 to the income index');
    ok(hm({ mys: 3 }).hdi < hm({}).hdi && hm({ le: 75 }).hdi > hm({}).hdi, 'HDI rises with schooling and life expectancy');
    ok(h.enrichment === true && h.enrichmentNote.length > 20, 'HDI formula lab is flagged enrichment with a note');
    const sec = findSim('ied-sectoral-structure');
    const sm = o => sec.compute(Object.assign({ ag: 17, ig: 28, ae: 44, ie: 25 }, o)).metrics;
    approx(sm({}).pAg, 17 / 44, 1e-12, 'Sectors: output per worker = GDP share ÷ employment share');
    approx(0.44 * sm({}).pAg + 0.25 * sm({}).pInd + 0.31 * sm({}).pServ, 1, 1e-9, 'Sectors: employment-weighted average relative output per worker is 1');
    approx(sm({ ag: 20, ae: 20 }).pAg, 1, 1e-12, 'Sectors: equal GDP and employment shares mean average productivity');
    ok(sm({ ae: 22 }).pAg > sm({}).pAg * 1.9, 'Sectors: fewer farm workers raise farm output per worker');
})();

(function testUnit78Insights() {
    const loan = findSim('ied-rural-credit-debt');
    const lr = o => loan.compute(Object.assign({ loan: 50, mrate: 36, frate: 7, pay: 18 }, o)).readings;
    ok(/only equals/.test(lr({})) && /debt trap/.test(lr({ pay: 17 })) && /can be repaid/.test(lr({ pay: 19 })), 'Rural credit: paying exactly the interest is not called repayable');
    const g = findSim('ied-growth-per-capita');
    ok(/as fast as GDP/.test(g.compute({ g: 7, n: 0 }).readings) && /more slowly than GDP/.test(g.compute({ g: 7, n: 1 }).readings), 'Growth: with no population growth, per-person income is not called slower than GDP');
    const sec = findSim('ied-sectoral-structure');
    const sr = o => sec.compute(Object.assign({ ag: 17, ig: 28, ae: 44, ie: 25 }, o)).readings;
    ok(/still below the economy average/.test(sr({ ae: 30 })) && /close to or above/.test(sr({ ae: 17 })) && /under half/.test(sr({})), 'Sectors: the insight follows the farm output-per-worker ratio');
})();

(function testStatsUnit3Edges() {
    const ct = findSim('stats-central-tendency').dataLab;
    const two = ct.calculate([5, 5, 7, 7, 9].map((value, i) => ({ name: 'S' + i, value })));
    ok(/more than one mode/.test(two.interpretation) && !/single most common/.test(two.interpretation), 'Central tendency: two modes are not called the single most common score');
})();

(function testAcMinimumWording() {
    const c = findSim('micro-producer-costs');
    const at = c.compute({ view: 'costs', q: 20, fc: 120 }).readings;
    ok(/At its minimum/.test(at) && /equals AC/.test(at), 'Costs: at the minimum-AC output the reading says minimum, not rising');
    ok(/Falling/.test(c.compute({ view: 'costs', q: 10, fc: 120 }).readings) && /Rising/.test(c.compute({ view: 'costs', q: 25, fc: 120 }).readings), 'Costs: AC falls below Q* and rises above it');
})();

(function testIntroEqualSpreadWording() {
    const w = findSim('stats-intro-simplify');
    const r = o => w.compute(Object.assign({ mA: 500, sA: 10, mB: 500, sB: 100 }, o)).readings;
    ok(/differ a lot/.test(r({})) && /match too/.test(r({ sB: 10 })) && !/differ a lot/.test(r({ sA: 0, sB: 0 })), 'Stats intro: identical areas are not said to differ');
})();

(function testGapCorrectionFloor() {
    const r = findSim('macro-gap-correction').compute({ situation: 'deficient', size: 30, dg: -60, dt: 100, dm: -60 });
    ok(r.metrics.Ystar === 0 && /removes more demand/.test(r.readings) && !/₹-/.test(r.readings), 'Gap correction: income is never reported as negative');
})();

(function testStatsIntroUnit1() {
    const w = findSim('stats-intro-simplify');
    const m = o => w.compute(Object.assign({ mA: 500, sA: 10, mB: 500, sB: 100 }, o)).metrics;
    approx(m({}).meanA, 500, 1e-9, 'Stats intro: the ten values average exactly the chosen mean (A)');
    approx(m({ mB: 650, sB: 70 }).meanB, 650, 1e-9, 'Stats intro: the ten values average exactly the chosen mean (B)');
    ok(m({}).lowB < m({}).lowA && m({}).highB > m({}).highA, 'Stats intro: equal averages with larger spread give lower low and higher high');
    approx(m({ sA: 0 }).lowA, 500, 1e-9, 'Stats intro: zero spread makes every value equal the average');
    ok(w.enrichment === true && w.enrichmentNote.length > 20, 'Stats intro: spread preview is flagged enrichment');
    const c = findSim('stats-intro-economics-cards');
    ok(c.explorer.cards.length >= 15 && c.explorer.cards.every(k => k.correctIndex === 0 && k.options.length === 3), 'Stats intro: cards each have three options');
})();

(function testPropensity() {
    const sim = findSim('macro-propensity');
    // Perfectly linear C = 40 + 0.7Y — MPC must recover exactly 0.7.
    const rows = [100, 150, 200, 250, 300].map(y => ({ period: 'Y' + y, y, c: 40 + 0.7 * y }));
    const r = sim.dataLab.calculate(rows);
    approx(r.metrics.MPC, 0.7, 1e-6, 'Propensity: fitted MPC recovers the true slope (0.7) on clean linear data');
    approx(r.metrics.MPC + r.metrics.MPS, 1, 1e-9, 'Propensity: MPC + MPS = 1 always');
})();

(function testMultiplier() {
    const sim = findSim('macro-multiplier');
    [0.2, 0.5, 0.8].forEach(mpc => {
        const r = sim.compute({ mpc, di: 20, dg: 10, dt: 5 });
        approx(r.metrics.k - Math.abs(r.metrics.kt), 1, 1e-9, `Multiplier: k − |kt| = 1 at MPC=${mpc}`);
    });
})();

(function testPPF() {
    const sim = findSim('micro-ppf');
    const r0 = sim.compute({ resources: 20, x: 0, pointType: 'on' });
    approx(r0.metrics.Yfrontier, 20, 1e-9, 'PPF: at X=0, Y = C (full resources to Y)');
    const rC = sim.compute({ resources: 20, x: 20, pointType: 'on' });
    approx(rC.metrics.Yfrontier, 0, 1e-9, 'PPF: at X=C, Y = 0 (full resources to X)');
    const rMid = sim.compute({ resources: 20, x: 10, pointType: 'on' });
    approx(rMid.metrics.mrt, 1, 1e-9, 'PPF: opportunity cost (MRT) at X=C/2 with C=20 is 2X/C = 1');
})();

(function testIndifferenceCurve() {
    const sim = findSim('micro-indifference-curve');
    const r = sim.compute({ income: 200, px: 10, py: 5, pref: 0.5 });
    approx(r.metrics.X * 10 + r.metrics.Y * 5, 200, 1e-6, 'Indifference Curve: equilibrium bundle exactly exhausts the budget');
    approx(r.metrics.mrs, r.metrics.priceRatio, 1e-6, 'Indifference Curve: MRS = price ratio at equilibrium (tangency condition)');
})();

(function testRevenueProducerEquilibrium() {
    const sim = findSim('micro-revenue-producer-equilibrium');
    const r = sim.compute({ marketType: 'perfect', price: 50, mcBase: 10, mcSlope: 2, fc: 20 });
    approx(r.metrics.MRatQstar, r.metrics.MCatQstar, 1e-6, "Revenue/Producer Equilibrium: MR = MC at Q* (perfect competition)");
})();

(function testElasticityOfSupply() {
    const sim = findSim('micro-elasticity-supply');
    const long = sim.compute({ period: 'long', price: 40 });
    const market = sim.compute({ period: 'market', price: 40 });
    ok(long.metrics.Es > market.metrics.Es, 'Elasticity of Supply: long run is more elastic than the market period at the same price');
})();

(function testEquiMarginalUtility() {
    const sim = findSim('micro-consumer-equilibrium');
    // Symmetric prices (Px = Py) with identical MU curves for X and Y ⇒
    // the equi-marginal split must be exactly 50/50 by symmetry.
    const symmetric = sim.compute({ view: 'twogood', income: 60, px: 5, py: 5, shareX: 50 });
    approx(symmetric.metrics.bestQx, symmetric.metrics.Qx, 0.2, 'Equi-Marginal Utility: with Px = Py, the 50/50 split IS the equilibrium');
    approx(symmetric.metrics.diff, 0, 0.05, 'Equi-Marginal Utility: at the symmetric split, MUx/Px = MUy/Py');
    // At the numerically-located equilibrium itself, the two MU-per-Rupee
    // values must actually be equal (not just "close to the student's guess").
    const eqQy = symmetric.metrics.bestQy;
    const eqMUx = (20 - symmetric.metrics.bestQx) / 5;
    const eqMUy = (20 - eqQy) / 5;
    approx(eqMUx, eqMUy, 0.1, 'Equi-Marginal Utility: at the located equilibrium, MUx/Px actually equals MUy/Py');
    // A dearer Y should pull the equilibrium share of the budget on X UP —
    // this is the Law of Equi-Marginal Utility's actual comparative-statics
    // prediction, not just "the model runs without crashing".
    const cheapY = sim.compute({ view: 'twogood', income: 60, px: 5, py: 5, shareX: 50 });
    const dearY = sim.compute({ view: 'twogood', income: 60, px: 5, py: 15, shareX: 50 });
    const cheapYShareAtEq = cheapY.metrics.bestQx * 5 / 60;
    const dearYShareAtEq = dearY.metrics.bestQx * 5 / 60;
    ok(dearYShareAtEq > cheapYShareAtEq, 'Equi-Marginal Utility: making Y more expensive raises the equilibrium budget share spent on X');
    // Budget is always exhausted regardless of the split chosen.
    const anySplit = sim.compute({ view: 'twogood', income: 80, px: 8, py: 4, shareX: 30 });
    approx(anySplit.metrics.Qx * 8 + anySplit.metrics.Qy * 4, 80, 1e-6, 'Equi-Marginal Utility: Px·Qx + Py·Qy always exhausts the fixed budget M');
})();

(function testProducerCostsCurveIntersections() {
    const sim = findSim('micro-producer-costs');
    // MC must cross AC exactly at AC's own algebraic minimum, for several
    // different Fixed Cost values (not just the sim's default) — this is
    // the specific exam-tested fact the new star marker draws on the chart.
    [20, 100, 200].forEach(fc => {
        const atStar = sim.compute({ view: 'costs', fc, q: 1 });
        const { qStar, acStar } = atStar.metrics;
        const acAtStarPlus = sim.compute({ view: 'costs', fc, q: qStar + 0.01 }).metrics.AC;
        const acAtStarMinus = sim.compute({ view: 'costs', fc, q: Math.max(qStar - 0.01, 0.01) }).metrics.AC;
        ok(acStar <= acAtStarPlus + 1e-6 && acStar <= acAtStarMinus + 1e-6, `Producer Costs: AC(Q*) is a genuine local minimum for FC=${fc}`);
        const mcAtStar = sim.compute({ view: 'costs', fc, q: qStar }).metrics.MC;
        approx(mcAtStar, acStar, 1e-6, `Producer Costs: MC(Q*) = AC(Q*) exactly at FC=${fc}`);
    });
    // MP must cross AP exactly at AP's maximum (L=15 for this production
    // function), not merely "somewhere near it".
    const atCrossing = sim.compute({ view: 'product', labor: 15 });
    approx(atCrossing.metrics.MP, atCrossing.metrics.AP, 1e-9, 'Producer Costs: MP = AP exactly at L=15 (AP\'s maximum)');
    const apJustBefore = sim.compute({ view: 'product', labor: 14 }).metrics.AP;
    const apJustAfter = sim.compute({ view: 'product', labor: 16 }).metrics.AP;
    ok(atCrossing.metrics.AP >= apJustBefore && atCrossing.metrics.AP >= apJustAfter, 'Producer Costs: AP is genuinely at its maximum where MP crosses it');
})();

(function testPriceControls() {
    const sim = findSim('micro-price-controls');
    const ceiling = sim.compute({ ctrl: 30, demandShift: 0 });
    ok(ceiling.metrics.isCeiling === true && ceiling.metrics.gap > 0, 'Price Controls: a control below equilibrium is a ceiling and creates a shortage');
    const floor = sim.compute({ ctrl: 90, demandShift: 0 });
    ok(floor.metrics.isCeiling === false && floor.metrics.gap > 0, 'Price Controls: a control above equilibrium is a floor and creates a surplus');
})();

(function testQuizSecurity() {
    const renderQuizQuestion = context.renderQuizQuestion;
    const selectQuizAnswer = context.selectQuizAnswer;
    const renderQuestionEl = sandbox.document.getElementById('quiz-question');
    const feedbackEl = sandbox.document.getElementById('quiz-feedback');

    // Enter the asking state with a deterministic raw quiz item. Replacing
    // quizState.questions would bypass the machine and be overwritten on render.
    vm.runInContext(`
        quizMachine.send('OPEN', { sim: SIMS[0], items: [{ sim: SIMS[0], order: [0, 1], raw: {
            level: 'apply',
            question: 'What happens if <em>elasticity</em> & |Ed| < 1?',
            options: ['Option 1', 'Option 2'],
            correctIndex: 0,
            explain: 'Explanation with <strong>markup</strong> & text',
            misconceptions: { 1: 'Misconception with <span>markup</span> & text' }
        } }] });
    `, context);

    renderQuizQuestion();
    ok(!renderQuestionEl.innerHTML.includes('<em>'), 'Quiz question does not render literal markup as HTML');
    ok(renderQuestionEl.textContent.includes('<em>elasticity</em> & |Ed| < 1'), 'Quiz question preserves literal special characters');

    selectQuizAnswer(1);
    ok(!feedbackEl.innerHTML.includes('<strong>') && !feedbackEl.innerHTML.includes('<span>'), 'Quiz feedback does not render explanation or misconception markup as HTML');
    ok(feedbackEl.textContent.includes('<strong>markup</strong> & text'), 'Quiz feedback preserves the literal explanation');
    ok(feedbackEl.children.find(child => child.className === 'quiz-misconception')?.textContent.includes('<span>markup</span> & text'), 'Quiz misconception preserves the literal text in its own callout');

    context.closeQuiz();
})();

// ── 5. Quiz bank coverage + structural validation ────────────────
// Every sim must carry a QUIZ_BANK entry that generateQuiz() can turn
// into >=10 well-formed questions, on repeated (randomized) trials —
// mirrors the ad-hoc validation harness used while authoring the quiz
// banks, now made a permanent part of the suite per CLAUDE.md's rule
// that any numeric formula/feature this project claims tested must
// actually be covered here.
const BLOOM_LEVELS = new Set(['remember', 'understand', 'apply', 'analyse', 'evaluate', 'create']);
let quizBankCoverage = 0;
SIMS.forEach(sim => {
    const bank = QUIZ_BANK[sim.id];
    if (!ok(!!bank, `${sim.id}: has a QUIZ_BANK entry`)) return;
    quizBankCoverage++;
    ok(Array.isArray(bank.static) && bank.static.length > 0, `${sim.id}: quiz bank has static questions`);
    (bank.static || []).forEach((q, i) => {
        ok(BLOOM_LEVELS.has(q.level), `${sim.id}: static[${i}].level is a valid Bloom's level (got ${q.level})`);
        ok(q.question && q.question.en, `${sim.id}: static[${i}] has an English question`);
        ok(q.question && q.question.hi, `${sim.id}: static[${i}] has a Hindi question`);
        ok(Array.isArray(q.options) && q.options.length >= 2, `${sim.id}: static[${i}] has >=2 options`);
        ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < (q.options || []).length, `${sim.id}: static[${i}].correctIndex is valid`);
        ok(q.explain && q.explain.en && q.explain.hi, `${sim.id}: static[${i}] has a bilingual explanation`);
    });
    (bank.applyTemplates || []).forEach((tpl, i) => {
        ok(BLOOM_LEVELS.has(tpl.level), `${sim.id}: applyTemplates[${i}].level is a valid Bloom's level (got ${tpl.level})`);
        ok(typeof tpl.build === 'function', `${sim.id}: applyTemplates[${i}] has a build() function`);
    });

    for (let trial = 0; trial < 5; trial++) {
        let qs;
        try {
            qs = generateQuiz(sim, 10);
        } catch (e) {
            ok(false, `${sim.id}: generateQuiz() threw on trial ${trial} — ${e.message}`);
            continue;
        }
        ok(qs.length >= 10, `${sim.id}: generateQuiz() produces >=10 questions on trial ${trial} (got ${qs.length})`);
        qs.forEach((q, i) => {
            ok(!!q.question && Array.isArray(q.options) && q.options.length >= 2, `${sim.id}: generated q${i} is well-formed (trial ${trial})`);
            ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length, `${sim.id}: generated q${i}.correctIndex is in range (trial ${trial})`);
            const uniq = new Set(q.options);
            ok(uniq.size === q.options.length, `${sim.id}: generated q${i} has no duplicate option text (trial ${trial})`);
            ok(!!q.explain, `${sim.id}: generated q${i} has an explanation (trial ${trial})`);
        });
    }
});
console.log(`\nQuiz bank coverage: ${quizBankCoverage} / ${SIMS.length} sims have a quiz bank generating >=10 questions.`);

(function testGenerateQuizTemplateErrorHandling() {
    // Verifies that generateQuiz safely catches errors thrown during template
    // application across all simulation modes (compute, graphlab, datalab, customRender)
    // without crashing, skipping faulty templates while keeping valid questions.
    const staticQ = {
        level: 'remember',
        question: { en: 'Static Q', hi: 'Static Q' },
        options: [{ en: 'A', hi: 'A' }, { en: 'B', hi: 'B' }],
        correctIndex: 0,
        explain: { en: 'Exp', hi: 'Exp' }
    };

    // 1. Simulator mode with compute()
    const simCompute = {
        id: 'test-err-compute',
        mode: 'simulator',
        controls: [{ id: 'p', min: 0, max: 10, step: 1, value: 5 }],
        compute: () => ({ metrics: { val: 10 } })
    };
    QUIZ_BANK['test-err-compute'] = {
        static: [staticQ],
        applyTemplates: [
            { level: 'apply', build: () => { throw new Error('Faulty compute template'); } },
            { level: 'apply', build: () => ({ question: 'Valid Q', options: ['1', '2'], correctIndex: 0, explain: 'Valid Exp' }) }
        ]
    };
    let qCompute = generateQuiz(simCompute, 2);
    ok(Array.isArray(qCompute) && qCompute.length > 0, 'generateQuiz: returns questions when compute template throws');
    ok(qCompute.some(q => q.question === 'Valid Q'), 'generateQuiz: includes valid template questions despite a faulty compute template');

    // 2. GraphLab mode
    const simGraphLab = {
        id: 'test-err-graphlab',
        mode: 'graphlab',
        graphLab: {
            vars: [{ id: 'x', min: 0, max: 10, step: 1, value: 5 }],
            model: () => { throw new Error('GraphLab model failed'); }
        }
    };
    QUIZ_BANK['test-err-graphlab'] = {
        static: [staticQ],
        applyTemplates: [{ level: 'apply', build: () => ({ question: 'GL Q', options: ['A', 'B'], correctIndex: 0, explain: 'E' }) }]
    };
    let qGraphLab = generateQuiz(simGraphLab, 1);
    ok(Array.isArray(qGraphLab) && qGraphLab.length > 0, 'generateQuiz: handles GraphLab model throw gracefully');

    // 3. DataLab mode
    const simDataLab = {
        id: 'test-err-datalab',
        mode: 'datalab',
        dataLab: {
            defaultRows: [{ a: 1 }],
            calculate: () => { throw new Error('DataLab calculate failed'); }
        }
    };
    QUIZ_BANK['test-err-datalab'] = {
        static: [staticQ],
        applyTemplates: [{ level: 'apply', build: () => ({ question: 'DL Q', options: ['A', 'B'], correctIndex: 0, explain: 'E' }) }]
    };
    let qDataLab = generateQuiz(simDataLab, 1);
    ok(Array.isArray(qDataLab) && qDataLab.length > 0, 'generateQuiz: handles DataLab calculate throw gracefully');

    // 4. customRender mode
    const simCustomRender = {
        id: 'test-err-customrender',
        mode: 'simulator',
        customRender: () => { throw new Error('customRender failed'); }
    };
    QUIZ_BANK['test-err-customrender'] = {
        static: [staticQ],
        applyTemplates: [{ level: 'apply', build: () => ({ question: 'CR Q', options: ['A', 'B'], correctIndex: 0, explain: 'E' }) }]
    };
    let qCustomRender = generateQuiz(simCustomRender, 1);
    ok(Array.isArray(qCustomRender) && qCustomRender.length > 0, 'generateQuiz: handles customRender throw gracefully');
})();

// ── 6. Hindi (i18n) content validation ────────────────────────────
// Every sim's SIM_I18N_HI['<id>'] entry (js/i18n_hi*.js), when present, is
// checked structurally against its own SIMS shape — every translated
// control/dataLab-column/explorer item corresponds to something real on
// the sim (a stale key would silently never be read by hiPath()), array
// lengths match (formulas/practice), and every leaf field that should
// carry Hindi text actually contains at least one Devanagari character
// (catching an accidentally-untranslated or copy-pasted-English string).
// Pure-numeral fields (a timeline era's "1991" period label) and
// kept-in-English acronyms (a dataLab column literally labelled "HDI")
// legitimately contain no Devanagari, so this check only fires on fields
// that are otherwise prose/labels — see the allowlist below.
const DEVANAGARI_RE = /[ऀ-ॿ]/;
const NO_DEVANAGARI_OK = new Set([
    'ied-five-year-plans:explorer.eras.1.period',
    'ied-five-year-plans:explorer.eras.2.period',
    'ied-five-year-plans:explorer.eras.3.period',
    'ied-five-year-plans:explorer.eras.5.period',
    'ied-five-year-plans:explorer.eras.6.period',
    'ied-comparison-neighbours:dataLab.columns.hdi'
]);
function hasHindi(simId, fieldPath, text) {
    if (DEVANAGARI_RE.test(text)) return true;
    return NO_DEVANAGARI_OK.has(`${simId}:${fieldPath}`);
}
let i18nCoverage = 0;
SIMS.forEach(sim => {
    const hi = SIM_I18N_HI[sim.id];
    if (!hi) return; // not yet translated — not a failure, just unreported coverage
    i18nCoverage++;

    if (hi.title !== undefined) ok(hasHindi(sim.id, 'title', hi.title), `${sim.id}: hi.title contains Devanagari text`);
    if (hi.desc !== undefined) ok(hasHindi(sim.id, 'desc', hi.desc), `${sim.id}: hi.desc contains Devanagari text`);
    if (hi.concept !== undefined) ok(hasHindi(sim.id, 'concept', hi.concept), `${sim.id}: hi.concept contains Devanagari text`);
    if (hi.enrichmentNote !== undefined) ok(hasHindi(sim.id, 'enrichmentNote', hi.enrichmentNote), `${sim.id}: hi.enrichmentNote contains Devanagari text`);
    if (hi.formulas !== undefined) {
        ok(Array.isArray(hi.formulas) && hi.formulas.length === (sim.formulas || []).length, `${sim.id}: hi.formulas length matches sim.formulas`);
    }

    if (hi.controls) {
        const ids = new Set((sim.controls || []).map(c => c.id));
        Object.keys(hi.controls).forEach(cid => {
            ok(ids.has(cid), `${sim.id}: hi.controls.${cid} matches a real control id`);
            const c = sim.controls.find(x => x.id === cid);
            const hc = hi.controls[cid];
            if (hc.label !== undefined) ok(hasHindi(sim.id, `controls.${cid}.label`, hc.label), `${sim.id}: controls.${cid}.label contains Devanagari text`);
            if (hc.options && c) {
                const optVals = new Set((c.options || []).map(o => String(o.value)));
                Object.keys(hc.options).forEach(ov => {
                    ok(optVals.has(ov), `${sim.id}: controls.${cid}.options.${ov} matches a real option value`);
                    ok(hasHindi(sim.id, `controls.${cid}.options.${ov}`, hc.options[ov]), `${sim.id}: controls.${cid}.options.${ov} contains Devanagari text`);
                });
            }
        });
    }

    if (hi.dataLab && hi.dataLab.columns) {
        ok(sim.mode === 'datalab', `${sim.id}: hi.dataLab given only when sim.mode is 'datalab'`);
        const colIds = new Set(((sim.dataLab && sim.dataLab.columns) || []).map(c => c.id));
        Object.keys(hi.dataLab.columns).forEach(cid => {
            ok(colIds.has(cid), `${sim.id}: hi.dataLab.columns.${cid} matches a real column id`);
            ok(hasHindi(sim.id, `dataLab.columns.${cid}`, hi.dataLab.columns[cid]), `${sim.id}: dataLab.columns.${cid} contains Devanagari text`);
        });
    }

    if (hi.graphLab) {
        ok(sim.mode === 'graphlab', `${sim.id}: hi.graphLab given only when sim.mode is 'graphlab'`);
        const gl = sim.graphLab || {};
        if (hi.graphLab.vars) {
            const varIds = new Set((gl.vars || []).map(v => v.id));
            Object.keys(hi.graphLab.vars).forEach(vid => {
                ok(varIds.has(vid), `${sim.id}: hi.graphLab.vars.${vid} matches a real graphLab var id`);
                const hv = hi.graphLab.vars[vid];
                if (hv.label !== undefined) ok(hasHindi(sim.id, `graphLab.vars.${vid}.label`, hv.label), `${sim.id}: graphLab.vars.${vid}.label contains Devanagari text`);
            });
            // Every var shows as a chip under the diagram, so a missing
            // translation leaves a visibly half-English control strip.
            ok(Object.keys(hi.graphLab.vars).length === (gl.vars || []).length, `${sim.id}: every graphLab var has a Hindi label`);
        }
        if (hi.graphLab.groupLabels) {
            ok(!!gl.groupLabels, `${sim.id}: hi.graphLab.groupLabels given only when the sim declares its own group labels`);
            ['price', 'other'].forEach(k => {
                if (hi.graphLab.groupLabels[k] !== undefined) {
                    ok(hasHindi(sim.id, `graphLab.groupLabels.${k}`, hi.graphLab.groupLabels[k]), `${sim.id}: graphLab.groupLabels.${k} contains Devanagari text`);
                }
            });
        }
        if (hi.graphLab.scenarios) {
            const n = (gl.scenarios || []).length;
            Object.keys(hi.graphLab.scenarios).forEach(idx => {
                ok(Number(idx) >= 0 && Number(idx) < n, `${sim.id}: hi.graphLab.scenarios.${idx} indexes a real scenario`);
                const sc = hi.graphLab.scenarios[idx];
                ['label', 'note'].forEach(f => {
                    if (sc[f] !== undefined) ok(hasHindi(sim.id, `graphLab.scenarios.${idx}.${f}`, sc[f]), `${sim.id}: graphLab.scenarios.${idx}.${f} contains Devanagari text`);
                });
            });
            ok(Object.keys(hi.graphLab.scenarios).length === n, `${sim.id}: every graphLab scenario has a Hindi entry`);
        }
    }

    if (hi.explorer) {
        ok(sim.mode === 'explorer', `${sim.id}: hi.explorer given only when sim.mode is 'explorer'`);
        if (sim.mode === 'explorer') {
            const type = sim.explorer.type;
            if (type === 'timeline' && hi.explorer.eras) {
                ok(Object.keys(hi.explorer.eras).length === sim.explorer.eras.length, `${sim.id}: every timeline era has an hi.explorer.eras entry`);
                Object.keys(hi.explorer.eras).forEach(idx => {
                    const e = hi.explorer.eras[idx];
                    ['period', 'title', 'body', 'insight'].forEach(f => {
                        if (e[f] !== undefined) ok(hasHindi(sim.id, `explorer.eras.${idx}.${f}`, e[f]), `${sim.id}: explorer.eras.${idx}.${f} contains Devanagari text`);
                    });
                });
            }
            if (type === 'cards' && hi.explorer.cards) {
                ok(Object.keys(hi.explorer.cards).length === sim.explorer.cards.length, `${sim.id}: every card has an hi.explorer.cards entry`);
                Object.keys(hi.explorer.cards).forEach(idx => {
                    const c = hi.explorer.cards[idx];
                    if (c.prompt !== undefined) ok(hasHindi(sim.id, `explorer.cards.${idx}.prompt`, c.prompt), `${sim.id}: explorer.cards.${idx}.prompt contains Devanagari text`);
                    if (c.explain !== undefined) ok(hasHindi(sim.id, `explorer.cards.${idx}.explain`, c.explain), `${sim.id}: explorer.cards.${idx}.explain contains Devanagari text`);
                    if (c.options) ok(c.options.length === sim.explorer.cards[idx].options.length, `${sim.id}: explorer.cards.${idx}.options length matches`);
                });
            }
            if (type === 'scenario' && hi.explorer.scenarios) {
                ok(Object.keys(hi.explorer.scenarios).length === sim.explorer.scenarios.length, `${sim.id}: every scenario has an hi.explorer.scenarios entry`);
                const scenIds = new Set(sim.explorer.scenarios.map(s => s.id));
                Object.keys(hi.explorer.scenarios).forEach(sid => {
                    ok(scenIds.has(sid), `${sim.id}: hi.explorer.scenarios.${sid} matches a real scenario id`);
                    const s = hi.explorer.scenarios[sid];
                    ['label', 'summary', 'insight'].forEach(f => {
                        if (s[f] !== undefined) ok(hasHindi(sim.id, `explorer.scenarios.${sid}.${f}`, s[f]), `${sim.id}: explorer.scenarios.${sid}.${f} contains Devanagari text`);
                    });
                });
            }
        }
    }

    if (hi.practice) {
        ok(hi.practice.length === (sim.practice || []).length, `${sim.id}: hi.practice length matches sim.practice`);
        hi.practice.forEach((p, i) => {
            if (p.prompt !== undefined) ok(hasHindi(sim.id, `practice.${i}.prompt`, p.prompt), `${sim.id}: practice.${i}.prompt contains Devanagari text`);
            if (p.hint !== undefined) ok(hasHindi(sim.id, `practice.${i}.hint`, p.hint), `${sim.id}: practice.${i}.hint contains Devanagari text`);
        });
    }

    if (hi.challenge) {
        ok(!!sim.challenge, `${sim.id}: hi.challenge given only when sim has a challenge`);
        if (hi.challenge.prompt !== undefined) ok(hasHindi(sim.id, 'challenge.prompt', hi.challenge.prompt), `${sim.id}: challenge.prompt contains Devanagari text`);
    }
});
console.log(`\nHindi content coverage: ${i18nCoverage} / ${SIMS.length} sims have translated core content.`);

// ── 7. Dynamic readings translation (READINGS_I18N_HI) ───────────
// Exercises each sim's compute()/dataLab.calculate()/customRender() across
// a sweep of states (reusing the same sweep as section 3's numeric check)
// and, for every [English, Hindi] pair in that sim's READINGS_I18N_HI
// dictionary that actually appears in the swept English output, asserts
// translateReadings() removes every instance of it. Deliberately does NOT
// require every dictionary pattern to appear in the sweep — some branches
// (an exact floating-point tie, an extreme edge value) are only reachable
// with hand-crafted inputs no generic sweep will hit; forcing that would
// make this section flaky rather than meaningful. Coverage is reported,
// not enforced. See js/sim-engine.js's translateReadings() doc comment.
let readingsDictCoverage = 0, readingsPatternsChecked = 0;
// translateReadings() only fires when currentLang === 'hi' — the sandbox
// defaults to 'en' for every other section's checks, so switch it for the
// duration of this one.
context.currentLang = 'hi';
Object.keys(READINGS_I18N_HI).forEach(simId => {
    const sim = findSim(simId);
    if (!ok(!!sim, `${simId}: READINGS_I18N_HI key matches a real sim`)) return;
    const pairs = READINGS_I18N_HI[simId];
    if (!ok(Array.isArray(pairs) && pairs.length > 0, `${simId}: READINGS_I18N_HI entry is a non-empty array`)) return;
    readingsDictCoverage++;
    pairs.forEach(([en, hi], i) => {
        ok(typeof en === 'string' && en.length > 0, `${simId}: readings pair[${i}].en is a non-empty string`);
        ok(typeof hi === 'string' && hi.length > 0, `${simId}: readings pair[${i}].hi is a non-empty string`);
    });

    const englishHTMLs = [];
    if (sim.mode === 'datalab' && sim.dataLab) {
        const clean = dataLabValidate(sim, sim.dataLab.defaultRows);
        const r = sim.dataLab.calculate(clean);
        (r.stats || []).forEach(s => { englishHTMLs.push(String(s.label)); englishHTMLs.push(String(s.value)); });
        if (r.interpretation) englishHTMLs.push(r.interpretation);
        (r.formulas || []).forEach(f => englishHTMLs.push(f));
    } else if (sim.mode === 'graphlab' && sim.graphLab) {
        const cfg = sim.graphLab;
        const base = {};
        cfg.vars.forEach(v => { base[v.id] = v.value; });
        cfg.vars.forEach(sweepVar => {
            const n = Math.min(24, Math.max(3, Math.round((sweepVar.max - sweepVar.min) / sweepVar.step)));
            for (let i = 0; i <= n; i++) {
                const val = sweepVar.min + ((sweepVar.max - sweepVar.min) * i) / n;
                const state = Object.assign({}, base, { [sweepVar.id]: val });
                const m = cfg.model(state, { prev: base, base });
                if (Array.isArray(m.readings)) {
                    m.readings.forEach(r => {
                        if (r) {
                            englishHTMLs.push(String(r.label));
                            englishHTMLs.push(String(r.value));
                        }
                    });
                } else if (typeof m.readings === 'string') {
                    englishHTMLs.push(m.readings);
                }
                (m.formulas || []).forEach(f => englishHTMLs.push(f));
            }
        });
    } else if (typeof sim.compute === 'function') {
        const base = collectDefaults(sim);
        (sim.controls || []).forEach(control => {
            sampleValues(control).forEach(v => {
                const state = Object.assign({}, base, { [control.id]: v });
                const r = sim.compute(state);
                if (r.readings) englishHTMLs.push(r.readings);
                (r.formulas || []).forEach(f => englishHTMLs.push(f));
            });
        });
    } else if (typeof sim.customRender === 'function') {
        const r = sim.customRender(stubEl(), collectDefaults(sim)) || {};
        if (r.readings) englishHTMLs.push(r.readings);
    }

    englishHTMLs.forEach((html, i) => {
        const translated = translateReadings(sim, html);
        pairs.forEach(([en, hi]) => {
            if (en !== hi && html.indexOf(en) !== -1) {
                readingsPatternsChecked++;
                ok(translated.indexOf(en) === -1, `${simId}: swept output[${i}] no longer contains English readings pattern ${JSON.stringify(en)} after translateReadings()`);
            }
        });
    });
});
context.currentLang = 'en'; // restore, in case any later section is added that assumes the English default
console.log(`Dynamic readings translation coverage: ${readingsDictCoverage} sims have a READINGS_I18N_HI dictionary (${readingsPatternsChecked} pattern hits verified against actual compute() output).`);

// ── The Living Economy (js/life-engine.js + js/life-worlds-*.js) ──
require('./test-life.js')({ context, ok, SIMS, CURRICULUM_NODES });
require('./test-classroom.js')({ context, ok, SIMS });
require('./test-circular-flow-3d.js')({ context, ok, SIMS });
// Independent oracle (principle-viz) answers — see tools/oracle/ and docs/EXTERNAL_TOOLS_ROADMAP.md.
require('./test-oracle.js')({ ok, SIMS });
// The home screen's module subtitles ("Class XI · Part B · Units 4–7 · 19 Labs")
// are static text in index.html and in Hindi; they said 11 and 9 Labs long
// after the micro and macro modules grew to 19 and 12 cards. Tie them to SIMS.
(function testModuleLabCounts() {
    const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const i18nSrc = fs.readFileSync(path.join(__dirname, '..', 'js', 'i18n_engine.js'), 'utf8');
    ['stats', 'micro', 'macro', 'india'].forEach(mod => {
        const n = SIMS.filter(s => s.module === mod).length;
        const en = indexHtml.match(new RegExp(`data-i18n="module\\.${mod}\\.sub">[^<]*?(\\d+) Labs<`));
        const hi = i18nSrc.match(new RegExp(`'module\\.${mod}\\.sub': '[^']*?(\\d+) लैब्स'`));
        ok(en && Number(en[1]) === n, `Home screen: the ${mod} module subtitle says ${en ? en[1] : '?'} Labs; the module has ${n}`);
        ok(hi && Number(hi[1]) === n, `Home screen: the Hindi ${mod} module subtitle says ${hi ? hi[1] : '?'} लैब्स; the module has ${n}`);
    });
    const hero = indexHtml.match(/<b id="hero-lab-count">(\d+)<\/b>/);
    ok(hero && Number(hero[1]) === SIMS.length, `Home screen: the hero's fallback lab count (${hero ? hero[1] : '?'}) is SIMS.length (${SIMS.length})`);
})();

// Picture story pages (explainers/, built with tools/explainers/build.js).
require('./test-explainers.js')({ ok, SIMS });

// Live (draggable) graphs for the Statistics labs, in a simulated page.
require('./test-live-graph.js')({ ok });
// Textbook pages (flipbook) and the Price Controls live graph.
require('./test-flipbook.js')({ ok });
// Cutaway scenes (the Correlation chai stall).
require('./test-cutaway.js')({ ok });
// One-screen paging and the progress rules.
require('./test-one-screen.js')({ ok, SIMS });

console.log(`\n${checks} assertions run, ${failures} failed, ${warnings} warnings.`);
if (failures > 0) {
    console.error(`\n❌ tools/test-curriculum.js FAILED (${failures} failing assertions).`);
    process.exit(1);
} else {
    console.log(`\n✅ tools/test-curriculum.js PASSED.`);
}
