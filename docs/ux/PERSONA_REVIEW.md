# Persona review — EconSim Pro (PGT + 10 students)
Status: evidence from automated audits (axe-core, graph harness, syllabus coverage script) + walkthrough.
All new wording is **teacher review needed**.

## Evidence base
| Check | Result |
|---|---|
| `npm run verify` | green (67,588 test assertions, 501 smoke) |
| Graph harness, 39 chart sims × desktop/phone × EN/HI | no real overflow/clipping left |
| axe-core WCAG A/AA, 5 screens | clean after this PR (was: contrast, nested-interactive, slider value, svg-img-alt) |
| Syllabus → graph coverage | 45 of 59 `CURRICULUM_NODES` have a graph; **14 are explorer cards only** |

## Economics PGT (teacher)
- **Good:** model-driven graphs, board-exam corner, bilingual text, classroom link.
- **Gaps:** (1) 14 syllabus nodes have no visual (XI Unit 1 Economics/Statistics role, Data collection, Branches of Economics; XII Basic concepts; XII-B Unit 6 ×7, Rural, Sustainable). Any graph there must be "illustrative", not invented statistics. (2) No chapter-wise reading order — content is sim-first, not book-first. (3) XP/Badges/Profile are UI-only placeholders, text over-promises. (4) Exit-ticket checksums are forgeable — not for marks.

## Ten student personas
| # | Student | Pain found | Status |
|---|---|---|---|
| 1 | Weak-maths XI | Too many curves at once | **Fixed here:** Points / Shifts layer toggles in Graph Lab |
| 2 | Boards-topper XII | Wants exam-style diagrams + marks | Exam corner exists; add diagram-answer templates (open) |
| 3 | Hindi-medium | Some chart text English-only | Hindi harness run clean; keep checking new strings |
| 4 | Low-end Android / slow data | Plotly 4.6 MB | Open: lazy-load Plotly only for chart sims |
| 5 | Screen-reader user | Sliders w/o value, nested buttons | **Fixed here** |
| 6 | Colour-blind | Red/green curve pairs | Open: add dash/marker differences, not colour alone |
| 7 | Dyslexia / ADHD | Dense sidebar cards | Cards collapsed by default; open: focus mode |
| 8 | Night-before revision | No one-page summary per chapter | Open: chapter recap view (book reader) |
| 9 | CUET / Olympiad | Needs harder numericals | Open: enrichment-tagged items |
| 10 | Homework via classroom link | Progress not saved | Open: needs XP/Profile decision |

## Prioritised next steps
1. Decide XP/Badges: wire to localStorage progress **or** remove placeholder text.
2. Book reader: chapter → topic → subtopic page joining `sim.concept`, `sim.formulas`, sim link (data already in `CURRICULUM_NODES`).
3. Illustrative visuals for the 14 graph-less nodes, tagged `enrichment` + "teacher review needed".
4. Colour-blind-safe series styling; lazy-load Plotly.
