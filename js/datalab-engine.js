// ══════════════════════════════════════════════════════════════
// Data Lab engine — DATA → TABLE → CALCULATION → GRAPH → INTERPRETATION.
//
// A sim opts in with `mode: 'datalab'` and a `dataLab` config:
//   dataLab: {
//     columns: [{ id, label, type: 'number'|'text', unit?, step?, min?, max?, default? }],
//     defaultRows: [ {colId: value, ...}, ... ],
//     minRows, maxRows,          // row-count bounds for Add/Remove (defaults 2 / 30)
//     addRowDefault: {...},      // template used by "+ Add Row" (else clones the last row)
//     calculate(rows) => ({
//       traces, layout,          // Plotly chart spec (same shape as compute())
//       stats: [{label, value}], // calculated readouts shown above the interpretation
//       interpretation: 'html',  // plain-English takeaway
//       formulas: [...],         // optional — overrides the static formula card
//       metrics: {...}           // optional — feeds an auto-checked `challenge`
//     })
//   }
//
// Every Data Lab can also take its table in and out as CSV (⬆ Import CSV /
// ⬇ Download CSV, roadmap Step 7), so a class survey kept in Google Sheets or
// Excel goes into the app and back. The pure parts (dataLabToCSV, parseCSV,
// dataLabRowsFromCSV) have no DOM and are tested in tools/test-curriculum.js.
//
// Reuses the exact same #controls-panel / #sim-dom-overlay / #readings-body
// surfaces the simulator engine renders into, so a Data Lab is visually and
// structurally the same app — not a bolted-on widget. See CLAUDE.md.
// ══════════════════════════════════════════════════════════════

let dataLabRows = [];
let dataLabPrevRows = null;
let dataLabCsvStatus = null; // { ok: boolean, text } from the last import, shown in the toolbar
if (typeof registerStateObserver === 'function') registerStateObserver('dataLab', () => ({ rows: dataLabRows.map(r => Object.assign({}, r)) }));

function dataLabEsc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function cloneRows(rows) {
    return (rows || []).map(r => Object.assign({}, r));
}

// The default rows, with their English text values (student names, budget
// heads, countries…) in Hindi when Hindi is on — from js/i18n_hi_charts.js's
// DATALAB_ROWS_HI. Only defaults are translated; typed values never are.
function localDefaultRows(sim) {
    const rows = cloneRows(sim.dataLab.defaultRows);
    const map = (typeof currentLang !== 'undefined' && currentLang === 'hi' && typeof DATALAB_ROWS_HI !== 'undefined') ? DATALAB_ROWS_HI[sim.id] : null;
    if (!map) return rows;
    return rows.map(r => {
        const o = {};
        Object.keys(r).forEach(k => { o[k] = (typeof r[k] === 'string' && map[r[k]]) || r[k]; });
        return o;
    });
}

// Guards against NaN/blank/out-of-range cells ever reaching calculate() —
// an invalid or empty cell falls back to a safe default instead of
// crashing the computation or propagating NaN into the chart.
function dataLabValidate(sim, rows) {
    const cols = sim.dataLab.columns;
    return rows.map(row => {
        const clean = {};
        cols.forEach(c => {
            if (c.type === 'text') {
                clean[c.id] = (typeof row[c.id] === 'string' && row[c.id].trim()) ? row[c.id] : (c.default || '—');
                return;
            }
            let v = parseFloat(row[c.id]);
            if (!isFinite(v)) v = typeof c.default === 'number' ? c.default : 0;
            if (typeof c.min === 'number') v = Math.max(c.min, v);
            if (typeof c.max === 'number') v = Math.min(c.max, v);
            clean[c.id] = v;
        });
        return clean;
    });
}

// A dataLab column's label, translated when the sim has a matching
// `hi.dataLab.columns.<id>` entry (see js/i18n_hi.js), else its English label.
function dataLabColLabel(sim, c) {
    return hiPath(sim, `dataLab.columns.${c.id}`) || c.label;
}

function describeRowChange(sim, prevRows, nextRows) {
    if (!prevRows) return '';
    const whatChanged = tEngine('engine.whatChanged', 'What changed:');
    if (prevRows.length < nextRows.length) return `<div class="reading-row whatchanged-row">🔄 <span>${whatChanged}</span> ${tEngine('engine.rowAdded', 'a row was added — n =')} ${nextRows.length} ${tEngine('engine.now', 'now.')}</div>`;
    if (prevRows.length > nextRows.length) return `<div class="reading-row whatchanged-row">🔄 <span>${whatChanged}</span> ${tEngine('engine.rowRemoved', 'a row was removed — n =')} ${nextRows.length} ${tEngine('engine.now', 'now.')}</div>`;
    const cols = sim.dataLab.columns;
    for (let i = 0; i < nextRows.length && i < prevRows.length; i++) {
        for (const c of cols) {
            if (String(prevRows[i][c.id]) !== String(nextRows[i][c.id])) {
                return `<div class="reading-row whatchanged-row">🔄 <span>${whatChanged}</span> ${tEngine('engine.row', 'row')} ${i + 1} — <b>${dataLabColLabel(sim, c)}</b>: ${prevRows[i][c.id]} → ${nextRows[i][c.id]}</div>`;
            }
        }
    }
    return '';
}

// ── CSV in and out ──────────────────────────────────────────────
// Header row = the column labels (in the current language, with the unit),
// so the file reads well in Sheets. On import a header is matched to a column
// by its id or its English or Hindi label (case, spaces and a trailing
// "(unit)" ignored); columns with no matching header take the unused file
// columns left to right, and a file with no header row is read by position.

// A text cell that starts with = + - @ would run as a formula when the file
// is opened in Sheets/Excel; a leading apostrophe keeps it plain text.
function csvCell(value, isText) {
    let s = value == null ? '' : String(value);
    if (isText && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function dataLabToCSV(sim, rows) {
    const cols = sim.dataLab.columns;
    const unit = c => (c.unit ? ` (${typeof localUnit === 'function' ? localUnit(c.unit) : c.unit})` : '');
    const lines = [cols.map(c => csvCell(dataLabColLabel(sim, c) + unit(c), true)).join(',')];
    dataLabValidate(sim, rows).forEach(r => lines.push(cols.map(c => csvCell(r[c.id], c.type === 'text')).join(',')));
    return lines.join('\r\n') + '\r\n';
}

// RFC 4180 CSV, plus what spreadsheets actually export: a UTF-8 BOM, CRLF or
// LF line ends, and a semicolon or tab separator instead of a comma (picked
// from the first line). Returns rows of trimmed strings; blank lines dropped.
function parseCSV(text) {
    const src = String(text == null ? '' : text).replace(/^\uFEFF/, '');
    const firstLine = src.split(/\r?\n/)[0] || '';
    const count = ch => firstLine.split(ch).length - 1;
    const sep = [',', ';', '\t'].reduce((best, ch) => (count(ch) > count(best) ? ch : best), ',');
    const rows = [];
    let row = [], cell = '', quoted = false;
    for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        if (quoted) {
            if (ch === '"' && src[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') quoted = false; else cell += ch;
        } else if (ch === '"' && cell.trim() === '') { quoted = true; cell = ''; } else if (ch === sep) { row.push(cell.trim()); cell = ''; } else if (ch === '\n' || ch === '\r') {
            if (ch === '\r' && src[i + 1] === '\n') i++;
            row.push(cell.trim()); rows.push(row); row = []; cell = '';
        } else cell += ch;
    }
    if (cell !== '' || row.length) { row.push(cell.trim()); rows.push(row); }
    return { rows: rows.filter(r => r.some(c => c !== '')), sep };
}

// "₹1,250", "12.5%", " 40 " → number; anything else → NaN. With a semicolon
// separator (European Sheets/Excel) "12,5" is a decimal comma.
function csvNumber(cell, sep) {
    let s = String(cell).replace(/^'/, '').replace(/[₹%\s]/g, '').replace(/^Rs\.?/i, '');
    if (sep === ';' && /^-?\d+,\d+$/.test(s)) s = s.replace(',', '.');
    else s = s.replace(/,/g, '');
    return s !== '' && isFinite(Number(s)) ? Number(s) : NaN;
}

// → { rows, usedHeader, unmatched: [column labels filled by position or
// defaults], badCells, truncatedFrom } or { error: 'empty' | 'tooFew', ... }.
function dataLabRowsFromCSV(sim, text) {
    const cfg = sim.dataLab, cols = cfg.columns;
    const minRows = cfg.minRows || 2, maxRows = cfg.maxRows || 30;
    const { rows: grid, sep } = parseCSV(text);
    if (!grid.length) return { error: 'empty' };
    const norm = s => String(s == null ? '' : s).toLowerCase().replace(/\s*\([^)]*\)\s*$/, '').replace(/[\s_.:'"’-]+/g, '');
    const hiLabel = c => (typeof SIM_I18N_HI !== 'undefined' && SIM_I18N_HI[sim.id] && SIM_I18N_HI[sim.id].dataLab && SIM_I18N_HI[sim.id].dataLab.columns && SIM_I18N_HI[sim.id].dataLab.columns[c.id]) || '';
    const names = cols.map(c => [c.id, c.label, hiLabel(c), dataLabColLabel(sim, c)].filter(Boolean).map(norm));
    const head = grid[0].map(norm);
    const index = cols.map((c, j) => head.findIndex(h => h && names[j].includes(h)));
    // Second pass: a shortened heading ("Household A" for "Household A — Qd")
    // names a column when it starts exactly one still-unmatched column's label.
    head.forEach((h, i) => {
        if (h.length < 3 || index.includes(i)) return;
        const hits = cols.map((c, j) => j).filter(j => index[j] < 0 && names[j].some(n => n.startsWith(h)));
        if (hits.length === 1) index[hits[0]] = i;
    });
    let usedHeader = index.some(i => i >= 0);
    // No column named, but the first row has only words where numbers belong:
    // a header we cannot read (e.g. "P, A, B, C"). Skip it. One stray word in
    // an otherwise numeric row is a data row with a bad cell, not a header.
    const numCells = cols.map((c, j) => (c.type !== 'text' ? grid[0][j] : undefined)).filter(v => v !== undefined && v !== '');
    const unreadableHeader = !usedHeader && numCells.length > 0 && numCells.every(v => isNaN(csvNumber(v, sep)));
    const taken = new Set(index.filter(i => i >= 0));
    const unmatched = [];
    let next = 0;
    cols.forEach((c, j) => {
        if (index[j] >= 0) return;
        while (taken.has(next)) next++;
        index[j] = next; taken.add(next); next++;
        if (usedHeader) unmatched.push(dataLabColLabel(sim, c));
    });
    let body = usedHeader || unreadableHeader ? grid.slice(1) : grid;
    if (!body.length) return { error: 'empty' };
    if (body.length < minRows) return { error: 'tooFew', minRows, found: body.length };
    const truncatedFrom = body.length > maxRows ? body.length : 0;
    body = body.slice(0, maxRows);
    let badCells = 0;
    const rows = body.map(line => {
        const out = {};
        cols.forEach((c, j) => {
            const raw = line[index[j]] === undefined ? '' : line[index[j]];
            if (c.type === 'text') { out[c.id] = raw.replace(/^'(?=[=+\-@])/, ''); return; }
            const v = csvNumber(raw, sep);
            if (isNaN(v)) { badCells++; out[c.id] = ''; } else out[c.id] = v;
        });
        return out;
    });
    usedHeader = usedHeader || unreadableHeader;
    return { rows, usedHeader, unmatched, badCells, truncatedFrom };
}

function dataLabImportMessage(result, fileName) {
    const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    if (result.error === 'empty') return { ok: false, text: tEngine('engine.csvEmpty', 'That file has no data rows — nothing was changed.') };
    if (result.error === 'tooFew') return { ok: false, text: fill(tEngine('engine.csvTooFew', 'This lab needs at least {min} rows; the file has {found}. Nothing was changed.'), { min: result.minRows, found: result.found }) };
    const parts = [fill(tEngine('engine.csvImported', '✅ Imported {n} rows from {file}.'), { n: result.rows.length, file: fileName || 'CSV' })];
    if (result.truncatedFrom) parts.push(fill(tEngine('engine.csvTruncated', 'Only the first {n} of {total} rows were kept (this lab’s limit).'), { n: result.rows.length, total: result.truncatedFrom }));
    if (result.unmatched.length) parts.push(fill(tEngine('engine.csvUnmatched', 'No heading matched {cols}, so those were read by position.'), { cols: result.unmatched.join(', ') }));
    if (result.badCells) parts.push(fill(tEngine('engine.csvBadCells', '{n} cells were not numbers and use the default value — check them in the table.'), { n: result.badCells }));
    return { ok: true, text: parts.join(' ') };
}

function dataLabDownloadCSV(sim) {
    if (typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) return;
    // The BOM makes Excel open UTF-8 (₹, Hindi labels) correctly; Sheets ignores it.
    const blob = new Blob(['\uFEFF' + dataLabToCSV(sim, dataLabRows)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sim.id}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function dataLabImportFile(sim, file) {
    if (!file || typeof FileReader === 'undefined') return;
    const reader = new FileReader();
    reader.onload = () => {
        const result = dataLabRowsFromCSV(sim, reader.result);
        dataLabCsvStatus = dataLabImportMessage(result, file.name);
        if (result.error) { renderDataLabTable(sim, document.getElementById('controls-panel')); return; }
        dataLabRows = result.rows;
        dataLabPrevRows = null; // a whole new table, not an edit: no "What changed" line
        recomputeDataLab(sim, true);
    };
    reader.onerror = () => {
        dataLabCsvStatus = { ok: false, text: tEngine('engine.csvReadError', 'Could not read that file.') };
        renderDataLabTable(sim, document.getElementById('controls-panel'));
    };
    reader.readAsText(file);
}

function renderDataLabTable(sim, container) {
    const cols = sim.dataLab.columns;
    const minRows = sim.dataLab.minRows || 2;
    const maxRows = sim.dataLab.maxRows || 30;
    const canRemove = dataLabRows.length > minRows;
    const canAdd = dataLabRows.length < maxRows;

    const colLabels = cols.map(c => dataLabColLabel(sim, c));
    const rowLabel = tEngine('engine.row', 'row');
    const removeRowLabel = tEngine('engine.removeRow', 'Remove row');

    let html = `<div class="controls-panel-header collapsible-header" data-panel-key="controls" role="button" tabindex="0"><span>${tEngine('engine.yourData', '📋 Your Data — edit any cell')}</span>
            <button type="button" class="reset-btn" id="datalab-reset">${tEngine('engine.reset', '↺ Reset')}</button>
            <span class="panel-chevron" aria-hidden="true">⌄</span>
        </div>
        <p class="controls-panel-hint">${tEngine('engine.dataLabHint', 'Type your own numbers directly into the table below — the calculation, chart and interpretation update instantly. Add or remove rows to try a dataset of your own, not just the sample.')}</p>
        ${typeof liveGraphSwitchHTML === 'function' ? liveGraphSwitchHTML(sim) : ''}
        <div class="datalab-table-wrap${cols.length > 4 ? ' many-cols' : ''}"><table class="datalab-table"><thead><tr>`;
    cols.forEach((c, idx) => { html += `<th>${colLabels[idx]}${c.unit ? ` (${typeof localUnit === 'function' ? localUnit(c.unit) : c.unit})` : ''}</th>`; });
    html += `<th class="datalab-row-action-col"></th></tr></thead><tbody>`;
    for (let i = 0; i < dataLabRows.length; i++) {
        const row = dataLabRows[i];
        const rowNum = i + 1;
        html += '<tr>';
        for (let j = 0; j < cols.length; j++) {
            const c = cols[j];
            const val = row[c.id] === undefined ? '' : row[c.id];
            const label = colLabels[j];
            // On a phone a wide table becomes one card per row; each cell then names itself.
            const td = `<td data-label="${label}${c.unit ? ` (${typeof localUnit === 'function' ? localUnit(c.unit) : c.unit})` : ''}">`;
            if (c.type === 'text') {
                html += `${td}<input type="text" class="datalab-cell" data-row="${i}" data-col="${c.id}" value="${String(val).replace(/"/g, '&quot;')}" aria-label="${label}, ${rowLabel} ${rowNum}"></td>`;
            } else {
                html += `${td}<input type="number" class="datalab-cell" data-row="${i}" data-col="${c.id}" value="${val}" step="${c.step || 1}"${typeof c.min === 'number' ? ` min="${c.min}"` : ''}${typeof c.max === 'number' ? ` max="${c.max}"` : ''} aria-label="${label}, ${rowLabel} ${rowNum}"></td>`;
            }
        }
        html += `<td>${canRemove ? `<button type="button" class="datalab-row-remove" data-row="${i}" title="${removeRowLabel}" aria-label="${removeRowLabel} ${rowNum}">✕</button>` : ''}</td>`;
        html += '</tr>';
    }
    html += `</tbody></table></div>
        <div class="datalab-toolbar">
            <button type="button" class="datalab-btn" id="datalab-add-row" ${canAdd ? '' : 'disabled'}>${tEngine('engine.addRow', '+ Add Row')}</button>
            <span class="datalab-row-count">n = ${dataLabRows.length}</span>
        </div>
        <div class="datalab-toolbar datalab-csv-bar">
            <button type="button" class="datalab-btn datalab-btn--ghost" id="datalab-csv-import" title="${tEngine('engine.csvImportHint', 'Load a .csv file — e.g. from Google Sheets: File → Download → CSV')}">${tEngine('engine.csvImport', '⬆ Import CSV')}</button>
            <button type="button" class="datalab-btn datalab-btn--ghost" id="datalab-csv-download" title="${tEngine('engine.csvDownloadHint', 'Save this table as a .csv file — open it in Google Sheets or Excel')}">${tEngine('engine.csvDownload', '⬇ Download CSV')}</button>
            <input type="file" id="datalab-csv-file" accept=".csv,.tsv,.txt,text/csv" hidden>
        </div>
        <p class="datalab-csv-status${dataLabCsvStatus && !dataLabCsvStatus.ok ? ' is-error' : ''}" id="datalab-csv-status" role="status" aria-live="polite">${dataLabCsvStatus ? dataLabEsc(dataLabCsvStatus.text) : ''}</p>`;
    container.innerHTML = html;

    container.querySelectorAll('.datalab-cell').forEach(input => {
        const handler = () => {
            const r = parseInt(input.dataset.row, 10);
            const c = input.dataset.col;
            dataLabRows[r][c] = input.value;
            recomputeDataLab(sim, false);
        };
        input.addEventListener('input', handler);
        input.addEventListener('blur', handler);
    });
    container.querySelectorAll('.datalab-row-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const r = parseInt(btn.dataset.row, 10);
            dataLabRows.splice(r, 1);
            dataLabCsvStatus = null;
            recomputeDataLab(sim, true);
        });
    });
    const addBtn = document.getElementById('datalab-add-row');
    if (addBtn) addBtn.addEventListener('click', () => {
        const template = sim.dataLab.addRowDefault
            ? Object.assign({}, sim.dataLab.addRowDefault)
            : Object.assign({}, dataLabRows[dataLabRows.length - 1] || {});
        dataLabRows.push(template);
        dataLabCsvStatus = null;
        recomputeDataLab(sim, true);
    });
    const csvFile = document.getElementById('datalab-csv-file');
    const csvImport = document.getElementById('datalab-csv-import');
    if (csvImport && csvFile) {
        csvImport.addEventListener('click', () => csvFile.click());
        csvFile.addEventListener('change', () => { if (csvFile.files && csvFile.files[0]) dataLabImportFile(sim, csvFile.files[0]); csvFile.value = ''; });
    }
    const csvDownload = document.getElementById('datalab-csv-download');
    if (csvDownload) csvDownload.addEventListener('click', () => dataLabDownloadCSV(sim));
    const resetBtn = document.getElementById('datalab-reset');
    if (resetBtn) {
        // Reset sits inside the same header that toggles collapse — stop
        // the click from bubbling up and also toggling the panel.
        resetBtn.addEventListener('click', (e) => e.stopPropagation());
        resetBtn.addEventListener('click', () => {
            dataLabRows = localDefaultRows(sim);
            dataLabPrevRows = null;
            dataLabCsvStatus = null;
            recomputeDataLab(sim, true);
        });
    }

    if (typeof liveGraphWireSwitch === 'function') liveGraphWireSwitch(sim, container);

    const dataLabHeader = container.querySelector('.controls-panel-header');
    if (dataLabHeader && typeof initPanelCollapse === 'function') initPanelCollapse(container, dataLabHeader, 'controls', false);
}

function recomputeDataLab(sim, rebuildTable) {
    const overlay = document.getElementById('sim-dom-overlay');
    const readingsBody = document.getElementById('readings-body');
    const controlsPanel = document.getElementById('controls-panel');
    if (!overlay || !sim.dataLab) return;

    const cleanRows = dataLabValidate(sim, dataLabRows);
    let result;
    try {
        result = sim.dataLab.calculate(cleanRows) || {};
    } catch {
        result = { stats: [], interpretation: tEngine('engine.calcError', 'Could not compute with the current data — check that every cell has a valid number.') };
    }

    const whatChangedHTML = describeRowChange(sim, dataLabPrevRows, cleanRows);

    const base = plotlyDefaultLayout();
    const layout = Object.assign({}, base, result.layout || {});
    layout.xaxis = styledAxisTitle(Object.assign({}, base.xaxis, (result.layout && result.layout.xaxis) || {}));
    layout.yaxis = styledAxisTitle(Object.assign({}, base.yaxis, (result.layout && result.layout.yaxis) || {}));
    // Statistics labs with a live graph (js/live-graph.js) draw an SVG the
    // student can drag; every other Data Lab, or Classic chart, uses Plotly.
    const drewLive = typeof renderLiveGraph === 'function' && renderLiveGraph(sim, overlay, cleanRows, result);
    if (!drewLive && typeof Plotly !== 'undefined') {
        const shown = typeof localizeChart === 'function' ? localizeChart(sim, result.traces || [], layout) : { traces: result.traces || [], layout };
        if (typeof fitPlotlyLayout === 'function') fitPlotlyLayout(shown.layout, shown.traces, overlay);
        Plotly.react(overlay, shown.traces, shown.layout, { displayModeBar: false, responsive: true }).catch(() => {});
        if (typeof drawChartKey === 'function') drawChartKey(overlay);
    }
    const dragging = typeof lgDragging !== 'undefined' && lgDragging;
    if (!dragging) {
        overlay.classList.remove('chart-fresh');
        void overlay.offsetWidth; // restart the CSS "just updated" fade
        overlay.classList.add('chart-fresh');
    }

    if (readingsBody) {
        const statsHTML = (result.stats || []).map(s => `<div class="reading-row"><span>${dataLabEsc(translateReadings(sim, s.label))}</span><b>${dataLabEsc(translateReadings(sim, String(s.value)))}</b></div>`).join('');
        const rawInterp = result.interpretation ? translateReadings(sim, result.interpretation) : '';
        // If interpretation contains trusted HTML tags like <i>, preserve them safely while escaping dangerous scripts/attributes
        const interpretation = rawInterp ? dataLabEsc(rawInterp).replace(/&lt;(\/?(?:i|b|em|strong|span))&gt;/gi, '<$1>') : '';
        readingsBody.innerHTML = whatChangedHTML + statsHTML + (interpretation ? `<div class="reading-row insight-row">💡 ${interpretation}</div>` : '');
        if (!dragging) {
            readingsBody.classList.remove('pulse');
            void readingsBody.offsetWidth;
            readingsBody.classList.add('pulse');
        }
    }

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

    if (typeof refreshChallenge === 'function') refreshChallenge(sim, result.metrics);

    dataLabPrevRows = cloneRows(cleanRows);
    if (rebuildTable && controlsPanel) renderDataLabTable(sim, controlsPanel);
}

function renderDataLab(sim) {
    const controlsPanel = document.getElementById('controls-panel');
    if (!controlsPanel || !sim.dataLab) return;
    dataLabRows = localDefaultRows(sim);
    dataLabPrevRows = null;
    dataLabCsvStatus = null;
    renderDataLabTable(sim, controlsPanel);
    recomputeDataLab(sim, false);
}
