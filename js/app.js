// Paints one screen. Only the app machine below calls this for the three
// real screens; everything else asks the machine (showScreen / openSim).
function paintScreen(screenId) {
    const screens = document.querySelectorAll('.screen, .view');
    screens.forEach(s => {
        s.classList.remove('active');
        s.classList.add('hidden');
    });

    // Check for both screen- prefix and -view suffix to support index.html and system_test.html
    const targetScreen = document.getElementById(`screen-${screenId}`) || document.getElementById(`${screenId}-view`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        targetScreen.classList.remove('hidden');
    }
}

// Language toggle for the 🌐 nav button, backed by a real i18n engine
// (js/i18n_engine.js) and dictionary (js/i18n_hi.js) — see CLAUDE.md.
let currentLang = localStorage.getItem('econsim-lang') || 'en';

// The sim currently open on the Simulation screen (null on the home/
// profile screens). Needed so the Quiz button and a language-toggle
// re-render both know what to act on without re-deriving it from the DOM.
let currentSim = null;

// ── The app lifecycle machine: which screen, which sim ─────────────
// This used to be implicit — the active screen lived in DOM classes and the
// open sim in `currentSim`, and only the Back button kept them in step. The
// logo and Profile buttons painted Home without clearing `currentSim`, so a
// later language toggle "re-rendered" a sim nobody was looking at and jumped
// the student back into it (with its story resumed). Now the screen has one
// owner, `currentSim` is set and cleared only by its transitions, and leaving
// a sim runs every engine's teardown (runSimLeaveHooks).
const appMachine = createMachine({
    id: 'app', initial: 'home', reflect: 'screen', context: { simId: null },
    describe: ctx => ({ simId: ctx.simId, lang: typeof currentLang !== 'undefined' ? currentLang : 'en' }),
    states: (function () {
        const open = {
            target: 'sim',
            action: (ctx, payload) => {
                // Switching to a DIFFERENT sim leaves the old one.
                if (ctx.simId && ctx.simId !== payload.sim.id) runSimLeaveHooks(ctx.simId);
                ctx.simId = payload.sim.id;
                currentSim = payload.sim;
            }
        };
        // A Living World (js/life-engine.js) is its own screen: entering it
        // from a sim leaves that sim; leaving it closes the run.
        const life = { target: 'life' };
        return {
            home: { on: { OPEN_SIM: open, OPEN_LIFE: life, GO_HOME: 'home', GO_PROFILE: 'profile', GO_BOOK: 'book' }, enter: () => paintScreen('home') },
            profile: { on: { OPEN_SIM: open, OPEN_LIFE: life, GO_HOME: 'home', GO_PROFILE: 'profile', GO_BOOK: 'book' }, enter: () => paintScreen('profile') },
            book: {
                on: { OPEN_SIM: open, OPEN_LIFE: life, GO_HOME: 'home', GO_PROFILE: 'profile', GO_BOOK: 'book' },
                enter: () => { paintScreen('book'); if (typeof bookRender === 'function') bookRender(); }
            },
            life: {
                on: { OPEN_SIM: open, OPEN_LIFE: life, GO_HOME: 'home', GO_PROFILE: 'profile', GO_BOOK: 'book' },
                enter: () => paintScreen('life'),
                exit: () => { if (typeof lifeClose === 'function') lifeClose(); }
            },
            sim: {
                on: { OPEN_SIM: open, OPEN_LIFE: life, GO_HOME: 'home', GO_PROFILE: 'profile', GO_BOOK: 'book' },
                enter: () => paintScreen('sim'),
                exit: ctx => {
                    const left = ctx.simId;
                    ctx.simId = null;
                    currentSim = null;
                    runSimLeaveHooks(left);
                }
            }
        };
    })()
});

// The public way to change screen (index.html's logo/Profile/Back buttons).
function showScreen(screenId) {
    if (screenId === 'home') appMachine.send('GO_HOME');
    else if (screenId === 'profile') appMachine.send('GO_PROFILE');
    else if (screenId === 'book') appMachine.send('GO_BOOK');
    else paintScreen(screenId); // 'sim' is entered only through openSim()
}

// Resolves a value that may be a plain string (English-only, never
// translated) or a `{en, hi}` pair (see js/i18n_hi.js) to the text for
// the current language, falling back to English — so a missing Hindi
// entry degrades to readable English instead of blank/undefined text.
function localize(val, fallback) {
    if (val === undefined || val === null) return fallback !== undefined ? fallback : '';
    if (typeof val === 'string') return val;
    if (typeof val === 'object') {
        if (currentLang === 'hi' && val.hi) return val.hi;
        return val.en !== undefined ? val.en : (fallback !== undefined ? fallback : '');
    }
    return String(val);
}

// Resolves one field of a sim (title/desc/concept/...) to the current
// language via that sim's optional `hi` companion object (see
// js/i18n_hi.js's SIM_I18N_HI, merged onto SIMS by mergeSimTranslations()
// in js/i18n_engine.js). Falls back to the sim's own (English) field.
function simField(sim, field) {
    if (!sim) return '';
    if (currentLang === 'hi' && sim.hi && sim.hi[field] !== undefined) return sim.hi[field];
    return sim[field];
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('econsim-lang', lang);
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    const btn = document.getElementById('lang-toggle');
    if (btn) {
        btn.textContent = lang === 'hi' ? '🌐 English' : '🌐 हिन्दी';
    }

    if (typeof window.i18nApply === 'function') {
        window.i18nApply(lang);
    }

    // The two "Collapse All" master-switch buttons compute their own
    // label from current state (see js/panel-collapse.js's
    // wireCollapseAllToggle) rather than static markup, so translateStaticUI()
    // above can't reach them — re-derive their label directly here instead
    // of waiting for the next click inside their panel group.
    document.querySelectorAll('.panel-toolbar-btn').forEach(btn => {
        if (typeof btn._refreshCollapseLabel === 'function') btn._refreshCollapseLabel();
    });

    // Re-render whatever's currently on screen so labels switch live,
    // with no reload and no lost slider/table/quiz state beyond what a
    // normal re-render already resets.
    if (typeof rebuildHomeGrids === 'function') rebuildHomeGrids();
    // A Living World re-draws from its own run: same round, same history.
    if (appMachine.state === 'life' && typeof lifeRender === 'function') lifeRender();
    // Only a sim that is ON SCREEN is re-rendered — never one left behind.
    if (appMachine.state === 'sim' && currentSim && typeof renderSim === 'function') {
        openSim(currentSim.id); // re-runs the title/tag/renderSim wiring below
    }
    // An open quiz is redrawn in the new language in the SAME state — an
    // answered question stays answered (see quizMachine).
    if (typeof quizMachine !== 'undefined' && quizMachine.state !== 'closed' && typeof renderQuizQuestion === 'function') {
        renderQuizQuestion();
    }
}

function toggleLanguage() {
    applyLanguage(currentLang === 'hi' ? 'en' : 'hi');
}

function openSim(simId) {
    const sim = typeof SIMS !== 'undefined' ? SIMS.find(s => s.id === simId) : null;
    if (sim) {
        appMachine.send('OPEN_SIM', { sim }); // sets currentSim, paints the screen
        const titleElIndex = document.getElementById('sim-title-nav');
        const titleElSys = document.getElementById('sim-title');
        const title = simField(sim, 'title');

        if (titleElIndex) titleElIndex.innerText = title;
        if (titleElSys) titleElSys.innerText = title;

        const tagEl = document.getElementById('sim-module-tag');
        if (tagEl) {
            tagEl.innerText = sim.module.toUpperCase();
        }

        // A hand-drawn explainer sheet (explainers/<name>.html, built with
        // tools/tinycharts/make.js), for sims that name one in `explainer`.
        const explainerEl = document.getElementById('sim-explainer');
        if (explainerEl) {
            explainerEl.hidden = !sim.explainer;
            explainerEl.href = sim.explainer ? `explainers/${sim.explainer}.html` : '#';
        }

        if (typeof renderSim === 'function') {
            renderSim(sim);
        }
    }
}

// Populates (or, on a language switch, re-populates) the home-screen
// module grids from SIMS. Split out from initApp() so applyLanguage()
// can call it again to swap every card's title/description without a
// full page reload.
// Creates a card element for a simulation safely using DOM manipulation.
function createSimCard(sim) {
    const card = document.createElement('div');
    card.className = `sim-card sim-card--${sim.module}`;

    if (sim.enrichment) {
        const badge = document.createElement('span');
        badge.className = 'sim-card-badge';
        const badgeTitle = typeof tEngine === 'function'
            ? tEngine('engine.enrichmentTag', '✨ Enrichment — beyond the 2026–27 unit list for this topic')
            : '✨ Enrichment — beyond the 2026–27 unit list for this topic';
        badge.setAttribute('title', badgeTitle);
        badge.textContent = '✨';
        card.appendChild(badge);
    }

    const h3 = document.createElement('h3');
    h3.textContent = simField(sim, 'title');
    card.appendChild(h3);

    const p = document.createElement('p');
    p.textContent = simField(sim, 'desc');
    card.appendChild(p);

    card.onclick = () => openSim(sim.id);

    return card;
}

function rebuildHomeGrids() {
    const grids = {
        'micro': document.getElementById('grid-micro'),
        'macro': document.getElementById('grid-macro'),
        'stats': document.getElementById('grid-stats'),
        'india': document.getElementById('grid-india'),
        'all': document.getElementById('sim-grid') // for system_test.html
    };

    Object.values(grids).forEach(g => { if (g) g.innerHTML = ''; });
    if (typeof lifeBuildHub === 'function') lifeBuildHub(); // the Living Economy cards

    if (typeof SIMS !== 'undefined') {
        SIMS.forEach(sim => {
            // Note: each grid needs its own card element with its own click
            // handler attached directly. cloneNode(true) does NOT copy
            // JS-assigned event handlers (like .onclick), so cards created
            // by cloning were previously unresponsive to clicks.
            if (grids[sim.module]) {
                grids[sim.module].appendChild(createSimCard(sim));
            }
            if (grids['all']) {
                grids['all'].appendChild(createSimCard(sim));
            }
        });
    }
}

// Wires the Quiz modal: launching it for the currently open sim,
// closing it (✕ button, backdrop click, or the result screen's
// Continue button), answering a question, and stepping to the next
// one. See js/quiz-engine.js for question generation/scoring.
function wireQuizModal() {
    const launchBtn = document.getElementById('quiz-launch-btn');
    // A failed quiz script must not stop the rest of the app from starting.
    if (typeof openQuiz !== 'function' || typeof closeQuiz !== 'function' || typeof advanceQuiz !== 'function') {
        if (launchBtn) launchBtn.disabled = true;
        return;
    }
    if (launchBtn) launchBtn.addEventListener('click', () => {
        if (currentSim) openQuiz(currentSim);
    });

    const closeBtn = document.getElementById('quiz-close-btn');
    const overlay = document.getElementById('quiz-overlay');
    if (closeBtn) closeBtn.addEventListener('click', closeQuiz);
    if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) closeQuiz(); });

    const continueBtn = document.getElementById('result-continue-btn');
    if (continueBtn) continueBtn.addEventListener('click', closeQuiz);

    const nextBtn = document.getElementById('quiz-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', advanceQuiz);
}

// Animates each hero-stats-strip number counting up from 0 to its real,
// static value once on load — a genuine value already in the markup,
// not fabricated data, so this is purely a motion touch. Respects
// prefers-reduced-motion by snapping straight to the final value.
function animateHeroStats() {
    // The lab count is the real number of sims, not a hand-typed one that
    // goes stale every time a lab is added (it read 34 when there were 44).
    const labCount = document.getElementById('hero-lab-count');
    if (labCount && typeof SIMS !== 'undefined') labCount.textContent = String(SIMS.length);
    const lifeCount = document.getElementById('hero-life-count');
    if (lifeCount && typeof LIFE_WORLDS !== 'undefined') lifeCount.textContent = String(LIFE_WORLDS.length);
    const nums = document.querySelectorAll('.hero-stats-strip b');
    if (!nums.length) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nums.forEach(el => {
        const text = el.textContent.trim();
        const target = parseInt(text, 10);
        const suffix = text.replace(/^[0-9]+/, ''); // e.g. "72+" -> "+"
        if (isNaN(target) || reduceMotion) return;
        const duration = 900;
        const start = performance.now();
        function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + (p >= 1 ? suffix : '');
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });
}

function initApp() {
    applyLanguage(currentLang); // builds the home grids (via rebuildHomeGrids) in the active language
    wireQuizModal();
    animateHeroStats();

    // Every module block (home) and info card (sim screen) is
    // collapsible — wire up the click/keyboard toggles and the two
    // "Collapse All" master switches once, here, since these headers
    // are static markup present from page load (see js/panel-collapse.js).
    if (typeof initStaticPanelCollapse === 'function') initStaticPanelCollapse();
    if (typeof wireCollapseAllToggle === 'function') {
        wireCollapseAllToggle(document.getElementById('home-collapse-toggle'), '.module-block');
        wireCollapseAllToggle(document.getElementById('sim-collapse-toggle'), '.sim-right .info-card:not(.hidden)');
    }

    const classFilterBar = document.getElementById('class-filter-bar');
    if (classFilterBar) {
        classFilterBar.addEventListener('click', e => {
            const btn = e.target && e.target.closest('.class-filter-btn');
            if (!btn) return;
            const filter = btn.dataset.classFilter || 'all';
            classFilterBar.querySelectorAll('.class-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
            const show11 = filter === 'all' || filter === '11';
            const show12 = filter === 'all' || filter === '12';
            const modStats = document.getElementById('module-stats');
            const modMicro = document.getElementById('module-micro');
            const modMacro = document.getElementById('module-macro');
            const modIndia = document.getElementById('module-india');
            if (modStats) modStats.classList.toggle('hidden', !show11);
            if (modMicro) modMicro.classList.toggle('hidden', !show11);
            if (modMacro) modMacro.classList.toggle('hidden', !show12);
            if (modIndia) modIndia.classList.toggle('hidden', !show12);
        });
    }

    // Attach back button behaviors
    const backBtnIndex = document.getElementById('sim-back');
    if (backBtnIndex) {
        backBtnIndex.addEventListener('click', () => {
            if (document.body.classList.contains('projector-mode')) {
                document.body.classList.remove('projector-mode');
            }
            showScreen('home');
        });
    }

    const projectorBtn = document.getElementById('projector-toggle');
    const toggleProjector = () => {
        const active = document.body.classList.toggle('projector-mode');
        if (projectorBtn) projectorBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
        const chartEl = document.getElementById('sim-dom-overlay');
        if (typeof Plotly !== 'undefined' && chartEl && chartEl.querySelector('.js-plotly-plot')) {
            setTimeout(() => {
                try { Plotly.Plots.resize(chartEl.querySelector('.js-plotly-plot')); } catch (_e) {}
            }, 60);
        }
    };
    if (projectorBtn) projectorBtn.addEventListener('click', toggleProjector);
    document.addEventListener('keydown', e => {
        if (e.key === 'p' || e.key === 'P') {
            const tag = e.target && e.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (typeof appMachine !== 'undefined' && appMachine.state === 'sim') {
                toggleProjector();
            }
        }
    });

    const backBtnSys = document.getElementById('back-btn');
    if (backBtnSys) {
        backBtnSys.addEventListener('click', () => {
            showScreen('home');
        });
    }
}

// Global hook
document.addEventListener('DOMContentLoaded', initApp);
