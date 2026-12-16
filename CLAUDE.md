# CLAUDE.md — EconSim Pro (CBSE Economics 030 Simulator)

Static, no-build vanilla HTML/CSS/JS app teaching CBSE Economics (030) Class XI–XII through simulations, Graph Labs,
Data Labs and explainers. No backend; runs from `file://` or any static server.

The full contract (architecture, Living Economy, Graph Labs, MIMA, PREDICT, classroom loop) moved to
**`docs/architecture/AGENT_GUIDE.md`**. Read only the section your task touches, not the whole file.
Comments and docs that say "see CLAUDE.md's … section" now mean that guide.

## Commands
- `npm run verify` = typecheck (`node --check`) + lint + test (`tools/test-curriculum.js`, life, oracle, explainers) + build + smoke.
  Run it after every module, not at the end of a session.
- `npm run oracle:fixtures` only after a deliberate model change (needs Python).

## Curriculum source of truth
- `curriculum/Economics_2026-27_Content_MicroContent_Taxonomy.md` governs every class/part/unit label. If code disagrees, code is wrong.
- `js/curriculum-data.js` (`CURRICULUM_NODES`) is the machine-checked registry. Never hand-maintain a second coverage table.
- XI: Part A Statistics (Units 1–3), Part B Microeconomics (4–7). XII: Part A Macroeconomics (1–5), Part B Indian Economic Development (6–8).

## Rules that must not be broken
1. **Economics correctness beats visual novelty.** A pretty sim that teaches a wrong relationship is a failed feature.
2. Validation is two-level: `npm run verify` green AND the model's own math produces the relationship the UI claims
   (`docs/economics/validation/README.md`). Remove clamps or say what they do.
3. The model drives the visual: no `customRender`/`graphLab` picture that implies what `compute()`/`model()` does not produce.
4. Never remove or repurpose a `sim.id`. Every sim needs `class`, `part`, `unit`, `syllabusId(s)`, `mode`, a `QUIZ_BANK` entry
   and a `SIM_I18N_HI` entry.
5. Content not named in the taxonomy → `enrichment: true` with a reason in `enrichmentNote`.
6. Reuse `js/sim-engine.js` helpers. Every new formula gets a test in `tools/test-curriculum.js`.
7. Before changing a sim's economics, read its file in `docs/economics/models/` if one exists.
8. Exit-ticket checksums are forgeable: never call them secure or use them for high-stakes marks.

## Working style
- One task = one branch = one PR. PR text: Before / After in plain words, then How.
- Bilingual: English with the Hindi term in brackets, e.g. Elasticity (लोच).
- New questions or explanations are marked "teacher review needed" in the PR until the owner checks them.
- Keep this file under 45 lines; put detail in `docs/`.
