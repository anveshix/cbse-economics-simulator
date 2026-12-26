# XII Unit 5: Balance of Payments and Exchange Rate — model notes

Labs: `macro-bop-classify`, `macro-bop-balance`, `macro-exrate-regimes`, `macro-exrate-evaluation`
(plus existing `macro-forex` and `gl-forex-determination`, which cover determination).

## macro-bop-balance
- Trade balance = X_goods − M_goods; invisibles = (services receipts − payments) + net transfers/income.
- Current account = trade balance + invisibles. Overall BoP = CA + capital account + errors and omissions.
- Change in official reserves = overall BoP balance (surplus: reserves rise; deficit: they fall).
- No clamps. Units: $ billion, illustrative numbers.

## macro-forex
- Demand: R = 90 + imports + capital outflow − 0.5Q; supply: R = 40 − exports − capital inflow + 0.5Q.
- Each slider is limited to ±12, so Q = 50 + net shifts stays in [2, 98] and R stays in [41, 89]. No clamps.

## macro-exrate-regimes
- The official rate is limited to 55–70 so that the quantity of dollars demanded at that rate is never negative.
- Demand for $: Qd = (a − R)/0.5 with a = 90 + shock; supply: Qs = (R − 40)/0.5.
- Market-clearing rate = (a + 40)/2 (base ₹65, shock 0).
- Flexible: R = market rate. Fixed: R = official rate. Managed: R = market rate clamped to [peg − band, peg + band] —
  this clamp *is* the policy being taught.
- Change in reserves = Qs − Qd at the rate in force (negative = central bank sells dollars). Fixed with the
  default peg gives −2 × shock; flexible gives 0 by construction.
- Reserves are not capped (a real peg breaks when reserves run out); the reading text says reserves are limited.

## Scope notes
- Cards are original wording; **teacher review needed**.
- Real-world BoP also records primary/secondary income separately and official reserve transactions as the balancing item; the lab folds income into "net transfers and income" for Class XII level.
