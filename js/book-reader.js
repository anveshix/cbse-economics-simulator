// ══════════════════════════════════════════════════════════════
// Virtual Economics Book (अर्थशास्त्र पुस्तक) — a chapter reader.
// Class → Part → Unit → Topic comes from CURRICULUM_NODES (the single
// registry); the text, formulas and labs under each topic come from the
// SIMS that declare that node in `syllabusIds`. Nothing is duplicated:
// this file only arranges existing content, so it cannot drift from the
// taxonomy. Syllabus wording is English (taxonomy is English-only);
// sim concept/formula text follows the language toggle via simField().
// Reader UI wording: teacher review needed.
// ══════════════════════════════════════════════════════════════

let bookSelId = null;
let bookClassFilter = 'all';

const BOOK_MODE_LABEL = {
    simulator: '📈 Simulator (सिमुलेटर)',
    graphlab: '✏️ Graph Lab (ग्राफ़ लैब)',
    datalab: '📊 Data Lab (डेटा लैब)',
    explorer: '🧭 Explorer (एक्सप्लोरर)'
};

function bookEsc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function bookSimsFor(nodeId) {
    return (typeof SIMS !== 'undefined' ? SIMS : []).filter(sim => {
        const ids = sim.syllabusIds || (sim.syllabusId ? [sim.syllabusId] : []);
        return ids.includes(nodeId);
    });
}

function bookNodes() {
    return CURRICULUM_NODES.filter(n => bookClassFilter === 'all' || n.class === bookClassFilter);
}

function bookTocHTML() {
    const nodes = bookNodes();
    let html = '';
    let lastKey = '', lastUnit = '';
    nodes.forEach(n => {
        const partKey = n.class + n.part;
        if (partKey !== lastKey) {
            html += `<div class="book-toc-part">Class ${n.class} · Part ${n.part} — ${bookEsc(PART_TITLES[n.class][n.part])}</div>`;
            lastKey = partKey; lastUnit = '';
        }
        const unitKey = partKey + n.unit;
        if (unitKey !== lastUnit) {
            html += `<div class="book-toc-unit">Unit ${n.unit} · ${bookEsc(n.unitTitle)}</div>`;
            lastUnit = unitKey;
        }
        const sims = bookSimsFor(n.id);
        const hasGraph = sims.some(s => s.mode !== 'explorer');
        html += `<button type="button" class="book-toc-topic${n.id === bookSelId ? ' active' : ''}" data-node="${n.id}" ${n.id === bookSelId ? 'aria-current="true"' : ''}>`
            + `<span>${bookEsc(n.topic)}</span><span class="book-toc-dot" title="${hasGraph ? 'Has a graph lab' : 'Reading only'}" aria-hidden="true">${hasGraph ? '📈' : '📄'}</span></button>`;
    });
    return html;
}

function bookPageHTML() {
    const node = findNode(bookSelId);
    if (!node) return '<p class="book-empty">Choose a topic from the contents. (विषय-सूची से कोई विषय चुनें।)</p>';
    const sims = bookSimsFor(node.id);
    const list = bookNodes();
    const idx = list.findIndex(n => n.id === node.id);
    const prev = list[idx - 1], next = list[idx + 1];
    const hasGraph = sims.some(s => s.mode !== 'explorer');

    let html = `<div class="book-crumb">Class ${node.class} › Part ${node.part} › Unit ${node.unit} · ${bookEsc(node.unitTitle)}</div>
        <h2 class="book-h">${bookEsc(node.topic)}</h2>
        <div class="book-obj"><b>🎯 Learning objective (सीखने का लक्ष्य):</b> ${bookEsc(node.learningObjective)}</div>
        <div class="book-sub-h">Subtopics (उप-विषय)</div>
        <ul class="book-chips">${node.microContent.map(m => `<li>${bookEsc(m)}</li>`).join('')}</ul>`;

    if (!hasGraph) {
        html += `<p class="book-note">📄 This topic is reading-and-explore only: it has no graph lab yet. (इस विषय के लिए अभी ग्राफ़ नहीं है।)</p>`;
    }

    sims.forEach(sim => {
        const formulas = (simField(sim, 'formulas') || []);
        html += `<section class="book-lab">
            <div class="book-lab-head"><span class="book-mode">${BOOK_MODE_LABEL[sim.mode || 'simulator'] || ''}</span>
            ${sim.enrichment ? '<span class="book-enrich" title="Beyond the named syllabus topic">Enrichment (अतिरिक्त)</span>' : ''}</div>
            <h3>${bookEsc(simField(sim, 'title'))}</h3>
            <div class="book-concept">${simField(sim, 'concept') || ''}</div>
            ${formulas.length ? `<div class="book-sub-h">Key formulas (मुख्य सूत्र)</div><ul class="book-formulas">${formulas.map(f => `<li>${bookEsc(f)}</li>`).join('')}</ul>` : ''}
            <button type="button" class="book-open" data-sim="${bookEsc(sim.id)}">Open this lab (लैब खोलें) →</button>
        </section>`;
    });

    html += `<div class="book-pager">
        <button type="button" class="book-nav" data-node="${prev ? prev.id : ''}" ${prev ? '' : 'disabled'}>← ${prev ? bookEsc(prev.topic) : 'Start'}</button>
        <button type="button" class="book-nav" data-node="${next ? next.id : ''}" ${next ? '' : 'disabled'}>${next ? bookEsc(next.topic) : 'End'} →</button>
    </div>`;
    return html;
}

function bookRender() {
    const root = document.getElementById('book-root');
    if (!root) return;
    if (!bookSelId || !findNode(bookSelId)) bookSelId = bookNodes()[0].id;
    const oldToc = root.querySelector('.book-toc');
    const tocTop = oldToc ? oldToc.scrollTop : 0;
    root.innerHTML = `<nav class="book-toc" aria-label="Contents (विषय-सूची)">
            <div class="book-filter" role="group" aria-label="Class">
                ${[['all', 'All'], ['XI', 'XI'], ['XII', 'XII']].map(([v, l]) => `<button type="button" class="book-filter-btn${bookClassFilter === v ? ' active' : ''}" data-class="${v}" aria-pressed="${bookClassFilter === v}">${l}</button>`).join('')}
            </div>${bookTocHTML()}</nav>
        <article class="book-page" tabindex="-1">${bookPageHTML()}</article>`;
    const toc = root.querySelector('.book-toc');
    if (toc) {
        toc.scrollTop = tocTop;
        const act = toc.querySelector('.book-toc-topic.active');
        if (act && (act.offsetTop < toc.scrollTop || act.offsetTop > toc.scrollTop + toc.clientHeight - 48)) act.scrollIntoView({ block: 'center' });
    }
}

(function bookWire() {
    const root = document.getElementById('book-root');
    if (!root) return;
    root.addEventListener('click', e => {
        const t = e.target.closest('button');
        if (!t) return;
        if (t.dataset.class) { bookClassFilter = t.dataset.class; bookSelId = null; bookRender(); return; }
        if (t.dataset.node) {
            bookSelId = t.dataset.node; bookRender();
            const page = root.querySelector('.book-page');
            if (page) { page.scrollTop = 0; page.focus({ preventScroll: true }); }
            return;
        }
        if (t.dataset.sim) openSim(t.dataset.sim);
    });
})();
