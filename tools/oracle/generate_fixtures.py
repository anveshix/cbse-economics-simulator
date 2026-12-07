#!/usr/bin/env python3
"""Write reference answers ("fixtures") for the app's simulators.

Roadmap Step 0 (docs/EXTERNAL_TOOLS_ROADMAP.md). One module per chapter:

    xi_micro_u7_market.py       Step 1 — market equilibrium, price controls (principle-viz)
    xi_micro_u5_market_demand.py Step 2 — individual → market demand     (principle-viz)
    xi_micro_u5_u6_elasticity.py Step 4 — price elasticity of demand/supply, TE method (principle-viz)
    xi_micro_u4_ppc.py          Step 5 — PPC, MRT, on/inside/outside   (principle-viz + hand rules)
    xi_micro_u5_consumer_ic.py  Step 3 — IC + budget line equilibrium   (utility-viz)
    xii_macro_u3_income.py      Step 6 — consumption, multiplier, AD = AS, gaps (macro-viz)

How the checker works
---------------------
1. Each module rebuilds a simulator's model from the formulas the app shows
   students, then asks an independent, MIT-licensed economics library for the
   answers.
2. Before anything is written, the answers are checked against the textbook
   rules (e.g. "a rise in the price of a complement shifts demand left, so P
   falls and Q falls"; "at the consumer's equilibrium MRS = Px/Py"). If any
   rule fails, nothing is written and the run exits with an error.
3. The answers go to tools/oracle/fixtures/*.json, which are committed.
4. tools/test-oracle.js (run by `npm test` / `npm run verify`) feeds the same
   inputs to the app's own compute()/model() and fails on any disagreement.

Python is needed only to regenerate the fixtures (after changing a model on
purpose). `npm run verify` reads the committed JSON and needs no Python.

Usage (from the repository root):
    python3 -m venv .venv && .venv/bin/pip install -r tools/oracle/requirements.txt
    npm run oracle:fixtures
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

try:
    import xi_micro_u4_ppc
    import xi_micro_u5_consumer_ic
    import xi_micro_u5_market_demand
    import xi_micro_u5_u6_elasticity
    import xi_micro_u7_market
    import xii_macro_u3_income
except ImportError as err:
    sys.exit(
        f"A required package is missing ({err.name}). From the repository root run:\n"
        "  python3 -m venv .venv\n"
        "  .venv/bin/pip install -r tools/oracle/requirements.txt\n"
        "  npm run oracle:fixtures"
    )

from common import PROBLEMS, dump

FIXTURE_DIR = HERE / "fixtures"
CHAPTERS = (
    xi_micro_u7_market,
    xi_micro_u5_market_demand,
    xi_micro_u5_consumer_ic,
    xi_micro_u5_u6_elasticity,
    xi_micro_u4_ppc,
    xii_macro_u3_income,
)


def main() -> int:
    built = [(chapter.FILENAME, chapter.build()) for chapter in CHAPTERS]
    if PROBLEMS:
        print("Textbook-rule check FAILED — no fixtures written:", file=sys.stderr)
        for problem in PROBLEMS:
            print(f"  - {problem}", file=sys.stderr)
        return 1

    FIXTURE_DIR.mkdir(parents=True, exist_ok=True)
    for filename, fixture in built:
        text = dump(fixture)
        json.loads(text)  # the hand-laid-out JSON must still parse
        (FIXTURE_DIR / filename).write_text(text, encoding="utf-8")
        total = sum(len(s["cases"]) for s in fixture["sims"].values())
        oracle = fixture["oracle"]
        print(f"Wrote tools/oracle/fixtures/{filename} ({total} cases, {oracle['package']} {oracle['version']}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
