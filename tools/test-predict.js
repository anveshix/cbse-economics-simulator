// PREDICT questions on Graph Labs (graphLab.predictQuestion). The rule: the graded answer is
// read from the model's own output for the scenario, and agrees with the textbook answer
// stated here INDEPENDENTLY of the code that computes it.
const vm = require('vm');
module.exports = function ({ context, ok: okRaw, SIMS }) {
    // The shared harness's ok() is (condition, label); this file reads better label-first.
    const ok = (label, cond, detail) => okRaw(!!cond, detail === undefined ? label : `${label} — ${detail}`);
    const compute = vm.runInContext('glComputeScenarioResult', context);
    const labs = SIMS.filter(s => s.mode === 'graphlab' && s.graphLab && s.graphLab.predictQuestion);
    const EXPECT = {
        'gl-consumer-equilibrium-ic': { 'Income rises': 'parallel', 'Income falls': 'parallel', 'Price of X falls': 'swivel', 'Price of X rises': 'swivel' },
        'gl-cost-curves': { 'Higher fixed cost': 'fixed', 'Lower fixed cost': 'fixed', 'Read cost at min AC': 'none', 'Efficiency improves': 'variable' },
        'gl-revenue-producer-eq': { 'Perfect competition': 'same', 'Monopoly': 'down', 'Jump to MR = MC': 'same', 'Costs rise': 'down' },
        'gl-ppc-drag': { 'A point ON the curve': 'on', 'A point INSIDE': 'inside', 'A point OUTSIDE': 'outside', 'Economic growth': 'grows' },
        'gl-ad-as-equilibrium': { 'Full-employment equilibrium': 'none', 'Deficient demand': 'deflationary', 'Excess demand': 'inflationary' },
        'gl-consumption-saving': { 'Read the break-even point': 'breakeven', 'Low income — dissaving': 'dissaving', 'High income — saving': 'saving' },
        'gl-forex-determination': { 'Imports surge': 'depreciates', 'Exports boom': 'appreciates', 'FII money flows out': 'depreciates', 'Remittances rise': 'appreciates' }
    };
    ok('predict: all 7 non-demand/supply/market labs ask their own question', Object.keys(EXPECT).every(id => labs.some(l => l.id === id)));
    labs.forEach(sim => {
        const q = sim.graphLab.predictQuestion, kinds = q.choices.map(c => c.kind);
        ok(`predict ${sim.id}: predict flag on`, sim.graphLab.predict === true);
        ok(`predict ${sim.id}: choice kinds unique`, new Set(kinds).size === kinds.length);
        ok(`predict ${sim.id}: prompt + every choice is bilingual (Devanagari Hindi)`,
            [q.prompt].concat(q.choices.map(c => c.label)).every(t => t && t.en && /[ऀ-ॿ]/.test(t.hi)));
        const seen = new Set();
        (sim.graphLab.scenarios || []).forEach(sc => {
            const r = compute(sim, sc);
            const a = r ? q.answer(r.result, r.base, r.trial) : undefined;
            ok(`predict ${sim.id} / ${sc.label}: answer is one of the choices`, kinds.includes(a), String(a));
            seen.add(a);
            const want = (EXPECT[sim.id] || {})[sc.label];
            if (want) ok(`predict ${sim.id} / ${sc.label}: textbook says ${want}`, a === want, `got ${a}`);
        });
        ok(`predict ${sim.id}: scenarios give ≥2 different answers (not a trivial question)`, seen.size >= 2);
    });
};
