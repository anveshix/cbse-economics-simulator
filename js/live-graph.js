// ══════════════════════════════════════════════════════════════
// Live Graph: the graph a student can touch (लाइव ग्राफ).
//
// The Statistics Data Labs used to draw a Plotly chart the student could
// only look at. With a live graph the student changes the data on the
// graph itself: drag a dot, drag the top of a bar, tap empty paper to add
// a pair. Every move writes into the same dataLabRows the table edits, so
// the table, Live Readings, formulas and challenge all update together
// (data -> table -> calculation -> graph -> interpretation, in both
// directions).
//
// Each sim's calculate() is untouched: it stays the single source of the
// numbers, and the graph only draws what it returns, plus the teaching
// marks (x̄ and ȳ quadrants, mean as a balance point, the middle value,
// the index against Base = 100) that make a formula visible.
//
// Plain SVG, no library (CLASS_XI_ALIVE_PLAN R3). Phones first: hit
// targets are at least 40px, every dot and bar is focusable and moves
// with the arrow keys. A "Classic chart" switch above the table brings
// back the Plotly view.
// ══════════════════════════════════════════════════════════════

const LG_TEXT = {
    liveOn: ['📈 Live graph', '📈 लाइव ग्राफ'],
    classicOn: ['📊 Classic chart', '📊 पुराना चार्ट'],
    switchHint: ['Switch between the graph you can drag and the classic chart', 'खींचने वाले ग्राफ और पुराने चार्ट के बीच बदलें'],
    hintScatter: ['Drag any dot. Tap empty paper to add a pair.', 'किसी भी बिंदु को खींचें। नया जोड़ा जोड़ने के लिए खाली कागज़ पर टैप करें।'],
    hintDots: ['Drag any student along the line.', 'किसी भी छात्र को रेखा पर खिसकाएँ।'],
    hintBars: ['Drag the top of any bar.', 'किसी भी दंड का ऊपरी सिरा खींचें।'],
    hintHisto: ['Drag any dot and watch which class it falls in.', 'कोई बिंदु खींचें और देखें कि वह किस वर्ग में जाता है।'],
    keys: ['Arrow keys move it.', 'तीर कुंजियों से खिसकाएँ।'],
    point: ['Point', 'बिंदु'],
    bar: ['Bar', 'दंड'],
    pearson: ["Karl Pearson's r", 'कार्ल पियर्सन r'],
    spearman: ["Spearman's rank r", 'स्पीयरमैन कोटि r'],
    strong: ['Strong', 'प्रबल'],
    moderate: ['Moderate', 'मध्यम'],
    weak: ['Weak', 'दुर्बल'],
    positive: ['positive', 'धनात्मक'],
    negative: ['negative', 'ऋणात्मक'],
    none: ['No linear link', 'कोई रैखिक संबंध नहीं'],
    plusQuad: ['+ pulls r up', '+ r को ऊपर ले जाता है'],
    minusQuad: ['− pulls r down', '− r को नीचे लाता है'],
    bestFit: ['Best-fit line', 'सर्वोत्तम रेखा'],
    mean: ['Mean', 'माध्य'],
    median: ['Median', 'माध्यिका'],
    mode: ['Mode', 'बहुलक'],
    noMode: ['No mode', 'कोई बहुलक नहीं'],
    balance: ['balance point', 'संतुलन बिंदु'],
    sorted: ['In order', 'क्रम में'],
    middle: ['middle', 'मध्य'],
    base: ['Base year', 'आधार वर्ष'],
    current: ['Current year', 'चालू वर्ष'],
    price: ['Price (₹)', 'कीमत (₹)'],
    index: ['Index', 'सूचकांक'],
    base100: ['Base = 100', 'आधार = 100'],
    up: ['Prices up', 'कीमतें बढ़ीं'],
    down: ['Prices down', 'कीमतें घटीं'],
    same: ['No change', 'कोई बदलाव नहीं'],
    frequency: ['Frequency', 'बारंबारता'],
    modalClass: ['Modal class', 'बहुलक वर्ग'],
    observations: ['Observations', 'प्रेक्षण'],
    total: ['Total', 'कुल'],
    value: ['Value', 'मान'],
    share: ['Share', 'हिस्सा'],
    hintSpread: ['Drag the tallest or shortest bar to spread the data out or pull it in.', 'सबसे ऊँचे या सबसे छोटे दंड को खींचकर आँकड़ों को फैलाएँ या समेटें।'],
    spreadKeys: ['Up arrow spreads it out, down arrow pulls it in.', 'ऊपर का तीर फैलाता है, नीचे का तीर समेटता है।'],
    range: ['Range', 'परास'],
    qd: ['QD', 'चतुर्थक वि.'],
    sd: ['SD σ', 'मानक विचलन σ'],
    cv: ['CV', 'विचरण गुणांक'],
    before: ['before', 'पहले'],
    devAbove: ['above mean', 'माध्य से ऊपर'],
    devBelow: ['below mean', 'माध्य से नीचे'],
    spread: ['Spread', 'फैलाव'],
    samplerTitle: ['Try it: ask a sample or the whole class', 'आज़माएँ: कुछ छात्रों से पूछें या पूरी कक्षा से'],
    samplerAsk: ['Pocket money of 100 students (₹ per week)', '100 छात्रों का जेब ख़र्च (₹ प्रति सप्ताह)'],
    sampleOf: ['Sample of', 'प्रतिदर्श'],
    census: ['Census: all 100', 'जनगणना: सभी 100'],
    trueMean: ['True mean', 'वास्तविक माध्य'],
    sampleMean: ['Sample mean', 'प्रतिदर्श माध्य'],
    asked: ['students asked', 'छात्रों से पूछा'],
    offBy: ['off by', 'अंतर'],
    exact: ['exact, but you asked everyone', 'सटीक, पर सबसे पूछना पड़ा'],
    samplerTip: ['Take several samples of 10, then of 30. Bigger samples land closer to the true mean.', 'पहले 10 के कई प्रतिदर्श लें, फिर 30 के। बड़े प्रतिदर्श वास्तविक माध्य के ज़्यादा पास आते हैं।'],
    pastSamples: ['Earlier sample means', 'पिछले प्रतिदर्श माध्य'],
    hintCeil: ['Drag the dashed price line, or the demand curve.', 'धराशायी कीमत रेखा या माँग वक्र को खींचें।'],
    hintMkt: ['Drag the blue point to change the number of firms, or the green cost line.', 'फ़र्मों की संख्या बदलने के लिए नीला बिंदु खींचें, या हरी लागत रेखा।'],
    mktKeys: ['Left and right arrows add or remove a firm.', 'बाएँ-दाएँ तीर एक फ़र्म जोड़ते या घटाते हैं।'],
    mcKeys: ['Up and down arrows move it by ₹5.', 'ऊपर-नीचे तीर इसे ₹5 खिसकाते हैं।'],
    firms: ['Number of firms', 'फ़र्मों की संख्या'],
    firm1: ['firm', 'फ़र्म'],
    firmN: ['firms', 'फ़र्में'],
    mono: ['Monopoly', 'एकाधिकार'],
    oligo: ['Oligopoly', 'अल्पाधिकार'],
    many: ['Many sellers', 'अनेक विक्रेता'],
    manyLong: ['Near perfect competition', 'पूर्ण प्रतिस्पर्धा के निकट'],
    mcLine: ['Cost (MC)', 'लागत (MC)'],
    mcHandle: ['Marginal cost line', 'सीमांत लागत रेखा'],
    firmHandle: ['Number of firms point', 'फ़र्मों की संख्या का बिंदु'],
    markup: ['Above cost', 'लागत से ऊपर'],
    priceQty: ['Price', 'कीमत'],
    qtyWord: ['quantity', 'मात्रा'],
    ceilKeys: ['Up and down arrows move it by ₹5.', 'ऊपर-नीचे तीर इसे ₹5 खिसकाते हैं।'],
    ceiling: ['Ceiling', 'उच्चतम सीमा'],
    floor: ['Floor', 'न्यूनतम सीमा'],
    atEq: ['At equilibrium', 'संतुलन पर'],
    shortage: ['Shortage', 'कमी'],
    surplus: ['Surplus', 'अधिशेष'],
    noGap: ['Market clears', 'बाज़ार साफ़'],
    eqm: ['Equilibrium', 'संतुलन'],
    units: ['units', 'इकाई'],
    demandW: ['Demand', 'माँग'],
    supplyW: ['Supply', 'पूर्ति'],
    qty: ['Quantity', 'मात्रा'],
    blackMkt: ['Black market', 'कालाबाज़ार'],
    govBuys: ['Govt buys the surplus', 'सरकार अधिशेष ख़रीदती है'],
    demandHandle: ['Demand curve: drag up or down to shift it', 'माँग वक्र: खिसकाने के लिए ऊपर-नीचे खींचें']
};

// Category colours for bars and pie slices. All reach 3:1 against the
// white paper as graphic objects (WCAG 1.4.11).
const LG_PALETTE = ['#2563eb', '#d97706', '#059669', '#c026d3', '#dc2626', '#0891b2', '#65a30d', '#7c3aed'];

const lgState = { simId: null, geom: null, drag: null, spec: null, raf: 0 };
let lgDragging = false;

function lgHi() { return typeof currentLang !== 'undefined' && currentLang === 'hi'; }
function lgT(key) { const p = LG_TEXT[key]; return p ? p[lgHi() ? 1 : 0] : key; }
function lgEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function lgNum(v, d) {
    if (!isFinite(v)) return '—';
    const places = d === undefined ? 2 : d;
    const s = Number(v).toFixed(places);
    return places > 0 ? s.replace(/\.?0+$/, '') : s;
}
function lgSigned(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + lgNum(Math.abs(v), d); }

// ── Pure helpers (tested in tools/test-live-graph.js) ──────────
function lgNiceStep(span, target) {
    const raw = span / Math.max(1, target || 5);
    const mag = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    const n = raw / mag;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
}
function lgTicks(lo, hi, target) {
    if (!(hi > lo)) return [lo];
    const step = lgNiceStep(hi - lo, target);
    const out = [];
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6);
    return out;
}
// A domain that starts at a round number below lo and ends at one above
// hi, clamped to the column's own limits.
function lgDomain(lo, hi, opts) {
    const o = opts || {};
    let a = Math.min(lo, hi), b = Math.max(lo, hi);
    if (typeof o.floor === 'number') a = Math.min(a, o.floor);
    if (b - a < (o.minSpan || 1)) { const mid = (a + b) / 2; a = mid - (o.minSpan || 1) / 2; b = mid + (o.minSpan || 1) / 2; }
    const step = lgNiceStep(b - a, o.target || 5);
    a = Math.floor((a - (o.pad || 0)) / step) * step;
    b = Math.ceil((b + (o.pad || 0)) / step) * step;
    if (typeof o.min === 'number') a = Math.max(o.min, a);
    if (typeof o.max === 'number') b = Math.min(o.max, b);
    if (!(b > a)) b = a + step;
    return [a, b];
}
function lgScale(d0, d1, r0, r1) {
    const k = (r1 - r0) / ((d1 - d0) || 1);
    const f = v => r0 + (v - d0) * k;
    f.invert = p => d0 + (p - r0) / k;
    return f;
}
// Round to the column's step and keep inside its min/max.
function lgSnap(v, col) {
    const step = col && col.step ? col.step : 1;
    let out = Math.round(v / step) * step;
    out = Math.round(out * 1e6) / 1e6;
    if (col && typeof col.min === 'number') out = Math.max(col.min, out);
    if (col && typeof col.max === 'number') out = Math.min(col.max, out);
    return out;
}
// Each point's share of Pearson's numerator Σ(x − x̄)(y − ȳ): the sign
// says which quadrant around (x̄, ȳ) it sits in.
function lgQuadrantTerms(xs, ys) {
    const n = xs.length;
    const xbar = xs.reduce((s, v) => s + v, 0) / n;
    const ybar = ys.reduce((s, v) => s + v, 0) / n;
    const terms = xs.map((x, i) => (x - xbar) * (ys[i] - ybar));
    return { xbar, ybar, terms };
}
// Place equal or close values in stacked rows so no two dots overlap
// (a simple beeswarm). Returns a level (0 = on the line) per value.
function lgStackLevels(pxs, minGap) {
    const order = pxs.map((p, i) => i).sort((a, b) => pxs[a] - pxs[b] || a - b);
    const lastAt = [];
    const levels = new Array(pxs.length).fill(0);
    order.forEach(i => {
        let lvl = 0;
        while (lastAt[lvl] !== undefined && pxs[i] - lastAt[lvl] < minGap) lvl++;
        lastAt[lvl] = pxs[i];
        levels[i] = lvl;
    });
    return levels;
}
function lgStrengthWord(r) {
    if (!isFinite(r) || Math.abs(r) < 0.1) return lgT('none');
    const s = Math.abs(r) > 0.7 ? lgT('strong') : Math.abs(r) > 0.3 ? lgT('moderate') : lgT('weak');
    return `${s} ${r > 0 ? lgT('positive') : lgT('negative')}`;
}
// Pie slice path from angle a0 to a1 (radians, 0 = 12 o'clock).
function lgArc(cx, cy, r, a0, a1) {
    if (a1 - a0 >= Math.PI * 2 - 1e-6) {
        return `M${cx},${cy - r}A${r},${r} 0 1,1 ${cx - 0.01},${cy - r}Z`;
    }
    const p = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${cx},${cy}L${x0.toFixed(2)},${y0.toFixed(2)}A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0},1 ${x1.toFixed(2)},${y1.toFixed(2)}Z`;
}
function lgShortName(s) {
    const t = String(s == null ? '' : s).replace(/\s*\(.*\)\s*$/, '').trim();
    return t.length > 10 ? t.slice(0, 9) + '…' : t;
}

// ── Shared drawing bits ────────────────────────────────────────
// A category name under a bar; tilted when the bars are narrow.
function lgCatLabel(x, y, text, slot) {
    const t = lgEsc(lgShortName(text));
    if (slot >= 64) return `<text class="lg-cat" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
    return `<text class="lg-cat" text-anchor="end" transform="translate(${x + 4},${y - 4}) rotate(-35)">${t}</text>`;
}
function lgAxisX(sx, y0, ticks, fmt, title, x0, x1) {
    let s = `<line class="lg-axis" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/>`;
    ticks.forEach(t => { s += `<text class="lg-tick" x="${sx(t)}" y="${y0 + 16}" text-anchor="middle">${lgEsc(fmt(t))}</text>`; });
    if (title) s += `<text class="lg-axis-title" x="${(x0 + x1) / 2}" y="${y0 + 34}" text-anchor="middle">${lgEsc(title)}</text>`;
    return s;
}
function lgAxisY(sy, x0, ticks, fmt, title, y0, y1) {
    let s = `<line class="lg-axis" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/>`;
    ticks.forEach(t => { s += `<text class="lg-tick" x="${x0 - 6}" y="${sy(t) + 4}" text-anchor="end">${lgEsc(fmt(t))}</text>`; });
    if (title) s += `<text class="lg-axis-title" transform="translate(${Math.max(13, x0 - 36)},${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">${lgEsc(title)}</text>`;
    return s;
}
function lgGridX(sx, ticks, y0, y1) { return ticks.map(t => `<line class="lg-grid" x1="${sx(t)}" y1="${y0}" x2="${sx(t)}" y2="${y1}"/>`).join(''); }
function lgGridY(sy, ticks, x0, x1) { return ticks.map(t => `<line class="lg-grid" x1="${x0}" y1="${sy(t)}" x2="${x1}" y2="${sy(t)}"/>`).join(''); }
function lgPill(x, y, text, cls, anchor) {
    const w = Math.max(28, String(text).length * 6.6 + 14);
    const a = anchor || 'middle';
    const left = a === 'start' ? x : a === 'end' ? x - w : x - w / 2;
    return `<g class="lg-pill ${cls || ''}"><rect x="${left}" y="${y - 12}" width="${w}" height="20" rx="10"/><text x="${left + w / 2}" y="${y + 2}" text-anchor="middle">${lgEsc(text)}</text></g>`;
}

// ── 1. Correlation: a scatter you can drag ─────────────────────
const LG_SCATTER = {
    hint: 'hintScatter',
    draw(sim, rows, result, W, H, locked) {
        const cx = sim.dataLab.columns[0], cy = sim.dataLab.columns[1];
        const xs = rows.map(r => r.x), ys = rows.map(r => r.y);
        const m = result.metrics || {};
        const top = W < 520 ? 86 : 62, left = 54, right = 14, bottom = 46;
        const xd = locked ? locked.xd : lgDomain(0, Math.max(...xs, 10), { min: cx.min, max: cx.max, floor: 0, target: 6 });
        const yd = locked ? locked.yd : [typeof cy.min === 'number' ? cy.min : 0, typeof cy.max === 'number' ? cy.max : 100];
        const sx = lgScale(xd[0], xd[1], left, W - right);
        const sy = lgScale(yd[0], yd[1], H - bottom, top);
        const xt = lgTicks(xd[0], xd[1], W < 420 ? 5 : 8), yt = lgTicks(yd[0], yd[1], 5);
        const { xbar, ybar, terms } = lgQuadrantTerms(xs, ys);
        const X0 = left, X1 = W - right, Y0 = H - bottom, Y1 = top;
        const qx = Math.max(X0, Math.min(X1, sx(xbar))), qy = Math.max(Y1, Math.min(Y0, sy(ybar)));

        let s = `<defs><clipPath id="lg-clip"><rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/></clipPath></defs>`;
        s += `<rect class="lg-paper" data-lg-paper="1" x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/>`;
        // Quadrants around (x̄, ȳ): top-right and bottom-left add to r.
        s += `<g class="lg-quads" pointer-events="none">
            <rect class="lg-quad pos" x="${qx}" y="${Y1}" width="${X1 - qx}" height="${qy - Y1}"/>
            <rect class="lg-quad pos" x="${X0}" y="${qy}" width="${qx - X0}" height="${Y0 - qy}"/>
            <rect class="lg-quad neg" x="${X0}" y="${Y1}" width="${qx - X0}" height="${qy - Y1}"/>
            <rect class="lg-quad neg" x="${qx}" y="${qy}" width="${X1 - qx}" height="${Y0 - qy}"/></g>`;
        s += `<g pointer-events="none">${lgGridX(sx, xt, Y1, Y0)}${lgGridY(sy, yt, X0, X1)}</g>`;
        s += `<text class="lg-quad-label pos" x="${X1 - 6}" y="${Y1 + 16}" text-anchor="end">${lgEsc(lgT('plusQuad'))}</text>`;
        s += `<text class="lg-quad-label neg" x="${X0 + 6}" y="${Y1 + 16}" text-anchor="start">${lgEsc(lgT('minusQuad'))}</text>`;
        s += lgAxisX(sx, Y0, xt, v => lgNum(v, 1), dataLabColLabelSafe(sim, cx), X0, X1);
        s += lgAxisY(sy, X0, yt, v => lgNum(v, 0), dataLabColLabelSafe(sim, cy), Y0, Y1);
        // x̄ and ȳ guide lines
        s += `<g pointer-events="none"><line class="lg-mean-line" x1="${qx}" y1="${Y1}" x2="${qx}" y2="${Y0}"/><line class="lg-mean-line" x1="${X0}" y1="${qy}" x2="${X1}" y2="${qy}"/>`;
        s += `<text class="lg-mean-label" x="${qx + 4}" y="${Y0 - 6}">x̄ = ${lgEsc(lgNum(xbar, 2))}</text>`;
        s += `<text class="lg-mean-label" x="${X0 + 6}" y="${qy - 5}">ȳ = ${lgEsc(lgNum(ybar, 2))}</text></g>`;
        // Least-squares line from calculate()'s own slope and intercept.
        if (isFinite(m.slope) && isFinite(m.intercept)) {
            s += `<line class="lg-fit" clip-path="url(#lg-clip)" x1="${sx(xd[0])}" y1="${sy(m.intercept + m.slope * xd[0])}" x2="${sx(xd[1])}" y2="${sy(m.intercept + m.slope * xd[1])}" pointer-events="none"/>`;
        }
        // Points, coloured by the sign of their (x − x̄)(y − ȳ) term.
        rows.forEach((r, i) => {
            const t = terms[i];
            const cls = Math.abs(t) < 1e-9 ? 'zero' : t > 0 ? 'pos' : 'neg';
            const px = sx(r.x), py = sy(r.y);
            const label = `${lgT('point')} ${i + 1}: ${lgNum(r.x, 1)}, ${lgNum(r.y, 1)}. ${lgT('keys')}`;
            s += `<g class="lg-handle lg-pt ${cls}${lgState.drag && lgState.drag.i === i ? ' is-dragging' : ''}" data-lg-i="${i}" tabindex="0" role="button" aria-label="${lgEsc(label)}" transform="translate(${px},${py})">
                <circle class="lg-hit" r="20"/><circle class="lg-dot" r="8"/><text class="lg-dot-num" y="3.5" text-anchor="middle">${i + 1}</text></g>`;
        });
        // r meter above the paper: −1 … 0 … +1 with both coefficients.
        s += LG_SCATTER.meter(m.pearsonR, m.spearmanR, W);
        return {
            svg: s,
            geom: { xd, yd, sx, sy, plot: { X0, X1, Y0, Y1 } },
            dragTo(i, p) {
                return { x: lgSnap(sx.invert(p.x), cx), y: lgSnap(sy.invert(p.y), cy) };
            },
            addAt(p) {
                if (p.x < X0 || p.x > X1 || p.y < Y1 || p.y > Y0) return null;
                return { x: lgSnap(sx.invert(p.x), cx), y: lgSnap(sy.invert(p.y), cy) };
            },
            key(i, k, row) {
                if (k === 'ArrowRight' || k === 'ArrowLeft') return { x: lgSnap(row.x + (k === 'ArrowRight' ? 1 : -1) * (cx.step || 1), cx) };
                if (k === 'ArrowUp' || k === 'ArrowDown') return { y: lgSnap(row.y + (k === 'ArrowUp' ? 1 : -1) * (cy.step || 1), cy) };
                return null;
            }
        };
    },
    meter(r, rs, W) {
        // On a phone the two coefficients take a line each above the meter.
        const narrow = W < 520;
        const x0 = 54, x1 = Math.max(x0 + 120, W - 14), y = narrow ? 52 : 34;
        const sx = lgScale(-1, 1, x0, x1);
        const tone = !isFinite(r) || Math.abs(r) < 0.1 ? 'zero' : r > 0 ? 'pos' : 'neg';
        let s = `<g class="lg-meter" pointer-events="none">`;
        s += `<rect class="lg-meter-track" x="${x0}" y="${y - 4}" width="${x1 - x0}" height="8" rx="4"/>`;
        s += `<rect class="lg-meter-neg" x="${x0}" y="${y - 4}" width="${(x1 - x0) / 2}" height="8" rx="4"/>`;
        s += `<rect class="lg-meter-pos" x="${(x0 + x1) / 2}" y="${y - 4}" width="${(x1 - x0) / 2}" height="8" rx="4"/>`;
        [-1, 0, 1].forEach(v => { s += `<text class="lg-tick" x="${sx(v)}" y="${y + 20}" text-anchor="middle">${v > 0 ? '+1' : v < 0 ? '−1' : '0'}</text>`; });
        if (isFinite(rs)) s += `<path class="lg-meter-sp" d="M${sx(rs)},${y + 6}l-6,9h12z"/>`;
        if (isFinite(r)) s += `<path class="lg-meter-r ${tone}" d="M${sx(r)},${y - 6}l-7,-10h14z"/>`;
        s += `<text class="lg-meter-text ${tone}" x="${narrow ? 8 : x0}" y="${narrow ? 15 : y - 14}">${lgEsc(lgT('pearson'))} = ${lgEsc(lgSigned(r, 2))} · ${lgEsc(lgStrengthWord(r))}</text>`;
        if (isFinite(rs)) s += `<text class="lg-meter-sub" x="${narrow ? 8 : x1}" y="${narrow ? 33 : y - 14}" text-anchor="${narrow ? 'start' : 'end'}">▲ ${lgEsc(lgT('spearman'))} = ${lgEsc(lgSigned(rs, 2))}</text>`;
        s += `</g>`;
        return s;
    }
};

// ── 2. Central tendency: a dot line with mean, median and mode ─
const LG_DOTLINE = {
    hint: 'hintDots',
    draw(sim, rows, result, W, H, locked) {
        const col = sim.dataLab.columns.find(c => c.id === 'value');
        const vals = rows.map(r => r.value);
        const m = result.metrics || {};
        const left = 24, right = 24;
        const xd = locked ? locked.xd : lgDomain(Math.min(...vals), Math.max(...vals), { min: col.min, max: col.max, pad: 3, minSpan: 20, target: 6 });
        const sx = lgScale(xd[0], xd[1], left, W - right);
        const X0 = left, X1 = W - right;
        const baseY = Math.round(H * 0.62);
        const r = W < 420 ? 11 : 13;
        const xt = lgTicks(xd[0], xd[1], W < 420 ? 6 : 10);

        let s = `<rect class="lg-paper" x="0" y="0" width="${W}" height="${H}"/>`;
        s += `<g pointer-events="none">${lgGridX(sx, xt, 64, baseY)}</g>`;
        // Axis title at the left end, clear of the balance-point label under the mean.
        s += lgAxisX(sx, baseY, xt, v => lgNum(v, 0), '', X0, X1);
        s += `<text class="lg-axis-title" x="${X0}" y="${baseY + 34}" text-anchor="start">${lgEsc(dataLabColLabelSafe(sim, col))}</text>`;

        // Sorted strip at the top: the median is literally the middle one.
        const sorted = rows.map((rw, i) => ({ v: rw.value, i })).sort((a, b) => a.v - b.v || a.i - b.i);
        const n = sorted.length;
        const mids = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
        const cw = Math.min(40, (W - 40 - 60) / n);
        const sx0 = W / 2 - (cw * n) / 2 + 30;
        s += `<g class="lg-sorted" pointer-events="none"><text class="lg-sorted-label" x="${sx0 - 8}" y="31" text-anchor="end">${lgEsc(lgT('sorted'))}</text>`;
        sorted.forEach((o, k) => {
            const mid = mids.includes(k);
            s += `<rect class="lg-chip${mid ? ' is-mid' : ''}" x="${sx0 + k * cw + 1}" y="16" width="${cw - 2}" height="22" rx="5"/>`;
            s += `<text class="lg-chip-text${mid ? ' is-mid' : ''}${cw < 22 ? ' tiny' : ''}" x="${sx0 + k * cw + cw / 2}" y="31" text-anchor="middle">${lgEsc(lgNum(o.v, 0))}</text>`;
        });
        s += `<text class="lg-chip-mid" x="${sx0 + (mids[0] + mids.length / 2) * cw}" y="52" text-anchor="middle">▲ ${lgEsc(lgT('middle'))} = ${lgEsc(lgT('median'))}</text></g>`;

        // Dots, stacked where they would overlap.
        const pxs = vals.map(v => sx(v));
        const levels = lgStackLevels(pxs, r * 2 + 1);
        const modeVal = m.mode;
        rows.forEach((rw, i) => {
            const px = pxs[i], py = baseY - r - 2 - levels[i] * (r * 2 + 2);
            const name = String(rw.label || '');
            const initial = Array.from(name.trim())[0] || '•';
            const isMode = modeVal !== null && modeVal !== undefined && rw.value === modeVal;
            const label = `${name}: ${lgNum(rw.value, 0)}. ${lgT('keys')}`;
            s += `<g class="lg-handle lg-person${isMode ? ' is-mode' : ''}${lgState.drag && lgState.drag.i === i ? ' is-dragging' : ''}" data-lg-i="${i}" tabindex="0" role="button" aria-label="${lgEsc(label)}" transform="translate(${px},${py})">
                <circle class="lg-hit" r="${Math.max(20, r + 6)}"/><circle class="lg-dot" r="${r}"/><text class="lg-dot-num" y="4" text-anchor="middle">${lgEsc(initial)}</text></g>`;
        });

        // Mean as the fulcrum of a seesaw, under the line.
        const parts = [];
        if (isFinite(m.mean)) {
            const mx = sx(m.mean);
            s += `<path class="lg-fulcrum" d="M${mx},${baseY + 2}l-11,18h22z" pointer-events="none"/>`;
            parts.push({ x: mx, text: `${lgT('mean')} x̄ = ${lgNum(m.mean, 2)}`, cls: 'mean' });
        }
        if (isFinite(m.median)) {
            const dx = sx(m.median);
            s += `<line class="lg-median-line" x1="${dx}" y1="60" x2="${dx}" y2="${baseY}" pointer-events="none"/>`;
            parts.push({ x: dx, text: `${lgT('median')} = ${lgNum(m.median, 2)}`, cls: 'median' });
        }
        parts.push(modeVal === null || modeVal === undefined
            ? { x: X1, text: lgT('noMode'), cls: 'mode', anchor: 'end' }
            : { x: sx(modeVal), text: `${lgT('mode')} = ${lgNum(modeVal, 0)}`, cls: 'mode' });
        // Labels in three rows under the axis so they never sit on top of each other.
        parts.forEach((p, k) => {
            const y = baseY + 52 + k * 24;
            const anchor = p.anchor || (p.x < W * 0.25 ? 'start' : p.x > W * 0.75 ? 'end' : 'middle');
            s += `<line class="lg-leader ${p.cls}" x1="${p.x}" y1="${baseY + (p.cls === 'mean' ? 22 : 4)}" x2="${p.x}" y2="${y - 12}" pointer-events="none"/>`;
            s += lgPill(p.x, y, p.text, p.cls, anchor);
        });
        if (isFinite(m.mean)) s += `<text class="lg-balance" x="${sx(m.mean)}" y="${baseY + 34}" text-anchor="middle" pointer-events="none">${lgEsc(lgT('balance'))}</text>`;

        return {
            svg: s,
            geom: { xd },
            dragTo(i, p) { return { value: lgSnap(sx.invert(p.x), col) }; },
            key(i, k, row) {
                if (k === 'ArrowRight' || k === 'ArrowUp') return { value: lgSnap(row.value + (col.step || 1), col) };
                if (k === 'ArrowLeft' || k === 'ArrowDown') return { value: lgSnap(row.value - (col.step || 1), col) };
                return null;
            }
        };
    }
};

// ── 3. Index numbers: price bars and an index gauge ────────────
const LG_PRICEBARS = {
    hint: 'hintBars',
    draw(sim, rows, result, W, H, locked) {
        const c0 = sim.dataLab.columns.find(c => c.id === 'p0'), c1 = sim.dataLab.columns.find(c => c.id === 'p1');
        const m = result.metrics || {};
        const gaugeW = W < 420 ? 86 : 120;
        const left = 50, top = 30, bottom = 70, right = gaugeW + 18;
        const maxP = Math.max(10, ...rows.map(r => Math.max(r.p0, r.p1)));
        const yd = locked ? locked.yd : lgDomain(0, maxP * 1.15, { min: 0, floor: 0, target: 5 });
        const X0 = left, X1 = W - right, Y0 = H - bottom, Y1 = top;
        const sy = lgScale(yd[0], yd[1], Y0, Y1);
        const yt = lgTicks(yd[0], yd[1], 5);
        const slot = (X1 - X0) / rows.length;
        const bw = Math.max(10, Math.min(34, slot * 0.34));

        let s = `<rect class="lg-paper" x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/>`;
        s += `<g pointer-events="none">${lgGridY(sy, yt, X0, X1)}</g>`;
        s += lgAxisY(sy, X0, yt, v => lgNum(v, 0), lgT('price'), Y0, Y1);
        s += `<line class="lg-axis" x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}"/>`;
        // Legend
        s += `<g class="lg-legend" pointer-events="none"><rect class="lg-bar base" x="${X0}" y="6" width="12" height="12" rx="2"/><text x="${X0 + 17}" y="16">${lgEsc(lgT('base'))} P₀</text>`;
        s += `<rect class="lg-bar cur" x="${X0 + 120}" y="6" width="12" height="12" rx="2"/><text x="${X0 + 137}" y="16">${lgEsc(lgT('current'))} P₁</text></g>`;
        const handles = [];
        rows.forEach((rw, i) => {
            const cxm = X0 + slot * (i + 0.5);
            [['p0', 'base', -bw / 2 - 2, c0], ['p1', 'cur', bw / 2 + 2, c1]].forEach(([key, cls, off, col]) => {
                const x = cxm + off - bw / 2, yv = sy(rw[key]);
                const label = `${rw.commodity}, ${key === 'p0' ? lgT('base') : lgT('current')}: ₹${lgNum(rw[key], 0)}. ${lgT('keys')}`;
                s += `<rect class="lg-bar ${cls}" x="${x}" y="${yv}" width="${bw}" height="${Math.max(0, Y0 - yv)}" rx="3" pointer-events="none"/>`;
                s += `<g class="lg-handle lg-bartop ${cls}${lgState.drag && lgState.drag.i === i && lgState.drag.col === key ? ' is-dragging' : ''}" data-lg-i="${i}" data-lg-col="${key}" tabindex="0" role="button" aria-label="${lgEsc(label)}" transform="translate(${x + bw / 2},${yv})">
                    <rect class="lg-hit" x="${-Math.max(20, bw / 2 + 4)}" y="-22" width="${Math.max(40, bw + 8)}" height="${Math.max(44, Y0 - yv + 22)}"/><rect class="lg-grip" x="${-bw / 2}" y="-3" width="${bw}" height="6" rx="3"/>
                    <text class="lg-bar-val" y="-8" text-anchor="middle">${lgEsc(lgNum(rw[key], 0))}</text></g>`;
                handles.push({ i, key, col });
            });
            const ch = rw.p0 > 0 ? (rw.p1 / rw.p0 - 1) * 100 : 0;
            s += `<text class="lg-cat-change ${ch > 0 ? 'up' : ch < 0 ? 'down' : ''}" x="${cxm}" y="${Y0 + 14}" text-anchor="middle">${lgEsc(lgSigned(ch, 1))}%</text>`;
            s += lgCatLabel(cxm, Y0 + 30, rw.commodity, slot);
        });

        // Index gauge: a column from 0 to max(200, index), with the
        // base line at 100 and the basket's index as a filled bar.
        const idx = isFinite(m.index) ? m.index : 100;
        const gx0 = W - gaugeW - 4, gx1 = W - 8;
        const gd = [0, Math.max(200, Math.ceil(idx * 1.15 / 50) * 50)];
        const gy = lgScale(gd[0], gd[1], Y0, Y1 + 24);
        const tone = idx > 100.0001 ? 'up' : idx < 99.9999 ? 'down' : 'same';
        s += `<g class="lg-gauge" pointer-events="none">`;
        s += `<text class="lg-gauge-title" x="${(gx0 + gx1) / 2}" y="${Y1 + 4}" text-anchor="middle">${lgEsc(lgT('index'))}</text>`;
        s += `<rect class="lg-gauge-track" x="${gx0 + gaugeW * 0.28}" y="${gy(gd[1])}" width="${gaugeW * 0.36}" height="${Y0 - gy(gd[1])}" rx="6"/>`;
        s += `<rect class="lg-gauge-fill ${tone}" x="${gx0 + gaugeW * 0.28}" y="${gy(idx)}" width="${gaugeW * 0.36}" height="${Math.max(0, Y0 - gy(idx))}" rx="6"/>`;
        s += `<line class="lg-base100" x1="${gx0 + 4}" y1="${gy(100)}" x2="${gx1}" y2="${gy(100)}"/>`;
        s += `<text class="lg-base100-text" x="${gx0 + 2}" y="${gy(100) + 14}">${lgEsc(lgT('base100'))}</text>`;
        s += `<text class="lg-gauge-num ${tone}" x="${(gx0 + gx1) / 2}" y="${gy(idx) - 8}" text-anchor="middle">${lgEsc(lgNum(idx, 1))}</text>`;
        s += `<text class="lg-gauge-sub ${tone}" x="${(gx0 + gx1) / 2}" y="${Y0 + 16}" text-anchor="middle">${lgEsc(tone === 'up' ? lgT('up') : tone === 'down' ? lgT('down') : lgT('same'))}</text>`;
        s += `<text class="lg-gauge-sub ${tone}" x="${(gx0 + gx1) / 2}" y="${Y0 + 32}" text-anchor="middle">${lgEsc(lgSigned(idx - 100, 1))}%</text>`;
        s += `</g>`;

        return {
            svg: s,
            geom: { yd },
            dragTo(i, p, col) {
                const c = col === 'p0' ? c0 : c1;
                return { [col]: lgSnap(Math.max(0, sy.invert(p.y)), c) };
            },
            key(i, k, row, col) {
                const c = col === 'p0' ? c0 : c1;
                if (k === 'ArrowUp' || k === 'ArrowRight') return { [col]: lgSnap(row[col] + (c.step || 1), c) };
                if (k === 'ArrowDown' || k === 'ArrowLeft') return { [col]: lgSnap(Math.max(0, row[col] - (c.step || 1)), c) };
                return null;
            }
        };
    }
};

// ── 4. Data organisation: raw dots over a live histogram ───────
const LG_HISTO = {
    hint: 'hintHisto',
    draw(sim, rows, result, W, H, locked) {
        const col = sim.dataLab.columns[0];
        const vals = rows.map(r => r.value);
        const m = result.metrics || {};
        const n = vals.length;
        const k = m.numClasses || 5;
        const vmin = Math.min(...vals), vmax = Math.max(...vals);
        let cw = (vmax - vmin) / k;
        if (!isFinite(cw) || cw <= 0) cw = 1;
        // The same classes as calculate(): equal width from min to max,
        // lower limit included, last class includes the max.
        const classes = [];
        for (let i = 0; i < k; i++) {
            const lower = vmin + i * cw, upper = i === k - 1 ? vmax : lower + cw;
            const f = vals.filter(v => (i === k - 1 ? v >= lower && v <= upper : v >= lower && v < upper)).length;
            classes.push({ lower, upper, f });
        }
        const left = 46, right = 16, X0 = left, X1 = W - right;
        const xd = locked ? locked.xd : lgDomain(vmin, vmax, { pad: 2, minSpan: 10, target: 6, min: col.min, max: col.max });
        const sx = lgScale(xd[0], xd[1], X0, X1);
        // Dots in a strip above the histogram, stacked where they overlap.
        const r = 8;
        const pxs = vals.map(v => sx(v));
        const levels = lgStackLevels(pxs, r * 2 + 1);
        const rowsUsed = Math.min(4, Math.max(...levels) + 1);
        const stripTop = 26, rowH = r * 2 + 1;
        const stripY = stripTop + rowsUsed * rowH + 6;
        const Y0 = H - 46, Y1 = stripY + 34;
        const maxF = Math.max(1, ...classes.map(c => c.f));
        const fd = [0, Math.max(4, Math.ceil(maxF * 1.2))];
        const sy = lgScale(fd[0], fd[1], Y0, Y1);
        const ft = lgTicks(fd[0], fd[1], 4).filter(t => Number.isInteger(t));
        const modal = classes.findIndex(c => c.f === maxF);

        let s = `<rect class="lg-paper" x="0" y="0" width="${W}" height="${H}"/>`;
        s += `<g pointer-events="none">${lgGridY(sy, ft, X0, X1)}</g>`;
        s += lgAxisY(sy, X0, ft, v => lgNum(v, 0), lgT('frequency'), Y0, Y1);
        const xt = lgTicks(xd[0], xd[1], W < 420 ? 5 : 8);
        s += lgAxisX(sx, Y0, xt, v => lgNum(v, 0), dataLabColLabelSafe(sim, col), X0, X1);
        // Class boundaries run from the dot strip down to the axis, so a
        // dot's class is the band it sits in.
        classes.forEach((c, i) => {
            const x0 = sx(c.lower), x1 = sx(c.upper);
            s += `<rect class="lg-band${i % 2 ? ' odd' : ''}" x="${x0}" y="${stripTop - 4}" width="${Math.max(0, x1 - x0)}" height="${Y0 - stripTop + 4}" pointer-events="none"/>`;
            s += `<rect class="lg-hbar${i === modal ? ' is-modal' : ''}" x="${x0 + 1}" y="${sy(c.f)}" width="${Math.max(0, x1 - x0 - 2)}" height="${Y0 - sy(c.f)}" pointer-events="none"/>`;
            if (c.f > 0) s += `<text class="lg-hbar-val" x="${(x0 + x1) / 2}" y="${sy(c.f) - 6}" text-anchor="middle">${c.f}</text>`;
            s += `<line class="lg-boundary" x1="${x0}" y1="${stripTop - 4}" x2="${x0}" y2="${Y0}" pointer-events="none"/>`;
        });
        if (classes.length) s += `<line class="lg-boundary" x1="${sx(classes[k - 1].upper)}" y1="${stripTop - 4}" x2="${sx(classes[k - 1].upper)}" y2="${Y0}" pointer-events="none"/>`;
        if (modal >= 0) {
            const c = classes[modal];
            s += lgPill((sx(c.lower) + sx(c.upper)) / 2, Y1 - 14, `${lgT('modalClass')} ${lgNum(c.lower, 1)}–${lgNum(c.upper, 1)}`, 'mode', 'middle');
        }
        s += `<text class="lg-sorted-label" x="${X0}" y="16">${lgEsc(lgT('observations'))} (n = ${n})</text>`;
        rows.forEach((rw, i) => {
            const py = stripTop + r + 2 + (levels[i] % rowsUsed) * rowH;
            const label = `${lgT('point')} ${i + 1}: ${lgNum(rw.value, 1)}. ${lgT('keys')}`;
            s += `<g class="lg-handle lg-obs${lgState.drag && lgState.drag.i === i ? ' is-dragging' : ''}" data-lg-i="${i}" tabindex="0" role="button" aria-label="${lgEsc(label)}" transform="translate(${pxs[i]},${py})">
                <circle class="lg-hit" r="16"/><circle class="lg-dot" r="${r}"/></g>`;
        });
        return {
            svg: s,
            geom: { xd },
            dragTo(i, p) { return { value: lgSnap(sx.invert(p.x), col) }; },
            key(i, kk, row) {
                if (kk === 'ArrowRight' || kk === 'ArrowUp') return { value: lgSnap(row.value + (col.step || 1), col) };
                if (kk === 'ArrowLeft' || kk === 'ArrowDown') return { value: lgSnap(row.value - (col.step || 1), col) };
                return null;
            }
        };
    }
};

// ── 5. Data presentation: drag a bar, the pie follows ──────────
const LG_BARPIE = {
    hint: 'hintBars',
    draw(sim, rows, result, W, H, locked) {
        const col = sim.dataLab.columns.find(c => c.id === 'value');
        const total = rows.reduce((t, r) => t + r.value, 0);
        const narrow = W < 560;
        const pr = narrow ? Math.min(66, W * 0.17) : Math.min(W * 0.17, H * 0.34);
        const pieBox = { cx: W - pr - (narrow ? 10 : W * 0.06), cy: H / 2 - 6, r: pr };
        const left = 46, right = 2 * pr + (narrow ? 26 : W * 0.12), top = 28, bottom = 64;
        const X0 = left, X1 = W - right, Y0 = H - bottom, Y1 = top;
        const maxV = Math.max(10, ...rows.map(r => r.value));
        const yd = locked ? locked.yd : lgDomain(0, maxV * 1.2, { min: 0, floor: 0, target: 5 });
        const sy = lgScale(yd[0], yd[1], Y0, Y1);
        const yt = lgTicks(yd[0], yd[1], 4);
        const slot = (X1 - X0) / rows.length;
        const bw = Math.max(14, Math.min(46, slot * 0.62));

        let s = `<rect class="lg-paper" x="0" y="0" width="${W}" height="${H}"/>`;
        s += `<g pointer-events="none">${lgGridY(sy, yt, X0, X1)}</g>`;
        s += lgAxisY(sy, X0, yt, v => lgNum(v, 0), dataLabColLabelSafe(sim, col), Y0, Y1);
        s += `<line class="lg-axis" x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}"/>`;
        rows.forEach((rw, i) => {
            const color = LG_PALETTE[i % LG_PALETTE.length];
            const cxm = X0 + slot * (i + 0.5), yv = sy(rw.value);
            const label = `${rw.category}: ${lgNum(rw.value, 0)}. ${lgT('keys')}`;
            s += `<rect class="lg-cbar" x="${cxm - bw / 2}" y="${yv}" width="${bw}" height="${Math.max(0, Y0 - yv)}" rx="3" fill="${color}" pointer-events="none"/>`;
            s += `<g class="lg-handle lg-bartop${lgState.drag && lgState.drag.i === i ? ' is-dragging' : ''}" data-lg-i="${i}" data-lg-col="value" tabindex="0" role="button" aria-label="${lgEsc(label)}" transform="translate(${cxm},${yv})">
                <rect class="lg-hit" x="${-Math.max(20, bw / 2 + 4)}" y="-22" width="${Math.max(40, bw + 8)}" height="${Math.max(44, Y0 - yv + 22)}"/><rect class="lg-grip" x="${-bw / 2}" y="-3" width="${bw}" height="6" rx="3"/>
                <text class="lg-bar-val" y="-8" text-anchor="middle">${lgEsc(lgNum(rw.value, 0))}</text></g>`;
            s += lgCatLabel(cxm, Y0 + 16, rw.category, slot);
        });
        // Pie from the same rows: angle = value / total × 360°.
        let a = 0;
        s += `<g class="lg-pie" pointer-events="none">`;
        rows.forEach((rw, i) => {
            const share = total > 0 ? rw.value / total : 0;
            const a1 = a + share * Math.PI * 2;
            if (share > 0) s += `<path class="lg-slice" d="${lgArc(pieBox.cx, pieBox.cy, pieBox.r, a, a1)}" fill="${LG_PALETTE[i % LG_PALETTE.length]}"/>`;
            if (share >= 0.06) {
                const mid = (a + a1) / 2, rr = pieBox.r * 0.66;
                s += `<text class="lg-slice-text" x="${pieBox.cx + rr * Math.sin(mid)}" y="${pieBox.cy - rr * Math.cos(mid) + 4}" text-anchor="middle">${Math.round(share * 100)}%</text>`;
            }
            a = a1;
        });
        s += `<text class="lg-gauge-title" x="${pieBox.cx}" y="${pieBox.cy + pieBox.r + 20}" text-anchor="middle">${lgEsc(lgT('total'))} = ${lgEsc(lgNum(total, 0))} = 360°</text></g>`;
        return {
            svg: s,
            geom: { yd },
            dragTo(i, p) { return { value: lgSnap(Math.max(0, sy.invert(p.y)), col) }; },
            key(i, k, row) {
                if (k === 'ArrowUp' || k === 'ArrowRight') return { value: lgSnap(row.value + (col.step || 1), col) };
                if (k === 'ArrowDown' || k === 'ArrowLeft') return { value: lgSnap(Math.max(0, row.value - (col.step || 1)), col) };
                return null;
            }
        };
    }
};

// ── 6. Dispersion: bars you can stretch about the mean ─────────
// A simulator, not a Data Lab: the graph drives the sim's one control
// (Spread Factor) and every number comes from the sim's own compute().
const LG_SPREAD = {
    hint: 'hintSpread',
    control: 'spread',
    draw(sim, rows, result, W, H, locked, prev) {
        const tr = result.traces || [];
        const vals = (tr[0] && tr[0].y || []).map(Number);
        const labels = (tr[0] && tr[0].x) || vals.map((_, i) => `X${i + 1}`);
        if (!vals.length) throw new Error('no data');
        const line = k => (tr[k] && tr[k].y ? Number(tr[k].y[0]) : NaN);
        const mean = line(1), q1 = line(2), q3 = line(3);
        const m = result.metrics || {};
        const ctl = (sim.controls || []).find(c => c.id === 'spread') || { min: 1, max: 10, step: 1, value: 4 };
        const s0 = typeof simEngineState !== 'undefined' && isFinite(simEngineState.spread) ? simEngineState.spread : ctl.value;
        const narrow = W < 460;
        const left = 46, top = narrow ? 64 : 46, bottom = 40, right = narrow ? 64 : 150;
        const X0 = left, X1 = W - right, Y0 = H - bottom, Y1 = top;
        // A dot plot, not bars, so the axis can stay fixed on the band the
        // data can reach (spread 1 to 10 keeps every value in 30 to 75).
        const yd = [25, 85];
        const sy = lgScale(yd[0], yd[1], Y0, Y1);
        const yt = lgTicks(yd[0], yd[1], 5);
        const slot = (X1 - X0) / vals.length;
        const r = narrow ? 8 : 10;
        let maxI = 0, minI = 0;
        vals.forEach((v, i) => { if (v > vals[maxI]) maxI = i; if (v < vals[minI]) minI = i; });
        const prevVals = prev && prev.traces && prev.traces[0] && prev.traces[0].y ? prev.traces[0].y.map(Number) : null;

        let s = `<rect class="lg-paper" x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/>`;
        s += `<g pointer-events="none">${lgGridY(sy, yt, X0, X1)}</g>`;
        // Q1 to Q3 band: QD is half of it.
        if (isFinite(q1) && isFinite(q3)) s += `<rect class="lg-qband" x="${X0}" y="${sy(q3)}" width="${X1 - X0}" height="${Math.max(0, sy(q1) - sy(q3))}" pointer-events="none"/>`;
        s += lgAxisY(sy, X0, yt, v => lgNum(v, 0), lgT('value'), Y0, Y1);
        s += `<line class="lg-axis" x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}"/>`;
        const ym = sy(mean);
        vals.forEach((v, i) => {
            const cx = X0 + slot * (i + 0.5), yv = sy(v);
            if (prevVals && isFinite(prevVals[i]) && Math.abs(prevVals[i] - v) > 1e-9) {
                s += `<circle class="lg-ghostdot" cx="${cx}" cy="${sy(prevVals[i])}" r="${r}" pointer-events="none"/>`;
            }
            // The deviation (x − x̄) every SD is built from, as a stem.
            const up = v >= mean;
            s += `<line class="lg-dev ${up ? 'up' : 'down'}" x1="${cx}" y1="${ym}" x2="${cx}" y2="${yv}" pointer-events="none"/>`;
            s += `<circle class="lg-spreaddot ${up ? 'up' : 'down'}" cx="${cx}" cy="${yv}" r="${r}" pointer-events="none"/>`;
            const gap = (i === maxI || i === minI) ? 10 : 6;
            s += `<text class="lg-dev-val ${up ? 'up' : 'down'}" x="${cx}" y="${up ? yv - r - gap : yv + r + gap + 8}" text-anchor="middle" pointer-events="none">${lgEsc(lgSigned(v - mean, 1))}</text>`;
            s += `<text class="lg-cat" x="${cx}" y="${Y0 + 16}" text-anchor="middle">${lgEsc(labels[i])}</text>`;
            if (i === maxI || i === minI) {
                const label = `${labels[i]}: ${lgNum(v, 1)}. ${lgT('spread')} ${s0}. ${lgT('spreadKeys')}`;
                s += `<g class="lg-handle lg-bartop spread${lgState.drag && lgState.drag.i === i ? ' is-dragging' : ''}" data-lg-i="${i}" tabindex="0" role="slider" aria-valuemin="${ctl.min}" aria-valuemax="${ctl.max}" aria-valuenow="${s0}" aria-label="${lgEsc(label)}" transform="translate(${cx},${yv})">
                    <rect class="lg-hit" x="-24" y="-24" width="48" height="48"/><circle class="lg-ring" r="${r + 5}"/></g>`;
            }
        });
        // Mean line with its label.
        s += `<line class="lg-meanline" x1="${X0}" y1="${ym}" x2="${X1}" y2="${ym}" pointer-events="none"/>`;
        s += lgPill(X0 + 6, ym - 16, `${lgT('mean')} x̄ = ${lgNum(mean, 1)}`, 'mean', 'start');
        // Range bracket and QD bracket on the right margin.
        const bx = X1 + 14, qx = X1 + (narrow ? 42 : 70);
        const yMax = sy(vals[maxI]), yMin = sy(vals[minI]);
        s += `<g class="lg-range" pointer-events="none"><line x1="${bx}" y1="${yMax}" x2="${bx}" y2="${yMin}"/><line x1="${bx - 5}" y1="${yMax}" x2="${bx + 5}" y2="${yMax}"/><line x1="${bx - 5}" y1="${yMin}" x2="${bx + 5}" y2="${yMin}"/>`;
        if (!narrow) s += `<text x="${bx + 6}" y="${(yMax + yMin) / 2 - 4}">${lgEsc(lgT('range'))}</text><text class="lg-num" x="${bx + 6}" y="${(yMax + yMin) / 2 + 12}">${lgEsc(lgNum(m.range, 1))}</text>`;
        s += `</g>`;
        if (isFinite(q1) && isFinite(q3)) {
            s += `<g class="lg-qd" pointer-events="none"><line x1="${qx}" y1="${sy(q3)}" x2="${qx}" y2="${sy(q1)}"/><line x1="${qx - 5}" y1="${sy(q3)}" x2="${qx + 5}" y2="${sy(q3)}"/><line x1="${qx - 5}" y1="${sy(q1)}" x2="${qx + 5}" y2="${sy(q1)}"/>`;
            s += `<text x="${qx}" y="${sy(q3) - 6}" text-anchor="middle">Q3</text><text x="${qx}" y="${sy(q1) + 16}" text-anchor="middle">Q1</text>`;
            if (!narrow) s += `<text x="${qx + 7}" y="${(sy(q1) + sy(q3)) / 2 - 2}">${lgEsc(lgT('qd'))}</text><text class="lg-num" x="${qx + 7}" y="${(sy(q1) + sy(q3)) / 2 + 13}">${lgEsc(lgNum(m.qd, 1))}</text>`;
            s += `</g>`;
        }
        // Headline pills: the measures built from every value.
        const cvHot = m.cv > 20 ? 'cv hot' : 'cv';
        if (narrow) {
            // Two short rows on a phone; the brackets match the pill colours.
            s += lgPill(8, 16, `${lgT('sd')} = ${lgNum(m.sd, 2)}`, 'sd', 'start');
            s += lgPill(W - 8, 16, `${lgT('cv')} = ${lgNum(m.cv, 1)}%`, cvHot, 'end');
            s += lgPill(8, 42, `${lgT('range')} = ${lgNum(m.range, 1)}`, 'range', 'start');
            s += lgPill(W - 8, 42, `${lgT('qd')} = ${lgNum(m.qd, 1)}`, 'qdp', 'end');
        } else {
            s += lgPill(X0, 20, `${lgT('sd')} = ${lgNum(m.sd, 2)}`, 'sd', 'start');
            s += lgPill(X0 + 190, 20, `${lgT('cv')} = ${lgNum(m.cv, 1)}%`, cvHot, 'start');
            s += lgPill(W - 8, 20, `${lgT('spread')} ${s0}`, 'spreadv', 'end');
        }

        const toSpread = v => Math.round(Math.min(ctl.max, Math.max(ctl.min, v)) / (ctl.step || 1)) * (ctl.step || 1);
        return {
            svg: s,
            geom: { yd },
            dragTo(i, p) {
                const dev = vals[i] - mean;
                if (!isFinite(dev) || Math.abs(dev) < 1e-9 || !(s0 > 0)) return null;
                const target = Math.min(yd[1], Math.max(yd[0], sy.invert(p.y)));
                return { spread: toSpread((target - mean) / (dev / s0)) };
            },
            key(i, k) {
                const st = ctl.step || 1;
                if (k === 'ArrowUp' || k === 'ArrowRight') return { spread: toSpread(s0 + st) };
                if (k === 'ArrowDown' || k === 'ArrowLeft') return { spread: toSpread(s0 - st) };
                if (k === 'Home') return { spread: ctl.min };
                if (k === 'End') return { spread: ctl.max };
                return null;
            }
        };
    }
};

// ── 8. Price ceiling and floor: drag the government's price line ─
// A simulator with two controls: the dashed line is 'ctrl', the demand
// curve's grip is 'demandShift'. Every number comes from compute().
const LG_CEILING = {
    hint: 'hintCeil',
    control: 'ctrl',
    draw(sim, rows, result, W, H, locked, prev) {
        const tr = result.traces || [];
        if (!tr[0] || !tr[2] || !tr[5]) throw new Error('no data');
        const a = Number(tr[0].y[0]);                 // demand intercept: P = a − Q
        const c = Number(tr[1].y[0]);                 // supply intercept: P = c + Q
        const ctrl = Number(tr[2].y[0]);
        const Qe = Number(tr[5].x[0]), Pe = Number(tr[5].y[0]);
        const m = result.metrics || {};
        const qd = Math.max(a - ctrl, 0), qs = Math.max(ctrl - c, 0);
        const isCeiling = !!m.isCeiling;
        const gap = Math.max(Number(m.gap) || 0, 0);
        const ctlP = (sim.controls || []).find(k => k.id === 'ctrl') || { min: 20, max: 100, step: 5 };
        const ctlD = (sim.controls || []).find(k => k.id === 'demandShift') || { min: -20, max: 20, step: 5 };
        const shift = typeof simEngineState !== 'undefined' && isFinite(simEngineState.demandShift) ? simEngineState.demandShift : a - 100;
        const narrow = W < 460;
        const left = 52, top = narrow ? 66 : 44, bottom = 44, right = narrow ? 14 : 24;
        const X0 = left, X1 = W - right, Y0 = H - bottom, Y1 = top;
        const sx = lgScale(0, 100, X0, X1), sy = lgScale(0, 120, Y0, Y1);
        const t = lgTicks(0, 100, narrow ? 4 : 5), ty = lgTicks(0, 120, 6);
        const clipQ = q => Math.min(100, Math.max(0, q));
        let s = `<rect class="lg-paper" x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/>`;
        s += `<g pointer-events="none">${lgGridY(sy, ty, X0, X1)}${lgGridX(sx, t, Y0, Y1)}</g>`;
        s += lgAxisY(sy, X0, ty, v => lgNum(v, 0), lgT('price'), Y0, Y1);
        s += lgAxisX(sx, Y0, t, v => lgNum(v, 0), '', X0, X1);
        s += `<text class="lg-axis-title" x="${X1}" y="${Y0 + 36}" text-anchor="end">${lgEsc(lgT('qty'))}</text>`;
        // Where the market would settle on its own.
        s += `<g pointer-events="none"><line class="lg-guide" x1="${X0}" y1="${sy(Pe)}" x2="${sx(Qe)}" y2="${sy(Pe)}"/><line class="lg-guide" x1="${sx(Qe)}" y1="${sy(Pe)}" x2="${sx(Qe)}" y2="${Y0}"/></g>`;
        // Ghost of the previous control line.
        const pc = prev && prev.traces && prev.traces[2] ? Number(prev.traces[2].y[0]) : NaN;
        if (isFinite(pc) && Math.abs(pc - ctrl) > 1e-9) s += `<line class="lg-ctrl-ghost" x1="${X0}" y1="${sy(pc)}" x2="${X1}" y2="${sy(pc)}" pointer-events="none"/>`;
        // Supply, then demand (with its grip).
        const qTop = Math.min(100, 120 - c);
        s += `<line class="lg-supply" x1="${sx(0)}" y1="${sy(c)}" x2="${sx(qTop)}" y2="${sy(c + qTop)}" pointer-events="none"/>`;
        s += `<text class="lg-curve-lab supply" x="${sx(qTop) - 12}" y="${sy(c + qTop) + 6}" text-anchor="end">S</text>`;
        const dEnd = clipQ(a);
        s += `<line class="lg-demand" x1="${sx(0)}" y1="${sy(a)}" x2="${sx(dEnd)}" y2="${sy(a - dEnd)}" pointer-events="none"/>`;
        s += `<text class="lg-curve-lab demand" x="${sx(dEnd) - 12}" y="${sy(a - dEnd) - 4}" text-anchor="end">D</text>`;
        // Gap between Qs and Qd on the control line.
        const lo = Math.min(qd, qs), hi = Math.max(qd, qs);
        const yc = sy(ctrl);
        if (gap > 0.5) {
            s += `<g class="lg-gap ${isCeiling ? 'short' : 'surp'}" pointer-events="none"><line x1="${sx(lo)}" y1="${yc}" x2="${sx(clipQ(hi))}" y2="${yc}"/>`;
            s += `<line x1="${sx(lo)}" y1="${yc - 7}" x2="${sx(lo)}" y2="${yc + 7}"/><line x1="${sx(clipQ(hi))}" y1="${yc - 7}" x2="${sx(clipQ(hi))}" y2="${yc + 7}"/>`;
            s += `<text x="${(sx(lo) + sx(clipQ(hi))) / 2}" y="${isCeiling ? yc + 22 : yc - 12}" text-anchor="middle">${lgEsc(`${lgT(isCeiling ? 'shortage' : 'surplus')} ${lgNum(gap, 0)}`)}</text></g>`;
            s += `<circle class="lg-qdot demand" cx="${sx(clipQ(qd))}" cy="${yc}" r="5" pointer-events="none"/><circle class="lg-qdot supply" cx="${sx(clipQ(qs))}" cy="${yc}" r="5" pointer-events="none"/>`;
            // Under a ceiling only Qs is sold; buyers would pay up to D(Qs) for it.
            if (isCeiling && qs > 0) {
                const bp = a - qs;
                s += `<g class="lg-black" pointer-events="none"><line x1="${sx(qs)}" y1="${yc}" x2="${sx(qs)}" y2="${sy(bp)}"/><circle cx="${sx(qs)}" cy="${sy(bp)}" r="5"/>`;
                s += `<text x="${sx(qs) + 8}" y="${sy(bp) - 6}">${lgEsc(`${lgT('blackMkt')} ₹${lgNum(bp, 0)}`)}</text></g>`;
            }
            if (!isCeiling && !narrow) s += `<text class="lg-gov-note" x="${(sx(lo) + sx(clipQ(hi))) / 2}" y="${yc - 28}" text-anchor="middle" pointer-events="none">${lgEsc(lgT('govBuys'))}</text>`;
        }
        s += `<circle class="lg-eqdot" cx="${sx(Qe)}" cy="${sy(Pe)}" r="6" pointer-events="none"/><text class="lg-eqlab" x="${sx(Qe)}" y="${sy(Pe) - 12}" text-anchor="middle" pointer-events="none">E</text>`;
        // The government's price line, with a grip on the right.
        const kind = Math.abs(ctrl - Pe) < 1e-9 ? 'atEq' : (isCeiling ? 'ceiling' : 'floor');
        s += `<line class="lg-ctrl ${kind}" x1="${X0}" y1="${yc}" x2="${X1}" y2="${yc}" pointer-events="none"/>`;
        const gx = X1 - 22;
        s += `<g class="lg-handle lg-ctrl-grip${lgState.drag && lgState.drag.i === 0 ? ' is-dragging' : ''}" data-lg-i="0" tabindex="0" role="slider" aria-valuemin="${ctlP.min}" aria-valuemax="${ctlP.max}" aria-valuenow="${ctrl}" aria-label="${lgEsc(`${lgT(kind)} ₹${lgNum(ctrl, 0)}. ${lgT('ceilKeys')}`)}" transform="translate(${gx},${yc})">
            <rect class="lg-hit" x="-${X1 - X0 - 22}" y="-18" width="${X1 - X0}" height="36"/><circle class="lg-grip-dot" r="11"/><path class="lg-grip-arrow" d="M0 -7 L4 -2 L-4 -2 Z M0 7 L4 2 L-4 2 Z"/></g>`;
        // Demand grip at Q = 15 on the demand curve.
        const dq = 15;
        s += `<g class="lg-handle lg-demand-grip${lgState.drag && lgState.drag.i === 1 ? ' is-dragging' : ''}" data-lg-i="1" tabindex="0" role="slider" aria-valuemin="${ctlD.min}" aria-valuemax="${ctlD.max}" aria-valuenow="${shift}" aria-label="${lgEsc(`${lgT('demandHandle')}. ${lgT('ceilKeys')}`)}" transform="translate(${sx(dq)},${sy(a - dq)})">
            <rect class="lg-hit" x="-22" y="-22" width="44" height="44"/><circle class="lg-grip-dot demand" r="9"/></g>`;
        // Headline pills.
        const pType = `${lgT(kind)} ₹${lgNum(ctrl, 0)}`;
        const pGap = gap > 0.5 ? `${lgT(isCeiling ? 'shortage' : 'surplus')} = ${lgNum(gap, 0)} ${lgT('units')}` : lgT('noGap');
        const pEq = `${lgT('eqm')} ₹${lgNum(Pe, 0)}, ${lgNum(Qe, 0)} ${lgT('units')}`;
        if (narrow) {
            s += lgPill(8, 16, pType, `ctl ${kind}`, 'start');
            s += lgPill(W - 8, 16, pGap, gap > 0.5 ? (isCeiling ? 'short' : 'surp') : 'clear', 'end');
            s += lgPill(8, 42, pEq, 'eq', 'start');
        } else {
            s += lgPill(X0, 20, pType, `ctl ${kind}`, 'start');
            s += lgPill(X0 + 170, 20, pGap, gap > 0.5 ? (isCeiling ? 'short' : 'surp') : 'clear', 'start');
            s += lgPill(W - 8, 20, pEq, 'eq', 'end');
        }
        const snap = (v, k) => Math.round(Math.min(k.max, Math.max(k.min, v)) / (k.step || 1)) * (k.step || 1);
        return {
            svg: s,
            geom: {},
            dragTo(i, p) {
                const P = sy.invert(p.y);
                if (!isFinite(P)) return null;
                if (i === 0) return { ctrl: snap(P, ctlP) };
                // Keep the grip on the curve: new a = P + 15.
                return { demandShift: snap(P + dq - 100, ctlD) };
            },
            key(i, k) {
                const ctl = i === 0 ? ctlP : ctlD, id = i === 0 ? 'ctrl' : 'demandShift', v = i === 0 ? ctrl : shift;
                const st = ctl.step || 1;
                if (k === 'ArrowUp' || k === 'ArrowRight') return { [id]: snap(v + st, ctl) };
                if (k === 'ArrowDown' || k === 'ArrowLeft') return { [id]: snap(v - st, ctl) };
                if (k === 'Home') return { [id]: ctl.min };
                if (k === 'End') return { [id]: ctl.max };
                return null;
            }
        };
    }
};

// Forms of market (Cournot, identical product). P(N) = (100 + N·MC)/(N + 1).
// Drag the blue point along the price curve to change N, or the green MC
// line up and down. The bracket shows how far price sits above cost.
const LG_MARKETS = {
    hint: 'hintMkt',
    control: 'n',
    draw(sim, rows, result, W, H, locked, prev) {
        const tr = result.traces || [];
        if (!tr[0] || !tr[2]) throw new Error('no data');
        const m = result.metrics || {};
        const N = Number(m.N), P = Number(m.P), Q = Number(m.Q);
        const mc = Number(tr[2].y[0]);
        if (!isFinite(N) || !isFinite(P) || !isFinite(mc)) throw new Error('no data');
        const ctlN = (sim.controls || []).find(k => k.id === 'n') || { min: 1, max: 30, step: 1 };
        const ctlM = (sim.controls || []).find(k => k.id === 'mc') || { min: 10, max: 60, step: 5 };
        const nMax = ctlN.max;
        const priceAt = n => (100 + n * mc) / (n + 1);
        const narrow = W < 460;
        const left = 52, top = narrow ? 92 : 70, bottom = 44, right = narrow ? 14 : 24;
        const X0 = left, X1 = W - right, Y0 = H - bottom, Y1 = top;
        const sx = lgScale(0, nMax, X0, X1), sy = lgScale(0, 100, Y0, Y1);
        const tx = [1, 5, 10, 15, 20, 25, 30].filter(v => v <= nMax && (!narrow || v % 10 === 0 || v === 1 || v === 5));
        const ty = lgTicks(0, 100, 5);
        let s = `<rect class="lg-paper" x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/>`;
        // Market forms as bands along the firms axis.
        const bands = [[0, 1.5, 'mono'], [1.5, 10.5, 'oligo'], [10.5, nMax, 'many']];
        bands.forEach(([a, b, k]) => {
            s += `<rect class="lg-band ${k}${(k === 'mono' && N === 1) || (k === 'oligo' && N > 1 && N <= 10) || (k === 'many' && N > 10) ? ' on' : ''}" x="${sx(a)}" y="${Y1}" width="${sx(b) - sx(a)}" height="${Y0 - Y1}" pointer-events="none"/>`;
        });
        s += `<g pointer-events="none">${lgGridY(sy, ty, X0, X1)}</g>`;
        // The monopoly band is one firm wide, so on a phone the pill names it instead.
        if (!narrow) s += `<text class="lg-band-lab" x="${X0 + 2}" y="${Y1 - 6}" pointer-events="none">${lgEsc(lgT('mono'))}</text>`;
        s += `<text class="lg-band-lab" x="${narrow ? sx(1.5) + 2 : (sx(1.5) + sx(10.5)) / 2}" y="${Y1 - 6}" text-anchor="${narrow ? 'start' : 'middle'}" pointer-events="none">${lgEsc(lgT('oligo'))}</text>`;
        s += `<text class="lg-band-lab" x="${X1}" y="${Y1 - 6}" text-anchor="end" pointer-events="none">${lgEsc(lgT(narrow ? 'many' : 'manyLong'))}</text>`;
        s += lgAxisY(sy, X0, ty, v => lgNum(v, 0), lgT('price'), Y0, Y1);
        s += lgAxisX(sx, Y0, tx, v => lgNum(v, 0), '', X0, X1);
        s += `<text class="lg-axis-title" x="${X1}" y="${Y0 + 36}" text-anchor="end">${lgEsc(lgT('firms'))}</text>`;
        // Ghost of the previous point.
        const pm = prev && prev.metrics;
        if (pm && isFinite(pm.N) && isFinite(pm.P) && (pm.N !== N || Math.abs(pm.P - P) > 1e-9)) s += `<circle class="lg-ghost-dot" cx="${sx(pm.N)}" cy="${sy(pm.P)}" r="7" pointer-events="none"/>`;
        // MC line and the price curve.
        const ym = sy(mc);
        s += `<line class="lg-mc" x1="${X0}" y1="${ym}" x2="${X1}" y2="${ym}" pointer-events="none"/>`;
        const pts = [];
        for (let n = 1; n <= nMax; n += 0.25) pts.push(`${sx(n).toFixed(1)},${sy(priceAt(n)).toFixed(1)}`);
        s += `<polyline class="lg-pcurve" points="${pts.join(' ')}" pointer-events="none"/>`;
        s += `<text class="lg-curve-lab mc" x="${X1 - 30}" y="${ym + 18}" text-anchor="end" pointer-events="none">${lgEsc(lgT('mcLine'))} ₹${lgNum(mc, 0)}</text>`;
        // How far price sits above cost.
        const gap = P - mc, xp = sx(N), yp = sy(P);
        if (gap > 0.5) {
            const labRight = xp < (X0 + X1) / 2;
            const roomy = yp - ym < -36;
            s += `<g class="lg-markup" pointer-events="none"><line x1="${xp}" y1="${yp}" x2="${xp}" y2="${ym}"/><line x1="${xp - 6}" y1="${ym}" x2="${xp + 6}" y2="${ym}"/>`;
            if (roomy) s += `<text x="${labRight ? xp + 14 : xp - 14}" y="${(yp + ym) / 2 + 5}" text-anchor="${labRight ? 'start' : 'end'}">${lgEsc(`₹${lgNum(gap, gap < 10 ? 1 : 0)}`)}</text>`;
            s += '</g>';
        }
        // Firms grip on the curve, MC grip at the right end.
        s += `<g class="lg-handle lg-firm-grip${lgState.drag && lgState.drag.i === 0 ? ' is-dragging' : ''}" data-lg-i="0" tabindex="0" role="slider" aria-valuemin="${ctlN.min}" aria-valuemax="${ctlN.max}" aria-valuenow="${N}" aria-label="${lgEsc(`${lgT('firmHandle')}: ${N}. ${lgT('mktKeys')}`)}" transform="translate(${xp},${yp})">
            <rect class="lg-hit" x="-22" y="-22" width="44" height="44"/><circle class="lg-grip-dot firm" r="10"/></g>`;
        // Keep the cost grip clear of the firms point when that point nears the right edge.
        const mgx = N > nMax - 6 ? sx(6) : X1 - 14;
        s += `<g class="lg-handle lg-mc-grip${lgState.drag && lgState.drag.i === 1 ? ' is-dragging' : ''}" data-lg-i="1" tabindex="0" role="slider" aria-valuemin="${ctlM.min}" aria-valuemax="${ctlM.max}" aria-valuenow="${mc}" aria-label="${lgEsc(`${lgT('mcHandle')} ₹${lgNum(mc, 0)}. ${lgT('mcKeys')}`)}" transform="translate(${mgx},${ym})">
            <rect class="lg-hit" x="-26" y="-18" width="40" height="36"/><circle class="lg-grip-dot mc" r="10"/><path class="lg-grip-arrow" d="M0 -6 L4 -1 L-4 -1 Z M0 6 L4 1 L-4 1 Z"/></g>`;
        // Headline pills.
        const kind = N === 1 ? 'mono' : N <= 10 ? 'oligo' : 'many';
        const pForm = `${lgT(kind)}: ${N} ${lgT(N === 1 ? 'firm1' : 'firmN')}`;
        const pPrice = `${lgT('priceQty')} ₹${lgNum(P, P % 1 ? 1 : 0)}, ${lgT('qtyWord')} ${lgNum(Q, Q % 1 ? 1 : 0)}`;
        const pGap = `${lgT('markup')} ₹${lgNum(gap, gap < 10 && gap % 1 ? 1 : 0)}`;
        if (narrow) {
            s += lgPill(8, 16, pForm, `mkt ${kind}`, 'start');
            s += lgPill(W - 8, 16, pGap, 'markup', 'end');
            s += lgPill(8, 42, pPrice, 'eq', 'start');
        } else {
            s += lgPill(X0, 20, pForm, `mkt ${kind}`, 'start');
            s += lgPill(X0 + (W > 640 ? 230 : 190), 20, pPrice, 'eq', 'start');
            s += lgPill(W - 8, 20, pGap, 'markup', 'end');
        }
        const snap = (v, k) => Math.round(Math.min(k.max, Math.max(k.min, v)) / (k.step || 1)) * (k.step || 1);
        return {
            svg: s,
            geom: {},
            dragTo(i, p) {
                if (i === 0) { const n = sx.invert(p.x); return isFinite(n) ? { n: snap(n, ctlN) } : null; }
                const v = sy.invert(p.y);
                return isFinite(v) ? { mc: snap(v, ctlM) } : null;
            },
            key(i, k) {
                const ctl = i === 0 ? ctlN : ctlM, id = i === 0 ? 'n' : 'mc', v = i === 0 ? N : mc;
                const st = ctl.step || 1;
                const up = i === 0 ? (k === 'ArrowRight' || k === 'ArrowUp') : (k === 'ArrowUp' || k === 'ArrowRight');
                const down = i === 0 ? (k === 'ArrowLeft' || k === 'ArrowDown') : (k === 'ArrowDown' || k === 'ArrowLeft');
                if (up) return { [id]: snap(v + st, ctl) };
                if (down) return { [id]: snap(v - st, ctl) };
                if (k === 'Home') return { [id]: ctl.min };
                if (k === 'End') return { [id]: ctl.max };
                return null;
            }
        };
    }
};

const LIVE_GRAPHS = {
    'stats-correlation': LG_SCATTER,
    'stats-central-tendency': LG_DOTLINE,
    'stats-index-numbers': LG_PRICEBARS,
    'stats-data-organisation': LG_HISTO,
    'stats-data-presentation': LG_BARPIE,
    'stats-dispersion': LG_SPREAD,
    'micro-price-controls': LG_CEILING,
    'micro-market-structures': LG_MARKETS
};

function dataLabColLabelSafe(sim, c) {
    return typeof dataLabColLabel === 'function' ? dataLabColLabel(sim, c) : c.label;
}
function liveGraphAvailable(sim) {
    const spec = sim && LIVE_GRAPHS[sim.id];
    if (!spec) return false;
    return spec.control ? sim.mode === 'simulator' : sim.mode === 'datalab';
}
// Redraw everything the way this lab's own engine does it.
function lgRefresh(sim, full, redrawOnly) {
    const spec = LIVE_GRAPHS[sim.id];
    if (spec && spec.control) {
        // After a drag only the graph is redrawn, so the readings keep
        // their "what changed" row and the graph keeps its "before" bars.
        const overlay = typeof document !== 'undefined' ? document.getElementById('sim-dom-overlay') : null;
        if (redrawOnly && lgState.last && overlay) renderLiveGraph(sim, overlay, lgState.last.rows, lgState.last.result, lgState.last.prev);
        else if (typeof renderSimChart === 'function') renderSimChart(sim);
    }
    else if (typeof recomputeDataLab === 'function') recomputeDataLab(sim, full);
}
function liveGraphClassic() {
    try { return typeof localStorage !== 'undefined' && localStorage.getItem('econsim-classic-chart') === '1'; } catch { return false; }
}
function liveGraphSetClassic(on) {
    try { localStorage.setItem('econsim-classic-chart', on ? '1' : '0'); } catch { /* private mode */ }
}

// The switch above the Data Lab table (only for sims with a live graph).
function liveGraphSwitchHTML(sim) {
    if (!liveGraphAvailable(sim)) return '';
    const classic = liveGraphClassic();
    return `<div class="lg-switch" role="group" aria-label="${lgEsc(lgT('switchHint'))}">
        <button type="button" class="lg-switch-btn" data-lg-view="live" aria-pressed="${classic ? 'false' : 'true'}">${lgEsc(lgT('liveOn'))}</button>
        <button type="button" class="lg-switch-btn" data-lg-view="classic" aria-pressed="${classic ? 'true' : 'false'}">${lgEsc(lgT('classicOn'))}</button></div>`;
}
function liveGraphWireSwitch(sim, container) {
    container.querySelectorAll('.lg-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const classic = btn.getAttribute('data-lg-view') === 'classic';
            liveGraphSetClassic(classic);
            container.querySelectorAll('.lg-switch-btn').forEach(b => b.setAttribute('aria-pressed', String((b.getAttribute('data-lg-view') === 'classic') === classic)));
            lgRefresh(sim, true);
        });
    });
}

function lgSize(overlay) {
    const w = Math.round(overlay.clientWidth || 0), h = Math.round(overlay.clientHeight || 0);
    const W = w > 200 ? w : 640;
    const H = Math.max(340, h > 200 ? h - 34 : 400);
    return { W, H };
}

// Draws the live graph into #sim-dom-overlay. Returns false when the sim
// has none (or Classic chart is on), so the engine draws Plotly instead.
function renderLiveGraph(sim, overlay, rows, result, prev) {
    if (!overlay) return false;
    const spec = sim && LIVE_GRAPHS[sim.id];
    let shell = overlay.querySelector ? overlay.querySelector(':scope > .lg-shell') : null;
    if (!spec || !liveGraphAvailable(sim) || liveGraphClassic() || (!spec.control && (!rows || !rows.length))) {
        if (shell) shell.remove();
        lgState.simId = null;
        return false;
    }
    if (!shell || shell.getAttribute('data-sim') !== sim.id) {
        if (typeof Plotly !== 'undefined' && overlay.classList.contains('js-plotly-plot')) { try { Plotly.purge(overlay); } catch { /* ignore */ } }
        overlay.innerHTML = `<div class="lg-shell" data-sim="${lgEsc(sim.id)}"><svg class="lg-svg" xmlns="http://www.w3.org/2000/svg" role="group"></svg><p class="lg-hint" aria-hidden="true"></p></div>`;
        shell = overlay.querySelector('.lg-shell');
        lgWire(sim, shell.querySelector('svg'));
        lgState.drag = null;
    }
    lgState.simId = sim.id;
    const svg = shell.querySelector('svg');
    const { W, H } = lgSize(overlay);
    const locked = lgState.drag ? lgState.geom : null;
    // A redraw replaces every dot; if a dot had keyboard focus, give it back.
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    const hadFocus = active && svg.contains(active) && active.getAttribute ? { i: active.getAttribute('data-lg-i'), col: active.getAttribute('data-lg-col') } : null;
    // During a drag the "before" picture stays where the drag began.
    const before = (lgState.drag && lgState.drag.before) || prev || null;
    lgState.last = { rows, result, prev: before };
    let out;
    try { out = spec.draw(sim, rows, result || {}, W, H, locked, before); } catch { return false; }
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('aria-label', `${simTitleSafe(sim)}: ${lgT(spec.hint)}`);
    svg.innerHTML = out.svg;
    lgState.geom = out.geom;
    lgState.spec = out;
    lgState.W = W; lgState.H = H;
    const hint = shell.querySelector('.lg-hint');
    if (hint) hint.textContent = `✋ ${lgT(spec.hint)}`;
    if (hadFocus && hadFocus.i !== null) {
        const f = svg.querySelector(`[data-lg-i="${hadFocus.i}"]${hadFocus.col ? `[data-lg-col="${hadFocus.col}"]` : ''}`);
        if (f && typeof f.focus === 'function') f.focus({ preventScroll: true });
    }
    return true;
}
function simTitleSafe(sim) {
    if (typeof hiPath === 'function') { const t = hiPath(sim, 'title'); if (t) return t; }
    return sim.title || '';
}

function lgPoint(svg, e) {
    const vb = (svg.getAttribute('viewBox') || '0 0 0 0').split(/\s+/).map(Number);
    const rect = typeof svg.getBoundingClientRect === 'function' ? svg.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
    if (!(rect.width > 0) || !(rect.height > 0)) return { x: e.clientX, y: e.clientY };
    // viewBox keeps the box's own aspect ratio, so one scale fits both.
    const k = Math.min(rect.width / vb[2], rect.height / vb[3]);
    const ox = (rect.width - vb[2] * k) / 2, oy = (rect.height - vb[3] * k) / 2;
    return { x: (e.clientX - rect.left - ox) / k, y: (e.clientY - rect.top - oy) / k };
}

// Write one row's new values, mirror them into the table's inputs, and
// recompute everything. Returns true when something changed.
function lgApply(sim, i, upd) {
    const spec = LIVE_GRAPHS[sim.id];
    if (spec && spec.control) return lgApplyControl(sim, upd);
    if (!upd || typeof dataLabRows === 'undefined' || !dataLabRows[i]) return false;
    let changed = false;
    Object.keys(upd).forEach(k => {
        const v = upd[k];
        if (!isFinite(v)) return;
        if (Number(dataLabRows[i][k]) !== v) { dataLabRows[i][k] = v; changed = true; }
        const cell = typeof document !== 'undefined' ? document.querySelector(`.datalab-cell[data-row="${i}"][data-col="${k}"]`) : null;
        if (cell && String(cell.value) !== String(v)) cell.value = String(v);
    });
    if (changed && typeof recomputeDataLab === 'function') recomputeDataLab(sim, false);
    return changed;
}

// A simulator's graph moves its control: set the slider and let the
// engine's own input handler recompute, so the readings, the "what
// changed" row and the challenge check all run exactly as for a slider.
function lgApplyControl(sim, upd) {
    if (!upd) return false;
    let changed = false;
    Object.keys(upd).forEach(id => {
        const v = upd[id];
        if (!isFinite(v) || typeof simEngineState === 'undefined' || simEngineState[id] === v) return;
        changed = true;
        const range = typeof document !== 'undefined' ? document.getElementById(`ctl-${id}`) : null;
        if (range && typeof range.dispatchEvent === 'function' && typeof Event === 'function') {
            range.value = String(v);
            range.dispatchEvent(new Event('input', { bubbles: true }));
        } else {
            simEngineState[id] = v;
            if (typeof renderSimChart === 'function') renderSimChart(sim);
        }
    });
    return changed;
}

function lgWire(sim, svg) {
    const handleOf = t => (t && t.closest ? t.closest('.lg-handle') : null);
    svg.addEventListener('pointerdown', e => {
        if (e.button !== undefined && e.button !== 0) return;
        const h = handleOf(e.target);
        const p = lgPoint(svg, e);
        if (h) {
            lgState.drag = { i: parseInt(h.getAttribute('data-lg-i'), 10), col: h.getAttribute('data-lg-col'), id: e.pointerId };
            if (LIVE_GRAPHS[sim.id] && LIVE_GRAPHS[sim.id].control && lgState.last) lgState.drag.before = lgState.last.result;
        } else if (e.target && e.target.getAttribute && e.target.getAttribute('data-lg-paper') && lgState.spec && lgState.spec.addAt) {
            // Tap empty paper: add a new pair there, then keep dragging it.
            const maxRows = sim.dataLab.maxRows || 30;
            const row = lgState.spec.addAt(p);
            if (!row || dataLabRows.length >= maxRows) return;
            dataLabRows.push(row);
            lgState.drag = { i: dataLabRows.length - 1, col: null, id: e.pointerId, added: true };
            lgDragging = true;
            if (typeof recomputeDataLab === 'function') recomputeDataLab(sim, true);
        } else {
            return;
        }
        lgDragging = true;
        svg.classList.add('is-dragging');
        try { if (e.pointerId !== undefined && svg.setPointerCapture) svg.setPointerCapture(e.pointerId); } catch { /* jsdom */ }
        if (e.preventDefault) e.preventDefault();
    });
    svg.addEventListener('pointermove', e => {
        const d = lgState.drag;
        if (!d || !lgState.spec) return;
        const p = lgPoint(svg, e);
        lgApply(sim, d.i, lgState.spec.dragTo(d.i, p, d.col));
        if (e.preventDefault) e.preventDefault();
    });
    const end = () => {
        if (!lgState.drag) return;
        lgState.drag = null;
        lgDragging = false;
        svg.classList.remove('is-dragging');
        // Unlock the axes so they can fit the new data, then redraw the
        // table once (a full rebuild is fine now nobody is typing).
        lgRefresh(sim, true, true);
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('lostpointercapture', end);
    svg.addEventListener('keydown', e => {
        const h = handleOf(e.target);
        if (!h || !lgState.spec || !lgState.spec.key) return;
        const i = parseInt(h.getAttribute('data-lg-i'), 10), col = h.getAttribute('data-lg-col');
        const spec = LIVE_GRAPHS[sim.id];
        const upd = lgState.spec.key(i, e.key, spec && spec.control ? null : dataLabValidateRow(sim, i), col);
        if (!upd) return;
        e.preventDefault();
        lgApply(sim, i, upd);
    });
}
function dataLabValidateRow(sim, i) {
    const rows = typeof dataLabValidate === 'function' ? dataLabValidate(sim, [dataLabRows[i]]) : [dataLabRows[i]];
    return rows[0];
}

// ── 7. Data Collection explorer: a sample-vs-census picture ───
// 100 students with a fixed weekly pocket money. A sample of n is drawn
// at random; its mean is placed on a number line against the true
// (census) mean, and earlier sample means stay as faint dots, so the
// student sees sampling error shrink as n grows.
const LG_POCKET = (() => {
    let seed = 20261218;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    // Mostly ₹40–₹160 with a few large values, rounded to ₹5.
    return Array.from({ length: 100 }, () => {
        const v = 40 + rnd() * 90 + (rnd() < 0.12 ? 60 + rnd() * 50 : 0);
        return Math.round(v / 5) * 5;
    });
})();
const lgSampler = { picked: [], history: [], n: 0 };
function lgMean(a) { return a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN; }
function lgDrawSample(n, rnd) {
    const r = rnd || Math.random;
    const idx = LG_POCKET.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx.slice(0, Math.min(n, idx.length)).sort((a, b) => a - b);
}
function lgSamplerSVG() {
    const W = 640, H = 300, gx = 16, gy = 34, cell = 24;
    const set = new Set(lgSampler.picked);
    const trueMean = lgMean(LG_POCKET);
    let s = `<text class="lg-axis-title" x="${gx}" y="18">${lgEsc(lgT('samplerAsk'))}</text>`;
    LG_POCKET.forEach((v, i) => {
        const cx = gx + 12 + (i % 10) * cell, cy = gy + 12 + Math.floor(i / 10) * cell;
        const on = set.has(i);
        s += `<circle class="lg-kid${on ? ' on' : ''}" cx="${cx}" cy="${cy}" r="${on ? 9 : 7}"><title>₹${v}</title></circle>`;
    });
    // Number line on the right.
    const L0 = 290, L1 = W - 20, ly = 150;
    const sx = lgScale(0, 250, L0, L1);
    s += `<line class="lg-axis" x1="${L0}" y1="${ly}" x2="${L1}" y2="${ly}"/>`;
    [0, 50, 100, 150, 200, 250].forEach(t => { s += `<line class="lg-axis" x1="${sx(t)}" y1="${ly}" x2="${sx(t)}" y2="${ly + 5}"/><text class="lg-tick" x="${sx(t)}" y="${ly + 19}" text-anchor="middle">₹${t}</text>`; });
    s += `<text class="lg-tick" x="${L0}" y="${ly + 56}">${lgEsc(lgT('pastSamples'))}</text>`;
    lgSampler.history.forEach((h, k) => {
        s += `<circle class="lg-past n${h.n >= 30 ? 'big' : 'small'}" cx="${sx(h.mean)}" cy="${ly + 30 + (k % 3) * 6}" r="4"><title>n = ${h.n}: ₹${lgNum(h.mean, 1)}</title></circle>`;
    });
    s += `<line class="lg-meanline" x1="${sx(trueMean)}" y1="${ly - 60}" x2="${sx(trueMean)}" y2="${ly + 44}"/>`;
    s += lgPill(sx(trueMean), ly - 70, `${lgT('trueMean')} ₹${lgNum(trueMean, 1)}`, 'mean');
    let read = '';
    if (lgSampler.picked.length) {
        const sm = lgMean(lgSampler.picked.map(i => LG_POCKET[i]));
        s += `<line class="lg-samplemean" x1="${sx(sm)}" y1="${ly - 30}" x2="${sx(sm)}" y2="${ly}"/>`;
        s += lgPill(sx(sm), ly - 38, `${lgT('sampleMean')} ₹${lgNum(sm, 1)}`, 'sd');
        const n = lgSampler.picked.length;
        read = n >= LG_POCKET.length
            ? `${n} ${lgT('asked')}: ${lgT('exact')}`
            : `${n} ${lgT('asked')}, ${lgT('offBy')} ₹${lgNum(Math.abs(sm - trueMean), 1)}`;
    }
    s += `<text class="lg-sampler-read" x="${L0}" y="${H - 24}">${lgEsc(read)}</text>`;
    return `<svg class="lg-sampler-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lgEsc(lgT('samplerAsk'))}. ${lgEsc(read)}">${s}</svg>`;
}
function lgSamplerHTML() {
    const btn = (n, label) => `<button type="button" class="lg-switch-btn lg-sample-btn" data-lg-n="${n}">${lgEsc(label)}</button>`;
    return `<div class="lg-sampler">
        <div class="lg-sampler-title">🎲 ${lgEsc(lgT('samplerTitle'))}</div>
        <div class="lg-sampler-pic">${lgSamplerSVG()}</div>
        <div class="lg-switch lg-sampler-btns" role="group">${btn(10, `${lgT('sampleOf')} 10`)}${btn(30, `${lgT('sampleOf')} 30`)}${btn(100, lgT('census'))}</div>
        <p class="lg-sampler-tip">${lgEsc(lgT('samplerTip'))}</p></div>`;
}
function lgSamplerTake(n, rnd) {
    lgSampler.picked = lgDrawSample(n, rnd);
    lgSampler.n = n;
    lgSampler.history.push({ n, mean: lgMean(lgSampler.picked.map(i => LG_POCKET[i])) });
    if (lgSampler.history.length > 18) lgSampler.history.shift();
}
// Called by the scenario explorer after it draws a scenario card.
function scenarioPicture(sim, scenarioId, overlay) {
    if (!sim || sim.id !== 'stats-data-collection' || scenarioId !== 'sampling' || !overlay) return false;
    const card = overlay.querySelector('.explorer-scenario-card');
    if (!card) return false;
    const holder = document.createElement('div');
    holder.innerHTML = lgSamplerHTML();
    const box = holder.firstElementChild;
    const summary = card.querySelector('.explorer-scenario-summary');
    if (summary && summary.nextSibling) card.insertBefore(box, summary.nextSibling); else card.appendChild(box);
    box.querySelectorAll('.lg-sample-btn').forEach(b => b.addEventListener('click', () => {
        lgSamplerTake(parseInt(b.getAttribute('data-lg-n'), 10));
        box.querySelector('.lg-sampler-pic').innerHTML = lgSamplerSVG();
    }));
    return true;
}

// Redraw at the new size when the window or the projector mode changes.
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', () => {
        if (!lgState.simId || lgState.drag || typeof currentSim === 'undefined' || !currentSim || currentSim.id !== lgState.simId) return;
        cancelAnimationFrame(lgState.raf);
        lgState.raf = requestAnimationFrame(() => lgRefresh(currentSim, false));
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LIVE_GRAPHS, liveGraphAvailable, LG_POCKET, lgDrawSample, lgMean, LG_TEXT, lgNiceStep, lgTicks, lgDomain, lgScale, lgSnap, lgQuadrantTerms, lgStackLevels, lgArc, lgStrengthWord, lgShortName };
}
