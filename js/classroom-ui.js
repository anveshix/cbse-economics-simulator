// js/classroom-ui.js — wires js/classroom.js into the app: 📎 Assign (teacher),
// opening an assignment link (student), 🎫 exit ticket on quiz results.
// Reads the sim's own controls; contains no economics.
(function () {
    const T = (en, hi) => (typeof currentLang !== 'undefined' && currentLang === 'hi' ? hi : en);
    const NAME_KEY = 'econsim-student-name';

    function collectControls(sim) {
        if (sim.mode === 'graphlab' && typeof glState !== 'undefined') return Object.assign({}, glState);
        if ((!sim.mode || sim.mode === 'simulator') && typeof simEngineState !== 'undefined') return Object.assign({}, simEngineState);
        return {};
    }
    function applyControls(sim, ctl) {
        const ids = Object.keys(ctl || {});
        if (sim.mode === 'graphlab' && typeof glSetVar === 'function') {
            ids.forEach(id => { if (typeof ctl[id] === 'number') glSetVar(id, ctl[id], { silent: true }); });
        } else if (!sim.mode || sim.mode === 'simulator') {
            (sim.controls || []).forEach(c => {
                if (!(c.id in ctl)) return;
                if (c.type === 'select') {
                    const i = (c.options || []).findIndex(o => String(o.value) === String(ctl[c.id]));
                    const g = document.getElementById('ctl-' + c.id);
                    const btn = g && g.querySelectorAll('.segmented-btn')[i];
                    if (btn) btn.click();
                } else if (typeof ctl[c.id] === 'number') {
                    const el = document.getElementById(`ctl-${c.id}-num`);
                    if (el) { el.value = Math.min(c.max, Math.max(c.min, ctl[c.id])); el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('blur')); }
                }
            });
        }
    }
    function toast(msg) {
        const s = document.getElementById('graph-export-status');
        if (s) { s.textContent = msg; setTimeout(() => { if (s.textContent === msg) s.textContent = ''; }, 3500); }
    }
    function banner(note) {
        let el = document.getElementById('assign-banner');
        if (!el) {
            el = document.createElement('div'); el.id = 'assign-banner'; el.className = 'assign-banner';
            const body = document.querySelector('.sim-body'); if (body) body.parentNode.insertBefore(el, body);
        }
        el.textContent = '📎 ' + T('Assigned by your teacher: ', 'शिक्षक द्वारा दिया गया: ') + note;
        el.hidden = !note;
    }
    function makeLink() {
        if (typeof currentSim === 'undefined' || !currentSim) return '';
        const note = window.prompt(T('Instruction for students (optional, max 140 chars):', 'विद्यार्थियों के लिए निर्देश (वैकल्पिक, अधिकतम 140 अक्षर):'), '');
        if (note === null) return '';
        const code = Classroom.encodeAssignment({ simId: currentSim.id, lang: currentLang, controls: collectControls(currentSim), note });
        return location.href.split('#')[0] + '#a=' + code;
    }
    async function assignClick() {
        const link = makeLink(); if (!link) return;
        try { await navigator.clipboard.writeText(link); toast(T('✓ Assignment link copied', '✓ असाइनमेंट लिंक कॉपी हुआ')); }
        catch { window.prompt(T('Copy this link:', 'यह लिंक कॉपी करें:'), link); }
    }
    function openFromHash() {
        const m = /^#a=(.+)$/.exec(location.hash); if (!m) return;
        const a = Classroom.decodeAssignment(m[1]);
        if (!a || typeof SIMS === 'undefined') return;
        const sim = SIMS.find(s => s.id === a.simId); if (!sim) return;
        if (a.lang && a.lang !== currentLang && typeof applyLanguage === 'function') applyLanguage(a.lang);
        openSim(sim.id);
        // Controls are built synchronously by renderSim; apply after the first paint.
        setTimeout(() => { applyControls(sim, a.controls); banner(a.note); }, 0);
        history.replaceState(null, '', location.pathname + location.search);
    }
    function showTicket() {
        const { score, questions, sim } = quizState; if (!sim || !questions.length) return;
        const host = document.getElementById('quiz-result'); if (!host) return;
        let box = document.getElementById('exit-ticket');
        if (!box) { box = document.createElement('div'); box.id = 'exit-ticket'; box.className = 'exit-ticket'; host.appendChild(box); }
        const name = localStorage.getItem(NAME_KEY) || '';
        const d = new Date(), day = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
        const build = n => Classroom.encodeTicket({ simId: sim.id, name: n, score, total: questions.length, day, lang: currentLang, missed: quizState.missed });
        box.innerHTML = '';
        const lab = document.createElement('label'); lab.textContent = T('🎫 Exit ticket — your name: ', '🎫 एग्ज़िट टिकट — आपका नाम: ');
        const inp = document.createElement('input'); inp.maxLength = 24; inp.value = name; inp.className = 'exit-ticket-name';
        const code = document.createElement('code'); code.className = 'exit-ticket-code'; code.textContent = build(name);
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'reset-btn'; btn.textContent = T('Copy code', 'कोड कॉपी करें');
        inp.addEventListener('input', () => { localStorage.setItem(NAME_KEY, inp.value); code.textContent = build(inp.value); });
        btn.addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(code.textContent).then(() => { btn.textContent = T('✓ Copied', '✓ कॉपी हुआ'); }); });
        lab.appendChild(inp); box.append(lab, code, btn);
    }
    document.addEventListener('DOMContentLoaded', () => {
        const bar = document.querySelector('.sim-topbar-actions');
        if (bar && !document.getElementById('assign-btn')) {
            const b = document.createElement('button'); b.type = 'button'; b.id = 'assign-btn'; b.className = 'projector-btn';
            b.title = 'Copy a link that opens this lab with these exact settings'; b.textContent = '📎 Assign';
            b.addEventListener('click', assignClick); bar.insertBefore(b, document.getElementById('projector-toggle'));
        }
        if (typeof quizMachine !== 'undefined') quizMachine.subscribe(st => { if (st === 'results') setTimeout(showTicket, 0); });
        if (typeof onSimLeave === 'function') onSimLeave(() => banner(''));
        setTimeout(openFromHash, 0);
        window.addEventListener('hashchange', openFromHash); // link pasted into an already-open tab
    });
})();
