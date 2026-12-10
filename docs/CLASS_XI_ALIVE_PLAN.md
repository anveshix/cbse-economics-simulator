# Class XI (030) — making the labs feel alive: audit, research, rules, plan

**Scope:** Class XI, Subject Code 030 — Part A: Statistics for Economics (Units 1–3) and
Part B: Introductory Microeconomics (Units 4–7). Source of truth for the syllabus:
`curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md`.

**The ask (December 2026):** the app still feels like "boring 2D, dead graphs". Children
should want to learn on their own and come to love economics. Fix unreadable text under
panels. Look at agent-based / computational economics and educational simulation engines on
GitHub, and at Three.js / React Three Fiber, Framer Motion and shadcn/ui. Plan first, write
rules, then build one step at a time, and skip anything that does not help.

---

## 1. Audit — what is weak today, and why

24 sims and 5 Living Worlds carry a Class XI `syllabusId`. Every syllabus topic has at least
one lab (59/59 coverage), so **the gap is not coverage. It is how the labs feel.**

| # | Finding | Evidence | Why it matters |
|---|---|---|---|
| A1 | **Text under the controls panel was unreadable** ("📋 Your Data — edit any cell", the hint, table headings, "n = …"). The panel had a dark slate background while all its text used the light-theme colours. The capped panel also squeezed the Data Lab table to **one visible row**. | Screenshot before/after, `stats-central-tendency` (desktop). | A child cannot use what they cannot read. |
| A2 | **On phones, Mima's round button covers "Take the Quiz"**, even when scrolled to the very bottom. | Hit-test at 390 × 844 on three labs. | Most students in India use phones. |
| A3 | **Every lab looks the same**: a Plotly chart on the left, an accordion of cards on the right, sliders below. 24 labs, one template. | Contact sheets of all 24 Class XI labs. | Nothing tells a child "this is a different place, something will happen here". |
| A4 | **The Living Worlds are the right idea but look like forms.** The Tomato Mandi scene is 7 static tiles that all say "₹30". The model already knows how many kg buyers wanted, how many sellers brought, what traded, the shortage and the surplus, but none of these people or goods are on screen. Nothing moves except a dot "pop" in the Chai Stall. | `js/life-worlds-micro.js` `scene()`; screenshots. | Price determination is a story about *people*: buyers and sellers meeting. A static board hides that story. |
| A5 | **Markets are drawn, never formed.** Equilibrium is always computed and drawn; a student never sees a price *emerge* from many buyers and sellers bidding (the classic Vernon Smith classroom experiment). | No agent-based price discovery anywhere. | "Why does the price settle at the crossing?" is the single most asked Class XI question. |
| A6 | **Predict-first exists on only 2 of 24 Class XI labs** (`micro-elasticity`, `micro-ppf`; the Graph Labs have Story Mode). | Inventory of `sim.predict`. | Guessing before seeing is what makes a result surprising, and memorable. |
| A7 | **No picture story for Class XI.** All four `explainers/*.html` are Class XII. | `explainers/`. | |
| A8 | **Indifference curves are taught as flat lines with no reason for their shape.** An indifference curve is a *contour line of a utility hill*; the 2D lab cannot show the hill. | `micro-indifference-curve`, `gl-consumer-equilibrium-ic`. | The one Class XI topic where a third dimension *is* the economics. |
| A9 | Part C, Project Work (20 marks), has no support. | Taxonomy §3.1. | Later; listed so it is not forgotten. |

---

## 2. Research — what exists, and what we take from it

Searched GitHub and the web for agent-based economics, computational economics, educational
simulation engines, and the UI libraries named in the request.

| Project | Licence | What it is | Decision |
|---|---|---|---|
| `ihelfrich/EconGames` | MIT | TypeScript + Phaser 3 + Chart.js. Buyers and sellers as animated sprites; supply/demand drawn live. | **Idea only.** Animated buyers and sellers make a market feel alive. Phaser is a game framework, and we need no game engine to move SVG figures. |
| `VasPappas/econ-agent-sim` | (see repo) | Streamlit, "an educational, auditable agent-based economic simulator built one economy at a time". | **Take the principles:** start from the smallest textbook economy; trace every transaction; *make accounting executable* (identities are tests); agents follow textbook optimisation. Our tests already work this way. |
| `GuitarMusashi616/closed-loop-economy-game` | (see repo) | Money on a double-entry ledger; deterministic seeded core separate from the UI; Sankey as the main teaching view. | **Idea only:** a pure, seeded core that the UI only reads. Our Living Worlds already follow this. |
| `micomrkaic/econ-sims` | GPL-3.0 | C + SDL2 → WebAssembly: Schelling, wealth, bank run, order book. | **Idea only** (GPL). The order book shows that "random orders make a market". |
| Vernon Smith double auction (`jeffreykirchner/esi_double_auction`, MobLab, Kiviq) | various | The classroom experiment where students trade and the price converges to the D = S crossing. | **Build our own small version** (Step 6): seeded bots plus the student as one trader. It must converge to the textbook equilibrium, and a test will prove it. |
| `backspaces/agentscript` | GPL-3.0 | NetLogo-style agent-based modelling in JS, with Three.js views. | **Avoid** (GPL would bind the app). A market of 20–40 agents needs ~150 lines, not a framework. |
| Nicky Case explorables (*Evolution of Trust*, *Parable of the Polygons*) | CC0 / public domain | Hook → concrete experience → sandbox → question. | **Take the shape:** start with a story, let the child do something, then name it. Our Living Worlds already work as "live → see → notice → name → apply". |
| **Three.js / React Three Fiber** | MIT | 3D in the browser. Already vendored for the opt-in Circular Flow 3D view. | **Use only where the 3rd axis is economics** (rule R5): the utility hill under indifference curves (Step 4). Not for decoration. |
| **Framer Motion** (now "Motion", `motion/react`) | MIT | React animation library. Motion also has a plain-JS `animate()` (~3–22 KB). | **Not React.** The app has no framework (repo rule). We use the browser's built-in Web Animations API and CSS keyframes: zero bytes, the same springs via our `--ease-spring`. Vendor Motion's plain-JS build only if a step truly needs layout animations. |
| **shadcn/ui** | MIT | React + Radix + Tailwind components. | **Not usable as-is** (React, Tailwind build step). `hunvreus/basecoat` (MIT) ports the look to plain HTML but still needs Tailwind. **Take the idea that matters:** design tokens come in *pairs*, so a surface's text colour comes with its background colour. A1 happened exactly because a dark background was paired with light-theme text. |

---

## 3. Rules — every step follows all of these

- **R1 · The model draws the picture.** Every figure, crate, coin or dot that moves is
  computed from the model's own output (`step()`, `compute()`, `model()`). A scene never
  invents a number. When figures stand for amounts, the scene states the unit ("1 figure =
  10 kg"), and a test proves rounding never reverses a comparison: a shortage always shows
  more buyers than crates.
- **R2 · The still frame is the truth.** Things are drawn at their *final* positions;
  animation only plays *from* an offset *to* that position. With `prefers-reduced-motion`,
  in a screenshot, in Save PNG, or in print, the picture is the same and correct.
- **R3 · Readable on every surface.** A background and its text colour are chosen together.
  Text contrast must be at least 4.5 : 1, checked in `tools/smoke.js`.
- **R4 · No framework or bundler in the app.** React-only libraries (Framer Motion, shadcn/ui)
  are not used; their ideas are. A vendored library loads only behind an opt-in button, from
  the repo (no CDN), with its licence shipped (the three.js precedent).
- **R5 · 3D only when the third axis is an economic quantity** (utility, cost, output).
  The 2D view stays the default; 3D is a second view of the *same* function.
- **R6 · Agents must reproduce the textbook.** An agent-based model has a test that its
  agents add up to the curve it teaches, and that it settles at the textbook result. It uses
  a seeded random generator, so a run can be replayed.
- **R7 · Both languages in the same change.** Every new on-screen word comes with its Hindi
  (`B2(en, hi)` pairs). The existing tests fail on English left in Hindi text.
- **R8 · Syllabus first.** Every feature names its `syllabusId`. Content outside the
  taxonomy is marked `enrichment` with a reason.
- **R9 · One step at a time, finished.** A step goes: build → economics test (plant errors
  to prove it bites) → `npm run verify` + smoke → screenshots on desktop and phone → docs →
  report. The next step does not start before that.
- **R10 · Phones first.** Everything works at 390 px wide. No fixed button covers a control.
  Tap targets are at least 40 px.
- **R11 · Light on the device.** Animate only `transform` and `opacity`, with at most about
  60 moving things per scene, and no animation loops left running once a screen is closed.
- **R12 · Licence check before borrowing.** MIT / BSD / Apache / OFL are fine with their
  notice. GPL and AGPL are ideas only. PolyForm Noncommercial is for dev tools only (the
  tinycharts pattern).

---

## 4. Plan — in order

| Step | What | Syllabus | Done when |
|---|---|---|---|
| **0** | **Readable panels and reachable buttons** (A1, A2). Light panel surface; table rows not squeezed; space under the page so Mima's button never covers "Take the Quiz". | all | Smoke checks contrast ≥ 4.5 : 1 in every mode, all Data Lab rows reachable, nothing under Mima's button on a phone. |
| **1** | **The Mandi comes alive** (A4). Buyers walk in and meet sellers' crates; matched pairs trade; under a ceiling the unserved buyers queue; under a support price the unsold crates pile up; buyers walk past your stall if you ask above the rate. All counts come from `step()`. | XI-B-U7 | A test proves the figures follow the model on every day and at every asking price; screenshots on desktop and phone. |
| 2 | **The Chai Stall comes alive.** Each of the 100 passers-by (the model's own `mask`) walks to your stall or past it, and buyers form a queue. | XI-B-U5, U6 | Same as Step 1. |
| 3 | **Survey the Town comes alive.** The investigator walks door to door; sampled houses light up; the sample mean settles next to the true mean. | XI-A-U2, U3 | Same as Step 1. |
| 4 | **The utility hill** (A8). An opt-in 3D view of the same U(X, Y) that `micro-indifference-curve` uses, with the indifference curves as contour lines on the hill and the budget line as a fence. | XI-B-U5-IC | A test proves the contours are the 2D lab's curves; the view loads only on request. |
| 5 | **Predict first on every Class XI simulator** (A6), including the `customRender` path. | XI-B | Each card is graded by the model's own before/after. |
| 6 | **Market Day: a price emerges** (A5). A double auction with seeded bot buyers and sellers, and the student as one trader. The trade prices settle near the D = S crossing. | XI-B-U7 | Across many seeds the last trades sit near equilibrium and most of the possible surplus is realised (R6). |
| 7 | **Class XI picture stories** (A7): the law of diminishing marginal utility, and opportunity cost along the PPF. | XI-B-U4, U5 | Same checks as the Class XII sheets. |
| 8 | Project Work support (A9). | XI Part C | To be planned after Step 7. |

Anything that turns out not to help a child learn is dropped, and the drop is written here.

## 5. Progress

| Step | Status | Notes |
|---|---|---|
| 0 | ✅ | Controls panel on the light glass surface (contrast checked in smoke on a Data Lab, a simulator, a Graph Lab and an Explorer); `grid-auto-rows: max-content` so the Data Lab table shows every row; on phones the page leaves room under Mima's button (smoke: nothing clickable under it at the bottom of the page). |
| 1 | ✅ | See `docs/economics/models/living-worlds.md`, "The Mandi scene". The scene test runs every day × every asking price, in both languages; 6 of 6 planted errors are caught. **Known limit:** on a 390 px phone the scene is ~350 px wide, so its text is about 8 px. It is readable, but a phone-specific layout for the Living World scenes is a follow-up (it belongs with Step 2). |
