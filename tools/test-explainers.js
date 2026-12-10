// ══════════════════════════════════════════════════════════════
// Explainer sheets (explainers/*.html, built from tools/tinycharts/sheets/
// by tools/tinycharts/make.js with the fan-made tinycharts generator).
//
// The pages are committed, so this needs no Bun, no tinycharts checkout and
// no browser. It checks:
//   • every sheet source has its built page, its rule result (all rules
//     hold) and a page title — and no page is left without a source;
//   • each page carries the PolyForm Noncommercial terms URL, the Required
//     Notice line and the third-party notices, and the way back to the app;
//   • each page is self-contained (no external scripts, styles, fonts or
//     images), so it works offline from the service worker cache;
//   • each page embeds the current sheet source (no stale build);
//   • the economics: the sheet's own model, run in a VM, agrees with the
//     simulator it explains (multiplier-rounds ↔ macro-multiplier).
// ══════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'tools', 'tinycharts', 'sheets');
const OUT = path.join(ROOT, 'explainers');

// Load a sheet's top-level model (constants and pure functions) without the
// tinycharts kit: drawing is only ever called from draw()/init().
function loadSheet(name, names) {
    const code = fs.readFileSync(path.join(SRC, name + '.js'), 'utf8');
    const ctx = vm.createContext({ Math, JSON, String, Number, Array, Object });
    vm.runInContext(`${code}\n;this.__sheet = { ${names.join(', ')} };`, ctx, { filename: name + '.js' });
    return ctx.__sheet;
}

module.exports = function testExplainers({ ok, SIMS }) {
    const findSim = id => SIMS.find(s => s.id === id);
    const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;
    const sources = fs.readdirSync(SRC).filter(f => f.endsWith('.check.mjs')).map(f => f.replace(/\.check\.mjs$/, ''));
    const pages = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => f.endsWith('.html')).map(f => f.replace(/\.html$/, '')) : [];
    const make = fs.readFileSync(path.join(ROOT, 'tools', 'tinycharts', 'make.js'), 'utf8');
    let n = 0;

    ok(sources.length > 0, 'Explainers: at least one sheet in tools/tinycharts/sheets/');
    const lic = path.join(OUT, 'LICENSES');
    const poly = path.join(lic, 'tinycharts-PolyForm-Noncommercial-1.0.0.txt');
    ok(fs.existsSync(poly) && /Required Notice: Copyright 2026 TLT/.test(fs.readFileSync(poly, 'utf8')) && /PolyForm Noncommercial License 1\.0\.0/.test(fs.readFileSync(poly, 'utf8')),
        'Explainers: explainers/LICENSES/ has the PolyForm terms with the Required Notice');
    ['OFL-youngserif.txt', 'OFL-gaegu.txt', 'OFL-dmsans.txt'].forEach(f => ok(fs.existsSync(path.join(lic, f)), `Explainers: explainers/LICENSES/${f} ships with the pages`));
    pages.forEach(p => ok(sources.includes(p), `Explainers: explainers/${p}.html has a source in tools/tinycharts/sheets/`));

    sources.forEach(name => {
        for (const ext of ['.mmd', '.js', '.json']) ok(fs.existsSync(path.join(SRC, name + ext)), `Explainers: ${name}${ext} is committed`);
        ok(new RegExp(`['"]${name}['"]\\s*:`).test(make), `Explainers: ${name} has a page title in tools/tinycharts/make.js`);
        const file = path.join(OUT, name + '.html');
        if (!ok(fs.existsSync(file), `Explainers: explainers/${name}.html is built and committed`)) return;
        n++;
        const html = fs.readFileSync(file, 'utf8');
        const res = JSON.parse(fs.readFileSync(path.join(SRC, name + '.json'), 'utf8'));
        ok(/All \d+ rules hold\./.test(res.checked), `Explainers: ${name}: every rule of its statechart holds (${res.checked})`);

        // licence and notices travel with every copy
        ok(html.includes('https://polyformproject.org/licenses/noncommercial/1.0.0'), `Explainers: ${name}: carries the PolyForm Noncommercial 1.0.0 URL`);
        ok(html.includes('Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810)'), `Explainers: ${name}: carries the Required Notice line`);
        ok(/statechart-art \(MIT/.test(html) && /pele \(MIT/.test(html) && /SIL Open\s+Font License/.test(html), `Explainers: ${name}: carries the third-party notices`);
        ok(html.includes('class="econsim-credit"'), `Explainers: ${name}: shows the visible credit line`);
        ok(html.includes('<a id="back" href="../index.html">'), `Explainers: ${name}: links back to the app`);
        ok(!html.includes('<title>' + name + '</title>') && !html.includes(`"name":${JSON.stringify(name)}`), `Explainers: ${name}: has a real page title (in <title> and in the shell's META)`);

        // self-contained: nothing loaded from outside the file
        ok(!/<script[^>]+\bsrc=/i.test(html), `Explainers: ${name}: no external scripts`);
        ok(!/<link[^>]+\bhref=/i.test(html), `Explainers: ${name}: no external stylesheets`);
        ok(!/url\(\s*['"]?(https?:)?\/\//i.test(html), `Explainers: ${name}: no external fonts or images in CSS`);
        ok(!/<(img|image|iframe|audio|video|source)[^>]+\b(src|href)=["'](https?:)?\/\//i.test(html), `Explainers: ${name}: no external media`);
        ok(!/\bfetch\(\s*['"`]https?:/.test(html), `Explainers: ${name}: no network fetches`);

        // the page was built from the current source
        const src = fs.readFileSync(path.join(SRC, name + '.js'), 'utf8');
        ok(html.includes(src.trim().split('\n').slice(-12).join('\n')) && html.includes(src.trim().split('\n').slice(0, 12).join('\n')),
            `Explainers: ${name}: the page embeds the current tools/tinycharts/sheets/${name}.js (rebuild with tools/tinycharts/make.js)`);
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
    console.log(`Explainer sheets: ${n} built page(s) checked (licence notice, offline, current source, economics).`);
};
