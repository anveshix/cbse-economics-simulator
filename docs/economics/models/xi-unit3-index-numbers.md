# XI Part A, Unit 3 — Index Numbers

Taxonomy: WPI, CPI, IIP; uses; inflation and index numbers; Simple Aggregative Method.

## Labs
- `stats-index-numbers` (Data Lab): Simple Aggregative Method, index = ΣP₁ ÷ ΣP₀ × 100.
- `stats-wpi-cpi-iip` (simulator): three named baskets, index = Σ(W × (100 + %Δ)) ÷ ΣW.

## Model of `stats-wpi-cpi-iip`
| Index | Weights (sum 100) | Measures |
|---|---|---|
| WPI | food and other primary goods 23, fuel 13, manufactured goods 64 | wholesale prices, goods only |
| CPI | food 46, fuel 7, manufactured goods 9, housing and services 38 | retail prices, goods and services |
| IIP | mining 14, manufacturing 78, electricity 8 | quantity of output |

Stated simplifications (also on the lab's Concept card):
1. Weights are rounded from the older 2011-12 (WPI, IIP) and 2012 (CPI) base series. The official series were re-based
   in 2026 (CPI base 2024; WPI and IIP base 2022-23) with new weights. The CPI food share is lower in the new series.
   To move to the new weights, change `INDEX_BASKETS` and the quiz template, practice hints and tests that quote them.
2. One price change per group is used for both wholesale and retail trade.
3. Changes are measured since the base year, not per year.

Weighted calculation is shown to explain the named indices; the method the syllabus asks students to calculate is the
Simple Aggregative Method. Tests: `testThreeIndices`. Original wording; teacher review needed.
