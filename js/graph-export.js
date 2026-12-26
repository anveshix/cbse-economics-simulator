// ══════════════════════════════════════════════════════════════
// Save graph as PNG / SVG (roadmap Step 8 — for Project Work files).
//
// Two buttons in the sim screen's top bar save whatever graph is on screen:
//   • a Plotly chart (Simulators, Data Labs) — through Plotly's own
//     Plotly.downloadImage, so no new library;
//   • a hand-built SVG (Graph Labs, the circular flow) — the live <svg> is
//     copied with every CSS-styled property written onto the element itself,
//     so the file looks the same outside the app (Word, Docs, a browser). The
//     drag handles are left out, and a Graph Lab in Holo mode is saved in the
//     plain textbook look, which prints well. PNG is drawn from that same SVG
//     onto a canvas at 2× for a sharp printout.
// Concept Explorers have no graph, so the buttons are disabled there.
// The idea comes from IB-EconGraph-AI's "export graph"; no code was copied.
// ══════════════════════════════════════════════════════════════

// What kind of graph the overlay holds: 'plotly', 'svg' or null. Only the
// diagram SVGs count (a Graph Lab's .gl-svg, the circular flow's
// .flow-diagram) — never an icon inside a Concept Explorer card.
function graphExportKind(overlay, sim) {
    if (!overlay || (sim && sim.mode === 'explorer')) return null;
    if (overlay.classList && overlay.classList.contains('js-plotly-plot') && overlay.data) return 'plotly';
    if (typeof overlay.querySelector === 'function') {
        if (overlay.querySelector('.js-plotly-plot .main-svg')) return 'plotly';
        if (overlay.querySelector('svg.gl-svg, svg.flow-diagram, svg.lg-svg')) return 'svg';
    }
    return null;
}

// "micro-market-demand-2026-12-06.png" — the sim id says which graph it is,
// the date keeps a student's drafts apart.
function graphExportFileName(sim, ext, date) {
    const d = date || new Date();
    const pad = n => String(n).padStart(2, '0');
    const id = (sim && sim.id ? String(sim.id) : 'graph').replace(/[^a-z0-9-]+/gi, '-');
    return `${id}-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.${ext}`;
}

// getComputedStyle() reports url(#id) references with the page address in
// front ("url(\"https://…/index.html#gl-axis-arrow\")"); inside a saved file
// that address points nowhere, so keep only the #id.
function svgLocalUrlRefs(value) {
    return String(value).replace(/url\(\s*["']?[^#"')]*(#[^"')]+)["']?\s*\)/g, 'url($1)');
}

const GRAPH_EXPORT_STYLE_PROPS = [
    'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray',
    'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'visibility', 'display',
    'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline',
    'letter-spacing', 'paint-order', 'marker-start', 'marker-mid', 'marker-end'
];

// The live diagram as a standalone SVG document string.
function graphSvgToString(svg) {
    const holoHost = svg.closest && svg.closest('.gl-holo');
    if (holoHost) holoHost.classList.remove('gl-holo');
    try {
        const clone = svg.cloneNode(true);
        const src = [svg, ...svg.querySelectorAll('*')];
        const dst = [clone, ...clone.querySelectorAll('*')];
        src.forEach((el, i) => {
            const cs = window.getComputedStyle(el);
            const css = GRAPH_EXPORT_STYLE_PROPS
                .map(p => [p, cs.getPropertyValue(p)])
                .filter(([, v]) => v !== '')
                .map(([p, v]) => `${p}:${svgLocalUrlRefs(v)}`)
                .join(';');
            const own = el.getAttribute('style');
            if (css || own) dst[i].setAttribute('style', css + (own ? `;${own}` : ''));
        });
        // Drag handles are for the screen, not the printed diagram.
        clone.querySelectorAll('.gl-handle, .gl-handle-hit, .gl-handle-halo, .gl-handle-grip, .lg-hit').forEach(n => n.remove());
        const vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
        const box = typeof svg.getBoundingClientRect === 'function' ? svg.getBoundingClientRect() : { width: 0, height: 0 };
        const w = vb.length === 4 && vb[2] > 0 ? vb[2] : Math.round(box.width) || 800;
        const h = vb.length === 4 && vb[3] > 0 ? vb[3] : Math.round(box.height) || 500;
        if (vb.length !== 4) clone.setAttribute('viewBox', `0 0 ${w} ${h}`);
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('width', String(w));
        clone.setAttribute('height', String(h));
        clone.removeAttribute('class');
        clone.style.removeProperty('display');
        const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        const x0 = vb.length === 4 ? vb[0] : 0, y0 = vb.length === 4 ? vb[1] : 0;
        [['x', x0], ['y', y0], ['width', w], ['height', h], ['fill', '#ffffff']].forEach(([k, v]) => bg.setAttribute(k, String(v)));
        clone.insertBefore(bg, clone.firstChild);
        return { text: '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone), width: w, height: h };
    } finally {
        if (holoHost) holoHost.classList.add('gl-holo');
    }
}

function graphExportSave(blobOrUrl, fileName) {
    const url = typeof blobOrUrl === 'string' ? blobOrUrl : URL.createObjectURL(blobOrUrl);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (typeof blobOrUrl !== 'string') setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function graphExportStatus(text, isError) {
    const el = document.getElementById('graph-export-status');
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('is-error', !!isError);
    clearTimeout(graphExportStatus._t);
    if (text) graphExportStatus._t = setTimeout(() => { el.textContent = ''; }, 4000);
}

function downloadCurrentGraph(format) {
    const overlay = document.getElementById('sim-dom-overlay');
    const sim = typeof currentSim !== 'undefined' ? currentSim : null;
    const kind = graphExportKind(overlay, sim);
    const fail = () => graphExportStatus(tEngine('engine.graphSaveFailed', 'Could not save this graph.'), true);
    if (!kind) { graphExportStatus(tEngine('engine.graphNone', 'There is no graph on this screen to save.'), true); return; }
    const fileName = graphExportFileName(sim, format);
    const done = () => graphExportStatus(tEngine('engine.graphSaved', '✅ Saved') + ` ${fileName}`);

    if (kind === 'plotly') {
        if (typeof Plotly === 'undefined' || typeof Plotly.downloadImage !== 'function') { fail(); return; }
        const gd = overlay.classList.contains('js-plotly-plot') ? overlay : overlay.querySelector('.js-plotly-plot');
        // On a small phone the key is drawn outside Plotly; put it back into the saved file.
        const figure = gd._chartKey ? { data: gd.data, layout: Object.assign({}, gd.layout, { showlegend: true }) } : gd;
        Plotly.downloadImage(figure, {
            format,
            filename: fileName.replace(/\.(png|svg)$/, ''),
            width: Math.max(640, Math.round(gd.clientWidth || 900)),
            height: Math.max(400, Math.round(gd.clientHeight || 560)),
            scale: format === 'png' ? 2 : 1
        }).then(done, fail);
        return;
    }

    const svg = overlay.querySelector('svg.gl-svg, svg.flow-diagram, svg.lg-svg');
    let out;
    try { out = graphSvgToString(svg); } catch { fail(); return; }
    if (format === 'svg') {
        graphExportSave(new Blob([out.text], { type: 'image/svg+xml;charset=utf-8' }), fileName);
        done();
        return;
    }
    const img = new Image();
    img.onload = () => {
        try {
            const scale = 2;
            const canvas = document.createElement('canvas');
            canvas.width = out.width * scale;
            canvas.height = out.height * scale;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            canvas.toBlob(blob => { if (blob) { graphExportSave(blob, fileName); done(); } else fail(); }, 'image/png');
        } catch { fail(); }
    };
    img.onerror = fail;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(out.text);
}

// Enable the buttons only while a graph is on screen.
function refreshGraphExportButtons() {
    const kind = graphExportKind(document.getElementById('sim-dom-overlay'), typeof currentSim !== 'undefined' ? currentSim : null);
    document.querySelectorAll('[data-graph-export]').forEach(btn => { btn.disabled = !kind; });
}

function initGraphExport() {
    if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
    document.querySelectorAll('[data-graph-export]').forEach(btn => {
        btn.addEventListener('click', () => downloadCurrentGraph(btn.getAttribute('data-graph-export')));
    });
    const overlay = document.getElementById('sim-dom-overlay');
    if (overlay && typeof MutationObserver !== 'undefined') {
        let pending = false;
        new MutationObserver(() => {
            if (pending) return;
            pending = true;
            setTimeout(() => { pending = false; refreshGraphExportButtons(); }, 50);
        }).observe(overlay, { childList: true });
    }
    refreshGraphExportButtons();
}

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGraphExport);
} else {
    initGraphExport();
}
