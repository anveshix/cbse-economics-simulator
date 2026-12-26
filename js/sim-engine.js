// ══════════════════════════════════════════════════════════════
// Shared simulation engine.
// Each entry in SIMS carries its own `controls` (input definitions)
// and either:
//   - a `compute(values)` function returning Plotly traces/layout plus
//     a readings HTML string (the common case), or
//   - a `customRender(container, values)` function that draws directly
//     into the chart container (e.g. an animated SVG flow diagram) and
//     returns just `{ readings }`.
// This file only supplies small math/SVG helpers and the generic
// rendering plumbing shared by every simulation.
// ══════════════════════════════════════════════════════════════

function fmt(n, d = 2) {
    if (typeof n !== 'number' || !isFinite(n)) return '—';
    return n.toFixed(d);
}

function range(n) {
    return Array.from({ length: n }, (_, i) => i);
}

// Solves two linear lines of the form P = a - b*Q (downward) and
// P = c + d*Q (upward) for their intersection point.
function lineIntersect(a, b, c, d) {
    const Q = (a - c) / (b + d);
    const P = a - b * Q;
    return { Q, P };
}

// Small seeded PRNG so demo datasets (e.g. the correlation scatter)
// stay stable across reloads instead of jumping around randomly.
function seededRand(seed) {
    let s = seed;
    return function () {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
    };
}

function makeRandN(seed) {
    const rnd = seededRand(seed);
    return function () {
        let u = 0;
        for (let i = 0; i < 3; i++) u += rnd();
        return (u - 1.5) * 1.6329931619; // roughly unit variance
    };
}

// The quadratic-bezier control point for a curve from (x1,y1) to
// (x2,y2), offset sideways by `bend`. Shared by curvedPathD (the wire
// itself) and flow label placement, so a label can sit further out
// along the exact same side as its own arc.
//
// Note: the sideways offset is measured relative to *this edge's own*
// direction, and that direction's perpendicular flips sign when you
// reverse (x1,y1)<->(x2,y2). So to make two opposite-direction edges
// between the same pair of nodes land on opposite visual sides, both
// calls must use the SAME bend sign (not one positive, one negated) —
// the direction reversal itself does the mirroring.
function curveOffsetPoint(x1, y1, x2, y2, bend) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / len, ny = dx / len;
    return { x: mx + nx * bend, y: my + ny * bend };
}

function curvedPathD(x1, y1, x2, y2, bend) {
    const c = curveOffsetPoint(x1, y1, x2, y2, bend);
    return `M ${x1} ${y1} Q ${c.x.toFixed(1)} ${c.y.toFixed(1)} ${x2} ${y2}`;
}

// A small pill-shaped, color-coded label that gently "breathes" (pulses
// opacity) in place — used to explicitly name every flow directly on
// the diagram, while still reading as dynamic/alive rather than a
// static caption nobody notices.
function flowLabelSVG(x, y, text, color, duration) {
    duration = duration || 2.4;
    const w = Math.max(30, text.length * 4.3 + 10);
    return `
        <g transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
            <rect x="${(-w / 2).toFixed(1)}" y="-7.5" width="${w.toFixed(1)}" height="15" rx="7.5" fill="#fff" fill-opacity="0.88" stroke="${color}" stroke-width="1"></rect>
            <text x="0" y="3.2" text-anchor="middle" font-size="7" font-weight="700" fill="${color}" font-family="Inter, sans-serif">${text}</text>
            <animate attributeName="opacity" values="0.75;1;0.75" dur="${duration}s" repeatCount="indefinite"></animate>
        </g>`;
}

// Renders one "wire" (a faint path) plus a stream of small particles
// animated along it with SMIL <animateMotion> — an electric-current /
// data-packet look. `value` (relative to `maxValue`) scales both the
// particle speed and how many particles are on the wire at once, so a
// bigger flow visibly reads as faster and busier.
//
// `opts.shape: 'square'` + `opts.dashed: true` gives a visually distinct
// style — used to tell a "real flow" (factors, goods & services) apart
// from a "money flow" (payments, expenditure) on the same diagram, since
// economically they are two different, opposite-direction things.
function flowStreamSVG(id, d, color, value, maxValue, opts) {
    opts = opts || {};
    maxValue = maxValue || 150;
    const ratio = Math.max(0, Math.min(1, value / maxValue));
    const strokeWidth = (1.4 + 2.4 * ratio).toFixed(1);
    const count = Math.max(2, Math.min(8, Math.round(2 + 6 * ratio)));
    const duration = Math.max(1.1, 3.4 - 2.1 * ratio); // bigger flow = faster particles
    const dashAttr = opts.dashed ? ' stroke-dasharray="6 5"' : '';
    const size = 3.4;
    const particleTag = opts.shape === 'square'
        ? `<rect x="${-size}" y="${-size}" width="${size * 2}" height="${size * 2}" rx="1" fill="${color}">`
        : `<circle r="${size}" fill="${color}">`;
    const particleClose = opts.shape === 'square' ? '</rect>' : '</circle>';

    let particles = '';
    for (let i = 0; i < count; i++) {
        const begin = (-(duration / count) * i).toFixed(2);
        particles += `
            ${particleTag}
                <animateMotion dur="${duration}s" begin="${begin}s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#${id}" xlink:href="#${id}"></mpath>
                </animateMotion>
            ${particleClose}`;
    }

    return `<path id="${id}" d="${d}" fill="none" stroke="${color}" stroke-opacity="0.28" stroke-width="${strokeWidth}"${dashAttr} stroke-linecap="round"></path>${particles}`;
}

function plotlyDefaultLayout() {
    // Note: deliberately no `layout.transition` here. Plotly's built-in
    // animated transitions are asynchronous, and a real slider drag fires
    // many rapid-fire `input` events (and simulations can be switched
    // while one is mid-flight) — overlapping/interrupted transitions on
    // the same container reliably threw inside Plotly's internal tween
    // code once the old DOM nodes were gone. A plain, synchronous redraw
    // is fully robust; the "chart just updated" feel comes from the CSS
    // fade applied in renderSimChart() instead.
    // Shared axis look so every chart's X/Y axis is unmistakably visible:
    // a solid axis line, a visible zero line, light gridlines, and a bold
    // title so students can always tell what each axis actually measures.
    // renderSimChart() merges this per-axis (not just spread at the top
    // level) so a simulation's own `xaxis: { title, range }` doesn't wipe
    // this styling out — it only adds to it.
    // Note: no default `title` here on purpose — every sim passes its
    // axis title as a plain string (e.g. `title: 'Quantity'`), and a
    // shallow per-axis merge would overwrite an object default with
    // that string, silently discarding any font styling placed here.
    // renderSimChart() normalizes the title into a styled object *after*
    // merging instead — see styledAxisTitle().
    const isProjector = typeof document !== 'undefined' && document.body && document.body.classList.contains('projector-mode');
    const axisDefaults = {
        tickfont: { size: isProjector ? 15 : 12.5, color: '#0f172a', family: 'Inter, sans-serif' },
        showline: true,
        linewidth: 2,
        linecolor: 'rgba(15,23,42,0.55)',
        showgrid: true,
        gridcolor: 'rgba(15,23,42,0.12)',
        zeroline: true,
        zerolinewidth: 2,
        zerolinecolor: 'rgba(15,23,42,0.35)',
        // Let Plotly grow the margin to fit tick labels + the axis title, so a
        // long category name or a right-hand axis title never overprints them.
        automargin: true
    };

    return {
        margin: { t: 24, r: 30, b: isProjector ? 68 : 58, l: isProjector ? 72 : 64 },
        font: { family: 'Inter, sans-serif', size: isProjector ? 16 : 13, color: '#0f172a' },
        paper_bgcolor: '#ffffff',
        plot_bgcolor: '#ffffff',
        showlegend: true,
        legend: { orientation: 'h', y: -0.28, font: { size: isProjector ? 15 : 12.5, color: '#0f172a' } },
        xaxis: axisDefaults,
        yaxis: axisDefaults
    };
}

// Every simulation passes its axis title as a plain string. Plotly also
// accepts an object form (`{text, font, standoff}`) that lets us force a
// bold, clearly legible title font — this converts the string form into
// that styled object after the default/per-sim axis configs are merged,
// so the styling always applies regardless of which axis title is used.
// Final, width-aware layout pass shared by every Plotly chart (simulators and
// Data Labs). Runs AFTER localizeChart() so it measures the words the student
// actually sees (English or Hindi). It makes sure that, at any width:
//   - a secondary (right-hand) axis gets the same tick font and auto-margin,
//   - long category names wrap onto short lines instead of being cut off,
//   - a long y-axis title wraps instead of being clipped by the chart height,
//   - the legend sits at the very bottom, in a margin sized for its real
//     number of rows, so it never overprints the x-axis labels or title.
function fitPlotlyLayout(layout, traces, host, tight) {
    if (!layout) return layout;
    const W = (host && host.clientWidth) || 600;
    const H = (host && host.clientHeight) || 380;
    const isProjector = typeof document !== 'undefined' && document.body && document.body.classList.contains('projector-mode');
    const narrow = W < 520;
    // A small phone, or a laptop with a short window: smaller type and tighter
    // margins, so the plot itself keeps most of the height.
    const short = (tight || H < 260) && !isProjector;
    const tickSize = isProjector ? 15 : (short ? 10 : narrow ? 11 : 12.5);
    const legendSize = isProjector ? 15 : (short ? 10 : narrow ? 11.5 : 12.5);
    const titleSize = short ? 11 : 14;
    const chars = (t) => String(t).replace(/<[^>]*>/g, '').length;
    const wrap = (text, width) => {
        const lines = []; let line = '';
        String(text).split(' ').forEach(w => {
            if (line && chars(line + ' ' + w) > width) { lines.push(line); line = w; } else { line = line ? line + ' ' + w : w; }
        });
        if (line) lines.push(line);
        return lines;
    };
    ['xaxis', 'yaxis'].forEach(k => { if (layout[k]) layout[k].tickfont = Object.assign({}, layout[k].tickfont, { size: tickSize }); });

    if (layout.yaxis2) {
        const y1 = layout.yaxis || {};
        layout.yaxis2 = styledAxisTitle(Object.assign({ tickfont: y1.tickfont, automargin: true, showline: true, linewidth: 2, linecolor: y1.linecolor, showgrid: false, zeroline: false }, layout.yaxis2));
    }

    // A value written above a bar stays whole even where it leaves the plot area.
    (traces || []).forEach(t => { if (t && t.type === 'bar' && t.text) t.cliponaxis = false; });

    // Category x-axis: wrap long names so neighbours never collide.
    let tickLines = 1;
    const cats = [];
    (traces || []).forEach(t => {
        if (t && Array.isArray(t.x) && t.x.length && t.x.every(v => typeof v === 'string')) t.x.forEach(v => { if (cats.indexOf(v) < 0) cats.push(v); });
    });
    let rotatedExtra = 0;
    let stackedPie = false;
    if (layout.xaxis && cats.length && !layout.xaxis.ticktext && !layout.xaxis.tickvals) {
        const plotW = Math.max(120, W - (narrow ? 75 : 110));
        // The axis title of a list of names ("Measure") says nothing the names do not.
        if (short && narrow && layout.xaxis.title) layout.xaxis.title = { text: '' };
        const perSlot = Math.max(4, Math.floor((plotW / cats.length) / (tickSize * 0.58)));
        const longestWord = Math.max.apply(null, cats.map(c => Math.max.apply(null, String(c).split(' ').map(chars))));
        if (cats.some(c => chars(c) > perSlot)) {
            if (longestWord <= perSlot) {
                // Every word fits its slot: stack the words on short lines.
                const wrapped = cats.map(c => wrap(c, perSlot));
                tickLines = Math.max.apply(null, wrapped.map(l => l.length));
                layout.xaxis.tickvals = cats;
                layout.xaxis.ticktext = wrapped.map(l => l.join('<br>'));
                layout.xaxis.tickangle = 0;
            } else {
                // Words are wider than a slot: one tilted line each (never wrapped
                // AND tilted — the lines of neighbouring labels then collide).
                // On a phone the tilted name is shortened; the readings give it in full.
                const names = narrow ? cats.map(c => { const n = String(c).replace(/ *\([^)]*\)$/, ''); return chars(n) > 20 ? n.slice(0, 19) + '…' : n; }) : cats.slice();
                const longest = Math.max.apply(null, names.map(chars));
                layout.xaxis.tickvals = cats;
                layout.xaxis.ticktext = names;
                layout.xaxis.tickangle = -45;
                rotatedExtra = Math.round(longest * tickSize * 0.58 * 0.71) - tickSize;
            }
        }
    }
    // A pie next to a bar chart: stack them on a phone instead of squeezing both.
    const pie = (traces || []).find(t => t && t.type === 'pie' && t.domain);
    if (narrow && pie && layout.xaxis && layout.xaxis.domain && layout.yaxis) {
        layout.xaxis.domain = [0, 1];
        layout.yaxis.domain = [0.62, 1];
        pie.domain = { x: [0.16, 0.84], y: [0.07, 0.36] };
        stackedPie = true;
    }
    // Long x-axis title: wrap instead of running off both edges.
    if (layout.xaxis && layout.xaxis.title && typeof layout.xaxis.title.text === 'string' && !/<br>/.test(layout.xaxis.title.text)) {
        const maxX = Math.max(14, Math.floor((W - 90) / (narrow ? 6.8 : 7.6)));
        if (chars(layout.xaxis.title.text) > maxX) {
            const lines = wrap(layout.xaxis.title.text, maxX);
            layout.xaxis.title = Object.assign({}, layout.xaxis.title, { text: lines.join('<br>') });
            tickLines += lines.length - 1;
        }
    }

    // Legend: anchored to the bottom of the whole chart, margin sized to fit.
    const margin = Object.assign({}, layout.margin);
    let legendH = 0;
    if (host) host._chartKey = null;
    if (layout.showlegend !== false) {
        const legendTraces = (traces || []).filter(t => t && t.showlegend !== false && t.name);
        if (legendTraces.length) {
            const avail = W - 24;
            // A single legend entry longer than the chart is wrapped onto lines.
            const maxEntry = Math.max(12, Math.floor((avail - 40) / (legendSize * 0.56)));
            legendTraces.forEach(t => { const n = String(t.name); if (!/<br>/.test(n) && chars(n) > maxEntry) t.name = wrap(n, maxEntry).join('<br>'); });
            let rows = 0, used = 0, lineRows = 1;
            legendTraces.forEach(t => {
                const lines = String(t.name).split('<br>');
                const w = 34 + Math.max.apply(null, lines.map(chars)) * legendSize * 0.56;
                if (used && used + w > avail) { rows += lineRows; used = 0; lineRows = 1; }
                used += w; lineRows = Math.max(lineRows, lines.length);
            });
            rows += lineRows;
            legendH = rows * (legendSize + (short ? 6 : 9)) + (short ? 2 : 8);
            layout.legend = Object.assign({}, layout.legend, {
                orientation: 'h', yref: 'container', y: 0, yanchor: 'bottom', x: 0.5, xanchor: 'center',
                font: { size: legendSize, color: '#0f172a' }
            });
            // Plotly gives every entry the width of the longest one, so on a small
            // phone the key would take half the chart. drawChartKey() packs it instead.
            if (short && narrow && host) { host._chartKey = legendTraces; layout.showlegend = false; }
        } else {
            layout.showlegend = false;
        }
    }
    margin.b = stackedPie ? 28 : legendH + (isProjector ? 70 : short ? 40 : 62) + (tickLines - 1) * Math.round(tickSize * 1.15) + rotatedExtra;
    if (short) {
        margin.t = Math.min(margin.t || 24, 14);
        ['xaxis', 'yaxis', 'yaxis2'].forEach(k => {
            const t = layout[k] && layout[k].title;
            if (t && typeof t === 'object') layout[k].title = Object.assign({}, t, { font: Object.assign({}, t.font, { size: titleSize }), standoff: 5 });
        });
    }
    // Many legend rows on a phone: start again with the small type, so the
    // graph itself stays tall enough to read.
    if (!short && !isProjector && H - (margin.t || 24) - margin.b < 150) return fitPlotlyLayout(layout, traces, host, true);
    // However many legend rows there are, some plot must be left to draw in:
    // Plotly throws when the margins are taller than the chart.
    margin.b = Math.max(20, Math.min(margin.b, H - (margin.t || 24) - 60));
    layout.margin = margin;

    // y-axis titles: wrap to what the plot height can actually hold.
    const plotH = Math.max(80, H - (margin.t || 24) - margin.b);
    const maxChars = Math.max(10, Math.floor(plotH / (narrow ? 6.6 : 7.4)));
    ['yaxis', 'yaxis2'].forEach(k => {
        const ax = layout[k];
        if (ax && ax.title && typeof ax.title.text === 'string' && !/<br>/.test(ax.title.text) && chars(ax.title.text) > maxChars) {
            ax.title = Object.assign({}, ax.title, { text: wrap(ax.title.text, maxChars).join('<br>') });
        }
    });
    return layout;
}

// The key (legend) of a chart on a small phone: small entries, packed side by side.
function drawChartKey(host) {
    if (!host || !host.querySelectorAll) return;
    host.querySelectorAll('.chart-key').forEach(k => k.remove());
    if (!host._chartKey) return;
    const first = v => (Array.isArray(v) ? v[0] : v);
    const key = document.createElement('div');
    key.className = 'chart-key';
    host._chartKey.forEach(t => {
        const line = t.type !== 'bar' && t.mode !== 'markers';
        const color = first((line ? t.line && t.line.color : t.marker && t.marker.color) || (t.marker && t.marker.color) || (t.line && t.line.color) || t.fillcolor || '#64748b');
        const item = document.createElement('span'), mark = document.createElement('i');
        mark.className = line ? 'line' : t.mode === 'markers' ? 'dot' : 'box';
        if (line) mark.style.borderTop = `3px ${t.line && t.line.dash && t.line.dash !== 'solid' ? (/dot/.test(t.line.dash) ? 'dotted' : 'dashed') : 'solid'} ${color}`;
        else mark.style.background = color;
        item.append(mark, String(t.name).replace(/<[^>]*>/g, ' '));
        key.appendChild(item);
    });
    host.appendChild(key);
}

function styledAxisTitle(axis) {
    const isProjector = typeof document !== 'undefined' && document.body && document.body.classList.contains('projector-mode');
    if (axis && typeof axis.title === 'string' && axis.title.length) {
        axis.title = {
            text: axis.title,
            font: { size: isProjector ? 17 : 14, color: '#0f172a', family: 'Inter, sans-serif' },
            standoff: 12
        };
    }
    return axis;
}

// Resolves a nested path (e.g. 'controls.income.label' or 'practice.0.hint')
// against a sim's `hi` companion object (see js/i18n_hi.js / js/i18n_engine.js's
// mergeSimTranslations()), returning `undefined` if the current language
// isn't Hindi, the sim has no translations, or that particular path wasn't
// translated — callers always follow this with `|| englishValue` so a
// partially-translated sim degrades field-by-field to English rather than
// going blank. Shared by sim-engine.js, datalab-engine.js and
// explorer-engine.js (all three render from a sim's nested content).
function hiPath(sim, path) {
    if (!sim || !sim.hi) return undefined;
    if (typeof currentLang === 'undefined' || currentLang !== 'hi') return undefined;
    let node = sim.hi;
    const parts = path.split('.');
    for (let i = 0; i < parts.length; i++) {
        if (node === null || typeof node !== 'object') return undefined;
        node = node[parts[i]];
    }
    return node === undefined || node === null ? undefined : node;
}

// Best-effort translation of a sim's DYNAMICALLY COMPUTED readings/
// interpretation HTML (built inside compute()/dataLab.calculate()/
// customRender() from live numbers, so it can't be pre-translated as
// static content the way sim.hi's other fields are — see js/i18n_hi.js's
// header comment). Looks up an ordered list of [English, Hindi] literal
// substring pairs for this sim from READINGS_I18N_HI (declared by
// js/i18n_engine.js, populated per-sim-group by js/i18n_hi*.js, mirroring
// the QUIZ_BANK/SIM_I18N_HI population pattern) and applies them in order
// against the already-rendered English HTML — translating every reading
// LABEL and every static sentence fragment while leaving embedded numbers,
// ₹ amounts and other live-computed values untouched (a plain string
// substring replace never touches the digits/markup around it). Falls
// through to the original English HTML untouched when Hindi isn't active,
// this sim has no entry, or (defensively) something in the dictionary
// doesn't match — never blocks rendering.
function translateReadings(sim, html) {
    if (!html || typeof currentLang === 'undefined' || currentLang !== 'hi') return html;
    if (typeof READINGS_I18N_HI === 'undefined') return html;
    const pairs = READINGS_I18N_HI[sim.id];
    if (!Array.isArray(pairs)) return html;
    let out = html;
    pairs.forEach(([en, hi]) => {
        if (typeof en === 'string' && out.indexOf(en) !== -1) out = out.split(en).join(hi);
    });
    return out;
}

// Chart text in Hindi mode (js/i18n_hi_charts.js): the sim's own pairs plus
// the shared ones, longest first, matched only as whole words so "Demand"
// never rewrites part of "Demanded". Runs on the text the model produced,
// so numbers inside a label pass through. English mode returns it as is.
const _chartPairCache = {};
function translateChartText(sim, text) {
    if (typeof text !== 'string' || !text || typeof currentLang === 'undefined' || currentLang !== 'hi' || typeof CHART_I18N_HI === 'undefined') return text;
    const id = (sim && sim.id) || '';
    if (!_chartPairCache[id]) {
        const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        _chartPairCache[id] = (CHART_I18N_HI[id] || []).concat(CHART_I18N_HI._common || [])
            .slice().sort((a, b) => b[0].length - a[0].length)
            .map(([en, hi]) => [new RegExp(`(?<![A-Za-z])${esc(en)}(?![A-Za-z])`, 'g'), hi]);
    }
    let out = text;
    _chartPairCache[id].forEach(([re, hi]) => { out = out.replace(re, () => hi); });
    return out;
}

// Returns translated COPIES of a chart's traces and layout (the originals
// stay English: prevSimResult and the ghost diff compare raw model output).
function localizeChart(sim, traces, layout) {
    if (typeof currentLang === 'undefined' || currentLang !== 'hi') return { traces, layout };
    const t = s => translateChartText(sim, s);
    const tArr = a => Array.isArray(a) ? a.map(v => (typeof v === 'string' ? t(v) : v)) : a;
    const tTitle = x => (typeof x === 'string' ? t(x) : (x && typeof x.text === 'string' ? Object.assign({}, x, { text: t(x.text) }) : x));
    const outTraces = (traces || []).map(tr => {
        const c = Object.assign({}, tr);
        if (typeof c.name === 'string') c.name = t(c.name);
        if (typeof c.text === 'string') c.text = t(c.text); else c.text = tArr(c.text);
        if (typeof c.hovertemplate === 'string') c.hovertemplate = t(c.hovertemplate);
        c.labels = tArr(c.labels);
        if (Array.isArray(c.x) && typeof c.x[0] === 'string') c.x = tArr(c.x);
        if (Array.isArray(c.y) && typeof c.y[0] === 'string') c.y = tArr(c.y);
        return c;
    });
    const L = Object.assign({}, layout);
    if (L.title) L.title = tTitle(L.title);
    ['xaxis', 'yaxis', 'xaxis2', 'yaxis2'].forEach(k => { if (L[k] && L[k].title) L[k] = Object.assign({}, L[k], { title: tTitle(L[k].title) }); });
    // Annotations and shapes on a category axis are POSITIONED by category
    // name (e.g. the fiscal-deficit bracket sits between two named bars), so
    // their x/y must be translated exactly like the trace categories are, or
    // they lose their anchor in Hindi mode.
    const tPos = o => { const c = Object.assign({}, o); ['x', 'y', 'x0', 'x1', 'y0', 'y1'].forEach(k => { if (typeof c[k] === 'string') c[k] = t(c[k]); }); return c; };
    if (Array.isArray(L.annotations)) L.annotations = L.annotations.map(a => { const c = tPos(a); if (typeof c.text === 'string') c.text = t(c.text); return c; });
    if (Array.isArray(L.shapes)) L.shapes = L.shapes.map(tPos);
    if (L.legend && L.legend.title) L.legend = Object.assign({}, L.legend, { title: tTitle(L.legend.title) });
    return { traces: outTraces, layout: L };
}

// Units shown beside a control or a Data Lab column header, in Hindi mode.
// Anything not listed (₹, %, $…) is already language-neutral.
const UNIT_HI = { ' yrs': ' वर्ष', yrs: 'वर्ष', million: 'मिलियन', '₹B': '₹ अरब', units: 'इकाई' };
function localUnit(u) {
    if (typeof currentLang === 'undefined' || currentLang !== 'hi' || !u) return u;
    return UNIT_HI[u] || u;
}

// Looks up a fixed (non-sim-specific) UI string from js/i18n_engine.js's
// I18N_HI dictionary when Hindi is active — used for the handful of
// hand-built HTML strings in this file/datalab-engine.js/explorer-engine.js
// that aren't simple textContent (so can't use index.html's data-i18n
// mechanism) but also aren't sim content (so don't belong in a sim's `hi`
// companion object either) — e.g. the controls panel's own header/hint/
// Reset button, and the auto-checked challenge's status line.
function tEngine(key, fallback) {
    if (typeof currentLang !== 'undefined' && currentLang === 'hi' && typeof I18N_HI !== 'undefined' && I18N_HI[key]) {
        return I18N_HI[key];
    }
    return fallback;
}

let simEngineState = {};
let prevSimEngineState = {};
let suppressNextWhatChanged = true;
// The previous render's MODEL OUTPUT (compute()'s traces + metrics), not
// just its inputs. Retaining it is what lets js/transition-layer.js name
// the effect a change caused, and draw where a curve was a moment ago —
// see that file's header for why this one object closes the cause→effect
// loop for every simulator-mode sim at once.
let prevSimResult = null;

let cachedControlsPanel = null;

function getControlsPanel() {
    if (!cachedControlsPanel || !cachedControlsPanel.isConnected) {
        cachedControlsPanel = document.getElementById('controls-panel');
    }
    return cachedControlsPanel;
}

function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
}

// ── "What changed?" (generic, works for every simulator control) ──
// Looks up a human label (and, for a `select` control, the option's
// display label rather than its raw value) so the diff line reads like
// "Consumer Income: 0 → 8", not "income: 0 → 8".
function controlMeta(sim, key) {
    if (!sim || !sim.controls) return null;
    return sim.controls.find(c => c.id === key) || null;
}

// A control's label, translated when its sim has a matching
// `hi.controls.<id>.label` entry (see js/i18n_hi.js), else its English label.
function controlLabel(sim, c) {
    return hiPath(sim, `controls.${c.id}.label`) || c.label;
}

function displayValue(sim, ctl, raw) {
    if (!ctl) return String(raw);
    if (ctl.type === 'select') {
        const opt = (ctl.options || []).find(o => String(o.value) === String(raw));
        if (!opt) return String(raw);
        return hiPath(sim, `controls.${ctl.id}.options.${opt.value}`) || opt.label;
    }
    return typeof raw === 'number' ? fmt(raw, Number.isInteger(raw) ? 0 : 2) : String(raw);
}

// Diffs `next` against `prev` using the sim's own control labels, and
// returns a short "🔄 What changed" line naming exactly the field(s) the
// student just touched. Returns '' when nothing differs (or on the very
// first render of a simulation, where "changed" has no meaning yet).

// The structured form, shared by the HTML renderer below and
// js/mima-context.js — one list of {id, label, before, after}, never
// computed twice.
function structuredWhatChanged(sim, prev, next) {
    if (!sim || !sim.controls || !sim.controls.length) return [];
    const changes = [];
    sim.controls.forEach(c => {
        const before = prev[c.id];
        const after = next[c.id];
        if (before === undefined || after === undefined) return;
        if (String(before) === String(after)) return;
        changes.push({ id: c.id, label: controlLabel(sim, c), before: displayValue(sim, c, before), after: displayValue(sim, c, after) });
    });
    return changes;
}

function describeWhatChanged(sim, prev, next) {
    const changes = structuredWhatChanged(sim, prev, next);
    if (!changes.length) return '';
    const parts = changes.map(c => `<b>${c.label}</b>: ${c.before} → ${c.after}`);
    return `<div class="reading-row whatchanged-row">🔄 <span>${tEngine('engine.whatChanged', 'What changed:')}</span> ${parts.join(', ')}</div>`;
}

// ── Practice checklist + auto-checked Challenge (generic, optional) ──
// A sim opts in by declaring `practice: [{prompt, hint?}, ...]` and/or
// `challenge: {prompt, check?(state, metrics) => boolean}`. Neither
// requires touching the rendering pipeline for other sims/modes.
function renderPractice(sim) {
    const card = document.getElementById('practice-card');
    const body = document.getElementById('practice-body');
    if (!card || !body) return;
    if (!sim.practice || !sim.practice.length) {
        card.classList.add('hidden');
        return;
    }
    card.classList.remove('hidden');
    body.innerHTML = sim.practice.map((p, i) => {
        const item = typeof p === 'string' ? { prompt: p } : p;
        const prompt = hiPath(sim, `practice.${i}.prompt`) || item.prompt;
        const hint = hiPath(sim, `practice.${i}.hint`) || item.hint;
        return `<details class="practice-item">
            <summary>${prompt}</summary>
            ${hint ? `<div class="practice-hint">💡 ${hint}</div>` : ''}
        </details>`;
    }).join('');
}

function renderChallengeShell(sim) {
    const card = document.getElementById('challenge-card');
    const body = document.getElementById('challenge-body');
    if (!card || !body) return;
    if (!sim.challenge) {
        card.classList.add('hidden');
        return;
    }
    card.classList.remove('hidden');
    const prompt = hiPath(sim, 'challenge.prompt') || sim.challenge.prompt;
    const initialStatus = sim.challenge.check
        ? tEngine('challenge.notYet', 'Not yet — keep adjusting the inputs.')
        : tEngine('challenge.workItOut', 'Work it out, then check your reasoning against the readings panel.');

    body.innerHTML = '';
    const p = document.createElement('p');
    p.className = 'challenge-prompt';
    p.textContent = prompt || '';

    const statusDiv = document.createElement('div');
    statusDiv.className = 'challenge-status';
    statusDiv.id = 'challenge-status';
    statusDiv.textContent = initialStatus || '';

    body.appendChild(p);
    body.appendChild(statusDiv);
}

function refreshChallenge(sim, metrics) {
    if (!sim.challenge || typeof sim.challenge.check !== 'function') return;
    const statusEl = document.getElementById('challenge-status');
    if (!statusEl) return;
    let solved;
    try {
        solved = !!sim.challenge.check(simEngineState, metrics || {});
    } catch {
        // A challenge.check() that throws (e.g. against a mid-edit,
        // momentarily-inconsistent state) just reads as "not solved yet".
        solved = false;
    }
    statusEl.textContent = solved
        ? tEngine('challenge.solved', '✅ Challenge complete — nice work!')
        : tEngine('challenge.notYet', 'Not yet — keep adjusting the inputs.');
    statusEl.classList.toggle('challenge-solved', solved);
}

// ── Teaching & Learning Toolkit (generic, optional, every mode) ────
// A sim opts in with `sim.tlm = { keyIdea?, commonMistakes?:[...],
// examTip?, thinkQuestion?, activity?:{title,instructions}, exitTicket?,
// teacherExplain?, quickCheck?:{question,options,correctIndex,explain} }`.
// Every field is independent and optional — only sections a sim actually
// declares are rendered, never a placeholder for a missing one. This is
// deliberately separate from `concept` (the ConceptCard already exists)
// and from `practice`/`challenge` (already-generic, already-graded
// exercises) — these are the TLM artifact types CLAUDE.md's own audit
// found completely absent: a one-line KeyIdea distinct from full concept
// prose, a CommonMistake list a student can read BEFORE ever getting a
// quiz question wrong, an ExamTip, an open-ended ThinkQuestion, a
// classroom/independent Activity, a single ungraded QuickCheck (distinct
// from the full multi-question Quiz modal), an ExitTicket a teacher can
// put up before ending class, and TeacherExplain — guidance for the
// teacher, not the student.
function renderTLM(sim) {
    const card = document.getElementById('tlm-card');
    const body = document.getElementById('tlm-body');
    if (!card || !body) return;
    if (!sim.tlm) { card.classList.add('hidden'); return; }
    const t = sim.tlm;
    const sections = [];

    if (t.keyIdea) {
        sections.push(`<div class="tlm-section tlm-keyidea"><h4>${tEngine('tlm.keyIdea', '💡 Key Idea')}</h4><p>${hiPath(sim, 'tlm.keyIdea') || t.keyIdea}</p></div>`);
    }
    if (Array.isArray(t.commonMistakes) && t.commonMistakes.length) {
        const items = t.commonMistakes.map((m, i) => `<li>${hiPath(sim, `tlm.commonMistakes.${i}`) || m}</li>`).join('');
        sections.push(`<div class="tlm-section tlm-mistakes"><h4>${tEngine('tlm.commonMistakes', '⚠️ Common Mistakes')}</h4><ul>${items}</ul></div>`);
    }
    if (t.examTip) {
        sections.push(`<div class="tlm-section tlm-examtip"><h4>${tEngine('tlm.examTip', '📝 Exam Tip')}</h4><p>${hiPath(sim, 'tlm.examTip') || t.examTip}</p></div>`);
    }
    if (t.thinkQuestion) {
        sections.push(`<div class="tlm-section tlm-think"><h4>${tEngine('tlm.thinkQuestion', '🤔 Think About It')}</h4><p>${hiPath(sim, 'tlm.thinkQuestion') || t.thinkQuestion}</p></div>`);
    }
    if (t.activity) {
        const title = hiPath(sim, 'tlm.activity.title') || t.activity.title;
        const instructions = hiPath(sim, 'tlm.activity.instructions') || t.activity.instructions;
        sections.push(`<div class="tlm-section tlm-activity"><h4>${tEngine('tlm.activity', '🎬 Activity')}</h4><p><b>${title}</b></p><p>${instructions}</p></div>`);
    }
    if (t.exitTicket) {
        sections.push(`<div class="tlm-section tlm-exitticket"><h4>${tEngine('tlm.exitTicket', '🎫 Exit Ticket')}</h4><p>${hiPath(sim, 'tlm.exitTicket') || t.exitTicket}</p></div>`);
    }
    if (t.teacherExplain) {
        sections.push(`<div class="tlm-section tlm-teacher"><h4>${tEngine('tlm.teacherExplain', '🧑‍🏫 For Teachers')}</h4><p>${hiPath(sim, 'tlm.teacherExplain') || t.teacherExplain}</p></div>`);
    }
    if (t.quickCheck) {
        sections.push(`<div class="tlm-section tlm-quickcheck"><h4>${tEngine('tlm.quickCheck', '✅ Quick Check')}</h4><div id="tlm-quickcheck-host"></div></div>`);
    }

    if (!sections.length) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    body.innerHTML = sections.join('');
    if (t.quickCheck) renderQuickCheck(sim, t.quickCheck, document.getElementById('tlm-quickcheck-host'));
    // No initPanelCollapse() call here — tlm-card's header is already
    // present in index.html's static markup, so initStaticPanelCollapse()
    // (called once at app boot, same as practice-card/challenge-card)
    // already wires its collapse/expand click handler. Wiring it again
    // per sim-open would stack duplicate listeners.
}

// A single ungraded, immediate-feedback MCQ — deliberately NOT the full
// Quiz modal (no question pool, no score, no Bloom's tagging): this is a
// quick in-flow "did that just land?" check a student answers without
// leaving the sim screen. correctIndex/explain are authored directly
// (unlike the Quiz modal's applyTemplates, a single fixed quickCheck has
// no live state to compute an answer from) — kept honest by staying a
// single fixed question per sim rather than claiming to be dynamic.
function renderQuickCheck(sim, qc, host) {
    if (!host) return;
    const question = hiPath(sim, 'tlm.quickCheck.question') || qc.question;
    const options = qc.options.map((o, i) => hiPath(sim, `tlm.quickCheck.options.${i}`) || o);

    host.textContent = '';

    const qEl = document.createElement('p');
    qEl.className = 'tlm-qc-question';
    qEl.textContent = question;
    host.appendChild(qEl);

    const optsDiv = document.createElement('div');
    optsDiv.className = 'tlm-qc-options';
    cardOptionOrder([{ prompt: qc.question, options: qc.options, correctIndex: qc.correctIndex }], 0).forEach(i => {
        const o = options[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tlm-qc-btn';
        btn.dataset.i = String(i);
        btn.textContent = o;
        optsDiv.appendChild(btn);
    });
    host.appendChild(optsDiv);

    const feedback = document.createElement('div');
    feedback.className = 'tlm-qc-feedback hidden';
    feedback.id = 'tlm-qc-feedback';
    host.appendChild(feedback);

    let answered = false;
    optsDiv.querySelectorAll('.tlm-qc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const i = Number(btn.dataset.i);
            const correct = i === qc.correctIndex;
            optsDiv.querySelectorAll('.tlm-qc-btn').forEach(b => {
                const bi = Number(b.dataset.i);
                b.disabled = true;
                if (bi === qc.correctIndex) b.classList.add('tlm-qc-btn--correct');
                else if (bi === i) b.classList.add('tlm-qc-btn--wrong');
            });
            const feedbackEl = document.getElementById('tlm-qc-feedback') || feedback;
            feedbackEl.classList.remove('hidden');
            const explain = hiPath(sim, 'tlm.quickCheck.explain') || qc.explain || '';
            const prefix = correct
                ? tEngine('quiz.correct', '✅ Correct!')
                : tEngine('quiz.incorrect', '❌ Not quite.');

            feedbackEl.textContent = '';
            const bold = document.createElement('b');
            bold.textContent = prefix;
            feedbackEl.appendChild(bold);
            feedbackEl.appendChild(document.createTextNode(' ' + explain));
        });
    });
}

function buildControls(sim) {
    const panel = getControlsPanel();
    if (!panel) return;
    panel.textContent = '';

    if (!sim.controls || !sim.controls.length) {
        const hintP = document.createElement('p');
        hintP.className = 'empty-hint';
        hintP.textContent = tEngine('engine.noInputs', 'No adjustable inputs for this lab — explore the chart on the left.');
        panel.appendChild(hintP);
        return;
    }

    const header = document.createElement('div');
    header.className = 'controls-panel-header collapsible-header';
    header.dataset.panelKey = 'controls';
    header.setAttribute('role', 'button');
    header.setAttribute('tabindex', '0');

    const headerSpan = document.createElement('span');
    headerSpan.textContent = tEngine('engine.adjustVariables', '🎛️ Adjust the Variables');
    header.appendChild(headerSpan);

    const hint = document.createElement('p');
    hint.className = 'controls-panel-hint';
    hint.textContent = tEngine('engine.controlsHint', 'Try your own numbers — drag a slider or type an exact value and watch the chart and readings update instantly. Great for self-paced or classroom what-if exploration.');

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'reset-btn';
    resetBtn.textContent = tEngine('engine.reset', '↺ Reset');
    // Reset sits inside the same header that toggles collapse (a bigger,
    // more ergonomic click target than a chevron alone) — stop the click
    // from bubbling up and also toggling the panel collapsed/expanded.
    resetBtn.addEventListener('click', (e) => { e.stopPropagation(); });
    resetBtn.addEventListener('click', () => {
        sim.controls.forEach(c => {
            simEngineState[c.id] = c.value;
            if (c.type === 'select') {
                const group = document.getElementById(`ctl-${c.id}`);
                if (group) {
                    group.querySelectorAll('.segmented-btn').forEach((btn, i) => {
                        const isDefault = c.options[i].value === c.value;
                        btn.classList.toggle('active', isDefault);
                        btn.setAttribute('aria-pressed', String(isDefault));
                    });
                }
            } else {
                const rangeEl = document.getElementById(`ctl-${c.id}`);
                const numEl = document.getElementById(`ctl-${c.id}-num`);
                if (rangeEl) rangeEl.value = c.value;
                if (numEl) numEl.value = c.value;
            }
        });
        applyControlVisibility(sim);
        if (sim.predict) resetPredictCard(sim);
        renderSimChart(sim);
    });
    header.appendChild(resetBtn);
    const chevron = document.createElement('span');
    chevron.className = 'panel-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '⌄';
    header.appendChild(chevron);
    panel.appendChild(header);
    panel.appendChild(hint);
    // Graph view switch, only for a lab that has a live (draggable) graph.
    if (typeof liveGraphAvailable === 'function' && liveGraphAvailable(sim)) {
        const holder = document.createElement('div');
        holder.innerHTML = liveGraphSwitchHTML(sim);
        if (holder.firstElementChild) { panel.appendChild(holder.firstElementChild); liveGraphWireSwitch(sim, panel); }
    }
    if (typeof initPanelCollapse === 'function') initPanelCollapse(panel, header, 'controls', false);

    if (sim.predict) {
        const card = document.createElement('div');
        card.className = 'predict-card';
        card.id = 'predict-card';
        panel.appendChild(card);
    }

    sim.controls.forEach(c => {
        simEngineState[c.id] = c.value;

        const row = document.createElement('div');
        row.className = 'control-row';
        if (c.showWhen) {
            row.dataset.showWhenId = c.showWhen.id;
            row.dataset.showWhenEquals = Array.isArray(c.showWhen.equals)
                ? c.showWhen.equals.map(String).join(',')
                : String(c.showWhen.equals);
        }

        if (c.type === 'select') {
            // A small segmented-button group for a categorical choice
            // (e.g. "which elasticity?" or "which view?") rather than a
            // continuous slider — some variables in the syllabus are a
            // choice of mode, not a number.
            const label = controlLabel(sim, c);
            // A row of segmented buttons reads poorly squeezed into one
            // ~200px grid column, so it spans the full compact-controls
            // grid width (see .control-row--wide in css/styles.css).
            row.classList.add('control-row--wide');

            const labelRow = document.createElement('div');
            labelRow.className = 'control-label-row';
            const labelEl = document.createElement('label');
            labelEl.textContent = label;
            labelRow.appendChild(labelEl);

            const group = document.createElement('div');
            group.className = 'control-segmented';
            group.id = `ctl-${c.id}`;
            group.setAttribute('role', 'group');
            group.setAttribute('aria-label', label);

            row.appendChild(labelRow);
            row.appendChild(group);
            panel.appendChild(row);
            c.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'segmented-btn';
                btn.textContent = hiPath(sim, `controls.${c.id}.options.${opt.value}`) || opt.label;
                btn.setAttribute('aria-pressed', String(opt.value === c.value));
                if (opt.value === c.value) btn.classList.add('active');
                btn.addEventListener('click', () => {
                    simEngineState[c.id] = opt.value;
                    group.querySelectorAll('.segmented-btn').forEach(b => {
                        b.classList.remove('active');
                        b.setAttribute('aria-pressed', 'false');
                    });
                    btn.classList.add('active');
                    btn.setAttribute('aria-pressed', 'true');
                    applyControlVisibility(sim);
                    renderSimChart(sim);
                });
                group.appendChild(btn);
            });
            return;
        }

        const label = controlLabel(sim, c);
        const unit = hiPath(sim, `controls.${c.id}.unit`) || localUnit(c.unit);

        const labelRow = document.createElement('div');
        labelRow.className = 'control-label-row';

        const labelEl = document.createElement('label');
        labelEl.htmlFor = `ctl-${c.id}`;
        labelEl.textContent = label;
        labelRow.appendChild(labelEl);

        if (unit) {
            const unitSpan = document.createElement('span');
            unitSpan.className = 'control-unit';
            unitSpan.textContent = unit;
            labelRow.appendChild(unitSpan);
        }

        const inputGroup = document.createElement('div');
        inputGroup.className = 'control-input-group';

        const rangeEl = document.createElement('input');
        rangeEl.type = 'range';
        rangeEl.id = `ctl-${c.id}`;
        rangeEl.min = c.min;
        rangeEl.max = c.max;
        rangeEl.step = c.step;
        rangeEl.value = c.value;

        const numEl = document.createElement('input');
        numEl.type = 'number';
        numEl.id = `ctl-${c.id}-num`;
        numEl.className = 'control-number';
        numEl.min = c.min;
        numEl.max = c.max;
        numEl.step = c.step;
        numEl.value = c.value;
        numEl.setAttribute('aria-label', `${label} (${tEngine('engine.exactValue', 'exact value')})`);

        inputGroup.appendChild(rangeEl);
        inputGroup.appendChild(numEl);

        row.appendChild(labelRow);
        row.appendChild(inputGroup);
        panel.appendChild(row);

        // Dragging the slider always stays within bounds (native behaviour).
        rangeEl.addEventListener('input', () => {
            const v = parseFloat(rangeEl.value);
            simEngineState[c.id] = v;
            numEl.value = v;
            renderSimChart(sim);
        });

        // Typing a value updates live as soon as it parses, without
        // hard-clamping mid-keystroke (so typing "45" doesn't get cut
        // off after the first digit) — it snaps into range on blur.
        numEl.addEventListener('input', () => {
            const v = parseFloat(numEl.value);
            if (!isNaN(v)) {
                simEngineState[c.id] = v;
                rangeEl.value = clamp(v, c.min, c.max);
                renderSimChart(sim);
            }
        });
        numEl.addEventListener('blur', () => {
            const v = parseFloat(numEl.value);
            const clamped = isNaN(v) ? c.value : clamp(v, c.min, c.max);
            numEl.value = clamped;
            rangeEl.value = clamped;
            simEngineState[c.id] = clamped;
            renderSimChart(sim);
        });
    });

    // Textbook pages (js/flipbook.js), only for a lab that has a book: they
    // have their own dock tab (above the sliders on a page without the dock)
    // and open on the page the student last read.
    if (typeof flipbookAvailable === 'function' && flipbookAvailable(sim)) {
        const book = renderFlipbook(sim);
        const first = panel.querySelector('.predict-card, .control-row');
        const card = document.getElementById('flip-card');
        if (card) { document.getElementById('flip-body').replaceChildren(book); card.classList.remove('hidden'); }
        else panel.insertBefore(book, first || null);
        flipbookRestore(sim);
    }

    applyControlVisibility(sim);
    if (sim.predict) resetPredictCard(sim);
}

// ── generic PREDICT card for `mode: 'simulator'` sims ──────────
// Opt-in via `sim.predict = { controlId, prompt, choices:[{value,label}],
// evaluate(beforeMetrics, afterMetrics) => value|null }`. Unlike the
// Graph Lab predict gate (which gates a discrete scenario click), this
// tracks a CONTINUOUS slider: the student picks a trend guess ("will |Ed|
// go up or down?"), then the guess auto-resolves the first time they
// actually move `controlId` away from its value when the card was shown —
// comparing `evaluate()`'s own verdict (computed from the sim's own live
// compute() output before/after, never a separately-authored answer) to
// what they picked. `evaluate` returning null (e.g. the student switched
// to a different mode of a `select` control first) leaves the card
// pending rather than resolving on a question that no longer applies.
let predictState = null;
// Read-only view for econsimState(): a simulator sim's controls and its
// PREDICT card (pending → guessed → resolved).
if (typeof registerStateObserver === 'function') registerStateObserver('simulator', () => ({
    controls: Object.assign({}, simEngineState),
    predictCard: predictState ? (predictState.resolved ? 'resolved' : predictState.guess ? 'guessed' : 'pending') : 'none'
}));

function resetPredictCard(sim) {
    const card = document.getElementById('predict-card');
    if (!card || !sim.predict) return;
    const cfg = sim.predict;
    let initialMetrics;
    try {
        const r = typeof sim.compute === 'function' ? sim.compute(Object.assign({}, simEngineState)) : null;
        initialMetrics = (r && r.metrics) || null;
    } catch (e) {
        initialMetrics = null;
    }
    predictState = {
        controlId: cfg.controlId,
        initialValue: simEngineState[cfg.controlId],
        initialMetrics,
        guess: null,
        resolved: false
    };
    card.innerHTML = `
        <p class="predict-prompt">🤔 ${hiPath(sim, 'predict.prompt') || cfg.prompt}</p>
        <div class="predict-choices">
            ${cfg.choices.map((c, i) => `<button type="button" class="predict-btn" data-value="${c.value}">${predictChoiceLabel(sim, i)}</button>`).join('')}
        </div>
        <div class="predict-result hidden" id="predict-result"></div>
    `;
    card.querySelectorAll('.predict-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (predictState.resolved || predictState.guess) return; // one guess per question
            predictState.guess = btn.dataset.value;
            card.querySelectorAll('.predict-btn').forEach(b => {
                b.classList.toggle('predict-btn--chosen', b === btn);
                b.disabled = true;
            });
        });
    });
}

// A PREDICT choice's label in the current language (SIM_I18N_HI[id].predict).
function predictChoiceLabel(sim, i) {
    return hiPath(sim, `predict.choices.${i}.label`) || sim.predict.choices[i].label;
}

// Called from renderSimChart() on every recompute — checks whether the
// tracked control has actually moved since the guess was made, and if so,
// grades it exactly once.
function checkPredictReveal(sim, result) {
    if (!sim.predict || !predictState || predictState.resolved || !predictState.guess) return;
    if (simEngineState[predictState.controlId] === predictState.initialValue) return; // hasn't moved yet
    const correctValue = sim.predict.evaluate(predictState.initialMetrics, (result && result.metrics) || null);
    if (correctValue === null || correctValue === undefined) return; // question doesn't apply right now — stay pending
    predictState.resolved = true;
    const resultEl = document.getElementById('predict-result');
    if (!resultEl) return;
    const correct = predictState.guess === correctValue;
    resultEl.classList.remove('hidden');
    resultEl.classList.toggle('predict-result--correct', correct);
    resultEl.classList.toggle('predict-result--wrong', !correct);
    const labelOf = v => { const i = sim.predict.choices.findIndex(c => c.value === v); return i >= 0 ? predictChoiceLabel(sim, i) : v; };
    const chosenLabel = labelOf(predictState.guess);
    const correctLabel = labelOf(correctValue);
    const hi = typeof currentLang !== 'undefined' && currentLang === 'hi';
    resultEl.innerHTML = correct
        ? (hi ? `✅ सही! आपने <b>${chosenLabel}</b> चुना — ठीक यही हुआ।` : `✅ Correct! You guessed <b>${chosenLabel}</b> — that's exactly what happened.`)
        : (hi ? `❌ पूरी तरह नहीं — आपने <b>${chosenLabel}</b> चुना, पर वास्तव में <b>${correctLabel}</b> हुआ।` : `❌ Not quite — you guessed <b>${chosenLabel}</b>, but it was actually <b>${correctLabel}</b>.`);
}

// Some controls only make sense for a particular mode of a "select"
// control (e.g. the "Price of Related Good" slider only matters when
// Elasticity Type = Cross). `showWhen: {id, equals}` on a control marks
// it as conditional; this shows/hides those rows to match current state
// without ever touching the controls that don't declare a condition.
// `equals` can be a single value (Cross-only) or an array of values (a
// control that's relevant to more than one, but not all, of the select's
// options — e.g. shown for both '3-sector' and '4-sector' but not '2').
function applyControlVisibility(sim) {
    const panel = getControlsPanel();
    if (!panel) return;
    panel.querySelectorAll('.control-row[data-show-when-id]').forEach(row => {
        const allowed = row.dataset.showWhenEquals.split(',');
        const match = allowed.includes(String(simEngineState[row.dataset.showWhenId]));
        row.classList.toggle('hidden', !match);
    });
}

function renderSimChart(sim) {
    const overlay = document.getElementById('sim-dom-overlay');
    const readingsBody = document.getElementById('readings-body');
    if (!overlay) return;

    // Snapshot the diff BEFORE recording this render's state as
    // "previous" — it names exactly what the student just moved. Computed
    // once as structured data so the HTML row and js/mima-context.js read
    // the identical list, never two independently-derived ones.
    const suppressedThisRender = suppressNextWhatChanged;
    const structuredChanges = suppressedThisRender ? [] : structuredWhatChanged(sim, prevSimEngineState, simEngineState);
    const whatChangedHTML = structuredChanges.length
        ? `<div class="reading-row whatchanged-row">🔄 <span>${tEngine('engine.whatChanged', 'What changed:')}</span> ${structuredChanges.map(c => `<b>${c.label}</b>: ${c.before} → ${c.after}`).join(', ')}</div>`
        : '';
    suppressNextWhatChanged = false;

    let result;
    let _mimaGhostedNames = [];
    if (typeof sim.customRender === 'function') {
        // Simulations that need something Plotly can't express (e.g. an
        // animated flow diagram) draw straight into the overlay div and
        // just hand back the readings HTML.
        result = sim.customRender(overlay, simEngineState) || {};
    } else if (typeof sim.compute === 'function') {
        result = sim.compute(simEngineState);
        const base = plotlyDefaultLayout();
        const layout = Object.assign({}, base, result.layout || {});
        // A shallow merge would let a simulation's own `xaxis: { title,
        // range }` silently replace (not extend) the shared axis styling
        // above — so every X/Y axis line, gridline and title font would
        // quietly disappear the moment a sim sets its own axis title.
        // Merge one level deeper for xaxis/yaxis specifically.
        layout.xaxis = styledAxisTitle(Object.assign({}, base.xaxis, (result.layout && result.layout.xaxis) || {}));
        layout.yaxis = styledAxisTitle(Object.assign({}, base.yaxis, (result.layout && result.layout.yaxis) || {}));
        // A secondary y-axis (only used by the dual-axis Market Structures
        // bar chart) isn't covered by the shared defaults above, but its
        // title still needs the same bold-legible treatment.
        if (layout.yaxis2) layout.yaxis2 = styledAxisTitle(layout.yaxis2);
        // Ghosts are drawn FIRST so the live curves sit on top of them,
        // and only on a real transition (never the first render of a sim,
        // and never a repaint with unchanged controls such as a language
        // toggle). A sim that already draws its own before/after geometry
        // opts out with `autoGhost: false` rather than stacking two
        // different "previous" references on one chart.
        const isTransition = !suppressedThisRender && prevSimResult && whatChangedHTML;
        const ghosts = (isTransition && sim.autoGhost !== false && typeof buildGhostTraces === 'function')
            ? buildGhostTraces(prevSimResult.traces, result.traces || [])
            : [];
        // A ghost's name is "<curve name> (before)" (see buildGhostTraces) —
        // stripping that suffix gives Mima the exact list of curves that
        // moved, read from the same geometry the student sees, never
        // guessed from the sim's economics.
        // Mima speaks these names, so in Hindi mode she gets the Hindi ones.
        _mimaGhostedNames = ghosts.map(g => translateChartText(sim, String(g.name || '').replace(/ \(before\)$/, '')));
        // A lab with a live graph draws its own SVG (with its own "before"
        // bars) instead of the Plotly chart; Classic chart brings Plotly back.
        const drewLive = typeof renderLiveGraph === 'function' && renderLiveGraph(sim, overlay, null, result, isTransition ? prevSimResult : null);
        if (!drewLive && typeof Plotly !== 'undefined') {
            const shown = localizeChart(sim, ghosts.concat(result.traces || []), layout);
            fitPlotlyLayout(shown.layout, shown.traces, overlay);
            Plotly.react(overlay, shown.traces, shown.layout, { displayModeBar: false, responsive: true }).catch(() => {});
            drawChartKey(overlay);
        }
        if (sim.predict) checkPredictReveal(sim, result);
    } else {
        return;
    }

    // Pure-CSS fade so a chart update still feels alive without relying
    // on Plotly's own (fragile, async) transition engine.
    if (!(typeof lgDragging !== 'undefined' && lgDragging)) {
        overlay.classList.remove('chart-fresh');
        void overlay.offsetWidth; // force reflow to restart the animation
        overlay.classList.add('chart-fresh');
    }

    // The effect half of the causal chain. `whatChangedHTML` names what the
    // student moved; this names what the MODEL did about it — the two
    // together are the cause→effect statement the app could not make while
    // the previous result was being discarded. Computed once as structured
    // data (`effects`) and rendered from it, so js/mima-context.js can read
    // the exact same array Mima and the readings panel both speak from —
    // never a second, independently-recomputed version.
    const isRealTransition = !suppressedThisRender && whatChangedHTML && prevSimResult;
    const touchedControlIds = structuredChanges.map(c => c.id);
    const effects = (isRealTransition && typeof diffMetrics === 'function')
        ? diffMetrics(sim, prevSimResult.metrics, result.metrics, 3, touchedControlIds)
        : [];
    const effectsHTML = effects.length ? describeEffects(sim, effects) : '';

    if (readingsBody) {
        readingsBody.innerHTML = whatChangedHTML + effectsHTML + translateReadings(sim, result.readings || '');
        // Restart the highlight animation on every recompute so students
        // notice the readings actually changed.
        readingsBody.classList.remove('pulse');
        void readingsBody.offsetWidth; // force reflow to restart the CSS animation
        readingsBody.classList.add('pulse');
    }

    // A sim whose controls include a mode/view switch (e.g. Elasticity
    // Type, or Product vs Cost view) can return its own `formulas` for
    // the *current* mode, so the formula card stays relevant instead of
    // always showing every mode's formulas at once. Sims that don't
    // return this just keep the static list set once in renderSim().
    if (Array.isArray(result.formulas)) {
        const formulaBody = document.getElementById('formula-body');
        if (formulaBody) {
            formulaBody.textContent = '';
            result.formulas.forEach(f => {
                const line = document.createElement('div');
                line.className = 'formula-line';
                line.textContent = translateReadings(sim, f);
                formulaBody.appendChild(line);
            });
        }
    }

    refreshChallenge(sim, result.metrics);
    if (typeof flipbookOnUpdate === 'function') flipbookOnUpdate(sim, result.metrics);

    // Hand the SAME structured data just rendered into the readings panel
    // to Mima — never a re-derived version. See js/mima-context.js's header.
    if (typeof mimaSetSnapshot === 'function') {
        mimaSetSnapshot(sim, typeof sim.customRender === 'function' ? 'customRender' : 'simulator', {
            isFirstRender: suppressedThisRender,
            changedControls: structuredChanges,
            effects: effects,
            ghostedNames: typeof _mimaGhostedNames !== 'undefined' ? _mimaGhostedNames : [],
            allTraceNames: (result.traces || []).map(t => t.name).filter(Boolean),
            currentMetrics: result.metrics || {},
            readingsHTML: result.readings || ''
        });
    }

    // Sim-scoped AI Tutor (js/ai-tutor.js) — handed this render's own
    // metrics directly (not read back off prevSimResult, which at this
    // point still holds the PREVIOUS render's values).
    if (typeof aiTutorOnRender === 'function') aiTutorOnRender(sim, result.metrics || {});

    prevSimEngineState = Object.assign({}, simEngineState);
    // Retain the model's own output, not just the inputs that produced it.
    // Traces are kept by reference: compute() rebuilds them fresh on every
    // call, so the retained arrays are never mutated behind our back.
    prevSimResult = { traces: (result.traces || []).slice(), metrics: Object.assign({}, result.metrics) };
}

function getExamBridgeTraps(sim, isHi) {
    const id = (sim && sim.id) || '';
    const mod = (sim && sim.module) || '';
    const specific = {
        'macro-money-creation': isHi
            ? '⚠️ परीक्षक चेतावनी: कुल साख सृजन = प्रारंभिक जमा × (1/LRR)। LRR को दशमलव या प्रतिशत में सही बदलें (जैसे 20% = 0.20 → गुणक = 5)।'
            : '⚠️ Examiner Trap: Total Credit = Initial Deposit × (1/LRR). Convert LRR % carefully (e.g., 20% = 0.20 → Money Multiplier = 5).',
        'macro-govt-budget': isHi
            ? '⚠️ परीक्षक चेतावनी: राजकोषीय घाटा = कुल व्यय − उधार को छोड़कर कुल प्राप्तियाँ; प्राथमिक घाटा = राजकोषीय घाटा − ब्याज भुगतान।'
            : '⚠️ Examiner Trap: Fiscal Deficit = Total Expenditure − Total Receipts (excluding borrowings); Primary Deficit = Fiscal Deficit − Interest Payments.',
        'macro-forex': isHi
            ? '⚠️ परीक्षक चेतावनी: मुद्रा के मूल्यह्रास (Depreciation — बाजार द्वारा) और अवमूल्यन (Devaluation — सरकार द्वारा) को अलग-अलग लिखें।'
            : '⚠️ Examiner Trap: Clearly distinguish Currency Depreciation (market-driven under flexible rate) from Devaluation (government-driven under fixed rate).',
        'gl-forex-determination': isHi
            ? '⚠️ परीक्षक चेतावनी: विदेशी मुद्रा की माँग और विनिमय दर में विपरीत संबंध होता है, जबकि पूर्ति और विनिमय दर में धनात्मक संबंध होता है।'
            : '⚠️ Examiner Trap: Demand for forex slopes downward (inverse to exchange rate) while Supply slopes upward (direct relation).',
        'macro-inflation-gap': isHi
            ? '⚠️ परीक्षक चेतावनी: स्फीतिक अंतराल (AD > AS at full employment) को ठीक करने के लिए CRR/SLR/रेपो दर बढ़ाई जाती है और सरकारी व्यय घटाया जाता है।'
            : '⚠️ Examiner Trap: To correct an Inflationary Gap (AD > AS at full employment), raise CRR/Repo Rate and cut Government Expenditure.',
        'gl-ad-as-equilibrium': isHi
            ? '⚠️ परीक्षक चेतावनी: यदि AD > AS है, तो अनियोजित मालसूची (unplanned inventory) घटती है और उत्पादक उत्पादन बढ़ाते हैं जब तक AD = AS न हो जाए।'
            : '⚠️ Examiner Trap: When AD > AS, explicitly state that unplanned inventories fall, prompting firms to expand output until AD = AS.',
        'gl-consumption-saving': isHi
            ? '⚠️ परीक्षक चेतावनी: सम-विच्छेद बिंदु (Break-even) पर C = Y और S = 0 होता है; स्वायत्त उपभोग (c̄) के कारण S ऋणात्मक से शुरू होता है।'
            : '⚠️ Examiner Trap: At the Break-even point, C = Y and S = 0; Savings starts negative (−c̄) because autonomous consumption exists even at Y = 0.',
        'macro-national-income-methods': isHi
            ? '⚠️ परीक्षक चेतावनी: दोहरी गणना से बचने के लिए केवल अंतिम वस्तुएँ लें या मूल्य वर्धन (GVA = उत्पादन का मूल्य − मध्यवर्ती उपभोग) जोड़ें।'
            : '⚠️ Examiner Trap: Avoid double counting—include only final goods or sum Value Added (GVA = Value of Output − Intermediate Consumption).',
        'macro-basic-concepts': isHi
            ? '⚠️ परीक्षक चेतावनी: स्टॉक (समय के एक बिंदु पर, जैसे पूँजी/धन) और प्रवाह (समयावधि में, जैसे आय/निवेश) के बीच अंतर स्पष्ट करें।'
            : '⚠️ Examiner Trap: Distinguish Stock (measured at a point of time, e.g., Wealth) from Flow (measured per period of time, e.g., Income, Investment).',
        'macro-propensity': isHi
            ? '⚠️ परीक्षक चेतावनी: APC + APS = 1 तथा MPC + MPS = 1; APC > 1 हो सकता है (जब C > Y), पर MPC हमेशा 0 और 1 के बीच रहता है।'
            : '⚠️ Examiner Trap: APC + APS = 1 and MPC + MPS = 1. APC can exceed 1 (when C > Y), but MPC always lies between 0 and 1.',
        'micro-elasticity': isHi
            ? '⚠️ परीक्षक चेतावनी: मांग की कीमत लोच (Ed) में ऋणात्मक चिह्न (-) केवल कीमत और मात्रा के विपरीत संबंध को दर्शाता है; तुलना के लिए निरपेक्ष मान लें।'
            : '⚠️ Examiner Trap: The minus sign in Ed = (−) %ΔQ/%ΔP shows inverse relation; always use the absolute value when comparing elasticity.',
        'micro-elasticity-supply': isHi
            ? '⚠️ परीक्षक चेतावनी: यदि सीधी पूर्ति रेखा मूल बिंदु (Origin) से गुजरती है, तो Es = 1; Y-अक्ष को काटती है तो Es > 1; X-अक्ष को काटती है तो Es < 1।'
            : '⚠️ Examiner Trap: A straight-line supply curve through the origin has Es = 1; cutting Y-axis has Es > 1; cutting X-axis has Es < 1.',
        'micro-producer-costs': isHi
            ? '⚠️ परीक्षक चेतावनी: MC, AC और AVC दोनों को उनके न्यूनतम बिंदु पर नीचे से काटता है; TFC स्थिर रहने से AFC आयताकार अतिपरवलय (rectangular hyperbola) होता है।'
            : '⚠️ Examiner Trap: MC cuts both AC and AVC at their minimum points from below; AFC is a rectangular hyperbola because TFC is constant.',
        'gl-cost-curves': isHi
            ? '⚠️ परीक्षक चेतावनी: AC और AVC के बीच की ऊर्ध्वाधर दूरी (AFC) उत्पादन बढ़ने पर घटती जाती है, पर वे कभी आपस में नहीं मिलते।'
            : '⚠️ Examiner Trap: The vertical gap between AC and AVC equals AFC, which shrinks as output rises, so AC and AVC never intersect.',
        'micro-price-controls': isHi
            ? '⚠️ परीक्षक चेतावनी: अधिकतम कीमत सीमा (Price Ceiling) संतुलन से नीचे तय होती है (कमी उत्पन्न करती है), जबकि न्यूनतम समर्थन मूल्य (Price Floor) ऊपर तय होता है (अधिशेष)।'
            : '⚠️ Examiner Trap: Price Ceiling is set below equilibrium (creates excess demand/shortage); Price Floor is set above equilibrium (creates excess supply/surplus).',
        'micro-market-structures': isHi
            ? '⚠️ परीक्षक चेतावनी: पूर्ण प्रतियोगिता में AR = MR = P (क्षैतिज रेखा) होता है, जबकि एकाधिकार में AR वक्र नीचे की ओर झुकता है और MR उसके नीचे रहता है।'
            : '⚠️ Examiner Trap: Under Perfect Competition, AR = MR = P (horizontal); under Monopoly, AR slopes downward and MR lies below AR.',
        'micro-ppf': isHi
            ? '⚠️ परीक्षक चेतावनी: बढ़ती सीमांत अवसर लागत (MOC) के कारण PPC मूल बिंदु की ओर नतोदर (concave) होता है; संसाधन बढ़ने पर यह दाईं ओर खिसकता है।'
            : '⚠️ Examiner Trap: PPC is concave to the origin due to increasing Marginal Opportunity Cost (MOC); resource growth shifts PPC rightward.',
        'gl-ppc-drag': isHi
            ? '⚠️ परीक्षक चेतावनी: PPC के अंदर का कोई भी बिंदु संसाधनों के अल्प-उपयोग या अकुशल उपयोग (जैसे बेरोज़गारी) को दर्शाता है, जबकि बाहर का बिंदु अप्राप्य (unattainable) है।'
            : '⚠️ Examiner Trap: Any point inside the PPC shows under-utilisation or inefficient use of resources (e.g., unemployment); any point outside is unattainable with current resources.',
        'gl-demand-movement-shift': isHi
            ? '⚠️ परीक्षक चेतावनी: अपनी कीमत बदलने पर वक्र पर संचलन (विस्तार/संकुचन) होता है; आय या संबंधित वस्तु की कीमत बदलने पर वक्र का खिसकाव (वृद्धि/कमी) होता है।'
            : '⚠️ Examiner Trap: Own-price change causes Movement (Extension/Contraction); income or related-good price change causes Shift (Increase/Decrease).',
        'gl-supply-movement-shift': isHi
            ? '⚠️ परीक्षक चेतावनी: वस्तु की अपनी कीमत से पूर्ति में संचलन होता है, जबकि आगत कीमत, तकनीक या कर बदलने पर पूर्ति वक्र खिसकता है।'
            : '⚠️ Examiner Trap: Own-price change causes Movement along Supply; input costs, technology, or taxes cause a Shift of the Supply curve.',
        'gl-market-equilibrium-shifts': isHi
            ? '⚠️ परीक्षक चेतावनी: जब माँग और पूर्ति दोनों समान अनुपात में बढ़ें, तो संतुलन मात्रा बढ़ती है पर संतुलन कीमत अपरिवर्तित रहती है।'
            : '⚠️ Examiner Trap: When both Demand and Supply increase equally, equilibrium quantity rises while equilibrium price remains unchanged.',
        'gl-consumer-equilibrium-ic': isHi
            ? '⚠️ परीक्षक चेतावनी: उपभोक्ता संतुलन के लिए दो शर्तें लिखें: (1) MRS_xy = P_x / P_y (स्पर्श बिंदु), और (2) संतुलन पर IC मूल बिंदु की ओर उन्नतोदर (convex) हो।'
            : '⚠️ Examiner Trap: State both conditions for Consumer Equilibrium: (1) MRS_xy = P_x/P_y (tangency), and (2) IC must be convex to the origin.',
        'micro-indifference-curve': isHi
            ? '⚠️ परीक्षक चेतावनी: दो उदासीनता वक्र कभी एक-दूसरे को नहीं काटते; ऊँचा IC हमेशा अधिक संतुष्टि के स्तर को दर्शाता है।'
            : '⚠️ Examiner Trap: Two Indifference Curves can never intersect; a higher IC always represents a higher level of satisfaction.',
        'micro-revenue-producer-equilibrium': isHi
            ? '⚠️ परीक्षक चेतावनी: उत्पादक संतुलन (MR = MC) के लिए यह भी लिखें कि संतुलन के बाद MC बढ़ता हुआ होना चाहिए (MC cuts MR from below)।'
            : '⚠️ Examiner Trap: For Producer Equilibrium (MR = MC), also state the second-order condition: MC must be rising (MC cuts MR from below).',
        'gl-revenue-producer-eq': isHi
            ? '⚠️ परीक्षक चेतावनी: केवल MR = MC लिखना पर्याप्त नहीं है; यदि MC गिर रहा है तो वह लाभ अधिकतम करने वाला बिंदु नहीं है।'
            : '⚠️ Examiner Trap: Writing MR = MC alone is incomplete; if MC is falling, profit is not maximised—MC must cut MR from below.',
        'stats-correlation': isHi
            ? '⚠️ परीक्षक चेतावनी: कार्ल पियर्सन सहसंबंध गुणांक (r) हमेशा −1 से +1 के बीच रहता है और यह इकाइयों से स्वतंत्र (unit-free) होता है।'
            : '⚠️ Examiner Trap: Karl Pearson’s r always lies between −1 and +1 and is completely independent of units of measurement.',
        'stats-index-numbers': isHi
            ? '⚠️ परीक्षक चेतावनी: सरल समूही विधि में सूत्र (ΣP₁ ÷ ΣP₀) × 100 है; ऊपर चालू वर्ष लिखें। सूचकांक 118 का अर्थ है आधार वर्ष से 18% वृद्धि, 118% नहीं।'
            : '⚠️ Examiner Trap: In the Simple Aggregative Method the current year goes on top: (ΣP₁ ÷ ΣP₀) × 100. An index of 118 means an 18% rise since the base year, not 118%.',
        'stats-central-tendency-grouped': isHi
            ? '⚠️ परीक्षक चेतावनी: माध्यिका में cf माध्यिका वर्ग से पहले वाले वर्ग की संचयी आवृत्ति है, माध्यिका वर्ग की नहीं।'
            : '⚠️ Examiner Trap: In the median formula, cf is the cumulative frequency of the class before the median class.',
        'stats-time-series': isHi
            ? '⚠️ परीक्षक चेतावनी: आलेख का शीर्षक, दोनों अक्षों के नाम और इकाई लिखें; समय हमेशा X-अक्ष पर होता है।'
            : '⚠️ Examiner Trap: Give the graph a title and label both axes with units; time always goes on the X-axis.',
        'stats-weighted-mean': isHi
            ? '⚠️ परीक्षक चेतावनी: Σwx को भारों के योग Σw से भाग दें, मदों की संख्या n से नहीं।'
            : '⚠️ Examiner Trap: Divide Σwx by the total weight Σw, not by the number of items n.',
        'stats-wpi-cpi-iip': isHi
            ? '⚠️ परीक्षक चेतावनी: IIP कीमत नहीं, उत्पादन की मात्रा मापता है। WPI में सेवाएँ नहीं होतीं, CPI में होती हैं।'
            : '⚠️ Examiner Trap: IIP measures the quantity of output, not prices. WPI has no services; CPI includes them.',
        'ied-five-year-plans': isHi
            ? '⚠️ परीक्षक चेतावनी: 1950–1990 की योजनाओं के चार दीर्घकालिक लक्ष्य लिखें: संवृद्धि, आधुनिकीकरण, आत्मनिर्भरता और समता (Growth, Modernisation, Self-reliance, Equity)।'
            : '⚠️ Examiner Trap: State all four long-term goals of Five-Year Plans (1950–1990): Growth, Modernisation, Self-reliance, and Equity.',
        'ied-comparison-neighbours': isHi
            ? '⚠️ परीक्षक चेतावनी: भारत, चीन और पाकिस्तान की तुलना में 1978 (चीन सुधार), 1988 (पाकिस्तान) और 1991 (भारत) के सुधार वर्षों का सही उल्लेख करें।'
            : '⚠️ Examiner Trap: Cite exact reform years when comparing India (1991), China (1978), and Pakistan (1988) along with HDI/GDP indicators.'
    };
    if (specific[id]) return specific[id];
    if (mod === 'stats') {
        return isHi
            ? '⚠️ परीक्षक चेतावनी: सांख्यिकी के प्रश्नों में सूत्र लिखना, मान प्रतिस्थापित करना और अंतिम उत्तर के साथ इकाई (unit) लिखना अनिवार्य है।'
            : '⚠️ Examiner Trap: In Statistics, always write the formula first, show step-by-step substitution, and state the final unit.';
    }
    if (mod === 'india') {
        return isHi
            ? '⚠️ परीक्षक चेतावनी: भारतीय अर्थव्यवस्था के उत्तरों में वर्ष (जैसे 1950, 1991), नीति का नाम और आँकड़ों/तथ्यों का उल्लेख अवश्य करें।'
            : '⚠️ Examiner Trap: In Indian Economic Development, anchor every point with exact years (e.g., 1950, 1991), policy names, and data.';
    }
    return isHi
        ? '⚠️ परीक्षक चेतावनी: वक्र के साथ संचलन (Movement) और वक्र के खिसकाव (Shift) को कभी न मिलाएँ; अक्षों पर इकाइयाँ अवश्य लिखें।'
        : '⚠️ Examiner Trap: Never confuse Movement along a curve with Shift of a curve; always label both axes with units.';
}

function renderExamBridge(sim) {
    const body = document.getElementById('exam-bridge-body');
    if (!body || !sim) return;
    body.textContent = '';

    const isHi = typeof currentLang !== 'undefined' && currentLang === 'hi';
    const title = (typeof simField === 'function' ? simField(sim, 'title') : sim.title) || '';
    const keyIdea = (typeof simField === 'function' ? simField(sim, 'keyIdea') : sim.keyIdea) || '';
    const formulas = Array.isArray(sim.formulas) ? sim.formulas : [];
    const formulaText = formulas.length
        ? formulas.map(f => (typeof translateReadings === 'function' ? translateReadings(sim, f) : f)).join('  |  ')
        : (isHi ? 'प्रत्येक चर के बीच कारण-प्रभाव संबंध और आरेखीय संतुलन स्पष्ट करें।' : 'State the exact mathematical/diagrammatic relationship between the variables.');

    const steps = [
        {
            heading: isHi ? '1. परिभाषा एवं मुख्य सिद्धांत (1–2 अंक)' : '1. NCERT Definition & Principle (1–2 Marks)',
            text: keyIdea || (isHi
                ? `${title} की मानक NCERT परिभाषा लिखें और मुख्य मान्यताएँ स्पष्ट करें।`
                : `State the standard NCERT definition of ${title} and list its key assumptions clearly.`)
        },
        {
            heading: isHi ? '2. सूत्र एवं आरेखीय कार्यप्रणाली (2–3 अंक)' : '2. Formula & Diagrammatic Working (2–3 Marks)',
            text: formulaText
        },
        {
            heading: isHi ? '3. परीक्षा निष्कर्ष (1 अंक)' : '3. Board Exam Conclusion (1 Mark)',
            text: isHi
                ? 'अंतिम परिणाम को कारण-प्रभाव के रूप में एक सटीक वाक्य में लिखें और संतुलन बिंदु (E → E₁) का उल्लेख करें।'
                : 'Close with a crisp cause-and-effect sentence linking the variable change to the final equilibrium outcome (E → E₁).'
        }
    ];

    steps.forEach(s => {
        const div = document.createElement('div');
        div.className = 'exam-bridge-step';
        const h = document.createElement('div');
        h.className = 'exam-bridge-step-title';
        h.textContent = s.heading;
        const p = document.createElement('div');
        p.textContent = s.text;
        div.appendChild(h);
        div.appendChild(p);
        body.appendChild(div);
    });

    const trap = document.createElement('div');
    trap.className = 'exam-bridge-trap';
    trap.textContent = getExamBridgeTraps(sim, isHi);
    body.appendChild(trap);
}

function renderSim(sim) {
    renderExamBridge(sim);
    const conceptBody = document.getElementById('concept-body');
    const formulaBody = document.getElementById('formula-body');
    const canvas = document.getElementById('sim-canvas');
    const overlay = document.getElementById('sim-dom-overlay');

    // Different simulations can have very different chart shapes (line vs
    // bar, one axis vs two, sankey vs cartesian, or a hand-built animated
    // SVG). Reusing a container across two incompatible renders can throw
    // deep inside Plotly's redraw code, so fully tear down whatever was
    // there whenever we switch simulations. Slider-driven updates *within*
    // the same simulation skip this (they call renderSimChart directly).
    if (overlay) {
        if (overlay.data && typeof Plotly !== 'undefined') {
            Plotly.purge(overlay);
        } else {
            overlay.innerHTML = '';
        }
    }

    if (conceptBody) {
        const tagText = (typeof chapterTagText === 'function' && chapterTagText(sim)) || sim.chapter || '';
        const chapterTag = tagText ? `<div class="chapter-tag">📘 ${tagText}</div>` : '';
        const modeLabel = sim.mode === 'datalab'
            ? tEngine('engine.dataLabBadge', '📊 Data Lab')
            : sim.mode === 'graphlab'
                ? tEngine('engine.graphLabBadge', '📈 Graph Lab')
                : tEngine('engine.explorerBadge', '🧭 Concept Explorer');
        const modeBadge = sim.mode && sim.mode !== 'simulator'
            ? `<div class="mode-badge mode-badge--${sim.mode}">${modeLabel}</div>`
            : '';
        const enrichmentNote = hiPath(sim, 'enrichmentNote') || sim.enrichmentNote || '';
        const enrichmentTag = sim.enrichment
            ? `<div class="enrichment-tag" title="${enrichmentNote.replace(/"/g, '&quot;')}">${tEngine('engine.enrichmentTag', '✨ Enrichment — beyond the 2026–27 unit list for this topic')}</div>`
            : '';
        const concept = hiPath(sim, 'concept') || sim.concept || '';
        conceptBody.innerHTML = chapterTag + modeBadge + enrichmentTag + concept;
    }
    if (formulaBody) {
        const formulas = hiPath(sim, 'formulas') || sim.formulas || [];
        formulaBody.textContent = '';
        formulas.forEach(f => {
            const line = document.createElement('div');
            line.className = 'formula-line';
            line.textContent = f;
            formulaBody.appendChild(line);
        });
    }
    // Charts render into #sim-dom-overlay via Plotly; the raw canvas
    // underneath isn't used by any simulation, so keep it out of the way.
    if (canvas) canvas.style.display = 'none';

    // A Graph Lab stacks three bands (diagram + verdict + variable strip)
    // inside the same stage a Plotly chart alone occupies, so the stage
    // needs to be taller for it — and only for it.
    const simScreen = document.getElementById('screen-sim');
    if (simScreen) simScreen.classList.toggle('screen-sim-graphlab', sim.mode === 'graphlab');
    // The circular-flow diagram is a fixed 500x390 drawing: give it a stage tall enough to show it at a readable size.
    if (simScreen) simScreen.classList.toggle('screen-sim-flow', sim.id === 'macro-gdp');
    // Plain Simulator-mode sims are the only ones that fill #controls-panel
    // with the slider-per-row `.control-row` markup buildControls() below
    // produces — Data Labs put a table there and Explorers put nav/cards,
    // so this class scopes the compact multi-column control grid (see
    // css/styles.css) to exactly the layout it was designed for.
    if (simScreen) simScreen.classList.toggle('screen-sim-compact-controls', !sim.mode || sim.mode === 'simulator');

    const flipCard = document.getElementById('flip-card');
    if (flipCard) { flipCard.classList.add('hidden'); document.getElementById('flip-body').textContent = ''; }

    simEngineState = {};
    prevSimEngineState = {};
    prevSimResult = null;
    suppressNextWhatChanged = true;
    if (typeof mimaClearSnapshot === 'function') mimaClearSnapshot();
    if (typeof aiTutorOnSimSwitch === 'function') aiTutorOnSimSwitch(sim);
    renderPractice(sim);
    renderChallengeShell(sim);
    renderTLM(sim);
    // Cutaway scene (js/cutaway.js) for a lab that has one; it also clears
    // the last lab's scene, so call it for every lab.
    if (typeof cutawayMount === 'function') cutawayMount(sim);

    if (sim.mode === 'graphlab' && typeof renderGraphLab === 'function') {
        // Graph Labs render their own SVG diagram and put their variable
        // strip directly under it (see js/graph-lab-engine.js) — they only
        // use #controls-panel for optional scenario presets, so unlike the
        // other modes it is cleared by the Graph Lab engine itself.
        renderGraphLab(sim);
    } else if (sim.mode === 'datalab' && typeof renderDataLab === 'function') {
        const panel = getControlsPanel();
        if (panel) { panel.innerHTML = ''; panel.classList.remove('hidden'); }
        renderDataLab(sim, overlay);
    } else if (sim.mode === 'explorer' && typeof renderExplorer === 'function') {
        const panel = getControlsPanel();
        if (panel) { panel.innerHTML = ''; panel.classList.remove('hidden'); }
        renderExplorer(sim, overlay);
    } else {
        const panel = getControlsPanel();
        if (panel) panel.classList.remove('hidden');
        buildControls(sim);
        renderSimChart(sim);
    }
}
