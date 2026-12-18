// ══════════════════════════════════════════════════════════════
// Flipbook (पाठ्यपुस्तक पन्ने): a lab read like textbook pages.
//
// A simulator opts in by having an entry in FLIPBOOKS. Each page is a
// short textbook passage beside the live graph: opening a page sets the
// lab's sliders to that page's example, a "Try" line asks the student to
// do one thing on the graph, and a check() turns the page's star on when
// they have done it. The last page is a quick check with instant
// feedback. Every number a page states comes from the sim's own model
// (see the comment above each book), and tools/test-flipbook.js checks
// each one against compute().
// ══════════════════════════════════════════════════════════════

const FB_TEXT = {
    title: ['📖 Textbook pages', '📖 पाठ्यपुस्तक पन्ने'],
    page: ['Page', 'पन्ना'],
    of: ['of', 'में से'],
    prev: ['‹ Previous', '‹ पिछला'],
    next: ['Next ›', 'अगला ›'],
    tryIt: ['Try', 'करके देखें'],
    done: ['✓ Done. Well done!', '✓ हो गया। शाबाश!'],
    notYet: ['Do it on the graph and this turns green.', 'ग्राफ़ पर करके देखें, यह हरा हो जाएगा।'],
    stars: ['pages done', 'पन्ने पूरे'],
    allDone: ['🎉 Every page done. शाबाश!', '🎉 सारे पन्ने पूरे। शाबाश!'],
    right: ['Right!', 'सही!'],
    wrong: ['Not quite.', 'ठीक नहीं।'],
    swipe: ['Swipe or use the buttons to turn the page.', 'पन्ना पलटने के लिए स्वाइप करें या बटन दबाएँ।']
};

// ── Price Ceiling & Price Floor (Class XI, Unit 7 applications) ──
// The sim's model: Demand P = 100 + shift − Q, Supply P = 20 + Q.
// With shift 0 the market clears at ₹60 and 40 units.
//   ₹40 ceiling: Qd 60, Qs 20, shortage 40; buyers would pay 100 − 20 = ₹80.
//   ₹50 ceiling: shortage 20.   ₹30 ceiling: Qs 10, black-market ₹90.
//   ₹80 floor:  Qs 60, Qd 20, surplus 40.   ₹70 floor: surplus 20.
//   Demand shift −20: market clears at ₹50, so a ₹50 ceiling stops binding.
const FB_PRICE_CONTROLS = [
    {
        set: { ctrl: 60, demandShift: 0 },
        title: ['The market finds its own price', 'बाज़ार अपनी कीमत ख़ुद तय करता है'],
        body: ['Where demand (D) meets supply (S), buyers want exactly what sellers offer. Here that is ₹60 and 40 units: point E, the equilibrium.',
            'जहाँ माँग (D) और पूर्ति (S) मिलती हैं, वहाँ ख़रीदार उतना ही चाहते हैं जितना विक्रेता देते हैं। यहाँ यह ₹60 और 40 इकाई है: बिंदु E, यानी संतुलन।'],
        try: ['Drag the dashed price line down to ₹40 or lower, then bring it back to ₹60.', 'धराशायी कीमत रेखा को ₹40 या उससे नीचे खींचें, फिर ₹60 पर वापस लाएँ।'],
        check: (s, m, seen) => {
            if (s.ctrl <= 40) seen.low = true;
            return !!seen.low && s.ctrl === 60 && s.demandShift === 0 && m.gap < 0.5;
        }
    },
    {
        set: { ctrl: 40, demandShift: 0 },
        title: ['Government sets a price ceiling', 'सरकार उच्चतम कीमत तय करती है'],
        body: ['To protect poor buyers, the government fixes a maximum price below equilibrium for essentials like wheat, sugar and kerosene sold through ration shops. At ₹40 buyers want 60 units but sellers offer only 20: a shortage (excess demand) of 40.',
            'ग़रीब ख़रीदारों की रक्षा के लिए सरकार गेहूँ, चीनी और मिट्टी के तेल जैसी ज़रूरी चीज़ों की अधिकतम कीमत संतुलन से नीचे तय करती है, जो राशन की दुकानों से बिकती हैं। ₹40 पर ख़रीदार 60 इकाई चाहते हैं पर विक्रेता केवल 20 देते हैं: 40 की कमी (अधिमाँग)।'],
        try: ['Drag the price line so the shortage is exactly 20 units.', 'कीमत रेखा को ऐसे खींचें कि कमी ठीक 20 इकाई हो।'],
        check: (s, m) => !!m.isCeiling && Math.abs(m.gap - 20) < 0.5
    },
    {
        set: { ctrl: 40, demandShift: 0 },
        title: ['Rationing and the black market', 'राशनिंग और कालाबाज़ारी'],
        body: ['Only 20 units reach the market at ₹40, so ration cards share them out. Some buyers would pay up to ₹80 for those same 20 units, and that gap is where a black market grows.',
            '₹40 पर बाज़ार में केवल 20 इकाई आती हैं, इसलिए राशन कार्ड से बँटवारा होता है। कुछ ख़रीदार इन्हीं 20 इकाइयों के लिए ₹80 तक देने को तैयार हैं, और इसी अंतर में कालाबाज़ारी पनपती है।'],
        try: ['Lower the ceiling to ₹30. How high does the black-market price climb?', 'उच्चतम सीमा ₹30 तक घटाएँ। कालाबाज़ार की कीमत कितनी ऊपर जाती है?'],
        check: (s) => s.ctrl === 30 && s.demandShift === 0
    },
    {
        set: { ctrl: 80, demandShift: 0 },
        title: ['Government sets a price floor', 'सरकार न्यूनतम कीमत तय करती है'],
        body: ['To protect farmers and workers, the government fixes a minimum price above equilibrium, such as the minimum support price (MSP) for wheat and rice, or a minimum wage. At ₹80 sellers offer 60 units but buyers want only 20: a surplus (excess supply) of 40, which the government buys and stores as a buffer stock.',
            'किसानों और मज़दूरों की रक्षा के लिए सरकार संतुलन से ऊपर न्यूनतम कीमत तय करती है, जैसे गेहूँ और धान का न्यूनतम समर्थन मूल्य (MSP) या न्यूनतम मज़दूरी। ₹80 पर विक्रेता 60 इकाई देते हैं पर ख़रीदार केवल 20 चाहते हैं: 40 का अधिशेष (अधिपूर्ति), जिसे सरकार ख़रीदकर बफ़र स्टॉक में रखती है।'],
        try: ['Drag the price line so the surplus is exactly 20 units.', 'कीमत रेखा को ऐसे खींचें कि अधिशेष ठीक 20 इकाई हो।'],
        check: (s, m) => !m.isCeiling && Math.abs(m.gap - 20) < 0.5
    },
    {
        set: { ctrl: 50, demandShift: 0 },
        title: ['A ceiling bites only below the market price', 'उच्चतम सीमा तभी असर करती है जब वह बाज़ार कीमत से नीचे हो'],
        body: ['Here a ₹50 ceiling leaves a shortage of 20. If demand falls, the market price falls too. Once it drops to the ceiling or below, the ceiling no longer changes anything.',
            'यहाँ ₹50 की उच्चतम सीमा से 20 की कमी है। माँग घटने पर बाज़ार कीमत भी घटती है। जब वह सीमा के बराबर या नीचे आ जाए, तो सीमा का कोई असर नहीं रहता।'],
        try: ['Drag the blue demand curve down until the shortage disappears, keeping the line at ₹50.', 'रेखा ₹50 पर रखते हुए नीले माँग वक्र को तब तक नीचे खींचें जब तक कमी ख़त्म न हो जाए।'],
        check: (s, m) => s.ctrl === 50 && s.demandShift <= -20 && m.gap < 0.5
    },
    {
        quiz: [
            {
                q: ['With demand unchanged, a ceiling is set at ₹40. How big is the shortage?', 'माँग वही रहते हुए उच्चतम सीमा ₹40 पर है। कमी कितनी है?'],
                options: [
                    { t: ['20 units', '20 इकाई'], why: ['20 is what sellers offer. The shortage is buyers\' 60 minus that.', '20 तो विक्रेता देते हैं। कमी = ख़रीदारों की 60 में से यह घटाएँ।'] },
                    { t: ['40 units', '40 इकाई'], ok: true, why: ['Buyers want 60, sellers offer 20, so 40 are short.', 'ख़रीदार 60 चाहते हैं, विक्रेता 20 देते हैं, इसलिए 40 की कमी।'] },
                    { t: ['60 units', '60 इकाई'], why: ['60 is what buyers want. Take away the 20 that sellers offer.', '60 तो ख़रीदार चाहते हैं। विक्रेताओं की 20 इकाई घटाएँ।'] }
                ]
            },
            {
                q: ['MSP for wheat is an example of which control?', 'गेहूँ का MSP किस नियंत्रण का उदाहरण है?'],
                options: [
                    { t: ['A price floor', 'न्यूनतम कीमत'], ok: true, why: ['It is a minimum price above equilibrium, so it creates a surplus.', 'यह संतुलन से ऊपर न्यूनतम कीमत है, इसलिए अधिशेष बनता है।'] },
                    { t: ['A price ceiling', 'उच्चतम कीमत'], why: ['A ceiling is a maximum price for buyers. MSP guarantees sellers a minimum.', 'उच्चतम सीमा ख़रीदारों के लिए अधिकतम कीमत है। MSP विक्रेताओं को न्यूनतम कीमत देता है।'] }
                ]
            }
        ],
        title: ['Quick check', 'झटपट जाँच'],
        body: ['Answer from what you saw on the graph.', 'ग्राफ़ पर जो देखा, उसी से उत्तर दें।']
    }
];

const FLIPBOOKS = {
    'micro-price-controls': FB_PRICE_CONTROLS
};

let fbState = { simId: null, page: 0, solved: {}, answers: {}, seen: {} };

function fbHi() { return typeof currentLang !== 'undefined' && currentLang === 'hi'; }
function fbT(key) { const p = FB_TEXT[key]; return p ? p[fbHi() ? 1 : 0] : key; }
function fbPick(pair) { return Array.isArray(pair) ? pair[fbHi() ? 1 : 0] : (pair || ''); }
function fbEsc(s) {
    return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function flipbookAvailable(sim) {
    return !!(sim && FLIPBOOKS[sim.id] && (!sim.mode || sim.mode === 'simulator'));
}

// The book's frame; the page itself is drawn by fbDrawPage().
function renderFlipbook(sim) {
    const book = document.createElement('section');
    book.className = 'fb-book';
    book.id = 'fb-book';
    book.setAttribute('aria-label', fbT('title'));
    if (fbState.simId !== sim.id) fbState = { simId: sim.id, page: 0, solved: {}, answers: {}, seen: {} };
    book.innerHTML = `<div class="fb-top"><span class="fb-title">${fbEsc(fbT('title'))}</span><span class="fb-stars" id="fb-stars" aria-live="polite"></span></div>
        <div class="fb-page" id="fb-page"></div>
        <div class="fb-nav"><button type="button" class="fb-btn" id="fb-prev">${fbEsc(fbT('prev'))}</button><span class="fb-count" id="fb-count"></span><button type="button" class="fb-btn primary" id="fb-next">${fbEsc(fbT('next'))}</button></div>`;
    book.querySelector('#fb-prev').addEventListener('click', () => flipbookGo(sim, fbState.page - 1));
    book.querySelector('#fb-next').addEventListener('click', () => flipbookGo(sim, fbState.page + 1));
    // Swipe sideways on the page to turn it.
    let sx = null, sy = null;
    const pageEl = book.querySelector('#fb-page');
    pageEl.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('button')) return; sx = e.clientX; sy = e.clientY; });
    pageEl.addEventListener('pointerup', e => {
        if (sx === null) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        sx = sy = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) flipbookGo(sim, fbState.page + (dx < 0 ? 1 : -1));
    });
    book.addEventListener('click', e => {
        const b = e.target.closest ? e.target.closest('.fb-opt') : null;
        if (!b) return;
        const qi = +b.getAttribute('data-q'), oi = +b.getAttribute('data-o');
        fbState.answers[`${fbState.page}:${qi}`] = oi;
        fbDrawPage(sim, book);
        fbMarkQuiz(sim);
        const again = book.querySelector(`.fb-opt[data-q="${qi}"][data-o="${oi}"]`);
        if (again && again.focus) again.focus({ preventScroll: true });
    });
    fbDrawPage(sim, book);
    return book;
}

function fbDrawPage(sim, root) {
    const pages = FLIPBOOKS[sim.id];
    const host = root || (typeof document !== 'undefined' ? document.getElementById('fb-book') : null);
    if (!pages || !host) return;
    const i = fbState.page, pg = pages[i];
    const pageEl = host.querySelector('#fb-page');
    let h = `<p class="fb-num">${fbEsc(`${fbT('page')} ${i + 1} ${fbT('of')} ${pages.length}`)}</p>`;
    h += `<h3 class="fb-h">${fbEsc(fbPick(pg.title))}</h3><p class="fb-body">${fbEsc(fbPick(pg.body))}</p>`;
    if (pg.try) {
        const ok = !!fbState.solved[i];
        h += `<div class="fb-try${ok ? ' is-done' : ''}"><b>${fbEsc(fbT('tryIt'))}:</b> ${fbEsc(fbPick(pg.try))}<p class="fb-status" id="fb-status" aria-live="polite">${fbEsc(ok ? fbT('done') : fbT('notYet'))}</p></div>`;
    }
    if (pg.quiz) {
        pg.quiz.forEach((qq, qi) => {
            const chosen = fbState.answers[`${i}:${qi}`];
            h += `<div class="fb-quiz"><p class="fb-q">${qi + 1}. ${fbEsc(fbPick(qq.q))}</p><div class="fb-opts">`;
            qq.options.forEach((o, oi) => {
                const cls = chosen === oi ? (o.ok ? ' right' : ' wrong') : '';
                h += `<button type="button" class="fb-opt${cls}" data-q="${qi}" data-o="${oi}" aria-pressed="${chosen === oi}">${fbEsc(fbPick(o.t))}</button>`;
            });
            h += `</div>`;
            if (chosen !== undefined) {
                const o = qq.options[chosen];
                h += `<p class="fb-why ${o.ok ? 'right' : 'wrong'}" aria-live="polite">${fbEsc(`${o.ok ? fbT('right') : fbT('wrong')} ${fbPick(o.why)}`)}</p>`;
            }
            h += `</div>`;
        });
    }
    pageEl.innerHTML = h;
    pageEl.classList.remove('fb-turn');
    void pageEl.offsetWidth;
    pageEl.classList.add('fb-turn');
    const count = host.querySelector('#fb-count');
    if (count) count.innerHTML = pages.map((p, k) => `<span class="fb-dot${k === i ? ' on' : ''}${fbState.solved[k] ? ' done' : ''}" aria-hidden="true"></span>`).join('');
    const prev = host.querySelector('#fb-prev'), next = host.querySelector('#fb-next');
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === pages.length - 1;
    fbDrawStars(sim, host);
}

function fbDrawStars(sim, root) {
    const pages = FLIPBOOKS[sim.id];
    const el = (root || document).querySelector('#fb-stars');
    if (!el || !pages) return;
    const n = pages.filter((_, k) => fbState.solved[k]).length;
    el.textContent = n === pages.length ? fbT('allDone') : `⭐ ${n}/${pages.length} ${fbT('stars')}`;
}

// Turn to page i and set the lab to that page's example.
function flipbookGo(sim, i) {
    const pages = FLIPBOOKS[sim.id];
    if (!pages) return;
    const k = Math.max(0, Math.min(pages.length - 1, i));
    if (k === fbState.page && typeof document !== 'undefined' && document.getElementById('fb-page') && document.getElementById('fb-page').innerHTML) return;
    fbState.page = k;
    fbDrawPage(sim);
    const set = pages[k].set;
    if (set) fbApplySet(sim, set);
}

function fbApplySet(sim, set) {
    if (typeof simEngineState === 'undefined') return;
    let changed = false;
    Object.keys(set).forEach(id => {
        const v = set[id];
        if (simEngineState[id] !== v) changed = true;
        simEngineState[id] = v;
        if (typeof document === 'undefined') return;
        const range = document.getElementById(`ctl-${id}`), num = document.getElementById(`ctl-${id}-num`);
        if (range) range.value = String(v);
        if (num) num.value = String(v);
    });
    if (changed && typeof renderSimChart === 'function') renderSimChart(sim);
}

// After the sliders are built: put them at the open page's example
// (no redraw here; the engine draws right after buildControls).
function flipbookRestore(sim) {
    const pages = FLIPBOOKS[sim.id];
    const pg = pages && pages[fbState.page];
    if (!pg || !pg.set || fbState.page === 0) return;
    Object.keys(pg.set).forEach(id => {
        simEngineState[id] = pg.set[id];
        const range = document.getElementById(`ctl-${id}`), num = document.getElementById(`ctl-${id}-num`);
        if (range) range.value = String(pg.set[id]);
        if (num) num.value = String(pg.set[id]);
    });
}

// Called after every recompute: light up the page's star when its "Try"
// is done. A page stays solved once solved.
function flipbookOnUpdate(sim, metrics) {
    const pages = sim && FLIPBOOKS[sim.id];
    if (!pages || fbState.simId !== sim.id) return;
    const i = fbState.page, pg = pages[i];
    if (!pg || typeof pg.check !== 'function' || fbState.solved[i]) return;
    let ok;
    const seen = fbState.seen[i] || (fbState.seen[i] = {});
    try { ok = !!pg.check(simEngineState, metrics || {}, seen); } catch { ok = false; }
    if (!ok) return;
    fbState.solved[i] = true;
    if (typeof document === 'undefined') return;
    const tryEl = document.querySelector('#fb-book .fb-try');
    const status = document.getElementById('fb-status');
    if (tryEl) tryEl.classList.add('is-done');
    if (status) status.textContent = fbT('done');
    const dots = document.querySelectorAll('#fb-count .fb-dot');
    if (dots[i]) dots[i].classList.add('done');
    fbDrawStars(sim);
}

// The quiz page counts as done when every question is answered right.
function fbMarkQuiz(sim) {
    const pages = FLIPBOOKS[sim.id], i = fbState.page, pg = pages && pages[i];
    if (!pg || !pg.quiz) return;
    const all = pg.quiz.every((qq, qi) => { const a = fbState.answers[`${i}:${qi}`]; return a !== undefined && qq.options[a].ok; });
    if (all && !fbState.solved[i]) { fbState.solved[i] = true; fbDrawPage(sim); }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FLIPBOOKS, FB_TEXT, flipbookAvailable, renderFlipbook, flipbookGo, flipbookOnUpdate, flipbookRestore };
}
