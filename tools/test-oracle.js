// ══════════════════════════════════════════════════════════════
// Independent-oracle check (docs/EXTERNAL_TOOLS_ROADMAP.md, Step 0).
//
// tools/oracle/generate_fixtures.py asks principle-viz (an independent,
// MIT-licensed Python economics library) for the correct answers to each
// simulator's own stated model and commits them as JSON in
// tools/oracle/fixtures/. This file feeds the SAME inputs to the app's
// compute()/graphLab.model() and fails on any disagreement:
//   • every expected metric (equilibrium P and Q, shortage/surplus, …);
//   • the direction of change against the sim's default state (P up/down);
//   • the formula text the sim shows still matches the model the oracle used;
//   • for Graph Labs: every scenario button's note ("P↑ and Q↑", or
//     "Parallel outward shift") and the lab's verdict line agree with the
//     oracle.
// A fixture may give `relTolerance` as well as `tolerance`: answers from a
// numerical solver (utility-viz) carry ~1e-6 relative noise, so a value
// passes if it is within EITHER the absolute or the relative tolerance.
// Expected metrics may be numbers, booleans, strings ("Inflationary Gap") or
// arrays of numbers (the multiplier rounds). A case may also give
// `expectVerdictWords`, phrases the Graph Lab's verdict line must contain
// ("deflationary gap", "below break-even"). Data Labs (kind "datalab") get
// their rows through dataLab.calculate().
// `expectNull` lists metrics that must be null — where the oracle says the
// value is not defined (point Ed at Q = 0, the opportunity cost of an
// unattainable point). `expectReadings` maps a readings-panel label to the
// exact text it must show ("Classification" → "Elastic"); it reads the
// <span>label</span><b>value</b> rows of a simulator or the {label, value}
// rows of a Graph Lab. A sim may list `practiceWords`, phrases its Practice
// card must contain (e.g. the oracle's unit-elastic price).
// No Python is needed here — only the committed JSON.
// ══════════════════════════════════════════════════════════════
const fs = require('fs');
const path = require('path');

const FIXTURE_DIR = path.join(__dirname, 'oracle', 'fixtures');
const ARROW = { up: '↑', down: '↓' };

function plainText(html) {
    return String(html).replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

// Readings panel as { label: value }: simulator HTML rows or Graph Lab rows.
function readingsMap(readings) {
    const map = {};
    if (Array.isArray(readings)) {
        readings.forEach(r => { if (r && r.label) map[plainText(r.label)] = plainText(r.value); });
    } else if (typeof readings === 'string') {
        const re = /<span>([\s\S]*?)<\/span>\s*<b>([\s\S]*?)<\/b>/g;
        let m;
        while ((m = re.exec(readings))) map[plainText(m[1])] = plainText(m[2]);
    }
    return map;
}

function directionOf(delta) {
    return delta > 1e-9 ? 'up' : delta < -1e-9 ? 'down' : 'none';
}

module.exports = function runOracleTests({ ok, SIMS }) {
    if (!fs.existsSync(FIXTURE_DIR)) {
        ok(false, 'tools/oracle/fixtures/ exists (run tools/oracle/generate_fixtures.py)');
        return;
    }
    const files = fs.readdirSync(FIXTURE_DIR).filter(f => f.endsWith('.json')).sort();
    ok(files.length > 0, 'at least one oracle fixture file is committed');

    let caseCount = 0;
    files.forEach(file => {
        const fixture = JSON.parse(fs.readFileSync(path.join(FIXTURE_DIR, file), 'utf8'));
        const tol = typeof fixture.tolerance === 'number' ? fixture.tolerance : 1e-9;
        const relTol = typeof fixture.relTolerance === 'number' ? fixture.relTolerance : 0;
        const close = (got, want) => Math.abs(got - want) <= Math.max(tol, relTol * Math.abs(want));
        const where = `oracle ${file}`;

        Object.entries(fixture.sims).forEach(([simId, spec]) => {
            const sim = SIMS.find(s => s.id === simId);
            if (!ok(!!sim, `${where}: sim "${simId}" still exists`)) return;

            let base, run;
            if (spec.kind === 'datalab') {
                if (!ok(sim.mode === 'datalab' && sim.dataLab && typeof sim.dataLab.calculate === 'function', `${where}: ${simId} is still a Data Lab`)) return;
                run = input => sim.dataLab.calculate(input.rows || sim.dataLab.defaultRows);
            } else if (spec.kind === 'graphlab') {
                if (!ok(sim.mode === 'graphlab', `${where}: ${simId} is still a Graph Lab`)) return;
                base = {};
                sim.graphLab.vars.forEach(v => { base[v.id] = v.value; });
                run = input => sim.graphLab.model(Object.assign({}, base, input), { prev: base, base });
            } else {
                if (!ok(typeof sim.compute === 'function', `${where}: ${simId} still has compute()`)) return;
                base = {};
                (sim.controls || []).forEach(c => { base[c.id] = c.value; });
                run = input => sim.compute(Object.assign({}, base, input));
            }

            // The oracle was built from the formulas the sim SHOWS. If someone
            // edits the model and its formula text, the fixture must be
            // regenerated — say so plainly instead of only failing on numbers.
            (spec.formulaText || []).forEach(text => {
                const shown = (sim.formulas || []).join(' | ');
                ok(shown.includes(text), `${where}: ${simId} still shows the formula "${text}" the oracle was built from (if you changed the model on purpose, regenerate the fixture)`);
            });

            if (Array.isArray(spec.practiceWords)) {
                const practice = (sim.practice || []).map(p => `${p.prompt} ${p.hint}`).join(' ');
                spec.practiceWords.forEach(word => {
                    ok(practice.includes(word), `${where}: ${simId} Practice card says "${word}" (oracle)`);
                });
            }

            const baseResult = run({});
            spec.cases.forEach(c => {
                caseCount++;
                const label = `${where}: ${simId} — ${c.label}`;
                let result;
                try { result = run(c.input); } catch (e) {
                    ok(false, `${label}: compute threw ${e.message}`);
                    return;
                }
                const m = result.metrics || {};
                Object.entries(c.expectMetrics || {}).forEach(([key, want]) => {
                    if (want === null) return; // the oracle says this is only a label here
                    const got = m[key];
                    if (typeof want === 'boolean' || typeof want === 'string') {
                        ok(got === want, `${label}: ${key} = ${got}, oracle says ${want}`);
                    } else if (Array.isArray(want)) {
                        ok(Array.isArray(got) && got.length === want.length && want.every((w, i) => typeof got[i] === 'number' && close(got[i], w)),
                            `${label}: ${key} = ${JSON.stringify(got)}, oracle (${fixture.oracle.package}) says ${JSON.stringify(want)}`);
                    } else {
                        ok(typeof got === 'number' && close(got, want),
                            `${label}: ${key} = ${got}, oracle (${fixture.oracle.package}) says ${want}`);
                    }
                });

                (c.expectNull || []).forEach(key => {
                    ok(m[key] === null, `${label}: ${key} = ${m[key]}, oracle says it is not defined here (null)`);
                });

                if (c.expectReadings) {
                    const shown = readingsMap(result.readings);
                    Object.entries(c.expectReadings).forEach(([key, want]) => {
                        ok(shown[key] === want, `${label}: readings "${key}" shows "${shown[key]}", oracle says "${want}"`);
                    });
                }

                if (c.expectDirection && spec.directionMetrics) {
                    Object.entries(spec.directionMetrics).forEach(([dim, key]) => {
                        const got = directionOf(m[key] - baseResult.metrics[key]);
                        ok(got === c.expectDirection[dim], `${label}: ${dim} goes ${got}, oracle says ${c.expectDirection[dim]}`);
                    });
                }

                if (Array.isArray(c.expectVerdictWords)) {
                    const title = (result.verdict && typeof result.verdict.title === 'string' ? result.verdict.title : '').replace(/<[^>]+>/g, '');
                    c.expectVerdictWords.forEach(word => {
                        ok(title.toLowerCase().includes(word), `${label}: verdict "${title}" says "${word}" (oracle)`);
                    });
                }

                // Only the market-style labs state a price/quantity direction in
                // their verdict line.
                if (c.scenario && c.expectDirection && c.expectDirection.price && result.verdict && typeof result.verdict.title === 'string') {
                    // Verdict line reads "… price ↑ rises, quantity ↓ falls".
                    const words = { up: '↑ rises', down: '↓ falls', none: '— unchanged' };
                    const title = result.verdict.title;
                    ok(title.includes(`price ${words[c.expectDirection.price]}`) && title.includes(`quantity ${words[c.expectDirection.quantity]}`),
                        `${label}: verdict "${title.replace(/<[^>]+>/g, '')}" matches oracle (price ${c.expectDirection.price}, quantity ${c.expectDirection.quantity})`);
                }
            });

            if (spec.checkScenarioNotes) {
                const scenarios = (sim.graphLab && sim.graphLab.scenarios) || [];
                scenarios.forEach(sc => {
                    const c = spec.cases.find(k => k.scenario === sc.label);
                    if (!ok(!!c, `${where}: ${simId} scenario "${sc.label}" has an oracle case (add it to GL_SCENARIOS in tools/oracle/generate_fixtures.py and regenerate)`)) return;
                    ok(JSON.stringify(Object.keys(sc.set).sort().map(k => [k, Number(sc.set[k])])) ===
                        JSON.stringify(Object.keys(c.input).sort().map(k => [k, c.input[k]])),
                        `${where}: ${simId} scenario "${sc.label}" still sets ${JSON.stringify(c.input)} (regenerate the fixture if it changed)`);
                    const note = sc.note || '';
                    // Notes described in words, e.g. "Parallel outward shift" or
                    // "Swivel inward on X-axis": the oracle names the change from
                    // the budget line's two intercepts.
                    if (Array.isArray(c.expectNoteWords)) {
                        c.expectNoteWords.forEach(word => {
                            ok(note.toLowerCase().includes(word), `${where}: ${simId} scenario "${sc.label}" note "${note}" says "${word}" (oracle: ${c.expectNoteWords.join(' ')})`);
                        });
                        return;
                    }
                    // Notes with arrows, e.g. "P↑ and Q↑" or "Q↑, P indeterminate".
                    ['P', 'Q'].forEach(sym => {
                        const want = c.expectDirection[sym === 'P' ? 'price' : 'quantity'];
                        const arrow = (note.match(new RegExp(`${sym}\\s*([↑↓])`)) || [])[1];
                        if (new RegExp(`${sym}\\s+indeterminate`).test(note)) {
                            // With equal shifts the oracle finds no change: the
                            // honest "indeterminate" case the lab illustrates.
                            ok(want === 'none', `${where}: ${simId} scenario "${sc.label}" calls ${sym} indeterminate, oracle finds ${want}`);
                        } else {
                            ok(arrow === ARROW[want], `${where}: ${simId} scenario "${sc.label}" note says ${sym}${arrow || '?'}, oracle says ${sym} ${want}`);
                        }
                    });
                });
            }
        });

        console.log(`Oracle check (${file}): ${Object.keys(fixture.sims).length} sims, computed by ${fixture.oracle.package} ${fixture.oracle.version}.`);
    });
    console.log(`Oracle check: ${caseCount} cases compared against the app's own models.`);
};
