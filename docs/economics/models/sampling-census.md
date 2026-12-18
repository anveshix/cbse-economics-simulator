# Sampling vs Census (`stats-sampling-census`)

Chapter: XI Part A, Unit 2 (Collection of Data) — node `XI-A-U2-COLLECTION`. **Enrichment** (the SE formula goes beyond the named topic). Teacher review needed.

## Model
Illustrative population of N households, income spread σ (₹ thousand). Random sample of n = round(N·p/100), clamped to [2, N].

- SE = (σ/√n) · √((N−n)/(N−1))   (finite-population correction)
- Margin of error (95%) = 1.96 · SE; exactly 0 when n = N (census)
- Survey cost = unitCost · n / 1000 (₹ thousand), linear in n

## Relationships the UI claims (all tested in `tools/test-curriculum.js`)
1. Bigger sample → smaller margin, higher cost.
2. 4× the sample → exactly 4× the cost; margin falls by roughly half (√n law, slightly less because of the correction).
3. Census → zero sampling error, maximum cost.

## Limits (say so to students)
Assumes a *random, representative* sample and known σ; 1.96 is approximate for n < ~30 (the minimum n here is 10). A biased sample is wrong at any size. All numbers are made up, not real survey data.
