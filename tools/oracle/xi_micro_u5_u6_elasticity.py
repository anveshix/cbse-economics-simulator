"""Roadmap Step 4 — Class XI · Part B · Unit 5 price elasticity of demand
(XI-B-U5-ELASTICITY) and Unit 6 price elasticity of supply (XI-B-U6-SUPPLY).

Oracle: principle-viz (MIT).
  * `core.elasticity.point_price_elasticity(line, q)` — point elasticity
    (P/Q) / (dP/dQ) on a straight line;
  * `core.elasticity.classify_elasticity(value)` — elastic / inelastic /
    unit elastic by |e| (with a 1e-9 tolerance around 1);
  * `core.revenue.elasticity_revenue_schedule(demand)` — the total-revenue
    (total-expenditure) schedule of a linear demand curve, its unit-elastic
    price and its maximum revenue.

Each simulator's straight line is rebuilt from the formulas the app shows:
  micro-elasticity (price)   Q = 50 − b·P,  b = 0.3 + 0.1 × substitutes
  micro-elasticity (income)  Q = 5 + 0.3·Y            (Engel curve)
  micro-elasticity (cross)   Qx = 10 + 0.5·Py
  micro-elasticity-supply    Q = c + d·P: market (20, 0.05), short (5, 0.5), long (−8, 2)
The income and cross lines use the same point-elasticity formula, with the
income or the other good's price in the place of P.

Textbook rules checked before anything is written (any failure aborts):
  * Ed < 0 on a downward demand curve; Es, Ey, Exy > 0 on these lines.
  * More substitutes ⇒ |Ed| larger at the same price (a CBSE determinant).
  * On a straight demand line |Ed| = 1 exactly at the midpoint (half the choke
    price), > 1 above it and < 1 below it.
  * Total-expenditure method: TE = P × Q is highest at the unit-elastic price;
    a small price rise raises TE where demand is inelastic, lowers it where it
    is elastic.
  * A straight supply line cutting the quantity axis has Es < 1, one cutting
    the price axis has Es > 1; and Es(market) < Es(short) < Es(long) at every
    price (the sim's Practice hint).
"""

from __future__ import annotations

from importlib.metadata import version

from principle_viz.core.elasticity import classify_elasticity, point_price_elasticity
from principle_viz.core.line import Line
from principle_viz.core.revenue import elasticity_revenue_schedule

from common import require

FILENAME = "xi-micro-u5-u6-elasticity.json"

ED_LABEL = {"elastic": "Elastic", "inelastic": "Inelastic", "unit_elastic": "Unit Elastic"}
TE_TEST = {
    "elastic": "TE falls ⇒ elastic",
    "inelastic": "TE rises ⇒ inelastic",
    "unit_elastic": "TE stays the same ⇒ unit elastic",
}
SUPPLY = {"market": (20.0, 0.05), "short": (5.0, 0.5), "long": (-8.0, 2.0)}  # Q = c + d·P


def line_q_of(c: float, d: float) -> Line:
    """Q = c + d·x written for principle-viz as x = −c/d + Q/d."""
    return Line.from_inverse(-c / d, 1.0 / d)


def slope_b(substitutes: int) -> float:
    # Same floating-point steps as the app (0.3 + 0.1 * subs) so b is identical.
    return 0.3 + 0.1 * substitutes


def demand_cases() -> list[dict]:
    cases = []
    by_price: dict[int, list[float]] = {}
    for subs in range(0, 6):
        b = slope_b(subs)
        demand = line_q_of(50.0, -b)
        schedule = elasticity_revenue_schedule(demand)
        choke, unit_price = schedule.choke_price, schedule.unit_elastic_price
        require(abs(choke - 50 / b) < 1e-9, f"micro-elasticity: choke price with {subs} substitutes is 50/b.")
        require(abs(unit_price - choke / 2) < 1e-9, f"micro-elasticity: unit-elastic price is half the choke price ({subs} substitutes).")
        require(max(p.total_revenue for p in schedule.points) <= schedule.maximum_revenue + 1e-9,
                f"micro-elasticity: total expenditure is highest at the unit-elastic price ({subs} substitutes).")
        for point in schedule.points:
            where = f"micro-elasticity ({subs} substitutes, P = {point.price:.3f})"
            if point.price > unit_price + 1e-9:
                require(point.classification == "elastic", f"{where}: above the midpoint demand must be elastic.")
            elif point.price < unit_price - 1e-9:
                require(point.classification == "inelastic", f"{where}: below the midpoint demand must be inelastic.")

        for price in range(5, 96):
            q = 50 - b * price
            where = f"micro-elasticity (price ₹{price}, {subs} substitutes)"
            label = f"₹{price}, {subs} substitute{'s' if subs != 1 else ''}"
            if q <= 1e-12:
                # At or above the choke price nobody buys: point Ed is undefined.
                cases.append({
                    "label": f"{label}: at/above the choke price ₹{choke:.2f}",
                    "input": {"type": "price", "price": price, "substitutes": subs},
                    "expectMetrics": {"Q": 0.0, "TE": 0.0, "choke": choke},
                    "expectNull": ["Ed"],
                    "expectReadings": {"Classification": "Not defined (Q = 0)"},
                })
                continue
            ed = point_price_elasticity(demand, q)
            cls = classify_elasticity(ed)
            require(ed < 0, f"{where}: price elasticity of demand is negative.")
            te = price * q
            te_up = (price + 1e-6) * (50 - b * (price + 1e-6))
            if cls == "elastic":
                require(te_up < te, f"{where}: elastic demand ⇒ a price rise lowers TE.")
            elif cls == "inelastic":
                require(te_up > te, f"{where}: inelastic demand ⇒ a price rise raises TE.")
            else:
                require(abs(price - unit_price) < 1e-9, f"{where}: unit elastic only at the midpoint.")
            by_price.setdefault(price, []).append(abs(ed))
            cases.append({
                "label": label,
                "input": {"type": "price", "price": price, "substitutes": subs},
                "expectMetrics": {"Ed": ed, "Q": q, "TE": te, "choke": choke},
                "expectReadings": {"Classification": ED_LABEL[cls], "If the price rises a little": TE_TEST[cls]},
            })
    for price, mags in by_price.items():
        require(all(b > a for a, b in zip(mags, mags[1:])),
                f"micro-elasticity (₹{price}): more substitutes must make demand more elastic.")
    unit_cases = [c for c in cases if c["expectReadings"].get("Classification") == "Unit Elastic"]
    require(len(unit_cases) == 1 and unit_cases[0]["input"] == {"type": "price", "price": 50, "substitutes": 2},
            "micro-elasticity: on the slider grid only ₹50 with 2 substitutes is exactly unit elastic (the Practice answer).")
    return cases


def income_cases() -> list[dict]:
    engel = line_q_of(5.0, 0.3)
    cases = []
    for income in range(10, 101, 5):
        q = 5 + 0.3 * income
        ey = point_price_elasticity(engel, q)
        require(0 < ey < 1, f"micro-elasticity (income {income}): Q = 5 + 0.3Y gives 0 < Ey < 1 (a necessity).")
        cases.append({
            "label": f"Income ₹{income}k",
            "input": {"type": "income", "income": income},
            "expectMetrics": {"Ey": ey},
            "expectReadings": {"Classification": "Necessity (Normal Good)"},
        })
    return cases


def cross_cases() -> list[dict]:
    line = line_q_of(10.0, 0.5)
    cases = []
    for py in range(5, 96, 5):
        q = 10 + 0.5 * py
        exy = point_price_elasticity(line, q)
        require(exy > 0, f"micro-elasticity (Py ₹{py}): substitutes have Exy > 0.")
        cases.append({
            "label": f"Price of Y ₹{py}",
            "input": {"type": "cross", "pricey": py},
            "expectMetrics": {"Exy": exy},
            "expectReadings": {"Relationship": "Substitutes (Exy > 0)"},
        })
    return cases


def supply_cases() -> list[dict]:
    cases = []
    for price in range(5, 96, 5):
        values = {}
        for period, (c, d) in SUPPLY.items():
            q = c + d * price
            where = f"micro-elasticity-supply ({period}, ₹{price})"
            require(q > 0, f"{where}: quantity supplied is positive on the slider range.")
            es = point_price_elasticity(line_q_of(c, d), q)
            cls = classify_elasticity(es)
            require(es > 0, f"{where}: price elasticity of supply is positive.")
            if c > 0:
                require(cls == "inelastic", f"{where}: a supply line cutting the quantity axis has Es < 1.")
            elif c < 0:
                require(cls == "elastic", f"{where}: a supply line cutting the price axis has Es > 1.")
            values[period] = es
            cases.append({
                "label": f"{period} period, ₹{price}",
                "input": {"period": period, "price": price},
                "expectMetrics": {"Es": es, "Q": q},
                "expectReadings": {"Classification": ED_LABEL[cls]},
            })
        require(values["market"] < values["short"] < values["long"],
                f"micro-elasticity-supply (₹{price}): Es must rise from market period to short run to long run.")
    return cases


def build() -> dict:
    price = demand_cases()
    return {
        "about": (
            "Reference answers computed by principle-viz (point_price_elasticity, classify_elasticity, "
            "elasticity_revenue_schedule) from the straight lines each simulator shows. Generated by "
            "tools/oracle/generate_fixtures.py; checked by tools/test-oracle.js. Do not edit by hand."
        ),
        "roadmapStep": "Step 4 — Class XI Part B Units 5–6: price elasticity of demand (with the total-expenditure method) and of supply",
        "oracle": {"package": "principle-viz", "version": version("principle-viz")},
        "tolerance": 1e-9,
        "sims": {
            "micro-elasticity": {
                "kind": "simulator",
                "model": [
                    "Price: Q = 50 − b·P, b = 0.3 + 0.1 × substitutes; Ed = point_price_elasticity, class = classify_elasticity",
                    "TE = P × Q; elasticity_revenue_schedule gives the unit-elastic price (half the choke price)",
                    "Income: Q = 5 + 0.3Y; Cross: Qx = 10 + 0.5Py (same point-elasticity formula)",
                ],
                "formulaText": [
                    "Demand: Q = 50 − b·P, where b = 0.3 + 0.1 × (number of close substitutes)",
                    "Total-expenditure method: TE = P × Q",
                ],
                "practiceWords": ["2 substitutes", "₹50", "₹100", "₹1250"],
                "cases": price + income_cases() + cross_cases(),
            },
            "micro-elasticity-supply": {
                "kind": "simulator",
                "model": ["Q = c + d·P: market (20, 0.05), short (5, 0.5), long (−8, 2); Es = point_price_elasticity"],
                "formulaText": ["market period Q = 20 + 0.05P, short run Q = 5 + 0.5P, long run Q = −8 + 2P"],
                "cases": supply_cases(),
            },
        },
    }
