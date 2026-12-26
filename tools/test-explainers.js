// ══════════════════════════════════════════════════════════════
// Explainer "Picture story" pages (explainers/*.html, built from
// tools/explainers/sheets/ by tools/explainers/build.js, our own code).
//
// The pages are committed, so this needs no browser. It checks:
//   • every sheet source has its built page (and no page is left without one),
//     and each page is exactly what build.js makes from the current sources;
//   • each page has a real title, the credit line and the way back to the app,
//     and carries no third-party generator, licence or font;
//   • each page is self-contained (no external scripts, styles, fonts or
//     images), so it works offline from the service worker cache;
//   • the economics: the sheet's own model, run in a VM, agrees with the
//     simulator it explains (multiplier-rounds ↔ macro-multiplier,
//     money-creation ↔ macro-money-creation, circular-flow ↔ macro-gdp,
//     national-income ↔ macro-national-income-methods).
// ══════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'tools', 'explainers', 'sheets');
const OUT = path.join(ROOT, 'explainers');

// Load a sheet's top-level model (constants and pure functions); the view
// is plain data and functions that only run in the page.
function loadSheet(name, names) {
    const code = fs.readFileSync(path.join(SRC, name + '.js'), 'utf8');
    const ctx = vm.createContext({ Math, JSON, String, Number, Array, Object });
    vm.runInContext(`${code}\n;this.__sheet = { ${names.join(', ')} };`, ctx, { filename: name + '.js' });
    return ctx.__sheet;
}

module.exports = function testExplainers({ ok, SIMS }) {
    const findSim = id => SIMS.find(s => s.id === id);
    const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;
    const sources = fs.readdirSync(SRC).filter(f => f.endsWith('.js')).map(f => f.replace(/\.js$/, ''));
    const pages = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => f.endsWith('.html')).map(f => f.replace(/\.html$/, '')) : [];
    const build = fs.readFileSync(path.join(ROOT, 'tools', 'explainers', 'build.js'), 'utf8');
    const kit = fs.readFileSync(path.join(ROOT, 'tools', 'explainers', 'kit.js'), 'utf8');
    let n = 0;

    ok(sources.length > 0, 'Explainers: at least one sheet in tools/explainers/sheets/');
    ok(!fs.existsSync(path.join(ROOT, 'tools', 'tinycharts')) && !fs.existsSync(path.join(OUT, 'LICENSES')), 'Explainers: no third-party generator or its licence files remain');
    pages.forEach(p => ok(sources.includes(p), `Explainers: explainers/${p}.html has a source in tools/explainers/sheets/`));

    sources.forEach(name => {
        ok(new RegExp(`['"]${name}['"]\\s*:`).test(build), `Explainers: ${name} has a page title in tools/explainers/build.js`);
        const file = path.join(OUT, name + '.html');
        if (!ok(fs.existsSync(file), `Explainers: explainers/${name}.html is built and committed`)) return;
        n++;
        const html = fs.readFileSync(file, 'utf8');
        ok(html.includes('class="econsim-credit"'), `Explainers: ${name}: shows the credit line`);
        ok(html.includes('<a id="back" href="../index.html">'), `Explainers: ${name}: links back to the app`);
        ok(/<title>[^<]+ · EconSim Pro<\/title>/.test(html), `Explainers: ${name}: has a real page title`);
        ok(!/polyform|tinycharts|Required Notice/i.test(html), `Explainers: ${name}: carries no third-party generator or licence`);

        // self-contained: nothing loaded from outside the file
        ok(!/<script[^>]+\bsrc=/i.test(html), `Explainers: ${name}: no external scripts`);
        ok(!/<link[^>]+\bhref=/i.test(html), `Explainers: ${name}: no external stylesheets`);
        ok(!/url\(\s*['"]?(https?:)?\/\//i.test(html), `Explainers: ${name}: no external fonts or images in CSS`);
        ok(!/<(img|image|iframe|audio|video|source)[^>]+\b(src|href)=["'](https?:)?\/\//i.test(html), `Explainers: ${name}: no external media`);
        ok(!/\bfetch\(/.test(html), `Explainers: ${name}: no network fetches`);

        // the page was built from the current sources
        const src = fs.readFileSync(path.join(SRC, name + '.js'), 'utf8');
        ok(html.includes(src) && html.includes(kit), `Explainers: ${name}: the page embeds the current kit.js and sheets/${name}.js (rebuild with node tools/explainers/build.js)`);
    });

    // ── the app opens them: sim.explainer → explainers/<name>.html
    const linked = SIMS.filter(s => s.explainer);
    linked.forEach(s => ok(sources.includes(s.explainer) && fs.existsSync(path.join(OUT, s.explainer + '.html')),
        `Explainers: ${s.id}.explainer "${s.explainer}" names a built sheet`));
    sources.forEach(name => ok(linked.some(s => s.explainer === name), `Explainers: ${name} is opened from at least one sim (sim.explainer)`));
    const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const i18n = fs.readFileSync(path.join(ROOT, 'js', 'i18n_engine.js'), 'utf8');
    const app = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
    ok(/<a [^>]*id="sim-explainer"[^>]*target="_blank"[^>]*data-i18n="common\.explainer"[^>]*data-i18n-title="common\.explainerHint"[^>]*hidden/.test(index),
        'Explainers: index.html has the hidden, bilingual "Picture story" link (#sim-explainer)');
    ok(/'common\.explainer':/.test(i18n) && /'common\.explainerHint':/.test(i18n), 'Explainers: the "Picture story" link has its Hindi strings');
    ok(app.includes("getElementById('sim-explainer')") && app.includes('explainers/${sim.explainer}.html'), 'Explainers: openSim() points the link at the sim\'s sheet');

    // ── the multiplier sheet against the Investment Multiplier simulator
    if (sources.includes('multiplier-rounds')) {
        const sim = findSim('macro-multiplier');
        const S = loadSheet('multiplier-rounds', ['DI', 'MIN', 'MPCS', 'EFFECT', 'fresh', 'roundsOf', 'kOf']);
        const di = sim.controls.find(c => c.id === 'di'), mpcC = sim.controls.find(c => c.id === 'mpc');
        ok(S.DI >= di.min && S.DI <= di.max && (S.DI - di.min) % di.step === 0, `Explainers: multiplier-rounds: new investment ${S.DI} is a setting of the sim's ΔI slider`);
        ok(S.DI === di.value, `Explainers: multiplier-rounds: new investment ${S.DI} is the sim's default ΔI (${di.value})`);
        ok(S.MPCS.includes(mpcC.value), `Explainers: multiplier-rounds: the sim's default MPC (${mpcC.value}) is one of the sheet's`);
        S.MPCS.forEach(c => {
            ok(c >= mpcC.min && c <= mpcC.max, `Explainers: multiplier-rounds: MPC ${c} is within the sim's slider`);
            const r = sim.compute({ mpc: c, di: S.DI, dg: 0, dt: 0 });
            ok(near(S.kOf(c), r.metrics.k), `Explainers: multiplier-rounds: k at MPC ${c} = sim k (${r.metrics.k})`);
            const rounds = S.roundsOf(c);
            r.metrics.rounds.forEach((v, i) => { if (i < rounds.length) ok(near(rounds[i], v), `Explainers: multiplier-rounds: round ${i + 1} at MPC ${c} = sim round (${v})`); });
            ok(rounds.every(v => v >= S.MIN) && rounds[rounds.length - 1] * c < S.MIN, `Explainers: multiplier-rounds: at MPC ${c} it walks exactly the rounds of ${S.MIN}B or more (${rounds.length})`);

            // walk the sheet's own steps, round by round, to the end
            let v = S.EFFECT['place the order'](S.fresh(c)), guard = 0;
            for (;;) {
                v = S.EFFECT['pay out'](v);
                ok(near(v.inc, rounds[v.r - 1]), `Explainers: multiplier-rounds: MPC ${c}, round ${v.r} pays out ${rounds[v.r - 1]}`);
                v = S.EFFECT['save a part'](v);
                v = S.EFFECT['spend the rest'](v);
                ok(near(v.S + v.C, v.Y) && near(v.S, (1 - c) * v.Y), `Explainers: multiplier-rounds: MPC ${c}, after round ${v.r} spending + saving = income, saving = (1 − MPC) × income`);
                v = S.EFFECT['next round'](v);
                if (v.done || ++guard > 100) break;
            }
            ok(v.done, `Explainers: multiplier-rounds: MPC ${c}: the rounds end`);
            ok(near(v.Y, r.metrics.dySpending, 1e-6) && near(v.Y, r.metrics.Y1 - r.metrics.Y0, 1e-6), `Explainers: multiplier-rounds: MPC ${c}: total rise in income = sim ΔY (${r.metrics.dySpending})`);
            ok(near(v.S, S.DI, 1e-6), `Explainers: multiplier-rounds: MPC ${c}: new saving = new investment (${S.DI})`);
            // the shortcut from round 1 gives the same equilibrium
            let w = S.EFFECT['spend the rest'](S.EFFECT['save a part'](S.EFFECT['pay out'](S.EFFECT['place the order'](S.fresh(c)))));
            w = S.EFFECT['add up the rest'](w);
            ok(near(w.Y, r.metrics.dySpending, 1e-6) && near(w.S, S.DI, 1e-6), `Explainers: multiplier-rounds: MPC ${c}: "add up the rest" after round 1 reaches the same equilibrium`);
        });
    }
    // ── the money-creation sheet against the Credit / Money Creation simulator
    if (sources.includes('money-creation')) {
        const sim = findSim('macro-money-creation');
        const S = loadSheet('money-creation', ['D0', 'MIN', 'LRRS', 'EFFECT', 'fresh', 'depositsOf', 'mOf', 'rs']);
        const dep = sim.controls.find(c => c.id === 'deposit'), rrC = sim.controls.find(c => c.id === 'rr');
        ok(S.D0 === dep.value, `Explainers: money-creation: first deposit ${S.D0} is the sim's default deposit (${dep.value})`);
        ok(S.LRRS.includes(rrC.value / 100), `Explainers: money-creation: the sim's default LRR (${rrC.value}%) is one of the sheet's`);
        ok(S.rs(1638.4) === 'Rs 1,638' && S.rs(25000) === 'Rs 25,000' && S.rs(100000) === 'Rs 1,00,000', 'Explainers: money-creation: rupees are shown whole, with Indian digit grouping');
        S.LRRS.forEach(r => {
            const pct = Math.round(r * 100);
            ok(pct >= rrC.min && pct <= rrC.max && (pct - rrC.min) % rrC.step === 0, `Explainers: money-creation: LRR ${pct}% is a setting of the sim's slider`);
            const res = sim.compute({ rr: pct, deposit: S.D0 });
            ok(near(S.mOf(r), res.metrics.multiplier), `Explainers: money-creation: multiplier at LRR ${pct}% = sim money multiplier (${res.metrics.multiplier})`);
            const deps = S.depositsOf(r), simDeps = res.traces[0].y;
            simDeps.forEach((v, i) => { if (i < deps.length) ok(near(deps[i], v), `Explainers: money-creation: deposit ${i + 1} at LRR ${pct}% = sim round (${v})`); });
            ok(deps.every(v => v >= S.MIN) && deps[deps.length - 1] * (1 - r) < S.MIN, `Explainers: money-creation: at LRR ${pct}% it walks exactly the deposits of ${S.MIN} or more (${deps.length})`);

            // walk the sheet's own steps, deposit by deposit, to the end
            let v = S.EFFECT['deposit the cash'](S.fresh(r)), guard = 0;
            for (;;) {
                ok(near(v.amt, deps[v.n - 1]), `Explainers: money-creation: LRR ${pct}%, deposit ${v.n} is ${deps[v.n - 1]}`);
                v = S.EFFECT['keep the reserve'](v);
                v = S.EFFECT['lend the rest'](v);
                v = S.EFFECT['spend the loan'](v);
                ok(near(v.Res + v.L, v.D) && near(v.Res, r * v.D), `Explainers: money-creation: LRR ${pct}%, after deposit ${v.n} reserves + loans = deposits, reserves = LRR × deposits`);
                v = S.EFFECT['bank the sales'](v);
                if (v.done || ++guard > 100) break;
            }
            ok(v.done, `Explainers: money-creation: LRR ${pct}%: the deposits end`);
            ok(near(v.D, res.metrics.totalMoney, 1e-6), `Explainers: money-creation: LRR ${pct}%: total deposits = sim Total Money Created (${res.metrics.totalMoney})`);
            ok(near(v.Res, S.D0, 1e-6) && near(v.L, res.metrics.totalMoney - S.D0, 1e-6), `Explainers: money-creation: LRR ${pct}%: reserves = the first deposit, loans = total deposits − first deposit`);
            let w = S.EFFECT['spend the loan'](S.EFFECT['lend the rest'](S.EFFECT['keep the reserve'](S.EFFECT['deposit the cash'](S.fresh(r)))));
            w = S.EFFECT['add up the rest'](w);
            ok(near(w.D, res.metrics.totalMoney, 1e-6) && near(w.Res, S.D0, 1e-6), `Explainers: money-creation: LRR ${pct}%: "add up the rest" after deposit 1 reaches the same total`);
        });
    }
    // ── the circular-flow sheet against the Circular Flow simulator (2-Sector)
    if (sources.includes('circular-flow')) {
        const sim = findSim('macro-gdp');
        const S = loadSheet('circular-flow', ['C', 'S_ON', 'EFFECT', 'economy']);
        const ctl = id => sim.controls.find(c => c.id === id);
        ok(S.C === ctl('consumption').value, `Explainers: circular-flow: consumption ${S.C} is the sim's default C (${ctl('consumption').value})`);
        ok(S.S_ON === ctl('saving').value, `Explainers: circular-flow: saving ${S.S_ON} is the sim's default S (${ctl('saving').value})`);
        const stub = () => ({ innerHTML: '', querySelector: () => null, querySelectorAll: () => [], insertAdjacentHTML() {}, appendChild() {}, addEventListener() {} });
        const defaults = Object.fromEntries(sim.controls.map(c => [c.id, c.value]));
        [false, true].forEach(banks => {
            const tag = banks ? 'banks on' : 'no banks';
            const m = sim.customRender(stub(), Object.assign({}, defaults, { sector: '2', bank: banks ? 'yes' : 'no' })).metrics;
            const e = S.economy(banks);
            ok(near(e.Y, m.wages) && near(e.C, m.consumption) && near(e.S, m.saving) && (!banks || near(e.I, m.investment)), `Explainers: circular-flow: ${tag}: Y ${e.Y}, C ${e.C}, S ${e.S}, I ${e.I} = the sim's Factor Payments ${m.wages}, C ${m.consumption}, S ${m.saving}, I ${m.investment}`);
            ok(near(e.Y, m.gdpExp), `Explainers: circular-flow: ${tag}: Y = the sim's GDP by the expenditure method (${m.gdpExp})`);
            // walk one round of the sheet's own steps
            let v = e;
            if (v.banks !== banks) v = S.EFFECT['change banks'](v);
            v = S.EFFECT['start the flow'](v);
            ok(near(v.m, e.Y), `Explainers: circular-flow: ${tag}: households receive Y`);
            v = S.EFFECT.spend(v);
            ok(near(v.m, banks ? e.S : e.C), `Explainers: circular-flow: ${tag}: ${banks ? 'the saved part goes to the banks' : 'all income is spent'}`);
            if (banks) v = S.EFFECT['lend for investment'](v);
            ok(near(v.m, e.C + e.I) && near(v.m, e.Y), `Explainers: circular-flow: ${tag}: spending at the goods market C + I = Y`);
            for (const ev of ['take the sales', 'hire factors', 'pay incomes']) { v = S.EFFECT[ev](v); ok(near(v.m, e.Y), `Explainers: circular-flow: ${tag}: "${ev}" passes on all of Y`); }
        });
    }
    // ── the national-income sheet against the National Income Data Lab
    if (sources.includes('national-income')) {
        const sim = findSim('macro-national-income-methods');
        const S = loadSheet('national-income', ['FIRMS', 'MORE', 'INCOMES', 'firmsOf', 'EFFECT', 'fresh']);
        const rows = sim.dataLab.defaultRows;
        ok(rows.length === S.FIRMS.length && rows.every((r, i) => ['output', 'ic', 'wages', 'rent', 'interest'].every(k => r[k] === S.FIRMS[i][k])), 'Explainers: national-income: the farmer, mill and bakery are the Data Lab\'s default rows');
        [false, true].forEach(more => {
            const tag = more ? 'mill pays 20 more' : 'default rows';
            const fs2 = S.firmsOf(more);
            const res = sim.dataLab.calculate(rows.map((r, i) => Object.assign({}, r, { wages: fs2[i].wages })));
            const va = fs2.reduce((a, f) => a + f.va, 0), inc = S.INCOMES.reduce((a, k) => a + fs2.reduce((b2, f) => b2 + f[k], 0), 0);
            ok(va === res.metrics.GDP_VA && inc === res.metrics.GDP_Income && va === 260, `Explainers: national-income: ${tag}: value added ${va} and incomes ${inc} = the lab's GDP (${res.metrics.GDP_VA}, ${res.metrics.GDP_Income})`);
            const profit = fs2.reduce((a, f) => a + f.profit, 0);
            ok(res.stats.some(st => /Implied Total Profit/.test(st.label) && Number(String(st.value).replace(/,/g, '')) === profit), `Explainers: national-income: ${tag}: total profit ${profit} = the lab's implied total profit`);
            ok(fs2[2].output === va, `Explainers: national-income: ${tag}: final spending on bread (${fs2[2].output}) = value added`);
            let v = S.fresh(more);
            for (const ev of ['show the sales', 'take out what was bought', 'pay the incomes', 'buy the bread']) v = S.EFFECT[ev](v);
            ok(v.step === 4, `Explainers: national-income: ${tag}: the four steps reach the end`);
        });
        const raised = S.firmsOf(true).find(f => f.id === 'mill'), base = S.firmsOf(false).find(f => f.id === 'mill');
        ok(raised.wages - base.wages === S.MORE && base.profit - raised.profit === S.MORE, `Explainers: national-income: a raise of ${S.MORE} for the mill workers comes out of the mill's profit`);
    }
    console.log(`Explainer sheets: ${n} built page(s) checked (credit, offline, current source, economics).`);
};
