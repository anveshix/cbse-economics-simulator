"""Roadmap Step 2 — Class XI · Part B · Unit 5: individual and market demand
(taxonomy micro-content "Individual/market demand representation" under
XI-B-U5-DEMAND).

Oracle: principle-viz (MIT), `core.aggregation.market_demand`. It sums linear
individual demand curves horizontally and returns the market curve as a
piecewise-linear line whose kinks sit at each household's choke price (the
price at which that household starts buying), except the highest one, where the
market curve begins.

The app's Data Lab never sees an equation: students type each household's
schedule (quantities at a few prices) and the lab adds them. So each case here
starts from three textbook demand lines Qd = a − b·P, writes the schedule a
student would type (max(0, a − b·P) at each row price), and asks principle-viz
for the market quantity at those prices and for its kink prices. The app must
give the same market schedule and must place every kink between the right two
rows of the table.

A few hand-written tables (law of demand broken, repeated price, rows out of
order) check the lab's warnings; those are textbook rules, not library output.
"""

from __future__ import annotations

from importlib.metadata import version

from principle_viz.core.aggregation import market_demand
from principle_viz.core.line import Line

from common import require

FILENAME = "xi-micro-u5-market-demand.json"
HOUSEHOLDS = ("qa", "qb", "qc")


def demand(a: float, b: float) -> Line:
    """Qd = a − b·P, written as b·P + Q − a = 0."""
    return Line.from_standard(b, 1.0, -a)


def schedule(curves: list[tuple[float, float]], prices: list[float]) -> list[dict]:
    rows = []
    for p in prices:
        row = {"price": p}
        for key, (a, b) in zip(HOUSEHOLDS, curves):
            row[key] = max(0.0, a - b * p) if b else 0.0
        for key in HOUSEHOLDS[len(curves):]:
            row[key] = 0.0
        rows.append(row)
    return rows


def kink_bands(market, prices: list[float]) -> list[float]:
    """For each kink price k of the market curve (highest first), the two table
    prices around it: the lowest row price >= k and the highest row price < k.
    Only kinks the table can show count — a band whose upper row already has
    buyers (otherwise that is where the market starts, not a kink)."""
    bands: list[float] = []
    for _, k in sorted(market.kinks, key=lambda point: -point[1]):
        above = [p for p in prices if p >= k - 1e-9]
        below = [p for p in prices if p < k - 1e-9]
        if not above or not below:
            continue
        high, low = min(above), max(below)
        if market.q_at(high) <= 1e-9:
            continue
        if bands[-2:] != [high, low]:
            bands += [high, low]
    return bands


def answers(name: str, curves: list[tuple[float, float]], prices: list[float]) -> dict:
    lines = [demand(a, b) for a, b in curves]
    market = market_demand(lines)
    rows = schedule(curves, prices)
    where = f"micro-market-demand ({name})"

    got_market = [market.q_at(p) for p in prices]
    # Textbook rules, checked before anything is written.
    for row, q in zip(rows, got_market):
        typed = sum(row[k] for k in HOUSEHOLDS)
        require(abs(typed - q) < 1e-9, f"{where}: at ₹{row['price']:g} the market quantity must be the sum of the households' quantities.")
    ordered = sorted(zip(prices, got_market, rows), key=lambda t: -t[0])
    for (p1, q1, r1), (p2, q2, r2) in zip(ordered, ordered[1:]):
        require(q2 >= q1 - 1e-9, f"{where}: market demand must not fall when the price falls (₹{p1:g} → ₹{p2:g}).")
        for key in HOUSEHOLDS:
            require(q2 - q1 >= (r2[key] - r1[key]) - 1e-9,
                    f"{where}: a price fall must add at least as much to the market as to any one household (flatter curve).")
    require(market.is_downward_sloping, f"{where}: the market demand curve slopes downward.")

    top, bottom = max(prices), min(prices)
    return {
        "rows": rows,
        "expect": {
            "market": got_market,
            "marketAtMax": market.q_at(top),
            "marketAtMin": market.q_at(bottom),
            "buyersAtMax": sum(1 for line in lines if line.q_at(top) > 1e-9),
            "kinkBands": kink_bands(market, prices),
            "lawOfDemand": True,
        },
    }


# (label, household curves (a, b) for Qd = a − b·P, row prices in table order)
CURATED: list[tuple[str, list[tuple[float, float]], list[float]]] = [
    ("Default table: A 12 − P, B 15 − 1.5P, C 8 − P", [(12, 1), (15, 1.5), (8, 1)], [12, 10, 8, 6, 4, 2]),
    ("NCERT-style two households (A 10 − P, B 20 − 2P)", [(10, 1), (20, 2)], [10, 8, 6, 4, 2, 0]),
    ("Identical households: market = 3 × one household", [(10, 1), (10, 1), (10, 1)], [10, 8, 6, 4, 2]),
    ("Choke prices between rows (A 11 − P, B 9 − 1.5P, C 7 − 0.5P)", [(11, 1), (9, 1.5), (7, 0.5)], [12, 10, 8, 6, 4, 2, 0]),
    ("Rows typed out of order", [(12, 1), (15, 1.5), (8, 1)], [6, 12, 2, 10, 4, 8]),
    ("Every household buys at every price", [(30, 1), (40, 2), (25, 0.5)], [10, 8, 6, 4, 2]),
    ("Only one household buys at the top two prices", [(20, 1), (12, 1), (9, 0.5)], [20, 18, 16, 12, 8, 4, 0]),
    ("Two households join at the same price", [(16, 1), (8, 1), (16, 2)], [16, 12, 8, 6, 4, 2]),
    ("Fine price steps", [(6, 1), (9, 2), (5, 0.5)], [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5, 0]),
    ("Large quantities (a village survey)", [(400, 20), (300, 10), (250, 25)], [20, 16, 12, 8, 4]),
]


def lcg_cases(count: int) -> list[tuple[str, list[tuple[float, float]], list[float]]]:
    """Deterministic classroom-style tables from a tiny fixed generator, so
    regenerating never depends on Python's random module."""
    state = 20261207
    out = []

    def nxt(n: int) -> int:
        nonlocal state
        state = (1103515245 * state + 12345) % 2**31
        return state % n

    for i in range(count):
        n_households = 2 + nxt(2)
        curves = []
        for _ in range(n_households):
            b = (1 + nxt(6)) / 2  # 0.5 … 3
            a = b * (2 + 2 * nxt(10))  # choke price a/b: an even rupee, ₹2 … ₹20
            curves.append((a, b))
        step = 1 + nxt(3)
        top = 2 * (2 + nxt(10))
        n_rows = 3 + nxt(8)
        prices = [float(top - step * r) for r in range(n_rows) if top - step * r >= 0]
        if len(prices) < 3:
            continue
        out.append((f"Survey table {i + 1}", curves, prices))
    return out


# Tables a student might type that break a rule. Not library output: the lab
# must flag them (lawOfDemand false) while still adding the quantities.
RULE_CASES = [
    ("Law of demand broken by B (buys more at a higher price)",
     [{"price": 10, "qa": 2, "qb": 5, "qc": 0}, {"price": 8, "qa": 4, "qb": 3, "qc": 0},
      {"price": 6, "qa": 6, "qb": 6, "qc": 2}, {"price": 4, "qa": 8, "qb": 9, "qc": 4}],
     {"market": [7, 7, 14, 21], "lawOfDemand": False}),
    ("Law of demand broken by C at the lowest price",
     [{"price": 8, "qa": 4, "qb": 3, "qc": 0}, {"price": 6, "qa": 6, "qb": 6, "qc": 2},
      {"price": 4, "qa": 8, "qb": 9, "qc": 4}, {"price": 2, "qa": 10, "qb": 12, "qc": 1}],
     {"market": [7, 14, 21, 23], "lawOfDemand": False}),
    ("Same quantity at every price (perfectly inelastic A) still obeys the law",
     [{"price": 9, "qa": 5, "qb": 0, "qc": 1}, {"price": 6, "qa": 5, "qb": 3, "qc": 4},
      {"price": 3, "qa": 5, "qb": 6, "qc": 7}],
     {"market": [6, 12, 18], "lawOfDemand": True}),
]


def build() -> dict:
    cases = []
    for name, curves, prices in CURATED + lcg_cases(40):
        got = answers(name, curves, prices)
        cases.append({"label": name, "input": {"rows": got["rows"]}, "expectMetrics": got["expect"]})
    for name, rows, expect in RULE_CASES:
        for row in rows:
            require(all(row[k] >= 0 for k in HOUSEHOLDS), f"micro-market-demand ({name}): quantities are never negative.")
        require(all(abs(sum(r[k] for k in HOUSEHOLDS) - m) < 1e-9 for r, m in zip(rows, expect["market"])),
                f"micro-market-demand ({name}): the expected market quantities must be the row sums.")
        cases.append({"label": name, "input": {"rows": rows}, "expectMetrics": expect})
    require(len(cases) >= 40, f"micro-market-demand: only {len(cases)} cases.")
    return {
        "about": (
            "Reference answers computed by principle-viz's horizontal summation (market_demand) "
            "for individual demand schedules typed into the Data Lab. Generated by "
            "tools/oracle/generate_fixtures.py; checked by tools/test-oracle.js. Do not edit by hand."
        ),
        "roadmapStep": "Step 2 — Class XI Part B Unit 5: individual and market demand (horizontal summation)",
        "oracle": {"package": "principle-viz", "version": version("principle-viz")},
        "tolerance": 1e-9,
        "sims": {
            "micro-market-demand": {
                "kind": "datalab",
                "model": ["Household demand Qd = a − b·P, typed as the schedule max(0, a − b·P) at each row price",
                          "Market demand = principle_viz.core.aggregation.market_demand(households); kinks at choke prices"],
                "formulaText": ["Market demand at a price: Qd(market) = QdA + QdB + QdC"],
                "cases": cases,
            },
        },
    }
