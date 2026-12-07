# Validation — two levels, both required

See `CLAUDE.md`'s "Operating principles" for the one-paragraph version. This file is
the how-to.

## Level 1: Software (automated, run `npm run verify`)

- `npm run typecheck` — `node --check` every `js/*.js` file (syntax only; untyped JS).
- `npm run lint` — `eslint js/*.js` (flat config `eslint.config.js`).
- `npm run test` — `node tools/test-curriculum.js`: loads every `compute()`/
  `dataLab.calculate()`/`graphLab.model()` in a DOM-free Node context, sweeps each
  control's **full** min/max/step domain (not just min/mid/max — a drag calls the
  function once per pixel) asserting no NaN/Infinity, checks curriculum-registry
  integrity, and runs the specific formula-correctness assertions listed below.
- `npm run build` — `tools/build-check.js`: every local asset reference resolves,
  vendored libraries are the real thing (not a stub).
- `npm run smoke` — `tools/smoke.js`: a real headless-Chromium pass opens every
  simulation, exercises its controls (including a real pointer drag on every Graph Lab
  handle), and asserts zero console/page errors, at both a desktop and a mobile
  viewport.

Run all four after every change, not batched to the end of a session (`CLAUDE.md`).

### Formula-correctness assertions already in `tools/test-curriculum.js`

Mean/median/mode, Karl Pearson's r, Spearman's rank correlation, GDP three-method
equality, elasticity signs, curriculum-registry integrity (no duplicate `syllabusId`,
no sim mapped to a class/part/unit absent from `CURRICULUM_NODES`), i18n structural
checks (Hindi array lengths match English, Devanagari actually present).

### Independent answer checker (`tools/test-oracle.js`)

For the sims listed in `tools/oracle/README.md`, a second, independent library
(principle-viz, Python, MIT) computes the correct answers from the formulas each sim
shows, after first checking them against the textbook rules. The answers are committed as
JSON, and `npm test` fails if the app's `compute()`/`model()`, its shown formula text, or a
Graph Lab scenario note or verdict disagrees. Python is not needed to run the check, only
to regenerate the answers after a deliberate model change.

Coverage so far: Step 1 (principle-viz) `micro-supply-demand`, `micro-price-controls`,
`gl-market-equilibrium-shifts`, 379 cases; Step 2 (principle-viz `market_demand`) `micro-market-demand`, 49 cases; Step 3 (utility-viz) `micro-indifference-curve`,
`gl-consumer-equilibrium-ic`, 205 cases; Step 4 (principle-viz elasticity and revenue)
`micro-elasticity`, `micro-elasticity-supply`, 641 cases; Step 5 (principle-viz PPF, plus
hand-derived rules for the Graph Lab's quarter-circle PPC) `micro-ppf`, `gl-ppc-drag`,
1,002 cases; Step 6 (macro-viz) `macro-multiplier`,
`macro-inflation-gap`, `gl-ad-as-equilibrium`, `gl-consumption-saving`, `macro-propensity`,
420 cases. In all, 2,696 cases. Each of these planted errors was caught when
the check was added: a flipped complement sign (20 failures), a supply slope changed
without its formula text (43), negative quantity demanded allowed above the choke price
(10), and a wrong scenario note "P↑" for an increase in supply (1). The ordinary sweep
caught none of them. Step 3's planted errors were caught the same way: preference
weights swapped (198 failures; old tests 0), MRS inverted in the simulator (132; old
tests 1), MRS inverted in the Graph Lab (38; 0), E pushed off the budget line (104; old
story checks 2), a wrong scenario note (2; 0), the X-intercept computed with Py (38; 0).
Step 6: tax multiplier sign flipped (195; old tests 2), a tax change hitting spending in
full instead of MPC × ΔT (150; 0), multiplier rounds shrinking by MPS instead of MPC (96;
0), the gap measured horizontally (70; 4), k = 1/MPC in the AD–AS lab (94; 3), the old
"within ₹12 cr = break-even" banner (3; 0), break-even = C̄/MPC (66; 3), APC read from
the first period instead of the latest (60; 0), a wrong scenario note (1; 0).
Step 2 (`micro-market-demand`): market = average of the households (107; old tests 0),
household C left out (25; 0), market = the biggest household (81; 0), the start of the
market curve reported as a kink (25; 0), the kink band one row too low (21; 0), the lowest
price taken as the last typed row (1; 0), buyers counted at the lowest price (33; 0), a
constant quantity flagged as breaking the law of demand (45; 0), the law of demand checked
in typed row order (1; 0) or never checked (2; 0).
Steps 4–5 (failures; old tests): Ed sign flipped (477; 0), the substitutes slope changed
without its formula (2132; 0), the total-expenditure verdicts swapped (476; 0), "unit
elastic" never shown (2; 0), the old wrong Practice price (1; 0), Q clamped to 0.01 above
the choke price (138; 0), Ey inverted (19; 0), the long-run supply line cutting the
quantity axis again (77; 20), Es = (P/Q)/d (152; 39), MRT = X/C (585; 1), the inside point
scaled on Y only (147; 1), a non-zero opportunity cost inside the PPF (147; 1), the Graph
Lab's old "on the PPC" beyond the curve's end (20; 0), its opportunity cost shown
everywhere (365; 0), MRT inverted (554; 1), the "on" allowance widened to 3 units (446; 0),
growth shifting the curve by half (928; 1).
Also fixed while doing Steps 4–5: a rare one-assertion failure of `npm test`
("micro-ppf: generateQuiz() produces >=10 questions … (got 9)", about 1 run in 20). The
quiz builds its apply questions from random slider states, and the only `micro-ppf`
template (and the only `micro-elasticity` one) accepted too few of them. Each sim now has a
second template that works at any state (the most Y on the frontier; the
total-expenditure method), and 500 quizzes per sim all reach 10 questions. A static
`micro-ppf` question also listed "a point with zero opportunity cost" as a WRONG answer
for an inside point, while both PPC sims (correctly) say the opportunity cost there is 0;
that distractor now describes a point on the frontier instead.

Step 7 found and fixed a statistics error: `stats-correlation` averaged tied ranks but
left out NCERT's repeated-ranks correction ((m³ − m)/12 added to Σd² for each group of m
equal values). A hand-worked case (x = 1, 2, 2, 3, 4; y = 2, 1, 4, 3, 5 → rs = 0.65) is now
in `tools/test-curriculum.js`. The CSV import/export and the Sheets formulas in the Practice
cards were checked against the app's own numbers (CORREL, SLOPE/INTERCEPT, ΣP₁/ΣP₀ × 100,
ΣVA all match on the default tables).

**This list is not exhaustive of the economics the app teaches** — it's exhaustive of
what has an automated assertion. Level 2 below is where everything else gets checked.

## Level 2: Economic (a human or agent does the algebra)

Before shipping a changed or new `compute()`/`model()`/`customRender()`:

1. **Does the sign of every derivative match the economic law it's supposed to
   represent?** (Does a higher input cost actually shift supply the correct direction?
   Does more substitutes actually raise `|Ed|`? Does the PPF's MRT actually rise as `X`
   rises?) Do the algebra by hand, don't just trust that the code "looks right" — the
   Circular Flow Export/Import direction bug (see
   `docs/economics/models/circular-flow.md`) looked completely reasonable in the
   diagram and was backwards.
2. **Does every UI claim (a reading, an insight sentence, a verdict) match what the
   model actually computed**, not what it's supposed to compute in the general case?
   (e.g. a GDP quiz template must use the *actual* Investment figure the current state
   implies — `js/quiz-data.js`'s two guarded `macro-gdp` templates exist specifically
   because "Investment fixed at ₹50B" stops being true once the Financial Market toggle
   is on.)
3. **Does the stated assumption set actually hold in the code**, or has a "temporary"
   simplification silently become a permanent, undocumented one? (e.g. `S = I` in the
   Circular Flow lab is a *stated, correct* simplification for that lab — but it would
   be wrong to quietly reuse the same hardcoded equality in the Multiplier lab, where
   planned S≠I is the entire point.)
4. **Does the answer to a quiz `applyTemplates` question ever get computed twice with
   different formulas** (once in the sim, once in the quiz bank)? It should be computed
   once, by the sim's own `compute()`/`model()`, and read from `metrics` — never
   re-derived independently in `js/quiz-data*.js` (this is why `applyTemplates`
   questions "cannot drift," per `CLAUDE.md`).
5. **Write down the check in a `docs/economics/models/*.md` file** if the concept is
   substantial enough to warrant one (see the template in `docs/economics/README.md`) —
   this is what turns a one-time manual check into a durable, re-checkable record
   instead of tribal knowledge that has to be re-derived from scratch next time someone
   touches the same formula.

## Definition of done (repeated from `CLAUDE.md`, this is the enforceable checklist)

- [ ] Level 1 (`npm run verify`) is green.
- [ ] Level 2 checks above have actually been done, not assumed.
- [ ] `enrichment`/`enrichmentNote` used honestly if the content goes beyond the named
      syllabus topic (`CLAUDE.md` Working Convention 3).
- [ ] The visual (`customRender`/`graphLab` diagram, Plotly chart) is driven BY the
      model's output, never hand-tuned to imply a relationship the model doesn't
      actually produce.
- [ ] No regression in a neighbouring sim that shares engine code (`js/sim-engine.js`,
      `js/graph-lab-engine.js`, `js/quiz-engine.js`) — re-run smoke on at least one
      other sim of the same mode after touching shared code.
