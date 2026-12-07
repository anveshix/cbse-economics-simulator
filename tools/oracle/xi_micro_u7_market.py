"""Roadmap Step 1 — Class XI · Part B · Units 5–7: market equilibrium,
shifts of demand and supply, price ceiling and price floor.

Oracle: principle-viz (MIT). Each simulator's curves are rebuilt from the
formulas the app shows students.
"""

from __future__ import annotations

from importlib.metadata import version

from principle_viz.core.controls import (
    PriceControlScenario,
    PriceControlType,
    evaluate_price_control,
)
from principle_viz.core.equilibrium import solve_equilibrium
from principle_viz.core.line import Line
from principle_viz.core.piecewise import PiecewiseLinear
from principle_viz.core.shifts import ShiftScenario, ShiftSpec, comparative_statics

from common import require

FILENAME = "xi-micro-u7-market.json"


def quantity_at(intercept: float, slope: float, price: float) -> float:
    """Quantity on the line P = intercept + slope*Q at `price`, never negative.

    principle-viz's Line.q_at extrapolates a straight line below the quantity
    axis (a negative quantity). Its PiecewiseLinear curve applies the textbook
    rule instead: a demand curve that starts at Q = 0 gives Q = 0 at every
    price above its choke price, and a supply curve gives Q = 0 below its
    minimum price. We use PiecewiseLinear for that rule.
    """
    far_q = 10_000.0
    points = ((0.0, intercept), (far_q, intercept + slope * far_q))
    if slope < 0:  # demand: stop the curve where it meets the quantity axis
        points = ((0.0, intercept), (-intercept / slope, 0.0)) if intercept > 0 else points
    return PiecewiseLinear(points).q_at(price)


def direction_word(delta: float) -> str:
    """principle-viz's own direction labels, normalised to up/down/none."""
    return "up" if delta > 1e-9 else "down" if delta < -1e-9 else "none"


# ---------------------------------------------------------------------------
# micro-supply-demand (js/simulations.js)
# Formulas shown in the app:
#   Demand: P = 100 − 1.2Q + (net demand shift)
#   Supply: P = 20 + 0.8Q + (net supply shift)
#   Net Demand Shift = ΔIncome + ΔPrice(Substitute) − ΔPrice(Complement) + ΔTastes
#   Net Supply Shift = ΔInput Cost − ΔTechnology + ΔGovt. Tax(+)/Subsidy(−)
# ---------------------------------------------------------------------------
SD_DEMAND = Line.from_inverse(100.0, -1.2)
SD_SUPPLY = Line.from_inverse(20.0, 0.8)
SD_CONTROLS = ("income", "priceSub", "priceComp", "tastes", "inputCost", "tech", "govt")

# Textbook (CBSE Class XI, Units 5–7) effect of RAISING each determinant on
# its own: which curve moves, and the resulting change in equilibrium P and Q.
SD_TEXTBOOK = {
    "income": ("demand increases (normal good)", "up", "up"),
    "priceSub": ("demand increases", "up", "up"),
    "priceComp": ("demand decreases", "down", "down"),
    "tastes": ("demand increases", "up", "up"),
    "inputCost": ("supply decreases", "up", "down"),
    "tech": ("supply increases", "down", "up"),
    "govt": ("supply decreases (tax)", "up", "down"),
}


def sd_shifts(inp: dict[str, float]) -> tuple[float, float]:
    v = {k: float(inp.get(k, 0)) for k in SD_CONTROLS}
    demand_shift = v["income"] + v["priceSub"] - v["priceComp"] + v["tastes"]
    supply_shift = v["inputCost"] - v["tech"] + v["govt"]
    return demand_shift, supply_shift


def sd_case(label: str, inp: dict[str, float]) -> dict:
    d_shift, s_shift = sd_shifts(inp)
    result = comparative_statics(
        SD_DEMAND,
        SD_SUPPLY,
        ShiftScenario(ShiftSpec(delta_intercept=d_shift), ShiftSpec(delta_intercept=s_shift)),
    )
    eq = result.shifted_equilibrium
    return {
        "label": label,
        "input": inp,
        "expectMetrics": {
            "equilibriumPrice": eq.p_star,
            "equilibriumQuantity": eq.q_star,
            "demandShift": d_shift,
            "supplyShift": s_shift,
        },
        "expectDirection": {
            "price": direction_word(result.delta_p),
            "quantity": direction_word(result.delta_q),
        },
    }


def build_supply_demand() -> dict:
    cases = [sd_case("All determinants at zero (baseline)", {})]
    for control in SD_CONTROLS:
        for value in (-10, 10):
            case = sd_case(f"{control} = {value:+d} alone", {control: value})
            cases.append(case)
            if value > 0:
                rule, p_dir, q_dir = SD_TEXTBOOK[control]
                got = case["expectDirection"]
                require(
                    got == {"price": p_dir, "quantity": q_dir},
                    f"micro-supply-demand: raising {control} should mean {rule} "
                    f"(P {p_dir}, Q {q_dir}); the app's stated formula gives P "
                    f"{got['price']}, Q {got['quantity']}.",
                )
    combos = [
        ("Income +10 and Technology +10", {"income": 10, "tech": 10}),
        ("Income +10, Input cost +10 (P rises, Q indeterminate)", {"income": 10, "inputCost": 10}),
        ("Largest demand increase (+40)", {"income": 10, "priceSub": 10, "priceComp": -10, "tastes": 10}),
        ("Largest supply increase (net shift −30)", {"inputCost": -10, "tech": 10, "govt": -10}),
        ("Largest demand decrease and supply decrease",
         {"income": -10, "priceSub": -10, "priceComp": 10, "tastes": -10, "inputCost": 10, "tech": -10, "govt": 10}),
        ("Mixed: substitute +6, complement +4, tax +3, technology +5",
         {"priceSub": 6, "priceComp": 4, "govt": 3, "tech": 5}),
    ]
    cases += [sd_case(label, inp) for label, inp in combos]
    return {
        "kind": "simulator",
        "model": [
            "Demand: P = 100 − 1.2Q + net demand shift",
            "Supply: P = 20 + 0.8Q + net supply shift",
        ],
        "formulaText": ["P = 100 − 1.2Q", "P = 20 + 0.8Q"],
        "directionMetrics": {"price": "equilibriumPrice", "quantity": "equilibriumQuantity"},
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# micro-price-controls (js/simulations_extended.js)
# Formulas shown in the app:
#   Demand: P = 100 − Q (+ market demand shift)
#   Supply: P = 20 + Q
#   Shortage/Surplus = |Qd − Qs| at the controlled price
# ---------------------------------------------------------------------------
def pc_case(ctrl: float, demand_shift: float) -> dict:
    a = 100.0 + demand_shift
    demand = Line.from_inverse(a, -1.0)
    supply = Line.from_inverse(20.0, 1.0)
    eq = solve_equilibrium(demand, supply)

    as_ceiling = evaluate_price_control(
        demand, supply, PriceControlScenario(PriceControlType.CEILING, ctrl)
    )
    as_floor = evaluate_price_control(
        demand, supply, PriceControlScenario(PriceControlType.FLOOR, ctrl)
    )
    require(
        not (as_ceiling.is_binding and as_floor.is_binding),
        f"micro-price-controls: ₹{ctrl} cannot bind as both a ceiling and a floor.",
    )

    qd = quantity_at(a, -1.0, ctrl)
    qs = quantity_at(20.0, 1.0, ctrl)
    if as_ceiling.is_binding:
        gap, is_ceiling = qd - qs, True
        require(abs(gap - as_ceiling.shortage) < 1e-9,
                f"micro-price-controls: shortage mismatch at ₹{ctrl}, shift {demand_shift}.")
        require(gap > 0, f"micro-price-controls: a binding ceiling must create a shortage (₹{ctrl}).")
    elif as_floor.is_binding:
        gap, is_ceiling = qs - qd, False
        # principle-viz's floor uses the straight line, which goes below Q = 0
        # above the choke price; the two only agree while Qd >= 0.
        if demand.q_at(ctrl) >= 0:
            require(abs(gap - as_floor.surplus) < 1e-9,
                    f"micro-price-controls: surplus mismatch at ₹{ctrl}, shift {demand_shift}.")
        require(gap > 0, f"micro-price-controls: a binding floor must create a surplus (₹{ctrl}).")
    else:
        # Control exactly at equilibrium: no shortage, no surplus. Whether the
        # app calls it a ceiling or a floor is only a label, so it is not checked.
        gap, is_ceiling = 0.0, None

    return {
        "label": f"Control ₹{ctrl:g}, demand conditions {demand_shift:+g} (equilibrium ₹{eq.p_star:g})",
        "input": {"ctrl": ctrl, "demandShift": demand_shift},
        "expectMetrics": {"gap": gap, "isCeiling": is_ceiling},
    }


def build_price_controls() -> dict:
    cases = [
        pc_case(float(ctrl), float(shift))
        for shift in range(-20, 21, 5)
        for ctrl in range(20, 101, 5)
    ]
    return {
        "kind": "simulator",
        "model": ["Demand: P = 100 − Q + market demand shift", "Supply: P = 20 + Q"],
        "formulaText": ["P = 100 − Q", "P = 20 + Q"],
        "cases": cases,
    }


# ---------------------------------------------------------------------------
# gl-market-equilibrium-shifts (js/simulations_graphlab.js)
# The Graph Lab draws DD: P = 90 − 0.8Q and SS: P = 10 + 0.8Q. Its demand and
# supply shift handles move each curve SIDEWAYS by that many units of quantity
# (positive = right = an increase), so a shift of h raises the demand price
# intercept by 0.8h and lowers the supply price intercept by 0.8h.
# ---------------------------------------------------------------------------
GL_SLOPE = 0.8
GL_DEMAND = Line.from_inverse(90.0, -GL_SLOPE)
GL_SUPPLY = Line.from_inverse(10.0, GL_SLOPE)
GL_DEFAULTS = {"mktPrice": 47.0, "dShift": 0.0, "sShift": 0.0}

# Copied from the lab's `scenarios` list. tools/test-oracle.js fails if the
# app gains or changes a scenario that is not listed here, so the two cannot
# drift apart silently.
GL_SCENARIOS = [
    ("Increase in demand", {"dShift": 18}),
    ("Decrease in demand", {"dShift": -18}),
    ("Increase in supply", {"sShift": 18}),
    ("Decrease in supply", {"sShift": -18}),
    ("Both increase equally", {"dShift": 18, "sShift": 18}),
]

# The four textbook cases (and the equal-shift case) the lab teaches.
GL_TEXTBOOK = {
    "Increase in demand": ("up", "up"),
    "Decrease in demand": ("down", "down"),
    "Increase in supply": ("down", "up"),
    "Decrease in supply": ("up", "down"),
    "Both increase equally": ("none", "up"),
}


def gl_case(label: str, inp: dict[str, float], scenario: str | None = None) -> dict:
    state = {**GL_DEFAULTS, **{k: float(v) for k, v in inp.items()}}
    result = comparative_statics(
        GL_DEMAND,
        GL_SUPPLY,
        ShiftScenario(
            ShiftSpec(delta_intercept=GL_SLOPE * state["dShift"]),
            ShiftSpec(delta_intercept=-GL_SLOPE * state["sShift"]),
        ),
    )
    eq = result.shifted_equilibrium
    a, _ = result.shifted_market.shifted_demand.to_inverse()
    c, _ = result.shifted_market.shifted_supply.to_inverse()
    price = state["mktPrice"]
    gap = quantity_at(a, -GL_SLOPE, price) - quantity_at(c, GL_SLOPE, price)
    case = {
        "label": label,
        "input": {k: float(v) for k, v in inp.items()},
        "expectMetrics": {"eqP": eq.p_star, "eqQ": eq.q_star, "gap": gap},
        "expectDirection": {
            "price": direction_word(result.delta_p),
            "quantity": direction_word(result.delta_q),
        },
    }
    if scenario:
        case["scenario"] = scenario
    return case


def build_market_graph_lab() -> dict:
    cases = []
    for label, inp in GL_SCENARIOS:
        case = gl_case(f"Scenario: {label}", inp, scenario=label)
        p_dir, q_dir = GL_TEXTBOOK[label]
        got = case["expectDirection"]
        require(
            got == {"price": p_dir, "quantity": q_dir},
            f"gl-market-equilibrium-shifts: '{label}' should give P {p_dir}, Q {q_dir}; "
            f"principle-viz gives P {got['price']}, Q {got['quantity']}.",
        )
        cases.append(case)
    for price in (5, 20, 35, 47, 50, 65, 80, 95):
        for d in (-25, -10, 0, 10, 25):
            for s in (-25, -10, 0, 10, 25):
                cases.append(gl_case(
                    f"Price ₹{price}, demand shift {d:+d}, supply shift {s:+d}",
                    {"mktPrice": price, "dShift": d, "sShift": s},
                ))
    return {
        "kind": "graphlab",
        "model": [
            "DD: P = 90 − 0.8Q, shifted sideways by the demand-shift handle",
            "SS: P = 10 + 0.8Q, shifted sideways by the supply-shift handle",
            "Excess demand = Qd − Qs at the price you set (quantities never below 0)",
        ],
        "directionMetrics": {"price": "eqP", "quantity": "eqQ"},
        "checkScenarioNotes": True,
        "cases": cases,
    }


def build() -> dict:
    return {
        "about": (
            "Reference answers computed by principle-viz from the formulas each "
            "simulator shows. Generated by tools/oracle/generate_fixtures.py; "
            "checked by tools/test-oracle.js. Do not edit by hand."
        ),
        "roadmapStep": "Step 1 — Class XI Part B Unit 7: market equilibrium, shifts, price ceiling and floor",
        "oracle": {"package": "principle-viz", "version": version("principle-viz")},
        "tolerance": 1e-9,
        "sims": {
            "micro-supply-demand": build_supply_demand(),
            "micro-price-controls": build_price_controls(),
            "gl-market-equilibrium-shifts": build_market_graph_lab(),
        },
    }
