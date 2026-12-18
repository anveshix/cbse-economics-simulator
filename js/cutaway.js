// ══════════════════════════════════════════════════════════════
// Cutaway scenes (कटअवे दृश्य): a concept shown inside an everyday
// Indian place that is cut open, with the live graph drawn inside it.
//
// A lab opts in by having an entry in CUTAWAYS. The scene sits at the
// top of the lab, above the lab's own graph and table, and is rebuilt
// each time a lab opens (cutawayMount). Every number the scene shows is
// computed here in code, and tools/test-cutaway.js checks them.
//
// Correlation (सहसंबंध), Class XI Statistics Unit 3: a chai stall cut
// into three floors. The street shows the month's weather, the stall
// shows that month's sales, and the cellar blackboard gets one chalk
// dot per month on a scatter diagram, with Karl Pearson's r on a dial.
// The data is example data (not a survey), shaped like a year in the
// plains of North India, and the scene says so.
// ══════════════════════════════════════════════════════════════

const CW_TEXT = {
    badge: ['Cutaway scene (कटअवे दृश्य)', 'कटअवे दृश्य'],
    title: ['Correlation (सहसंबंध): inside the chai stall', 'सहसंबंध: चाय की टपरी के अंदर'],
    sub: ['Play a year at a roadside chai stall. Each month drops one chalk dot onto the blackboard in the cellar, and the dial shows r.',
        'सड़क किनारे की चाय की टपरी पर एक साल चलाइए। हर महीना तहख़ाने के श्यामपट पर चॉक का एक बिंदु गिराता है, और डायल r दिखाता है।'],
    stories: ['Pick a story', 'कहानी चुनें'],
    play: ['▶ Play the year (साल चलाएँ)', '▶ साल चलाएँ'],
    pause: ['⏸ Pause (रोकें)', '⏸ रोकें'],
    step: ['+1 month (एक महीना)', '+1 महीना'],
    mix: ['Mixed-up days (अनियमित दिन)', 'अनियमित दिन'],
    mixHint: ['Real days are never perfectly regular: a wedding, a holiday, a shop closed for a day. Push it up and watch the dots spread and r move toward 0.',
        'असली दिन कभी पूरी तरह नियमित नहीं होते: कोई शादी, छुट्टी, या दुकान एक दिन बंद। इसे बढ़ाइए और देखिए कि बिंदु फैलते हैं और r शून्य की ओर जाता है।'],
    wholeYear: ['Whole year', 'पूरा साल'],
    ofMonths: ['of 12 months', '/12 महीने'],
    yearShort: ['whole year (पूरा साल)', 'पूरा साल'],
    work: ["Show the working (गणना देखें): Karl Pearson's r", 'गणना देखें: कार्ल पियरसन का r'],
    month: ['Month', 'महीना'],
    rRange: ['r always lies between −1 and +1.', 'r हमेशा −1 और +1 के बीच रहता है।'],
    example: ['The numbers are example data made for teaching, shaped like a year in the plains of North India. They are not survey results.',
        'ये आँकड़े पढ़ाने के लिए बनाए गए उदाहरण हैं, उत्तर भारत के मैदानी इलाक़े के एक साल जैसे। ये किसी सर्वेक्षण के परिणाम नहीं हैं।'],
    look: ['Look and answer (देखकर बताइए)', 'देखकर बताइए'],
    stall: ['THE STALL (दुकान), cut open', 'दुकान, कटी हुई'],
    board: ['Cellar blackboard (श्यामपट): scatter diagram', 'तहख़ाने का श्यामपट: प्रकीर्ण आरेख'],
    hidden: ['Hidden cause: rain (छिपा कारण: वर्षा)', 'छिपा कारण: वर्षा'],
    temp: ['temperature (तापमान)', 'तापमान'],
    rain: ['Rain', 'वर्षा'],
    umbrellas: ['umbrellas', 'छाते'],
    hide: ['Hide the scene', 'दृश्य छिपाएँ'],
    show: ['Show the scene', 'दृश्य दिखाएँ']
};

const CW_MONTHS = [['Jan', 'जन'], ['Feb', 'फ़र'], ['Mar', 'मार्च'], ['Apr', 'अप्रै'], ['May', 'मई'], ['Jun', 'जून'],
    ['Jul', 'जुला'], ['Aug', 'अग'], ['Sep', 'सित'], ['Oct', 'अक्टू'], ['Nov', 'नव'], ['Dec', 'दिस']];

// Monthly mean temperature (°C) and rain (mm), rounded, for a North Indian
// plains town; used only to shape the example data.
const CW_TEMP = [14, 17, 23, 29, 33, 32, 29, 28, 28, 25, 20, 15];
const CW_RAIN = [15, 20, 15, 10, 20, 110, 260, 250, 160, 30, 5, 8];
// Fixed "mixed-up day" shocks, so the same slider value always gives the
// same dots (and the same r) for every student in the class.
const CW_E1 = [0.3, -0.8, 0.5, -0.2, 0.9, -0.6, 0.1, -0.9, 0.7, -0.4, 0.6, -0.1];
const CW_E2 = [-0.5, 0.4, -0.9, 0.6, -0.2, 0.8, -0.7, 0.3, -0.1, 0.9, -0.4, 0.2];
const CW_E4 = [0.6, -0.3, -0.8, 0.9, -0.5, 0.2, 0.7, -0.9, 0.1, 0.4, -0.6, -0.2];

const cwPos = v => Math.max(0, Math.round(v));

const CW_STORIES = {
    tea: {
        chip: ['☕ Tea and heat', 'चाय और गर्मी'], chipHi: 'चाय और गर्मी', icon: '☕', street: 'temp', tool: 'kettle',
        x: ['Temperature °C (तापमान)', 'तापमान °C'], y: ['Cups of tea a day', 'प्रति दिन चाय के कप'], unit: ['cups a day (कप / दिन)', 'कप प्रति दिन'],
        xs: () => CW_TEMP.slice(),
        ys: k => CW_TEMP.map((t, i) => cwPos(260 - 5.5 * t + CW_E1[i] * k * 60)),
        msg: ['Hotter months, fewer cups. As one value goes up the other goes down, so the correlation is negative (ऋणात्मक).',
            'गर्म महीने, कम कप। एक मान बढ़ने पर दूसरा घटता है, इसलिए सहसंबंध ऋणात्मक है।']
    },
    kulfi: {
        chip: ['🍦 Kulfi and heat', 'कुल्फ़ी और गर्मी'], chipHi: 'कुल्फ़ी और गर्मी', icon: '🍦', street: 'temp', tool: 'matka',
        x: ['Temperature °C (तापमान)', 'तापमान °C'], y: ['Kulfis sold a day', 'प्रति दिन बिकी कुल्फ़ी'], unit: ['kulfis a day (प्रति दिन)', 'कुल्फ़ी प्रति दिन'],
        xs: () => CW_TEMP.slice(),
        ys: k => CW_TEMP.map((t, i) => cwPos(10 * t - 120 + CW_E2[i] * k * 110)),
        msg: ['Hotter months, more kulfi. Both values rise together, so the correlation is positive (धनात्मक).',
            'गर्म महीने, ज़्यादा कुल्फ़ी। दोनों मान साथ बढ़ते हैं, इसलिए सहसंबंध धनात्मक है।']
    },
    rain: {
        chip: ['☂️ Umbrellas and pakodas', 'छाते और पकौड़े'], chipHi: 'छाते और पकौड़े', icon: '🍽️', street: 'rain', tool: 'kadhai', hidden: true,
        x: ['Umbrellas sold (बिके छाते)', 'बिके छाते'], y: ['Pakoda plates sold', 'बिकी पकौड़े की प्लेट'], unit: ['plates a month (प्रति माह)', 'प्लेट प्रति माह'],
        xs: k => CW_RAIN.map((r, i) => cwPos(3 + r * 0.12 + CW_E1[i] * k * 12)),
        ys: k => CW_RAIN.map((r, i) => cwPos(30 + r * 0.35 + CW_E2[i] * k * 45)),
        msg: ['Umbrella sales and pakoda sales rise together, yet umbrellas do not make anyone hungry. Rain drives both. Correlation does not prove that one thing causes the other (सहसंबंध कारण नहीं).',
            'छाते और पकौड़े साथ बढ़ते हैं, पर छाते से भूख नहीं लगती। दोनों का कारण वर्षा है। सहसंबंध यह सिद्ध नहीं करता कि एक चीज़ दूसरी का कारण है।']
    },
    paper: {
        chip: ['📰 Papers and heat', 'अख़बार और गर्मी'], chipHi: 'अख़बार और गर्मी', icon: '📰', street: 'temp', tool: 'bundle',
        x: ['Temperature °C (तापमान)', 'तापमान °C'], y: ['Newspapers sold a day', 'प्रति दिन बिके अख़बार'], unit: ['papers a day (प्रति दिन)', 'अख़बार प्रति दिन'],
        xs: () => CW_TEMP.slice(),
        ys: k => CW_TEMP.map((t, i) => Math.round(120 + CW_E4[i] * (20 + 40 * k))),
        msg: ['The heat has nothing to do with how many papers people buy, so the dots make a shapeless cloud and r stays near 0.',
            'गर्मी का अख़बार की बिक्री से कोई संबंध नहीं, इसलिए बिंदु एक बेढंगा बादल बनाते हैं और r शून्य के पास रहता है।']
    }
};
const CW_STORY_IDS = ['tea', 'kulfi', 'rain', 'paper'];
const CW_TOOLS = { kettle: ['kettle (केतली)', 'केतली'], matka: ['matka (मटका)', 'मटका'], kadhai: ['kadhai (कढ़ाई)', 'कढ़ाई'], bundle: ['bundle (गड्डी)', 'गड्डी'] };

const CW_QUIZ = {
    q: ['Pick the tea story and look at the blackboard. As the months get hotter, which way do the chalk dots go?',
        'चाय वाली कहानी चुनकर श्यामपट देखें। महीने जितने गर्म होते हैं, चॉक के बिंदु किस ओर जाते हैं?'],
    opts: [
        { t: ['Down to the right (दाएँ नीचे)', 'दाएँ नीचे'], ok: true, why: ['Right. Dots going down to the right mean negative correlation.', 'सही। दाएँ नीचे जाते बिंदु ऋणात्मक सहसंबंध बताते हैं।'] },
        { t: ['Up to the right (दाएँ ऊपर)', 'दाएँ ऊपर'], why: ['Look again: the hot months sit low on the board.', 'फिर देखें: गर्म महीने श्यामपट पर नीचे हैं।'] },
        { t: ['No pattern (कोई पैटर्न नहीं)', 'कोई पैटर्न नहीं'], why: ['The dots hug a line, so there is a clear pattern.', 'बिंदु एक रेखा के पास हैं, इसलिए साफ़ पैटर्न है।'] }
    ]
};

// ── maths ───────────────────────────────────────────────────────
function cwData(storyId, mix) {
    const s = CW_STORIES[storyId];
    return { xs: s.xs(mix), ys: s.ys(mix) };
}
// Karl Pearson's r by the deviations method, with every column of the
// working table so the scene can show it.
function cwPearson(xs, ys) {
    const n = xs.length;
    const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    const rows = [];
    for (let i = 0; i < n; i++) {
        const dx = xs[i] - mx, dy = ys[i] - my;
        sxy += dx * dy; sxx += dx * dx; syy += dy * dy;
        rows.push([xs[i], ys[i], dx, dy, dx * dy, dx * dx, dy * dy]);
    }
    return { r: sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0, mx, my, sxy, sxx, syy, rows, sumX: mx * n, sumY: my * n };
}
// Words for r: the bands NCERT-style books use for a first reading.
function cwWords(r) {
    const a = Math.abs(r);
    const strength = a >= 0.9 ? ['very strong', 'बहुत प्रबल'] : a >= 0.7 ? ['strong', 'प्रबल'] : a >= 0.4 ? ['moderate', 'मध्यम'] : a >= 0.2 ? ['weak', 'दुर्बल'] : ['almost no', 'लगभग कोई'];
    const dir = a < 0.2 ? ['correlation', 'सहसंबंध नहीं'] : r > 0 ? ['positive', 'धनात्मक'] : ['negative', 'ऋणात्मक'];
    const kind = a < 0.2 ? 'zero' : r > 0 ? 'pos' : 'neg';
    return { strength, dir, kind };
}

// ── text helpers ────────────────────────────────────────────────
function cwHi() { return typeof currentLang !== 'undefined' && currentLang === 'hi'; }
function cwT(pair) { return Array.isArray(pair) ? pair[cwHi() ? 1 : 0] : (CW_TEXT[pair] ? CW_TEXT[pair][cwHi() ? 1 : 0] : pair); }
function cwEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
const cwMinus = s => String(s).replace(/-/g, '−');
const cwF1 = v => cwMinus((Math.round(v * 10) / 10).toLocaleString('en-IN'));
const cwF2 = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);

// ── state and mounting ──────────────────────────────────────────
const cwState = { story: 'tea', mix: 0.3, shown: 12, timer: null, simId: null };

function cwReduced() {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function cwStop(root) {
    if (cwState.timer) { clearInterval(cwState.timer); cwState.timer = null; }
    const b = root && root.querySelector('#cw-play');
    if (b) b.textContent = cwT('play');
}

function cutawayAvailable(sim) { return !!(sim && CUTAWAYS[sim.id]); }

// Called every time a lab opens: removes the last lab's scene and adds
// this lab's scene, if it has one, at the top of the lab's left column.
function cutawayMount(sim) {
    if (typeof document === 'undefined') return null;
    cwStop(null);
    document.querySelectorAll('.cw-card').forEach(el => el.remove());
    if (!cutawayAvailable(sim)) { cwState.simId = null; return null; }
    const left = document.querySelector('.sim-left');
    if (!left) return null;
    cwState.simId = sim.id;
    cwState.story = 'tea'; cwState.mix = 0.3; cwState.shown = 12;
    const card = document.createElement('section');
    card.className = 'cw-card';
    card.setAttribute('aria-label', cwT('badge'));
    left.insertBefore(card, left.firstChild);
    CUTAWAYS[sim.id].build(card);
    return card;
}

// ── the Correlation scene ───────────────────────────────────────
function cwBuildCorrelation(card) {
    card.innerHTML = `
        <div class="cw-top">
            <span class="cw-badge">${cwEsc(cwT('badge'))}</span>
            <button type="button" class="cw-hide" id="cw-hide" aria-expanded="true">${cwEsc(cwT('hide'))}</button>
        </div>
        <div class="cw-inner" id="cw-inner">
            <h2 class="cw-h">${cwEsc(cwT('title'))}</h2>
            <p class="cw-sub">${cwEsc(cwT('sub'))}</p>
            <div class="cw-stories" role="group" aria-label="${cwEsc(cwT('stories'))}">
                ${CW_STORY_IDS.map(id => `<button type="button" class="cw-chip" data-story="${id}" aria-pressed="${id === cwState.story}">${cwEsc(cwT(CW_STORIES[id].chip))}${cwHi() ? '' : `<small>${cwEsc(CW_STORIES[id].chipHi)}</small>`}</button>`).join('')}
            </div>
            <div class="cw-layout">
                <div class="cw-scene"><svg id="cw-svg" viewBox="0 0 360 660" role="img"></svg></div>
                <div class="cw-side">
                    <div class="cw-controls">
                        <button type="button" class="cw-btn primary" id="cw-play">${cwEsc(cwT('play'))}</button>
                        <button type="button" class="cw-btn" id="cw-step">${cwEsc(cwT('step'))}</button>
                        <div class="cw-slider">
                            <label for="cw-mix"><span>${cwEsc(cwT('mix'))}</span><span id="cw-mixv">30%</span></label>
                            <input id="cw-mix" type="range" min="0" max="100" step="10" value="30">
                            <p class="cw-note">${cwEsc(cwT('mixHint'))}</p>
                        </div>
                    </div>
                    <div class="cw-meaning" id="cw-meaning" aria-live="polite"></div>
                    <div class="cw-quiz" id="cw-quiz"></div>
                    <details class="cw-work"><summary>${cwEsc(cwT('work'))}</summary><div id="cw-work-body"></div></details>
                    <p class="cw-note">${cwEsc(cwT('example'))}</p>
                </div>
            </div>
        </div>`;
    const $ = sel => card.querySelector(sel);
    $('#cw-hide').addEventListener('click', () => {
        const inner = $('#cw-inner');
        const open = !inner.hidden;
        inner.hidden = open;
        if (open) cwStop(card);
        $('#cw-hide').textContent = cwT(open ? 'show' : 'hide');
        $('#cw-hide').setAttribute('aria-expanded', String(!open));
    });
    $('#cw-play').addEventListener('click', () => {
        if (cwState.timer) { cwStop(card); return; }
        cwState.shown = 1; cwDrawCorrelation(card);
        $('#cw-play').textContent = cwT('pause');
        cwState.timer = setInterval(() => {
            if (!card.isConnected || cwState.shown >= 12) { cwStop(card); return; }
            cwState.shown++; cwDrawCorrelation(card);
        }, cwReduced() ? 250 : 750);
    });
    $('#cw-step').addEventListener('click', () => { cwStop(card); cwState.shown = cwState.shown >= 12 ? 1 : cwState.shown + 1; cwDrawCorrelation(card); });
    $('#cw-mix').addEventListener('input', e => { cwState.mix = Number(e.target.value) / 100; $('#cw-mixv').textContent = e.target.value + '%'; cwDrawCorrelation(card); });
    card.querySelectorAll('.cw-chip').forEach(b => b.addEventListener('click', () => {
        cwStop(card);
        cwState.story = b.dataset.story; cwState.shown = 12;
        card.querySelectorAll('.cw-chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        cwDrawCorrelation(card);
    }));
    cwQuiz(card);
    cwDrawCorrelation(card);
}

function cwQuiz(card) {
    const box = card.querySelector('#cw-quiz');
    box.innerHTML = `<h3>${cwEsc(cwT('look'))}</h3><p>${cwEsc(cwT(CW_QUIZ.q))}</p>
        <div class="cw-opts">${CW_QUIZ.opts.map((o, i) => `<button type="button" class="cw-opt" data-i="${i}">${cwEsc(cwT(o.t))}</button>`).join('')}</div>
        <p class="cw-why" aria-live="polite"></p>`;
    box.querySelectorAll('.cw-opt').forEach(b => b.addEventListener('click', () => {
        const o = CW_QUIZ.opts[Number(b.dataset.i)];
        box.querySelectorAll('.cw-opt').forEach(x => x.classList.remove('right', 'wrong'));
        b.classList.add(o.ok ? 'right' : 'wrong');
        const why = box.querySelector('.cw-why');
        why.textContent = cwT(o.why);
        why.className = 'cw-why ' + (o.ok ? 'right' : 'wrong');
    }));
}

const CW_CHALK = '#f4f1e6', CW_BOARD = '#23392f', CW_GOLD = '#fde68a';

function cwMixHex(a, b, u) {
    return '#' + [0, 2, 4].map(j => Math.round(parseInt(a.substr(j, 2), 16) * (1 - u) + parseInt(b.substr(j, 2), 16) * u).toString(16).padStart(2, '0')).join('');
}

function cwSceneSVG(storyId, mix, shown) {
    const S = CW_STORIES[storyId];
    const { xs, ys } = cwData(storyId, mix);
    const m = Math.max(0, Math.min(11, shown - 1));
    const P = cwPearson(xs, ys);
    const p = shown >= 3 ? cwPearson(xs.slice(0, shown), ys.slice(0, shown)) : null;
    const mon = CW_MONTHS[m];
    const t = CW_TEMP[m], rain = CW_RAIN[m];
    const hot = Math.max(0, Math.min(1, (t - 12) / 22));
    const wet = storyId === 'rain' && rain > 60;
    let g = `<defs><linearGradient id="cw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wet ? '#7f93a3' : cwMixHex('8fc9ec', 'f6c177', hot)}"/><stop offset="1" stop-color="#dff0f8"/></linearGradient>
        <pattern id="cw-brick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#b9785a"/><path d="M0 0H24M0 6H24M12 0V6M0 6V12M24 6V12" stroke="#9a5d43" stroke-width="1"/></pattern></defs>`;
    // Floor 1: the street and the weather.
    g += `<rect x="0" y="0" width="360" height="150" fill="url(#cw-sky)"/>`;
    if (S.street === 'rain') {
        g += `<g fill="#eef3f6" opacity=".95"><ellipse cx="90" cy="48" rx="44" ry="16"/><ellipse cx="120" cy="40" rx="30" ry="14"/><ellipse cx="250" cy="54" rx="50" ry="17"/></g>`;
        const drops = Math.round(rain / 12);
        for (let i = 0; i < drops; i++) { const x = 20 + (i * 37) % 320, y = 64 + (i * 23) % 60; g += `<line class="cw-drop" x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 12}" stroke="#3b82c4" stroke-width="2" stroke-linecap="round"/>`; }
        g += `<rect x="8" y="8" width="168" height="26" rx="13" fill="#fff" stroke="#3b82c4"/><text x="92" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">${cwEsc(cwT(CW_TEXT.rain))} ${rain} mm${cwHi() ? '' : ' (वर्षा)'}</text>`;
    } else {
        g += `<circle cx="300" cy="44" r="${14 + hot * 12}" fill="#fcd34d" stroke="#f59e0b" stroke-width="3"/>`;
        const th = 20 + hot * 70;
        g += `<rect x="18" y="14" width="16" height="104" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/><rect x="22" y="${114 - th}" width="8" height="${th}" rx="4" fill="#dc2626"/><circle cx="26" cy="120" r="11" fill="#dc2626" stroke="#64748b" stroke-width="2"/>
            <text x="42" y="34" font-size="20" font-weight="800" fill="#1d2b33">${t}°C</text><text x="42" y="52" font-size="12" fill="#334155">${cwEsc(cwT('temp'))}</text>`;
    }
    g += `<text x="352" y="${S.street === 'rain' ? 26 : 100}" text-anchor="end" font-size="15" font-weight="800" fill="#1d2b33">${cwEsc(cwHi() ? mon[1] : `${mon[0]} (${mon[1]})`)}</text>`;
    g += `<rect x="0" y="134" width="360" height="16" fill="#6b7280"/><path d="M10 142H50M80 142H120M150 142H190M220 142H260M290 142H330" stroke="#f8fafc" stroke-width="2"/>`;
    // Floor 2: the stall, cut open.
    g += `<rect x="0" y="150" width="360" height="170" fill="url(#cw-brick)"/><path d="M0 150 L360 150 L345 172 L15 172 Z" fill="#8f9ba3"/>`;
    g += `<rect x="18" y="176" width="324" height="140" fill="#fdf8ee" stroke="#7a4e26" stroke-width="3"/>`;
    g += `<text x="28" y="196" font-size="12" font-weight="700" fill="#7a4e26">${cwEsc(cwT('stall'))}</text>`;
    g += `<rect x="18" y="282" width="324" height="34" fill="#7a4e26"/><rect x="18" y="278" width="324" height="6" fill="#5c3a1b"/>`;
    if (S.tool === 'matka') {
        g += `<ellipse cx="70" cy="262" rx="30" ry="18" fill="#b45309"/><rect x="50" y="232" width="40" height="30" rx="8" fill="#b45309"/><ellipse cx="70" cy="232" rx="22" ry="6" fill="#7c2d12"/>`;
    } else if (S.tool === 'bundle') {
        g += `<rect x="42" y="238" width="58" height="40" fill="#e5e7eb" stroke="#9ca3af"/><path d="M48 248H94M48 256H94M48 264H80" stroke="#6b7280" stroke-width="2"/>`;
    } else {
        g += `<rect x="44" y="250" width="54" height="28" rx="4" fill="#334155"/><path d="M52 250 q6 -10 12 0 q6 -10 12 0 q6 -10 12 0" fill="none" stroke="#f97316" stroke-width="3"/>
            <path d="M56 228 h30 l-4 22 h-22 z" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/><path d="M86 232 q12 2 8 12" fill="none" stroke="#4b5563" stroke-width="3"/>
            <path class="cw-steam" d="M62 222 q4 -8 0 -14 M72 222 q4 -8 0 -14" stroke="#cbd5e1" stroke-width="2" fill="none"/>`;
    }
    g += `<text x="71" y="302" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">${cwEsc(cwT(CW_TOOLS[S.tool]))}</text>`;
    const y = ys[m], yMax = Math.max(...ys, 1);
    const icons = Math.max(1, Math.round(y / yMax * 12));
    for (let i = 0; i < icons; i++) g += `<text x="${124 + (i % 4) * 26}" y="${272 - Math.floor(i / 4) * 24}" font-size="19" text-anchor="middle">${S.icon}</text>`;
    g += `<rect x="222" y="198" width="116" height="44" rx="8" fill="#fff" stroke="#7a4e26" stroke-width="2"/><text x="280" y="222" text-anchor="middle" font-size="20" font-weight="800" fill="#1d2b33">${y}</text><text x="280" y="237" text-anchor="middle" font-size="9.5" fill="#475569" ${cwT(S.unit).length > 18 ? ' textLength="108" lengthAdjust="spacingAndGlyphs"' : ''}>${cwEsc(cwT(S.unit))}</text>`;
    if (S.hidden) g += `<rect x="222" y="248" width="116" height="26" rx="8" fill="#e0ecfb" stroke="#3b82c4"/><text x="280" y="266" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">☂️ ${xs[m]} ${cwEsc(cwT(CW_TEXT.umbrellas))}</text>`;
    g += `<rect x="330" y="316" width="12" height="20" fill="#94a3b8"/>`;
    // Floor 3: the cellar blackboard with the scatter diagram.
    g += `<rect x="0" y="320" width="360" height="340" fill="#3f4a52"/><rect x="10" y="330" width="340" height="322" rx="6" fill="#7a4e26"/><rect x="16" y="336" width="328" height="310" rx="4" fill="${CW_BOARD}"/>`;
    g += `<text class="cw-chalk" x="26" y="356" font-size="13" fill="${CW_CHALK}">${cwEsc(cwT('board'))}</text>`;
    g += `<text class="cw-chalk" x="26" y="404" font-size="26" font-weight="700" fill="${CW_GOLD}" id="cw-rtext">r = ${p ? cwF2(p.r) : '…'}</text>`;
    g += `<text class="cw-chalk" x="26" y="422" font-size="10" fill="${CW_CHALK}" opacity=".8">${shown < 12 ? `${shown} ${cwEsc(cwT('ofMonths'))}` : cwEsc(cwT('yearShort'))}</text>`;
    if (S.hidden) g += `<rect x="24" y="432" width="230" height="22" rx="11" fill="#1e40af"/><text x="139" y="447" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${cwEsc(cwT('hidden'))}</text>`;
    // The r dial: orange end = −1, green end = +1.
    const rr = p ? p.r : 0, ang = Math.PI * (1 - (rr + 1) / 2), gx = 292, gy = 428, R = 32;
    g += `<path d="M${gx - R} ${gy} A${R} ${R} 0 0 1 ${gx + R} ${gy}" fill="#0f1f18" stroke="${CW_CHALK}" stroke-width="2"/>
        <path d="M${gx - R} ${gy} A${R} ${R} 0 0 1 ${(gx - R / 2).toFixed(1)} ${(gy - R * Math.sin(Math.PI / 3)).toFixed(1)}" stroke="#f97316" stroke-width="5" fill="none"/>
        <path d="M${(gx + R / 2).toFixed(1)} ${(gy - R * Math.sin(Math.PI / 3)).toFixed(1)} A${R} ${R} 0 0 1 ${gx + R} ${gy}" stroke="#4ade80" stroke-width="5" fill="none"/>
        <line class="cw-needle" x1="${gx}" y1="${gy}" x2="${(gx + (R - 6) * Math.cos(ang)).toFixed(1)}" y2="${(gy - (R - 6) * Math.sin(ang)).toFixed(1)}" stroke="${CW_GOLD}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="${gx}" cy="${gy}" r="4" fill="${CW_GOLD}"/>
        <text x="${gx - R}" y="${gy + 14}" font-size="10" fill="${CW_CHALK}" text-anchor="middle">−1</text><text x="${gx}" y="${gy - R - 6}" font-size="10" fill="${CW_CHALK}" text-anchor="middle">0</text><text x="${gx + R}" y="${gy + 14}" font-size="10" fill="${CW_CHALK}" text-anchor="middle">+1</text>`;
    const B = { x0: 46, x1: 336, y0: 612, y1: 470 };
    const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
    const px = v => B.x0 + 7 + (v - xmin) / ((xmax - xmin) || 1) * (B.x1 - B.x0 - 14);
    const py = v => B.y0 - 7 - (v - ymin) / ((ymax - ymin) || 1) * (B.y0 - B.y1 - 14);
    g += `<path d="M${B.x0} ${B.y1 - 6} V${B.y0} H${B.x1}" stroke="${CW_CHALK}" stroke-width="2" fill="none" opacity=".85"/>`;
    g += `<text class="cw-chalk" x="${B.x1}" y="${B.y0 + 18}" text-anchor="end" font-size="11" fill="${CW_CHALK}">${cwEsc(cwT(S.x))} →</text>`;
    g += `<text class="cw-chalk" transform="translate(${B.x0 - 10},${B.y0}) rotate(-90)" font-size="11" fill="${CW_CHALK}">${cwEsc(cwT(S.y))} →</text>`;
    if (shown === 12) {
        g += `<line x1="${px(P.mx).toFixed(1)}" y1="${B.y1}" x2="${px(P.mx).toFixed(1)}" y2="${B.y0}" stroke="${CW_GOLD}" stroke-dasharray="4 5" opacity=".6"/><line x1="${B.x0}" y1="${py(P.my).toFixed(1)}" x2="${B.x1}" y2="${py(P.my).toFixed(1)}" stroke="${CW_GOLD}" stroke-dasharray="4 5" opacity=".6"/>`;
    }
    for (let i = 0; i < shown; i++) {
        const last = i === shown - 1;
        const cx = px(xs[i]), cy = py(ys[i]);
        g += `<g class="cw-dot${last ? ' cw-new' : ''}"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${last ? CW_GOLD : CW_CHALK}" opacity=".92"/>`;
        if (last) g += `<text class="cw-chalk" x="${(cx > 290 ? cx - 9 : cx + 9).toFixed(1)}" y="${(cy - 8).toFixed(1)}" text-anchor="${cx > 290 ? 'end' : 'start'}" font-size="11" fill="${CW_GOLD}">${cwEsc(cwHi() ? CW_MONTHS[i][1] : CW_MONTHS[i][0])}</text>`;
        g += `</g>`;
    }
    const title = cwHi()
        ? `कटी हुई चाय की टपरी, ${mon[1]}: ऊपर सड़क, बीच में दुकान, नीचे श्यामपट पर ${shown} बिंदु, r = ${p ? cwF2(p.r) : '…'}`
        : `Cutaway of a chai stall in ${mon[0]}: street on top, stall in the middle, blackboard with ${shown} dots below, r = ${p ? cwF2(p.r) : '…'}`;
    return { svg: `<title>${cwEsc(title)}</title>${g}`, P, p, xs, ys };
}

function cwDrawCorrelation(card) {
    const svgEl = card.querySelector('#cw-svg');
    if (!svgEl) return;
    const out = cwSceneSVG(cwState.story, cwState.mix, cwState.shown);
    svgEl.innerHTML = out.svg;
    const S = CW_STORIES[cwState.story], P = out.P, w = cwWords(P.r);
    card.querySelector('#cw-meaning').innerHTML = `<h3>${cwEsc(cwT('wholeYear'))}: <span class="cw-tag ${w.kind}">${cwEsc(cwHi() ? `${w.strength[1]} ${w.dir[1]}` : `${w.strength[0]} ${w.dir[0]} (${w.strength[1]} ${w.dir[1]})`)}</span></h3>
        <p class="cw-r">r = ${cwF2(P.r)}</p><p>${cwEsc(cwT(S.msg))}</p>`;
    const mName = i => cwHi() ? CW_MONTHS[i][1] : CW_MONTHS[i][0];
    card.querySelector('#cw-work-body').innerHTML = `<div class="cw-table-wrap"><table class="cw-table"><thead><tr><th>${cwEsc(cwT('month'))}</th><th>X</th><th>Y</th><th>x = X−X̄</th><th>y = Y−Ȳ</th><th>xy</th><th>x²</th><th>y²</th></tr></thead><tbody>
        ${P.rows.map((r, i) => `<tr><td>${cwEsc(mName(i))}</td><td>${r[0]}</td><td>${r[1]}</td><td>${cwF1(r[2])}</td><td>${cwF1(r[3])}</td><td>${cwF1(r[4])}</td><td>${cwF1(r[5])}</td><td>${cwF1(r[6])}</td></tr>`).join('')}
        </tbody><tfoot><tr><td>Σ</td><td>${Math.round(P.sumX)}</td><td>${Math.round(P.sumY)}</td><td>0</td><td>0</td><td>${cwF1(P.sxy)}</td><td>${cwF1(P.sxx)}</td><td>${cwF1(P.syy)}</td></tr></tfoot></table></div>
        <p class="cw-formula">X̄ = ${Math.round(P.sumX)} ÷ 12 = ${cwF1(P.mx)}, Ȳ = ${Math.round(P.sumY)} ÷ 12 = ${cwF1(P.my)}<br>r = Σxy ÷ √(Σx² × Σy²)<br>r = ${cwF1(P.sxy)} ÷ √(${cwF1(P.sxx)} × ${cwF1(P.syy)}) = <b>${cwF2(P.r)}</b></p>
        <p class="cw-note">X: ${cwEsc(cwT(S.x))}. Y: ${cwEsc(cwT(S.y))}. ${cwEsc(cwT('rRange'))}</p>`;
}

const CUTAWAYS = {
    'stats-correlation': { build: cwBuildCorrelation }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CUTAWAYS, CW_STORIES, CW_STORY_IDS, CW_TEXT, CW_QUIZ, CW_TEMP, CW_RAIN, cwData, cwPearson, cwWords, cwSceneSVG, cwState, cutawayAvailable, cutawayMount };
}
