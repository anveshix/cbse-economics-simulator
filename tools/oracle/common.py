"""Helpers shared by every chapter's oracle module."""

from __future__ import annotations

import json
import math

# Every textbook-rule violation is collected here; any entry aborts the run
# and no fixture file is written.
PROBLEMS: list[str] = []


def require(cond: bool, message: str) -> None:
    if not cond:
        PROBLEMS.append(message)


def sig(value: float, digits: int = 9) -> float:
    """Round to `digits` significant figures.

    Used for answers from a numerical solver, so tiny last-digit noise does not
    change the committed JSON when the fixture is regenerated.
    """
    if value == 0 or not math.isfinite(value):
        return value
    return float(f"{value:.{digits}g}")


def dump(fixture: dict) -> str:
    """Pretty JSON, but one line per case so a model change reads as a clear diff."""
    lines = ["{"]
    top = [(k, v) for k, v in fixture.items() if k != "sims"]
    for key, value in top:
        lines.append(f"  {json.dumps(key)}: {json.dumps(value, ensure_ascii=False)},")
    lines.append('  "sims": {')
    sims = list(fixture["sims"].items())
    for i, (sim_id, sim) in enumerate(sims):
        lines.append(f"    {json.dumps(sim_id)}: {{")
        for key, value in sim.items():
            if key != "cases":
                lines.append(f"      {json.dumps(key)}: {json.dumps(value, ensure_ascii=False)},")
        lines.append('      "cases": [')
        cases = sim["cases"]
        for j, case in enumerate(cases):
            comma = "," if j < len(cases) - 1 else ""
            lines.append(f"        {json.dumps(case, ensure_ascii=False)}{comma}")
        lines.append("      ]")
        lines.append("    }" + ("," if i < len(sims) - 1 else ""))
    lines.append("  }")
    lines.append("}")
    return "\n".join(lines) + "\n"
