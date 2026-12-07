"""Roadmap Step 3 — Class XI · Part B · Unit 5: consumer's equilibrium by
indifference-curve analysis (budget line, IC, MRS = Px/Py).

Oracle: utility-viz (MIT). Its `solve()` finds the best affordable bundle by
numerical constrained optimisation (scipy SLSQP) — a different method from the
closed-form Cobb-Douglas formulas the app uses, which is what makes it an
independent check. Its answers carry about 1e-6 relative noise, so this fixture
compares with a relative tolerance (see RELATIVE_TOLERANCE).
"""

from __future__ import annotations

import warnings
from importlib.metadata import version

from scipy.optimize import brentq
from utility_viz import comparative_statics, solve
from utility_viz.models.consumer.edgeworth_compute import mrs as numerical_mrs
from utility_viz.models.utility import CobbDouglas

from common import require, sig

FILENAME = "xi-micro-u5-consumer-ic.json"

# utility-viz's SLSQP solver agreed with the exact Cobb-Douglas answer to within
# 1.4e-6 (relative) over 252 test bundles. 1e-5 leaves a safe margin and still
# catches any real modelling error, which would be off by a percent or more.
RELATIVE_TOLERANCE = 1e-5
# A change smaller than this (relative) is solver noise, not a real change.
NO_CHANGE = 1e-4


def mrs_at(model: CobbDouglas, x: float, y: float) -> float:
    """MRS = MUx / MUy at (x, y), by utility-viz's central-difference helper."""
    return float(numerical_mrs(model, x, y, x_max=1e9, y_max=1e9, eps=1e-12, h=1e-6))


def direction(new: float, old: float) -> str:
    if abs(new - old) <= NO_CHANGE * max(abs(old), 1e-12):
        return "none"
    return "up" if new > old else "down"


def check_equilibrium(where: str, model: CobbDouglas, px: float, py: float, income: float):
    """Solve, then check every textbook property of the IC equilibrium."""
    eq = solve(model, px, py, income)
    x, y = eq.x, eq.y
    mrs = mrs_at(model, x, y)
    ratio = px / py

    require(eq.bundle_type == "interior", f"{where}: expected an interior equilibrium, got {eq.bundle_type}.")
    require(abs(px * x + py * y - income) <= 1e-6 * income,
            f"{where}: E must spend the whole income (Px·X + Py·Y = M).")
    require(abs(mrs - ratio) <= 1e-4 * ratio,
            f"{where}: at E the IC must be tangent to the budget line (MRS {mrs:.6g} vs Px/Py {ratio:.6g}).")

    # E is on the highest attainable IC: nearby affordable bundles give less.
    for factor in (0.95, 1.05):
        xa = x * factor
        ya = (income - px * xa) / py
        if ya > 0:
            require(model(xa, ya) < eq.utility,
                    f"{where}: another bundle on the budget line beats E (x = {xa:.4g}).")

    # Diminishing MRS along the IC through E (the IC is convex to the origin).
    def y_on_ic(xv: float) -> float:
        return brentq(lambda yv: model(xv, yv) - eq.utility, 1e-9, 1e9)

    xs = (0.6 * x, x, 1.6 * x)
    mrs_along = [mrs_at(model, xv, y_on_ic(xv)) for xv in xs]
    require(mrs_along[0] > mrs_along[1] > mrs_along[2],
            f"{where}: MRS must fall as X rises along the IC (got {mrs_along}).")
    return eq, mrs


def check_demand_responses(where: str, model: CobbDouglas, px: float, py: float, income: float) -> None:
    """Signs the app's practice hints claim: both goods normal, law of demand,
    and quantities rising in proportion to income."""
    with warnings.catch_warnings():
        warnings.simplefilter("error")  # utility-viz warns on a sign violation
        cs = comparative_statics(model, px, py, income)
    eq = solve(model, px, py, income)
    require(cs.dx_dI > 0 and cs.dy_dI > 0, f"{where}: both goods should be normal (X* and Y* rise with income).")
    require(cs.dx_dpx < 0, f"{where}: law of demand — X* must fall when Px rises.")
    require(cs.dy_dpy < 0, f"{where}: law of demand — Y* must fall when Py rises.")
    for name, d, q in (("X", cs.dx_dI, eq.x), ("Y", cs.dy_dI, eq.y)):
        elasticity = d * income / q
        require(abs(elasticity - 1) < 1e-3,
                f"{where}: the app says {name}* rises in proportion to income (income elasticity 1); got {elasticity:.5f}.")


# ---------------------------------------------------------------------------
# micro-indifference-curve (js/simulations_class11_micro.js)
# Formulas shown in the app:
#   Budget Line: Px·X + Py·Y = Income
#   Equilibrium condition: MRS = Px / Py
#   Cobb-Douglas demand at equilibrium: X* = a·(Income/Px), Y* = (1−a)·(Income/Py)
# i.e. U = X^a · Y^(1−a), where a is the "Preference Weight for X" control.
# ---------------------------------------------------------------------------
IC_DEFAULTS = {"income": 150.0, "px": 5.0, "py": 5.0, "pref": 0.5}
IC_RANGES = {"income": (50.0, 300.0), "px": (2.0, 20.0), "py": (2.0, 20.0), "pref": (0.2, 0.8)}


def ic_solve(state: dict[str, float]):
    a = state["pref"]
    model = CobbDouglas(alpha=a, beta=round(1 - a, 10))
    where = f"micro-indifference-curve (M={state['income']:g}, Px={state['px']:g}, Py={state['py']:g}, a={a:g})"
    eq, mrs = check_equilibrium(where, model, state["px"], state["py"], state["income"])
    return eq, mrs


def ic_case(label: str, inp: dict[str, float], with_direction: bool, base=None) -> dict:
    state = {**IC_DEFAULTS, **inp}
    eq, mrs = ic_solve(state)
    case = {
        "label": label,
        "input": inp,
        "expectMetrics": {
            "X": sig(eq.x),
            "Y": sig(eq.y),
            "mrs": sig(mrs),
            "priceRatio": state["px"] / state["py"],
        },
    }
    if with_direction:
        case["expectDirection"] = {"x": direction(eq.x, base.x), "y": direction(eq.y, base.y)}
    return case


def build_indifference_curve() -> dict:
    base, _ = ic_solve(IC_DEFAULTS)
    a = IC_DEFAULTS["pref"]
    check_demand_responses("micro-indifference-curve (defaults)",
                           CobbDouglas(alpha=a, beta=1 - a), IC_DEFAULTS["px"], IC_DEFAULTS["py"], IC_DEFAULTS["income"])
    check_demand_responses("micro-indifference-curve (a = 0.2, Px = 12, Py = 3, M = 90)",
                           CobbDouglas(alpha=0.2, beta=0.8), 12.0, 3.0, 90.0)

    cases = [ic_case("Defaults", {}, True, base)]
    # One control moved to each end of its range: the practice prompts
    # ("raise Px only", "raise Income only").
    for control, (lo, hi) in IC_RANGES.items():
        for value in (lo, hi):
            cases.append(ic_case(f"{control} = {value:g} alone", {control: value}, True, base))
    # Grid across the whole control space.
    for income in (50.0, 150.0, 300.0):
        for px in (2.0, 5.0, 12.0, 20.0):
            for py in (2.0, 5.0, 12.0, 20.0):
                for pref in (0.2, 0.5, 0.8):
                    inp = {"income": income, "px": px, "py": py, "pref": pref}
                    cases.append(ic_case(f"M {income:g}, Px {px:g}, Py {py:g}, a {pref:g}", inp, False))
    return {
        "kind": "simulator",
        "model": [
            "U = X^a · Y^(1−a), a = Preference Weight for X",
            "Budget line: Px·X + Py·Y = Income",
            "Best affordable bundle found by utility-viz's numerical solver",
        ],
        "formulaText": ["Px·X + Py·Y = Income", "MRS = Px / Py", "X* = a·(Income/Px)"],
        "directionMetrics": {"x": "X", "y": "Y"},
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# gl-consumer-equilibrium-ic (js/simulations_graphlab.js)
# Formulas shown: 'Budget line: Px·X + Py·Y = M' and
# 'Utility used here: U = X^0.5 · Y^0.5, so MRS = MUx / MUy = Y / X'.
# ---------------------------------------------------------------------------
GL_MODEL = CobbDouglas(alpha=0.5, beta=0.5)
GL_DEFAULTS = {"M": 160.0, "Px": 5.0, "Py": 5.0}

# Copied from the lab's `scenarios` list; tools/test-oracle.js fails if the app
# gains or changes a scenario that is not listed here.
GL_SCENARIOS = [
    ("Income rises", {"M": 220.0}),
    ("Income falls", {"M": 100.0}),
    ("Price of X falls", {"Px": 3.0}),
    ("Price of X rises", {"Px": 9.0}),
]

# Textbook demand response for each scenario (X*, Y*), for U = X^0.5·Y^0.5.
GL_TEXTBOOK = {
    "Income rises": ("up", "up"),        # both goods normal
    "Income falls": ("down", "down"),
    "Price of X falls": ("up", "none"),  # law of demand; Cobb-Douglas Y* depends on M and Py only
    "Price of X rises": ("down", "none"),
}


def budget_change_words(old: dict[str, float], new: dict[str, float]) -> list[str]:
    """Name the budget-line change from its two intercepts (M/Px and M/Py)."""
    ox, oy = old["M"] / old["Px"], old["M"] / old["Py"]
    nx, ny = new["M"] / new["Px"], new["M"] / new["Py"]
    same_slope = abs(old["Px"] / old["Py"] - new["Px"] / new["Py"]) < 1e-12
    if same_slope:
        return ["parallel", "outward" if nx > ox else "inward"]
    if abs(ny - oy) < 1e-12:
        return ["swivel", "outward" if nx > ox else "inward", "x-axis"]
    if abs(nx - ox) < 1e-12:
        return ["swivel", "outward" if ny > oy else "inward", "y-axis"]
    return ["shift and swivel"]


def gl_case(label: str, inp: dict[str, float], base=None, scenario: str | None = None) -> dict:
    state = {**GL_DEFAULTS, **inp}
    where = f"gl-consumer-equilibrium-ic (M={state['M']:g}, Px={state['Px']:g}, Py={state['Py']:g})"
    eq, mrs = check_equilibrium(where, GL_MODEL, state["Px"], state["Py"], state["M"])
    case = {
        "label": label,
        "input": inp,
        "expectMetrics": {
            "xStar": sig(eq.x),
            "yStar": sig(eq.y),
            "mrs": sig(mrs),
            "ratio": state["Px"] / state["Py"],
            "xInt": state["M"] / state["Px"],
            "yInt": state["M"] / state["Py"],
        },
    }
    if base is not None:
        case["expectDirection"] = {"x": direction(eq.x, base.x), "y": direction(eq.y, base.y)}
    if scenario:
        case["scenario"] = scenario
        case["expectNoteWords"] = budget_change_words(GL_DEFAULTS, state)
    return case


def build_ic_graph_lab() -> dict:
    base = solve(GL_MODEL, GL_DEFAULTS["Px"], GL_DEFAULTS["Py"], GL_DEFAULTS["M"])
    check_demand_responses("gl-consumer-equilibrium-ic (defaults)", GL_MODEL,
                           GL_DEFAULTS["Px"], GL_DEFAULTS["Py"], GL_DEFAULTS["M"])
    cases = []
    for label, inp in GL_SCENARIOS:
        case = gl_case(f"Scenario: {label}", inp, base, scenario=label)
        want_x, want_y = GL_TEXTBOOK[label]
        got = case["expectDirection"]
        require(got == {"x": want_x, "y": want_y},
                f"gl-consumer-equilibrium-ic: '{label}' should give X* {want_x}, Y* {want_y}; "
                f"utility-viz gives X* {got['x']}, Y* {got['y']}.")
        cases.append(case)
    for m in (60.0, 160.0, 260.0):
        for px in (2.0, 5.0, 9.5, 16.0):
            for py in (2.0, 5.0, 9.5, 16.0):
                cases.append(gl_case(f"M {m:g}, Px {px:g}, Py {py:g}", {"M": m, "Px": px, "Py": py}))
    return {
        "kind": "graphlab",
        "model": [
            "U = X^0.5 · Y^0.5",
            "Budget line: Px·X + Py·Y = M",
            "Best affordable bundle found by utility-viz's numerical solver",
        ],
        "formulaText": ["Px·X + Py·Y = M", "U = X^0.5 · Y^0.5"],
        "directionMetrics": {"x": "xStar", "y": "yStar"},
        "checkScenarioNotes": True,
        "cases": cases,
    }


def build() -> dict:
    return {
        "about": (
            "Reference answers computed by utility-viz (numerical solver) for each "
            "simulator's stated utility function and budget line. Generated by "
            "tools/oracle/generate_fixtures.py; checked by tools/test-oracle.js. "
            "Do not edit by hand."
        ),
        "roadmapStep": "Step 3 — Class XI Part B Unit 5: consumer's equilibrium, indifference curve and budget line",
        "oracle": {"package": "utility-viz", "version": version("utility-viz")},
        "tolerance": 1e-9,
        "relTolerance": RELATIVE_TOLERANCE,
        "sims": {
            "micro-indifference-curve": build_indifference_curve(),
            "gl-consumer-equilibrium-ic": build_ic_graph_lab(),
        },
    }
