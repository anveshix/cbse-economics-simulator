# XII Part A, Unit 2 — Money and Banking

Taxonomy §15: money (meaning, functions); money supply (currency with the public, net demand deposits); money creation; central bank (RBI: issue, government's bank, banker's bank); credit control (bank rate, CRR, SLR, repo, reverse repo, OMO, margin requirement).

## Audit findings (before)
One lab (`macro-money-creation`) carried five syllabus ids but taught only the 1/LRR multiplier. Money functions, money supply, RBI functions and the seven credit-control instruments had no activity of their own. Credit created (total − initial deposit) was not shown.

## Labs now
- `macro-money-functions` (explorer): four functions + barter's double coincidence.
- `macro-money-supply`: M = (issued − vault cash) + (demand deposits − inter-bank).
- `macro-money-creation`: tags narrowed to CREATION; now also shows credit created = D0/LRR − D0.
- `macro-central-bank` (explorer): issue / government's bank / banker's bank / controller of credit.
- `macro-reserve-instruments`: lendable = D(1 − CRR − SLR) + OMO; multiplier ≈ 1/(CRR + SLR) (simplified: both ratios apply to new deposits); loan = collateral × (1 − margin).
- `macro-policy-rates`: reverse repo = repo − gap; bank rate = repo + premium; lending rate = repo + spread (spreads are illustrative settings); interest = principal × rate.
Money creation also shows rounds 1–3 (deposit → reserve + loan), total reserves = initial deposit, and states its
assumptions. Policy-rate figures are illustrative, not current RBI rates.
Tests: `testUnit2MoneyBanking`. All wording original; teacher review needed.
