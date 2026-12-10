# Hand-drawn explainer sheets (tinycharts)

`explainers/*.html` are hand-drawn, step-by-step picture pages that a sim opens
from its **✏️ Picture story** button (top bar; `sim.explainer` names the page).
Each page is one self-contained HTML file: no network, works offline, opens in
a new tab.

They are drawn with the **fan-made tinycharts generator**,
<https://github.com/tunglt1810/tinycharts>. Like the Python oracle, it is a
**development-only** tool: the app, `npm test` and `npm run verify` never need
it. Only the built pages and their sources are committed.

## Licence: read before you add a sheet

- The generator is under the **PolyForm Noncommercial License 1.0.0**
  (<https://polyformproject.org/licenses/noncommercial/1.0.0>). We may use it
  because EconSim Pro is free and non-commercial, for learning. **If EconSim Pro
  is ever sold, paid for, or used commercially, these pages must be removed or
  redrawn without the generator.**
- Every copy of a page must carry the terms (URL) and this line:
  `Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810)`.
  `make.js` writes both into each page (an HTML comment and a visible credit
  line), and `tools/test-explainers.js` fails if they are missing.
- A page also contains, from the generator, statechart-art (MIT, Kevin T. Ngo),
  pele (MIT, kepano) and the fonts Young Serif, Gaegu and DM Sans (SIL OFL
  1.1). See `THIRD_PARTY_NOTICES.md`.
- The generator is a reconstruction of April Zhu's tinycharts. **No rights to
  the tinycharts design or name are given.** Do not call these pages
  "tinycharts" in the app; the button says "Picture story".
- Do not copy the generator's code into `js/` or the app runtime.

## The sheets

| Sheet | Opened from | Syllabus | What it shows |
|---|---|---|---|
| `multiplier-rounds` | `macro-multiplier` | Class XII Part A, Unit 3 (Determination of Income and Employment), `XII-A-U3-MULTIPLIER` | A ₹20B order for a new factory, then round after round: firms make goods → wages and profits → 1 − MPC saved at the bank → MPC spent at the shops → the next round. Rounds of ₹1B or more are walked one by one; the rest is added in one go. Ends at ΔY = k × ΔI and ΔS = ΔI. MPC 0.8 (k = 5) or 0.6 (k = 2.5, the sim's default). |
| `money-creation` | `macro-money-creation` | Class XII Part A, Unit 2 (Money and Banking), `XII-A-U2-CREATION` | A household deposits ₹5,000 of new cash, then deposit after deposit: into a bank → LRR share kept in reserve → the rest lent → spent at a shop, which banks it as the next deposit. Deposits of ₹1,000 or more are walked one by one; the rest is added in one go. Ends at deposits = ₹5,000 × 1/LRR, reserves = ₹5,000, loans = the difference. LRR 20% (multiplier 5, the sim's default) or 10% (multiplier 10). Lettering writes rupees as "Rs" with Indian digit grouping. |
| `circular-flow` | `macro-gdp` (2-Sector) | Class XII Part A, Unit 1 (National Income and Related Aggregates), `XII-A-U1-CIRCULAR-FLOW` | Money round the loop, clockwise: households → goods market → firms → factor market → households; goods and factor services go the other way (dashed). Banks off: Y = C = Rs 90B. Banks on: households save Rs 30B, the banks lend it to firms as investment, so the goods market still sees C + I = Y = Rs 120B. Two stacked bars ("earned" C + S, "spent" C + I) show the identity. |
| `national-income` | `macro-national-income-methods` (Data Lab) | Class XII Part A, Unit 1 (National Income and Related Aggregates), `XII-A-U1-METHODS` | A Sankey of the lab's default rows (farmer → flour mill → bakery), every band to scale: all sales Rs 520 → value added Rs 260 (the other Rs 260 was bought from other firms and is already counted) → wages 85, rent 25, interest 20, profit 130 → households spend Rs 260 on bread. "next rupee" follows one rupee in ten through its bands; "pay the mill workers more" moves Rs 20 from the mill's profit to wages and GDP stays 260. A row of pictures below shows wheat, flour and bread changing hands. |

## Files

For each sheet `<name>` in `sheets/`:

- `<name>.mmd`: the statechart (Mermaid `stateDiagram-v2`): states, events, guards.
- `<name>.js`: the drawing and the buttons (`draw(seed)`, `init(ctx)`), using
  the generator's kit. All lettering on the sheet is English (a generator rule).
  Keep the model (constants and pure functions such as `EFFECT`) at the top
  level: `tools/test-explainers.js` loads it without the kit and checks it
  against the sim.
- `<name>.check.mjs`: the rules the statechart must keep (2–3 rules, plus the
  built-in "every step can happen"), checked over every reachable state.
- `<name>.json`: the rule result, written by the check. Committed.

## Build

You need [Bun](https://bun.sh) ≥ 1.1, a clone of the generator, and Chromium
for the audit (Playwright's own, or set `CHROME`).

```bash
git clone https://github.com/tunglt1810/tinycharts /tmp/tinycharts
(cd /tmp/tinycharts && bun install)          # "cozy" may fail; it is only for their site
TINYCHARTS_DIR=/tmp/tinycharts node tools/tinycharts/make.js            # every sheet
TINYCHARTS_DIR=/tmp/tinycharts node tools/tinycharts/make.js multiplier-rounds --png /tmp/pics
```

`make.js` does what the generator's `make.mjs` does, in real time:

1. **Rules.** Runs `<name>.check.mjs` with Bun. Every rule must hold.
2. **Build.** `build.mjs --logic` into `explainers/<name>.html` (the "Show the
   logic" panel lists the rules), then adds the licence notice, the page title
   (`TITLES` in `make.js`) and the link back to the app.
3. **Audit.** Opens the page in Chromium with `#audit=all`: no text on top of
   other text, a mark for every state, the whole story plays, no page errors,
   and no request leaves the file. `--png DIR` saves a picture of each state.

The generator's own `make.mjs` audit relies on Chrome's virtual time and can
run for over ten minutes on a slow machine, so `make.js` does not use it.

After a build, run `npm test`: `tools/test-explainers.js` checks the notice,
that the page is self-contained and built from the current source, that every
rule holds, that a sim opens it, and the economics (for `multiplier-rounds`:
ΔI and both MPCs are settings of the sim, k and every round equal the sim's
`compute()`, spending + saving = income after each round, total ΔY = the sim's
ΔY, and new saving = ΔI; for `money-creation`: the deposit and both LRRs are
settings of the sim, the multiplier, every deposit and Total Money Created equal
`compute()`, reserves + loans = deposits after each deposit, and reserves end at
the first deposit; for `circular-flow`: C and S are the sim's defaults, Y, C, S, I
and GDP equal the sim's 2-sector metrics with banks off and on, and one round of
the sheet's steps passes on all of Y at every stop; for `national-income`: the
firms are the lab's default rows, value added and incomes equal the lab's
`GDP_VA` and `GDP_Income` and total profit its implied total profit, with and
without the raise, and every rupee runs inside the bands it passes through). If you change a sim's model,
rebuild its sheet.

## Adding a sheet

1. Pick a type that suits the idea (`/tmp/tinycharts/tinycharts/references/`):
   cycle, sankey, stock-and-flow, decision-tree, flowchart, funnel, break-even,
   quadrant, bands. Start from its example in `tinycharts/examples/`.
2. Use the numbers of the sim it explains. Mark anything outside CBSE 030 as
   enrichment, as in the app.
3. Write `<name>.mmd`, `<name>.js`, `<name>.check.mjs`; add a title to `TITLES`
   in `make.js`; set `explainer: '<name>'` on the sim; add the economics checks
   to `tools/test-explainers.js`.
4. Build, look at every state's picture, run `npm run verify`.
