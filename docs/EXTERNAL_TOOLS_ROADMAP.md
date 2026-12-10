# External graph tools: what to use, where, and in what order

Checked on 2026-12-06 against the GitHub repos and against
`curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md`.

## 1. The short answer

EconSim Pro runs in the browser as plain JavaScript, with Plotly charts and hand-built SVG.
None of the tools below can be added to it directly:

- The **EconViz** packages (Python) and **econocharts** (R) make **static pictures** on a
  developer's computer. They cannot draw a live graph that a student drags in the browser,
  and the app already does that.
- **IB-EconGraph-AI** is a separate React + TypeScript app under the **AGPL-3.0** licence.
  If you copy its code, you must release the whole of EconSim Pro under AGPL.

So use them in three ways:

1. **As an answer checker.** Ask the tool for the correct numbers (equilibrium, shortage,
   tangency point, multiplier) and test that the app's JavaScript gets the same numbers.
   This is the "economic validation" level that `CLAUDE.md` requires.
2. **As a source of ideas** for features the app is missing.
3. **As a style guide** for the textbook look (direct curve labels, dotted guide lines to
   the axes, the old curve drawn heavy and the new one thin). The Graph Labs already follow
   this style.

## 2. Each tool

| Tool | Licence / status | Verdict |
|---|---|---|
| `EconViz/principle-viz` (Python) | MIT. Updated Oct 2026. | **Use it.** Covers demand/supply, shifts, price ceiling and floor, PPF, elasticity, and market demand as a horizontal sum. Best checker for Class XI micro. |
| `EconViz/utility-viz` (Python) | MIT. 2.0 beta. | **Use it** for one chapter: indifference curves, the budget line and consumer equilibrium. |
| `EconViz/macro-viz` (Python) | MIT. 1.0 beta. | **Use part of it:** consumption function, Keynesian cross, multiplier rounds. **Do not use** its AD–AS, IS–LM or money-market models. They are not in CBSE 030, and its AD–AS is a price-level model, not the CBSE AD = AS (45°) diagram. |
| `R-CoderDotCom/econocharts` (R) | MIT. No updates since 2021. | **Skip.** It mostly repeats what principle-viz does. Pick one language. Python covers more. |
| `Sukarth/IB-EconGraph-AI` | **AGPL-3.0**. Built for IB, not CBSE. | **Ideas only. Never copy its code.** Ideas worth taking: save a graph as PNG/SVG, and later a "draw your own diagram" practice. Much of its content (externalities, tax incidence, welfare loss) is outside CBSE 030. |
| Excel / Google Sheets | — | **Use it** for Statistics and Project Work. The app should let students move data in and out of a spreadsheet (CSV). |

Topics that these tools cover but CBSE 030 (2026–27) does not include: consumer and producer
surplus, deadweight loss, tax incidence, externalities, Laffer curve, IS–LM, AD–AS with a
price level. If one of them is ever added, it must carry `enrichment: true` with an
`enrichmentNote` (Alignment Rule #14).

## 3. Step-by-step plan, chapter by chapter

Do one step at a time. Each step ends with `npm run verify` green and the economic check
written into `docs/economics/validation/`.

**Progress:** ✅ Step 0 · ✅ Step 1 · ✅ Step 2 · ✅ Step 3 · ✅ Step 4 · ✅ Step 5 · ✅ Step 6 · ✅ Step 7 · ✅ Step 8 · only the optional Step 9 is left.

### Step 0: One-time setup (the checker) — ✅ done
See `tools/oracle/README.md`. As built: `tools/oracle/generate_fixtures.py`,
`tools/oracle/requirements.txt` (exact pins), `tools/test-oracle.js` (run by `npm test`),
`npm run oracle:fixtures`. Each package is pinned in the step that first uses it:
`principle-viz` (Step 1), `utility-viz` (Step 3), `macro-viz` (Step 6).
One Python module per chapter (`tools/oracle/xi_micro_*.py`).

Original plan:
- Add `tools/oracle/` with a small Python script and `requirements.txt` that pins
  `principle-viz`, `utility-viz` and `macro-viz`.
- The script writes the reference answers to JSON files in `tools/oracle/fixtures/`, and
  those files are committed.
- `tools/test-curriculum.js` reads the JSON and compares it with each sim's `compute()`.
- Python is needed **only to regenerate the fixtures**. `npm run verify` still works without
  Python, and nothing Python-based ever reaches students. The app keeps its no-build setup.

### Class XI · Part B · Introductory Microeconomics
| Step | Unit / topic | Sims involved | Tool | What to do |
|---|---|---|---|---|
| 1 ✅ | U7 Market equilibrium, shifts, price ceiling and floor | `micro-supply-demand`, `micro-price-controls`, `gl-market-equilibrium-shifts` | principle-viz | **Done.** 379 cases (`tools/oracle/fixtures/xi-micro-u7-market.json`): equilibrium P and Q, direction of every shift, shortage/surplus over the full control grid, and the Graph Lab's five scenario notes and verdicts. All three sims agreed with the oracle; no app change was needed. The "mark the gap on the control-price line" idea was already in the app (the purple bracket in `micro-price-controls`, the arrow in the Graph Lab). |
| 2 ✅ | U5 Individual vs market demand (was in the syllabus, missing from the app) | new Data Lab `micro-market-demand` | principle-viz | **Done.** Students type up to three households' demand schedules; the lab adds them sideways (at the same price) into the market schedule and curve, flags a broken law of demand or a repeated price, and names each kink (the price band where another household starts buying). 49 cases (`tools/oracle/fixtures/xi-micro-u5-market-demand.json`): the market schedule, the quantities at the highest and lowest price, buyers at the top price and every kink band, from principle-viz's `market_demand` (horizontal summation of linear demands). Textbook rules checked before writing: market = sum of the households at each price, it never falls when the price falls, and it gains at least as much as any one household (flatter curve). 10 mutations tried, all caught. Hindi, quiz bank and a Sheets check (`=SUM(B2:D2)`) in Practice included. |
| 3 ✅ | U5 Consumer equilibrium: IC and budget line | `micro-indifference-curve`, `gl-consumer-equilibrium-ic` | utility-viz | **Done.** 205 cases (`tools/oracle/fixtures/xi-micro-u5-consumer-ic.json`), solved by utility-viz's numerical optimiser (relative tolerance 1e-5). Textbook rules checked before writing: whole income spent, MRS = Px/Py at E, E beats nearby affordable bundles, MRS diminishing along the IC, both goods normal, law of demand, X* and Y* proportional to income, and each scenario note (parallel/swivel, outward/inward). Both sims agreed with the oracle. App changes to the Graph Lab: MRS is now computed from the IC (MUx/MUy = Y/X) instead of copying Px/Py; the original budget line and old E stay on the diagram after any change (E → E₁); a note says when E lies beyond the axes; the income handle now stays on the budget line when the line is clipped. Both sims already drew three ICs, so nothing was added there. |
| 4 ✅ | U5 / U6 Price elasticity of demand and of supply | `micro-elasticity`, `micro-elasticity-supply` | principle-viz | **Done.** 641 cases (`tools/oracle/fixtures/xi-micro-u5-u6-elasticity.json`): point Ed at every price ₹5–95 for 0–5 substitutes, Ey and Exy, Es for all three time periods, and the Classification label each one shows, from principle-viz's `point_price_elasticity` and `classify_elasticity`; the unit-elastic price and maximum total expenditure from `elasticity_revenue_schedule`. Textbook rules checked before writing: Ed < 0, more substitutes ⇒ more elastic, \|Ed\| = 1 exactly at the midpoint (half the choke price), elastic above and inelastic below it, TE falls with a price rise when elastic and rises when inelastic, a supply line cutting the quantity axis has Es < 1 and one cutting the price axis Es > 1, and Es(market) < Es(short) < Es(long). App changes: the demand lab now shows the **total-expenditure method** (TE = P × Q and what a small price rise does to TE — the second measurement method the CBSE unit names); its Practice hint said Ed = −1 "around ₹36–38" with 1 substitute, but the real answer there is ₹62.5 (not on the slider) — it now asks for 2 substitutes, where Ed = −1 at ₹50; the static formula said Q = 50 − 0.5P, which matched no slider setting; the demand line no longer runs to negative quantities past the choke price; "unit elastic" is tested with the same 1e-9 tolerance as principle-viz. 17 planted errors across Steps 4–5, all caught by the oracle; the old tests caught only 7 of them (5 of those with a single assertion) and missed 10. |
| 5 ✅ | U4 PPC and opportunity cost | `micro-ppf`, `gl-ppc-drag` | principle-viz (+ hand-derived rules) | **Done.** 1,002 cases (`tools/oracle/fixtures/xi-micro-u4-ppc.json`). `micro-ppf`'s Y = C − X²/C is principle-viz's `ProductionPossibilitiesFrontier(C, C, curvature 2)`: frontier Y, MRT (`opportunity_cost_x`) and whether each plotted point is efficient, inefficient or unattainable (`assess`) agree for 7 endowments × every X × 3 point types. `gl-ppc-drag` draws a quarter circle, which principle-viz cannot, so it is checked against hand-derived rules (y = √(R² − x²), MRT = x/y confirmed by a numerical derivative, the same on/inside/outside test as `assess`). Textbook rules checked before writing: the PPC meets both axes and slopes down, MRT rises with X, the Y given up for one more whole unit of X lies between the MRTs at both ends, growth moves the whole curve out. App changes: in the Graph Lab a point on the X-axis beyond the curve's end (e.g. X = 35 with resources −10) was called **ON the PPC** — it is now unattainable; its readings showed an opportunity cost (the MRT) even for points inside or outside the curve, contradicting its own Practice hint ("zero at an interior point") — now 0 inside, "not defined" outside, matching `micro-ppf`; MRT is "not defined" where the curve is vertical or absent instead of ∞. `micro-ppf`'s Practice range now stops at X = 20 (the default endowment caps X there), and its insight no longer promises "one more unit of X" when every resource already makes X. A quiz question that marked "zero opportunity cost" wrong for an inside point was fixed, and two new quiz templates (frontier Y; total-expenditure method) end a rare flaky test. |
| — | U6 Cost, revenue and producer equilibrium | `micro-producer-costs`, `micro-revenue-producer-equilibrium` | none | None of these tools model cost curves well. Keep the existing tests. |

### Class XII · Part A · Introductory Macroeconomics
| Step | Unit / topic | Sims involved | Tool | What to do |
|---|---|---|---|---|
| 6 ✅ | U3 Consumption function, APC/MPC, AD = AS, investment multiplier | `macro-propensity`, `gl-consumption-saving`, `macro-multiplier`, `macro-inflation-gap`, `gl-ad-as-equilibrium` | macro-viz (`keynesian` module only) | **Done.** 420 cases (`tools/oracle/fixtures/xii-macro-u3-income.json`). Textbook rules checked before writing: k − \|kt\| = 1, ΔY = k·ΔA, round 1 = ΔI + ΔG − MPC·ΔT and each round = MPC × the last, the rounds add up to ΔY, balanced budget raises Y by ΔG, gap × k = Y* − Y_F, closing the gap returns Y to Y_F, APC + APS = 1, S = 0 and C = Y at break-even, APC falls as Y rises, fitted MPC = ΔC/ΔY for straight-line data. All five sims agreed on the numbers. App changes: the multiplier sim now lists the **multiplier rounds** (first five, then the total) and the old equilibrium, and its axes grow so both equilibria stay visible at high MPC; the consumption–saving lab's saving arrow now measures the real gap between C and the 45° line, its "break-even" banner appears only when S really is 0, and points beyond the axes are hidden with a note; the AD–AS lab no longer pins an off-chart E at the edge, and labels E "unattainable" beyond Y_F. |
| — | U1–U2 National income, U2 Money and banking, U4 Budget, U5 BoP/forex | existing labs | none | These are accounting or data topics. The tools do not help here. |

### Class XI · Part A · Statistics for Economics (and Project Work, both classes)
| Step | Topic | Sims involved | Tool | What to do |
|---|---|---|---|---|
| 7 ✅ | All Data Labs | all 9 Data Labs (`stats-*`, `macro-national-income-methods`, `macro-propensity`, `micro-market-demand`, `ied-comparison-neighbours`) | Excel / Sheets | **Done.** `js/datalab-engine.js` has **⬆ Import CSV** and **⬇ Download CSV** under every table. The file's header row is the column labels (with units), so it reads well in Sheets; on import, headings are matched by id or by English/Hindi label, unmatched columns are read by position, and a file without a header works too. Handles a UTF-8 BOM, CRLF, `;` or tab separators, quoted commas, `₹1,250` and a decimal comma; respects each lab's min/max rows and says what it did. Text that looks like a formula (`=`, `+`, `-`, `@`) is written with a leading `'` so it never runs in Sheets. The Practice card of seven labs now gives the matching formula: `AVERAGE`/`MEDIAN`/`MODE` (+`MODE.MULT`), `CORREL` and a rank/d² sheet for Spearman, `SUM(C:C)/SUM(B:B)*100`, `COUNTIFS` for a class, share and pie angle, `SLOPE`/`INTERCEPT` for MPC, `SUM` for GDP. While checking these, `stats-correlation` turned out to skip NCERT's repeated-ranks correction ((m³ − m)/12 added to Σd²); fixed, with a hand-worked test (rs = 0.65). |
| 8 ✅ | Every graph (Project Work) | all modes with a graph | Plotly (already in the app) | **Done.** New `js/graph-export.js`: **🖼️ Save PNG** and **SVG** buttons in the sim screen's top bar. Simulator and Data Lab charts go through Plotly's own `Plotly.downloadImage` (PNG at 2×, or SVG), no new library. Graph Labs and the circular flow are hand-built SVG: the live diagram is copied with its CSS styles written onto each element (so the file looks the same in Word/Docs/a browser), drag handles left out, a white background added; a Graph Lab in Holo mode is saved in the plain textbook look. PNG for these is drawn from the same SVG at 2×. Files are named `<sim-id>-<date>.png/svg`. Buttons are disabled on Concept Explorers (no graph). Checked in a real headless Chromium: Plotly PNG/SVG and Graph Lab SVG/PNG all download and render correctly. Idea from IB-EconGraph-AI; no code copied. |

### Class XII · Part B · Indian Economic Development
No tool here helps. IED is timelines and data. Step 7 (CSV) lets students bring in their own
current figures, which matches Alignment Rule #15.

### Hand-drawn explainer pages (added 2026-12-10)

| # | Topic | Sims | Tool | What to do |
|---|---|---|---|---|
| 10 ✅ | XII-A U3 Investment multiplier (first sheet) | `macro-multiplier` | fan-made tinycharts generator (`tunglt1810/tinycharts`, PolyForm Noncommercial 1.0.0) | **Done.** A development-only generator, like the oracle: `tools/tinycharts/make.js` checks each sheet's statechart rules, builds one self-contained HTML page into `explainers/`, and audits it in Chromium (no overlapping text, every state drawn, the story plays, no network). The multiplier sim's new **✏️ Picture story** link opens `explainers/multiplier-rounds.html`: a ₹20B factory order, then round after round (firms make goods → wages and profits → 1 − MPC saved → MPC spent → next round), rounds under ₹1B added in one go, ending at ΔY = k × ΔI and ΔS = ΔI; MPC 0.8 or 0.6. Rules checked over every reachable state: spending + saving = income, only rounds of ₹1B+ are walked (a planted bug in the guard breaks it), the equilibrium is k × ΔI with saving = ΔI. `tools/test-explainers.js` runs the sheet's model against `compute()` (k, every round, total ΔY) and checks the licence notice, offline-ness and that the page is current; 7 planted errors, all caught. Allowed only because the app is free and non-commercial; the page shows the Required Notice. Next candidates: national income as a Sankey, forms of market (decision tree). Sheet lettering is English only; the link is bilingual. See `tools/tinycharts/README.md`. |
| 11 ✅ | XII-A U2 Money creation by the commercial banking system | `macro-money-creation` | the same generator | **Done.** `explainers/money-creation.html`, opened by the money-creation sim's **✏️ Picture story** link: a household deposits ₹5,000 of new cash, the bank keeps the LRR share in reserve and lends the rest, the borrower spends it at a shop and the shop banks it, so it becomes the next deposit. Deposits of ₹1,000 or more are walked one by one (8 at LRR 20%, 16 at 10%), the rest added in one go, ending at deposits = ₹5,000 × 1/LRR, reserves = ₹5,000 and loans = the difference. LRR 20% (the sim's default, multiplier 5) or 10% (multiplier 10). Rules checked over every reachable state: reserves + loans = deposits with reserves = LRR × deposits, only deposits of ₹1,000+ are walked (a planted bug in the guard breaks it), the end state above. `tools/test-explainers.js` checks it against `compute()` (multiplier, every round, Total Money Created) and walks the sheet's own steps; 4 of 5 planted errors caught (the fifth, `>` for `>=` at the ₹1,000 cut-off, changes nothing because no deposit is exactly ₹1,000). The page assumes the textbook case: banks keep only the legal reserve, and every loan comes back as a deposit. |
| 12 ✅ | XII-A U1 Two-sector model and the circular flow | `macro-gdp` | the same generator | **Done.** `explainers/circular-flow.html`, opened by the circular-flow sim's **✏️ Picture story** link. Money goes round clockwise (households → goods market → firms → factor market → households) while goods and factor services go the other way on a dashed inner ring. With banks off, Y = C = ₹90B; with banks on, households save ₹30B, the banks lend it to firms as investment and the goods market still sees C + I = Y = ₹120B. Rules checked over every reachable state: every stop passes on all it receives (banks pass on S = I), and Y = C / Y = C + S = C + I (removing the "banks on" guard breaks the first). `tools/test-explainers.js` checks it against the sim's 2-sector `customRender()` metrics and walks a round; 5 of 5 planted errors caught. **Building it found a sim bug:** with the Financial Market on in the 2-sector model, Factor Payments stayed at its own slider, so the defaults showed Y = 100 while households spent 90 and saved 30 — against the Y = C + S identity in `docs/economics/models/circular-flow.md`. Factor Payments is now set to C + S there (with a reading row in English and Hindi saying why), and a sweep test over 660 slider settings keeps it. |
| 13 ✅ | XII-A U1 Methods of measuring national income | `macro-national-income-methods` | the same generator | **Done.** `explainers/national-income.html`, opened by the National Income Data Lab's **✏️ Picture story** link. A Sankey of the lab's default rows, every band to scale: farmer, mill and bakery sell ₹520 in all; ₹260 of it was bought from other firms, so value added is ₹260 (100 + 60 + 100); it is paid out as wages 85, rent 25, interest 20 and profit 130 (= ₹260, the income method); households spend ₹260 on bread (the expenditure method). "next rupee" follows one rupee through its bands; "pay the mill workers more" moves ₹20 from profit to wages and GDP does not change (the lab's practice task). Rules checked over every reachable state: the three methods give one total, profit is what is left, bought-in goods are not counted again, each rupee keeps to its band (removing a guard breaks the last two). `tools/test-explainers.js` checks it against the lab's `calculate()` with and without the raise; 4 of 5 planted errors caught (the fifth changed the size of the raise, which the page's message now computes rather than states). No sim bug found. Forms of market is not drawn: the syllabus scopes `micro-market-structures` to perfect competition only. |

### Later (big, optional)
- **Step 9 — "Draw it yourself" practice** (idea from IB-EconGraph-AI): the student sketches
  a shift on a blank Graph Lab, and the app checks the direction against the model.

## 4. Suggested order

1. Step 0 → Step 1 (the checker, proved on the most-used sim).
2. Steps 3 and 6 (more checks, on the chapters with the hardest math). ✅ Both done.
3. Steps 7 and 8 (quick wins that help every student and the project). ✅ Both done.
4. Step 2 (new syllabus content) ✅ done, then Steps 4–5 ✅ done.
5. Step 9 only if time allows.
