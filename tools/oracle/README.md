# Independent answer checker ("oracle")

Roadmap Steps 0, 1, 3 and 6 in [`docs/EXTERNAL_TOOLS_ROADMAP.md`](../../docs/EXTERNAL_TOOLS_ROADMAP.md).

An *oracle* is a second, independent source of the right answer. Here that is three
MIT-licensed Python libraries from the EconViz project:
[`principle-viz`](https://github.com/EconViz/principle-viz) (market models),
[`utility-viz`](https://github.com/EconViz/utility-viz) (consumer choice) and
[`macro-viz`](https://github.com/EconViz/macro-viz) (only its `keynesian` module: the
45° diagram and multiplier rounds). They are
**development-only**: they never reach students, and `npm run verify` does not need Python.

## How it works

```
simulator formulas ──► generate_fixtures.py ──► fixtures/*.json ──► tools/test-oracle.js
 (what the app shows)   (principle-viz solves,     (committed)        (runs inside npm test:
                         checks textbook rules)                        app's compute() must agree)
```

1. `generate_fixtures.py` rebuilds each simulator's curves from the formulas the app
   shows students, and asks principle-viz for the answers.
2. Before writing, it checks those answers against the textbook rules (for example:
   price of a complement up ⇒ demand decreases ⇒ P↓ Q↓). If the app's own formula
   breaks a rule, it stops with an error and writes nothing.
3. `tools/test-oracle.js` (run by `npm test`) feeds the same inputs to the app's
   `compute()` / `graphLab.model()` and fails on any difference in:
   - the numbers (equilibrium price and quantity, shortage or surplus);
   - the direction of change (P up, down or unchanged);
   - the formula text the simulator shows;
   - for Graph Labs, the scenario-button notes ("P↓ and Q↑") and the verdict line;
   - values the oracle says are not defined (`null`: point Ed at Q = 0, the opportunity
     cost of an unattainable point), labels in the readings panel ("Classification" →
     "Elastic", "Position" → "INSIDE the PPC"), and answers quoted in a Practice card.

## What is covered now

| Fixture | Module | Oracle | Syllabus | Sims | Cases |
|---|---|---|---|---|---|
| `xi-micro-u7-market.json` | `xi_micro_u7_market.py` | principle-viz | Class XI · Part B · Units 5–7: market equilibrium, shifts, price ceiling and floor | `micro-supply-demand`, `micro-price-controls`, `gl-market-equilibrium-shifts` | 379 |
| `xi-micro-u5-market-demand.json` | `xi_micro_u5_market_demand.py` | principle-viz (`market_demand`) | Class XI · Part B · Unit 5: individual and market demand schedules (horizontal summation) | `micro-market-demand` (Data Lab) | 49 |
| `xi-micro-u5-consumer-ic.json` | `xi_micro_u5_consumer_ic.py` | utility-viz | Class XI · Part B · Unit 5: consumer's equilibrium by IC and budget line | `micro-indifference-curve`, `gl-consumer-equilibrium-ic` | 205 |
| `xi-micro-u5-u6-elasticity.json` | `xi_micro_u5_u6_elasticity.py` | principle-viz (`point_price_elasticity`, `classify_elasticity`, `elasticity_revenue_schedule`) | Class XI · Part B · Units 5–6: price elasticity of demand (percentage and total-expenditure methods), income/cross contrast, price elasticity of supply | `micro-elasticity`, `micro-elasticity-supply` | 641 |
| `xi-micro-u4-ppc.json` | `xi_micro_u4_ppc.py` | principle-viz (`ProductionPossibilitiesFrontier`) for `micro-ppf`; hand-derived rules for the Graph Lab's quarter circle | Class XI · Part B · Unit 4: PPC, opportunity cost (MRT), efficient / inefficient / unattainable points, growth | `micro-ppf`, `gl-ppc-drag` | 1,002 |
| `xii-macro-u3-income.json` | `xii_macro_u3_income.py` | macro-viz | Class XII · Part A · Unit 3: consumption and saving, APC/MPC, AD = AS, multiplier, excess and deficient demand | `macro-multiplier`, `macro-inflation-gap`, `gl-ad-as-equilibrium`, `gl-consumption-saving`, `macro-propensity` (Data Lab) | 420 |

**Tolerances.** principle-viz solves straight lines exactly, so its fixture uses an
absolute tolerance of 1e-9. utility-viz finds the best bundle by numerical optimisation
(scipy SLSQP, a different method from the app's closed-form formulas). Over 252 test
bundles it agreed with the exact answer to within 1.4e-6 (relative), so its fixture adds
`relTolerance: 1e-5`. That is still far tighter than any real modelling error.
macro-viz's Keynesian cross is closed-form like the app, so its fixture is exact
(1e-9); its value is a separately written model plus the textbook rules checked
before writing. `macro-propensity` fits the consumption line with `numpy.polyfit`
(least squares by a different method from the app's loop).

## When a test fails

- **You did not mean to change the economics:** the app has a bug. Fix the app.
- **You changed a model on purpose:** update `generate_fixtures.py` to match the new
  formula, regenerate, and review the JSON diff. Each case is one line, so you can see
  exactly which answers moved.

## Regenerating

```bash
python3 -m venv .venv
.venv/bin/pip install -r tools/oracle/requirements.txt
npm run oracle:fixtures        # = .venv/bin/python tools/oracle/generate_fixtures.py
npm test
```

The pins in `requirements.txt` make regeneration byte-for-byte repeatable: if nothing
changed, the JSON does not change.

## Adding the next chapter

Add a module next to the others (e.g. `xii_macro_u5_bop.py`) with a `FILENAME` and a
`build()` that returns the fixture. Inside it, for each simulator:
1. transcribe the shown formulas, with a comment saying where they come from;
2. call `require(...)` (from `common.py`) for each textbook rule the simulator teaches;
3. return `{kind, model, formulaText, directionMetrics?, checkScenarioNotes?, cases}`,
   where `kind` is `simulator`, `graphlab` or `datalab` (inputs go in as `{rows: [...]}`).
   A case may carry `expectMetrics` (numbers, booleans, strings or number arrays),
   `expectDirection`, `scenario`, `expectNoteWords`, `expectVerdictWords`, `expectNull`
   (metrics that must be null) and `expectReadings` ({readings label: exact text}); a sim
   may carry `practiceWords` (phrases its Practice card must contain).

Add the module to `CHAPTERS` in `generate_fixtures.py` and its package to
`requirements.txt`. `test-oracle.js` reads every `fixtures/*.json`, so it needs no change.
