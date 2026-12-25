// ══════════════════════════════════════════════════════════════
// GRAPH LAB engine — `mode: 'graphlab'`.
//
// Why this exists (and why it isn't Plotly):
// The CBSE / Sandeep Garg textbook diagram is a *specific visual genre* —
// black axes with arrowheads and an "O" origin, curves labelled DD / SS /
// D₁D₁ at their far end, an equilibrium point with DOTTED projection lines
// down to OP and OQ on the axes, and labelled arrows naming the movement
// ("Expansion") or the shift ("Increase in Demand"). Plotly draws data;
// it does not draw that. So Graph Labs render hand-built SVG that matches
// the book, and — the part no chart library gives you — let the student
// GRAB the curve or the point and move it, which is the only way the
// movement-vs-shift distinction ever actually lands.
//
// A sim opts in with `mode: 'graphlab'` and a `graphLab` config:
//   graphLab: {
//     x: { label, min, max },      // data-space bounds of the plot area
//     y: { label, min, max },
//     vars: [{ id, label, min, max, step, value, unit?, group?, hint? }],
//     groupLabels: { price?, other? },   // headings for the two chip groups;
//         // defaults name the movement-vs-shift distinction, which only the
//         // demand/supply/market labs actually mean — everything else should
//         // say what ITS two groups of variables really are.
//         // `group: 'price'` marks an OWN-PRICE variable (its change causes a
//         // MOVEMENT along the curve); anything else is a non-price
//         // determinant (its change causes a SHIFT). The verdict engine and
//         // the variable strip both colour-code on this.
//     model(v) => {
//       curves:  [{ id, label, pts:[[x,y],…], color, dash?, width?, labelAt? }],
//       points:  [{ id, x, y, label?, color?, drop?, sub? }],
//       arrows:  [{ from:[x,y], to:[x,y], label?, color?, bend?, labelDx?, labelDy?,
//                   labelAt? }],  labelAt: 'top-left' puts the chip just above
//                   and left of the arrow's upper end (or, near the Y-axis,
//                   below and right of its lower end) instead of on its
//                   midpoint — for short arrows between two rising lines,
//                   where a midpoint chip would sit on top of both lines.
//       handles: [{ id, x, y, bind, axis:'x'|'y', k?, invert?, shape?, hint? }],
//       verdict: { kind, title, detail },   // rendered under the graph
//       readings:[{ label, value }] | 'html',
//       formulas:[…]?, metrics:{}?
//     },
//     predict?: true   // opt-in PREDICT gate (see glOpenPredictGate below):
//         // clicking a scenario preset asks the student to guess
//         // verdict.kind (none/movement/shift/both) BEFORE it applies,
//         // rather than applying it immediately. Requires `scenarios` to
//         // be declared too — it has nothing to gate otherwise. Direct
//         // handle-dragging is never gated (that stays instant, per the
//         // tested drag contract every Graph Lab relies on).
//   }
//
// A `handle` is the draggable affordance. Dragging it along `axis` by Δ data
// units writes `vars[bind] = start + Δ/k` (k = data units per one unit of the
// bound variable; `invert` flips the sign), clamped to that var's min/max and
// snapped to its step. That one rule covers every drag in every Graph Lab —
// dragging a whole curve sideways (shift), dragging a point along a curve
// (movement), dragging an intercept, dragging a budget line. No per-sim
// drag code.
//
// Renders into the same #sim-dom-overlay / #readings-body surfaces as the
// simulator and Data Lab engines, so a Graph Lab is the same app. The
// variable strip is a compact chip list built with the shell; osGraphDock()
// (js/one-screen.js) then seats it in the dock beside the diagram, so both
// are on screen together. In fullscreen it goes back under the diagram.
// ══════════════════════════════════════════════════════════════

const GL_PAD = { t: 26, r: 118, b: 62, l: 78 };
const GL_W = 880;
const GL_H = 430;

let glState = {};
let glPrevState = {};
let glSim = null;
let glDrag = null;
let glSnapshot = null;      // "before" state, for the ghost/original curve
let glShowGhost = true;

function glVar(sim, id) {
    return (sim.graphLab.vars || []).find(v => v.id === id) || null;
}

function glClamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

function glSnap(val, step) {
    if (!step) return val;
    const s = Math.round(val / step) * step;
    // Kill float dust like 3.0000000000000004 that would otherwise show
    // up in a reading or a "what changed" line.
    const dec = (String(step).split('.')[1] || '').length;
    return parseFloat(s.toFixed(dec));
}

// A graphLab string field, translated when the sim carries a matching
// `hi.graphLab.…` entry (same mechanism as hiPath elsewhere), else English.
// Text drawn inside the diagram (axis titles, curve/point/arrow labels,
// ticks, handle hints) in Hindi mode: the lab's GL_DIAGRAM_HI pairs from
// js/i18n_hi_diagram.js, longest first, applied to the model's own text —
// numbers inside a label pass through untouched.
function glDiagramText(text, sim) {
    if (text == null) return text;
    const id = (sim || glSim || {}).id;
    if (typeof currentLang === 'undefined' || currentLang !== 'hi' || typeof GL_DIAGRAM_HI === 'undefined' || !GL_DIAGRAM_HI[id]) return text;
    let out = String(text);
    GL_DIAGRAM_HI[id].slice().sort((a, b) => b[0].length - a[0].length)
        .forEach(([en, hi]) => { if (out.includes(en)) out = out.split(en).join(hi); });
    return out;
}

function glT(path, fallback) {
    if (typeof hiPath !== 'function') return fallback;
    return hiPath(glSim, `graphLab.${path}`) || fallback;
}

// ── data-space ⇄ svg-space ────────────────────────────────────
function glScales(cfg) {
    const xw = (cfg.x.max - cfg.x.min) || 1;
    const yw = (cfg.y.max - cfg.y.min) || 1;
    const pw = GL_W - GL_PAD.l - GL_PAD.r;
    const ph = GL_H - GL_PAD.t - GL_PAD.b;
    return {
        sx: x => GL_PAD.l + ((x - cfg.x.min) / xw) * pw,
        sy: y => GL_PAD.t + ph - ((y - cfg.y.min) / yw) * ph,
        // Inverse — used by the drag handler to turn a pixel delta back
        // into a delta in the units the student is actually reasoning about.
        ix: px => cfg.x.min + ((px - GL_PAD.l) / pw) * xw,
        iy: py => cfg.y.min + ((GL_PAD.t + ph - py) / ph) * yw,
        pw, ph
    };
}

function glEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── SVG pieces, in the textbook's own visual language ─────────
function glAxes(cfg, s) {
    const x0 = s.sx(cfg.x.min), y0 = s.sy(cfg.y.min);
    const xEnd = GL_W - GL_PAD.r + 26, yEnd = GL_PAD.t - 14;
    // When the y-range dips below zero (Saving is negative below break-even) the
    // horizontal axis belongs at y = 0, where the origin O is — not at the bottom
    // of the plot, where it would read as "Saving = −100".
    const yZero = cfg.y.min < 0 && cfg.y.max > 0 ? s.sy(0) : y0;
    // On a phone the labels are drawn larger, so the title lies flat at the top
    // of its axis (as on paper) and leaves the margin to the price labels.
    const flat = typeof osNarrow !== 'undefined' && osNarrow.matches;
    const yTitle = flat
        ? `<text class="gl-axis-title" x="${x0 + 12}" y="16">${glEsc(glDiagramText(cfg.y.label).replace(/→\s*$/, '↑'))}</text>`
        : `<text class="gl-axis-title" x="${x0 - 50}" y="${(y0 + yEnd) / 2}" text-anchor="middle"
          transform="rotate(-90 ${x0 - 50} ${(y0 + yEnd) / 2})">${glEsc(glDiagramText(cfg.y.label))}</text>`;
    return `
    <line class="gl-axis" x1="${x0}" y1="${yZero}" x2="${xEnd}" y2="${yZero}" marker-end="url(#gl-axis-arrow)"></line>
    <line class="gl-axis" x1="${x0}" y1="${y0}" x2="${x0}" y2="${yEnd}" marker-end="url(#gl-axis-arrow)"></line>
    <text class="gl-origin" x="${x0 - 13}" y="${yZero + 17}">O</text>
    <text class="gl-axis-title" x="${(x0 + xEnd) / 2}" y="${y0 + 44}" text-anchor="middle">${glEsc(glDiagramText(cfg.x.label))}</text>
    ${yTitle}`;
}

function glCurve(c, s) {
    const pts = (c.pts || []).filter(p => isFinite(p[0]) && isFinite(p[1]));
    if (pts.length < 2) return '';
    const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${s.sx(p[0]).toFixed(1)} ${s.sy(p[1]).toFixed(1)}`).join(' ');
    const last = pts[pts.length - 1];
    const at = c.labelAt === 'start' ? pts[0] : last;
    let lx = s.sx(at[0]) + (c.labelDx || 8);
    let ly = s.sy(at[1]) + (c.labelDy || -6);
    let anchor = '';
    // A label too wide for the right-hand margin ("D (forex demand)") would run off
    // the diagram or be struck through by its own curve. Right-align it to the end
    // of the curve instead, on the side the curve is NOT on.
    if (c.label && !c.labelDx && !c.labelDy && c.labelAt !== 'start' && pts.length > 1) {
        const room = GL_W - 6 - s.sx(at[0]);
        if (String(glDiagramText(c.label)).length * 6.6 > room) {
            const prev = pts[pts.length - 2];
            const rising = s.sy(last[1]) < s.sy(prev[1]);
            lx = s.sx(at[0]) - 4; ly = s.sy(at[1]) + (rising ? -10 : 18); anchor = ' text-anchor="end"';
        }
    }
    const dash = c.dash ? ` stroke-dasharray="${c.dash}"` : '';
    const label = c.label
        ? `<text class="gl-curve-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}"${anchor} fill="${c.color}">${glEsc(glDiagramText(c.label))}</text>` : '';
    return `<path class="gl-curve" d="${d}" stroke="${c.color}" stroke-width="${c.width || 2.8}"${dash}
             opacity="${c.opacity == null ? 1 : c.opacity}"></path>${label}`;
}

// The equilibrium/reference point plus its dotted drop-lines to both
// axes and the OP / OQ readings on the axes themselves — the single most
// recognisable feature of a textbook economics diagram, and the thing
// students are asked to reproduce in the exam.
function glPoint(p, s, cfg) {
    const px = s.sx(p.x), py = s.sy(p.y);
    const x0 = s.sx(cfg.x.min), y0 = s.sy(cfg.y.min);
    const col = p.color || '#1e1b3a';
    let out = '';
    if (p.drop !== false) {
        out += `<line class="gl-drop" x1="${px}" y1="${py}" x2="${x0}" y2="${py}" stroke="${col}"></line>
                <line class="gl-drop" x1="${px}" y1="${py}" x2="${px}" y2="${y0}" stroke="${col}"></line>`;
        if (p.yTick !== false) out += `<text class="gl-tick" x="${x0 - 8}" y="${py + 4}" text-anchor="end" fill="${col}">${glEsc(glDiagramText(p.yTick || p.y))}</text>`;
        if (p.xTick !== false) out += `<text class="gl-tick" x="${px}" y="${y0 + 17}" text-anchor="middle" fill="${col}">${glEsc(glDiagramText(p.xTick || p.x))}</text>`;
    }
    out += `<circle class="gl-point" cx="${px}" cy="${py}" r="5.2" fill="${col}"></circle>`;
    if (p.label) out += `<text class="gl-point-label" x="${px + (p.labelDx || 9)}" y="${py + (p.labelDy || -9)}" fill="${col}">${glEsc(glDiagramText(p.label))}</text>`;
    if (p.sub) out += `<text class="gl-point-sub" x="${px + (p.labelDx || 9)}" y="${py + (p.labelDy || -9) + 13}" fill="${col}">${glEsc(glDiagramText(p.sub))}</text>`;
    return out;
}

// A labelled arrow — used for BOTH "this curve shifted right" and
// "you moved along the curve", which is exactly the pair of ideas the
// syllabus asks students to tell apart.
function glArrow(a, s) {
    const x1 = s.sx(a.from[0]), y1 = s.sy(a.from[1]);
    const x2 = s.sx(a.to[0]), y2 = s.sy(a.to[1]);
    const col = a.color || '#6d28d9';
    const bend = a.bend || 0;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const cx = mx + (-dy / len) * bend, cy = my + (dx / len) * bend;
    const d = bend ? `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}` : `M ${x1} ${y1} L ${x2} ${y2}`;
    const id = 'gl-arrow-' + col.replace(/[^a-z0-9]/gi, '');
    let out = `<path class="gl-arrowline" d="${d}" stroke="${col}" marker-end="url(#${id})"></path>`;
    if (a.label) {
        const text = glDiagramText(a.label);
        const w = String(text).length * 5.6 + 14;
        let lx = (bend ? cx : mx) + (a.labelDx || 0);
        let ly = (bend ? cy : my) + (a.labelDy == null ? -9 : a.labelDy);
        if (a.labelAt === 'top-left') {
            // Chip's right edge 12px left of the arrow, its bottom 6px above the
            // upper end (clear of a drag handle sitting there). With two
            // rising lines that corner is empty, and so is the mirror corner
            // below-right of the lower end, which is used when the chip
            // would not fit between the arrow and the Y-axis.
            const left = Math.min(x1, x2) - 12 - w / 2;
            if (left - w / 2 >= GL_PAD.l + 2) {
                lx = left;
                ly = Math.max(GL_PAD.t + 9, Math.min(y1, y2) - 15);
            } else {
                lx = Math.max(x1, x2) + 12 + w / 2;
                ly = Math.max(y1, y2) + 15;
            }
            lx += a.labelDx || 0;
            ly += a.labelDy || 0;
        }
        out += `<g transform="translate(${lx.toFixed(1)},${ly.toFixed(1)})">
            <rect class="gl-arrow-chip" x="${(-w / 2).toFixed(1)}" y="-9" width="${w.toFixed(1)}" height="18" rx="9" stroke="${col}"></rect>
            <text class="gl-arrow-text" x="0" y="4" text-anchor="middle" fill="${col}">${glEsc(text)}</text></g>`;
    }
    return out;
}

// The grab target. Deliberately larger than it looks (an invisible fat
// hit-circle under a small visible ring) so it works with a finger on a
// phone, not just a mouse.
function glAriaValue(h) {
    const v = ((glSim && glSim.graphLab && glSim.graphLab.vars) || []).find(x => x.id === h.bind);
    const now = typeof glState !== 'undefined' && glState ? glState[h.bind] : undefined;
    if (!v || typeof now !== 'number') return '';
    return ` aria-valuenow="${now}" aria-valuemin="${v.min}" aria-valuemax="${v.max}"`;
}

function glHandle(h, s) {
    const px = s.sx(h.x), py = s.sy(h.y);
    const col = h.color || '#7c3aed';
    const cls = 'gl-handle' + (h.axis === 'y' ? ' gl-handle--y' : ' gl-handle--x');
    return `<g class="${cls}" data-handle="${glEsc(h.id)}" tabindex="0" role="slider"
               aria-label="${glEsc(glDiagramText(h.hint) || h.id)}"${glAriaValue(h)} transform="translate(${px.toFixed(1)},${py.toFixed(1)})">
        <circle class="gl-handle-hit" r="24"></circle>
        <circle class="gl-handle-halo" r="13" stroke="${col}"></circle>
        <circle class="gl-handle-dot" r="7" fill="${col}"></circle>
        <path class="gl-handle-grip" d="${h.axis === 'y' ? 'M0,-4 L0,4 M-3.5,-1.5 L0,-5 L3.5,-1.5 M-3.5,1.5 L0,5 L3.5,1.5' : 'M-4,0 L4,0 M-1.5,-3.5 L-5,0 L-1.5,3.5 M1.5,-3.5 L5,0 L1.5,3.5'}"></path>
    </g>`;
}

function glDefs() {
    const cols = ['#6d28d9', '#7c3aed', '#dc2626', '#16a34a', '#2563eb', '#ea580c', '#0891b2', '#1e1b3a', '#db2777'];
    const markers = cols.map(c => {
        const id = 'gl-arrow-' + c.replace(/[^a-z0-9]/gi, '');
        return `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="${c}"></path></marker>`;
    }).join('');
    return `<defs>${markers}
        <marker id="gl-axis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#1e1b3a"></path></marker>
    </defs>`;
}

// ── the verdict banner ────────────────────────────────────────
// The whole point of the Graph Lab: name, in the textbook's own words,
// what the student just did to the diagram.
const GL_VERDICT_TONE = {
    movement: '#2563eb', shift: '#dc2626', both: '#7c3aed', none: '#64748b'
};

// A model may return its verdict in both languages: `verdict.hi =
// {title, detail, chips}` built in the same branch, from the same numbers,
// as the English. In Hindi mode every consumer (banner, PREDICT reveal,
// Mima, Holo HUD) reads the Hindi through this one function, so they can
// never show two different languages — or two different claims.
function glLocalVerdict(verdict) {
    if (!verdict) return verdict;
    if (typeof currentLang !== 'undefined' && currentLang === 'hi' && verdict.hi) return Object.assign({}, verdict, verdict.hi);
    return verdict;
}

function glVerdictHTML(verdict) {
    if (!verdict) return '';
    verdict = glLocalVerdict(verdict);
    const tone = GL_VERDICT_TONE[verdict.kind] || GL_VERDICT_TONE.none;
    const chips = (verdict.chips || []).map(c =>
        `<span class="gl-verdict-chip" style="border-color:${tone};color:${tone}">${glEsc(c)}</span>`).join('');
    return `<div class="gl-verdict gl-verdict--${glEsc(verdict.kind || 'none')}" style="--gl-tone:${tone}">
        <div class="gl-verdict-head"><span class="gl-verdict-title">${verdict.title}</span>${chips}</div>
        ${verdict.detail ? `<div class="gl-verdict-detail">${verdict.detail}</div>` : ''}
    </div>`;
}

// ── the variable strip (below the graph, not beside it) ───────
// One compact chip per variable. Each chip is BOTH a slider and a
// horizontal scrub target: press anywhere on the chip's track and drag.
// `group: 'price'` chips are tinted as own-price (⇒ movement) and the
// rest as non-price determinants (⇒ shift), so the cause of what the
// student is about to see is colour-coded before they even move it.
function glRenderVarStrip(sim, host) {
    const vars = sim.graphLab.vars || [];
    if (!vars.length) { host.innerHTML = ''; return; }

    // The movement-vs-shift wording is right for the demand/supply/market
    // labs and actively WRONG for the others (nothing "moves along a curve"
    // when you drag Y_F on an AD–AS diagram), so any lab can name its own
    // two groups via `graphLab.groupLabels`.
    const custom = sim.graphLab.groupLabels || {};
    const groups = [
        { key: 'price', label: glT('groupLabels.price', custom.price || tEngine('gl.ownPrice', 'Own Price → movement ALONG the curve')) },
        { key: 'other', label: glT('groupLabels.other', custom.other || tEngine('gl.nonPrice', 'Other determinants → SHIFT of the curve')) }
    ];

    host.innerHTML = groups.map(g => {
        const list = vars.filter(v => (v.group === 'price' ? 'price' : 'other') === g.key);
        if (!list.length) return '';
        return `<div class="gl-var-group gl-var-group--${g.key}">
            <div class="gl-var-group-label">${glEsc(g.label)}</div>
            <div class="gl-var-chips">${list.map(v => glVarChip(sim, v)).join('')}</div>
        </div>`;
    }).join('');

    vars.forEach(v => glWireChip(sim, host, v));
}

function glVarChip(sim, v) {
    const val = glState[v.id];
    const label = hiPath(sim, `graphLab.vars.${v.id}.label`) || v.label;
    const unit = hiPath(sim, `graphLab.vars.${v.id}.unit`) || v.unit || '';
    const pct = ((val - v.min) / ((v.max - v.min) || 1)) * 100;
    return `<div class="gl-chip" id="gl-chip-${glEsc(v.id)}" data-var="${glEsc(v.id)}" title="${glEsc(hiPath(sim, `graphLab.vars.${v.id}.hint`) || v.hint || label)}">
        <div class="gl-chip-top">
            <span class="gl-chip-label">${glEsc(label)}</span>
            <span class="gl-chip-val" id="gl-val-${glEsc(v.id)}">${glFmtVar(val, v)}<em>${glEsc(unit)}</em></span>
        </div>
        <div class="gl-chip-track" data-track="${glEsc(v.id)}">
            <div class="gl-chip-fill" id="gl-fill-${glEsc(v.id)}" style="width:${pct.toFixed(1)}%"></div>
            <div class="gl-chip-knob" id="gl-knob-${glEsc(v.id)}" style="left:${pct.toFixed(1)}%"
                 role="slider" tabindex="0" aria-label="${glEsc(label)}"
                 aria-valuemin="${v.min}" aria-valuemax="${v.max}" aria-valuenow="${val}"></div>
        </div>
    </div>`;
}

function glFmtVar(val, v) {
    const dec = (String(v.step || 1).split('.')[1] || '').length;
    const s = Number(val).toFixed(dec);
    return (v.signed && val > 0 ? '+' : '') + s;
}

function glSetVar(id, value, opts) {
    const v = glVar(glSim, id);
    if (!v) return;
    const next = glSnap(glClamp(value, v.min, v.max), v.step);
    if (next === glState[id]) return;
    glState[id] = next;
    glRender(glSim, (opts && opts.silent) !== true);
}

// Keeps a chip's own readout in sync while the student is dragging the
// GRAPH (not the chip) — the two are the same variable seen two ways.
function glSyncChip(v) {
    const val = glState[v.id];
    const pct = ((val - v.min) / ((v.max - v.min) || 1)) * 100;
    const fill = document.getElementById(`gl-fill-${v.id}`);
    const knob = document.getElementById(`gl-knob-${v.id}`);
    const out = document.getElementById(`gl-val-${v.id}`);
    if (fill) fill.style.width = pct.toFixed(1) + '%';
    if (knob) { knob.style.left = pct.toFixed(1) + '%'; knob.setAttribute('aria-valuenow', String(val)); }
    if (out) {
        const unitStr = (typeof hiPath === 'function' ? hiPath(glSim, `graphLab.vars.${v.id}.unit`) : null) || v.unit || '';
        out.textContent = glFmtVar(val, v);
        const em = document.createElement('em');
        em.textContent = unitStr;
        out.appendChild(em);
    }
}

function glWireChip(sim, host, v) {
    const track = host.querySelector(`[data-track="${v.id}"]`);
    const knob = document.getElementById(`gl-knob-${v.id}`);
    if (!track) return;

    const fromClientX = clientX => {
        const r = track.getBoundingClientRect();
        const t = glClamp((clientX - r.left) / (r.width || 1), 0, 1);
        return v.min + t * (v.max - v.min);
    };

    let scrubbing = false;
    const down = e => {
        scrubbing = true;
        track.setPointerCapture && track.setPointerCapture(e.pointerId);
        glSetVar(v.id, fromClientX(e.clientX));
        e.preventDefault();
    };
    const move = e => { if (scrubbing) glSetVar(v.id, fromClientX(e.clientX)); };
    const up = e => {
        scrubbing = false;
        if (track.releasePointerCapture && e.pointerId != null) {
            try { track.releasePointerCapture(e.pointerId); } catch { /* capture already gone */ }
        }
    };
    track.addEventListener('pointerdown', down);
    track.addEventListener('pointermove', move);
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', up);

    if (knob) {
        knob.addEventListener('keydown', e => {
            const step = e.shiftKey ? v.step * 5 : v.step;
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { glSetVar(v.id, glState[v.id] + step); e.preventDefault(); }
            else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { glSetVar(v.id, glState[v.id] - step); e.preventDefault(); }
            else if (e.key === 'Home') { glSetVar(v.id, v.min); e.preventDefault(); }
            else if (e.key === 'End') { glSetVar(v.id, v.max); e.preventDefault(); }
        });
    }
}

// ── dragging the graph itself ─────────────────────────────────
function glPointerToData(svg, evt, s) {
    const pt = svg.createSVGPoint ? svg.createSVGPoint() : null;
    if (pt && svg.getScreenCTM()) {
        pt.x = evt.clientX; pt.y = evt.clientY;
        const loc = pt.matrixTransform(svg.getScreenCTM().inverse());
        return { x: s.ix(loc.x), y: s.iy(loc.y) };
    }
    // Fallback for environments without full SVG CTM support: scale the
    // bounding box against the fixed viewBox.
    const r = svg.getBoundingClientRect();
    const ux = ((evt.clientX - r.left) / (r.width || 1)) * GL_W;
    const uy = ((evt.clientY - r.top) / (r.height || 1)) * GL_H;
    return { x: s.ix(ux), y: s.iy(uy) };
}

function glWireHandles(svg, handles, s) {
    handles.forEach(h => {
        const el = svg.querySelector(`[data-handle="${h.id}"]`);
        if (!el) return;

        const begin = e => {
            const d = glPointerToData(svg, e, s);
            glDrag = {
                handle: h,
                start: h.axis === 'y' ? d.y : d.x,
                startVar: glState[h.bind]
            };
            el.classList.add('gl-handle--active');
            svg.classList.add('gl-dragging');
            el.setPointerCapture && el.setPointerCapture(e.pointerId);
            e.preventDefault();
        };
        const move = e => {
            if (!glDrag || glDrag.handle.id !== h.id) return;
            const d = glPointerToData(svg, e, s);
            const delta = (h.axis === 'y' ? d.y : d.x) - glDrag.start;
            const k = h.k == null ? 1 : h.k;
            const next = glDrag.startVar + (h.invert ? -delta : delta) / (k || 1);
            glSetVar(h.bind, next);
            e.preventDefault();
        };
        const end = e => {
            if (!glDrag || glDrag.handle.id !== h.id) return;
            glDrag = null;
            el.classList.remove('gl-handle--active');
            svg.classList.remove('gl-dragging');
            if (el.releasePointerCapture && e && e.pointerId != null) {
                try { el.releasePointerCapture(e.pointerId); } catch { /* capture already gone */ }
            }
        };

        el.addEventListener('pointerdown', begin);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
        el.addEventListener('keydown', e => {
            const v = glVar(glSim, h.bind);
            if (!v) return;
            const step = (e.shiftKey ? 5 : 1) * v.step;
            const fwd = e.key === 'ArrowRight' || e.key === 'ArrowUp';
            const back = e.key === 'ArrowLeft' || e.key === 'ArrowDown';
            if (!fwd && !back) return;
            const dir = (fwd ? 1 : -1) * (h.invert ? -1 : 1) * (h.axis === 'y' && back ? 1 : 1);
            glSetVar(h.bind, glState[h.bind] + dir * step);
            e.preventDefault();
        });
    });
}

// Curve and point labels are placed at the end of their curve, so they could run
// off the right edge ("S = −C̄ + (1−b)Y", "D (forex demand)") or stack on top of
// each other (AC / AVC / MC finish within a few pixels). After drawing, measure
// the real text boxes: pull each one back inside the diagram, then nudge any that
// still overlap an earlier label downward. Positions only — no economics.
function glDeclutterLabels(svg) {
    if (!svg || typeof svg.querySelectorAll !== 'function') return;
    const labels = Array.from(svg.querySelectorAll('.gl-curve-label, .gl-point-label, .gl-point-sub'));
    if (!labels.length) return;
    const minX = GL_PAD.l + 4, maxX = GL_W - 6, minY = GL_PAD.t + 10, maxY = GL_H - GL_PAD.b - 4;
    const placed = [];
    labels.sort((a, b) => (parseFloat(a.getAttribute('y')) || 0) - (parseFloat(b.getAttribute('y')) || 0));
    labels.forEach(t => {
        let box;
        try { box = t.getBBox(); } catch { return; }
        if (!box || !box.width) return;
        let x = parseFloat(t.getAttribute('x')) || 0, y = parseFloat(t.getAttribute('y')) || 0;
        if (box.x + box.width > maxX) x -= (box.x + box.width) - maxX;
        if (box.x < minX) x += minX - box.x;
        let top = box.y + (y - parseFloat(t.getAttribute('y')));
        const dx = x - (parseFloat(t.getAttribute('x')) || 0);
        for (let i = 0; i < 6; i++) {
            const r = { l: box.x + dx - 1, r: box.x + dx + box.width + 1, t: top - 1, b: top + box.height + 1 };
            const hit = placed.find(p => r.l < p.r && r.r > p.l && r.t < p.b && r.b > p.t);
            if (!hit) break;
            const shift = hit.b - r.t + 1;
            y += shift; top += shift;
        }
        if (top + box.height > maxY + 14) { const back = top + box.height - (maxY + 14); y -= back; top -= back; }
        if (top < minY - 10) { y += (minY - 10) - top; top = minY - 10; }
        t.setAttribute('x', x.toFixed(1)); t.setAttribute('y', y.toFixed(1));
        placed.push({ l: box.x + dx, r: box.x + dx + box.width, t: top, b: top + box.height });
    });
}

// Concept layers (read-only view filter over the model's own output —
// nothing is computed here): curves are always drawn; the equilibrium /
// reading points and the shift arrows can be peeled away so a learner
// meets the bare curves first, then adds each layer of the concept.
const glLayers = { points: true, arrows: true };

function glSvgBody(m, s, cfg) {
    return [
        glDefs(),
        `<rect class="gl-plot-bg" x="${GL_PAD.l}" y="${GL_PAD.t}" width="${s.pw}" height="${s.ph}"></rect>`,
        glAxes(cfg, s),
        (m.curves || []).map(c => glCurve(c, s)).join(''),
        glLayers.arrows ? (m.arrows || []).map(a => glArrow(a, s)).join('') : '',
        glLayers.points ? (m.points || []).map(p => glPoint(p, s, cfg)).join('') : '',
        (m.handles || []).map(h => glHandle(h, s)).join('')
    ].join('');
}

// ── the glide: discrete jumps (scenario presets, Reset) animate ─────
// Every frame is cfg.model() itself, run at variable values part-way
// between the old state and the new one — never a geometric morph of two
// pictures. So each in-between curve is a real position the model could
// draw (a demand curve sliding right passes through every intermediate
// demand curve), and the shift is SEEN happening instead of teleporting.
// Live dragging and chip scrubbing never glide: the curve must stay
// glued to the finger. Readings, verdict and Mima update instantly; only
// the diagram travels.
const GL_GLIDE_MS = 560;
let glGlide = null; // { raf, svg, vars, finish, stop }
if (typeof onSimLeave === 'function') onSimLeave(() => { glStopGlide(); glDrag = null; });
// Read-only view for econsimState(): the Graph Lab's implicit machine
// (idle / dragging / gliding) and the values the diagram is drawn from.
if (typeof registerStateObserver === 'function') registerStateObserver('graphLab', () => glSim ? {
    simId: glSim.id, vars: Object.assign({}, glState),
    phase: glDrag ? 'dragging' : glGlide ? 'gliding' : 'idle',
    dragging: glDrag ? glDrag.handle.id : null, ghostCurve: glShowGhost
} : null);

function glMotionOK() {
    return !(typeof window !== 'undefined' && typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// The vars currently ON SCREEN — mid-glide that's the in-between state,
// so a second jump starts from where the curve visibly is, not from
// where it was heading.
function glDisplayedState() {
    return glGlide ? Object.assign({}, glGlide.vars) : Object.assign({}, glPrevState);
}

function glStopGlide() {
    if (glGlide) glGlide.stop();
}

function glGlideSvg(sim, svg, from, finalBody, handles, s) {
    const cfg = sim.graphLab;
    const to = Object.assign({}, glState);
    const keys = (cfg.vars || []).map(v => v.id).filter(k =>
        typeof from[k] === 'number' && typeof to[k] === 'number' &&
        isFinite(from[k]) && isFinite(to[k]) && from[k] !== to[k]);
    const settle = () => { svg.innerHTML = finalBody; glDeclutterLabels(svg); glWireHandles(svg, handles, s); };
    if (!keys.length || !glMotionOK() || typeof requestAnimationFrame !== 'function') { settle(); return; }

    const t0 = performance.now();
    const glide = { raf: 0, svg, vars: Object.assign({}, from) };
    glide.stop = () => {
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(glide.raf);
        svg.classList.remove('gl-gliding');
        if (glGlide === glide) glGlide = null;
    };
    glide.finish = () => { glide.stop(); settle(); };
    const frame = now => {
        const p = Math.min(1, (now - t0) / GL_GLIDE_MS);
        if (p >= 1) { glide.finish(); return; }
        const e = 1 - Math.pow(1 - p, 3); // ease-out cubic
        const v = Object.assign({}, to);
        keys.forEach(k => { v[k] = from[k] + (to[k] - from[k]) * e; });
        glide.vars = v;
        let mm;
        try { mm = cfg.model(Object.assign({}, v), { prev: glPrevState, base: glSnapshot }) || {}; }
        catch (err) { glide.finish(); return; }
        svg.innerHTML = glSvgBody(mm, s, cfg);
        glide.raf = requestAnimationFrame(frame);
    };
    glGlide = glide;
    svg.classList.add('gl-gliding');
    frame(t0);
}

// ── main render ───────────────────────────────────────────────
function glRender(sim, syncChips, opts) {
    const overlay = document.getElementById('sim-dom-overlay');
    if (!overlay) return;
    const cfg = sim.graphLab;
    const s = glScales(cfg);

    let m;
    try {
        m = cfg.model(Object.assign({}, glState), { prev: glPrevState, base: glSnapshot }) || {};
    } catch (err) {
        // A model that throws must not blank the whole screen mid-drag.
        const errDiv = document.createElement('div');
        errDiv.className = 'gl-error';
        errDiv.textContent = tEngine('gl.renderError', 'Could not draw this diagram — reset and try again.');
        overlay.innerHTML = '';
        overlay.appendChild(errDiv);
        if (typeof console !== 'undefined') console.error('[graphlab]', sim.id, err);
        return;
    }

    const svgBody = glSvgBody(m, s, cfg);

    let host = overlay.querySelector('.gl-shell');
    if (!host) {
        overlay.innerHTML = `<div class="gl-shell">
            <div class="gl-canvas-wrap"><svg class="gl-svg" viewBox="0 0 ${GL_W} ${GL_H}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Economics diagram. Drag the handles, or focus a handle and use the arrow keys."></svg></div>
            <div class="gl-verdict-host" id="gl-verdict-host"></div>
            <div class="gl-var-strip" id="gl-var-strip"></div>
            <div class="gl-strip-foot">
                <span class="gl-strip-hint">${tEngine('gl.dragHint', '✋ Drag the ● handles on the diagram, or use a slider — both change the same variable.')}</span>
                <span class="gl-strip-actions">
                    <span class="gl-layers" role="group" aria-label="${tEngine('gl.layers', 'Diagram layers')}">
                        <label class="gl-layer"><input type="checkbox" id="gl-layer-points" checked> ${tEngine('gl.layerPoints', 'Points (बिंदु)')}</label>
                        <label class="gl-layer"><input type="checkbox" id="gl-layer-arrows" checked> ${tEngine('gl.layerArrows', 'Shifts (खिसकाव)')}</label>
                    </span>
                    <button type="button" class="gl-ghost-btn" id="gl-ghost-btn"></button>
                    <button type="button" class="gl-reset-btn" id="gl-reset-btn">${tEngine('engine.reset', '↺ Reset')}</button>
                </span>
            </div>
        </div>`;
        host = overlay.querySelector('.gl-shell');
        glRenderVarStrip(sim, host.querySelector('#gl-var-strip'));
        host.querySelector('#gl-reset-btn').addEventListener('click', () => {
            const from = glDisplayedState();
            (cfg.vars || []).forEach(v => { glState[v.id] = v.value; });
            glSnapshot = Object.assign({}, glState);
            glRender(sim, true, { glideFrom: from });
        });
        [['points', '#gl-layer-points'], ['arrows', '#gl-layer-arrows']].forEach(([k, sel]) => {
            const cb = host.querySelector(sel);
            cb.checked = glLayers[k];
            cb.addEventListener('change', () => { glLayers[k] = cb.checked; glRender(sim, false); });
        });
        const gb = host.querySelector('#gl-ghost-btn');
        gb.addEventListener('click', () => { glShowGhost = !glShowGhost; glRender(sim, false); });
        if (typeof holoAttach === 'function') holoAttach(host);
        if (typeof osGraphDock === 'function') osGraphDock();
        host.querySelector('.gl-svg').addEventListener('pointerdown', () => {
            if (glGlide) glGlide.finish();
        }, true);
    }

    // A revealed PREDICT answer is withdrawn the moment the diagram stops
    // showing the scenario it was about (drag, chip, Reset, story step…).
    if (predictGateMachine.state === 'revealed' && JSON.stringify(glState) !== predictGateMachine.context.revealedFor) {
        predictGateMachine.send('STALE');
    }

    const svg = host.querySelector('.gl-svg');
    // Any render supersedes a glide still in flight — otherwise its next
    // frame would paint over this one.
    const glideFrom = opts && opts.glideFrom;
    glStopGlide();
    if (glideFrom) {
        glGlideSvg(sim, svg, glideFrom, svgBody, m.handles || [], s);
    } else {
        svg.innerHTML = svgBody;
        glDeclutterLabels(svg);
        glWireHandles(svg, m.handles || [], s);
    }

    const gb = host.querySelector('#gl-ghost-btn');
    if (gb) {
        gb.textContent = glShowGhost
            ? tEngine('gl.ghostOn', '👻 Original curve: ON')
            : tEngine('gl.ghostOff', '👻 Original curve: OFF');
        gb.classList.toggle('gl-ghost-btn--on', glShowGhost);
    }

    const vh = host.querySelector('#gl-verdict-host');
    if (vh) vh.innerHTML = glVerdictHTML(m.verdict);
    if (typeof holoUpdate === 'function') holoUpdate(host, m);

    if (syncChips !== false) (cfg.vars || []).forEach(v => glSyncChip(v));

    const structuredChanges = typeof structuredWhatChanged === 'function'
        ? structuredWhatChanged({
            // Same label the chip shows (Hindi in Hindi mode), so the
            // "🔄 बदलाव" line and Mima name the control the student sees.
            controls: cfg.vars.map(v => Object.assign({}, v, { label: hiPath(sim, `graphLab.vars.${v.id}.label`) || v.label }))
        }, glPrevState, glState) : [];

    const readingsBody = document.getElementById('readings-body');
    if (readingsBody) {
        const rows = Array.isArray(m.readings)
            ? m.readings.map(r => `<div class="reading-row"><span>${r.label}</span><b>${r.value}</b></div>`).join('')
            : (m.readings || '');
        const changed = structuredChanges.length
            ? `<div class="reading-row whatchanged-row">🔄 <span>${tEngine('engine.whatChanged', 'What changed:')}</span> ${structuredChanges.map(c => `<b>${c.label}</b>: ${c.before} → ${c.after}`).join(', ')}</div>`
            : '';
        readingsBody.innerHTML = changed + (typeof translateReadings === 'function' ? translateReadings(sim, rows) : rows);
        readingsBody.classList.remove('pulse');
        void readingsBody.offsetWidth;
        readingsBody.classList.add('pulse');
    }

    // Hand Mima the SAME verdict (movement/shift/both/none) the banner
    // above just rendered — cfg.model()'s own verdict.kind, never a
    // separate guess about what kind of change this was.
    if (typeof mimaSetSnapshot === 'function') {
        mimaSetSnapshot(sim, 'graphlab', {
            isFirstRender: !structuredChanges.length,
            changedControls: structuredChanges,
            verdict: glLocalVerdict(m.verdict) || null,
            currentMetrics: m.metrics || {},
            readingsHTML: Array.isArray(m.readings) ? '' : (m.readings || '')
        });
    }

    if (Array.isArray(m.formulas)) {
        const fb = document.getElementById('formula-body');
        if (fb) {
            fb.textContent = '';
            m.formulas.forEach(f => {
                const line = document.createElement('div');
                line.className = 'formula-line';
                line.textContent = typeof translateReadings === 'function' ? translateReadings(sim, f) : f;
                fb.appendChild(line);
            });
        }
    }

    if (typeof refreshChallenge === 'function') refreshChallenge(sim, m.metrics);
    glPrevState = Object.assign({}, glState);
}

// Entry point called by sim-engine.js's renderSim() for `mode: 'graphlab'`.
function renderGraphLab(sim) {
    glStopGlide();
    predictGateMachine.send('RESET');
    glSim = sim;
    glDrag = null;
    glShowGhost = true;
    glState = {};
    (sim.graphLab.vars || []).forEach(v => { glState[v.id] = v.value; });
    glPrevState = Object.assign({}, glState);
    glSnapshot = Object.assign({}, glState);

    // The variable strip lives under the graph, so #controls-panel carries
    // only the lab's own scenario presets (if any) — or nothing at all.
    const panel = document.getElementById('controls-panel');
    if (panel) {
        panel.innerHTML = '';
        if ((sim.graphLab.scenarios || []).length) glRenderScenarios(sim, panel);
        else panel.classList.add('hidden');
    }
    glRender(sim, true);
    // After the shell exists: the story card mounts inside it.
    if (typeof storyRenderLauncher === 'function') storyRenderLauncher(sim, panel);
    if (typeof osGraphDock === 'function') osGraphDock(); // sliders sit beside the diagram
}

// One-tap "show me the exam question" presets. Each sets several variables
// at once — the fastest path from a textbook question to its diagram.
function glRenderScenarios(sim, panel) {
    panel.classList.remove('hidden');
    const header = document.createElement('div');
    header.className = 'controls-panel-header collapsible-header';
    header.dataset.panelKey = 'controls';
    header.setAttribute('role', 'button');
    header.setAttribute('tabindex', '0');
    const headerTitle = document.createElement('span');
    headerTitle.textContent = tEngine('gl.scenarios', '🎬 Textbook Scenarios');
    const headerChevron = document.createElement('span');
    headerChevron.className = 'panel-chevron';
    headerChevron.setAttribute('aria-hidden', 'true');
    headerChevron.textContent = '⌄';
    header.appendChild(headerTitle);
    header.appendChild(headerChevron);
    panel.appendChild(header);

    const hint = document.createElement('p');
    hint.className = 'controls-panel-hint';
    hint.textContent = tEngine('gl.scenariosHint', 'One tap sets up a standard exam case on the diagram. Then drag the handles yourself to see why the answer is what it is.');
    panel.appendChild(hint);

    const wrap = document.createElement('div');
    wrap.className = 'gl-scenario-grid';
    (sim.graphLab.scenarios || []).forEach((sc, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gl-scenario-btn';
        const label = hiPath(sim, `graphLab.scenarios.${i}.label`) || sc.label;
        const note = hiPath(sim, `graphLab.scenarios.${i}.note`) || sc.note || '';
        const labelSpan = document.createElement('span');
        labelSpan.className = 'gl-scenario-label';
        labelSpan.textContent = label;
        btn.appendChild(labelSpan);
        if (note) {
            const noteSpan = document.createElement('span');
            noteSpan.className = 'gl-scenario-note';
            noteSpan.textContent = note;
            btn.appendChild(noteSpan);
        }
        const applyScenario = () => {
            const from = glDisplayedState();
            (sim.graphLab.vars || []).forEach(v => { glState[v.id] = v.value; });
            Object.keys(sc.set || {}).forEach(k => { glState[k] = sc.set[k]; });
            glSnapshot = Object.assign({}, glState);
            // A preset is a jump, not a drag — re-baseline "previous" so the
            // verdict describes the scenario itself, not the jump into it.
            glPrevState = Object.assign({}, glState);
            glRender(sim, true, { glideFrom: from });
        };
        btn.addEventListener('click', () => {
            if (sim.graphLab.predict) glOpenPredictGate(sim, sc, applyScenario);
            else applyScenario();
        });
        wrap.appendChild(btn);
    });
    panel.appendChild(wrap);

    if (sim.graphLab.predict) {
        const gate = document.createElement('div');
        gate.className = 'gl-predict-gate hidden';
        gate.id = 'gl-predict-gate';
        panel.appendChild(gate);
    }

    if (typeof initPanelCollapse === 'function') initPanelCollapse(panel, header, 'controls', false);
}

// Computes what a scenario WOULD produce, without touching live glState —
// so the predict gate can ask "what will happen?" using the exact same
// model() a real click would run, never a separately-authored answer that
// could drift from what the diagram actually goes on to show.
function glComputeScenarioVerdict(sim, sc) {
    const trial = {};
    (sim.graphLab.vars || []).forEach(v => { trial[v.id] = v.value; });
    Object.keys(sc.set || {}).forEach(k => { trial[k] = sc.set[k]; });
    try {
        const result = sim.graphLab.model(trial, { prev: trial, base: trial }) || {};
        return result.verdict || null;
    } catch (err) {
        return null;
    }
}

// Default 4-way choice set — right for any lab using the movement/shift/
// both/none vocabulary (glMoveShiftVerdict: demand, supply). A lab whose
// verdict.kind means something else (e.g. gl-market-equilibrium-shifts,
// where 'movement' means "price away from equilibrium", not "movement
// along a curve") must NOT reuse this wording — it would be confidently
// wrong, the same trap CLAUDE.md's `groupLabels` doc warns about for the
// chip-strip headings. Such a lab declares its own `graphLab.predictChoices`
// (same {kind, label} shape, label a plain string — not yet routed through
// tEngine/Hindi, since these are per-lab custom strings rather than fixed
// engine chrome) matching the actual kind values ITS OWN model() returns.
const GL_PREDICT_CHOICES = [
    { kind: 'none', key: 'gl.predictNone', fallback: '❌ Nothing changes' },
    { kind: 'movement', key: 'gl.predictMovement', fallback: '↔️ Movement along the curve' },
    { kind: 'shift', key: 'gl.predictShift', fallback: '⇄ Shift of the curve' },
    { kind: 'both', key: 'gl.predictBoth', fallback: '↔️⇄ Both — movement AND shift' }
];

// ── The PREDICT gate machine ─────────────────────────────────────
//   hidden ─OPEN→ asking ─RESOLVE→ revealed ─STALE→ hidden
//                  │ └SKIP→ hidden          └OPEN→ asking
//   any ─RESET→ hidden   (a new lab is opened)
// Its one load-bearing rule: a revealed "✅ It really was: …" is shown ONLY
// while the diagram still shows that scenario. It used to stay up after a
// Reset or a drag, naming a verdict the diagram no longer showed — the app
// contradicting itself. glRender() sends STALE whenever the live state stops
// matching the state the answer was revealed for.
const predictGateMachine = createMachine({
    id: 'predictGate', initial: 'hidden', reflect: 'predictGate',
    context: { scenario: null, revealedFor: null, correct: null },
    describe: ctx => ({ scenario: ctx.scenario, correct: ctx.correct }),
    states: {
        hidden: {
            on: { OPEN: { target: 'asking', action: (ctx, p) => { ctx.scenario = p.label; ctx.correct = null; } }, RESET: 'hidden' },
            enter: ctx => {
                ctx.scenario = null; ctx.revealedFor = null; ctx.correct = null;
                const gate = document.getElementById('gl-predict-gate');
                if (gate) { gate.classList.add('hidden'); gate.innerHTML = ''; }
            }
        },
        asking: {
            on: {
                OPEN: { target: 'asking', action: (ctx, p) => { ctx.scenario = p.label; } },
                RESOLVE: { target: 'revealed', action: (ctx, p) => { ctx.correct = p.correct; ctx.revealedFor = JSON.stringify(glState); } },
                SKIP: 'hidden',
                RESET: 'hidden'
            }
        },
        revealed: {
            on: {
                OPEN: { target: 'asking', action: (ctx, p) => { ctx.scenario = p.label; ctx.correct = null; ctx.revealedFor = null; } },
                STALE: 'hidden',
                RESET: 'hidden'
            }
        }
    }
});

// PREDICT-before-REVEAL gate for a scenario preset (see the `predict` doc
// above `graphLab`'s contract). If the model throws while computing the
// trial verdict, this fails open — applies the scenario immediately rather
// than blocking the student on a broken prediction question.
function glOpenPredictGate(sim, sc, applyScenario) {
    const gate = document.getElementById('gl-predict-gate');
    if (!gate) { applyScenario(); return; }
    const answerVerdict = glComputeScenarioVerdict(sim, sc);
    if (!answerVerdict) { applyScenario(); return; }

    const choices = sim.graphLab.predictChoices || GL_PREDICT_CHOICES;
    // A lab's own choices have Hindi in SIM_I18N_HI (graphLab.predictChoices).
    const choiceLabel = (c, i) => (sim.graphLab.predictChoices && hiPath(sim, `graphLab.predictChoices.${i}.label`)) || c.label || tEngine(c.key, c.fallback);
    const scLabel = hiPath(sim, `graphLab.scenarios.${(sim.graphLab.scenarios || []).indexOf(sc)}.label`) || sc.label;
    predictGateMachine.send('OPEN', { label: scLabel });

    gate.classList.remove('hidden');
    gate.innerHTML = `
        <p class="gl-predict-prompt">${tEngine('gl.predictPrompt', '🤔 Before this applies — predict: what will it cause?')}</p>
        <div class="gl-predict-choices">
            ${choices.map((c, i) => `<button type="button" class="gl-predict-btn" data-kind="${c.kind}">${choiceLabel(c, i)}</button>`).join('')}
        </div>
        <button type="button" class="gl-predict-skip">${tEngine('gl.predictSkip', 'Skip prediction →')}</button>
        <div class="gl-predict-result hidden" id="gl-predict-result"></div>
    `;

    const finish = (chosenKind) => {
        if (predictGateMachine.state !== 'asking') return; // already answered or withdrawn
        applyScenario();
        if (!chosenKind) { predictGateMachine.send('SKIP'); return; }
        const correct = chosenKind === answerVerdict.kind;
        predictGateMachine.send('RESOLVE', { correct });
        const resultEl = document.getElementById('gl-predict-result');
        if (resultEl) {
            resultEl.classList.remove('hidden');
            resultEl.classList.toggle('gl-predict-result--correct', correct);
            resultEl.classList.toggle('gl-predict-result--wrong', !correct);
            const prefix = correct
                ? tEngine('gl.predictCorrectPrefix', '✅ Correct! It really was:')
                : tEngine('gl.predictWrongPrefix', '❌ Not quite — it was actually:');
            resultEl.innerHTML = `<b>${prefix}</b> ${glLocalVerdict(answerVerdict).title}`;
            if (typeof fitPagerShow === 'function') fitPagerShow(gate.closest('.fit-paged'), resultEl);
        }
        gate.querySelectorAll('.gl-predict-btn, .gl-predict-skip').forEach(b => { b.disabled = true; });
    };

    gate.querySelectorAll('.gl-predict-btn').forEach(btn => {
        btn.addEventListener('click', () => finish(btn.dataset.kind));
    });
    const skipBtn = gate.querySelector('.gl-predict-skip');
    if (skipBtn) skipBtn.addEventListener('click', () => finish(null));
    // The gate sits below the scenarios; turn the dock to the page it is on.
    if (typeof fitPagerShow === 'function') fitPagerShow(gate.closest('.fit-paged'), gate);
}
