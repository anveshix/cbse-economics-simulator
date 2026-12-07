"""Roadmap Step 5 — Class XI · Part B · Unit 4: production possibility curve and
opportunity cost (XI-B-U4-PPF-OC).

micro-ppf — oracle: principle-viz (MIT), `core.ppf.ProductionPossibilitiesFrontier`.
  The app's frontier Y = C − X²/C is principle-viz's PPF with both intercepts
  at C and curvature 2: y_at(x) = C·(1 − (x/C)²). `opportunity_cost_x(x)` is
  the MRT (Y given up per extra X) and `assess(x, y)` says whether the plotted
  point is efficient, inefficient or unattainable.

gl-ppc-drag — the Graph Lab draws a quarter circle y = √(R² − x²),
  R = 40 + growth. principle-viz's PPF family y = Yint·(1 − (x/Xint)^k) cannot
  draw a circle, so this part is checked against rules worked out by hand:
  * frontier: y(x) = √(R² − x²) for 0 ≤ x ≤ R, nothing beyond x = R;
  * MRT = −dy/dx = x / y (implicit differentiation of x² + y² = R²), checked
    here against a numerical derivative before anything is written;
  * position, by the same test principle-viz's assess() uses: beyond the
    X-intercept ⇒ unattainable; otherwise compare Y with the frontier's Y at
    that X (the lab allows 1.2 units either way, since the point is dragged
    in whole units);
  * opportunity cost: the MRT on the curve, 0 inside (idle resources), not
    defined outside or where every resource already makes X.

Textbook rules checked before anything is written (any failure aborts):
  * the frontier meets both axes at its intercepts and slopes down;
  * the MRT rises as X rises (law of increasing opportunity cost — concave PPC);
  * the cost of one more whole unit of X lies between the MRTs at both ends;
  * a point scaled toward the origin is inefficient, away from it unattainable;
  * growth shifts the whole curve outward, so every old efficient point is
    inside the new curve.
"""

from __future__ import annotations

import math
from importlib.metadata import version

from principle_viz.core.ppf import PointStatus, ProductionPossibilitiesFrontier

from common import require

FILENAME = "xi-micro-u4-ppc.json"

STATUS_OF_TYPE = {"on": PointStatus.EFFICIENT, "inefficient": PointStatus.INEFFICIENT, "unattainable": PointStatus.UNATTAINABLE}
STATUS_LABEL = {
    PointStatus.EFFICIENT: "On the PPF — Productively Efficient",
    PointStatus.INEFFICIENT: "Inside the PPF — Inefficient",
    PointStatus.UNATTAINABLE: "Outside the PPF — Unattainable",
}
SCALE = {"on": 1.0, "inefficient": 0.75, "unattainable": 1.2}
RESOURCES = (10, 13, 16, 20, 24, 27, 30)


def micro_ppf_cases() -> list[dict]:
    cases = []
    for c in RESOURCES:
        frontier = ProductionPossibilitiesFrontier(x_intercept=c, y_intercept=c, curvature=2)
        where = f"micro-ppf (C = {c})"
        require(abs(frontier.y_at(0) - c) < 1e-9 and abs(frontier.y_at(c)) < 1e-9, f"{where}: the PPF meets the axes at C.")
        mrts = [frontier.opportunity_cost_x(x) for x in range(0, c + 1)]
        require(all(b > a for a, b in zip(mrts, mrts[1:])), f"{where}: the MRT must rise as X rises (increasing opportunity cost).")
        for x in range(0, c):
            give_up = frontier.y_at(x) - frontier.y_at(x + 1)
            require(mrts[x] - 1e-9 <= give_up <= mrts[x + 1] + 1e-9,
                    f"{where}: the Y given up for X {x} → {x + 1} lies between the MRTs at both ends.")
        # Every X up to C, plus the slider's top (X = 30), which the app caps at C.
        for x in sorted(set(range(0, c + 1)) | {30}):
            x0 = min(x, c)
            y_frontier = frontier.y_at(x0)
            mrt = frontier.opportunity_cost_x(x0)
            for point_type, scale in SCALE.items():
                px, py = x0 * scale, y_frontier * scale
                status = frontier.assess(px, py)
                require(status == STATUS_OF_TYPE[point_type],
                        f"{where}, X = {x}, {point_type}: the plotted point ({px:g}, {py:g}) is {status.value}.")
                case = {
                    "label": f"C = {c}, X = {x}, {point_type}",
                    "input": {"resources": c, "x": x, "pointType": point_type},
                    "expectMetrics": {"X": px, "Y": py, "Yfrontier": y_frontier, "mrt": mrt, "pointType": point_type},
                    "expectReadings": {"Point Status": STATUS_LABEL[status]},
                }
                if status == PointStatus.EFFICIENT:
                    case["expectMetrics"]["oppCost"] = mrt
                elif status == PointStatus.INEFFICIENT:
                    case["expectMetrics"]["oppCost"] = 0.0
                else:
                    case["expectNull"] = ["oppCost"]
                cases.append(case)
    return cases


# ── gl-ppc-drag: quarter-circle PPC, hand-derived rules ─────────────────────
TOL = 1.2  # the lab's "on the curve" allowance, in units of Y


def circle_y(r: float, x: float) -> float:
    return math.sqrt(r * r - x * x)


def ppc_answer(px: int, py: int, growth: int) -> dict:
    r = 40 + growth
    where = f"gl-ppc-drag (X = {px}, Y = {py}, growth {growth:+d})"
    expect: dict = {}
    null: list[str] = []
    if px > r:
        zone = "outside"  # beyond the X-intercept: no allocation reaches it
        null += ["onY", "mrt", "oppCost"]
    else:
        on_y = circle_y(r, px)
        gap = py - on_y
        require(abs(abs(gap) - TOL) > 1e-9, f"{where}: case sits on the tolerance edge; pick another.")
        zone = "on" if abs(gap) < TOL else "inside" if gap < 0 else "outside"
        expect["onY"] = on_y
        if px < r:
            mrt = px / on_y
            h = 1e-6
            numeric = (circle_y(r, max(0.0, px - h)) - circle_y(r, px + h)) / (px + h - max(0.0, px - h))
            require(abs(numeric - mrt) < 1e-4 * max(1.0, mrt), f"{where}: MRT = x/y must equal −dy/dx.")
            expect["mrt"] = mrt
        else:
            null.append("mrt")  # vertical at X = R
        if zone == "on" and px < r:
            expect["oppCost"] = expect["mrt"]
        elif zone == "inside":
            expect["oppCost"] = 0.0
        else:
            null.append("oppCost")
    expect["zone"] = zone
    case = {
        "label": f"X = {px}, Y = {py}, growth {growth:+d}",
        "input": {"px": px, "py": py, "growth": growth},
        "expectMetrics": expect,
        "expectReadings": {"Position": {"on": "ON the PPC", "inside": "INSIDE the PPC", "outside": "OUTSIDE the PPC"}[zone]},
    }
    if null:
        case["expectNull"] = sorted(set(null))
    return case


SCENARIOS = [  # label and set must match the Graph Lab's scenario buttons
    ("A point ON the curve", {"px": 24, "py": 32}),
    ("A point INSIDE", {"px": 15, "py": 15}),
    ("A point OUTSIDE", {"px": 38, "py": 38}),
    ("Economic growth", {"growth": 12}),
]
DEFAULTS = {"px": 20, "py": 25, "growth": 0}
NOTE_WORDS = {"on": ["full employment"], "inside": ["unemployment"], "outside": ["unattainable"]}


def gl_ppc_cases() -> list[dict]:
    cases = []
    for growth in (-10, 0, 12, 15):
        r = 40 + growth
        ys = [circle_y(r, x) for x in range(0, r + 1)]
        require(all(b < a for a, b in zip(ys, ys[1:])), f"gl-ppc-drag (growth {growth:+d}): the PPC slopes down.")
        mrts = [x / circle_y(r, x) for x in range(0, r)]
        require(all(b > a for a, b in zip(mrts, mrts[1:])), f"gl-ppc-drag (growth {growth:+d}): MRT rises along the PPC.")
        if growth > 0:
            require(all(circle_y(r, x) > circle_y(40, x) for x in range(0, 40)),
                    f"gl-ppc-drag (growth {growth:+d}): growth shifts the whole PPC outward.")
        for px in range(0, 49, 6):
            for py in range(0, 49, 6):
                cases.append(ppc_answer(px, py, growth))
    # A band of points right around the curve (and past its end), where the
    # position test matters most.
    for growth in (-10, 0):
        r = 40 + growth
        for px in range(0, min(48, r + 3) + 1):
            base = round(circle_y(r, px)) if px <= r else 0
            for py in sorted({base - 2, base, base + 2}):
                if 0 <= py <= 48 and (px % 6 or py % 6):
                    cases.append(ppc_answer(px, py, growth))
    for label, setting in SCENARIOS:
        state = dict(DEFAULTS, **setting)
        case = ppc_answer(state["px"], state["py"], state["growth"])
        zone = case["expectMetrics"]["zone"]
        case["label"] = f"Scenario: {label}"
        case["input"] = setting
        case["scenario"] = label
        case["expectNoteWords"] = ["outward"] if setting.get("growth", 0) > 0 else NOTE_WORDS[zone]
        cases.append(case)
    require(next(c for c in cases if c.get("scenario") == "A point ON the curve")["expectMetrics"]["zone"] == "on",
            "gl-ppc-drag: (24, 32) lies exactly on x² + y² = 40².")
    return cases


def build() -> dict:
    return {
        "about": (
            "Reference answers for the PPC sims: micro-ppf from principle-viz's ProductionPossibilitiesFrontier "
            "(y_at, opportunity_cost_x, assess); gl-ppc-drag's quarter-circle PPC from hand-derived rules "
            "(principle-viz cannot draw a circle). Generated by tools/oracle/generate_fixtures.py; checked by "
            "tools/test-oracle.js. Do not edit by hand."
        ),
        "roadmapStep": "Step 5 — Class XI Part B Unit 4: production possibility curve and opportunity cost (MRT)",
        "oracle": {"package": "principle-viz", "version": version("principle-viz")},
        "tolerance": 1e-9,
        "sims": {
            "micro-ppf": {
                "kind": "simulator",
                "model": ["Y = C − X²/C = ProductionPossibilitiesFrontier(C, C, curvature 2)",
                          "MRT = opportunity_cost_x(X0); point status = assess(X, Y); inside/outside = 0.75× / 1.2× the frontier point"],
                "formulaText": ["Y = C − X² / C", "Marginal Rate of Transformation = 2X / C"],
                "cases": micro_ppf_cases(),
            },
            "gl-ppc-drag": {
                "kind": "graphlab",
                "model": ["Hand-derived: y = √(R² − x²), R = 40 + growth; MRT = x/y; on if |Y − y(X)| < 1.2, unattainable if X > R"],
                "checkScenarioNotes": True,
                "cases": gl_ppc_cases(),
            },
        },
    }
