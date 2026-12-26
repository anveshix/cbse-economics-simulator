// ══════════════════════════════════════════════════════════════
// One screen, no scrolling (एक स्क्रीन, बिना स्क्रॉल) — which part of a screen
// is showing. css/one-screen.css locks every screen to the window height;
// this file owns the three switches that make that possible:
//   Home   — a tab per book, then a chip per chapter (unit)
//   Lab    — the "dock": Readings / Concept / Formulas / Exam … as tabs
//   Phone  — More-actions menu, book contents, Living World record
// Anything still taller than its box is paged by js/fit-pager.js.
// ══════════════════════════════════════════════════════════════
/* exported homeUnitsRefresh, dockRefresh, dockShow, osGraphDock, oneScreenInit */

function osHi() { return typeof currentLang !== 'undefined' && currentLang === 'hi'; }
function osStore(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch { /* storage blocked */ }
    return null;
}

// Arrow keys move between tabs of a role="tablist" (WAI-ARIA pattern).
function osTabKeys(list, activate) {
    list.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step && e.key !== 'Home' && e.key !== 'End') return;
        const tabs = [...list.querySelectorAll('[role="tab"]')];
        const at = tabs.indexOf(document.activeElement);
        if (at < 0) return;
        e.preventDefault();
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (at + step + tabs.length) % tabs.length;
        tabs[next].focus();
        activate(tabs[next]);
    });
}

// ── Home ─────────────────────────────────────────────────────────
const HOME_TABS = ['life', 'stats', 'micro', 'macro', 'india', 'badges'];
const HOME_MODULE_PART = { stats: ['XI', 'A'], micro: ['XI', 'B'], macro: ['XII', 'A'], india: ['XII', 'B'] };
let homeTab = HOME_TABS.includes(osStore('econsim-home-tab')) ? osStore('econsim-home-tab') : 'life';
const homeUnit = { stats: 'all', micro: 'all', macro: 'all', india: 'all' };

function homeShowTab(tab) {
    homeTab = HOME_TABS.includes(tab) ? tab : 'life';
    osStore('econsim-home-tab', homeTab);
    document.querySelectorAll('[data-home-tab]').forEach(b => {
        const on = b.dataset.homeTab === homeTab;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll('[data-home-panel]').forEach(p => p.classList.toggle('home-panel--on', p.dataset.homePanel === homeTab));
}

// The units a lab teaches, from the syllabus nodes it declares.
function simUnits(sim) {
    const ids = sim.syllabusIds || (sim.syllabusId ? [sim.syllabusId] : []);
    const part = HOME_MODULE_PART[sim.module];
    const units = ids.map(id => (typeof findNode === 'function' ? findNode(id) : null))
        .filter(n => n && part && n.class === part[0] && n.part === part[1]).map(n => String(n.unit));
    if (!units.length) (String(sim.unit).match(/\d+/g) || []).forEach(u => units.push(u));
    return [...new Set(units)];
}

// Unit chips + which cards they show. Re-run after the grids are rebuilt.
function homeUnitsRefresh() {
    Object.keys(HOME_MODULE_PART).forEach(mod => {
        const host = document.getElementById(`units-${mod}`), grid = document.getElementById(`grid-${mod}`);
        if (!host || !grid || typeof CURRICULUM_NODES === 'undefined') return;
        const [cls, part] = HOME_MODULE_PART[mod];
        const units = new Map();
        CURRICULUM_NODES.forEach(n => { if (n.class === cls && n.part === part && !units.has(String(n.unit))) units.set(String(n.unit), n.unitTitle); });
        host.textContent = '';
        const chip = (value, text, title) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'unit-chip'; b.dataset.unit = value; b.title = title;
            b.setAttribute('aria-pressed', String(homeUnit[mod] === value));
            b.textContent = text;
            if (title && !osHi()) { // a phone shows only the number
                const t = document.createElement('span');
                t.className = 'unit-chip-title'; t.textContent = ` · ${title}`;
                b.append(t);
            }
            host.appendChild(b);
        };
        chip('all', osHi() ? 'सभी इकाइयाँ' : 'All units (सभी)', '');
        units.forEach((title, u) => chip(u, osHi() ? `इकाई ${u}` : `Unit ${u}`, title));
        grid.querySelectorAll('.sim-card').forEach(card => {
            card.classList.toggle('hidden', homeUnit[mod] !== 'all' && !card.dataset.units.split(' ').includes(homeUnit[mod]));
        });
    });
}

// ── Lab: the dock ────────────────────────────────────────────────
const DOCK_LABELS = {
    controls: ['🎛️', 'Controls', 'नियंत्रण'], flip: ['📖', 'Pages', 'पन्ने'], readings: ['📊', 'Readings', 'रीडिंग'], concept: ['📚', 'Concept', 'अवधारणा'],
    formulas: ['📐', 'Formulas', 'सूत्र'], examBridge: ['📝', 'Exam', 'परीक्षा'], practice: ['🧩', 'Practice', 'अभ्यास'],
    challenge: ['🎯', 'Challenge', 'चुनौती'], tlm: ['🧑‍🏫', 'Toolkit', 'टूलकिट'], aiTutor: ['🤖', 'Tutor', 'ट्यूटर']
};
let dockTab = null;
const DOCK_ORDER = ['controls', 'flip', 'readings', 'concept', 'formulas', 'examBridge', 'practice', 'challenge', 'tlm', 'aiTutor'];
const osNarrow = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(max-width: 960px)') : { matches: false };

// Where the stage needs the whole column (or on a phone), the controls are a
// dock tab; otherwise they sit under the graph, visible with the readings.
function dockHasControls() {
    const s = typeof currentSim !== 'undefined' ? currentSim : null;
    return osNarrow.matches || (!!s && (s.mode === 'graphlab' || s.mode === 'explorer' || s.id === 'macro-gdp'));
}

function dockPanels() {
    const out = [];
    const controls = document.getElementById('controls-panel');
    if (controls && dockHasControls() && !controls.classList.contains('hidden')) out.push({ key: 'controls', el: controls });
    document.querySelectorAll('.sim-right .info-card:not(.hidden)').forEach(card => {
        const head = card.querySelector('[data-panel-key]');
        if (head) out.push({ key: head.dataset.panelKey, el: card });
    });
    return out.sort((a, b) => DOCK_ORDER.indexOf(a.key) - DOCK_ORDER.indexOf(b.key));
}

// Open on what the student will use: the controls where they live in the dock,
// else the readings. A card-sorting explorer's controls hold only Reset.
function dockDefault(panels) {
    const s = typeof currentSim !== 'undefined' ? currentSim : null;
    const first = s && s.mode === 'explorer' && (s.explorer || {}).type === 'cards' ? 'readings' : null;
    const p = panels.find(x => x.key === first) || panels[0];
    return p ? p.key : null;
}

// A Graph Lab's sliders and its story card sit in the dock, so the diagram
// keeps the whole stage. In fullscreen only the stage shows, so they go back in.
function osGraphDock(show) {
    const panel = document.getElementById('controls-panel'), shell = document.querySelector('#sim-dom-overlay .gl-shell');
    if (!panel || !shell) return;
    const inStage = document.fullscreenElement === shell;
    const strips = [...document.querySelectorAll('.gl-var-strip')];
    const strip = shell.querySelector('.gl-var-strip') || strips[0];
    strips.forEach(x => { if (x !== strip) x.remove(); });
    const story = document.getElementById('story-card');
    if (inStage) {
        if (strip) shell.insertBefore(strip, shell.querySelector('.gl-strip-foot'));
        if (story) shell.insertBefore(story, shell.firstChild);
    } else {
        if (strip) panel.prepend(strip);
        if (story) panel.prepend(story);
        panel.classList.remove('hidden');
    }
    if (show && !inStage) { dockShow('controls'); fitPagerReset(panel); }
}

function dockRefresh() {
    const host = document.getElementById('dock-tabs'), screen = document.getElementById('screen-sim');
    if (!host || !screen) return;
    const panels = dockPanels(), inDock = dockHasControls();
    if (screen.classList.contains('dock-controls') !== inDock) screen.classList.toggle('dock-controls', inDock);
    const controls = document.getElementById('controls-panel');
    if (controls && inDock && controls.classList.contains('collapsed')) controls.classList.remove('collapsed');
    if (!panels.some(p => p.key === dockTab)) dockTab = dockDefault(panels);
    const sig = panels.map(p => p.key).join() + '|' + osHi();
    if (host.dataset.sig !== sig) {
        host.dataset.sig = sig;
        host.textContent = '';
        panels.forEach(p => {
            const [icon, en, hi] = DOCK_LABELS[p.key] || ['•', p.key, p.key];
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'dock-tab'; b.setAttribute('role', 'tab');
            b.dataset.dock = p.key; b.id = `dock-${p.key}`; b.setAttribute('aria-controls', p.el.id);
            const i = document.createElement('span'); i.setAttribute('aria-hidden', 'true'); i.textContent = icon;
            const t = document.createElement('span'); t.textContent = osHi() ? hi : en;
            if (!osHi()) b.title = `${en} (${hi})`;
            b.append(i, t);
            host.appendChild(b);
        });
    }
    host.querySelectorAll('.dock-tab').forEach(b => {
        const on = b.dataset.dock === dockTab;
        b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
    });
    // Written only when it changes: this function runs from an observer of
    // these very class attributes, and even a no-op write would re-trigger it.
    const shown = panels.find(p => p.key === dockTab);
    document.querySelectorAll('.sim-right .info-card, #controls-panel').forEach(el => {
        const on = !!shown && shown.el === el;
        if (el.classList.contains('dock-on') !== on) el.classList.toggle('dock-on', on);
    });
}

function dockShow(key) {
    if (key === dockTab) return;
    dockTab = key;
    dockRefresh();
    const p = dockPanels().find(x => x.key === dockTab);
    if (p) fitPagerReset(p.el);
}

// A chart measures its box when drawn: tell it when the box changed.
let osStageSize = '';
function osStageResized() {
    const shell = document.getElementById('canvas-shell'), chart = document.getElementById('sim-dom-overlay');
    if (!shell || !chart || !shell.clientHeight) return;
    const size = `${shell.clientWidth}x${shell.clientHeight}`;
    if (size === osStageSize) return;
    osStageSize = size;
    if (chart.data && typeof Plotly !== 'undefined') { try { Plotly.Plots.resize(chart); } catch { /* mid-teardown */ } }
}

function osToggle(btn, target, cls) {
    if (!btn || !target) return () => {};
    const set = on => { target.classList.toggle(cls, on); btn.setAttribute('aria-expanded', String(on)); };
    btn.addEventListener('click', e => { e.stopPropagation(); set(!target.classList.contains(cls)); });
    return set;
}

function oneScreenInit() {
    const byId = id => document.getElementById(id);

    const tabs = byId('home-tabs');
    if (tabs) {
        tabs.addEventListener('click', e => { const b = e.target.closest('[data-home-tab]'); if (b) homeShowTab(b.dataset.homeTab); });
        osTabKeys(tabs, b => homeShowTab(b.dataset.homeTab));
        homeShowTab(homeTab);
    }
    Object.keys(HOME_MODULE_PART).forEach(mod => {
        const host = byId(`units-${mod}`);
        if (!host) return;
        host.addEventListener('click', e => {
            const b = e.target.closest('[data-unit]');
            if (!b) return;
            homeUnit[mod] = b.dataset.unit;
            homeUnitsRefresh();
            const again = host.querySelector(`[data-unit="${homeUnit[mod]}"]`);
            if (again) again.focus({ preventScroll: true });
            fitPagerReset(byId(`grid-${mod}`));
        });
        fitPager(byId(`grid-${mod}`));
    });
    fitPager(byId('recent-badges'));

    const dock = byId('dock-tabs');
    if (dock) {
        dock.addEventListener('click', e => { const b = e.target.closest('[data-dock]'); if (b) dockShow(b.dataset.dock); });
        osTabKeys(dock, b => dockShow(b.dataset.dock));
        document.querySelectorAll('.sim-right .info-card').forEach(fitPager);
        fitPager(byId('controls-panel'));
        // Cards appear and disappear with the lab (Challenge, Toolkit, Tutor…).
        new MutationObserver(dockRefresh).observe(document.querySelector('.sim-right'), { subtree: true, attributes: true, attributeFilter: ['class'] });
        if (osNarrow.addEventListener) osNarrow.addEventListener('change', dockRefresh);
        if (typeof ResizeObserver !== 'undefined') new ResizeObserver(osStageResized).observe(byId('canvas-shell'));
    }

    document.addEventListener('fullscreenchange', () => osGraphDock());

    const closeMore = osToggle(byId('sim-more'), byId('sim-actions'), 'open');
    document.addEventListener('click', e => { if (!e.target.closest('#sim-actions')) closeMore(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMore(false); });
    const closeToc = osToggle(byId('book-toc-btn'), byId('screen-book'), 'toc-open');
    // The contents open at the page that lists the topic being read.
    byId('book-toc-btn')?.addEventListener('click', () => {
        const at = document.querySelector('.book-toc-topic.active');
        if (at) fitPagerShow(at.closest('.fit-paged'), at);
    });
    const book = byId('book-root');
    if (book) book.addEventListener('click', e => { if (e.target.closest('[data-node]')) closeToc(false); });
    const closeSide = osToggle(byId('life-side-btn'), byId('screen-life'), 'side-open');

    ['life-stage', 'life-panel', 'life-side', 'quiz-question-area', 'profile-main'].forEach(id => fitPager(byId(id)));
    if (typeof lifeMachine !== 'undefined') lifeMachine.subscribe(() => { closeSide(false); ['life-stage', 'life-panel'].forEach(id => fitPagerReset(byId(id))); });
    if (typeof quizMachine !== 'undefined') quizMachine.subscribe(() => fitPagerReset(byId('quiz-question-area')));

    if (typeof appMachine !== 'undefined') {
        let last = null;
        appMachine.subscribe(state => {
            const id = state === 'sim' ? appMachine.context.simId : null;
            if (id && id !== last) {   // a different lab: every panel starts from its first page
                dockTab = null;
                document.querySelectorAll('.sim-right .info-card, #controls-panel').forEach(fitPagerReset);
                closeMore(false);
            }
            last = id;
            if (state === 'sim') setTimeout(dockRefresh, 0);
        });
    }
}
