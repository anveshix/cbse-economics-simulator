# Remaining content gaps

All 59 syllabus topics have at least one interactive lab (`reports/SYLLABUS_COVERAGE_REPORT.md`). This page lists what
is still thinner than that number suggests. Update it when a gap closes.

## 1. Gaps that have closed

| Topic | Was text only | Now a lab |
|---|---|---|
| Index numbers (XI Unit 3) | WPI, CPI, IIP | `stats-wpi-cpi-iip`: three weighted baskets |
| Money and banking (XII Unit 2) | repo, reverse repo, bank rate, open market operations | `macro-policy-rates`, `macro-reserve-instruments` |
| Collection of data (XI Unit 2) | census against sample | `stats-sampling-census` |
| Balance of payments (XII Unit 5) | fixed and managed floating rates | `macro-exrate-regimes`, `macro-exrate-evaluation` |
| Government budget (XII Unit 4) | objectives of the budget | `macro-budget-objectives` |

## 2. Still open

- **CPI split outside food is an estimate.** `stats-wpi-cpi-iip` uses the 2026 weights for WPI, IIP and CPI food; how the
  rest of the CPI divides into fuel, goods and services needs the official item table
  (`docs/economics/models/xi-unit3-index-numbers.md`).
- **Teacher review.** New quiz questions, explanations and Hindi text are original drafts until a teacher checks them.
- **Contemporary figures.** `ied-comparison-neighbours` and `india-poverty` ship editable, labelled illustrative figures,
  not a live official feed.

## 3. Outside the syllabus list, kept as enrichment

Every lab with `enrichment: true` carries an `enrichmentNote` with its reason and shows an "Enrichment" tag in the app.
`tools/test-curriculum.js` checks this.

## 4. Deliberately left out

- **Part C, Project Work** (20 marks, both classes): an independent research task, not a concept to simulate
  (taxonomy Alignment Rule #11).
