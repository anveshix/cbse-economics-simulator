// Base simulation set (Microeconomics/Macroeconomics/Statistics/India
// Economy, one flagship sim per module). Additional simulations are
// appended by js/simulations_extended.js and the newer
// js/simulations_class11_micro.js, js/simulations_statistics_datalab.js,
// js/simulations_macro_datalab.js and js/simulations_ied_class12.js
// files to reach the full curriculum-mapped lab count.
//
// Each entry's data contract:
//   id, module, title, desc          — used for cards + navigation
//   class, part, unit, unitTitle     — 2026-27 curriculum placement (see
//                                       curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md)
//   syllabusIds                      — CURRICULUM_NODES id(s) this sim covers (js/curriculum-data.js)
//   mode                             — 'simulator' (default), 'datalab', or 'explorer'
//   enrichment, enrichmentNote       — set when content goes beyond the named 2026-27 topic list
//   concept                          — short HTML explanation shown in the sim screen
//   formulas                        — list of formula strings
//   controls                        — slider/select definitions: {id,label,min,max,step,value,unit}
//   compute(values)                  — returns {traces, layout, readings, metrics?} for Plotly
//   practice, challenge              — optional guided-practice checklist + auto-checked challenge

const _corrRandN = makeRandN(42);
const _corrX = range(30).map(() => _corrRandN());
const _corrNoise = range(30).map(() => _corrRandN());

// ── Circular Flow: the opt-in 3D view ─────────────────────────────
// The 3D engine (three.js + React Three Fiber, vendored in
// js/vendor/circular-flow-3d.bundle.js — no CDN, works offline) is loaded
// only when a student asks for it, so it costs nothing on page load. It is
// a second VIEW of macro-gdp's flow list, never a second model.
const CF3D_KEY = 'econsim-cf3d';
let cf3dModule = null;
function cf3dWanted() {
    try { return typeof localStorage !== 'undefined' && localStorage.getItem(CF3D_KEY) === '1'; } catch { return false; }
}
function cf3dToggleHTML(is3D) {
    const hi = typeof currentLang !== 'undefined' && currentLang === 'hi';
    const label = is3D ? (hi ? '📐 2D आरेख' : '📐 2D diagram') : (hi ? '🧊 3D दृश्य' : '🧊 3D view');
    return `<button type="button" class="cf-3d-toggle" data-cf3d-toggle aria-pressed="${is3D}">${label}</button>`;
}
// Draws the 3D view if it is wanted AND loaded; returns false so the caller
// draws the 2D diagram otherwise (and frees the WebGL scene if one was up).
function cf3dRender(container, spec) {
    // 3D is wanted (the student chose it earlier, kept in localStorage) but the
    // bundle is not loaded yet — e.g. after a reload. Load it now and redraw
    // when it arrives; the 2D diagram is shown meanwhile.
    if (cf3dWanted() && !cf3dModule && !cf3dLoading) cf3dLoad();
    if (!cf3dModule || !cf3dWanted() || !container || typeof container.querySelector !== 'function') {
        if (cf3dModule) cf3dModule.unmount3DCircularFlow();
        return false;
    }
    if (!cf3dModule.render3DCircularFlow(container, spec)) return false;
    const old = container.querySelector('[data-cf3d-toggle]');
    if (old) old.remove();
    container.insertAdjacentHTML('beforeend', cf3dToggleHTML(true));
    return true;
}
function cf3dRedraw() {
    if (typeof currentSim !== 'undefined' && currentSim && currentSim.id === 'macro-gdp' && typeof renderSimChart === 'function') {
        suppressNextWhatChanged = true; // a change of VIEW is not a change in the economy
        renderSimChart(currentSim);
    }
}
let cf3dLoading = false;
function cf3dLoad() {
    cf3dLoading = true;
    return import('./vendor/circular-flow-3d.bundle.js')
        .then(mod => { cf3dModule = mod; cf3dLoading = false; cf3dRedraw(); })
        .catch(() => {
            // No WebGL / file:// module block: stay on the 2D diagram, say so.
            cf3dLoading = false;
            try { localStorage.setItem(CF3D_KEY, '0'); } catch { /* ignore */ }
            const btn = document.querySelector('[data-cf3d-toggle]');
            if (btn) btn.textContent = (typeof currentLang !== 'undefined' && currentLang === 'hi') ? '3D दृश्य यहाँ उपलब्ध नहीं' : '3D view unavailable here';
        });
}
function cf3dToggle() {
    const turnOn = !cf3dWanted();
    try { localStorage.setItem(CF3D_KEY, turnOn ? '1' : '0'); } catch { /* private mode: view just won't persist */ }
    if (!turnOn || cf3dModule) { cf3dRedraw(); return Promise.resolve(); }
    return cf3dLoad();
}
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('click', e => {
        if (e.target && typeof e.target.closest === 'function' && e.target.closest('[data-cf3d-toggle]')) cf3dToggle();
    });
}
if (typeof onSimLeave === 'function') onSimLeave(() => { if (cf3dModule) cf3dModule.unmount3DCircularFlow(); });

const SIMS = [
    {
        id: 'micro-supply-demand',
        metricLabels: { demandShift: 'Net demand shift', supplyShift: 'Net supply shift (+ = supply decreased)' },
        // Draws its own baseline ("original") curves, which are
        // all-determinants-zero relative rather than previous-step
        // relative. Two different "before" references on one chart would
        // read as clutter, so the shared auto-ghost stands down here.
        autoGhost: false,
        module: 'micro',
        title: 'Supply & Demand: Every Determinant',
        desc: 'Every named CBSE determinant of demand and supply as its own live control, changed together to see equilibrium move — not just one abstract "shift". For the exam-precise movement-vs-shift distinction on demand alone, see "Demand: Movement vs Shift (Drag the Curve)" instead.',
        class: 'XI', part: 'B', unit: '5–7', unitTitle: 'Demand, Supply & Market Equilibrium', topicLabel: 'Every Named Determinant',
        syllabusIds: ['XI-B-U5-DEMAND', 'XI-B-U6-SUPPLY', 'XI-B-U7-MARKET-EQ', 'XI-B-U7-PERFECT-COMP'],
        mode: 'simulator',
        concept: '<p>Demand and supply each shift for specific, named reasons — this lab makes every one of them a separate control instead of one abstract "shift" number. <b>Demand</b> shifts with consumer income, the price of substitute/complement goods, and tastes &amp; preferences. <b>Supply</b> shifts with input/factor costs, technology, and government tax or subsidy policy. Move any factor and watch exactly how it moves its own curve — and the resulting equilibrium.</p><p>This equilibrium is the one taught for a <b>Perfect Competition</b> market — many buyers and sellers, an identical (homogeneous) product, free entry and exit, and every buyer/seller a price-taker rather than a price-setter — which is why one demand curve and one supply curve are enough to pin down a single market price.</p><p>💡 This lab is for seeing <b>many determinants and both curves at once</b>. If you specifically need to nail the exam distinction between a <b>movement along</b> the demand curve and a <b>shift of</b> it — with the diagram naming which one you just did — open <b>"Demand: Movement vs Shift (Drag the Curve)"</b> instead; it drags one curve at a time and is built exactly for that distinction.</p>',
        formulas: [
            'Demand: P = 100 − 1.2Q + (net demand shift)',
            'Supply: P = 20 + 0.8Q + (net supply shift)',
            'Net Demand Shift = ΔIncome + ΔPrice(Substitute) − ΔPrice(Complement) + ΔTastes',
            'Net Supply Shift = ΔInput Cost − ΔTechnology + ΔGovt. Tax(+)/Subsidy(−)',
            'Equilibrium: Qd = Qs'
        ],
        controls: [
            { id: 'income', label: 'Consumer Income', min: -10, max: 10, step: 1, value: 0, unit: '' },
            { id: 'priceSub', label: 'Price of Substitute Good', min: -10, max: 10, step: 1, value: 0, unit: '' },
            { id: 'priceComp', label: 'Price of Complement Good', min: -10, max: 10, step: 1, value: 0, unit: '' },
            { id: 'tastes', label: 'Consumer Tastes & Preferences', min: -10, max: 10, step: 1, value: 0, unit: '' },
            { id: 'inputCost', label: 'Input / Factor Cost', min: -10, max: 10, step: 1, value: 0, unit: '' },
            { id: 'tech', label: 'Technology (improvement)', min: -10, max: 10, step: 1, value: 0, unit: '' },
            { id: 'govt', label: 'Govt. Tax(+) / Subsidy(−)', min: -10, max: 10, step: 1, value: 0, unit: '' }
        ],
        compute(v) {
            const demandShift = v.income + v.priceSub - v.priceComp + v.tastes;
            const supplyShift = v.inputCost - v.tech + v.govt;
            // No clamps: they used to freeze supply once net shift passed −15
            // (half the subsidy/technology range did nothing). A negative
            // price-intercept is still a valid supply line — it simply cuts
            // the quantity axis instead of the price axis.
            const a = 100 + demandShift, b = 1.2;
            const c = 20 + supplyShift, d = 0.8;
            const { Q, P } = lineIntersect(a, b, c, d);
            const qs = range(81);
            const demand = qs.map(q => a - b * q);
            const supply = qs.map(q => c + d * q);
            const shifted = demandShift !== 0 || supplyShift !== 0;
            // With SEVEN determinants live at once, a teacher pointing at "watch
            // demand shift right" has nothing to point AWAY from — only the
            // current curve, no visible original position to compare against.
            // Drawing the all-factors-zero baseline as a dashed ghost (same
            // technique as gl-demand-movement-shift's glShowGhost) turns "the
            // curve moved" into something the student can actually see, not
            // just infer from the equilibrium numbers changing.
            const { Q: Q0, P: P0 } = lineIntersect(100, 1.2, 20, 0.8);

            const factors = [
                { label: 'Income', v: v.income, effect: v.income },
                { label: 'Price of Substitute', v: v.priceSub, effect: v.priceSub },
                { label: 'Price of Complement', v: v.priceComp, effect: -v.priceComp },
                { label: 'Tastes', v: v.tastes, effect: v.tastes },
                { label: 'Input Cost', v: v.inputCost, effect: v.inputCost },
                { label: 'Technology', v: v.tech, effect: -v.tech },
                { label: 'Govt. Tax/Subsidy', v: v.govt, effect: v.govt }
            ].filter(f => f.v !== 0);
            const biggest = factors.length
                ? factors.reduce((m, f) => Math.abs(f.effect) > Math.abs(m.effect) ? f : m)
                : null;

            return {
                traces: [
                    ...(shifted ? [
                        { x: qs, y: qs.map(q => 100 - 1.2 * q), mode: 'lines', name: 'Demand (original)', line: { color: '#94a3b8', width: 2, dash: '5 4' } },
                        { x: qs, y: qs.map(q => 20 + 0.8 * q), mode: 'lines', name: 'Supply (original)', line: { color: '#d1d5db', width: 2, dash: '5 4' } },
                        { x: [Q0], y: [P0], mode: 'markers', name: 'Original Equilibrium', marker: { color: '#9ca3af', size: 8 } }
                    ] : []),
                    { x: qs, y: demand, mode: 'lines', name: 'Demand', line: { color: '#2563eb', width: 3 } },
                    { x: qs, y: supply, mode: 'lines', name: 'Supply', line: { color: '#f59e0b', width: 3 } },
                    { x: [Q], y: [P], mode: 'markers', name: 'Equilibrium', marker: { color: '#ef4444', size: 10 } }
                ],
                layout: { xaxis: { title: 'Quantity', range: [0, 80] }, yaxis: { title: 'Price (₹)', range: [0, 160] } },
                metrics: { equilibriumPrice: P, equilibriumQuantity: Q, demandShift, supplyShift },
                readings: `<div class="reading-row"><span>Net Demand Shift</span><b>${demandShift >= 0 ? '+' : ''}${demandShift}</b></div>
                           <div class="reading-row"><span>Net Supply Shift</span><b>${-supplyShift >= 0 ? '+' : ''}${-supplyShift} (${supplyShift < 0 ? 'increase' : supplyShift > 0 ? 'decrease' : 'none'})</b></div>
                           <div class="reading-row"><span>Equilibrium Price</span><b>₹${fmt(P)}</b></div>
                           <div class="reading-row"><span>Equilibrium Quantity</span><b>${fmt(Q)} units</b></div>
                           <div class="reading-row insight-row">💡 ${biggest
                               ? `The biggest mover right now is <b>${biggest.label}</b> (Δ${biggest.v >= 0 ? '+' : ''}${biggest.v}). ${demandShift !== 0 ? (demandShift > 0 ? 'Demand has shifted right (increased)' : 'Demand has shifted left (decreased)') + '. ' : ''}${supplyShift !== 0 ? (supplyShift < 0 ? 'Supply has shifted right (increased) — lower net cost/higher tech/subsidy.' : 'Supply has shifted left (decreased) — higher net cost/tax.') : ''}`
                               : 'All factors are at zero — move any slider to see its own named effect on demand or supply.'}</div>`
            };
        },
        practice: [
            { prompt: 'Move only "Consumer Income" — which curve moves, and which way?', hint: 'Income is a demand determinant — only the Demand line shifts. A positive income change shifts Demand right (more is demanded at every price).' },
            { prompt: 'Move only "Input / Factor Cost" up — which curve moves, and which way?', hint: 'Cost is a supply determinant — only the Supply line shifts, and it shifts left/up: sellers need a higher price to supply the same quantity.' }
        ],
        challenge: {
            prompt: 'Find a mix of demand-side and supply-side factors that pushes the Equilibrium Quantity above 55 units while keeping the Equilibrium Price under ₹65.',
            check(state, metrics) { return !!metrics && metrics.equilibriumQuantity > 55 && metrics.equilibriumPrice < 65; }
        }
    },
    {
        id: 'micro-elasticity',
        metricLabels: { substitutes: 'Number of Close Substitutes', Q: 'Quantity Demanded', TE: 'Total Expenditure (P × Q)', choke: 'Choke Price (Q = 0)' },
        module: 'micro',
        title: 'Elasticity of Demand (Price / Income / Cross)',
        desc: 'The CBSE-named Price Elasticity of Demand, plus Income and Cross elasticity as extra contrast.',
        class: 'XI', part: 'B', unit: 5, unitTitle: "Consumer's Equilibrium and Demand", topicLabel: 'Price Elasticity of Demand',
        syllabusIds: ['XI-B-U5-ELASTICITY'],
        mode: 'simulator',
        concept: '<p>The 2026–27 Class XI Microeconomics unit names <b>Price elasticity of demand (Ed)</b> — responsiveness to the good\'s own price — with its determinants (substitutes, necessity vs luxury, share of income, time) and its two measurement methods (percentage-change, total-expenditure). This lab also lets you explore <b>Income elasticity (Ey)</b> and <b>Cross elasticity (Exy)</b> as useful contrast — they sharpen what "elasticity" means in general, even though the supplied 2026–27 topic list names price elasticity specifically, not these two by name.</p>',
        formulas: ['Ed = (%ΔQ) / (%ΔP)', 'Point elasticity: Ed = (dQ/dP) × (P/Q)', 'Demand: Q = 50 − b·P, where b = 0.3 + 0.1 × (number of close substitutes)', 'Total-expenditure method: TE = P × Q'],
        // Generic simulator-mode PREDICT card (see js/sim-engine.js's
        // resetPredictCard/checkPredictReveal): the student guesses BEFORE
        // dragging Substitutes, and the guess is graded the first time
        // they actually move it, against the sim's own live compute()
        // output — never a separately-authored answer.
        predict: {
            controlId: 'substitutes',
            prompt: 'Before you drag "Number of Close Substitutes", predict: what will happen to Price Elasticity of Demand?',
            choices: [
                { value: 'more', label: '📈 Demand becomes MORE elastic (|Ed| rises)' },
                { value: 'less', label: '📉 Demand becomes LESS elastic (|Ed| falls)' }
            ],
            evaluate(before, after) {
                if (!before || !after || before.mode !== 'price' || after.mode !== 'price') return null;
                if (typeof before.Ed !== 'number' || typeof after.Ed !== 'number') return null;
                return Math.abs(after.Ed) > Math.abs(before.Ed) ? 'more' : 'less';
            }
        },
        controls: [
            {
                id: 'type', label: 'Elasticity Type', type: 'select', value: 'price',
                options: [
                    { value: 'price', label: 'Price (Ed) — core syllabus' },
                    { value: 'income', label: 'Income (Ey) — contrast' },
                    { value: 'cross', label: 'Cross (Exy) — contrast' }
                ]
            },
            { id: 'price', label: 'Price (₹)', min: 5, max: 95, step: 1, value: 40, unit: '', showWhen: { id: 'type', equals: 'price' } },
            { id: 'substitutes', label: 'Number of Close Substitutes', min: 0, max: 5, step: 1, value: 1, unit: '', showWhen: { id: 'type', equals: 'price' } },
            { id: 'income', label: 'Consumer Income (₹\'000/mo)', min: 10, max: 100, step: 5, value: 40, unit: '', showWhen: { id: 'type', equals: 'income' } },
            { id: 'pricey', label: 'Price of Related Good Y (₹)', min: 5, max: 95, step: 1, value: 40, unit: '', showWhen: { id: 'type', equals: 'cross' } }
        ],
        compute(v) {
            if (v.type === 'income') {
                const Y = v.income, Q = Math.max(0.01, 5 + 0.3 * Y);
                const Ey = 0.3 * (Y / Q);
                const ys = range(21).map(i => i * 5);
                const qs = ys.map(y => 5 + 0.3 * y);
                const label = Ey > 1 ? 'Luxury Good' : Ey > 0 ? 'Necessity (Normal Good)' : 'Inferior Good';
                return {
                    traces: [
                        { x: ys, y: qs, mode: 'lines', name: 'Engel Curve', line: { color: '#10b981', width: 3 } },
                        { x: [Y], y: [Q], mode: 'markers', name: 'Current Point', marker: { color: '#ef4444', size: 10 } }
                    ],
                    layout: { xaxis: { title: 'Consumer Income (₹\'000/month)', range: [0, 105] }, yaxis: { title: 'Quantity Demanded', range: [0, 35] } },
                    formulas: ['Ey = (%ΔQ) / (%ΔY)', 'Point elasticity: Ey = (dQ/dY) × (Y/Q)', 'Demand: Q = 5 + 0.3Y (normal good)'],
                    metrics: { Ey, mode: 'income' },
                    readings: `<div class="reading-row"><span>Quantity Demanded</span><b>${fmt(Q)}</b></div>
                               <div class="reading-row"><span>Income Elasticity (Ey)</span><b>${fmt(Ey)}</b></div>
                               <div class="reading-row"><span>Classification</span><b>${label}</b></div>
                               <div class="reading-row insight-row">💡 Ey &gt; 0 means demand rises with income (a normal good) — Ey &gt; 1 marks it a luxury, 0 &lt; Ey &lt; 1 a necessity. An inferior good (not modeled here) would show Ey &lt; 0.</div>`
                };
            }
            if (v.type === 'cross') {
                const Py = v.pricey, Qx = Math.max(0.01, 10 + 0.5 * Py);
                const Exy = 0.5 * (Py / Qx);
                const pys = range(20).map(i => i * 5);
                const qxs = pys.map(py => 10 + 0.5 * py);
                return {
                    traces: [
                        { x: pys, y: qxs, mode: 'lines', name: 'Demand for X vs Price of Y', line: { color: '#f59e0b', width: 3 } },
                        { x: [Py], y: [Qx], mode: 'markers', name: 'Current Point', marker: { color: '#ef4444', size: 10 } }
                    ],
                    layout: { xaxis: { title: 'Price of Related Good Y (₹)', range: [0, 100] }, yaxis: { title: 'Quantity Demanded of Good X', range: [0, 60] } },
                    formulas: ['Exy = (%ΔQx) / (%ΔPy)', 'Point elasticity: Exy = (dQx/dPy) × (Py/Qx)', 'Demand: Qx = 10 + 0.5Py (X and Y are substitutes)'],
                    metrics: { Exy, mode: 'cross' },
                    readings: `<div class="reading-row"><span>Quantity Demanded of X</span><b>${fmt(Qx)}</b></div>
                               <div class="reading-row"><span>Cross Elasticity (Exy)</span><b>${fmt(Exy)}</b></div>
                               <div class="reading-row"><span>Relationship</span><b>Substitutes (Exy &gt; 0)</b></div>
                               <div class="reading-row insight-row">💡 Exy &gt; 0 (e.g. tea &amp; coffee) means a price rise in Y pushes buyers toward X — they're substitutes. Complements (e.g. car &amp; petrol) would show Exy &lt; 0 instead.</div>`
                };
            }
            const P = v.price, subs = v.substitutes;
            // Number of close substitutes is a named CBSE determinant of
            // price elasticity: more substitutes → more elastic demand.
            // Modeled by scaling the demand slope directly with it.
            const bEff = 0.3 + 0.1 * subs;
            // At or above the choke price nobody buys (Q = 0) and point Ed is
            // undefined (|Ed| → ∞ as Q → 0). It used to clamp Q to 0.01 and
            // print figures like Ed = −7600 — say what is true instead.
            const choke = 50 / bEff;
            const aboveChoke = P >= choke;
            const Q = aboveChoke ? 0 : 50 - bEff * P;
            const Ed = aboveChoke ? null : -bEff * (P / Q);
            // The straight line stops where it meets the price axis (the
            // choke price); it used to run on to negative quantities.
            const ps = range(20).map(i => i * 5).filter(p => p < choke).concat([choke]);
            const qs = ps.map(p => Math.max(0, 50 - bEff * p));
            // |Ed| = 1 is tested with a tiny tolerance (as principle-viz's
            // classify_elasticity does), so a value like 0.9999999999 from
            // floating-point arithmetic is still called unit elastic.
            const edClass = aboveChoke ? 'undefined' : Math.abs(Math.abs(Ed) - 1) <= 1e-9 ? 'unit' : Math.abs(Ed) > 1 ? 'elastic' : 'inelastic';
            const label = { undefined: 'Not defined (Q = 0)', unit: 'Unit Elastic', elastic: 'Elastic', inelastic: 'Inelastic' }[edClass];
            // Total-expenditure method (named in the CBSE unit): on a
            // straight-line demand curve TE = P × Q is largest at the midpoint
            // (P = half the choke price), where |Ed| = 1. Below it a small
            // price rise raises TE (inelastic); above it TE falls (elastic).
            const TE = P * Q;
            const teTest = { undefined: '—', unit: 'TE stays the same ⇒ unit elastic', elastic: 'TE falls ⇒ elastic', inelastic: 'TE rises ⇒ inelastic' }[edClass];
            const insight = aboveChoke
                ? `At ₹${P} the price is at or above the choke price (₹${fmt(choke, 1)}), so quantity demanded is zero and point elasticity is not defined — |Ed| grows without limit as the point approaches the price axis. Lower the price, or remove substitutes, to bring buyers back.`
                : edClass === 'elastic'
                ? 'Demand is elastic here — a price change causes a proportionally larger change in quantity demanded, so total revenue moves opposite to price.'
                : edClass === 'inelastic'
                    ? 'Demand is inelastic here — quantity barely responds to the price change, so total revenue moves with price.'
                    : 'Demand is unit elastic here — %ΔQ exactly equals %ΔP, so total expenditure is at its highest and a small price change leaves it unchanged.';
            return {
                traces: [
                    { x: qs, y: ps, mode: 'lines', name: 'Demand', line: { color: '#2563eb', width: 3 } },
                    { x: [Q], y: [P], mode: 'markers', name: 'Current Point', marker: { color: '#ef4444', size: 10 } }
                ],
                layout: { xaxis: { title: 'Quantity', range: [0, 55] }, yaxis: { title: 'Price (₹)', range: [0, 100] } },
                formulas: ['Ed = (%ΔQ) / (%ΔP)', 'Point elasticity: Ed = (dQ/dP) × (P/Q)', `Demand: Q = 50 − ${fmt(bEff, 1)}P (more substitutes ⇒ quantity reacts more ⇒ a FLATTER curve with price on the vertical axis)`, 'Determinants of Ed: substitutes, necessity vs luxury, share of income, time period'],
                metrics: { Ed, mode: 'price', substitutes: subs, Q, TE, choke },
                readings: `<div class="reading-row"><span>Quantity Demanded</span><b>${fmt(Q)}</b></div>
                           <div class="reading-row"><span>Point Elasticity (Ed)</span><b>${aboveChoke ? 'not defined (|Ed| → ∞)' : fmt(Ed)}</b></div>
                           <div class="reading-row"><span>Classification</span><b>${label}</b></div>
                           <div class="reading-row"><span>Total Expenditure (P × Q)</span><b>₹${fmt(TE)}</b></div>
                           <div class="reading-row"><span>If the price rises a little</span><b>${teTest}</b></div>
                           <div class="reading-row insight-row">💡 ${insight}</div>`
            };
        },
        tlm: {
            keyIdea: '|Ed| measures how STRONGLY quantity demanded reacts to a price change — not the size of the price change itself. |Ed| > 1 is elastic, |Ed| < 1 is inelastic, |Ed| = 1 is unit elastic.',
            commonMistakes: [
                'Confusing "elastic" with "expensive" or "important" — elasticity is about RESPONSIVENESS to price, not the price level or how essential the good is (though necessities usually ARE inelastic).',
                'Reading the SLOPE of the curve alone as "the" elasticity — elasticity also depends on the price/quantity point you\'re AT, not the slope alone (a straight-line demand curve has different Ed at every point on it).',
                'Forgetting the negative sign convention — Ed for a normal downward-sloping demand curve is negative; "|Ed| > 1" (magnitude) is what "elastic" means, not Ed > 1 literally.'
            ],
            examTip: 'When asked to justify WHY a good is elastic or inelastic, name the actual determinant — number of substitutes, necessity vs luxury, proportion of income spent, or time period — never just restate the number. "Ed = 2, so demand is elastic" earns fewer marks than "Ed = 2 because this good has several close substitutes, so demand is elastic."',
            thinkQuestion: 'Salt and a specific brand of fizzy drink are both consumer goods, but one has much higher price elasticity of demand. Which one, and which determinant (substitutes, necessity, income share, time) is doing the most work?',
            activity: {
                title: 'Elasticity Rank the Basket',
                instructions: 'List 5 goods you or your family buy regularly (e.g. rice, a specific smartphone brand, electricity, a particular restaurant meal, salt). Rank them from most to least price-elastic, and for each, name the ONE determinant you think matters most.'
            },
            exitTicket: 'In one sentence: why does a life-saving medicine with no substitute have very low price elasticity of demand?',
            teacherExplain: 'Use the Substitutes slider as the live demonstration: fix price, then move Substitutes from 0 to 5 and have the class watch |Ed| in the readings panel change in real time — this makes "more substitutes → more elastic" a directly observed fact rather than a memorized rule.',
            quickCheck: {
                question: 'A good has Ed = −0.3. What does this tell you?',
                options: [
                    'Demand is inelastic — quantity demanded barely responds to a price change',
                    'Demand is elastic — quantity demanded responds strongly to a price change',
                    'The good is a luxury',
                    'The price of the good is very low'
                ],
                correctIndex: 0,
                explain: '|Ed| = 0.3 is less than 1, so demand is inelastic — a price change produces a proportionally smaller change in quantity demanded. The negative sign just reflects the Law of Demand (price and quantity move opposite ways); it\'s the MAGNITUDE, 0.3, that tells you inelastic.'
            }
        },
        practice: [
            { prompt: 'With Elasticity Type = Price, push Substitutes from 0 to 5 at a fixed price. What happens to |Ed|?', hint: 'More close substitutes make demand more elastic — |Ed| rises as the slider increases.' },
            { prompt: 'Set 2 substitutes and find the price where demand is exactly unit elastic (Ed = −1).', hint: 'On a straight-line demand curve Ed = −1 at the midpoint: half the choke price. With 2 substitutes b = 0.5, so Q = 50 − 0.5P reaches zero at ₹100, and Ed = −1 at ₹50 (Q = 25). Total expenditure is highest there: ₹1250.' }
        ],
        challenge: {
            prompt: 'Using Price Elasticity mode, find a price/substitutes combination where demand is Elastic (|Ed| > 1.5).',
            check(state, metrics) { return metrics && metrics.mode === 'price' && Math.abs(metrics.Ed) > 1.5; }
        }
    },
    {
        id: 'macro-gdp',
        metricLabels: { gdpExp: 'GDP (Expenditure Method)', totalInjections: 'Total Injections', totalLeakages: 'Total Leakages', wages: 'Factor Payments', consumption: 'Consumption Expenditure', investment: 'Investment (I)', saving: 'Savings (S)', taxes: 'Taxes (T)', exportsVal: 'Exports (X)', imports: 'Imports (M)', g: 'Government Spending (G)', nx: 'Net Exports (X − M)' },
        module: 'macro',
        title: 'GDP & Circular Flow (2-Sector / 3-Sector / 4-Sector + Financial Market)',
        desc: 'Choose 2-Sector, 3-Sector or 4-Sector, and optionally switch on the Financial Market (Banks) — the diagram draws ONLY the sectors and flows that exist in your choice, correctly split into injections and leakages.',
        class: 'XII', part: 'A', unit: 1, unitTitle: 'National Income and Related Aggregates', topicLabel: 'Circular Flow of Income',
        syllabusIds: ['XII-A-U1-CIRCULAR-FLOW', 'XII-A-U1-AGGREGATES', 'XII-A-U1-MACRO-MEANING'],
        mode: 'simulator',
        // "Picture story": explainers/circular-flow.html, built from
        // tools/explainers/sheets/circular-flow.js (2-Sector, C 90, S = I 30).
        explainer: 'circular-flow',
        // The 2026–27 taxonomy names only "Two-sector model" and "Circular
        // flow mechanism" under this Unit 1 topic (see
        // curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md
        // §"C. Circular Flow of Income"). The 3-Sector/4-Sector extensions
        // and the Financial Market (Savings→Investment) layer are standard
        // NCERT content taught alongside it (and Saving/Investment are
        // literally named later, under Unit 3's Determination of Income),
        // but are enrichment relative to THIS topic's own named scope —
        // flagged per this project's own honesty rule rather than silently
        // claimed as core Unit 1 coverage.
        enrichment: true,
        enrichmentNote: 'The named 2026-27 syllabus content for this topic is just the "Two-sector model" and "Circular flow mechanism" (Households + Firms only). The 3-Sector (+Government) and 4-Sector (+Foreign Sector) extensions, and the optional Financial Market (Savings→Investment) layer, are standard NCERT/board-exam content built on top of it — kept because CBSE Class XII exams routinely test all of these — but are not literally named under this specific Unit 1 topic, so are marked as enrichment rather than claimed as core coverage. (Saving/Investment are separately, and literally, named under Unit 3 — Determination of Income and Employment.)',
        concept: '<p><b>Macroeconomics</b> studies the economy as a whole — aggregates like total output, the overall price level and total employment — rather than a single household or firm (that\'s microeconomics). The named 2026-27 syllabus content here is the <b>Two-sector model</b>; this lab also lets you build it up, stage by stage, toward the fuller picture used in board-exam diagrams — and draws exactly the sectors and flows of whatever you pick, nothing extra, nothing missing.</p><p><b>2-Sector model</b> (Households + Firms only, Financial Market OFF): the simplest, closed economy with no government, no foreign trade, and no saving. Households spend their <i>entire</i> income on consumption and firms pay out their <i>entire</i> revenue as factor income — nothing leaks out anywhere, so <b>National Income (Y) = Consumption Expenditure (C)</b> exactly, always.</p><p><b>Financial Market (Banks)</b> — switch it ON at any stage to add Savings (S): households now keep back part of their income instead of spending it (a <b>leakage</b>, Households→Banks), and the banking system channels that saving out to firms as Investment (I) (an <b>injection</b>, Banks→Firms). This lab keeps S = I always (Savings fully re-invested) — the separate Multiplier lab is where planned Investment and Saving are allowed to diverge.</p><p><b>3-Sector model</b> adds Government: Taxes (T) pull money OUT of the household–firm loop (a <b>leakage</b>) and Government Spending (G) pushes new money IN (an <b>injection</b>).</p><p><b>4-Sector model</b> adds the Foreign Sector: Exports (X) bring in payment from abroad for domestically-made goods (an <b>injection</b>) and Imports (M) send money abroad to pay for foreign-made goods (a <b>leakage</b>). The general CBSE rule holds at every stage: if total Injections &gt; total Leakages, National Income tends to RISE; if Injections &lt; Leakages, it tends to FALL; Injections = Leakages is equilibrium.</p><p>In every stage, the <b>real flow</b> (dashed wire, square markers) — factor services and goods &amp; services physically changing hands — always moves opposite to the <b>money flow</b> (solid wire, round markers) that pays for it.</p>',
        formulas: [
            '2-Sector, no Financial Market: Y (National Income) = C (Consumption) — no leakage, no injection, by definition',
            'Financial Market ON: adds Leakage = Saving (S); Injection = Investment (I), with S = I always in this lab',
            '3-Sector: adds Leakage = Taxes (T); Injection = Govt. Spending (G)',
            '4-Sector: adds Leakage = Imports (M); Injection = Exports (X) — money paid BY foreigners INTO domestic Firms',
            'Injections &gt; Leakages ⇒ National Income rises · Injections &lt; Leakages ⇒ falls · Injections = Leakages ⇒ equilibrium',
            'GDP (expenditure method) = C + I + G + (X − M) · GNP = GDP + Net Factor Income from Abroad · NDP/NNP = GDP/GNP − Depreciation'
        ],
        controls: [
            {
                id: 'sector', label: 'Economy Model', type: 'select', value: '2',
                options: [
                    { value: '2', label: '2-Sector (HH + Firms)' },
                    { value: '3', label: '3-Sector (+ Govt.)' },
                    { value: '4', label: '4-Sector (+ Foreign)' }
                ]
            },
            {
                id: 'bank', label: 'Financial Market (Banks)', type: 'select', value: 'no',
                options: [
                    { value: 'no', label: 'Off (Investment fixed, illustrative)' },
                    { value: 'yes', label: 'On (show Savings & Investment)' }
                ]
            },
            { id: 'consumption', label: 'Consumption Expenditure (C)', min: 20, max: 150, step: 5, value: 90, unit: '₹B' },
            { id: 'wages', label: 'Factor Payments — Wages etc. (₹B)', min: 20, max: 150, step: 5, value: 100, unit: '₹B' },
            { id: 'saving', label: 'Savings (S) = Investment (I)', min: 0, max: 80, step: 5, value: 30, unit: '₹B', showWhen: { id: 'bank', equals: 'yes' } },
            { id: 'g', label: 'Government Spending (G)', min: 0, max: 100, step: 5, value: 40, unit: '₹B', showWhen: { id: 'sector', equals: ['3', '4'] } },
            { id: 'nx', label: 'Net Exports (X − M)', min: -40, max: 40, step: 5, value: 10, unit: '₹B', showWhen: { id: 'sector', equals: '4' } }
        ],
        // Custom-rendered as an animated SVG instead of a Plotly chart: a
        // static sankey diagram can't show a real flow moving opposite to
        // a money flow, which is the actual concept being taught here.
        //
        // Sector/bank gating: the diagram draws ONLY the nodes/flows that
        // exist in the chosen combination — a 2-sector economy must never
        // show a Government or Foreign Sector node, and Banks must never
        // appear unless the Financial Market toggle is on. In the strict
        // baseline (2-Sector, Financial Market off), Wages is also forced
        // equal to Consumption (overriding the slider) because Y = C is an
        // identity there, not an independent choice — the Wages control
        // stays visible (rather than hidden) so a student can still see it
        // get overridden, with the readings explaining why.
        //
        // Direction rule (this is the part earlier versions of this lab
        // got backwards): Taxes/Imports/Saving are LEAKAGES — money flows
        // OUT of Households/Firms; Govt. Spending/Exports/Investment are
        // INJECTIONS — money flows IN. In particular, export revenue is
        // paid BY the Foreign Sector TO domestic Firms (Foreign→Firm), and
        // import spending is paid BY domestic Firms TO the Foreign Sector
        // (Firm→Foreign) — the opposite of which sector shipped the goods.
        customRender(container, v) {
            const sector = v.sector || '2';
            const has3 = sector === '3' || sector === '4';
            const has4 = sector === '4';
            const hasBank = v.bank === 'yes';
            const identityHolds = sector === '2' && !hasBank; // strict Y = C baseline

            const consumption = v.consumption;
            const saving = hasBank ? v.saving : 0;
            // The 2-sector identities (docs/economics/models/circular-flow.md):
            // with no leakage at all, Y = C; with the Financial Market on, every
            // rupee households earn is spent or saved, Y = C + S, and firms
            // receive C + I = the same amount, since I = S here. So in both
            // 2-sector cases Factor Payments (Y) is set by the model, not the
            // slider. The slider used to stay live with banks on, so the
            // defaults showed Y = 100 while households spent 90 and saved 30.
            // 3- and 4-sector stay illustrative (they may be out of equilibrium).
            const twoSectorBank = sector === '2' && hasBank;
            const wages = identityHolds ? consumption : twoSectorBank ? consumption + saving : v.wages;
            const investment = hasBank ? saving : 50; // S=I when the Financial Market is modeled; else an illustrative fixed I
            const taxes = has3 ? 35 : 0;
            const g = has3 ? v.g : 0;
            const nx = has4 ? v.nx : 0;
            const exportsVal = Math.max(nx, 0) + 50, imports = Math.max(-nx, 0) + 50;

            // CANONICAL LAYOUT — one fixed ring, never recomputed from which
            // OTHER sectors happen to be active. Every node owns a single,
            // permanent anchor point (a 5-point circular arrangement around
            // the centre of the Households–Firms axis: Households at 9
            // o'clock, Firms at 3 o'clock, Government at 12, Financial
            // Market at roughly 8, Foreign Sector at roughly 4). Toggling a
            // sector only ever adds/removes ITS OWN node+flows from the
            // `nodes`/`flows` objects below — it must never change another
            // node's (x, y), or a node already on screen visibly jumps when
            // an unrelated sector is toggled. That silent jump (Financial
            // Market sliding from bottom-centre to bottom-left the instant
            // Foreign Sector was added) was the exact bug this comment is
            // guarding against — verified by screenshot, not just by reading
            // the code, since a "close enough" hard-coded number is exactly
            // the kind of thing that reads fine and renders wrong.
            // Every label below is drawn through translateChartText (Hindi in
            // Hindi mode, from CHART_I18N_HI['macro-gdp']); English otherwise.
            const L = t => (typeof translateChartText === 'function' ? translateChartText({ id: 'macro-gdp' }, t) : t);
            const hh = { x: 50, y: 195, label: 'Households', icon: '🏠', color: '#6366f1' };
            const firm = { x: 450, y: 195, label: 'Firms', icon: '🏭', color: '#10b981' };
            const gov = { x: 250, y: 26, label: 'Government', icon: '🏛️', color: '#f59e0b' };
            const bank = { x: 130, y: 344, label: 'Financial Market (Banks)', icon: '🏦', color: '#0891b2' };
            const foreign = { x: 370, y: 344, label: 'Foreign Sector', icon: '🌍', color: '#f43f5e' };

            const nodes = { hh, firm };
            if (has3) nodes.gov = gov;
            if (hasBank) nodes.bank = bank;
            if (has4) nodes.foreign = foreign;

            // IMPORTANT geometry note: `bend` offsets a curve sideways from
            // the straight line between its two points, but the "sideways"
            // direction is relative to *that edge's own* direction — which
            // flips when you reverse (from,to). So to make two
            // opposite-direction edges between the same pair of nodes land
            // on opposite visual sides (instead of re-overlapping on the
            // same side), both edges of a pair must use the SAME bend sign,
            // not one positive and one negated — the direction reversal
            // itself supplies the mirroring.
            const flows = [
                // Money flow (inner ring, solid, round particles): payment
                // moving opposite to whatever real thing it's paying for.
                { id: 'flow-cons', from: hh, to: firm, bend: 20, labelOffset: 11, value: consumption, color: '#8b5cf6', kind: 'money', label: 'Consumption Exp. (C)' },
                { id: 'flow-wage', from: firm, to: hh, bend: 20, labelOffset: 11, value: wages, color: '#f59e0b', kind: 'money', label: 'Factor Payments (Wages)' },
                // Real flow (outer ring, dashed, square particles): what
                // actually changes hands, sized to match the payment it
                // corresponds to (factor services ≈ what wages pay for;
                // goods & services ≈ what consumption spending buys).
                { id: 'flow-factors', from: hh, to: firm, bend: 58, labelOffset: 11, value: wages, color: '#6366f1', kind: 'real', label: 'Factor Services' },
                { id: 'flow-goods', from: firm, to: hh, bend: 58, labelOffset: 11, value: consumption, color: '#10b981', kind: 'real', label: 'Goods &amp; Services' }
            ];
            if (hasBank) {
                flows.push(
                    // Saving is a LEAKAGE — Households keep back income
                    // instead of spending it, into the banking system.
                    { id: 'flow-saving', from: hh, to: bank, bend: 16, labelOffset: 11, value: saving, color: bank.color, kind: 'money', label: 'Savings (S) — Leakage' },
                    // Investment is an INJECTION — Banks channel that saved
                    // money out to Firms.
                    { id: 'flow-invest', from: bank, to: firm, bend: 16, labelOffset: 11, value: investment, color: bank.color, kind: 'money', label: 'Investment (I) — Injection' }
                );
            }
            if (has3) {
                flows.push(
                    { id: 'flow-tax', from: hh, to: gov, bend: 16, labelOffset: 11, value: taxes, color: gov.color, kind: 'money', label: 'Taxes (T) — Leakage' },
                    { id: 'flow-gspend', from: gov, to: firm, bend: 16, labelOffset: 11, value: g, color: gov.color, kind: 'money', label: 'Govt Purchases (G) — Injection' }
                );
            }
            if (has4) {
                flows.push(
                    // Export revenue is an INJECTION — the Foreign Sector
                    // pays domestic Firms for what they exported.
                    { id: 'flow-exp', from: foreign, to: firm, bend: 16, labelOffset: 11, value: exportsVal, color: foreign.color, kind: 'money', label: 'Exports (X) — Injection' },
                    // Import spending is a LEAKAGE — domestic Firms pay the
                    // Foreign Sector for what was imported.
                    { id: 'flow-imp', from: firm, to: foreign, bend: 16, labelOffset: 11, value: imports, color: foreign.color, kind: 'money', label: 'Imports (M) — Leakage' }
                );
            }

            const maxValue = Math.max(...flows.map(f => f.value), 1);
            const flowsSVG = flows
                .map(f => flowStreamSVG(
                    f.id,
                    curvedPathD(f.from.x, f.from.y, f.to.x, f.to.y, f.bend),
                    f.color, f.value, maxValue,
                    f.kind === 'real' ? { dashed: true, shape: 'square' } : {}
                ))
                .join('');

            // Each label sits further out along the exact same side as its
            // own arc (same bend sign, larger magnitude) so it reads next
            // to its own wire rather than crossing toward the other one —
            // and breathes at the same speed as that wire's particles, so
            // the label itself feels tied to the flow it names.
            const labelsSVG = flows
                .map(f => {
                    const ratio = Math.max(0, Math.min(1, f.value / maxValue));
                    const duration = Math.max(1.1, 3.4 - 2.1 * ratio);
                    const pos = curveOffsetPoint(f.from.x, f.from.y, f.to.x, f.to.y, f.bend + f.labelOffset);
                    return flowLabelSVG(pos.x, pos.y, L(f.label), f.color, duration);
                })
                .join('');

            const nodesSVG = Object.values(nodes)
                .map(n => `
                    <g>
                        <circle cx="${n.x}" cy="${n.y}" r="26" fill="${n.color}26" stroke="${n.color}" stroke-width="2"></circle>
                        <text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-size="16">${n.icon}</text>
                        <text x="${n.x}" y="${n.y + 17}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e1b3a">${L(n.label)}</text>
                    </g>`)
                .join('');

            const legendSVG = `
                <g font-family="Inter, sans-serif">
                    <line x1="8" y1="9" x2="26" y2="9" stroke="#8b5cf6" stroke-width="2.5"></line>
                    <text x="30" y="12" font-size="8" fill="#4b4470">${L('Money Flow (payments)')}</text>
                    <line x1="8" y1="20" x2="26" y2="20" stroke="#6366f1" stroke-width="2.5" stroke-dasharray="5 4"></line>
                    <text x="30" y="23" font-size="8" fill="#4b4470">${L('Real Flow (factors / goods)')}</text>
                </g>`;

            const sectorLabel = sector === '2' ? '2-Sector' : (sector === '3' ? '3-Sector' : '4-Sector');

            // Two views of ONE flow list. The validated 2D diagram is the
            // default; the 3D view (js/circular-flow-3d.js) is opt-in and is
            // handed the SAME nodes/flows the SVG above was built from, so
            // it cannot show a sector or a direction the model does not have.
            // (It used to be handed the raw control values, read fields that
            // do not exist, and so drew a 2-sector economy whatever was set.)
            const ariaLabel = `${sectorLabel} circular flow of income${hasBank ? ' with the Financial Market' : ''}, showing only the sectors and flows that belong to this model, with the real flow of factor services and goods moving opposite to the money flow of payments and expenditure`;
            const keyOf = n => Object.keys(nodes).find(k => nodes[k] === n);
            const spec3D = {
                ariaLabel,
                nodes: Object.keys(nodes).map(key => ({ key, label: L(nodes[key].label) })),
                flows: flows.map(f => ({ id: f.id, from: keyOf(f.from), to: keyOf(f.to), value: f.value, color: f.color, kind: f.kind, label: `${L(f.label).replace(/&amp;/g, '&')} · ₹${fmt(f.value, 0)}B` }))
            };
            if (!cf3dRender(container, spec3D)) {
                container.innerHTML = `
                    <svg viewBox="0 0 500 390" class="flow-diagram" preserveAspectRatio="xMidYMid meet" role="img"
                         aria-label="${ariaLabel}">
                        ${flowsSVG}
                        ${nodesSVG}
                        ${labelsSVG}
                        ${legendSVG}
                    </svg>${cf3dToggleHTML(cf3dWanted() && !cf3dModule && cf3dLoading)}`;
            }

            // Injections vs Leakages — the actual CBSE-taught rule for
            // whether National Income is rising, falling, or in
            // equilibrium. Undefined (not "zero and balanced") only in the
            // strict 2-Sector/no-Financial-Market baseline, which has
            // neither concept at all.
            //
            // The verdict sentence deliberately carries NO embedded
            // numbers (the numbers already have their own reading rows
            // above it) — READINGS_I18N_HI (js/i18n_hi.js) translates it
            // by exact substring match, which only works on fixed prose.
            const totalInjections = (has3 ? g : 0) + (has4 ? exportsVal : 0) + (hasBank ? investment : 0);
            const totalLeakages = (has3 ? taxes : 0) + (has4 ? imports : 0) + (hasBank ? saving : 0);
            const gap = Math.round((totalInjections - totalLeakages) * 100) / 100;
            let verdict;
            if (identityHolds) {
                verdict = 'This is the strict <b>2-Sector model with no Financial Market</b> — no saving, no Government, no Foreign Sector, so there is no leakage or injection at all. By definition <b>Y = C</b>: households spend every rupee they earn, and firms pay out every rupee they receive.';
            } else if (Math.abs(gap) < 0.01) {
                verdict = 'Total Injections = Total Leakages — the economy is in <b>equilibrium</b>, National Income stays constant.';
            } else if (gap > 0) {
                verdict = 'Total Injections are greater than Total Leakages — a net injection, so National Income tends to <b>RISE</b>.';
            } else {
                verdict = 'Total Leakages are greater than Total Injections — a net leakage, so National Income tends to <b>FALL</b>.';
            }

            const gdpExp = identityHolds ? consumption : consumption + investment + g + nx; // C, or C + I + G + NX once any leakage/injection channel exists
            return {
                metrics: { sector, bank: v.bank || 'no', consumption, wages, saving, investment, g, nx, taxes, exportsVal, imports, totalInjections, totalLeakages, gdpExp },
                readings: `<div class="reading-row"><span>Economy Model</span><b>${sectorLabel}${hasBank ? ' + Financial Market' : ''}</b></div>
                           <div class="reading-row"><span>Consumption Expenditure (C)</span><b>₹${consumption}B</b></div>
                           <div class="reading-row"><span>Factor Payments (Wages etc.)</span><b>₹${wages}B</b></div>
                           ${identityHolds ? `<div class="reading-row insight-row">Wages is forced equal to Consumption here — that's what "Y = C" means with no leakage channel open yet.</div>` : ''}
                           ${twoSectorBank ? `<div class="reading-row insight-row">Factor Payments are set to Consumption + Savings here — households spend or save every rupee they earn (Y = C + S), and firms get back C + I, the same amount, because I = S.</div>` : ''}
                           ${hasBank ? `<div class="reading-row"><span>Savings (S) — Leakage</span><b>₹${saving}B</b></div>
                           <div class="reading-row"><span>Investment (I) — Injection</span><b>₹${investment}B</b></div>` : ''}
                           ${has3 ? `<div class="reading-row"><span>Taxes (T) — Leakage</span><b>₹${taxes}B</b></div>
                           <div class="reading-row"><span>Govt Spending (G) — Injection</span><b>₹${g}B</b></div>` : ''}
                           ${has4 ? `<div class="reading-row"><span>Exports (X) — Injection</span><b>₹${fmt(exportsVal, 0)}B</b></div>
                           <div class="reading-row"><span>Imports (M) — Leakage</span><b>₹${fmt(imports, 0)}B</b></div>` : ''}
                           ${!identityHolds ? `<div class="reading-row"><span>Total Injections</span><b>₹${fmt(totalInjections, 0)}B</b></div>
                           <div class="reading-row"><span>Total Leakages</span><b>₹${fmt(totalLeakages, 0)}B</b></div>` : ''}
                           <div class="reading-row insight-row">💡 ${verdict}</div>
                           <div class="reading-row insight-row">Notice the <b>real flow</b> (dashed, square) always moves opposite to the <b>money flow</b> (solid, round) it pays for — Factor Services flow to Firms while Factor Payments flow back to Households, and Goods &amp; Services flow to Households while Consumption Expenditure flows back to Firms.</div>`
            };
        },
        // Teaching & Learning Toolkit — see docs/economics/models/circular-flow.md
        // and docs/economics/pedagogy/README.md. Mode-agnostic (renderTLM() is wired
        // at the shared renderSim() level), so this attaches to a customRender sim
        // with zero engine changes, same as any simulator/graphlab sim.
        tlm: {
            keyIdea: 'Every flow is either a LEAKAGE (money OUT of Households/Firms: Taxes, Imports, Savings) or an INJECTION (money IN: Govt Spending, Exports, Investment). Injections vs Leakages decides whether National Income rises, falls, or holds steady.',
            commonMistakes: [
                'Assuming Government Spending always equals Taxes (a "balanced budget") — they are independent in this model; a real economy can run either a surplus or a deficit, and that gap is exactly what drives national income up or down.',
                'Getting Exports/Imports direction backwards — Export revenue is paid BY the Foreign Sector INTO domestic Firms (an injection); Import spending is paid BY domestic Firms OUT to the Foreign Sector (a leakage). The physical goods move the opposite way from the money in both cases — it is the money direction that decides injection vs leakage.',
                'Thinking Savings and Investment being equal (S=I) here means they are ALWAYS equal in every model — this lab keeps them equal by construction to teach the accounting identity; the separate Multiplier lab is where planned Investment and planned Saving are allowed to diverge.'
            ],
            examTip: 'When asked to classify a flow, ask one question: does this take money OUT of the Households/Firms loop, or bring NEW money IN? Taxes/Imports/Savings always take money out (leakages). Govt Spending/Exports/Investment always bring money in (injections). Do not classify by which sector is involved — Investment and Savings both involve the Financial Market, but one is a leakage and the other an injection.',
            thinkQuestion: 'A country cuts taxes AND increases government spending in the same budget. Using the Injections-vs-Leakages rule, what happens to National Income — and does the direction depend on the SIZE of the tax cut relative to the spending increase, or does it happen regardless?',
            activity: {
                title: 'Find the Budget',
                instructions: 'Find one real news report about a national government\'s budget (India\'s Union Budget is the obvious choice) that mentions whether it is a surplus, deficit, or balanced budget. Using this lab\'s rule, say whether that alone (ignoring trade and savings) would tend to push national income up, down, or keep it steady.'
            },
            exitTicket: 'In one sentence: why is Investment classified as an injection while Saving is classified as a leakage, even though both happen through the same Financial Market?',
            teacherExplain: 'Build the diagram up live, one sector at a time: start at 2-Sector with the Financial Market off (Y=C, no leakage/injection at all), then turn the Financial Market on and ask the class to predict whether Total Injections and Total Leakages will be equal (they will, always, in this lab — S=I by construction) — then add Government and deliberately set G far from T, and ask the class to predict the direction of change BEFORE revealing the verdict.',
            quickCheck: {
                question: 'In the 4-Sector model, a country\'s exports fall sharply due to a global recession, while nothing else changes. What happens to Total Injections, and what does the model predict for National Income?',
                options: [
                    'Total Injections fall; National Income tends to fall',
                    'Total Injections fall; National Income tends to rise',
                    'Total Leakages fall; National Income tends to rise',
                    'Nothing changes, since exports are a real flow, not a money flow'
                ],
                correctIndex: 0,
                explain: 'Exports are an injection (Foreign Sector pays domestic Firms). A fall in exports directly reduces Total Injections. With Total Leakages unchanged, Injections now fall further below (or fail to match) Leakages, so National Income tends to fall.'
            }
        },
        practice: [
            { prompt: 'Set Economy Model to "2-Sector" with Financial Market OFF. How many nodes does the diagram show, and how many flows?', hint: 'Exactly 2 nodes (Households, Firms) and 4 flows: Factor Services + Goods & Services (real), Factor Payments + Consumption Expenditure (money) — no Government, no Banks, no Foreign Sector.' },
            { prompt: 'Now switch the Financial Market ON (still 2-Sector). Which new node appears, and which of its two flows is the leakage?', hint: 'The Financial Market (Banks) node appears. Savings (Households→Banks) is the leakage — income withdrawn from spending. Investment (Banks→Firms) is the injection — that same money re-enters as spending on capital goods.' },
            { prompt: 'Switch to "3-Sector". Which new node appears, and which of its two flows is the injection?', hint: 'Government appears. Govt Spending (Government→Households) is the injection — new money entering the flow. Taxes (Households→Government) is the leakage — money withdrawn from it.' },
            { prompt: 'Switch to "4-Sector" and make Net Exports negative. Which flow (Exports or Imports) is now bigger, and is that a net injection or a net leakage on the Foreign Sector leg?', hint: 'Negative Net Exports means Imports > Exports — a net leakage: more money is flowing OUT to the Foreign Sector (Imports, Firms→Foreign) than is flowing IN (Exports, Foreign→Firms).' }
        ],
        challenge: {
            prompt: 'End on the 4-Sector model with the Financial Market ON and Net Exports negative — this only works if you correctly read Imports AND Saving as leakages, and Exports AND Investment as injections.',
            check(state) { return state.sector === '4' && state.bank === 'yes' && state.nx < 0; }
        }
    },
    {
        id: 'macro-multiplier',
        // The hand-drawn "Picture story" of the multiplier rounds:
        // explainers/multiplier-rounds.html (same ΔI = 20 and MPC 0.8 / 0.6;
        // tools/test-explainers.js checks its numbers against compute()).
        explainer: 'multiplier-rounds',
        metricLabels: { k: 'Spending Multiplier (k)', kt: 'Tax Multiplier (kt)', Y0: 'Old Equilibrium Income', Y1: 'New Equilibrium Income', dySpending: 'ΔY from Spending', dyTax: 'ΔY from Tax' },
        // Already plots AE-before and AE-after as two explicit, named
        // curves — that IS its before/after, authored as economics rather
        // than as a transition artefact. Adding a third dotted "previous"
        // line on top would confuse which comparison is the lesson.
        autoGhost: false,
        // Opts this sim into js/ai-tutor.js's side-panel "Multiplier Coach"
        // (state-aware chat with bidirectional slider control, a dynamic
        // real-world scenario line, and adaptive quiz/mission generation —
        // all rule-based templates over this sim's own compute(), never an
        // independent claim about the economics; see js/ai-tutor.js's header
        // for why this project can't call a real LLM from the browser).
        aiTutor: {
            scenarios: {
                di: {
                    up: (v, hi) => hi
                        ? `निजी निवेश में ₹${v}B की उछाल — जैसे फ़र्में नई फ़ैक्ट्रियाँ या गोदाम बना रही हों — तुरंत मज़दूरी चुकाती है और सामग्री खरीदती है। चूँकि एक व्यक्ति का व्यय दूसरे की आय है, यह ₹${v}B कई और दौर तक अर्थव्यवस्था में घूमता रहता है।`
                        : `A ₹${v}B jump in private investment — say, firms building new factories or warehouses — pays wages and buys materials immediately. Because one person's spending is another's income, that ₹${v}B recycles through the economy for several more rounds before fading out.`,
                    down: (v, hi) => hi
                        ? `फ़र्मों द्वारा नियोजित निवेश में ₹${v}B की कटौती (मंदी की आशंका, या महँगा ऋण) उस व्यय को तुरंत हटा देती है, और आय के वे दौर भी साथ ही गायब हो जाते हैं।`
                        : `Firms cutting planned investment by ₹${v}B (a recession scare, or costlier credit) removes that spending immediately, and each round of income it used to generate disappears with it.`
                },
                dg: {
                    up: (v, hi) => hi
                        ? `₹${v}B का सरकारी धक्का — जैसे राजमार्ग या अस्पताल निर्माण — बिल्कुल निजी निवेश की तरह सीधे अर्थव्यवस्था में व्यय डालता है, और उसी तरह गुणित होता है।`
                        : `A ₹${v}B government push — think highway or hospital construction — injects spending directly into the economy exactly like private investment does, and it multiplies the same way.`,
                    down: (v, hi) => hi
                        ? `सरकारी व्यय में ₹${v}B की कटौती (मितव्ययिता बजट) उतना ही प्रत्यक्ष इंजेक्शन वापस ले लेती है, जिससे व्यय के वे दौर सिकुड़ जाते हैं।`
                        : `A ₹${v}B cut in government spending (an austerity budget) withdraws that much direct injection, shrinking the rounds of spending it used to trigger.`
                },
                dt: {
                    up: (v, hi) => hi
                        ? `करों में ₹${v}B की वृद्धि परिवारों की प्रयोज्य आय उतनी ही घटा देती है, जिससे उपभोग अप्रत्यक्ष रूप से घटता है — यह बराबर के व्यय-कटौती से छोटा असर है, क्योंकि उसमें से केवल MPC-हिस्सा ही खर्च होना था।`
                        : `Raising taxes by ₹${v}B leaves households with that much less disposable income, so consumption falls only indirectly — a smaller effect than an equal spending cut, since only the MPC-share of it would have been spent anyway.`,
                    down: (v, hi) => hi
                        ? `करों में ₹${Math.abs(v)}B की कटौती परिवारों की जेब में सीधे पैसा डालती है, पर उसका केवल एक हिस्सा (MPC) ही खर्च होता है — बाकी बचाया जाता है — यही कारण है कि कर गुणक व्यय गुणक से छोटा है।`
                        : `Cutting taxes by ₹${Math.abs(v)}B puts money directly in households' pockets, but only a fraction (the MPC) actually gets spent — the rest is saved — which is exactly why the tax multiplier is smaller than the spending multiplier.`
                },
                mpc: {
                    up: (v, hi) => hi
                        ? `परिवार अब हर अतिरिक्त रुपये का ${Math.round(v * 100)}% खर्च कर रहे हैं, बचाने के बजाय। हर व्यय-दौर अधिक पूरी तरह घूमता है, इसलिए अब इस अर्थव्यवस्था में कोई भी इंजेक्शन आय में एक बड़ा अंतिम बदलाव लाता है।`
                        : `Households now spend ${Math.round(v * 100)}% of every extra rupee they earn instead of saving it. Each spending round recycles more fully, so any injection into this economy now produces a bigger final change in income.`,
                    down: (v, hi) => hi
                        ? `परिवार अब अधिक बचत कर रहे हैं — हर अतिरिक्त रुपये का केवल ${Math.round(v * 100)}% खर्च हो रहा है। हर व्यय-दौर जल्दी बुझ जाता है, इसलिए वही इंजेक्शन अब आय में छोटा अंतिम बदलाव लाता है — गुणक स्वयं सिकुड़ गया है।`
                        : `Households are now saving more — spending only ${Math.round(v * 100)}% of each extra rupee. Each round of spending fades out faster, so the SAME injection produces a smaller final change in income — the multiplier itself has shrunk.`
                }
            },
            missions: [
                {
                    id: 'close-gap-300', xp: 50,
                    prompt: 'Using ΔI or ΔG alone (not both together), push the New Equilibrium Income to at least ₹300B.',
                    hiPrompt: 'केवल ΔI या ΔG का उपयोग करके (दोनों एक साथ नहीं), नई संतुलन आय को कम से कम ₹300B तक पहुँचाएँ।',
                    check(state, metrics) { return !!metrics && metrics.Y1 >= 300 && !(state.di > 0 && state.dg > 0); }
                },
                {
                    id: 'tax-cut-boost', xp: 40,
                    prompt: 'Cut taxes (ΔT negative) enough to raise income by at least ₹50B from tax alone.',
                    hiPrompt: 'करों में इतनी कटौती करें (ΔT ऋणात्मक) कि केवल कर से आय कम से कम ₹50B बढ़े।',
                    check(state, metrics) { return !!metrics && metrics.dyTax >= 50; }
                },
                {
                    id: 'high-mpc-multiplier', xp: 30,
                    prompt: 'Push MPC high enough that the multiplier k is at least 5.',
                    hiPrompt: 'MPC को इतना बढ़ाएँ कि गुणक k कम से कम 5 हो जाए।',
                    check(state, metrics) { return !!metrics && metrics.k >= 5; }
                }
            ]
        },
        module: 'macro',
        title: 'The Multiplier Effect: Investment, Government Spending & Tax',
        desc: 'The named Investment Multiplier, plus Government Spending and Tax multipliers as extra contrast.',
        class: 'XII', part: 'A', unit: 3, unitTitle: 'Determination of Income and Employment', topicLabel: 'Investment Multiplier',
        syllabusIds: ['XII-A-U3-MULTIPLIER', 'XII-A-U3-EQUILIBRIUM'],
        mode: 'simulator',
        enrichment: false,
        enrichmentNote: 'The Government Spending and Tax multipliers extend beyond the single "Investment Multiplier" topic named in the 2026–27 Unit 3 list; they are standard NCERT content (Ch. on Determination of Income) and are kept because they make the Investment Multiplier itself easier to understand by contrast, not counted as separate core coverage.',
        concept: '<p>The chart\'s "Old Equilibrium" and "New Equilibrium" markers are exactly the syllabus\'s <b>short-run equilibrium output</b> — the income level where Aggregate Expenditure equals income (AE = Y, the point where the AE line crosses the 45° line). Because one person\'s spending is another person\'s income, an injection of spending triggers successive rounds of further spending, moving that equilibrium. NCERT\'s named <b>Investment Multiplier</b> captures this: k = 1/(1−MPC). This lab also shows the Government Spending Multiplier (identical in size to the investment multiplier, since both are direct injections) and the Tax Multiplier (smaller, opposite-signed, since a tax cut only raises spending indirectly through disposable income) as contrast.</p>',
        formulas: ['Investment Multiplier: k = 1 / (1 − MPC)', 'Tax Multiplier (contrast): kt = −MPC / (1 − MPC)', 'ΔY = k×(ΔI + ΔG) + kt×ΔT'],
        controls: [
            { id: 'mpc', label: 'Marginal Propensity to Consume', min: 0.1, max: 0.9, step: 0.05, value: 0.6, unit: '' },
            { id: 'di', label: 'Additional Investment (ΔI)', min: 0, max: 60, step: 5, value: 20, unit: '₹B' },
            { id: 'dg', label: 'Additional Govt. Spending (ΔG)', min: 0, max: 60, step: 5, value: 0, unit: '₹B' },
            { id: 'dt', label: 'Tax Change (ΔT, + = increase)', min: -60, max: 60, step: 5, value: 0, unit: '₹B' }
        ],
        compute(v) {
            const a = 50, I0 = 50, c = v.mpc, dI = v.di, dG = v.dg, dT = v.dt;
            const k = 1 / (1 - c);
            const kt = -c / (1 - c);
            const autonomous1 = I0;
            const autonomous2 = I0 + dI + dG - c * dT;
            const Y0 = (a + autonomous1) / (1 - c);
            const Y1 = (a + autonomous2) / (1 - c);
            // The axes grow with the equilibria. They were fixed at 0–400, so
            // from MPC = 0.75 (with the default ΔI) the New Equilibrium — and
            // from 0.8 both markers — sat off the chart, exactly at the MPC
            // values the practice prompts and the "k ≥ 5" mission ask for.
            const top = Math.max(400, Math.ceil(Math.max(Y0, Y1) * 1.15 / 100) * 100);
            const ys = range(41).map(i => i * top / 40);
            const ae0 = ys.map(y => a + c * y + autonomous1);
            const ae1 = ys.map(y => a + c * y + autonomous2);
            const dySpending = k * (dI + dG), dyTax = kt * dT;
            // Multiplier rounds, NCERT style. Round 1 is the first change in
            // spending, ΔA = ΔI + ΔG − MPC×ΔT (a tax change reaches spending
            // only through consumption). Each later round is MPC times the one
            // before — the rest of that round's income is saved. Summed over
            // all rounds: ΔY = k×ΔA. (No ΔC/ΔS columns on purpose: with a tax
            // change, part of ΔC and ΔS happens before round 1, so column
            // totals would not equal the change in C or S.)
            const dA = autonomous2 - autonomous1;
            const rounds = range(5).map(i => dA * Math.pow(c, i));
            let soFar = 0;
            const roundRows = rounds.map((dy, i) => {
                soFar += dy;
                return `<div class="reading-row"><span>Round ${i + 1}</span><b>ΔY ₹${fmt(dy, 1)}B · total so far ₹${fmt(soFar, 1)}B</b></div>`;
            }).join('');
            return {
                traces: [
                    { x: ys, y: ys, mode: 'lines', name: '45° Line (Y=AE)', line: { color: '#9ca3af', dash: 'dot', width: 2 } },
                    { x: ys, y: ae0, mode: 'lines', name: 'AE (before)', line: { color: '#2563eb', width: 3 } },
                    { x: ys, y: ae1, mode: 'lines', name: 'AE (after)', line: { color: '#10b981', width: 3 } },
                    { x: [Y0], y: [Y0], mode: 'markers', name: 'Old Equilibrium', marker: { color: '#f59e0b', size: 9 } },
                    { x: [Y1], y: [Y1], mode: 'markers', name: 'New Equilibrium', marker: { color: '#ef4444', size: 9 } }
                ],
                layout: { xaxis: { title: 'National Income (Y)', range: [0, top] }, yaxis: { title: 'Aggregate Expenditure (AE)', range: [0, top] } },
                metrics: { k, kt, dySpending, dyTax, Y0, Y1, rounds },
                readings: `<div class="reading-row"><span>Investment Multiplier (k)</span><b>${fmt(k)}</b></div>
                           <div class="reading-row"><span>Tax Multiplier (kt, contrast)</span><b>${fmt(kt)}</b></div>
                           <div class="reading-row"><span>ΔY from Spending (I+G)</span><b>₹${fmt(dySpending)}B</b></div>
                           <div class="reading-row"><span>ΔY from Tax</span><b>₹${fmt(dyTax)}B</b></div>
                           <div class="reading-row"><span>Old Equilibrium Y</span><b>₹${fmt(Y0)}B</b></div>
                           <div class="reading-row"><span>New Equilibrium Y</span><b>₹${fmt(Y1)}B</b></div>
                           ${Math.abs(dA) < 1e-9
                               ? '<div class="reading-row"><span>Multiplier rounds</span><b>No change in spending, so no rounds</b></div>'
                               : `<div class="reading-row"><span>Multiplier rounds — Round 1 = ΔI + ΔG − MPC×ΔT</span><b>₹${fmt(dA, 1)}B</b></div>
                           ${roundRows}
                           <div class="reading-row"><span>All rounds (ΔY = k × ΔA)</span><b>₹${fmt(k * dA, 1)}B</b></div>
                           <div class="reading-row insight-row">🔁 Each round is MPC × the round before: of every extra rupee of income, ${fmt(c * 100, 0)} paise is spent (and becomes someone's income in the next round) and ${fmt((1 - c) * 100, 0)} paise is saved.</div>`}
                           <div class="reading-row insight-row">💡 A higher MPC means each round of spending recycles further — a bigger multiplier. The tax multiplier is always smaller in magnitude than the spending multiplier (by exactly one unit: k − |kt| = 1), because a tax change only affects spending indirectly through disposable income.</div>`
            };
        },
        practice: [
            { prompt: 'Set MPC to 0.9, then 0.1, keeping ΔI = 20. How much does k change?', hint: 'k = 1/(1−MPC): at MPC=0.9, k=10; at MPC=0.1, k≈1.11 — a much smaller multiplier when people save more of each extra rupee.' },
            { prompt: 'Verify k − |kt| = 1 at any MPC.', hint: 'k=1/(1−c) and kt=−c/(1−c), so k−|kt| = (1−c)/(1−c) = 1 always — check the readings panel at any MPC.' }
        ],
        challenge: {
            prompt: 'Using only ΔI (keep ΔG = 0, ΔT = 0), reach a New Equilibrium Y of at least ₹300B.',
            check(state, metrics) { return state.dg === 0 && state.dt === 0 && metrics && metrics.Y1 >= 300; }
        }
    },
    {
        id: 'stats-correlation',
        module: 'stats',
        title: 'Correlation: Scatter, Karl Pearson & Spearman\'s Rank',
        desc: 'Enter your own paired data and see Karl Pearson\'s r and Spearman\'s Rank correlation computed live — table, scatter and interpretation together.',
        class: 'XI', part: 'A', unit: 3, unitTitle: 'Statistical Tools and Interpretation', topicLabel: "Correlation — Karl Pearson's & Spearman's Rank",
        syllabusIds: ['XI-A-U3-CORRELATION'],
        mode: 'datalab',
        concept: '<p>Correlation measures the strength and direction of the relationship between two variables. <b>Karl Pearson\'s coefficient (r)</b> uses the raw values; <b>Spearman\'s Rank Correlation</b> uses only each value\'s <i>rank</i> — useful when data is ordinal or when you want a quick, outlier-resistant measure. Edit the Study Hours / Test Score table below (or switch to your own numbers entirely) and both coefficients recompute live, with ranks and rank-differences shown so you can see exactly how Spearman\'s formula uses them.</p>',
        formulas: ['Karl Pearson\'s r = Σ(x−x̄)(y−ȳ) / √[Σ(x−x̄)² · Σ(y−ȳ)²]', "Spearman's Rank r = 1 − [6Σd² / n(n²−1)], d = rank(x) − rank(y)", 'Repeated ranks: equal values share the average rank, and Σd² gets + (m³ − m)/12 for each group of m equal values', '−1 ≤ r ≤ +1'],
        dataLab: {
            columns: [
                { id: 'x', label: 'Study Hours / Week', type: 'number', step: 0.5, min: 0, max: 40, default: 5 },
                { id: 'y', label: 'Test Score (%)', type: 'number', step: 1, min: 0, max: 100, default: 50 }
            ],
            minRows: 4,
            maxRows: 15,
            addRowDefault: { x: 5, y: 60 },
            defaultRows: [
                { x: 2, y: 45 }, { x: 4, y: 52 }, { x: 5, y: 58 }, { x: 6, y: 62 },
                { x: 7, y: 68 }, { x: 8, y: 74 }, { x: 9, y: 80 }, { x: 10, y: 88 }
            ],
            calculate(rows) {
                const n = rows.length;
                const xs = rows.map(r => r.x), ys = rows.map(r => r.y);
                const xbar = xs.reduce((s, x) => s + x, 0) / n;
                const ybar = ys.reduce((s, y) => s + y, 0) / n;
                let num = 0, dx2 = 0, dy2 = 0;
                for (let i = 0; i < n; i++) {
                    num += (xs[i] - xbar) * (ys[i] - ybar);
                    dx2 += (xs[i] - xbar) ** 2;
                    dy2 += (ys[i] - ybar) ** 2;
                }
                const denom = Math.sqrt(dx2 * dy2);
                // r is undefined when either variable never varies (denominator 0): it is
                // reported as "not defined", never as a fake 0 ("no correlation").
                const rDefined = denom > 0;
                const pearsonR = rDefined ? num / denom : 0;

                // Spearman: average ("mid") rank for ties, per NCERT's
                // repeated-ranks treatment.
                function ranksOf(vals) {
                    const idx = vals.map((v, i) => i).sort((a, b) => vals[a] - vals[b]);
                    const ranks = new Array(vals.length);
                    let i = 0;
                    while (i < idx.length) {
                        let j = i;
                        while (j + 1 < idx.length && vals[idx[j + 1]] === vals[idx[i]]) j++;
                        const avgRank = (i + j) / 2 + 1;
                        for (let k = i; k <= j; k++) ranks[idx[k]] = avgRank;
                        i = j + 1;
                    }
                    return ranks;
                }
                const rx = ranksOf(xs), ry = ranksOf(ys);
                const d2sum = rx.reduce((s, r, i) => s + (r - ry[i]) ** 2, 0);
                // NCERT's repeated-ranks formula: for every group of m equal
                // values (in x or in y) add the correction (m³ − m)/12 to Σd².
                const tieCorrection = vals => {
                    const counts = new Map();
                    vals.forEach(v => counts.set(v, (counts.get(v) || 0) + 1));
                    return [...counts.values()].reduce((s, m) => s + (m ** 3 - m) / 12, 0);
                };
                const cf = tieCorrection(xs) + tieCorrection(ys);
                const spearmanR = n > 1 ? Math.max(-1, Math.min(1, 1 - (6 * (d2sum + cf)) / (n * (n * n - 1)))) : 0;
                const hasTies = new Set(xs).size < n || new Set(ys).size < n;

                // r that rounds to 0.00 has no direction, and ±1.00 is "perfect".
                const verdict = r => Math.abs(r) < 0.005 ? 'No linear'
                    : `${Math.abs(r) > 0.995 ? 'Perfect' : Math.abs(r) > 0.7 ? 'Strong' : Math.abs(r) > 0.3 ? 'Moderate' : 'Weak'} ${r > 0 ? 'Positive' : 'Negative'}`;
                // The working an exam answer shows, one line per pair.
                const r2 = v => String(+v.toFixed(2));
                const working = [
                    { label: 'Means (x̄, ȳ)', value: `${r2(xbar)}, ${r2(ybar)}` },
                    { label: 'Pearson: Σ(x−x̄)(y−ȳ)', value: r2(num) },
                    { label: 'Pearson: Σ(x−x̄)², Σ(y−ȳ)²', value: `${r2(dx2)}, ${r2(dy2)}` },
                    { label: 'Spearman: Σd²', value: r2(d2sum) },
                    { label: 'Spearman: correction for repeated ranks', value: r2(cf) }
                ].concat(xs.map((x, i) => ({
                    label: `Pair ${i + 1}: (${x}, ${ys[i]})`,
                    value: `x−x̄ = ${r2(x - xbar)}, y−ȳ = ${r2(ys[i] - ybar)}, Rx = ${r2(rx[i])}, Ry = ${r2(ry[i])}, d² = ${r2((rx[i] - ry[i]) ** 2)}`
                })));

                // A scatter plot alone leaves "strong/moderate/weak" and
                // "positive/negative" as claims the student has to take on
                // trust from a coefficient. The least-squares line makes the
                // linear association Pearson's r actually measures a visible
                // line through the same points, the same way macro-propensity
                // already fits a line through its (Y, C) scatter.
                const slope = dx2 === 0 ? 0 : num / dx2;
                const intercept = ybar - slope * xbar;
                const xMin = Math.min(...xs), xMax = Math.max(...xs);

                return {
                    traces: [
                        { x: xs, y: ys, mode: 'markers', name: 'Data', marker: { color: '#2563eb', size: 9 } },
                        { x: [xMin, xMax], y: [intercept + slope * xMin, intercept + slope * xMax], mode: 'lines', name: `Best-fit line (r = ${fmt(pearsonR)})`, line: { color: '#f59e0b', width: 2, dash: 'dash' } }
                    ],
                    layout: { xaxis: { title: 'Study Hours / Week' }, yaxis: { title: 'Test Score (%)' } },
                    stats: [
                        { label: 'n (data points)', value: n },
                        { label: "Karl Pearson's r", value: rDefined ? fmt(pearsonR) : 'not defined' },
                        { label: "Spearman's Rank r", value: rDefined ? fmt(spearmanR) + (hasTies ? ' (ties averaged)' : '') : 'not defined' }
                    ].concat(working),
                    metrics: { pearsonR, spearmanR, n, slope, intercept, rDefined },
                    interpretation: !rDefined
                        ? 'Correlation is not defined here: one of the two columns has the same value in every row, so there is no variation to measure. Change at least one value.'
                        : `${verdict(pearsonR)} correlation (Pearson r = ${fmt(pearsonR)}). Spearman's rank r (${fmt(spearmanR)}${Math.abs(pearsonR - spearmanR) < 0.1 ? ') is close to it — the rank order and the raw values tell the same story. ' : ') differs noticeably from it — an outlier or a non-linear pattern is affecting one measure more than the other. '}Correlation never proves that one variable causes the other.`
                };
            }
        },
        practice: [
            { prompt: 'Change one Test Score to an outlier (e.g. row 1 → 95) while keeping Study Hours low. What happens to Pearson\'s r vs Spearman\'s r?', hint: "Pearson's r is sensitive to the outlier's exact distance; Spearman's r only cares about its rank, so it often moves less." },
            { prompt: 'Make two rows share the exact same Study Hours value. Watch how Spearman handles the tie.', hint: 'The tied values share the average rank (e.g. two values in 3rd and 4th place both get 3.5), and NCERT adds a correction (m³ − m)/12 to Σd² for each group of m equal values — here (2³ − 2)/12 = 0.5.' },
            { prompt: 'Property of r: add 10 to every Test Score. Does Pearson\'s r change?', hint: 'No. r does not depend on the origin or the scale of measurement: adding the same number to every value, or multiplying by a positive number, leaves it unchanged. The deviations x−x̄ and y−ȳ show why.' },
            { prompt: 'Check the app in Google Sheets or Excel: press ⬇ Download CSV and open the file (Study Hours in column A, Test Score in column B). Which formula gives Karl Pearson\'s r?', hint: '=CORREL(A:A, B:B) — it should match Pearson\'s r in Live Readings. For Spearman\'s rank r, put the ranks in C and D (=RANK.AVG(A2, A:A, 1) and =RANK.AVG(B2, B:B, 1)), d² in E (=(C2-D2)^2), fill down, then =1-6*SUM(E:E)/(COUNT(A:A)^3-COUNT(A:A)). If some values repeat, add (m³ − m)/12 for each group of m equal values to SUM(E:E), as the app does.' }
        ],
        challenge: {
            prompt: 'Edit the table so that Karl Pearson\'s r comes out negative (Study Hours and Test Score move in opposite directions).',
            check(state, metrics) { return metrics && metrics.pearsonR < -0.1; }
        }
    },
    {
        id: 'india-poverty',
        module: 'india',
        title: 'Poverty & Inequality',
        desc: 'Analyze income distribution and poverty lines using the Lorenz curve.',
        class: 'XII', part: 'B', unit: 7, unitTitle: 'Current Challenges facing Indian Economy', topicLabel: 'Poverty & Income Inequality',
        syllabusIds: [],
        mode: 'simulator',
        enrichment: true,
        enrichmentNote: "Poverty is well-established NCERT Indian Economic Development content, but the supplied 2026–27 taxonomy's Unit 7 (Current Challenges facing Indian Economy) names only Human Capital Formation, Rural Development, Employment and Sustainable Economic Development as topics — Poverty is not listed as a standalone Unit 7 topic in that document. Retained here as enrichment (and moved from the old, incorrect Class XI tag to Class XII, since Indian Economic Development itself is a Class XII part in 2026–27), not counted toward core Unit 7 coverage until confirmed against the official CBSE circular.",
        concept: '<p>NCERT\'s core method for identifying the poor is the <b>poverty line</b> — a calorie-based minimum consumption expenditure (historically ~2400 kcal/day rural, ~2100 kcal/day urban) converted into a rupee cutoff; anyone below it is counted as <b>absolutely poor</b>. Beyond that headline number, economists also study <b>income inequality</b> — how unevenly income is distributed even among the non-poor — using the Lorenz curve and Gini coefficient (standard statistical tools, used here to extend the poverty-line discussion). The Lorenz curve plots the cumulative share of income received against the cumulative share of the population; the further it bows away from the diagonal "line of equality", the greater the inequality.</p>',
        formulas: ['Lorenz Curve: L(p) = p^k', 'Gini Coefficient ≈ (k−1) / (k+1)', 'Headcount Ratio = % of population below the Poverty Line', 'Gini = 0 → perfect equality; Gini = 1 → perfect inequality'],
        controls: [
            { id: 'e', label: 'Inequality Parameter', min: 0, max: 5, step: 0.25, value: 1.5, unit: '' },
            { id: 'povLine', label: 'Poverty Line (₹/month)', min: 1000, max: 12000, step: 500, value: 3000, unit: '' }
        ],
        compute(v) {
            const k = 1 + v.e;
            const meanIncome = 15000; // illustrative reference average, not an official statistic
            const ps = range(21).map(i => i * 0.05);
            const Ls = ps.map(p => Math.pow(p, k));
            const gini = (k - 1) / (k + 1);

            // Headcount ratio derived from the same Lorenz curve: income at
            // percentile p is proportional to dL/dp = k·p^(k−1), so solving
            // that for the poverty-line income gives the population share
            // below it — an honest (if simplified/illustrative) link
            // between this lab's inequality model and the actual NCERT
            // headcount-ratio method, not two disconnected numbers.
            let headcount;
            if (Math.abs(k - 1) < 0.01) {
                headcount = v.povLine >= meanIncome ? 100 : 0;
            } else {
                const base = v.povLine / (meanIncome * k);
                const pStar = base <= 0 ? 0 : Math.pow(base, 1 / (k - 1));
                headcount = Math.max(0, Math.min(100, pStar * 100));
            }

            return {
                traces: [
                    { x: ps, y: ps, mode: 'lines', name: 'Line of Equality', line: { color: '#9ca3af', dash: 'dot' } },
                    // The Gini coefficient IS (approximately) twice the area
                    // between these two curves — shading that area, instead of
                    // leaving the student to relate a number in the readings
                    // panel to two unfilled lines, makes the actual definition
                    // of the statistic visible on the chart itself.
                    { x: ps, y: Ls, mode: 'lines', name: 'Lorenz Curve (Area of Inequality shaded)', line: { color: '#ef4444', width: 3 }, fill: 'tonexty', fillcolor: 'rgba(239, 68, 68, 0.15)' },
                    { x: [headcount / 100, headcount / 100], y: [0, 1], mode: 'lines', name: 'Headcount Cutoff', line: { color: '#f59e0b', dash: 'dash', width: 2 } }
                ],
                layout: { xaxis: { title: 'Cumulative % of Population' }, yaxis: { title: 'Cumulative % of Income' } },
                metrics: { gini, headcount },
                readings: `<div class="reading-row"><span>Approx. Gini Coefficient</span><b>${fmt(gini)}</b></div>
                           <div class="reading-row"><span>Interpretation</span><b>${gini < 0.3 ? 'Relatively Equal' : gini < 0.5 ? 'Moderate Inequality' : 'High Inequality'}</b></div>
                           <div class="reading-row"><span>Headcount Ratio (illustrative)</span><b>${fmt(headcount, 1)}%</b></div>
                           <div class="reading-row insight-row">💡 The amber dashed line marks the population share below your Poverty Line — that percentage is exactly what NCERT calls the <b>headcount ratio</b>. Raise the Poverty Line and more people fall below it; raise inequality and, for the same line, a larger low-income group forms.</div>`
            };
        },
        practice: [
            { prompt: 'Keep the Poverty Line fixed and raise the Inequality Parameter. What happens to the Headcount Ratio?', hint: 'More inequality (higher Gini) concentrates income at the top, pushing more people under a fixed poverty line — headcount rises.' }
        ],
        challenge: {
            prompt: 'Find a Poverty Line / Inequality combination that gives a Headcount Ratio between 40% and 60%.',
            check(state, metrics) { return metrics && metrics.headcount >= 40 && metrics.headcount <= 60; }
        }
    }
];
