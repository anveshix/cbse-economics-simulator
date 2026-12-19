# Unit 7 — Perfect Competition, Market Equilibrium, Price Controls (XI Part B)

Scope per taxonomy §10: perfect competition (meaning, features); market equilibrium (demand–supply interaction); effects of shifts in demand and supply (**short run only**); simple applications — price ceiling and price floor.

## micro-pc-features (explorer)
Eight situation cards: four "which feature is at work" and four "which feature is missing" (many buyers/sellers, identical products, free entry/exit, perfect information). Original wording; teacher review needed.

## micro-price-taker (simulator)
- Market: D: P = 100 − 1.2Q + shift; S: P = 20 + 0.8Q + shift. Base equilibrium P = 52, Q = 40.
- One of N equal firms supplies Q*/N. If it doubles output, supply shifts right by Δ = Q*/N and the price falls by ΔP = b·d/(b+d) · Δ (b = 1.2, d = 0.8). This shrinks ∝ 1/N — the lab's evidence for price-taking.
- Firm view: demand is horizontal at P*. Asking above P* ⇒ sells 0 (identical goods, informed buyers); asking below ⇒ same sales, less revenue.
- Tests: 10m in tools/test-curriculum.js.

## micro-price-controls (extended)
- New control `kind` (auto / ceiling / floor). `auto` keeps the legacy rule (control price below Pe = ceiling, above = floor) so oracle fixtures stay valid.
- Binding: ceiling binds iff ceiling < Pe; floor binds iff floor > Pe. A non-binding control leaves price, quantity and gap unchanged (gap = 0).
- When binding, quantity actually traded = min(Qd, Qs) — the short side.
- Tests: 10l.

## Reused existing labs
`micro-supply-demand` (equilibrium + determinants), `gl-market-equilibrium-shifts` (all single and double shifts, indeterminacy; unitTitle corrected to the taxonomy label).
