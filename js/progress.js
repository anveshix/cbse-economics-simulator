// ══════════════════════════════════════════════════════════════
// Student progress (प्रगति) — XP, levels, module rings and badges, kept in
// this browser only (localStorage; nothing is uploaded).
//
// The rules, in one place:
//   • First hands-on change in a lab (slider, table, handle, card) → 20 XP.
//   • Quiz of that lab → up to 80 XP, in proportion to the BEST score, so
//     re-taking a quiz pays only for improvement. One lab = 100 XP at most,
//     which is the "+100 XP" shown on the lab's top bar.
//   • Finishing a Living World for the first time → 50 XP.
//   • A lab counts as passed (ring, ✓) at 60% or more in its quiz.
//   • A level is 500 XP.
// Progress is motivation, not marks: anyone can edit localStorage.
// ══════════════════════════════════════════════════════════════
/* exported progressQuizDone, progressLifeDone, progressRender, progressLabStatus */

const PROGRESS_KEY = 'econsim-progress';
const PROGRESS_RULES = { explore: 20, quiz: 80, life: 50, pass: 0.6, level: 500 };

let progressState = progressLoad();

function progressBlank() { return { labs: {}, lives: {}, badges: {} }; }

function progressLoad() {
    const clean = progressBlank();
    try {
        const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || 'null');
        if (raw && typeof raw === 'object') {
            Object.entries(raw.labs || {}).forEach(([id, l]) => {
                clean.labs[id] = { used: !!(l && l.used), best: Math.max(0, Math.min(1, Number(l && l.best) || 0)), runs: Math.max(0, Number(l && l.runs) || 0) };
            });
            Object.keys(raw.lives || {}).forEach(id => { clean.lives[id] = 1; });
            Object.entries(raw.badges || {}).forEach(([id, t]) => { clean.badges[id] = Number(t) || 1; });
        }
    } catch { /* unreadable or blocked storage: start fresh */ }
    return clean;
}

function progressSave() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressState)); } catch { /* private mode: this visit only */ }
}

// Pure: XP is always DERIVED from what was done, never stored, so it can
// neither drift nor be counted twice.
function progressXP(state) {
    let xp = 0;
    Object.values(state.labs).forEach(l => { xp += (l.used ? PROGRESS_RULES.explore : 0) + Math.round(PROGRESS_RULES.quiz * l.best); });
    return xp + PROGRESS_RULES.life * Object.keys(state.lives).length;
}

function progressLevel(xp) {
    return { level: Math.floor(xp / PROGRESS_RULES.level) + 1, into: xp % PROGRESS_RULES.level, need: PROGRESS_RULES.level };
}

const PROGRESS_RANKS = [
    [1, 'Novice', 'नवसिखिया'], [2, 'Observer', 'पर्यवेक्षक'], [4, 'Analyst', 'विश्लेषक'],
    [7, 'Economist', 'अर्थशास्त्री'], [11, 'Policy Maker', 'नीति-निर्माता'], [16, 'Master Economist', 'महारथी अर्थशास्त्री']
];
function progressRank(level) { return PROGRESS_RANKS.filter(r => level >= r[0]).pop(); }

function progressPassed(state, id) { return !!state.labs[id] && state.labs[id].best >= PROGRESS_RULES.pass; }

// { stats: {passed, total}, … } from the live SIMS list.
function progressModules(state, sims) {
    const out = {};
    sims.forEach(s => {
        const m = out[s.module] = out[s.module] || { passed: 0, total: 0 };
        m.total++;
        if (progressPassed(state, s.id)) m.passed++;
    });
    return out;
}

// Each badge states a rule the student can read and check.
const PROGRESS_BADGES = [
    { id: 'first-lab', icon: '🔬', en: 'First Experiment', hi: 'पहला प्रयोग', how: ['Change something in any lab', 'किसी भी लैब में कुछ बदलें'], test: c => c.used >= 1 },
    { id: 'ten-labs', icon: '🧭', en: 'Explorer', hi: 'खोजी', how: ['Work in 10 labs', '10 लैब में काम करें'], test: c => c.used >= 10 },
    { id: 'first-pass', icon: '✅', en: 'First Pass', hi: 'पहली सफलता', how: ['Score 60% in a quiz', 'किसी प्रश्नोत्तरी में 60% लाएँ'], test: c => c.passed >= 1 },
    { id: 'perfect', icon: '💯', en: 'Perfect Score', hi: 'पूरे अंक', how: ['Score 100% in a quiz', 'किसी प्रश्नोत्तरी में 100% लाएँ'], test: c => c.perfect >= 1 },
    { id: 'five-perfect', icon: '🏅', en: 'Five Perfect Scores', hi: 'पाँच बार पूरे अंक', how: ['Score 100% in 5 labs', '5 लैब में 100% लाएँ'], test: c => c.perfect >= 5 },
    { id: 'first-life', icon: '🌏', en: 'Lived It', hi: 'जीकर सीखा', how: ['Finish one Living World', 'एक जीवंत दुनिया पूरी करें'], test: c => c.lives >= 1 },
    { id: 'all-lives', icon: '🎭', en: 'Many Lives', hi: 'अनेक भूमिकाएँ', how: ['Finish every Living World', 'सभी जीवंत दुनियाएँ पूरी करें'], test: c => c.livesTotal > 0 && c.lives >= c.livesTotal },
    { id: 'mod-stats', icon: '📊', en: 'Statistics Complete', hi: 'सांख्यिकी पूर्ण', how: ['Pass every Statistics lab', 'सांख्यिकी के सभी लैब पास करें'], test: c => c.full('stats') },
    { id: 'mod-micro', icon: '🛒', en: 'Microeconomics Complete', hi: 'व्यष्टि अर्थशास्त्र पूर्ण', how: ['Pass every Microeconomics lab', 'व्यष्टि के सभी लैब पास करें'], test: c => c.full('micro') },
    { id: 'mod-macro', icon: '🏦', en: 'Macroeconomics Complete', hi: 'समष्टि अर्थशास्त्र पूर्ण', how: ['Pass every Macroeconomics lab', 'समष्टि के सभी लैब पास करें'], test: c => c.full('macro') },
    { id: 'mod-india', icon: '🇮🇳', en: 'Indian Economy Complete', hi: 'भारतीय अर्थव्यवस्था पूर्ण', how: ['Pass every Indian Economic Development lab', 'भारतीय आर्थिक विकास के सभी लैब पास करें'], test: c => c.full('india') },
    { id: 'all', icon: '🏆', en: 'Whole Syllabus', hi: 'पूरा पाठ्यक्रम', how: ['Pass every lab of Class XI and XII', 'कक्षा XI और XII के सभी लैब पास करें'], test: c => ['stats', 'micro', 'macro', 'india'].every(c.full) }
];

function progressCounts(state, sims, livesTotal) {
    const mods = progressModules(state, sims);
    const mine = sims.map(s => state.labs[s.id]).filter(Boolean);
    return {
        used: mine.filter(l => l.used).length,
        passed: mine.filter(l => l.best >= PROGRESS_RULES.pass).length,
        perfect: mine.filter(l => l.best >= 1).length,
        lives: Object.keys(state.lives).length, livesTotal,
        full: m => !!mods[m] && mods[m].total > 0 && mods[m].passed === mods[m].total
    };
}

function progressHi() { return typeof currentLang !== 'undefined' && currentLang === 'hi'; }
function progressSims() { return typeof SIMS !== 'undefined' ? SIMS : []; }
function progressLivesTotal() { return typeof LIFE_WORLDS !== 'undefined' ? LIFE_WORLDS.length : 0; }

// 'passed' | 'used' | '' — for the home cards.
function progressLabStatus(id) {
    const l = progressState.labs[id];
    return !l ? '' : l.best >= PROGRESS_RULES.pass ? 'passed' : (l.used || l.runs) ? 'used' : '';
}

// Runs one change, then shows what it earned.
function progressCommit(change) {
    const before = progressXP(progressState);
    change(progressState);
    const gained = progressXP(progressState) - before;
    const counts = progressCounts(progressState, progressSims(), progressLivesTotal());
    const fresh = PROGRESS_BADGES.filter(b => !progressState.badges[b.id] && b.test(counts));
    fresh.forEach(b => { progressState.badges[b.id] = Date.now(); });
    progressSave();
    progressRender();
    if (gained > 0) progressPopup('xp-popup', el => { el.querySelector('#xp-pop-amt').textContent = gained; });
    if (fresh.length) progressPopup('ach-popup', el => {
        el.querySelector('#ach-pop-icon').textContent = fresh[0].icon;
        el.querySelector('.ach-pop-title').textContent = progressHi() ? 'उपलब्धि मिली!' : 'Achievement Unlocked!';
        el.querySelector('#ach-pop-desc').textContent = fresh.map(b => progressHi() ? b.hi : `${b.en} (${b.hi})`).join(' · ');
    });
}

const progressPopTimers = {};
function progressPopup(id, fill) {
    const el = document.getElementById(id);
    if (!el) return;
    fill(el);
    el.classList.remove('hidden');
    clearTimeout(progressPopTimers[id]);
    progressPopTimers[id] = setTimeout(() => el.classList.add('hidden'), id === 'ach-popup' ? 3600 : 1800);
}

function progressLab(state, id) { return state.labs[id] = state.labs[id] || { used: false, best: 0, runs: 0 }; }

function progressLabUsed(id) {
    if (!id || (progressState.labs[id] && progressState.labs[id].used)) return;
    progressCommit(s => { progressLab(s, id).used = true; });
}

function progressQuizDone(id, score, total) {
    if (!id || !(total > 0)) return;
    const pct = Math.max(0, Math.min(1, score / total));
    progressCommit(s => { const l = progressLab(s, id); l.runs++; l.best = Math.max(l.best, pct); });
}

function progressLifeDone(id) {
    if (!id || progressState.lives[id]) return;
    progressCommit(s => { s.lives[id] = 1; });
}

function progressBadgeTile(b, earned) {
    const el = document.createElement('div');
    el.className = 'badge-tile' + (earned ? ' earned' : '');
    const icon = document.createElement('span'); icon.className = 'badge-tile-icon'; icon.setAttribute('aria-hidden', 'true'); icon.textContent = earned ? b.icon : '🔒';
    const name = document.createElement('b'); name.textContent = progressHi() ? b.hi : `${b.en} (${b.hi})`;
    const how = document.createElement('span'); how.className = 'badge-tile-how';
    how.textContent = (earned ? '✓ ' : '') + b.how[progressHi() ? 1 : 0];
    el.append(icon, name, how);
    return el;
}

function progressRender() {
    if (typeof document === 'undefined') return;
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const hi = progressHi();
    const sims = progressSims();
    const xp = progressXP(progressState), lv = progressLevel(xp), rank = progressRank(lv.level);
    const counts = progressCounts(progressState, sims, progressLivesTotal());
    set('nav-xp', `${xp} XP`);
    set('nav-level', hi ? `स्तर ${lv.level}` : `Lv ${lv.level}`);
    set('p-level-text', hi ? `स्तर ${lv.level} — ${rank[2]}` : `Level ${lv.level} — ${rank[1]} (${rank[2]})`);
    set('xp-label', hi ? `अगले स्तर के लिए ${lv.into} / ${lv.need} XP` : `${lv.into} / ${lv.need} XP to next level`);
    const fill = document.getElementById('xp-fill');
    if (fill) fill.style.width = `${100 * lv.into / lv.need}%`;
    set('ps-totalxp', xp);
    set('ps-sims', counts.used);
    set('ps-quizzes', counts.passed);
    set('ps-badges', Object.keys(progressState.badges).length);

    Object.entries(progressModules(progressState, sims)).forEach(([m, c]) => {
        const pct = Math.round(100 * c.passed / c.total);
        set(`pct-${m}`, `${pct}%`);
        set(`tab-pct-${m}`, `${pct}%`);
        const ring = document.getElementById(`ring-${m}`);
        if (ring) ring.style.strokeDashoffset = String(100 - pct);
    });
    document.querySelectorAll('.sim-card[data-sim-id]').forEach(card => {
        const st = progressLabStatus(card.dataset.simId);
        const mark = card.querySelector('.sim-card-status');
        if (!mark) return;
        const best = Math.round(100 * ((progressState.labs[card.dataset.simId] || {}).best || 0));
        mark.textContent = st === 'passed' ? `✓ ${best}%` : st === 'used' ? (hi ? '◐ शुरू किया' : '◐ Started') : '';
        mark.dataset.status = st;
    });

    const earned = PROGRESS_BADGES.filter(b => progressState.badges[b.id]).sort((a, b) => progressState.badges[b.id] - progressState.badges[a.id]);
    const rest = PROGRESS_BADGES.filter(b => !progressState.badges[b.id]);
    ['recent-badges', 'all-badges-grid'].forEach(id => {
        const host = document.getElementById(id);
        if (!host) return;
        host.textContent = '';
        earned.forEach(b => host.appendChild(progressBadgeTile(b, true)));
        rest.forEach(b => host.appendChild(progressBadgeTile(b, false)));
    });
}

(function progressWire() {
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
    // "Hands-on" = the student's own (trusted) input inside the lab's stage
    // or controls; a script re-rendering the lab never earns anything.
    const used = e => {
        if (!e.isTrusted || typeof currentSim === 'undefined' || !currentSim) return;
        if (e.target.closest && e.target.closest('.fit-bar, .controls-panel-header')) return;
        if (e.type === 'click' && !e.target.closest('button')) return;
        if (e.target.closest && e.target.closest('#controls-panel, #canvas-shell, .cw-card')) progressLabUsed(currentSim.id);
    };
    ['input', 'click'].forEach(t => document.addEventListener(t, used));
    document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.gl-handle, .lg-handle')) used(e); });

    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.getElementById('progress-reset');
        if (!btn) return;
        let armed = 0;
        const label = () => progressHi() ? 'मेरी प्रगति मिटाएँ' : 'Clear my progress (प्रगति मिटाएँ)';
        btn.addEventListener('click', () => {
            if (!armed) {
                btn.textContent = progressHi() ? 'पक्का? सारे XP और बैज मिटाने के लिए फिर दबाएँ' : 'Sure? Press again to erase all XP and badges';
                armed = setTimeout(() => { armed = 0; btn.textContent = label(); }, 5000);
                return;
            }
            clearTimeout(armed); armed = 0;
            progressState = progressBlank();
            progressSave(); progressRender();
            btn.textContent = label();
        });
    });
})();
