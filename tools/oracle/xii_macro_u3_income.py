"""Roadmap Step 6 — Class XII · Part A · Unit 3: Determination of Income and
Employment (consumption function, APC/MPC, AD = AS, the investment multiplier,
excess and deficient demand).

Oracle: macro-viz (MIT), `keynesian` module only. Its KeynesianCross solves the
45° diagram Z = c0 + I + G − c1·T + c1·Y, Y = Z, and its AutonomousShift lists the
rounds of the multiplier process one by one. Its AD–AS, IS–LM and money-market
models are NOT used: they are not in CBSE 030 (and its AD–AS is a price-level
model, not the CBSE 45° diagram).

macro-viz's cross is closed-form, like the app, so the numbers come out exact:
the value of this check is a second, separately written implementation plus the
textbook rules tested before anything is written (k − |kt| = 1, ΔY = k·ΔA, the
rounds add up to ΔY, gap × k = Y* − Y_F, APC + APS = 1, S = 0 at break-even, …).
"""

from __future__ import annotations

from importlib.metadata import version

import numpy as np
from macro_viz.direction import Direction
from macro_viz.keynesian import AutonomousShift, ConsumptionFunction, KeynesianCross, analyze_autonomous_shift

from common import require

FILENAME = "xii-macro-u3-income.json"
ROUNDS_SHOWN = 5  # the multiplier sim lists the first five rounds


def cross(c0: float, mpc: float, investment: float = 0.0, government: float = 0.0, taxes: float = 0.0) -> KeynesianCross:
    return KeynesianCross(ConsumptionFunction(c0, mpc), investment, government, taxes)


def direction(new: float, old: float) -> str:
    return Direction.of(new - old, 1e-9).value


# ---------------------------------------------------------------------------
# macro-multiplier (js/simulations.js)
# Formulas shown: 'Investment Multiplier: k = 1 / (1 − MPC)',
# 'Tax Multiplier (contrast): kt = −MPC / (1 − MPC)', 'ΔY = k×(ΔI + ΔG) + kt×ΔT'.
# Fixed inside compute(): autonomous consumption a = 50, base investment I0 = 50.
# ---------------------------------------------------------------------------
MULT_A, MULT_I0 = 50.0, 50.0
MULT_DEFAULTS = {"mpc": 0.6, "di": 20.0, "dg": 0.0, "dt": 0.0}
MULT_RANGES = {"mpc": (0.1, 0.9), "di": (0.0, 60.0), "dg": (0.0, 60.0), "dt": (-60.0, 60.0)}


def multiplier_answers(state: dict[str, float]) -> dict:
    c, di, dg, dt = state["mpc"], state["di"], state["dg"], state["dt"]
    where = f"macro-multiplier (MPC={c:g}, ΔI={di:g}, ΔG={dg:g}, ΔT={dt:g})"
    before = cross(MULT_A, c, MULT_I0)
    after = cross(MULT_A, c, MULT_I0 + di, dg, dt)
    y0, y1 = before.equilibrium().output, after.equilibrium().output
    k = before.multiplier
    # Tax multiplier = ΔY / ΔT, read off the oracle's own model.
    kt = (cross(MULT_A, c, MULT_I0, 0, 100).equilibrium().output - y0) / 100
    dy_spending = analyze_autonomous_shift(before, di + dg).output_change
    dy_tax = cross(MULT_A, c, MULT_I0, 0, dt).equilibrium().output - y0

    # Rounds of the multiplier process from the old equilibrium to the new one.
    path = AutonomousShift(before, after, after.autonomous_spending - before.autonomous_spending,
                           Direction.of(y1 - y0), y1 - y0)
    steps = path.adjustment_path(rounds=2000)
    rounds = [s.output - s.previous_output for s in steps]

    require(k >= 1, f"{where}: the multiplier k must be at least 1 (got {k}).")
    require(kt < 0, f"{where}: a tax rise must lower income (kt < 0, got {kt}).")
    require(abs(k - abs(kt) - 1) < 1e-9, f"{where}: k − |kt| must equal 1 (got {k - abs(kt)}).")
    require(abs((y1 - y0) - (dy_spending + dy_tax)) < 1e-9 * max(1, abs(y1)),
            f"{where}: ΔY must equal ΔY from spending + ΔY from tax.")
    require(abs(dy_spending - k * (di + dg)) < 1e-9 * max(1, abs(dy_spending)),
            f"{where}: ΔY from spending must be k × (ΔI + ΔG).")
    require(abs(rounds[0] - (di + dg - c * dt)) < 1e-9 * max(1, abs(rounds[0])),
            f"{where}: round 1 must be the first change in spending, ΔI + ΔG − MPC×ΔT.")
    for i in range(1, 30):
        require(abs(rounds[i] - c * rounds[i - 1]) < 1e-9 * max(1, abs(rounds[0])),
                f"{where}: each round must be MPC × the round before (round {i + 1}).")
    require(abs(steps[-1].output - y1) < 1e-6 * max(1, abs(y1)),
            f"{where}: the rounds must add up to the new equilibrium income.")
    if di == 0 and dg == dt and dg != 0:
        require(abs((y1 - y0) - dg) < 1e-9 * max(1, abs(dg)),
                f"{where}: balanced budget (ΔG = ΔT) must raise income by exactly ΔG.")
    return {
        "k": k, "kt": kt, "Y0": y0, "Y1": y1,
        "dySpending": dy_spending, "dyTax": dy_tax,
        "rounds": rounds[:ROUNDS_SHOWN],
    }


def build_multiplier() -> dict:
    base = multiplier_answers(MULT_DEFAULTS)

    def case(label: str, inp: dict[str, float], with_direction: bool) -> dict:
        got = multiplier_answers({**MULT_DEFAULTS, **inp})
        c = {"label": label, "input": inp, "expectMetrics": got}
        if with_direction:
            c["expectDirection"] = {"income": direction(got["Y1"], base["Y1"])}
        return c

    cases = [case("Defaults", {}, True)]
    for control, (lo, hi) in MULT_RANGES.items():
        for value in (lo, hi):
            cases.append(case(f"{control} = {value:g} alone", {control: value}, True))
    # The sim's practice prompts and its AI-tutor missions.
    cases.append(case("Practice: MPC 0.9, ΔI 20", {"mpc": 0.9}, True))
    cases.append(case("Practice: MPC 0.1, ΔI 20", {"mpc": 0.1}, True))
    cases.append(case("Balanced budget: ΔG = ΔT = 40", {"di": 0.0, "dg": 40.0, "dt": 40.0}, True))
    for mpc in (0.1, 0.3, 0.5, 0.6, 0.75, 0.9):
        for di in (0.0, 30.0, 60.0):
            for dg in (0.0, 60.0):
                for dt in (-60.0, 0.0, 60.0):
                    inp = {"mpc": mpc, "di": di, "dg": dg, "dt": dt}
                    cases.append(case(f"MPC {mpc:g}, ΔI {di:g}, ΔG {dg:g}, ΔT {dt:g}", inp, False))
    return {
        "kind": "simulator",
        "model": [
            "C = 50 + MPC·(Y − T), I = 50 + ΔI, G = ΔG, T = ΔT",
            "Equilibrium where AE = Y (macro-viz KeynesianCross)",
            "rounds = ΔY added in each of the first 5 rounds (macro-viz adjustment path)",
        ],
        "formulaText": ["Investment Multiplier: k = 1 / (1 − MPC)",
                        "Tax Multiplier (contrast): kt = −MPC / (1 − MPC)",
                        "ΔY = k×(ΔI + ΔG) + kt×ΔT"],
        "directionMetrics": {"income": "Y1"},
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# macro-inflation-gap (js/simulations_extended.js)
# Formulas shown: 'AD = C + I + G + (X − M), with C = C̄ + bY (b = MPC = 0.6)',
# 'Equilibrium: AD = AS (the 45° line); Y* = Ā / (1 − b)', and the two gap
# definitions, measured vertically at Yfe. Fixed: Yfe = 200, C̄ = 40, I = 20,
# G = 15, X − M = 5 (so Ā = 80 puts Y* exactly at Yfe at the defaults).
# macro-viz's cross has no X − M slot; net exports enter as an autonomous
# injection beside G, which is the same arithmetic.
# ---------------------------------------------------------------------------
GAP_YFE, GAP_B = 200.0, 0.6


def gap_type(gap: float) -> str:
    return "Inflationary Gap" if gap > 0 else "Deflationary Gap" if gap < 0 else "No Gap"


def gap_answers(state: dict[str, float]) -> dict:
    where = f"macro-inflation-gap ({state})"
    model = cross(40 + state["dc"], GAP_B, 20 + state["di"], 15 + state["dg"] + 5 + state["dnx"])
    eq = model.equilibrium().output
    ad_at_yfe = model.demand(GAP_YFE)
    gap = ad_at_yfe - GAP_YFE
    require(abs(model.demand(eq) - eq) < 1e-9, f"{where}: at Y* AD must equal output (the 45° line).")
    require((gap > 0) == (eq > GAP_YFE) and (gap < 0) == (eq < GAP_YFE),
            f"{where}: an inflationary gap must mean Y* beyond Yfe, a deflationary gap Y* below it.")
    require(abs(gap * model.multiplier - (eq - GAP_YFE)) < 1e-9,
            f"{where}: the vertical gap × k must equal the distance from Yfe to Y*.")
    closed = analyze_autonomous_shift(model, -gap).post.equilibrium().output
    require(abs(closed - GAP_YFE) < 1e-9,
            f"{where}: changing autonomous spending by the gap must bring equilibrium to Yfe exactly.")
    return {
        "Ystar": eq, "Yfe": GAP_YFE, "gapType": gap_type(gap), "gapSize": abs(gap),
        "adAtYfe": ad_at_yfe, "output": min(eq, GAP_YFE),
    }


def build_inflation_gap() -> dict:
    zero = {"dc": 0.0, "di": 0.0, "dg": 0.0, "dnx": 0.0}
    cases = [{"label": "Defaults", "input": {}, "expectMetrics": gap_answers(zero)}]
    for control in zero:
        for value in (-10.0, 10.0):
            cases.append({"label": f"{control} = {value:g} alone", "input": {control: value},
                          "expectMetrics": gap_answers({**zero, control: value})})
    # Practice prompts: all four at +10, then all at −10.
    all_up = gap_answers({k: 10.0 for k in zero})
    all_down = gap_answers({k: -10.0 for k in zero})
    require(all_up["gapType"] == "Inflationary Gap" and all_up["gapSize"] == 40,
            "macro-inflation-gap: practice hint says all +10 gives an inflationary gap of ₹40 cr.")
    require(all_down["gapType"] == "Deflationary Gap" and all_down["gapSize"] == 40 and all_down["Ystar"] == 100,
            "macro-inflation-gap: practice hint says all −10 gives a deflationary gap of ₹40 cr and Y = ₹100 cr.")
    for v in (-10.0, 0.0, 10.0):
        for w in (-10.0, 0.0, 10.0):
            for x in (-10.0, 0.0, 10.0):
                for y in (-10.0, 0.0, 10.0):
                    inp = {"dc": v, "di": w, "dg": x, "dnx": y}
                    cases.append({"label": f"ΔC {v:g}, ΔI {w:g}, ΔG {x:g}, ΔNX {y:g}", "input": inp,
                                  "expectMetrics": gap_answers(inp)})
    return {
        "kind": "simulator",
        "model": [
            "AD = Ā + 0.6·Y with Ā = 80 + ΔC + ΔI + ΔG + Δ(X − M); AS = Y (45° line); Yfe = 200",
            "Gap measured vertically at Yfe; output = min(Y*, Yfe)",
        ],
        "formulaText": ["C = C̄ + bY (b = MPC = 0.6)", "Y* = Ā / (1 − b)", "Inflationary gap = AD at Yfe − Yfe"],
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# gl-ad-as-equilibrium (js/simulations_graphlab_macro.js)
# Formulas shown: 'Y* = (C̄ + I) / (1 − b)', 'Multiplier k = 1 / (1 − MPC) = 1 / MPS'
# and gaps measured at Y_F. The lab's one spending control is C̄ + I together,
# so it goes in as investment with autonomous consumption 0 (same arithmetic).
# ---------------------------------------------------------------------------
ADAS_DEFAULTS = {"auto": 150.0, "mpc": 0.6, "yf": 500.0}
ADAS_SCENARIOS = [
    ("Full-employment equilibrium", {"auto": 200.0, "mpc": 0.6, "yf": 500.0}),
    ("Deficient demand", {"auto": 120.0, "mpc": 0.6, "yf": 500.0}),
    ("Excess demand", {"auto": 280.0, "mpc": 0.6, "yf": 500.0}),
    ("Higher MPC", {"mpc": 0.8}),
]


def adas_answers(state: dict[str, float]) -> tuple[dict, str]:
    where = f"gl-ad-as-equilibrium ({state})"
    model = cross(0.0, state["mpc"], state["auto"])
    eq = model.equilibrium().output
    gap = model.demand(state["yf"]) - state["yf"]
    require(abs(model.demand(eq) - eq) < 1e-9, f"{where}: at E, AD must equal AS.")
    require(abs(gap * model.multiplier - (eq - state["yf"])) < 1e-9 * max(1, eq),
            f"{where}: gap × k must equal Y* − Y_F.")
    # The lab treats |gap| ≤ ₹1 cr as "no gap" (display rounding); keep test
    # points clear of that band so the verdict word is unambiguous.
    require(gap == 0 or abs(gap) > 1.5, f"{where}: choose a test point with a clear gap (got {gap}).")
    words = "inflationary gap" if gap > 0 else "deflationary gap" if gap < 0 else "no gap"
    return {"yStar": eq, "gap": gap, "k": model.multiplier, "mpc": state["mpc"]}, words


def build_ad_as_graph_lab() -> dict:
    base, _ = adas_answers(ADAS_DEFAULTS)
    cases = []
    for label, inp in ADAS_SCENARIOS:
        metrics, words = adas_answers({**ADAS_DEFAULTS, **inp})
        if "mpc" in inp and len(inp) == 1:
            # "Bigger multiplier, steeper AD": named from what changed.
            note = ["bigger multiplier" if metrics["k"] > base["k"] else "smaller multiplier",
                    "steeper ad" if inp["mpc"] > ADAS_DEFAULTS["mpc"] else "flatter ad"]
        else:
            note = [words]
        cases.append({
            "label": f"Scenario: {label}", "input": inp, "scenario": label,
            "expectMetrics": metrics, "expectVerdictWords": [words], "expectNoteWords": note,
            "expectDirection": {"income": direction(metrics["yStar"], base["yStar"])},
        })
    for auto in (20.0, 120.0, 150.0, 200.0, 280.0, 400.0):
        for mpc in (0.1, 0.4, 0.6, 0.8, 0.9):
            for yf in (200.0, 500.0, 900.0):
                inp = {"auto": auto, "mpc": mpc, "yf": yf}
                metrics, words = adas_answers(inp)
                cases.append({"label": f"C̄+I {auto:g}, MPC {mpc:g}, Y_F {yf:g}", "input": inp,
                              "expectMetrics": metrics, "expectVerdictWords": [words]})
    return {
        "kind": "graphlab",
        "model": ["AD = (C̄ + I) + b·Y; AS = Y; gap = AD at Y_F − Y_F (macro-viz KeynesianCross)"],
        "formulaText": ["Y* = (C̄ + I) / (1 − b)", "Multiplier k = 1 / (1 − MPC) = 1 / MPS"],
        "directionMetrics": {"income": "yStar"},
        "checkScenarioNotes": True,
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# gl-consumption-saving (js/simulations_graphlab_macro.js)
# Formulas shown: 'C = C̄ + b·Y      S = Y − C = −C̄ + (1 − b)·Y',
# 'APC = C / Y       APS = S / Y       APC + APS = 1',
# 'Break-even income: Y = C̄ / (1 − b), where S = 0 and APC = 1'.
# ---------------------------------------------------------------------------
CS_DEFAULTS = {"cbar": 60.0, "mpc": 0.7, "y": 300.0}
CS_SCENARIOS = [
    ("Read the break-even point", {"y": 200.0, "cbar": 60.0, "mpc": 0.7}),
    ("Low income — dissaving", {"y": 100.0}),
    ("High income — saving", {"y": 500.0}),
    ("Higher MPC", {"mpc": 0.9}),
]


def cs_answers(state: dict[str, float]) -> tuple[dict, str, list[str]]:
    where = f"gl-consumption-saving ({state})"
    cf = ConsumptionFunction(state["cbar"], state["mpc"])
    y = state["y"]
    c, s = cf.consumption(y), cf.saving(y)
    apc, aps = c / y, s / y
    # Break-even = the income where C = Y: a Keynesian cross with nothing but C.
    be = cross(state["cbar"], state["mpc"]).equilibrium().output
    if abs(s) < 1e-9:
        s = 0.0
    require(abs(apc + aps - 1) < 1e-12, f"{where}: APC + APS must equal 1.")
    require(abs(cf.propensity + cf.saving_propensity - 1) < 1e-12, f"{where}: MPC + MPS must equal 1.")
    require(abs(cf.saving(be)) < 1e-9 and abs(cf.consumption(be) - be) < 1e-9,
            f"{where}: at break-even S = 0 and C = Y.")
    require((s < 0) == (apc > 1 + 1e-12) and (s < 0) == (y < be - 1e-9),
            f"{where}: below break-even there must be dissaving and APC > 1.")
    require(cf.consumption(y + 10) / (y + 10) < apc, f"{where}: APC must fall as income rises.")
    # The lab says "at break-even" only when S rounds to ₹0 cr; keep test points
    # either exactly at break-even or clearly away from it.
    require(s == 0 or abs(s) >= 0.5, f"{where}: choose a test point clearly off break-even (S = {s}).")
    verdict = "break-even point" if s == 0 else "below break-even" if s < 0 else "above break-even"
    note = (["s = 0", "apc = 1"] if s == 0 else ["apc > 1", "s < 0"] if s < 0 else ["apc < 1", "s > 0"])
    return {"apc": apc, "aps": aps, "s": s, "be": be, "y": y}, verdict, note


def build_consumption_saving_graph_lab() -> dict:
    cases = []
    for label, inp in CS_SCENARIOS:
        state = {**CS_DEFAULTS, **inp}
        metrics, verdict, note = cs_answers(state)
        if set(inp) == {"mpc"}:
            # "Flatter saving line, bigger multiplier": the S line's slope is 1 − b.
            up = inp["mpc"] > CS_DEFAULTS["mpc"]
            note = ["flatter saving line" if up else "steeper saving line",
                    "bigger multiplier" if up else "smaller multiplier"]
        cases.append({"label": f"Scenario: {label}", "input": inp, "scenario": label,
                      "expectMetrics": metrics, "expectVerdictWords": [verdict], "expectNoteWords": note})
    # Just either side of break-even (₹200 cr at the defaults): S = −3 and +3.
    for y in (190.0, 210.0):
        metrics, verdict, _ = cs_answers({**CS_DEFAULTS, "y": y})
        cases.append({"label": f"Near break-even: Y {y:g}", "input": {"y": y},
                      "expectMetrics": metrics, "expectVerdictWords": [verdict]})
    for cbar in (10.0, 60.0, 120.0, 200.0):
        for mpc in (0.1, 0.5, 0.7, 0.95):
            for y in (20.0, 100.0, 200.0, 300.0, 580.0):
                inp = {"cbar": cbar, "mpc": mpc, "y": y}
                metrics, verdict, _ = cs_answers(inp)
                cases.append({"label": f"C̄ {cbar:g}, MPC {mpc:g}, Y {y:g}", "input": inp,
                              "expectMetrics": metrics, "expectVerdictWords": [verdict]})
    return {
        "kind": "graphlab",
        "model": ["C = C̄ + b·Y, S = Y − C (macro-viz ConsumptionFunction)",
                  "Break-even = income where C = Y (macro-viz KeynesianCross with no I or G)"],
        "formulaText": ["C = C̄ + b·Y", "APC = C / Y", "Break-even income: Y = C̄ / (1 − b), where S = 0 and APC = 1"],
        "checkScenarioNotes": True,
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# macro-propensity (js/simulations_macro_datalab.js) — a Data Lab.
# Formulas shown: 'APC = C / Y', 'MPC = ΔC / ΔY (fitted slope across periods)',
# 'Break-even Income: Y₀ = Autonomous Consumption / (1 − MPC)'. APC/APS are for
# the latest (last) row; MPC and autonomous consumption are the least-squares
# line through all rows.
# ---------------------------------------------------------------------------
PROP_DATASETS = [
    ("Default table", [(100, 110), (150, 145), (200, 180), (250, 215), (300, 250), (350, 285)], True),
    ("NCERT-style: C = 50 + 0.75Y", [(0, 50), (100, 125), (200, 200), (300, 275), (400, 350)], True),
    ("C = 20 + 0.8Y", [(100, 100), (200, 180), (300, 260), (400, 340)], True),
    ("Uneven income steps", [(40, 60), (90, 95), (210, 179), (260, 214), (500, 382)], True),
    ("Latest period dissaving (APC > 1)", [(150, 140), (100, 110), (50, 80)], True),
    ("Not a straight line", [(100, 95), (150, 140), (200, 170), (250, 215), (300, 240)], False),
]


def lcg_datasets(count: int) -> list[tuple[str, list[tuple[int, int]], bool]]:
    """Deterministic 'household survey' tables from a tiny fixed generator, so
    regenerating never depends on Python's random module."""
    state = 20261206
    out = []

    def nxt(n: int) -> int:
        nonlocal state
        state = (1103515245 * state + 12345) % 2**31
        return state % n

    for i in range(count):
        rows = 3 + nxt(8)
        a, b = 10 + nxt(91), 0.5 + nxt(41) / 100
        y, table = 20 + 10 * nxt(10), []
        for _ in range(rows):
            y += 10 * (1 + nxt(10))
            table.append((y, round(a + b * y) + nxt(21) - 10))
        out.append((f"Survey table {i + 1}", table, False))
    return out


def prop_answers(name: str, table: list[tuple[int, int]], linear: bool) -> dict | None:
    ys = np.array([y for y, _ in table], dtype=float)
    cs = np.array([c for _, c in table], dtype=float)
    mpc, autonomous = (float(v) for v in np.polyfit(ys, cs, 1))
    if not (0 < mpc < 1 and autonomous >= 0):
        return None  # outside the textbook consumption function; not a test case
    cf = ConsumptionFunction(autonomous, mpc)
    be = cross(autonomous, mpc).equilibrium().output
    apc = table[-1][1] / table[-1][0]
    where = f"macro-propensity ({name})"
    require(abs(cf.consumption(be) - be) < 1e-6, f"{where}: on the fitted line C = Y at break-even.")
    if linear:
        steps = [(c2 - c1) / (y2 - y1) for (y1, c1), (y2, c2) in zip(table, table[1:])]
        require(all(abs(s - mpc) < 1e-9 for s in steps),
                f"{where}: for a straight-line table the fitted MPC must equal ΔC/ΔY between periods.")
    return {"MPC": mpc, "MPS": cf.saving_propensity, "APC": apc, "APS": 1 - apc, "breakEven": be}


def build_propensity() -> dict:
    cases = []
    for name, table, linear in PROP_DATASETS + lcg_datasets(24):
        got = prop_answers(name, table, linear)
        if got is None:
            continue
        rows = [{"period": f"Year {i + 1}", "y": y, "c": c} for i, (y, c) in enumerate(table)]
        cases.append({"label": name, "input": {"rows": rows}, "expectMetrics": got})
    require(len(cases) >= 20, f"macro-propensity: only {len(cases)} usable data tables.")
    return {
        "kind": "datalab",
        "model": ["MPC and autonomous consumption = least-squares line through the rows (numpy.polyfit)",
                  "APC = C / Y in the last row; break-even where the fitted C = Y (macro-viz)"],
        "formulaText": ["APC = C / Y", "MPC = ΔC / ΔY (fitted slope across periods)",
                        "Break-even Income: Y₀ = Autonomous Consumption / (1 − MPC)"],
        "cases": cases,
    }


def build() -> dict:
    return {
        "about": (
            "Reference answers computed by macro-viz (keynesian module) for each simulator's "
            "stated consumption function and 45° diagram. Generated by "
            "tools/oracle/generate_fixtures.py; checked by tools/test-oracle.js. Do not edit by hand."
        ),
        "roadmapStep": "Step 6 — Class XII Part A Unit 3: consumption function, APC/MPC, AD = AS, multiplier, gaps",
        "oracle": {"package": "macro-viz", "version": version("macro-viz")},
        "tolerance": 1e-9,
        "relTolerance": 1e-12,
        "sims": {
            "macro-multiplier": build_multiplier(),
            "macro-inflation-gap": build_inflation_gap(),
            "gl-ad-as-equilibrium": build_ad_as_graph_lab(),
            "gl-consumption-saving": build_consumption_saving_graph_lab(),
            "macro-propensity": build_propensity(),
        },
    }
