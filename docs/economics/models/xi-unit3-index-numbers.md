# XI Part A, Unit 3 — Index Numbers

Taxonomy: WPI, CPI, IIP; uses; inflation and index numbers; Simple Aggregative Method.

## Labs
- `stats-index-numbers` (Data Lab): Simple Aggregative Method, index = ΣP₁ ÷ ΣP₀ × 100.
- `stats-wpi-cpi-iip` (simulator): three named baskets, index = Σ(W × (100 + %Δ)) ÷ ΣW.

## Model of `stats-wpi-cpi-iip`
| Index | Weights (sum 100) | Measures |
|---|---|---|
| WPI | primary articles ("food") 23, fuel 14, manufactured goods 63 | wholesale prices, goods only |
| CPI | food 37, fuel 8, manufactured goods 15, housing and services 40 | retail prices, goods and services |
| IIP | mining 11, manufacturing 76, electricity, gas and water 13 | quantity of output |

Published weights of the 2026 series these are rounded from (read through search results on 25 Dec 2026, because the
government sites could not be opened directly; check against the official tables when reviewing):
- WPI, base 2022-23: primary articles 22.76, fuel and power 14.11, manufactured products 63.13
  (https://eaindustry.nic.in/uploaded_files/wpi/Brief_Note_on_Methodology_for_WPI_and_PPI.pdf).
- IIP, base 2022-23: mining 11.05, manufacturing 76.06, electricity and gas 10.87, water and waste 2.02
  (https://pwonlyias.com/current-affairs/new-index-of-industrial-production-series/).
- CPI, base 2024: food and beverages 36.75 (https://www.pib.gov.in/PressReleasePage.aspx?PRID=2227012).
  **Fuel 8, goods 15 and services 40 are this lab's estimate**: the CPI table joins housing with fuel (17.67), and no
  separate fuel weight was found.

Stated simplifications (also on the lab's Concept card):
1. Weights are whole numbers, and the CPI split outside food is an estimate.
2. One price change per group is used for both wholesale and retail trade.
3. Changes are measured since the base year, not per year.
To change a weight, edit `INDEX_BASKETS` and the quiz, practice hints and tests that quote it.

Weighted calculation is shown to explain the named indices; the method the syllabus asks students to calculate is the
Simple Aggregative Method. Tests: `testThreeIndices`. Original wording; teacher review needed.
