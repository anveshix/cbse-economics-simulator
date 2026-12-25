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

- **Index weights are the older series, rounded.** India re-based CPI (2024), WPI and IIP (2022-23) in 2026.
  `stats-wpi-cpi-iip` says so on its Concept card; moving to the new weights needs the official tables
  (`docs/economics/models/xi-unit3-index-numbers.md` lists what to change).
- **Teacher review.** New quiz questions, explanations and Hindi text are original drafts until a teacher checks them.
- **Contemporary figures.** `ied-comparison-neighbours` and `india-poverty` ship editable, labelled illustrative figures,
  not a live official feed.

## 3. Outside the syllabus list, kept as enrichment

Every lab with `enrichment: true` carries an `enrichmentNote` with its reason and shows an "Enrichment" tag in the app.
`tools/test-curriculum.js` checks this.

## 4. Deliberately left out

- **Part C, Project Work** (20 marks, both classes): an independent research task, not a concept to simulate
  (taxonomy Alignment Rule #11).
