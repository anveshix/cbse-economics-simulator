# XII Unit 8 — Development Experience of India: Comparison with Neighbours (models)

Illustrative models; numbers teach the relationship, not official statistics. All new wording is original; teacher review needed.

- `ied-comparison-neighbours` (Data Lab): editable growth, population, agriculture share and HDI for India, Pakistan, China. Defaults are approximate recent values (UNDP HDI about 0.64 / 0.54 / 0.79); students are told to update them from current World Bank / UNDP data.
- `ied-neighbours-strategies` (cards): strategies and reform dates (China 1978, Pakistan 1988, India 1991), SEZs, one-child policy, sectoral and HDI reading.
- `ied-growth-per-capita`: income per person = (1+g)/(1+n) at t years; per-person growth (1+g)/(1+n) − 1 ≈ g − n; doubling time ln2 / ln(1+x). Metric `dblPc` = 0 means "never" (per-person growth ≤ 0).
- `ied-hdi-calculator` (enrichment): UNDP method. Health = (LE−20)/65; Education = mean(MYS/15, EYS/18); Income = (ln GNI − ln 100)/(ln 75000 − ln 100); HDI = cube root of the product. Defaults reproduce India's published HDI (about 0.64).
- `ied-sectoral-structure`: relative output per worker = GDP share ÷ employment share. Employment-weighted mean of the three ratios is exactly 1.
