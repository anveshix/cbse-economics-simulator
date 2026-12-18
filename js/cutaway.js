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
    cwdStop(null);
    cwmStop(null);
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

function cwQuiz(card, quiz) {
    const Q = quiz || CW_QUIZ;
    const box = card.querySelector('#cw-quiz');
    box.innerHTML = `<h3>${cwEsc(cwT('look'))}</h3><p>${cwEsc(cwT(Q.q))}</p>
        <div class="cw-opts">${Q.opts.map((o, i) => `<button type="button" class="cw-opt" data-i="${i}">${cwEsc(cwT(o.t))}</button>`).join('')}</div>
        <p class="cw-why" aria-live="polite"></p>`;
    box.querySelectorAll('.cw-opt').forEach(b => b.addEventListener('click', () => {
        const o = Q.opts[Number(b.dataset.i)];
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

// ── Measures of Dispersion (परिक्षेपण के माप): gully cricket ─────
// Two batters with the same average, 40 runs over 10 innings. Raju
// scores about the same every time; Meena swings between big and small
// scores. A ground on top shows this innings' scores, the pavilion
// shelves hold all ten innings as bars, and the cellar blackboard puts
// both on one runs line with the picked measure drawn over the dots.
// Quartiles use the NCERT (N+1)/4 rule, the same as the lab below.
const CWD_A = [38, 42, 40, 36, 44, 41, 39, 43, 37, 40];
// Meena's deviations from 40; they add up to 0, so her mean stays 40 at
// every "ups and downs" setting (steps of 20% keep every score whole).
const CWD_DEV = [-30, 25, -15, 35, -25, 10, -35, 20, 5, 10];
const CWD_BIG = 100;
const CWD_TEXT = {
    title: ['Dispersion (परिक्षेपण): same average, different batters', 'परिक्षेपण: औसत एक, बल्लेबाज़ अलग'],
    sub: ['Raju and Meena both average 40 runs over 10 innings. The average hides the difference; the measures of dispersion show it.',
        'राजू और मीना दोनों का 10 पारियों में औसत 40 रन है। औसत अंतर छिपा लेता है; परिक्षेपण के माप उसे दिखाते हैं।'],
    measures: ['Pick a measure', 'माप चुनें'],
    play: ['▶ Play the innings (पारियाँ चलाएँ)', '▶ पारियाँ चलाएँ'],
    step: ['+1 innings (एक पारी)', '+1 पारी'],
    spread: ["Meena's ups and downs (उतार-चढ़ाव)", 'मीना का उतार-चढ़ाव'],
    spreadHint: ['Her average stays 40 at every setting. Only the spread changes.', 'हर स्थिति में उसका औसत 40 ही रहता है। केवल फैलाव बदलता है।'],
    big: ['One big innings for Meena: 100 runs (एक बड़ी पारी)', 'मीना की एक बड़ी पारी: 100 रन'],
    bigHint: ['Her 10th innings becomes 100. Watch which measure jumps and which hardly moves.', 'उसकी 10वीं पारी 100 रन हो जाती है। देखिए कौन-सा माप उछलता है और कौन-सा मुश्किल से हिलता है।'],
    ground: ['THE GROUND (मैदान)', 'मैदान'],
    innings: ['Innings', 'पारी'],
    pavilion: ['THE PAVILION (पवेलियन), cut open: all 10 innings', 'पवेलियन, कटा हुआ: सभी 10 पारियाँ'],
    board: ['Cellar blackboard (श्यामपट): runs on one line', 'तहख़ाने का श्यामपट: एक रेखा पर रन'],
    runs: ['Runs (रन) →', 'रन →'],
    mean: ['mean', 'माध्य'],
    work: ['Show the working (गणना देखें)', 'गणना देखें'],
    more: ['is more consistent (अधिक स्थिर)', 'अधिक स्थिर है'],
    same: ['Both are equally consistent (बराबर स्थिर)', 'दोनों बराबर स्थिर हैं'],
    lower: ['Lower spread means more consistent.', 'कम फैलाव का अर्थ है अधिक स्थिरता।'],
    example: ['The scores are example data made for teaching, not real players.', 'ये रन पढ़ाने के लिए बनाए गए उदाहरण हैं, असली खिलाड़ी नहीं।'],
    sorted: ['in order', 'क्रम में']
};
const CWD_NAMES = { a: ['Raju', 'राजू'], b: ['Meena', 'मीना'] };
const CWD_MEASURES = {
    range: {
        chip: ['Range', 'विस्तार'], hi: 'विस्तार', short: ['Range', 'विस्तार'],
        msg: ['Range = highest − lowest. It is quick, but it looks at only two innings. Turn on one big innings and watch it jump.',
            'विस्तार = सबसे बड़ा − सबसे छोटा। यह जल्दी निकलता है, पर केवल दो पारियों को देखता है। एक बड़ी पारी चालू करके इसका उछाल देखिए।']
    },
    qd: {
        chip: ['Quartile Deviation', 'चतुर्थक विचलन'], hi: 'चतुर्थक विचलन', short: ['QD', 'चतु. वि.'],
        msg: ['QD = (Q3 − Q1) ÷ 2, half the width of the middle half of the scores. One big innings moves it only a little, because it ignores the ends.',
            'चतुर्थक विचलन = (Q3 − Q1) ÷ 2, यानी बीच के आधे रनों की आधी चौड़ाई। एक बड़ी पारी इसे थोड़ा ही हिलाती है, क्योंकि यह सिरों को नहीं देखता।']
    },
    sd: {
        chip: ['Standard Deviation', 'मानक विचलन'], hi: 'मानक विचलन', short: ['SD (σ)', 'मा. वि. (σ)'],
        msg: ['SD (σ) uses every innings: it is the typical distance of a score from the mean. The orange sticks are those distances; the green band is mean ± σ.',
            'मानक विचलन (σ) हर पारी का उपयोग करता है: यह माध्य से किसी स्कोर की सामान्य दूरी है। नारंगी डंडियाँ वही दूरियाँ हैं; हरी पट्टी माध्य ± σ है।']
    },
    cv: {
        chip: ['Coefficient of Variation', 'विचरण गुणांक'], hi: 'विचरण गुणांक', short: ['CV', 'वि. गु.'],
        msg: ['CV = σ ÷ mean × 100. It is a relative measure, so it can compare players even when their averages differ. The lower CV is the more consistent batter.',
            'विचरण गुणांक = σ ÷ माध्य × 100। यह सापेक्ष माप है, इसलिए अलग औसत वाले खिलाड़ियों की भी तुलना कर सकता है। कम विचरण गुणांक वाला बल्लेबाज़ अधिक स्थिर है।']
    }
};
const CWD_MEASURE_IDS = ['range', 'qd', 'sd', 'cv'];
const CWD_QUIZ = {
    q: ['Pick Standard Deviation and look at the blackboard. Whose dots stay closer to the mean line?', 'मानक विचलन चुनकर श्यामपट देखें। किसके बिंदु माध्य रेखा के ज़्यादा पास रहते हैं?'],
    opts: [
        { t: ['Raju (राजू)', 'राजू'], ok: true, why: ['Right. His dots hug the line, so his σ is small and he is the more consistent batter.', 'सही। उसके बिंदु रेखा से सटे हैं, इसलिए उसका σ छोटा है और वह अधिक स्थिर बल्लेबाज़ है।'] },
        { t: ['Meena (मीना)', 'मीना'], why: ['Look again: her dots are spread far to both sides of 40.', 'फिर देखें: उसके बिंदु 40 के दोनों ओर दूर तक फैले हैं।'] },
        { t: ['Both the same (दोनों बराबर)', 'दोनों बराबर'], why: ['Their averages are the same, but the spread of the dots is not.', 'औसत बराबर है, पर बिंदुओं का फैलाव नहीं।'] }
    ]
};

function cwdData(spread, big) {
    const b = CWD_DEV.map(d => Math.round(40 + d * spread));
    if (big) b[9] = CWD_BIG;
    return { a: CWD_A.slice(), b };
}
// Range, quartiles (NCERT (N+1)/4 rule), QD, mean, SD (σ, divide by n) and CV.
function cwdMeasures(xs) {
    const n = xs.length;
    const sorted = xs.slice().sort((p, q) => p - q);
    const quartile = p => {
        const pos = Math.min(Math.max(p * (n + 1), 1), n);
        const lo = Math.floor(pos), frac = pos - lo;
        const a = sorted[lo - 1], b = sorted[Math.min(lo, n - 1)];
        return a + (b - a) * frac;
    };
    const mean = xs.reduce((a, b) => a + b, 0) / n;
    const sq = xs.map(x => (x - mean) ** 2);
    const sumSq = sq.reduce((a, b) => a + b, 0);
    const sd = Math.sqrt(sumSq / n);
    const q1 = quartile(0.25), q3 = quartile(0.75);
    const min = sorted[0], max = sorted[n - 1];
    return { n, sorted, mean, min, max, range: max - min, coeffRange: max + min ? (max - min) / (max + min) * 100 : 0, q1, q3, qd: (q3 - q1) / 2, sq, sumSq, sd, cv: mean ? sd / mean * 100 : 0 };
}
const cwdValue = (m, id) => id === 'range' ? m.range : id === 'qd' ? m.qd : id === 'sd' ? m.sd : m.cv;
const cwdFmt = (v, id) => id === 'cv' ? `${cwF1(v)}%` : cwF1(v);

const cwdState = { measure: 'sd', spread: 1, big: false, shown: 10, timer: null };
function cwdStop(root) {
    if (cwdState.timer) { clearInterval(cwdState.timer); cwdState.timer = null; }
    const b = root && root.querySelector('#cwd-play');
    if (b) b.textContent = cwT(CWD_TEXT.play);
}

function cwBuildDispersion(card) {
    cwdState.measure = 'sd'; cwdState.spread = 1; cwdState.big = false; cwdState.shown = 10; cwdStop(null);
    card.innerHTML = `
        <div class="cw-top">
            <span class="cw-badge">${cwEsc(cwT('badge'))}</span>
            <button type="button" class="cw-hide" id="cw-hide" aria-expanded="true">${cwEsc(cwT('hide'))}</button>
        </div>
        <div class="cw-inner" id="cw-inner">
            <h2 class="cw-h">${cwEsc(cwT(CWD_TEXT.title))}</h2>
            <p class="cw-sub">${cwEsc(cwT(CWD_TEXT.sub))}</p>
            <div class="cw-stories" role="group" aria-label="${cwEsc(cwT(CWD_TEXT.measures))}">
                ${CWD_MEASURE_IDS.map(id => `<button type="button" class="cw-chip" data-measure="${id}" aria-pressed="${id === cwdState.measure}">${cwEsc(cwT(CWD_MEASURES[id].chip))}${cwHi() ? '' : `<small>${cwEsc(CWD_MEASURES[id].hi)}</small>`}</button>`).join('')}
            </div>
            <div class="cw-layout">
                <div class="cw-scene"><svg id="cw-svg" viewBox="0 0 360 660" role="img"></svg></div>
                <div class="cw-side">
                    <div class="cw-controls">
                        <button type="button" class="cw-btn primary" id="cwd-play">${cwEsc(cwT(CWD_TEXT.play))}</button>
                        <button type="button" class="cw-btn" id="cwd-step">${cwEsc(cwT(CWD_TEXT.step))}</button>
                        <div class="cw-slider">
                            <label for="cwd-spread"><span>${cwEsc(cwT(CWD_TEXT.spread))}</span><span id="cwd-spreadv">100%</span></label>
                            <input id="cwd-spread" type="range" min="0" max="100" step="20" value="100">
                            <p class="cw-note">${cwEsc(cwT(CWD_TEXT.spreadHint))}</p>
                        </div>
                        <button type="button" class="cw-btn cw-toggle" id="cwd-big" aria-pressed="false">${cwEsc(cwT(CWD_TEXT.big))}</button>
                        <p class="cw-note cw-wide">${cwEsc(cwT(CWD_TEXT.bigHint))}</p>
                    </div>
                    <div class="cw-meaning" id="cw-meaning" aria-live="polite"></div>
                    <div class="cw-quiz" id="cw-quiz"></div>
                    <details class="cw-work"><summary>${cwEsc(cwT(CWD_TEXT.work))}</summary><div id="cw-work-body"></div></details>
                    <p class="cw-note">${cwEsc(cwT(CWD_TEXT.example))}</p>
                </div>
            </div>
        </div>`;
    const $ = sel => card.querySelector(sel);
    $('#cw-hide').addEventListener('click', () => {
        const inner = $('#cw-inner');
        const open = !inner.hidden;
        inner.hidden = open;
        if (open) cwdStop(card);
        $('#cw-hide').textContent = cwT(open ? 'show' : 'hide');
        $('#cw-hide').setAttribute('aria-expanded', String(!open));
    });
    $('#cwd-play').addEventListener('click', () => {
        if (cwdState.timer) { cwdStop(card); return; }
        cwdState.shown = 1; cwDrawDispersion(card);
        $('#cwd-play').textContent = cwT('pause');
        cwdState.timer = setInterval(() => {
            if (!card.isConnected || cwdState.shown >= 10) { cwdStop(card); return; }
            cwdState.shown++; cwDrawDispersion(card);
        }, cwReduced() ? 250 : 750);
    });
    $('#cwd-step').addEventListener('click', () => { cwdStop(card); cwdState.shown = cwdState.shown >= 10 ? 1 : cwdState.shown + 1; cwDrawDispersion(card); });
    $('#cwd-spread').addEventListener('input', e => { cwdState.spread = Number(e.target.value) / 100; $('#cwd-spreadv').textContent = e.target.value + '%'; cwDrawDispersion(card); });
    $('#cwd-big').addEventListener('click', () => { cwdState.big = !cwdState.big; $('#cwd-big').setAttribute('aria-pressed', String(cwdState.big)); cwDrawDispersion(card); });
    card.querySelectorAll('.cw-chip').forEach(b => b.addEventListener('click', () => {
        cwdState.measure = b.dataset.measure;
        card.querySelectorAll('.cw-chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        cwDrawDispersion(card);
    }));
    cwQuiz(card, CWD_QUIZ);
    cwDrawDispersion(card);
}

function cwdSceneSVG(measure, spread, big, shown) {
    const { a, b } = cwdData(spread, big);
    const k = Math.max(1, Math.min(10, shown));
    const A = a.slice(0, k), Bv = b.slice(0, k);
    const ready = k >= 3;
    const mA = cwdMeasures(A), mB = cwdMeasures(Bv);
    const name = id => cwT(CWD_NAMES[id]);
    const M = CWD_MEASURES[measure];
    let g = `<defs><linearGradient id="cw-sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3ef"/><stop offset="1" stop-color="#e3f3fa"/></linearGradient>
        <pattern id="cw-brick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#b9785a"/><path d="M0 0H24M0 6H24M12 0V6M0 6V12M24 6V12" stroke="#9a5d43" stroke-width="1"/></pattern></defs>`;
    // Floor 1: the gully ground and the chalk scoreboard on a wall.
    g += `<rect x="0" y="0" width="360" height="150" fill="url(#cw-sky2)"/><rect x="0" y="112" width="360" height="38" fill="#8fbf6a"/><rect x="150" y="118" width="60" height="32" fill="#d9c08a"/>`;
    g += `<g stroke="#f8fafc" stroke-width="3" stroke-linecap="round"><line x1="26" y1="96" x2="26" y2="134"/><line x1="34" y1="96" x2="34" y2="134"/><line x1="42" y1="96" x2="42" y2="134"/></g><path d="M24 95H44" stroke="#b45309" stroke-width="3"/>`;
    g += `<circle class="cw-ball" cx="${60 + (k * 23) % 50}" cy="${108 - (k % 3) * 8}" r="5" fill="#dc2626"/>`;
    g += `<path d="M318 130 l14 -52 l8 2 l-14 52 z" fill="#d6a35c" stroke="#7a4e26" stroke-width="2"/>`;
    g += `<rect x="92" y="14" width="200" height="88" rx="6" fill="${CW_BOARD}" stroke="#7a4e26" stroke-width="4"/>`;
    g += `<text class="cw-chalk" x="192" y="36" text-anchor="middle" font-size="13" fill="${CW_CHALK}">${cwEsc(cwT(CWD_TEXT.innings))} ${k}${cwHi() ? '' : ` (${CWD_TEXT.innings[1]} ${k})`}</text>`;
    g += `<text class="cw-chalk" x="104" y="64" font-size="15" fill="${CW_CHALK}">${cwEsc(name('a'))}</text><text class="cw-chalk" x="280" y="64" text-anchor="end" font-size="20" font-weight="700" fill="${CW_GOLD}">${a[k - 1]}</text>`;
    g += `<text class="cw-chalk" x="104" y="90" font-size="15" fill="${CW_CHALK}">${cwEsc(name('b'))}</text><text class="cw-chalk" x="280" y="90" text-anchor="end" font-size="20" font-weight="700" fill="#fdba74">${b[k - 1]}</text>`;
    // Floor 2: the pavilion shelves, one bar per innings.
    g += `<rect x="0" y="150" width="360" height="180" fill="url(#cw-brick)"/><path d="M0 150 L360 150 L345 170 L15 170 Z" fill="#8f9ba3"/>`;
    g += `<rect x="14" y="174" width="332" height="150" fill="#fdf8ee" stroke="#7a4e26" stroke-width="3"/>`;
    g += `<text x="24" y="192" font-size="11.5" font-weight="700" fill="#7a4e26">${cwEsc(cwT(CWD_TEXT.pavilion))}</text>`;
    const vmax = Math.max(100, ...a, ...b);
    const shelf = (vals, base, col, label) => {
        let s = `<text x="24" y="${base - 18}" font-size="12" font-weight="700" fill="#1d2b33">${cwEsc(label)}</text>`;
        s += `<rect x="20" y="${base}" width="320" height="6" fill="#7a4e26"/>`;
        vals.forEach((v, i) => {
            const h = v / vmax * 50, x = 100 + i * 23;
            s += `<rect x="${x}" y="${(base - h).toFixed(1)}" width="15" height="${h.toFixed(1)}" rx="2" fill="${i < k ? col : '#d6d3cc'}"/>`;
        });
        s += `<line x1="96" y1="${(base - 40 / vmax * 50).toFixed(1)}" x2="334" y2="${(base - 40 / vmax * 50).toFixed(1)}" stroke="#1f7a45" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        return s;
    };
    g += shelf(a, 256, '#0b6e8a', `${name('a')} (A)`);
    g += shelf(b, 316, '#c2410c', `${name('b')} (B)`);
    g += `<text x="334" y="${(256 - 40 / vmax * 50 - 4).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#1f7a45">40</text>`;
    // Floor 3: the cellar blackboard, both batters on one runs line.
    g += `<rect x="0" y="330" width="360" height="330" fill="#3f4a52"/><rect x="10" y="338" width="340" height="314" rx="6" fill="#7a4e26"/><rect x="16" y="344" width="328" height="302" rx="4" fill="${CW_BOARD}"/>`;
    g += `<text class="cw-chalk" x="26" y="364" font-size="12.5" fill="${CW_CHALK}">${cwEsc(cwT(CWD_TEXT.board))}</text>`;
    const vA = cwdValue(mA, measure), vB = cwdValue(mB, measure);
    g += `<text class="cw-chalk" x="26" y="390" font-size="15" font-weight="700" fill="${CW_GOLD}" id="cwd-result">${cwEsc(cwT(M.short))}: ${cwEsc(name('a'))} ${ready ? cwdFmt(vA, measure) : '…'} · ${cwEsc(name('b'))} ${ready ? cwdFmt(vB, measure) : '…'}</text>`;
    const verdict = !ready ? '' : Math.abs(vA - vB) < 1e-9 ? cwT(CWD_TEXT.same) : `${vA < vB ? name('a') : name('b')} ${cwT(CWD_TEXT.more)}`;
    g += `<text class="cw-chalk" x="26" y="408" font-size="11" fill="${CW_CHALK}" id="cwd-verdict">${cwEsc(verdict)}</text>`;
    const X0 = 52, X1 = 332, px = v => X0 + v / vmax * (X1 - X0);
    const rows = [{ id: 'a', vals: A, m: mA, y: 470, col: '#7dd3fc' }, { id: 'b', vals: Bv, m: mB, y: 568, col: '#fdba74' }];
    rows.forEach(r => {
        g += `<text class="cw-chalk" x="24" y="${r.y + 4}" font-size="13" font-weight="700" fill="${r.col}">${r.id.toUpperCase()}</text>`;
        if (ready && measure === 'qd') {
            g += `<rect class="cw-overlay" x="${px(r.m.q1).toFixed(1)}" y="${r.y - 28}" width="${Math.max(2, px(r.m.q3) - px(r.m.q1)).toFixed(1)}" height="56" fill="${CW_GOLD}" fill-opacity=".18" stroke="${CW_GOLD}" stroke-width="1.5"/>`;
            g += `<text class="cw-chalk" x="${Math.min(px(r.m.q3) + 4, 300).toFixed(1)}" y="${r.y - 30}" font-size="10" fill="${CW_GOLD}">Q1 ${cwF1(r.m.q1)}, Q3 ${cwF1(r.m.q3)}</text>`;
        }
        if (ready && (measure === 'sd' || measure === 'cv')) {
            const lo = Math.max(0, r.m.mean - r.m.sd), hi = r.m.mean + r.m.sd;
            g += `<rect class="cw-overlay" x="${px(lo).toFixed(1)}" y="${r.y - 28}" width="${Math.max(2, px(hi) - px(lo)).toFixed(1)}" height="56" fill="#4ade80" fill-opacity=".16" stroke="#4ade80" stroke-width="1" stroke-dasharray="3 3"/>`;
        }
        // Each row's own mean line.
        g += `<line x1="${px(r.m.mean).toFixed(1)}" y1="${r.y - 32}" x2="${px(r.m.mean).toFixed(1)}" y2="${r.y + 30}" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 4"/>`;
        g += `<text class="cw-chalk" x="${px(r.m.mean).toFixed(1)}" y="${r.y + 42}" text-anchor="middle" font-size="9.5" fill="#4ade80">${cwEsc(cwT(CWD_TEXT.mean))} ${cwF1(r.m.mean)}</text>`;
        r.vals.forEach((v, i) => {
            const cy = r.y + (i - 4.5) * 4.6, cx = px(v);
            if (ready && measure === 'sd') g += `<line class="cw-stick" x1="${px(r.m.mean).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#fb923c" stroke-width="2" opacity=".85"/>`;
            g += `<circle class="cw-dot${i === k - 1 ? ' cw-new' : ''}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="${i === k - 1 ? CW_GOLD : r.col}" stroke="${CW_BOARD}" stroke-width="1"/>`;
        });
        if (ready && measure === 'range') {
            const yb = r.y + 30, x0 = px(r.m.min), x1 = px(r.m.max);
            g += `<path class="cw-overlay" d="M${x0.toFixed(1)} ${yb - 6} V${yb} H${x1.toFixed(1)} V${yb - 6}" stroke="${CW_GOLD}" stroke-width="2.5" fill="none"/>`;
        }
        if (ready && measure !== 'qd') {
            const lab = measure === 'range' ? `${cwT(M.short)} ${cwF1(r.m.range)}` : measure === 'sd' ? `σ ${cwF1(r.m.sd)}` : `CV ${cwF1(r.m.cv)}%`;
            g += `<text class="cw-chalk" x="330" y="${r.y - 30}" text-anchor="end" font-size="11" font-weight="700" fill="${CW_GOLD}">${cwEsc(lab)}</text>`;
        }
    });
    g += `<path d="M${X0} 622 H${X1}" stroke="${CW_CHALK}" stroke-width="2"/>`;
    for (let v = 0; v <= vmax; v += 20) g += `<line x1="${px(v).toFixed(1)}" y1="618" x2="${px(v).toFixed(1)}" y2="626" stroke="${CW_CHALK}"/><text x="${px(v).toFixed(1)}" y="638" text-anchor="middle" font-size="10" fill="${CW_CHALK}">${v}</text>`;
    g += `<text class="cw-chalk" x="${X1}" y="612" text-anchor="end" font-size="10.5" fill="${CW_CHALK}" opacity=".85">${cwEsc(cwT(CWD_TEXT.runs))}</text>`;
    const title = cwHi()
        ? `कटा हुआ गली क्रिकेट मैदान, पारी ${k}: ${cwT(M.chip)} राजू ${ready ? cwdFmt(vA, measure) : '…'}, मीना ${ready ? cwdFmt(vB, measure) : '…'}`
        : `Cutaway gully cricket ground, innings ${k}: ${cwT(M.chip)} Raju ${ready ? cwdFmt(vA, measure) : '…'}, Meena ${ready ? cwdFmt(vB, measure) : '…'}`;
    return { svg: `<title>${cwEsc(title)}</title>${g}`, a, b, mA, mB, vA, vB, ready };
}

function cwDrawDispersion(card) {
    const svgEl = card.querySelector('#cw-svg');
    if (!svgEl) return;
    const id = cwdState.measure, M = CWD_MEASURES[id];
    const out = cwdSceneSVG(id, cwdState.spread, cwdState.big, cwdState.shown);
    svgEl.innerHTML = out.svg;
    // The meaning card and working always use all 10 innings.
    const full = cwdData(cwdState.spread, cwdState.big);
    const fA = cwdMeasures(full.a), fB = cwdMeasures(full.b);
    const va = cwdValue(fA, id), vb = cwdValue(fB, id);
    const name = k => cwT(CWD_NAMES[k]);
    const verdict = Math.abs(va - vb) < 1e-9 ? cwT(CWD_TEXT.same) : `${va < vb ? name('a') : name('b')} ${cwT(CWD_TEXT.more)}`;
    card.querySelector('#cw-meaning').innerHTML = `<h3>${cwEsc(cwT(M.chip))}${cwHi() ? '' : ` (${cwEsc(M.hi)})`}</h3>
        <p class="cw-r">${cwEsc(name('a'))} ${cwdFmt(va, id)} · ${cwEsc(name('b'))} ${cwdFmt(vb, id)}</p>
        <p><b>${cwEsc(verdict)}.</b> ${cwEsc(cwT(CWD_TEXT.lower))}</p><p>${cwEsc(cwT(M.msg))}</p>`;
    const rowsHtml = full.a.map((x, i) => `<tr><td>${i + 1}</td><td>${x}</td><td>${cwF1(x - fA.mean)}</td><td>${cwF1(fA.sq[i])}</td><td>${full.b[i]}</td><td>${cwF1(full.b[i] - fB.mean)}</td><td>${cwF1(fB.sq[i])}</td></tr>`).join('');
    const lines = (m, who) => `<p class="cw-formula"><b>${cwEsc(who)}</b>, ${cwEsc(cwT(CWD_TEXT.sorted))}: ${m.sorted.join(', ')}<br>
        Range = ${m.max} − ${m.min} = ${cwF1(m.range)}; coeff. of range = ${cwF1(m.range)} ÷ ${m.max + m.min} × 100 = ${cwF1(m.coeffRange)}%<br>
        Q1 = (${m.n} + 1) ÷ 4 = ${cwF1((m.n + 1) / 4)}th item = ${cwF1(m.q1)}; Q3 = 3 × (${m.n} + 1) ÷ 4 = ${cwF1(3 * (m.n + 1) / 4)}th item = ${cwF1(m.q3)}; QD = (${cwF1(m.q3)} − ${cwF1(m.q1)}) ÷ 2 = ${cwF1(m.qd)}<br>
        x̄ = ${cwF1(m.mean * m.n)} ÷ ${m.n} = ${cwF1(m.mean)}; σ = √(${cwF1(m.sumSq)} ÷ ${m.n}) = ${cwF1(m.sd)}; CV = ${cwF1(m.sd)} ÷ ${cwF1(m.mean)} × 100 = ${cwF1(m.cv)}%</p>`;
    card.querySelector('#cw-work-body').innerHTML = `<div class="cw-table-wrap"><table class="cw-table"><thead><tr><th>${cwEsc(cwT(CWD_TEXT.innings))}</th><th>${cwEsc(name('a'))} x</th><th>x − x̄</th><th>(x − x̄)²</th><th>${cwEsc(name('b'))} x</th><th>x − x̄</th><th>(x − x̄)²</th></tr></thead><tbody>${rowsHtml}</tbody>
        <tfoot><tr><td>Σ</td><td>${cwF1(fA.mean * 10)}</td><td>0</td><td>${cwF1(fA.sumSq)}</td><td>${cwF1(fB.mean * 10)}</td><td>0</td><td>${cwF1(fB.sumSq)}</td></tr></tfoot></table></div>
        ${lines(fA, name('a'))}${lines(fB, name('b'))}`;
}

// ── the Forms of Market scene ───────────────────────────────────
// A kite bazaar at Makar Sankranti. Every seller sells the same kite
// (identical product), so the lab's Cournot model fits: demand is
// P = 100 − Q and with N sellers the price is P(N) = (100 + N·MC)/(N + 1).
// The sky shows how many kites sell in an hour, the cut-open lane shows
// the N stalls, and the cellar blackboard draws P(N) against cost.
const CWM_TEXT = {
    title: ['Forms of market (बाज़ार के रूप): inside the kite bazaar', 'बाज़ार के रूप: पतंग बाज़ार के अंदर'],
    sub: ['It is Makar Sankranti (मकर संक्रांति) and everyone wants a kite. Every stall sells the same kite. Add sellers one by one and watch the price fall toward what a kite costs to make.',
        'मकर संक्रांति है और सबको पतंग चाहिए। हर दुकान एक जैसी पतंग बेचती है। एक-एक करके विक्रेता बढ़ाइए और देखिए कि कीमत पतंग बनाने की लागत की ओर कैसे गिरती है।'],
    forms: ['Jump to a form of market', 'बाज़ार के रूप पर जाएँ'],
    play: ['▶ Sellers arrive (विक्रेता आते हैं)', '▶ विक्रेता आते हैं'],
    add: ['+1 seller (एक विक्रेता)', '+1 विक्रेता'],
    remove: ['−1 seller', '−1 विक्रेता'],
    sellers: ['Number of sellers (विक्रेताओं की संख्या)', 'विक्रेताओं की संख्या'],
    cost: ['Cost of making one kite (लागत)', 'एक पतंग बनाने की लागत'],
    costHint: ['This is the marginal cost (सीमांत लागत): the cost of one more kite. It is the same for every seller.', 'यह सीमांत लागत है: एक और पतंग बनाने की लागत। यह हर विक्रेता के लिए समान है।'],
    sky: ['kites sold an hour (बिक्री)', 'पतंगें प्रति घंटा बिकीं'],
    aKite: ['a kite', 'प्रति पतंग'],
    lane: ['THE BAZAAR LANE (बाज़ार गली), cut open', 'बाज़ार गली, कटी हुई'],
    sameKite: ['same kite, same price', 'एक जैसी पतंग, एक कीमत'],
    each: ['each sells', 'हर एक बेचता है'],
    perHr: ['an hour', 'प्रति घंटा'],
    workshop: ['cost', 'लागत'],
    board: ['Cellar blackboard (श्यामपट): price and number of sellers', 'तहख़ाने का श्यामपट: कीमत और विक्रेताओं की संख्या'],
    price: ['Price', 'कीमत'],
    above: ['above cost', 'लागत से ऊपर'],
    costLine: ['Cost', 'लागत'],
    nAxis: ['Number of sellers →', 'विक्रेताओं की संख्या →'],
    work: ['Show the working (गणना देखें)', 'गणना देखें'],
    tN: ['Sellers N', 'विक्रेता N'],
    tP: ['Price P', 'कीमत P'],
    tQ: ['Kites Q', 'पतंगें Q'],
    tq: ['Each sells', 'हर एक बेचता'],
    tGap: ['P − cost', 'P − लागत'],
    formula: ['With N sellers of the same kite and demand P = 100 − Q, each seller picks how many kites to bring, taking the others as given (the Cournot model used by this lab).',
        'N विक्रेता, एक जैसी पतंग और माँग P = 100 − Q: हर विक्रेता यह मानकर कि बाक़ी जितना लाएँगे उतना लाएँगे, तय करता है कि वह कितनी पतंगें लाए (इस लैब का कूर्नो मॉडल)।'],
    example: ['The kite bazaar is an example made for teaching. Monopoly and oligopoly are shown for contrast; your syllabus studies perfect competition.',
        'पतंग बाज़ार पढ़ाने के लिए बनाया गया उदाहरण है। एकाधिकार और अल्पाधिकार तुलना के लिए दिखाए गए हैं; आपके पाठ्यक्रम में पूर्ण प्रतिस्पर्धा पढ़ाई जाती है।']
};
const CWM_FORMS = {
    mono: {
        n: 1, chip: ['Monopoly', 'एकाधिकार'], hi: 'एकाधिकार',
        msg: ['One seller and no close substitute, so the seller is a price maker (कीमत निर्धारक). It brings fewer kites and charges far above cost.',
            'एक ही विक्रेता और कोई निकट विकल्प नहीं, इसलिए वह कीमत निर्धारक है। वह कम पतंगें लाता है और लागत से बहुत ऊपर कीमत लेता है।']
    },
    oligo: {
        n: 3, chip: ['Oligopoly', 'अल्पाधिकार'], hi: 'अल्पाधिकार',
        msg: ['A few sellers watch each other closely: what one brings changes what the others can sell. Each new rival pulls the price down a lot.',
            'कुछ विक्रेता एक-दूसरे पर नज़र रखते हैं: एक जितना लाता है, उससे दूसरों की बिक्री बदलती है। हर नया प्रतिद्वंद्वी कीमत को काफ़ी नीचे खींचता है।']
    },
    many: {
        n: 30, chip: ['Many sellers', 'अनेक विक्रेता'], hi: 'अनेक विक्रेता',
        msg: ['Very many sellers of the same kite: no one stall can change the price, so each is a price taker (कीमत स्वीकारक). This is close to perfect competition (पूर्ण प्रतिस्पर्धा), where price comes down to cost.',
            'एक जैसी पतंग के बहुत सारे विक्रेता: कोई एक दुकान कीमत नहीं बदल सकती, इसलिए हर एक कीमत स्वीकारक है। यह पूर्ण प्रतिस्पर्धा के निकट है, जहाँ कीमत लागत तक आ जाती है।']
    }
};
const CWM_FORM_IDS = ['mono', 'oligo', 'many'];
const CWM_QUIZ = {
    q: ['Look at the curve on the blackboard. When does the price fall more: from 1 to 10 sellers, or from 10 to 30 sellers?', 'श्यामपट का वक्र देखें। कीमत कब ज़्यादा गिरती है: 1 से 10 विक्रेता होने पर, या 10 से 30 होने पर?'],
    opts: [
        { t: ['From 1 to 10 sellers', '1 से 10 विक्रेता'], ok: true, why: ['Right. At cost ₹20 the price falls from ₹60 to ₹27.3, then only to ₹22.6. The first few rivals matter most.', 'सही। ₹20 लागत पर कीमत ₹60 से ₹27.3 पर आती है, फिर केवल ₹22.6 तक। शुरू के कुछ प्रतिद्वंद्वी सबसे ज़्यादा असर डालते हैं।'] },
        { t: ['From 10 to 30 sellers', '10 से 30 विक्रेता'], why: ['Look again: after 10 sellers the curve is almost flat, close to the cost line.', 'फिर देखें: 10 विक्रेताओं के बाद वक्र लगभग सपाट है, लागत रेखा के पास।'] },
        { t: ['By the same amount', 'बराबर'], why: ['The curve is steep at the start and flat later, so the falls are not equal.', 'वक्र शुरू में खड़ा और बाद में सपाट है, इसलिए गिरावट बराबर नहीं।'] }
    ]
};
const CWM_TABLE_N = [1, 2, 3, 5, 10, 20, 30];
const CWM_NMAX = 30;

// The lab's own model: P(N) = (100 + N·MC)/(N + 1), Q = 100 − P, each seller q = Q/N.
function cwmMarket(n, mc) {
    const P = (100 + n * mc) / (n + 1);
    const Q = 100 - P;
    return { n, mc, P, Q, q: Q / n, gap: P - mc };
}
const cwmForm = n => n === 1 ? 'mono' : n <= 10 ? 'oligo' : 'many';

const cwmState = { n: 1, mc: 20, timer: null };
function cwmStop(root) {
    if (cwmState.timer) { clearInterval(cwmState.timer); cwmState.timer = null; }
    const b = root && root.querySelector('#cwm-play');
    if (b) b.textContent = cwT(CWM_TEXT.play);
}

function cwBuildMarkets(card) {
    cwmState.n = 1; cwmState.mc = 20; cwmStop(null);
    card.innerHTML = `
        <div class="cw-top">
            <span class="cw-badge">${cwEsc(cwT('badge'))}</span>
            <button type="button" class="cw-hide" id="cw-hide" aria-expanded="true">${cwEsc(cwT('hide'))}</button>
        </div>
        <div class="cw-inner" id="cw-inner">
            <h2 class="cw-h">${cwEsc(cwT(CWM_TEXT.title))}</h2>
            <p class="cw-sub">${cwEsc(cwT(CWM_TEXT.sub))}</p>
            <div class="cw-stories" role="group" aria-label="${cwEsc(cwT(CWM_TEXT.forms))}">
                ${CWM_FORM_IDS.map(id => `<button type="button" class="cw-chip" data-form="${id}" aria-pressed="${id === 'mono'}">${cwEsc(cwT(CWM_FORMS[id].chip))}${cwHi() ? '' : `<small>${cwEsc(CWM_FORMS[id].hi)}</small>`}</button>`).join('')}
            </div>
            <div class="cw-layout">
                <div class="cw-scene"><svg id="cw-svg" viewBox="0 0 360 660" role="img"></svg></div>
                <div class="cw-side">
                    <div class="cw-controls">
                        <button type="button" class="cw-btn primary" id="cwm-play">${cwEsc(cwT(CWM_TEXT.play))}</button>
                        <button type="button" class="cw-btn" id="cwm-add">${cwEsc(cwT(CWM_TEXT.add))}</button>
                        <button type="button" class="cw-btn" id="cwm-remove">${cwEsc(cwT(CWM_TEXT.remove))}</button>
                        <div class="cw-slider">
                            <label for="cwm-n"><span>${cwEsc(cwT(CWM_TEXT.sellers))}</span><span id="cwm-nv">1</span></label>
                            <input id="cwm-n" type="range" min="1" max="${CWM_NMAX}" step="1" value="1">
                        </div>
                        <div class="cw-slider">
                            <label for="cwm-mc"><span>${cwEsc(cwT(CWM_TEXT.cost))}</span><span id="cwm-mcv">₹20</span></label>
                            <input id="cwm-mc" type="range" min="10" max="60" step="5" value="20">
                            <p class="cw-note">${cwEsc(cwT(CWM_TEXT.costHint))}</p>
                        </div>
                    </div>
                    <div class="cw-meaning" id="cw-meaning" aria-live="polite"></div>
                    <div class="cw-quiz" id="cw-quiz"></div>
                    <details class="cw-work"><summary>${cwEsc(cwT(CWM_TEXT.work))}</summary><div id="cw-work-body"></div></details>
                    <p class="cw-note">${cwEsc(cwT(CWM_TEXT.example))}</p>
                </div>
            </div>
        </div>`;
    const $ = sel => card.querySelector(sel);
    const setN = n => {
        cwmState.n = Math.max(1, Math.min(CWM_NMAX, Math.round(n)));
        cwDrawMarkets(card);
    };
    $('#cw-hide').addEventListener('click', () => {
        const inner = $('#cw-inner');
        const open = !inner.hidden;
        inner.hidden = open;
        if (open) cwmStop(card);
        $('#cw-hide').textContent = cwT(open ? 'show' : 'hide');
        $('#cw-hide').setAttribute('aria-expanded', String(!open));
    });
    $('#cwm-play').addEventListener('click', () => {
        if (cwmState.timer) { cwmStop(card); return; }
        setN(1);
        $('#cwm-play').textContent = cwT('pause');
        cwmState.timer = setInterval(() => {
            if (!card.isConnected || cwmState.n >= CWM_NMAX) { cwmStop(card); return; }
            setN(cwmState.n + 1);
        }, cwReduced() ? 120 : 450);
    });
    $('#cwm-add').addEventListener('click', () => { cwmStop(card); setN(cwmState.n + 1); });
    $('#cwm-remove').addEventListener('click', () => { cwmStop(card); setN(cwmState.n - 1); });
    $('#cwm-n').addEventListener('input', e => { cwmStop(card); setN(Number(e.target.value)); });
    $('#cwm-mc').addEventListener('input', e => { cwmState.mc = Number(e.target.value); cwDrawMarkets(card); });
    card.querySelectorAll('.cw-chip').forEach(b => b.addEventListener('click', () => { cwmStop(card); setN(CWM_FORMS[b.dataset.form].n); }));
    cwQuiz(card, CWM_QUIZ);
    cwDrawMarkets(card);
}

const CWM_KITE_COLS = ['#ef4444', '#f59e0b', '#10b981', '#6366f1', '#ec4899', '#0ea5e9'];
// Fixed kite positions in the sky, filled in order as more kites sell.
const CWM_KITE_XY = [[40, 40], [300, 34], [120, 22], [215, 52], [72, 92], [262, 96], [170, 88], [20, 128], [330, 120], [140, 132],
    [96, 54], [244, 18], [186, 124], [48, 160], [300, 158], [110, 166], [232, 140], [340, 70]];

function cwmSceneSVG(n, mc) {
    const m = cwmMarket(n, mc);
    const form = cwmForm(n);
    const fmtP = v => cwF1(v);
    let g = `<defs><linearGradient id="cw-sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ec"/><stop offset="1" stop-color="#fde7c6"/></linearGradient>
        <pattern id="cw-brick3" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#c08a64"/><path d="M0 0H24M0 6H24M12 0V6M0 6V12M24 6V12" stroke="#a06a48" stroke-width="1"/></pattern></defs>`;
    // Floor 1: the sky. One kite for every 5 kites sold in an hour.
    g += `<rect x="0" y="0" width="360" height="186" fill="url(#cw-sky3)"/>`;
    const kites = Math.round(m.Q / 5);
    for (let i = 0; i < kites && i < CWM_KITE_XY.length; i++) {
        const [x, y] = CWM_KITE_XY[i], c = CWM_KITE_COLS[i % CWM_KITE_COLS.length];
        g += `<g class="cw-kite" transform="translate(${x},${y})"><path d="M0 -10 L8 0 L0 12 L-8 0 Z" fill="${c}" stroke="#1d2b33" stroke-width=".8"/><path d="M-8 0 H8 M0 -10 V12" stroke="#1d2b33" stroke-width=".6" opacity=".6"/><path d="M0 12 q4 6 0 10 q-4 5 0 9" stroke="#1d2b33" stroke-width=".8" fill="none"/></g>`;
    }
    // The cloth banner with the price and the hour's sales.
    g += `<rect x="70" y="150" width="220" height="32" rx="4" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>`;
    g += `<text x="180" y="164" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c2d12" id="cwm-banner">₹${fmtP(m.P)} ${cwEsc(cwT(CWM_TEXT.aKite))}</text>`;
    g += `<text x="180" y="177" text-anchor="middle" font-size="9.5" fill="#7c2d12">${cwF1(m.Q)} ${cwEsc(cwT(CWM_TEXT.sky))}</text>`;
    // Floor 2: the lane cut open, one stall per seller.
    g += `<rect x="0" y="186" width="360" height="170" fill="url(#cw-brick3)"/><rect x="12" y="196" width="336" height="154" fill="#fdf8ee" stroke="#7a4e26" stroke-width="3"/>`;
    g += `<text x="20" y="212" font-size="11" font-weight="700" fill="#7a4e26">${cwEsc(cwT(CWM_TEXT.lane))}</text>`;
    const big = n <= 6;
    const cols = big ? n : 10, rows = Math.ceil(n / cols);
    const gapX = big ? 8 : 4, areaX = 22, areaW = 316;
    const w = big ? Math.min(72, (areaW - (cols - 1) * gapX) / cols) : (areaW - (cols - 1) * gapX) / cols;
    const h = big ? 92 : rows <= 2 ? 50 : 34;
    const startX = areaX + (areaW - (cols * w + (cols - 1) * gapX)) / 2;
    for (let i = 0; i < n; i++) {
        const cx = startX + (i % cols) * (w + gapX), cy = 222 + Math.floor(i / cols) * (h + 5);
        const c = CWM_KITE_COLS[i % CWM_KITE_COLS.length];
        g += `<g class="cw-stall">`;
        g += `<rect x="${cx.toFixed(1)}" y="${cy}" width="${w.toFixed(1)}" height="${(h * 0.28).toFixed(1)}" fill="${c}"/>`;
        g += `<rect x="${cx.toFixed(1)}" y="${(cy + h * 0.28).toFixed(1)}" width="${w.toFixed(1)}" height="${(h * 0.72).toFixed(1)}" fill="#fff7ed" stroke="#b45309" stroke-width="1"/>`;
        const kx = cx + w / 2, ky = cy + h * 0.28 + (big ? 18 : h * 0.34), ks = big ? 1.1 : 0.55;
        g += `<path d="M${kx} ${ky - 10 * ks} L${kx + 8 * ks} ${ky} L${kx} ${ky + 12 * ks} L${kx - 8 * ks} ${ky} Z" fill="${c}" stroke="#1d2b33" stroke-width=".6"/>`;
        if (big) {
            g += `<text x="${kx.toFixed(1)}" y="${(cy + h - 22).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">₹${fmtP(m.P)}</text>`;
            g += `<text x="${kx.toFixed(1)}" y="${(cy + h - 8).toFixed(1)}" text-anchor="middle" font-size="9" fill="#1d2b33">${cwF1(m.q)}/hr</text>`;
        }
        g += '</g>';
    }
    g += `<text x="20" y="344" font-size="10" font-weight="700" fill="#7a4e26">${cwEsc(cwT(CWM_TEXT.sameKite))}</text>`;
    g += `<text x="340" y="344" text-anchor="end" font-size="10" fill="#1d2b33">${cwEsc(cwT(CWM_TEXT.each))} ${cwF1(m.q)} ${cwEsc(cwT(CWM_TEXT.perHr))} · ${cwEsc(cwT(CWM_TEXT.workshop))} ₹${mc}</text>`;
    // Floor 3: the cellar blackboard, price against number of sellers.
    g += `<rect x="0" y="356" width="360" height="304" fill="#3f4a52"/><rect x="10" y="362" width="340" height="294" rx="6" fill="#7a4e26"/><rect x="16" y="368" width="328" height="282" rx="4" fill="${CW_BOARD}"/>`;
    g += `<text class="cw-chalk" x="26" y="386" font-size="11.5" fill="${CW_CHALK}">${cwEsc(cwT(CWM_TEXT.board))}</text>`;
    g += `<text class="cw-chalk" x="26" y="410" font-size="15" font-weight="700" fill="${CW_GOLD}" id="cwm-result">${cwEsc(cwT(CWM_FORMS[form].chip))}: ${cwEsc(cwT(CWM_TEXT.price))} ₹${fmtP(m.P)} · ₹${fmtP(m.gap)} ${cwEsc(cwT(CWM_TEXT.above))}</text>`;
    const X0 = 56, X1 = 330, Y0 = 604, Y1 = 432;
    const sx = v => X0 + (v - 1) / (CWM_NMAX - 1) * (X1 - X0), sy = v => Y0 - v / 100 * (Y0 - Y1);
    // Bands for the three forms, dividers at 1.5 and 10.5 sellers.
    g += `<rect x="${sx(1.5).toFixed(1)}" y="${Y1}" width="${(sx(10.5) - sx(1.5)).toFixed(1)}" height="${Y0 - Y1}" fill="#fde68a" fill-opacity="${form === 'oligo' ? 0.12 : 0.05}"/>`;
    g += `<rect x="${sx(10.5).toFixed(1)}" y="${Y1}" width="${(X1 - sx(10.5)).toFixed(1)}" height="${Y0 - Y1}" fill="#4ade80" fill-opacity="${form === 'many' ? 0.12 : 0.04}"/>`;
    g += `<text class="cw-chalk" x="${sx(6).toFixed(1)}" y="${Y1 + 14}" text-anchor="middle" font-size="9.5" fill="${CW_GOLD}" opacity=".85">${cwEsc(cwT(CWM_FORMS.oligo.chip))}</text>`;
    g += `<text class="cw-chalk" x="${sx(20.5).toFixed(1)}" y="${Y1 + 14}" text-anchor="middle" font-size="9.5" fill="#86efac" opacity=".9">${cwEsc(cwT(CWM_FORMS.many.chip))}</text>`;
    // Axes.
    g += `<path d="M${X0} ${Y1} V${Y0} H${X1}" stroke="${CW_CHALK}" stroke-width="2" fill="none"/>`;
    for (let v = 0; v <= 100; v += 25) g += `<line x1="${X0 - 4}" y1="${sy(v).toFixed(1)}" x2="${X0}" y2="${sy(v).toFixed(1)}" stroke="${CW_CHALK}"/><text x="${X0 - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="${CW_CHALK}">₹${v}</text>`;
    [1, 5, 10, 15, 20, 25, 30].forEach(v => { g += `<line x1="${sx(v).toFixed(1)}" y1="${Y0}" x2="${sx(v).toFixed(1)}" y2="${Y0 + 4}" stroke="${CW_CHALK}"/><text x="${sx(v).toFixed(1)}" y="${Y0 + 15}" text-anchor="middle" font-size="9.5" fill="${CW_CHALK}">${v}</text>`; });
    g += `<text class="cw-chalk" x="${X1}" y="${Y0 + 31}" text-anchor="end" font-size="10.5" fill="${CW_CHALK}" opacity=".85">${cwEsc(cwT(CWM_TEXT.nAxis))}</text>`;
    // Cost line and the price curve.
    const ym = sy(mc);
    g += `<line x1="${X0}" y1="${ym.toFixed(1)}" x2="${X1}" y2="${ym.toFixed(1)}" stroke="#4ade80" stroke-width="2" stroke-dasharray="6 4"/>`;
    g += `<text class="cw-chalk" x="${X1}" y="${(ym + 14).toFixed(1)}" text-anchor="end" font-size="10" fill="#4ade80">${cwEsc(cwT(CWM_TEXT.costLine))} (MC) ₹${mc}</text>`;
    const pts = [];
    for (let k = 1; k <= CWM_NMAX; k += 0.25) pts.push(`${sx(k).toFixed(1)},${sy(cwmMarket(k, mc).P).toFixed(1)}`);
    g += `<polyline points="${pts.join(' ')}" stroke="${CW_CHALK}" stroke-width="2.5" fill="none"/>`;
    // Earlier sellers' points, then the current one with its gap to cost.
    for (let k = 1; k < n; k++) g += `<circle cx="${sx(k).toFixed(1)}" cy="${sy(cwmMarket(k, mc).P).toFixed(1)}" r="2.6" fill="#7dd3fc"/>`;
    const xp = sx(n), yp = sy(m.P);
    if (m.gap > 0.5) {
        g += `<path class="cw-gap" d="M${xp.toFixed(1)} ${yp.toFixed(1)} V${ym.toFixed(1)} M${(xp - 5).toFixed(1)} ${ym.toFixed(1)} H${(xp + 5).toFixed(1)}" stroke="#fb923c" stroke-width="2.5"/>`;
        // The gap's label sits just below the cost line, clear of the curve.
        if (ym - yp > 26) g += `<text class="cw-chalk" x="${(xp + (n > 22 ? -8 : 8)).toFixed(1)}" y="${(ym + 13).toFixed(1)}" text-anchor="${n > 22 ? 'end' : 'start'}" font-size="10.5" font-weight="700" fill="#fb923c">₹${fmtP(m.gap)} ${cwEsc(cwT(CWM_TEXT.above))}</text>`;
    }
    g += `<circle class="cw-dot cw-new" cx="${xp.toFixed(1)}" cy="${yp.toFixed(1)}" r="6.5" fill="${CW_GOLD}" stroke="${CW_BOARD}" stroke-width="1.5"/>`;
    g += `<text class="cw-chalk" x="${(xp + (n > 24 ? -10 : 10)).toFixed(1)}" y="${(yp - 9).toFixed(1)}" text-anchor="${n > 24 ? 'end' : 'start'}" font-size="11" font-weight="700" fill="${CW_GOLD}">₹${fmtP(m.P)}</text>`;
    const title = cwHi()
        ? `कटा हुआ पतंग बाज़ार: ${n} विक्रेता, कीमत ₹${fmtP(m.P)}, लागत ₹${mc}, ${cwF1(m.Q)} पतंगें प्रति घंटा`
        : `Cutaway kite bazaar: ${n} sellers, price ₹${fmtP(m.P)}, cost ₹${mc}, ${cwF1(m.Q)} kites an hour`;
    return { svg: `<title>${cwEsc(title)}</title>${g}`, m, form, kites: Math.min(kites, CWM_KITE_XY.length) };
}

function cwDrawMarkets(card) {
    const svgEl = card.querySelector('#cw-svg');
    if (!svgEl) return;
    const n = cwmState.n, mc = cwmState.mc;
    const out = cwmSceneSVG(n, mc), m = out.m, F = CWM_FORMS[out.form];
    svgEl.innerHTML = out.svg;
    const nIn = card.querySelector('#cwm-n'), mcIn = card.querySelector('#cwm-mc');
    if (nIn && Number(nIn.value) !== n) nIn.value = String(n);
    if (mcIn && Number(mcIn.value) !== mc) mcIn.value = String(mc);
    card.querySelector('#cwm-nv').textContent = String(n);
    card.querySelector('#cwm-mcv').textContent = `₹${mc}`;
    card.querySelector('#cwm-remove').disabled = n <= 1;
    card.querySelector('#cwm-add').disabled = n >= CWM_NMAX;
    card.querySelectorAll('.cw-chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.form === out.form)));
    card.querySelector('#cw-meaning').innerHTML = `<h3>${cwEsc(cwT(F.chip))}${cwHi() ? '' : ` (${cwEsc(F.hi)})`}</h3>
        <p class="cw-r">${cwEsc(cwT(CWM_TEXT.price))} ₹${cwF1(m.P)} · ₹${cwF1(m.gap)} ${cwEsc(cwT(CWM_TEXT.above))}</p>
        <p>${cwEsc(cwT(F.msg))}</p>`;
    const ns = CWM_TABLE_N.includes(n) ? CWM_TABLE_N : CWM_TABLE_N.concat(n).sort((a, b) => a - b);
    const rowsHtml = ns.map(k => {
        const r = cwmMarket(k, mc);
        return `<tr${k === n ? ' class="cw-now"' : ''}><td>${k}</td><td>₹${cwF1(r.P)}</td><td>${cwF1(r.Q)}</td><td>${cwF1(r.q)}</td><td>₹${cwF1(r.gap)}</td></tr>`;
    }).join('');
    card.querySelector('#cw-work-body').innerHTML = `<p class="cw-note">${cwEsc(cwT(CWM_TEXT.formula))}</p>
        <p class="cw-formula">P = (100 + N × MC) ÷ (N + 1) = (100 + ${n} × ${mc}) ÷ ${n + 1} = ₹${cwF1(m.P)}<br>
        Q = 100 − P = ${cwF1(m.Q)}; ${cwEsc(cwT(CWM_TEXT.tq).toLowerCase())} = Q ÷ N = ${cwF1(m.q)}<br>
        P − MC = (100 − MC) ÷ (N + 1) = ${100 - mc} ÷ ${n + 1} = ₹${cwF1(m.gap)}</p>
        <div class="cw-table-wrap"><table class="cw-table"><thead><tr><th>${cwEsc(cwT(CWM_TEXT.tN))}</th><th>${cwEsc(cwT(CWM_TEXT.tP))}</th><th>${cwEsc(cwT(CWM_TEXT.tQ))}</th><th>${cwEsc(cwT(CWM_TEXT.tq))}</th><th>${cwEsc(cwT(CWM_TEXT.tGap))}</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>`;
}

const CUTAWAYS = {
    'stats-correlation': { build: cwBuildCorrelation },
    'stats-dispersion': { build: cwBuildDispersion },
    'micro-market-structures': { build: cwBuildMarkets }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CWM_TEXT, CWM_FORMS, CWM_FORM_IDS, CWM_QUIZ, cwmMarket, cwmForm, cwmSceneSVG, CWD_TEXT, CWD_MEASURES, CWD_MEASURE_IDS, CWD_QUIZ, CWD_NAMES, cwdData, cwdMeasures, cwdSceneSVG, CUTAWAYS, CW_STORIES, CW_STORY_IDS, CW_TEXT, CW_QUIZ, CW_TEMP, CW_RAIN, cwData, cwPearson, cwWords, cwSceneSVG, cwState, cutawayAvailable, cutawayMount };
}
