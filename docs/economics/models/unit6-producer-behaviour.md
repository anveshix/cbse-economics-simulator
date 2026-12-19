# Models: Class XI Unit 6 — Producer Behaviour and Supply (audit additions)

Syllabus ids: `XI-B-U6-PRODUCTION`, `-COST`, `-REVENUE`, `-PRODUCER-EQ`, `-SUPPLY`.

## `micro-producer-costs` — product view
TP = 30L² − L³, AP = 30L − L², MP = 60L − 3L². MP peaks at L = 10 (300), AP peaks at L = 15 where MP = AP,
MP = 0 and TP is at its maximum (4000) at L = 20. TP is drawn on a right axis. The AP/MP axis was clipped at 260,
which cut off the MP peak of 300; it now runs to 340. Reading: "MP > 0: TP rises / MP = 0: TP maximum / MP < 0: TP falls".

## `micro-total-costs` (new)
TVC = 24Q − 3.6Q² + 0.2Q³, MC = TVC′ = 24 − 7.2Q + 0.6Q² (minimum at Q = 6, MC = 2.4 > 0), TC = TFC + TVC.
TC − TVC = TFC at every Q; raising TFC moves TFC and TC only — TVC and MC never change (ΔTC = ΔTVC).
Tangents to TC and TVC at Q have the same slope (MC). The inflexion of TVC/TC is at Q = 6.

## `micro-revenue-curves` (new)
AR = 100 − 5Q, TR = 100Q − 5Q², MR = 100 − 10Q (slope of TR). TR rises while MR > 0, peaks at Q = 10 where
MR = 0 (TR = 500), falls when MR < 0; MR < AR at every Q > 0. Price-taker: AR = MR = P, TR = P·Q (no maximum).

## `micro-market-supply` (new, data lab)
Market Qs = ΣQs at the same price (horizontal summation); kinks where a further firm starts supplying; law of
supply checked firm by firm (a higher price must not bring a lower quantity). Number of firms is the determinant.

## `micro-elasticity-supply-methods` (new)
Es = %ΔQs ÷ %ΔP from the starting point. Three straight lines with the same slope (ΔQ = 2 per ₹1):
Q = 20 + 2P (cuts quantity axis, Es < 1), Q = 2P (origin, Es = 1 for every price pair),
Q = 2P − 20 (cuts price axis, Es > 1). Vertical: Es = 0. Horizontal: Es = ∞ (`EsInfinite`, `Es = null`).
Same price → "Not defined". Tests: `tools/test-curriculum.js` blocks 10i–10k.

## `gl-supply-movement-shift`
Added determinants named in the concept text but missing as controls: price of other goods the firm could make
(↑ ⇒ SS left) and expected future price (↑ ⇒ SS left, stock is held back).
