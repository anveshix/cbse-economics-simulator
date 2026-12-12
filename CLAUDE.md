# CLAUDE.md — EconSim Pro (CBSE Economics 030 Simulator)

This file orients an AI agent (or a new engineer) working in this repository. It did not
exist before the CBSE 2026–27 curriculum-integration pass; it is written from a direct
audit of the code, not from assumptions.

## What this project is

**EconSim Pro** is a static, no-build, vanilla HTML/CSS/JavaScript web app that teaches
CBSE Economics (Subject Code 030), Class XI and Class XII, through interactive
simulations, data labs, and concept explorers. There is no backend — everything runs
client-side from `file://` or any static file server.

## Operating principles (read this before touching any sim)

1. **Economics correctness has priority over visual novelty.** A beautiful simulation
   that teaches an incorrect economic relationship is a failed feature, full stop — no
   amount of polish on `customRender`/`graphLab` art offsets a wrong slope, a wrong
   injection/leakage direction, or a movement drawn where a shift belongs. The Circular
   Flow lab's Export/Import direction bug (fixed in the sector-model rewrite — see
   `js/simulations.js`'s `macro-gdp`) is the canonical example of exactly the mistake to
   never repeat: it looked fine and was economically backwards.
2. **Validation is two-level, and both levels are required, not either/or:**
   - *Software* — `npm run verify` (typecheck/lint/test/build/smoke — see below). Catches
     crashes, NaN, broken drags, console errors.
   - *Economic* — does the model's own math actually produce the relationship the UI
     claims? (a demand curve that doesn't slope the right way, an elasticity formula
     that doesn't respond to its own stated determinant, an "indeterminate" claim the
     model can actually contradict). `tools/test-curriculum.js`'s formula-correctness
     assertions (mean/median/mode, Karl Pearson r, GDP three-method equality, elasticity
     signs, MRT sign, etc.) are the *automated* half of this; the rest is a
     read-the-formula-and-do-the-algebra check a human (or an agent) does before
     shipping — see `docs/economics/` for the worked reference this project maintains
     for exactly that purpose.
   - A sim is not done when `npm run verify` is green. It is done when it is ALSO
     economically correct and pedagogically honest about what it teaches (see
     `docs/economics/validation/README.md`).
   - The worked example of doing this properly is the November 2026 audit
     (`docs/economics/validation/audit-2026-11.md`). It stated each model's rule in one
     sentence, tested it numerically, and ran a dead-zone scan for controls that move while
     outputs stay frozen. It found 14 errors that a green `verify` had hidden: gaps measured
     horizontally, single-good equilibrium taught as MU = 0, long-run supply always shown
     inelastic, and others. Each has a test (`testAuditRegressions`) that states the rule,
     not the current number. A clamp added "to keep a curve on the chart" is the most common
     source of silent errors here, so remove clamps or say what they do.
3. **Definition of done** for any sim change: economic correctness + syllabus fidelity
   (`enrichment`/`enrichmentNote` used honestly, see Working Convention 3) + the model
   actually drives the visual (never a `customRender`/`graphLab` picture that implies a
   relationship the `compute()`/`model()` function doesn't produce) + `npm run verify`
   green + no regression in a neighbouring sim that shares engine code.

## Curriculum source of truth

- `curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md` — the structured
  Class → Part → Unit → Topic → Micro-content taxonomy derived from the official CBSE
  2026–27 Economics (030) syllabus PDF. **This governs every class/part/unit label,
  every "chapter" tag, and every syllabus ID in the codebase.** If code and this file
  disagree, the file wins and the code is wrong.
- `js/curriculum-data.js` — the taxonomy above, re-expressed as a machine-checkable
  `CURRICULUM_NODES` registry (one entry per syllabus Topic, each with a unique
  `syllabusId`). This is the single source of truth the coverage matrix, the
  duplicate-ID check, and the class-mapping check are generated from — **do not**
  hand-maintain a separate coverage table that can drift from this file.
- `curriculum/Economics_SecP2_2026-27.pdf` is referenced by the taxonomy file's own
  header as the primary source it was derived from; the PDF itself was not supplied to
  this repository and is not present here. Treat the taxonomy `.md` as authoritative
  until/unless the PDF is added and cross-checked against it.

**2026–27 structure** (this is the correction this integration pass made — the app
previously had Micro/IED swapped between classes):

```
Class XI  — Part A: Statistics for Economics (Units 1–3)
          — Part B: Introductory Microeconomics (Units 4–7)
Class XII — Part A: Introductory Macroeconomics (Units 1–5)
          — Part B: Indian Economic Development (Units 6–8)
```

## Architecture (audited, not assumed)

- `index.html` — the shell: nav, Home screen (module grids grouped by Class), Simulation
  screen (chart + controls + info sidebar), Profile screen, Quiz modal. Loads every JS
  file via plain `<script>` tags in dependency order (no bundler, no ES modules).
- `js/curriculum-data.js` — `CURRICULUM_NODES`, `PART_TITLES`, `chapterTagText()`,
  `validateCurriculum()`. Loaded first; every sim file depends on it for tagging.
- `js/sim-engine.js` — shared engine. Owns `SIMEngineState`, builds control panels,
  dispatches rendering by `sim.mode`:
  - `mode: 'simulator'` (default/legacy) — slider/number controls drive `sim.compute(values)`
    → `{ traces, layout, readings }` rendered via Plotly, or `sim.customRender(container, values)`
    for hand-built SVG (e.g. the circular-flow animation).
  - `mode: 'datalab'` — routed to `js/datalab-engine.js`: an editable data table drives
    `sim.dataLab.calculate(rows)` → table/stats/chart/interpretation. Every Data Lab
    also has **⬆ Import CSV / ⬇ Download CSV** (no per-sim code: `dataLabToCSV`,
    `parseCSV`, `dataLabRowsFromCSV` in the engine; header = column labels, matched
    back by id or English/Hindi label; text cells that look like formulas are
    written with a leading `'`). Tested in `tools/test-curriculum.js` (round-trip
    for every lab in both languages, spreadsheet quirks, formula injection).
  - **Save graph** (`js/graph-export.js`): the top bar's 🖼️ Save PNG / SVG buttons save
    the graph on screen — Plotly charts via `Plotly.downloadImage`, hand-built SVG
    (Graph Labs, circular flow) by copying the live `<svg>` with computed styles
    inlined. Disabled on Explorers. No per-sim code needed.
  - `mode: 'explorer'` — routed to `js/explorer-engine.js`: timeline / comparison /
    scenario content, no numeric computation.
  - `mode: 'graphlab'` — routed to `js/graph-lab-engine.js`: a hand-built SVG
    diagram drawn in the CBSE/Sandeep-Garg textbook idiom (arrow-headed axes with
    an `O` origin, curves labelled DD/SS/D₁D₁ at their far end, dotted OP/OQ
    projections from the equilibrium point, and named shift/movement arrows), whose
    curves and points the student **drags directly**. See "Graph Labs" below.
  All four modes share: Reset, a generic "🔄 What changed" diff line (computed from the
  previous vs. current control state — no per-sim code needed), and an optional
  `practice` checklist + auto-checked `challenge`.
- `js/panel-collapse.js` — every panel (home screen module blocks; the sim screen's
  Concept/Formulas/Readings/Practice/Challenge cards; the controls panel) is collapsible by
  clicking its header, with the choice persisted per-panel (not per-sim) in `localStorage`
  and a "Collapse All" master switch on each screen — see `initPanelCollapse()`,
  `initStaticPanelCollapse()`, `wireCollapseAllToggle()`. Static panels (module blocks, the
  five info cards) are wired once in `app.js`'s `initApp()`; the controls panel is rebuilt
  from scratch on every sim switch (and, for Data Labs, every add/remove row), so
  `buildControls()`/`renderDataLabTable()`/the explorer render functions each re-call
  `initPanelCollapse()` on their freshly-built header — it's idempotent, so this never
  stacks duplicate listeners. Defaults: Concept/Formulas/Practice/Challenge start collapsed
  (secondary/reference content); Live Readings and the controls panel start expanded (the
  core interactive loop) — chosen so a lab's whole screen fits with minimal scrolling
  without hiding the parts a student needs first.
- `js/simulations.js`, `js/simulations_extended.js`, `js/simulations_class11_micro.js`,
  `js/simulations_statistics_datalab.js`, `js/simulations_macro_datalab.js`,
  `js/simulations_ied_class12.js`, `js/simulations_graphlab.js`,
  `js/simulations_graphlab_macro.js` — all push onto the single global `SIMS` array. Every
  entry's data contract is documented at the top of `js/simulations.js`.

- `js/app.js` — screen routing (`showScreen`, `openSim`) and populates the home-screen
  grids from `SIMS` (keyed by `sim.module`: `micro`/`macro`/`stats`/`india` — this is a
  *display grouping*, independent of the `sim.class`/`sim.part`/`sim.unit` curriculum
  metadata, which is what the coverage matrix actually checks).
- `css/styles.css` — glassmorphism design system; one accent gradient per module.
- `js/plotly.min.js` — real Plotly.js v2.35.2 (not a stub).
- `js/i18n_engine.js` + `js/i18n_hi*.js` — real Hindi support, not stubs (they were
  stubs when this file was first written; that note is no longer true). `I18N_HI` holds
  static chrome strings, `SIM_I18N_HI` holds per-sim content keyed by `sim.id`, and
  `READINGS_I18N_HI` translates the strings that `compute()`/`calculate()`/`model()`
  build live from numbers, by literal substring replacement after rendering.
  `tools/test-curriculum.js` asserts every translated key matches something real on its
  sim and actually contains Devanagari.
- `js/quiz-engine.js` + `js/quiz-data*.js` — real, curriculum-tagged question banks:
  hand-authored `static` questions plus `applyTemplates` whose correct answer is
  *computed* from the sim's own output rather than authored, so it cannot drift.
  Every sim has one, and the test harness fails the build if a bank cannot generate
  ≥10 well-formed questions. XP/Badges/Profile remain UI-only — those are still
  placeholders and should not be described as curriculum-mapped.

## The Living Economy (`js/life-engine.js`) — live it first, name it after

Every other mode starts from the diagram. A **Living World** starts from a role: the student
runs a chai stall, sells in a mandi, spends pocket money, surveys a town, manages a bank,
presents five Budgets, plans an island, counts a nation's output, runs a rupee desk, manages
a lake. They decide, people react, and only in the debrief is the idea named,
with **their own rounds as the evidence**. This is the experiential cycle NEP 2020 asks for:
live → see → notice → name → apply. Ten worlds, both classes (every syllabus unit that has a
honest numeric model; Class XI A·1 and XII B·6, B·8 are history and comparison data and have none
on purpose); the home screen lists them first. Worked models: `docs/economics/models/living-worlds.md`.

- **A separate registry, not a `sim.mode`.** `LIFE_WORLDS` (js/life-worlds-micro.js,
  js/life-worlds-macro.js, js/life-worlds-more.js) is not part of `SIMS`: a world has no controls, quiz bank or
  `SIM_I18N_HI` entry, so it does not count toward the coverage matrix. It still carries
  `class`/`part`/`unit`/`syllabusIds`, checked against `CURRICULUM_NODES`, and `labs` — the
  real sims its debrief hands on to.
- **A world is a pure model.** `step(state, decision, round, rng)` plus the functions on
  `world.truth`. Scene, ledger, chart, narration and debrief only read its output. Randomness
  is seeded (`lifeRng`), so a seed and a list of decisions replay the same life.
- **The reveal is the generating function.** The curve drawn over the student's dots is
  `world.truth`, the thing that produced them. It is never a tidier second model.
- **An insight must be earned.** Each debrief insight has `holds`, computed from the
  student's history. Not earned ⇒ shown as "not yet lived" with something to try. Every
  world has a test with a run that must *not* earn an insight, so a new insight needs one.
- **A gut call is graded by the model.** Fix any counterfactual *before* returning from
  `predict()`: `answer()` runs after `step()` has changed `state`.
- **Text is `B2(en, hi)` pairs written in the same branch from the same numbers.**
  `tools/test-life.js` fails on an English word in any Hindi text, on a number that differs
  between the two, and on any `NaN`/`undefined` reaching the screen.
- **Rendering is a pure function of (run, machine state, language)** — `lifeRender()`. A
  language toggle redraws the same round. Never keep world state in the DOM.
- The journal (`localStorage` `econsim-life-journal`) keeps a best score per world on the
  student's own device. It is not the Profile/XP system, which is still a placeholder.

**Making Class XI feel alive — `docs/CLASS_XI_ALIVE_PLAN.md`.** An audit, research notes
(agent-based and educational simulation projects; Three.js/R3F, Framer Motion, shadcn/ui
judged against the no-framework rule), **rules R1–R12** and an ordered plan. Read the rules
before changing a Living World scene or adding motion or 3D. In short: the model draws the
picture; the still frame is the truth (draw at the final position, animate only from an
offset); text and background are chosen together (contrast ≥ 4.5 : 1, checked in smoke); no
React-only libraries; 3D only when the third axis is economics; agents must reproduce the
textbook; phones first. The Mandi scene is the first world built this way (people and crates
from `MANDI.figures()`; see `docs/economics/models/living-worlds.md`).

**Circular Flow 3D view (`js/circular-flow-3d.js`).** An opt-in second *view* of
`macro-gdp`, behind a `🧊 3D view` button. It is handed the same `nodes`/`flows` arrays the
SVG is drawn from, so it cannot show a sector or a direction the model lacks. three.js +
React Three Fiber are vendored in `js/vendor/circular-flow-3d.bundle.js` and loaded only on
request (no CDN; rebuild with `npm run vendor:3d` after editing the source). Flow labels are placed in screen space by
`js/circular-flow-layout.js` (pure geometry, also run by `tools/test-circular-flow-3d.js`): each label
takes the first spot along its own curve that overlaps no other label, sector name or building, in
every sector/bank combination and in Hindi — a new flow or longer label must keep that test green. The earlier
version replaced the validated diagram whenever its CDN loaded and read fields the sim never
passed, so it drew a 2-sector economy whatever the controls said — the same class of mistake
as the Export/Import bug in Operating Principle 1.

## Graph Labs (`mode: 'graphlab'`) — why they exist and how they work

Several things the syllabus names explicitly are distinctions about **motion**, and a
static chart cannot teach them. `js/curriculum-data.js` states the objective for
`XI-B-U5-DEMAND` as *"Distinguish a movement along the demand curve from a shift in it"* —
so a Graph Lab is a diagram the student physically moves:

- **Drag a point along a curve** ⇒ own price changed ⇒ **movement** ⇒ *Expansion /
  Contraction*.
- **Drag the whole curve sideways** ⇒ a non-price determinant changed ⇒ **shift** ⇒
  *Increase / Decrease*.
- A **verdict banner** under the diagram names, in exam wording (English + Hindi), exactly
  which of those just happened — including "both at once", which the exam expects to be
  named as two separate events.

The full `graphLab` data contract is documented at the top of `js/graph-lab-engine.js`.
Three points that are load-bearing rather than stylistic:

1. **The variable strip renders BELOW the diagram, inside the same stage** — a compact
   horizontal chip grid, not the tall stacked slider column in `#controls-panel` that the
   other modes use. That column pushed the diagram off-screen, so cause and effect could
   never be watched together. `#controls-panel` carries only optional
   `graphLab.scenarios` presets, and is hidden outright when a lab declares none.
2. **Every drag goes through one generic rule.** A `handle` declares `{bind, axis, k,
   invert}`; dragging it by Δ data units writes `vars[bind] = start + Δ/k`, clamped and
   step-snapped. There is no per-sim drag code, and `tools/smoke.js` performs a real
   pointer drag on every Graph Lab and asserts the rendered output actually changed.
3. **Chip group headings are per-lab** (`graphLab.groupLabels`). The default headings name
   the movement-vs-shift distinction, which only the demand/supply/market labs actually
   mean — every other lab must say what *its* two groups of variables really are, or the
   headings become confidently wrong.

4. **Discrete jumps glide; continuous input never does.** A scenario preset or Reset
   calls `glRender(sim, true, { glideFrom })`, and `glGlideSvg()` animates the diagram
   over ~560 ms (ease-out) — but every frame is **`cfg.model()` itself, run at variable
   values part-way between the old and new state**, never a geometric morph of two
   pictures, so each in-between curve is a position the model could genuinely draw.
   Handle drags and chip scrubs stay instant (the curve must stay under the finger);
   readings, verdict and Mima update immediately and only the diagram travels. A new
   jump mid-glide starts from the **displayed** state (`glDisplayedState()`), any other
   render cancels a glide in flight, a press on the diagram lands it at once, and
   `prefers-reduced-motion` skips it entirely. Because glide frames hit off-step values
   with several variables moving at once, `testGraphLabGlidePathsStayFinite` walks the
   exact glide path of every scenario of every Graph Lab.

**Layout trap (fixed, keep fixed):** the desktop "zero-scroll cockpit" rules in `css/styles.css` (`#screen-sim .canvas-shell { flex: 1 1 62% }`, id-specificity) used to override the Graph Lab's own 800px stage, leaving ~360–470px that the verdict banner and variable strip filled — the diagram itself shrank to 0–38px (invisible, undraggable) at 1280×720 and 1440×900. `#screen-sim.screen-sim-graphlab` now restates the stage height and lets the left column scroll; likewise `.sim-right > .info-card` is `flex: 0 0 auto` so a collapsed card can't be squashed under its own header. `tools/smoke.js`'s real pointer drag on every lab is what caught both — do not weaken it.

### Story Mode (`js/story-mode.js`) — live through a classic exam situation

`graphLab.stories` turns a lab into a guided, predict-first walkthrough: a real situation
(Ramu's tea stall, a bad monsoon hitting onion prices, a recession and its fiscal fix)
unfolds step by step; the student predicts each step **before** it applies, the diagram
glides to the new state (rule 4 above), and the narration explains it. Launched from the
controls panel and from a `🎬 Story` button on the diagram's own toolbar. **Every one of the
10 Graph Labs has one**, each built around that chapter's specific exam trap (e.g. "MC rising
≠ AC rising", "a price change swivels the budget line, an income change shifts it", "a
bigger ₹/$ number means a weaker rupee", "APC falls while MPC stays constant").

**The honesty contract (enforced by `testStoriesMatchTheirModels`, not by convention):**
every number in a narration is read from the model's output at that step (`ctx.m`), the
graded answer is computed from `ctx.m`, and every claim the narration makes is restated as
the step's `check(ctx)` — which the test suite runs against the real model. A story whose
words drift from its model fails the build (verified by planting a false claim). Step
states are absolute (`set` on top of the lab's defaults), so Back/Next always land on the
same state. Options are shown in a shuffled order per run and graded by original index, so
"always click the first one" scores at chance. A language toggle re-opens the sim, so the
story's position, answers and option order are stashed on the toggle click and resumed in
the new language (a 3-second window, so a later toggle never resurrects a closed story).

Writing these stories surfaced two real model bugs, both now fixed and tested:
`gl-revenue-producer-eq` used "MC rising" as the second-order condition, which is only
equivalent to "MC cuts MR from below" under perfect competition — under monopoly it
misplaced equilibrium (see `docs/economics/models/producer-equilibrium.md`,
`testProducerEquilibriumIsProfitMax`); and `gl-cost-curves` could almost never show its
"minimum point of AC" verdict on the 0.5-step output slider (`testCostMinimumIsReachable`).
Lesson worth keeping: authoring a story forces a precise claim about the model, and a
precise claim is what exposes a model that is only approximately right.

### Holo Mode (`js/holo-mode.js`) — the immersive skin over every Graph Lab

A presentation-only layer, ON by default, toggled per viewer (`🛸 Holo`, persisted in
`localStorage` as `econsim-holo`): dark holographic theme, touch ripples, a pointer-following
3D parallax tilt, a live HUD strip above the diagram, and a fullscreen stage. Hooked in by two
calls in `glRender()` (`holoAttach` once per shell, `holoUpdate` per render); all CSS is scoped
under `.gl-holo`. It contains **no economics**: the HUD shows the model's own `verdict` and
`readings`. One rule is load-bearing: the tilt is **flattened in a capture-phase `pointerdown`
before any handle's drag begins**, because `glPointerToData()` maps pointer → data through
`svg.getScreenCTM()`, a 2D matrix that would mis-map a drag on a 3D-tilted surface. Any change
to the tilt must keep that ordering.

The app is also an installable PWA: `manifest.webmanifest` + `sw.js`, registered only over
http(s). The service worker is deliberately **network-first** (cache is only an offline
fallback) so the `?v=N` cache-busting in `index.html` keeps working — bump `?v=` on any
changed CSS/JS as before.

## State machines (`js/state-machine.js`) — one owner per piece of state

Every interactive part of the app is a state machine. Four of them are **explicit**
(`createMachine`), because their implicit versions had bugs where copies of one state
drifted apart. Those were: a language toggle on Home re-opening the last sim, a quiz
question scored twice across a toggle, a PREDICT answer left on screen after Reset, and a
story or voice outliving its sim.

- `app` (`home`·`sim`·`life`·`profile`, js/app.js) is the only thing that sets or clears
  `currentSim`. Use `showScreen()`/`openSim()`, and never paint screens yourself. Leaving a
  sim runs every engine's `onSimLeave(fn)` teardown, and **a new engine that starts
  something (timer, voice, animation) must register one**.
- `life` (`closed`·`brief`·`deciding`·`outcome`·`debrief`, js/life-engine.js) — one Living
  World run; leaving the `life` screen closes it.
- `quiz` (`closed`·`asking`·`answered`·`results`), `predictGate`
  (`hidden`·`asking`·`revealed`, with a `STALE` check in `glRender()`) and `voice`
  (`idle`·`speaking`+owner).
- The other machines (Graph Lab drag/glide, Story, simulator PREDICT card, Data Lab,
  Explorer, Holo, Mima panel, AI tutor) still work implicitly, and are exposed read-only
  through `registerStateObserver`.
- **Agents and tests: read `econsim.state()`** (one JSON snapshot) and
  `<body data-screen|quiz|predict-gate|voice>`, instead of reverse-engineering globals.
- `testStateMachines` audits every registered machine (no missing target, no unreachable
  state, no dead end). `tools/smoke.js` holds a browser regression for each fixed bug.
- The full map of all 15 machines, and the rule for when to convert one, is in
  `docs/architecture/state-machines.md`.

## The transition layer (`js/transition-layer.js`) — cause → effect

`renderSimChart()` used to retain only the previous **control** state and discard the
model's own output after one render. So the app could name what the student moved and
never what the model did about it — cause without effect — and every before/after
visual in the app was a per-sim hand re-derivation of a previous state the engine
already had and dropped.

The engine now also retains `prevSimResult` (the previous `compute()`'s traces +
metrics). From that one retained object, two shared capabilities fall out with **no
per-sim code**:

- **The effect line** (`diffMetrics` → `describeEffects`) — the `⚡ Resulting effect`
  row under `🔄 What changed`. Reports only numeric metrics that actually moved, ranked
  by relative size, capped at 3. Metrics that merely echo a control the student just
  moved are suppressed (reporting "Consumption 90 → 130" as the *result* of moving the
  Consumption slider is circular) — but a metric the student did *not* touch stays in
  even if some other control shares its name, because a model forcing wages to follow
  consumption (the `Y = C` identity) is a real effect and one of the more interesting
  ones. Labels come from `sim.metricLabels`, then a shared glossary of standard
  economics abbreviations, then camelCase humanisation. In Hindi mode they come from the
  sim's `SIM_I18N_HI[id].metricLabels` (all sim-specific ones live in
  `js/i18n_hi_metrics.js`), then the Hindi glossary `ECON_METRIC_LABELS_HI`.
  `testEffectLabelsAreTranslated` fails the build if any numeric metric of a simulator sim
  lacks a Hindi label, or if a Hindi key matches no real metric. So **a new metric needs a
  Hindi label in the same change**; Mima reads these labels aloud.
- **Graph Lab verdicts in Hindi** — every `graphLab.model()` verdict carries a `hi: {title,
  detail, chips}` twin built in the same branch from the same numbers; `glLocalVerdict()`
  (graph-lab-engine.js) is the one switch the banner, PREDICT reveal, Holo HUD and Mima all
  read. `testGraphLabVerdictsAreTranslated` sweeps every lab and fails on a missing twin,
  leftover English, or **a Hindi verdict whose numbers differ from the English** — so a new
  verdict branch needs its Hindi in the same change.
- **Graph Lab diagram text in Hindi** — axis titles, curve/point/arrow labels, ticks and
  handle hints are translated by `glDiagramText()` from `GL_DIAGRAM_HI[simId]`
  (`js/i18n_hi_diagram.js`): `[en, hi]` substring pairs applied longest-first to the
  model's own text, so numbers inside labels pass through. Chip tooltips/units go through
  `hiPath()` like chip labels. `testGraphLabDiagramIsTranslated` fails on any English word
  left in the drawn text, a label whose numbers change, or a dead pair — so a new label in a
  `model()` needs its pair in the same change.
- **Everything else in Hindi** — chart text (`CHART_I18N_HI` in `js/i18n_hi_charts.js`, via
  `translateChartText`/`localizeChart` in sim-engine.js, used by both chart engines and the
  circular-flow SVG; whole-word matching; annotations/shapes anchored to a category are
  translated with it so they keep their position), Data Lab default rows
  (`DATALAB_ROWS_HI` → `localDefaultRows`, shared with the quiz), chapter tags
  (`js/i18n_hi_chapters.js`), PREDICT cards, units (`localUnit`) and quiz numeric suffixes.
  `testHindiHasNoEnglishResidue` reads the OUTPUT in Hindi mode — chapter tags, every chart
  text, readings line, formula and SVG label across the control sweep — and fails on any
  English word (a bracketed gloss after the Hindi, "मूल्यह्रास (depreciation)", is allowed
  in authored text), a number changed by translation, a dead pair, or a category anchor that
  no longer names a drawn bar. `testQuizHindiAndRowPointers` does the same for quiz text and
  fails if an explanation points to a `"…" row` the sim does not show. Terminology:
  मूल्यह्रास = depreciation (market), अवमूल्यन = devaluation (government), मूल्यवृद्धि =
  appreciation, पुनर्मूल्यन = revaluation — the old Hindi text had these swapped.
- **Auto-ghosting** (`buildGhostTraces`) — the previous positions of **only the curves
  that actually moved**, drawn dimmed beneath the live ones. This is the
  movement-vs-shift distinction generalised to every simulator-mode sim, derived from
  the model rather than authored: raising Fixed Cost ghosts AC and leaves MC alone
  (fixed cost cannot move marginal cost); raising autonomous consumption ghosts
  Aggregate Demand and leaves Aggregate Supply alone. Bars, markers and short traces
  are never ghosted. A sim that already draws its own before/after geometry opts out
  with `autoGhost: false` (`micro-supply-demand`, `macro-multiplier`) rather than
  stacking two different "previous" references on one chart.

The rule this layer must keep: **it contains no economic logic of its own.** A ghost
curve's coordinates ARE the previous `compute()`'s coordinates; an effect's numbers ARE
the model's metrics. It decides what is worth *showing*, never what is *true*. Direction
arrows are literal numeric direction (Ed −0.47 → −1.78 shows ▼, the number falling) and
deliberately do not editorialise ("more elastic") — that would be the layer inventing
economics. Covered by `testTransitionLayer*` in `tools/test-curriculum.js`, including
the AD-AS case asserted against the real model.

## MIMA — the voice-and-text teaching assistant

```
Economics Model → Simulation State → Visual State ─┬→ Visualizer (Plotly/SVG)
                                                     └→ Mima → Explanation → Text / Voice
```

Four files, each with exactly one job, none containing economic logic of its own:

- **`js/mima-context.js`** — `mimaSetSnapshot(sim, mode, data)` / `getMimaContext()`.
  Written once per render by `sim-engine.js`'s `renderSimChart()` (mode `'simulator'`/
  `'customRender'`) and `graph-lab-engine.js`'s `glRender()` (mode `'graphlab'`), from
  data those functions **already computed** for the readings panel
  (`structuredWhatChanged`, `diffMetrics`, `buildGhostTraces`, or — for Graph Labs — the
  lab's own `model()` `verdict`). Mima never recomputes an economic fact; she reads the
  same structured data the UI already rendered.
- **`js/mima-explain.js`** — `mimaExplain(context, intent) → {text, lang}`. Pure,
  deterministic template filling (no AI backend exists in this project — confirmed by
  inspection before building this — so this is the explanation layer itself, not a
  placeholder for one). `intent` is one of `'explain' | 'whatChanged' | 'why' |
  'movementOrShift' | 'graph'`. For Graph Labs, `movementOrShift` reads `verdict.kind`
  **verbatim** — it is not re-derived. For simulator/customRender sims, it reads which
  curve names got a ghost from `buildGhostTraces` (a moved curve = shift of a curve or
  a shifted metric; an unmoved curve stays named as unchanged) — the same
  movement-vs-shift generalisation the transition layer already made, now spoken.
- **`js/mima-voice.js`** — `MimaVoice.speak(text, lang)` / `.stop()` / `.isSpeaking()` /
  `.isSupported()`. Wraps the browser's native `speechSynthesis` (this project has no
  server, so there is no existing paid TTS to reuse). Picks an `hi-IN`/`en-IN` voice
  when the browser offers one, never fabricates an accent. The four-function interface
  is the entire contract a future paid provider would need to satisfy to replace this
  file without touching `mima-ui.js`.
- **`js/mima-ui.js`** — the draggable floating widget (bubble + panel), built once by
  `mimaInitUI()` on `DOMContentLoaded`. Every quick-action button calls
  `mimaExplain(getMimaContext(), intent)` and stores the result as `lastResult`; the
  Speak/Replay buttons pass that **same** `{text, lang}` object to `MimaVoice.speak()` —
  there is no second, independently-authored path from state to speech. Position
  persists per session via `sessionStorage`; voice is **never** triggered except from a
  click inside this file.

**Non-negotiable rule, enforced by construction, not just by convention:** Mima cannot
contradict the simulator, because she has no independent economic model to contradict
it *with* — every fact in her explanation is read from `mimaSnapshot`, which is written
by the same code that renders the readings panel and verdict banner. If a bug ever makes
Mima say something the visible UI doesn't also show, the bug is in whichever engine
*wrote* the snapshot (`renderSimChart()` or `glRender()`), never in
`mima-explain.js`/`mima-ui.js`.

**Scope of this pass:** wired through `simulator`, `customRender`, and `graphlab`
modes — covering the multi-determinant Demand & Supply lab, both movement/shift Graph
Labs, the Circular Flow diagram, and every Plotly `compute()` sim. `datalab` and
`explorer` modes do not yet write a Mima snapshot (open backlog item, not a design
decision to leave it that way — the same `structuredWhatChanged`-shaped data exists in
those engines too and would wire in the same way). Covered by
`testMima*` in `tools/test-curriculum.js`.

## PREDICT, the Teaching & Learning Toolkit, and misconceptions

Added on top of the Graph Lab / Quiz systems above, currently live on all 10 Graph Labs (gate) and
`micro-elasticity`, `micro-ppf` (card); **not yet propagated to the other simulator-mode sims** — treat that as an open backlog item, not a design
decision to leave it that way. See `docs/economics/pedagogy/README.md` for when each
piece below is actually worth adding to a sim (none of them are mandatory the way
`practice`/`challenge`/i18n/`QUIZ_BANK` are).

- **PREDICT gate (Graph Labs)** — `graphLab.predict: true` (`js/graph-lab-engine.js`'s
  `glOpenPredictGate`/`glComputeScenarioVerdict`). Gates a **scenario-button** click (never
  live dragging, which must stay instant): the student picks a guess from
  `GL_PREDICT_CHOICES` (movement/shift/both/none) — or a lab's own `predictChoices` when
  its `verdict.kind` means something else, e.g. `gl-market-equilibrium-shifts` where
  `'movement'` means "price away from equilibrium," not "movement along a curve" — before
  the scenario applies. The graded answer is always `sim.graphLab.model()`'s own live
  output for that scenario's target state, never a separately-authored answer.
- **Confidence bets (`js/calibration.js`)** — the PREDICT gate asks "How sure are you?" (🤷 guessing · 🙂 fairly · 💪 sure, default fairly) before the guess. Result feedback names the two teachable cases (sure-and-wrong, lucky guess) and, from 3 "sure" answers on, shows "when you said Sure you were right r of n times". Stored only on the student's device (`econsim-calibration`, last 200); not sent anywhere and not part of exit tickets. Applies to every lab with `graphLab.predict: true` — **all 10 Graph Labs**.
- **`graphLab.predictQuestion`** — `{ prompt:{en,hi}, choices:[{kind,label:{en,hi}}], answer(result, base, trial) → kind|null }`. Used by the 7 labs whose `verdict.kind` is overloaded or constant (budget line parallel/swivel, which cost curves move, equilibrium output up/down/same, PPC zone, AD–AS gap type, saving/dissaving, rupee direction). `answer` reads the model's own output for the scenario against the lab-defaults output (`glComputeScenarioResult`); returning `null` fails open (the scenario just applies). **On a PREDICT lab the scenario button's note is withheld until the student commits** — it is the answer — and reappears in the result. `tools/test-predict.js` pins each scenario to a textbook answer written independently of `answer()`; a new scenario needs its expected answer there.
- **PREDICT card (`simulator`-mode sims)** — `sim.predict = { controlId, prompt,
  choices, evaluate(before, after) }` (`js/sim-engine.js`'s `resetPredictCard`/
  `checkPredictReveal`). For a *continuous* slider rather than a discrete scenario click:
  the student guesses a trend, then the guess auto-grades the first time they actually
  move `controlId`, comparing `sim.compute()`'s own metrics before/after.
  `evaluate` returning `null` (e.g. a `select` control got switched to a mode the
  question doesn't apply to) leaves the card pending rather than grading a stale
  question — always design `evaluate` to fail this way, never to guess. Currently wired
  only through the `sim.compute` path — a `customRender` sim's `checkPredictReveal` call
  would need adding to `renderSimChart()`'s customRender branch before this could work
  there too.
- **Teaching & Learning Toolkit** — `sim.tlm = { keyIdea?, commonMistakes?:[...],
  examTip?, thinkQuestion?, activity?:{title,instructions}, exitTicket?, teacherExplain?,
  quickCheck?:{question,options,correctIndex,explain} }` (`js/sim-engine.js`'s
  `renderTLM`/`renderQuickCheck`, index.html's `#tlm-card`). Mode-agnostic — wired once
  at the shared `renderSim()` level, works identically on `simulator`/`graphlab`/
  `datalab`/`explorer`. Every field is independent and optional; render only what a sim
  actually declares. `quickCheck` is a single ungraded MCQ, deliberately not the full
  Quiz modal (no pool, no score, no Bloom's tag) — don't blur that line.
- **Misconception-tagged quiz answers** — `q.misconceptions = { <original option
  index>: {en,hi} }` on a `QUIZ_BANK` static question (`js/quiz-engine.js`'s
  `normalizeQuizQuestion`/`selectQuizAnswer`). Converted internally to a map keyed by the
  option's own text (so it survives `shuffleQuizOptions()`), and shown — in addition to,
  never instead of, `explain` — only for the specific wrong option the student picked.
  Use it for a genuinely common, *specific* mix-up (the classic movement-vs-shift or
  inside-vs-outside swaps), not as a second `explain` for every option.

## No build system — how "typecheck/lint/test/build" actually run here

There is no `package.json`, bundler, TypeScript, or test runner in the original repo.
This pass added a minimal one (`package.json` + `tools/`) using tools already available
in this environment (Node 22, global `eslint`, global `playwright`) rather than inventing
a framework the project never had:

- **Typecheck** → `node --check` on every `js/*.js` file (syntax-level; this codebase is
  untyped JS, so there is no real type system to check).
- **Lint** → `npx eslint js/*.js` (flat config at `eslint.config.js`).
- **Test** → `node tools/test-curriculum.js`: loads the math/data helpers and every
  `compute()` / `dataLab.calculate()` in a DOM-free Node context, sweeps each control's
  full min/max/step domain asserting no NaN/Infinity, and checks specific formula
  correctness (mean/median/mode, Karl Pearson r, Spearman's rank, GDP three-method
  equality, elasticity signs, etc.) plus curriculum-registry integrity (no duplicate
  `syllabusId`, no sim mapped to a class/part/unit absent from `CURRICULUM_NODES`).
- **Test** also runs `tools/test-life.js` (required by the file above): the Living Worlds'
  economics, expert and must-not-earn runs, determinism, and the bilingual sweep.
- **Test** also runs `tools/test-oracle.js`: an independent checker. The committed answers
  in `tools/oracle/fixtures/*.json` were computed by the Python libraries principle-viz,
  utility-viz and macro-viz from each simulator's shown formulas; the app's `compute()`/`model()` must match them, and so
  must Graph Lab scenario notes and verdicts, the readings-panel labels (e.g. "Elastic",
  "INSIDE the PPC") and "not defined" (null) values. Covered: market equilibrium and
  controls, market demand, IC equilibrium, price elasticity of demand/supply, PPC/MRT, and
  the Keynesian cross (2,696 cases). Python is needed only to regenerate the
  answers after a deliberate model change (`npm run oracle:fixtures`); see
  `tools/oracle/README.md`.
- **Test** also runs `tools/test-explainers.js`: the hand-drawn explainer pages in
  `explainers/` (see *Explainer pages* below). It checks each page carries its licence
  notice, loads nothing from the network, embeds the current sheet source, is opened by a
  sim, and that the sheet's own model agrees with the sim's `compute()`. No Bun or browser
  is needed; only the committed pages.
- **Build** → there is nothing to bundle; "build" means `tools/smoke.js` (a Playwright
  headless pass) serves the static files, opens every simulation, exercises its
  controls, and asserts zero console/page errors, at both a desktop and a mobile
  viewport.

Run all four with `npm run verify` (needs `npm install` once for eslint; all five steps pass on this branch). Run them after every module you add — do not batch
verification to the end of a session.

## Explainer pages (`explainers/*.html`) — hand-drawn picture stories

A sim with `explainer: '<name>'` shows a **✏️ Picture story** link in the sim top bar
(`#sim-explainer`, set in `openSim()`), which opens `explainers/<name>.html` in a new tab:
one self-contained, offline page with a step-by-step drawing, buttons and Play all. There
are four: `multiplier-rounds` (from `macro-multiplier`), `money-creation` (from
`macro-money-creation`), `circular-flow` (from `macro-gdp`, two-sector only) and
`national-income` (from `macro-national-income-methods`).

- They are built on a developer's machine with the fan-made tinycharts generator
  (Bun + `node tools/tinycharts/make.js`), like the Python oracle: sources in
  `tools/tinycharts/sheets/`, built pages committed. `npm run verify` never needs it.
- **Licence:** the generator is PolyForm **Noncommercial** 1.0.0. Allowed because the app
  is free and non-commercial; if that ever changes, remove or redraw these pages. Never
  copy the generator's code into `js/`. Every page must keep its notice (the test checks).
  No rights to the tinycharts design or name: the app calls them "Picture story".
- Lettering on a sheet is English only (a generator rule); the link and its tooltip are
  bilingual. Use the sim's own numbers, and add economics checks for every new sheet to
  `tools/test-explainers.js`. If a sim's model changes, rebuild its sheet.
- How to build and add one: `tools/tinycharts/README.md`.

## The AI Tutor ("Multiplier Coach", `js/ai-tutor.js`) — a per-sim rule-based coach

Requested as an "AI-native, adaptive learning" upgrade (state-aware chat that can also
drive the sim's own controls, dynamic real-world scenario text, and adaptive quiz/mission
generation). This app is 100% static files with **no backend and no build step** — the
same constraint that shaped Mima above — so, exactly like `js/mima-explain.js`, this is a
**deterministic template engine over the sim's own `compute()`**, not a real LLM call:
calling a real LLM directly from the browser would ship its API key to every visitor,
which this project has no server to prevent. If a genuine LLM backend is ever added (a
serverless proxy holding the key), it should replace the FAQ/answer logic in
`js/ai-tutor.js` without touching how the rest of the app calls it — mirroring
`js/mima-voice.js`'s "swap this one file" contract.

- **Scope**: opt-in via `sim.aiTutor = { scenarios, missions }` on a sim's entry in its
  `js/simulations*.js` file. Currently wired to exactly one sim — `macro-multiplier`
  (the named Investment Multiplier, Class XII Unit 3) — chosen because bidirectional
  slider actuation and a live-computed quiz answer are easiest to verify unambiguously on
  a sim with few, orthogonal, linearly-related controls. Extending to another sim means
  adding its own `aiTutor` config; nothing in `js/ai-tutor.js` is hard-coded to this one
  sim's id.
- **Distinct from Mima**: Mima (above) is app-wide, read-only, and explains what already
  rendered. This tutor is a dedicated per-sim side panel (`#ai-tutor-card`, hidden unless
  the active sim declares `aiTutor`) that can also **actuate**: a typed question like
  *"what if MPC falls?"* is parsed for a control + direction, moves that control's real
  slider through the exact same code path a manual drag uses (`renderSimChart(sim)`), and
  then reads the reply back from `getMimaContext()` — the same structured effect data
  Mima and the readings panel already render — so the tutor's explanation of what it just
  did can never diverge from what the readings panel shows.
- **Dynamic scenario line**: `sim.aiTutor.scenarios[controlId].up|down(value, isHindi)` —
  a bilingual, hand-authored template bank (four controls × two directions × two
  languages on `macro-multiplier`), re-rendered after every real transition off the
  student's own interaction history (not off the raw sim state), so it always describes
  the variable the student most recently touched.
- **Adaptive quiz**: `generateQuiz()` reads the last few touched control ids from session
  interaction history and asks a question whose numbers and correct answer come straight
  from that render's own `compute()` metrics (`k`, `kt`, `dySpending`, `dyTax`) — never a
  hand-authored number, so it cannot drift from the model the way an authored question
  could. Distractors are algebraic near-misses (half, 1.5×, sign-flip) of the real answer.
- **Missions / session XP**: `sim.aiTutor.missions[]` follows the exact same
  `{prompt, hiPrompt, check(state, metrics)}` shape as a sim's existing `challenge` —
  reuse, not a parallel mechanic. XP here is a **session-only counter local to this
  panel**, not the app's Profile/Badges system (`CLAUDE.md`'s existing note that
  XP/Badges/Profile are still UI-only placeholders remains true — this tutor doesn't wire
  into that system, to avoid overclaiming progress that doesn't persist).
- **Scoped aesthetic**: `.ai-tutor-card` in `css/styles.css` uses its own slate/zinc +
  electric-blue/emerald CSS variables (`--at-*`), independent of the app's purple
  glassmorphism, with a local 🌙/☀️ toggle (`.ai-tutor-dark`) — scoped to this one card so
  it can't regress any other sim's styling.
- **Tested in `tools/test-curriculum.js`** (`testAiTutorConfig`): every mission's
  threshold is checked as actually reachable by sweeping the sim's own controls through
  its own domain (never an XP goal the model can't produce), and every scenario generator
  is checked at both ends of its control's domain, in both languages, for real non-empty
  text. `js/ai-tutor.js` itself is DOM-wiring code (chat panel, quiz buttons) and is
  additionally exercised end-to-end with real Playwright pointer/typing events (bidirectional
  actuation, FAQ answers, quiz generation + grading, theme toggle, Hindi toggle, and
  hide-on-switch to a non-`aiTutor` sim) as part of manual verification before shipping —
  not yet folded into `tools/smoke.js`'s automated sweep (open backlog item).

## Classroom loop (`js/classroom.js`, `js/classroom-ui.js`, `teacher.html`) — no backend

- **📎 Assign** (sim top bar) copies `index.html#a=<b64url JSON>` carrying sim id, language, current control values (simulator controls or Graph Lab vars) and a ≤140-char note. Opening it (also on `hashchange`) opens the sim, applies the values through the same DOM/`glSetVar` paths a student uses, and shows the note (textContent only).
- **🎫 Exit ticket** appears on quiz results: `ES1.<payload>.<checksum>` (sim, name, score/total, day). The checksum catches typos and edits only — **it is forgeable; never describe it as secure or use it for high-stakes marks.**
- `teacher.html` pastes codes → per-lab averages, student table, CSV (formula-injection-safe). Nothing is uploaded.
- Tickets also carry `w`: the syllabus topic of each wrong answer (`quizTopicOf`: the question's `syllabusId`, else the sim's single topic, else the sim id — never a guess among several). `teacher.html` turns these into a "Topics to reteach" heatmap. Older tickets without `w` still decode.
- The codec is pure and tested in `tools/test-classroom.js`. **Note:** the harness's `ok()` is `(condition, label)`; `tools/test-classroom.js` and `tools/test-predict.js` wrap it label-first — an unwrapped `ok('label', cond)` always passes, so check a new test can fail before trusting it. Backlog: per-misconception ids (needs stable ids on `q.misconceptions`), Data Lab survey sharing.

## Working conventions

1. Never remove or repurpose an existing `sim.id` — cards may be referenced by saved
   progress. Extend entries; don't replace them.
2. Every sim must carry `class`, `part`, `unit`, `syllabusId(s)`, and `mode`. These drive
   the generated coverage matrix — an entry without them is invisible to it. It also needs
   a `QUIZ_BANK` entry (`js/quiz-data*.js`) and a `SIM_I18N_HI` entry (`js/i18n_hi*.js`);
   `tools/test-curriculum.js` fails the build without both.
3. If a sim's content is not explicitly named in `curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md`
   for the unit it sits under (even if it's standard NCERT content from a prior
   syllabus), set `enrichment: true` and say why in `enrichmentNote`. Do not silently
   claim syllabus coverage for it.
4. Reuse `js/sim-engine.js`'s shared helpers (`fmt`, `range`, `lineIntersect`,
   `plotlyDefaultLayout`, the practice/challenge/what-changed renderers) instead of
   duplicating logic per simulation.
5. Any numeric formula you add belongs in `tools/test-curriculum.js` too — an
   uncovered `compute()` is exactly the kind of "claims tested, isn't" gap this project
   is trying to avoid. A Graph Lab's `graphLab.model()` is swept across every variable's
   **full** declared domain (not just min/mid/max), because a drag calls it once per
   pixel and an NaN two-thirds of the way through a drag is one a student would hit.
6. Before changing (not just adding) a sim's economics, read `docs/economics/models/`
   first if that concept has a worked reference there — it documents the assumptions
   the current `compute()`/`model()` relies on, so a "fix" doesn't break an assumption
   another part of the same sim (or its quiz bank's `applyTemplates`) depends on. If the
   concept has no reference file yet and you're touching its formula meaningfully,
   add one — see `docs/economics/README.md` for the template and folder layout.
