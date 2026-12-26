#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════
// Headless-browser smoke test — the closest thing this static,
// no-bundler app has to an end-to-end test. Serves the repo over a
// local static server, drives every simulation with Playwright/
// Chromium, and asserts:
//   - zero console/page errors across the whole run
//   - every sim opens and renders real content
//   - every sim's Reset control works
//   - a representative interaction per mode (slider, data-lab cell
//     edit + add row, explorer nav, graph-lab handle drag + chip scrub)
//     actually updates the UI
//   - invalid input (typed garbage) never crashes the page or leaks
//     a literal "NaN" into the readings panel
//   - the quiz modal opens, generates >=10 real questions, can be
//     answered through to a final score, and can be closed
//   - toggling to Hindi translates static UI chrome, a sim's own
//     content, and its live-computed readings — all without breaking
//     the quiz or losing the toggle back to English
//   - no horizontal overflow at a mobile viewport (390×844)
// ══════════════════════════════════════════════════════════════
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const PORT = 8791;
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };

function startServer() {
    return new Promise(resolve => {
        const server = http.createServer((req, res) => {
            const urlPath = decodeURIComponent(req.url.split('?')[0]);
            const filePath = path.join(ROOT, urlPath === '/' ? '/index.html' : urlPath);
            if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
                res.writeHead(404); res.end('not found'); return;
            }
            res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
            fs.createReadStream(filePath).pipe(res);
        });
        server.listen(PORT, () => resolve(server));
    });
}

let failures = 0, checks = 0;
function ok(cond, label) {
    checks++;
    if (!cond) { failures++; console.error(`❌ FAIL: ${label}`); }
    return cond;
}

const CURRICULUM_NODES_COUNT = require('../js/curriculum-data.js').CURRICULUM_NODES.length;
(async () => {
    const server = await startServer();
    const executablePath = fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined;
    const browser = await chromium.launch({ executablePath });
    const page = await browser.newPage();
    // The app's idle "float" animations on cards/headers (see
    // css/styles.css's module-float) are continuous, which makes
    // Playwright's click-stability check spin forever on them. The app
    // already promises to honour prefers-reduced-motion (kills all
    // animation/transition durations — see the @media block in
    // css/styles.css) — emulating it here is the legitimate fix, and
    // doubles as a real check that promise is actually kept.
    await page.emulateMedia({ reducedMotion: 'reduce' });

    // Known-benign noise in this sandboxed test run, unrelated to the
    // app's own code: Google Fonts is an external CDN this environment's
    // network policy may block, and browsers auto-request /favicon.ico
    // whether or not a page declares one. Both are filtered by URL, not
    // by message text, so a real app-code console error is never masked.
    const BENIGN_URL_PATTERNS = [/fonts\.googleapis\.com/, /fonts\.gstatic\.com/, /\/favicon\.ico$/];
    const errors = [];
    page.on('console', msg => {
        if (msg.type() !== 'error') return;
        const loc = msg.location() || {};
        if (BENIGN_URL_PATTERNS.some(re => re.test(loc.url || '') || re.test(msg.text() || ''))) return;
        errors.push(`console: ${msg.text()}`);
    });
    page.on('pageerror', err => {
        if (BENIGN_URL_PATTERNS.some(re => re.test(err.message || ''))) return;
        errors.push(`pageerror: ${err.message}`);
    });
    page.on('requestfailed', req => {
        if (BENIGN_URL_PATTERNS.some(re => re.test(req.url()))) return;
        errors.push(`requestfailed: ${req.url()} (${req.failure() && req.failure().errorText})`);
    });
    page.on('response', res => {
        if (res.ok() || BENIGN_URL_PATTERNS.some(re => re.test(res.url()))) return;
        errors.push(`response ${res.status()}: ${res.url()}`);
    });

    await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'load' });
    await page.waitForSelector('#screen-home.active', { timeout: 10000 });
    if (!ok(errors.length === 0, `startup loads all scripts without errors${errors.length ? ' — ' + errors.join('; ') : ''}`)) {
        throw new Error('App startup failed; stopping the browser sweep.');
    }

    const simIds = await page.evaluate(() => window.SIMS ? SIMS.map(s => s.id) : (typeof SIMS !== 'undefined' ? SIMS.map(s => s.id) : []));
    ok(simIds.length >= 30, `home page loaded with a substantial SIMS array (got ${simIds.length})`);

    const cardCount = await page.locator('.sim-card').count();
    ok(cardCount === simIds.length * 2 || cardCount === simIds.length, `home page rendered simulation cards (${cardCount} cards for ${simIds.length} sims — app.js renders each sim into its module grid; a *2 count only happens on system_test.html's combined grid, so on index.html this should equal simIds.length)`);

    // ── One screen, no scrolling: home tabs, unit chips, pages, dock ──
    const noScroll = () => page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth);
    ok(await page.locator('#life-hub').isVisible() && !(await page.locator('#module-stats').isVisible()), 'home: opens on one tab, the other books are hidden');
    for (const tab of ['stats', 'micro', 'macro', 'india', 'badges']) {
        await page.locator(`#tab-${tab}`).click();
        ok(await page.locator(`[data-home-panel="${tab}"]`).isVisible() && await page.locator('.home-panel--on').count() === 1, `home: the ${tab} tab shows only its own panel`);
        ok(await noScroll(), `home: the ${tab} tab fits the window without scrolling`);
    }
    // Every lab card is reachable: walk the pages of each book.
    for (const mod of ['stats', 'micro', 'macro', 'india']) {
        await page.locator(`#tab-${mod}`).click();
        await page.waitForTimeout(120);
        const walk = await page.evaluate(async m => {
            const grid = document.getElementById('grid-' + m), cards = [...grid.querySelectorAll('.sim-card')], seen = new Set();
            for (let k = 0; k < 40; k++) {
                const g = grid.getBoundingClientRect(), bar = grid.querySelector('.fit-bar'), floor = bar ? bar.getBoundingClientRect().top : g.bottom;
                cards.forEach(c => { const r = c.getBoundingClientRect(); if (r.height > 60 && r.top >= g.top - 1 && r.bottom <= floor + 1) seen.add(c); });
                const next = grid.querySelector('.fit-next');
                if (!next || next.getAttribute('aria-disabled') === 'true') break;
                next.click();
            }
            return [seen.size, cards.length];
        }, mod);
        ok(walk[0] === walk[1], `home: turning the pages of ${mod} shows every lab card whole (${walk.join(' of ')})`);
    }
    await page.locator('#tab-micro').click();
    await page.locator('#units-micro [data-unit="7"]').click();
    const unitCards = await page.evaluate(() => [...document.querySelectorAll('#grid-micro .sim-card')].map(c => [c.classList.contains('hidden'), c.dataset.units.split(' ').includes('7')]));
    ok(unitCards.some(c => c[1]) && unitCards.every(c => c[0] !== c[1]), 'home: a unit chip shows exactly the labs of that unit');
    await page.locator('#units-micro [data-unit="all"]').click();
    ok(await page.locator('#grid-micro .sim-card.hidden').count() === 0, 'home: "All units" shows every lab again');
    await page.locator('#tab-micro').focus();
    await page.keyboard.press('ArrowDown');
    ok(await page.locator('#tab-macro').getAttribute('aria-selected') === 'true', 'home: arrow keys move between the tabs');

    await page.evaluate(() => window.openSim('micro-ppf'));
    await page.waitForTimeout(120);
    ok(await page.locator('#readings-card').isVisible() && !(await page.locator('#concept-card').isVisible()), 'lab: the dock opens on Live Readings, one card at a time');
    await page.locator('#dock-concept').click();
    ok(await page.locator('#concept-body').isVisible() && !(await page.locator('#readings-card').isVisible()), 'lab: the Concept tab shows the concept in the same place');
    ok(await page.locator('#controls-panel').isVisible() && await page.locator('#canvas-shell').isVisible(), 'lab: graph and controls stay on screen beside the dock');
    await page.locator('#controls-panel .reset-btn').click();
    ok(!(await page.locator('#controls-panel').evaluate(el => el.classList.contains('collapsed'))), 'lab: Reset in the controls header does not collapse the panel');
    await page.locator('#controls-panel .controls-panel-header span').first().click();
    ok(await page.locator('#controls-panel').evaluate(el => el.classList.contains('collapsed')), 'lab: the controls header collapses the panel (more room for the graph)');
    await page.locator('#controls-panel .controls-panel-header span').first().click();
    ok(!(await page.locator('#controls-panel').evaluate(el => el.classList.contains('collapsed'))), 'lab: and expands it again');

    console.log(`Sweeping ${simIds.length} simulations...`);
    for (const id of simIds) {
        const before = errors.length;
        await page.evaluate((simId) => { window.openSim(simId); }, id);
        await page.waitForTimeout(80);

        // Concept is a dock tab that starts closed, so its content
        // is present in the DOM but not rendered — .textContent() (not
        // .innerText(), which reflects layout and reads empty on hidden
        // elements) is what correctly checks it regardless of collapse state.
        ok(await noScroll(), `${id}: the whole lab fits the window without scrolling`);
        // An open cutaway scene covers the lab; put it away to reach the controls.
        const hideScene = page.locator('.cw-card:has(.cw-inner:not([hidden])) .cw-hide');
        if (await hideScene.count()) { await hideScene.click(); await page.waitForTimeout(60); }

        const hasChapterTag = await page.locator('#concept-body .chapter-tag').count();
        ok(hasChapterTag > 0, `${id}: renders a Class/Part/Unit chapter tag`);
        const tagText = hasChapterTag ? (await page.locator('#concept-body .chapter-tag').textContent()) || '' : '';
        ok(/Class (XI|XII)/.test(tagText), `${id}: chapter tag names a real class (got "${tagText}")`);

        const readingsText = await page.locator('#readings-body').innerText().catch(() => '');
        const overlayChildren = await page.locator('#sim-dom-overlay').evaluate(el => el.children.length).catch(() => 0);
        ok(readingsText.trim().length > 0 || overlayChildren > 0, `${id}: renders real content (readings or overlay)`);
        ok(!/\bNaN\b/.test(readingsText), `${id}: readings contain no literal NaN`);

        // Exercise one real interaction appropriate to whatever controls
        // this sim actually rendered, then Reset — every mode shares the
        // same .reset-btn class (see js/sim-engine.js, datalab-engine.js,
        // explorer-engine.js).
        const rangeInput = page.locator('#controls-panel input[type="range"]').first();
        if (await rangeInput.count()) {
            await rangeInput.evaluate(el => { el.value = el.max; el.dispatchEvent(new Event('input', { bubbles: true })); });
            await page.waitForTimeout(40);
        }
        const dataCell = page.locator('#controls-panel input.datalab-cell[type="number"]').first();
        if (await dataCell.count()) {
            await dataCell.fill('77');
            await dataCell.dispatchEvent('change');
            await page.waitForTimeout(40);
        }
        const timelineBtn = page.locator('.explorer-timeline-btn').nth(1);
        if (await timelineBtn.count()) { await timelineBtn.click(); await page.waitForTimeout(40); }
        const cardOpt = page.locator('.explorer-card-opt').first();
        if (await cardOpt.count()) { await cardOpt.click(); await page.waitForTimeout(40); }
        const scenarioBtn = page.locator('#explorer-scenario-group .segmented-btn').nth(1);
        if (await scenarioBtn.count()) { await scenarioBtn.click(); await page.waitForTimeout(40); }

        // Graph Labs are the one mode whose whole point is DRAGGING, so a
        // smoke pass that only clicked buttons would leave their core
        // interaction completely untested. Perform a real pointer drag on
        // the first handle and assert the bound variable actually moved.
        const glHandle = page.locator('#sim-dom-overlay .gl-handle').first();
        if (await glHandle.count()) {
            ok(await page.locator('#sim-dom-overlay .gl-verdict').count() > 0, `${id}: graph lab renders a verdict banner naming what changed`);
            ok(await page.locator('#controls-panel .gl-chip').count() > 0, `${id}: graph lab puts its sliders in the dock beside the diagram`);
            ok(await page.locator('#sim-dom-overlay .gl-svg .gl-axis').count() >= 2, `${id}: graph lab draws both labelled axes`);
            // The diagram is the lesson: it must never be squeezed to a sliver by the
            // verdict/variable strip on a short window (regression: it was ~14px high).
            const glSvgBox = await page.locator('#sim-dom-overlay .gl-svg').first().boundingBox();
            ok(!!glSvgBox && glSvgBox.height >= 250, `${id}: graph lab diagram keeps a readable height (got ${glSvgBox ? Math.round(glSvgBox.height) : 'none'}px)`);

            // Assert on RENDERED output, not internals: a top-level `let` in
            // a classic script never lands on `window`, and the point of the
            // check is that the student sees the change anyway.
            const readValues = async () =>
                (await page.locator('#gl-var-strip').innerText()) + '||' + (await page.locator('.gl-verdict-title').innerText());
            const beforeDrag = await readValues();
            // boundingBox() is viewport-relative, so a handle left off-screen
            // by the previous sim's scroll position would send the synthetic
            // mouse somewhere else entirely. Centre it first — scrolling it
            // merely "into view" parks it flush against the top edge, and the
            // drag would then travel to a negative y that never reaches the
            // page at all.
            await glHandle.evaluate(el => el.scrollIntoView({ block: 'center', inline: 'center' }));
            await page.waitForTimeout(40);
            const box = await glHandle.boundingBox();
            const vp = page.viewportSize() || { width: 1280, height: 720 };
            if (box) {
                const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
                // Drag toward whichever side has room, so the whole gesture
                // stays inside the viewport whatever the handle's position.
                const dx = cx + 45 < vp.width - 8 ? 45 : -45;
                const dy = cy - 45 > 8 ? -45 : 45;
                await page.mouse.move(cx, cy);
                await page.mouse.down();
                await page.mouse.move(cx + dx, cy + dy, { steps: 8 });
                await page.mouse.up();
                await page.waitForTimeout(60);
                const afterDrag = await readValues();
                ok(beforeDrag !== afterDrag, `${id}: dragging a graph handle actually changes the bound variable`);
                const dragReadings = await page.locator('#readings-body').innerText().catch(() => '');
                ok(!/\bNaN\b|Infinity|undefined/.test(dragReadings), `${id}: readings stay clean after a drag`);
            }

            // Scrubbing a chip must drive the same state the handle does.
            const track = page.locator('#controls-panel .gl-chip-track').first();
            await track.evaluate(el => el.scrollIntoView({ block: 'center' }));
            await page.waitForTimeout(40);
            const tb = await track.boundingBox();
            if (tb) {
                const before = await readValues();
                await page.mouse.move(tb.x + tb.width * 0.15, tb.y + tb.height / 2);
                await page.mouse.down();
                await page.mouse.move(tb.x + tb.width * 0.85, tb.y + tb.height / 2, { steps: 6 });
                await page.mouse.up();
                await page.waitForTimeout(60);
                ok(before !== (await readValues()), `${id}: scrubbing a variable chip changes the bound variable`);
            }

            const ghostBtn = page.locator('#gl-ghost-btn');
            if (await ghostBtn.count()) { await ghostBtn.click(); await page.waitForTimeout(40); await ghostBtn.click(); await page.waitForTimeout(40); }
            const glScenario = page.locator('#controls-panel .gl-scenario-btn').first();
            if (await glScenario.count()) { await glScenario.click(); await page.waitForTimeout(60); }
        }

        const controlsTab = page.locator('#dock-controls');
        if (await controlsTab.count()) await controlsTab.click();
        const resetBtn = page.locator('.reset-btn, .gl-reset-btn').first();
        if (await resetBtn.count()) { await resetBtn.click(); await page.waitForTimeout(40); }

        ok(errors.length === before, `${id}: no console/page errors during open + interact + reset${errors.length > before ? ' — ' + errors.slice(before).join('; ') : ''}`);
    }

    // ── Controls panel text is readable, in every mode ───────────
    // The panel's text uses the light-theme colours (--text1/2/3); a dark
    // panel background once made the header, hint, table headings and
    // "n = …" invisible. Composite every ancestor's background onto white
    // (the page) and require WCAG AA contrast (4.5:1) for each text element.
    for (const id of ['stats-central-tendency', 'micro-ppf', 'gl-cost-curves', 'micro-positive-normative']) {
        await page.evaluate((simId) => window.openSim(simId), id);
        await page.waitForTimeout(150);
        const worst = await page.evaluate(() => {
            const rgba = c => { const m = c.match(/[\d.]+/g) || [0, 0, 0, 0]; return { r: +m[0], g: +m[1], b: +m[2], a: m[3] === undefined ? 1 : +m[3] }; };
            const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
            const over = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
            const bgOf = el => { const chain = []; for (let e = el; e; e = e.parentElement) chain.unshift(e); return chain.reduce((acc, e) => over(rgba(getComputedStyle(e).backgroundColor), acc), { r: 255, g: 255, b: 255, a: 1 }); };
            const sel = '.controls-panel-header > span:first-child, .controls-panel-hint, .datalab-table th, .datalab-row-count, .control-label';
            let w = { ratio: 99, what: 'none' };
            document.querySelectorAll('#controls-panel ' + sel).forEach(el => {
                if (!el.getClientRects().length || !el.textContent.trim()) return;
                const fg = over(rgba(getComputedStyle(el).color), bgOf(el)), bg = bgOf(el);
                const L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
                if (ratio < w.ratio) w = { ratio, what: el.className || el.tagName };
            });
            return w;
        });
        ok(worst.ratio >= 4.5, `${id}: controls panel text is readable (lowest contrast ${worst.ratio.toFixed(2)}:1 on "${worst.what}", needs 4.5:1)`);
    }
    // ...and the Data Lab table is not squeezed: every row can be reached
    // (it used to collapse to one visible row inside the capped panel).
    await page.evaluate(() => window.openSim('stats-central-tendency'));
    await page.waitForTimeout(150);
    const tableFits = await page.evaluate(() => { const w = document.querySelector('#controls-panel .datalab-table-wrap'); return w.clientHeight + 2 >= w.scrollHeight; });
    ok(tableFits, 'Data Lab: the table shows all its rows (the panel scrolls, the table is not squeezed to one row)');

    // ── On a phone, Mima's round button never covers a control ────
    // Scrolled to the very bottom, nothing clickable may sit under it (it
    // used to cover "Take the Quiz").
    {
        const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
        await phone.emulateMedia({ reducedMotion: 'reduce' });
        await phone.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'load' });
        await phone.waitForTimeout(400);
        for (const id of ['stats-central-tendency', 'micro-ppf', 'gl-cost-curves']) {
            await phone.evaluate((simId) => window.openSim(simId), id);
            await phone.waitForTimeout(300);
            const covered = await phone.evaluate(() => {
                window.scrollTo(0, document.documentElement.scrollHeight);
                const f = document.getElementById('mima-bubble');
                if (!f || !f.getClientRects().length) return ['(no bubble)'];
                const fr = f.getBoundingClientRect();
                return [...document.querySelectorAll('#screen-sim button, #screen-sim input, #screen-sim select, #screen-sim a')]
                    .filter(e => e.getClientRects().length && !f.contains(e))
                    // on another page of its panel: not on screen
                    .filter(e => { const p = e.closest('.fit-paged'); if (!p) return true; const bar = p.querySelector('.fit-bar'), r = e.getBoundingClientRect(); return !!e.closest('.fit-bar') || r.top < (bar ? bar.getBoundingClientRect().top : p.getBoundingClientRect().bottom); })
                    .filter(e => { const r = e.getBoundingClientRect(); return r.left < fr.right && r.right > fr.left && r.top < fr.bottom && r.bottom > fr.top; })
                    .map(e => e.id || e.textContent.trim().slice(0, 30));
            });
            ok(covered.length === 0, `${id} (phone): Mima's button covers no control at the bottom of the page${covered.length ? ' — covers ' + covered.join(', ') : ''}`);
        }
        await phone.close();
    }

    // ── No scrolling on any screen, at the sizes students use ─────
    for (const [w, h] of [[1280, 633], [1024, 768], [390, 844], [360, 640], [844, 390]]) {
        const p = await browser.newPage({ viewport: { width: w, height: h } });
        const thrown = [];
        p.on('pageerror', e => thrown.push(e.message));
        await p.emulateMedia({ reducedMotion: 'reduce' });
        await p.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'load' });
        await p.waitForTimeout(300);
        const res = await p.evaluate(async () => {
            const wait = ms => new Promise(r => setTimeout(r, ms));
            const fits = () => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth;
            const bad = [], small = [];
            const check = name => { if (!fits()) bad.push(name); };
            for (const t of HOME_TABS) { homeShowTab(t); await wait(20); check('home ' + t); }
            for (const s of ['book', 'profile']) { showScreen(s); await wait(40); check(s); }
            for (const world of LIFE_WORLDS) { showScreen('home'); lifeOpen(world.id); await wait(40); check('life ' + world.id); const go = document.querySelector('#life-panel button'); if (go) { go.click(); await wait(40); check('life ' + world.id + ' playing'); } }
            for (const s of SIMS) {
                openSim(s.id); await wait(30); check(s.id);
                const stage = document.getElementById('canvas-shell'), scene = document.querySelector('.cw-inner:not([hidden])');
                if (!scene && stage.clientHeight < 170) small.push(s.id + ' ' + stage.clientHeight);
                // The plot itself, not only its box: a long key or tilted names must not eat it.
                const plot = stage.querySelector('.nsewdrag');
                if (plot && plot.getClientRects().length && plot.getBoundingClientRect().height < 80) small.push(s.id + ' plot ' + Math.round(plot.getBoundingClientRect().height));
                document.querySelectorAll('.datalab-table-wrap, .cw-table-wrap').forEach(t => { if (t.clientWidth && t.scrollWidth > t.clientWidth + 3) small.push(s.id + ' table wider than the screen'); });
                const head = document.querySelector('#controls-panel > .controls-panel-header');
                if (head && head.querySelector('.reset-btn') && head.getClientRects().length && head.offsetHeight < 20) small.push(s.id + ' controls heading squeezed');
            }
            return { bad, small };
        });
        ok(res.bad.length === 0, `${w}x${h}: home, book, profile, every life and every lab fit without scrolling${res.bad.length ? ' — not: ' + res.bad.join(', ') : ''}`);
        ok(res.small.length === 0, `${w}x${h}: every lab keeps a usable graph and tables that fit${res.small.length ? ' — not: ' + res.small.join(', ') : ''}`);
        ok(thrown.length === 0, `${w}x${h}: no page errors${thrown.length ? ' — ' + thrown.slice(0, 3).join('; ') : ''}`);
        await p.close();
    }

    // ── Progress: XP is earned once, survives a reload, can be cleared ──
    {
        const cx = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
        const p = await cx.newPage();
        const boot = async () => { await p.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'load' }); await p.waitForTimeout(300); };
        const xp = () => p.locator('#nav-xp').textContent();
        const quiz = right => p.evaluate(r => { // answer the whole quiz right / wrong
            openQuiz(SIMS.find(s => s.id === 'micro-ppf'));
            for (let k = 0; k < 40 && quizMachine.state !== 'results'; k++) {
                const q = quizView(quizMachine.context.items[quizMachine.context.index]);
                document.querySelectorAll('#quiz-options button')[r ? q.correctIndex : (q.correctIndex + 1) % q.options.length].click();
                document.getElementById('quiz-next-btn').click();
            }
            const st = quizMachine.state; quizMachine.send('CLOSE'); return st;
        }, right);
        await boot();
        ok(await xp() === '0 XP', 'progress: a new student starts at 0 XP');
        await p.evaluate(() => openSim('micro-ppf'));
        await p.waitForTimeout(150);
        ok(await xp() === '0 XP', 'progress: just opening a lab earns nothing');
        await p.locator('#controls-panel input[type="range"]').first().focus();
        await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
        ok(await xp() === '20 XP', `progress: the first hands-on change earns 20 XP, once (got ${await xp()})`);
        ok(await quiz(false) === 'results' && await xp() === '20 XP', `progress: a quiz with no right answer earns nothing (got ${await xp()})`);
        ok(await quiz(true) === 'results' && await xp() === '100 XP', `progress: a perfect quiz completes the lab's 100 XP (got ${await xp()})`);
        await quiz(true); await quiz(false);
        ok(await xp() === '100 XP', 'progress: re-taking the quiz never pays twice, nor lowers the best score');
        await p.evaluate(() => { toggleLanguage(); toggleLanguage(); });
        await boot();
        ok(await xp() === '100 XP', 'progress: XP survives a language switch and a reload');
        await p.locator('#tab-micro').click();
        ok(/✓ 100%/.test(await p.locator('[data-sim-id="micro-ppf"] .sim-card-status').textContent()), 'progress: the lab card shows it is passed');
        await p.locator('#profile-nav-btn').click();
        ok(await p.locator('#all-badges-grid .badge-tile.earned').count() === 3, 'progress: First Experiment, First Pass and Perfect Score are earned');
        await p.locator('#progress-reset').click();
        ok(await xp() === '100 XP', 'progress: one press on "Clear my progress" only asks');
        await p.locator('#progress-reset').click();
        ok(await xp() === '0 XP', 'progress: the second press clears it');
        await cx.close();
    }

    // ── Invalid input cannot crash the app ───────────────────────
    await page.evaluate(() => window.openSim('stats-central-tendency'));
    await page.waitForTimeout(60);
    const beforeInvalid = errors.length;
    const anyDataCell = page.locator('#controls-panel input.datalab-cell[type="number"]').first();
    // Native <input type="number"> already refuses non-numeric text
    // client-side (Playwright's .fill() won't even type it in) — the
    // real edge case this app has to defend is an EMPTY cell, which
    // *is* a legal number-input state and does reach dataLabValidate()
    // as NaN via parseFloat(''). Blanking it, plus an absurdly
    // out-of-range value, covers what a native number input can
    // actually be coerced into producing.
    await anyDataCell.fill('');
    await anyDataCell.dispatchEvent('change');
    await page.waitForTimeout(60);
    ok(errors.length === beforeInvalid, 'blanking a Data Lab numeric cell does not throw');
    const readingsAfterInvalid = await page.locator('#readings-body').innerText().catch(() => '');
    ok(!/\bNaN\b/.test(readingsAfterInvalid), 'invalid Data Lab input never leaks a literal NaN into the readings panel');

    await page.evaluate(() => window.openSim('micro-supply-demand'));
    await page.waitForTimeout(60);
    const numInput = page.locator('#controls-panel input.control-number').first();
    if (await numInput.count()) {
        const beforeInvalid2 = errors.length;
        // Same native <input type="number"> constraint as above — the
        // real edge cases are blanking it and a wildly out-of-range value.
        await numInput.fill('');
        await numInput.dispatchEvent('blur');
        await page.waitForTimeout(60);
        await numInput.fill('999999999');
        await numInput.dispatchEvent('blur');
        await page.waitForTimeout(60);
        ok(errors.length === beforeInvalid2, 'blanking / wildly out-of-range simulator numeric input does not throw');
        const val = await numInput.inputValue();
        ok(val !== '' && !Number.isNaN(parseFloat(val)), `simulator numeric input snaps back to a valid, in-range number (got "${val}")`);
    }

    // ── Quiz modal: open, answer through to a score, close ───────
    await page.evaluate(() => window.openSim('micro-supply-demand'));
    await page.waitForTimeout(80);
    const beforeQuiz = errors.length;
    await page.locator('#quiz-launch-btn').click();
    await page.waitForTimeout(150);
    ok(!(await page.locator('#quiz-overlay').evaluate(el => el.classList.contains('hidden'))), 'quiz: launch button opens the quiz overlay');
    const quizHeading = (await page.locator('#qm-heading').textContent()) || '';
    ok(quizHeading.length > 0, `quiz: heading shows the sim's title (got "${quizHeading}")`);
    const counterText = (await page.locator('#quiz-q-counter').textContent()) || '';
    const totalMatch = counterText.match(/(\d+)\s*$/);
    const quizTotal = totalMatch ? parseInt(totalMatch[1], 10) : 0;
    ok(quizTotal >= 10, `quiz: generated >=10 questions (counter reads "${counterText}")`);

    // Answer every question by always clicking the first option, then
    // whatever "Next"/"See Results" button appears — exercises the full
    // question -> feedback -> advance loop through to the final score,
    // regardless of which answers land correct vs incorrect.
    for (let i = 0; i < quizTotal; i++) {
        const opt = page.locator('.quiz-option-btn').first();
        if (await opt.count()) { await opt.click(); await page.waitForTimeout(60); }
        const nextBtn = page.locator('#quiz-next-btn');
        if (await nextBtn.count() && !(await nextBtn.evaluate(el => el.classList.contains('hidden')))) {
            await nextBtn.click();
            await page.waitForTimeout(60);
        }
    }
    ok(!(await page.locator('#quiz-result').evaluate(el => el.classList.contains('hidden'))), 'quiz: answering every question reaches the final result screen');
    const resultScoreText = (await page.locator('#result-score').textContent()) || '';
    ok(new RegExp(`/\\s*${quizTotal}`).test(resultScoreText), `quiz: result score is out of the same question count (got "${resultScoreText}")`);
    await page.locator('#result-continue-btn').click();
    await page.waitForTimeout(80);
    ok(await page.locator('#quiz-overlay').evaluate(el => el.classList.contains('hidden')), 'quiz: "Continue" on the result screen closes the overlay');
    ok(errors.length === beforeQuiz, `quiz: no console/page errors across open + answer + close${errors.length > beforeQuiz ? ' — ' + errors.slice(beforeQuiz).join('; ') : ''}`);

    // A second sim, to catch a quiz-bank gap specific to one mode (this
    // one is a Data Lab) rather than re-testing only the simulator above.
    const beforeQuiz2 = errors.length;
    await page.evaluate(() => window.openSim('stats-correlation'));
    await page.waitForTimeout(80);
    await page.locator('#quiz-launch-btn').click();
    await page.waitForTimeout(150);
    ok(!(await page.locator('#quiz-overlay').evaluate(el => el.classList.contains('hidden'))), 'quiz (Data Lab sim): launch button opens the quiz overlay');
    const bloomBadge = await page.locator('.quiz-bloom-badge').count();
    ok(bloomBadge > 0, "quiz (Data Lab sim): question shows a Bloom's-level badge");
    await page.locator('#quiz-close-btn').click();
    await page.waitForTimeout(80);
    ok(await page.locator('#quiz-overlay').evaluate(el => el.classList.contains('hidden')), 'quiz (Data Lab sim): ✕ button also closes the overlay');
    await page.locator('#quiz-launch-btn').click();
    await page.locator('#quiz-overlay').click({ position: { x: 8, y: 8 } });
    ok(!(await page.locator('#quiz-overlay').isVisible()), 'quiz (Data Lab sim): clicking the backdrop closes the overlay');
    ok(errors.length === beforeQuiz2, `quiz (Data Lab sim): no console/page errors${errors.length > beforeQuiz2 ? ' — ' + errors.slice(beforeQuiz2).join('; ') : ''}`);

    // ── Hindi (i18n) toggle ────────────────────────────────────────
    const beforeI18n = errors.length;
    await page.evaluate(() => window.showScreen('home'));
    await page.waitForTimeout(100);
    const heroBadgeEn = (await page.locator('.hero-badge').textContent()) || '';
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(150);
    const heroBadgeHi = (await page.locator('.hero-badge').textContent()) || '';
    ok(heroBadgeHi !== heroBadgeEn && /[ऀ-ॿ]/.test(heroBadgeHi), `i18n: static UI text (hero badge) switches to Devanagari on toggle (got "${heroBadgeHi}")`);
    const moduleTitleHi = (await page.locator('#module-stats .module-title').textContent()) || '';
    ok(/[ऀ-ॿ]/.test(moduleTitleHi), `i18n: home module title is translated (got "${moduleTitleHi}")`);

    await page.evaluate(() => window.openSim('micro-supply-demand'));
    await page.waitForTimeout(100);
    const simTitleHi = (await page.locator('#sim-title-nav').textContent()) || '';
    ok(/[ऀ-ॿ]/.test(simTitleHi), `i18n: sim title translates (got "${simTitleHi}")`);
    const controlLabelHi = (await page.locator('#controls-panel .control-label-row label').first().textContent()) || '';
    ok(/[ऀ-ॿ]/.test(controlLabelHi), `i18n: control label translates (got "${controlLabelHi}")`);
    const readingsHi = (await page.locator('#readings-body').innerText()) || '';
    ok(/[ऀ-ॿ]/.test(readingsHi), 'i18n: live-computed readings panel translates (dynamic labels/insight)');
    ok(!/\bNaN\b/.test(readingsHi), 'i18n: translated readings still contain no literal NaN');
    const dockHi = await page.locator('.dock-tab').allTextContents();
    ok(dockHi.length >= 4 && dockHi.every(t => /[ऀ-ॿ]/.test(t)), `i18n: the lab's dock tabs translate (got "${dockHi.join(' ')}")`);

    // Quiz still works correctly with Hindi active (own quizLocalize()
    // path, distinct from translateReadings()/data-i18n).
    await page.locator('#quiz-launch-btn').click();
    await page.waitForTimeout(150);
    const quizQuestionHi = (await page.locator('#quiz-question').textContent()) || '';
    ok(/[ऀ-ॿ]/.test(quizQuestionHi), `i18n: quiz question text is in Hindi while Hindi is active (got "${quizQuestionHi}")`);
    await page.locator('#quiz-close-btn').click();
    await page.waitForTimeout(80);

    // Toggle back to English and confirm exact restoration — the whole
    // point of caching each element's original text on first translate.
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(150);
    const heroBadgeBack = (await page.locator('.hero-badge').textContent()) || '';
    ok(heroBadgeBack === heroBadgeEn, `i18n: toggling back to English restores the exact original text (got "${heroBadgeBack}", expected "${heroBadgeEn}")`);
    ok(errors.length === beforeI18n, `i18n: no console/page errors across the whole toggle-to-Hindi-and-back sequence${errors.length > beforeI18n ? ' — ' + errors.slice(beforeI18n).join('; ') : ''}`);

    // ── Explicit state machines (js/state-machine.js) ─────────────
    // Each assertion below is a bug that existed while the state was
    // implicit; see docs/architecture/state-machines.md.
    const beforeFsm = errors.length;
    const screenNow = () => page.evaluate(() => document.body.dataset.screen);
    const toggleLang = () => page.evaluate(() => document.getElementById('lang-toggle').click()); // keyboard-reachable even under the quiz overlay

    // 1. Leaving a sim by the LOGO, then toggling language, must stay on Home.
    await page.evaluate(() => window.openSim('micro-elasticity'));
    await page.waitForTimeout(80);
    await page.locator('.nav-logo').click();
    await page.waitForTimeout(80);
    await toggleLang();
    await page.waitForTimeout(150);
    ok((await screenNow()) === 'home', `state: a language toggle on Home never re-opens the last sim (screen="${await screenNow()}")`);
    ok(await page.evaluate(() => econsim.state().machines.app.simId === null), 'state: leaving a sim clears the open sim');
    await toggleLang();
    await page.waitForTimeout(150);

    // 2. A quiz answer survives a language toggle and can't be scored twice.
    await page.evaluate(() => window.openSim('micro-elasticity'));
    await page.waitForTimeout(80);
    await page.locator('#quiz-launch-btn').click();
    await page.waitForTimeout(120);
    const ci = await page.evaluate(() => quizView(quizState.items[0]).correctIndex);
    await page.locator('#quiz-options .quiz-option-btn').nth(ci).click();
    await toggleLang();
    await page.waitForTimeout(150);
    const reopened = await page.evaluate(() => [...document.querySelectorAll('#quiz-options .quiz-option-btn')].some(b => !b.disabled));
    await page.evaluate(i => selectQuizAnswer(i), ci);
    const q = await page.evaluate(() => econsim.state().machines.quiz);
    ok(!reopened && q.state === 'answered' && q.score === 1, `state: an answered quiz question stays answered across a language toggle and scores once (state=${q.state}, score=${q.score}, options re-enabled=${reopened})`);
    ok(/[ऀ-ॿ]/.test((await page.locator('#quiz-question').textContent()) || ''), 'state: the open quiz question re-renders in the new language');
    await page.locator('#quiz-close-btn').click();
    await toggleLang();
    await page.waitForTimeout(150);

    // 3. A revealed PREDICT answer is withdrawn once the diagram no longer shows it.
    await page.evaluate(() => window.openSim('gl-demand-movement-shift'));
    await page.waitForTimeout(150);
    await page.locator('.gl-scenario-btn').first().click();
    await page.locator('.gl-predict-btn').first().click();
    await page.waitForTimeout(100);
    ok(await page.evaluate(() => document.body.dataset.predictGate === 'revealed'), 'state: answering the PREDICT gate reveals the answer');
    await page.locator('#gl-reset-btn').click();
    await page.waitForTimeout(100);
    const gateHidden = await page.evaluate(() => { const g = document.getElementById('gl-predict-gate'); return document.body.dataset.predictGate === 'hidden' && (!g || g.classList.contains('hidden')); });
    ok(gateHidden, 'state: Reset withdraws a revealed PREDICT answer (it no longer describes the diagram)');

    // 4. Leaving the sim ends its story and stops the Graph Lab.
    await page.locator('#gl-story-btn').click();
    await page.waitForTimeout(80);
    await page.locator('#sim-back').click();
    await page.waitForTimeout(80);
    const after = await page.evaluate(() => econsim.state());
    ok(after.observed.story.phase === 'off' && after.machines.voice.state === 'idle', `state: leaving the sim ends its story and its voice (story=${after.observed.story.phase}, voice=${after.machines.voice.state})`);

    // 5. One JSON snapshot describes the whole app for agents/tests.
    const snap = await page.evaluate(() => econsim.state());
    ok(['app', 'quiz', 'predictGate', 'voice'].every(k => snap.machines[k] && snap.machines[k].state) && ['graphLab', 'story', 'simulator'].every(k => k in snap.observed),
        'state: econsim.state() reports every machine and every observed area');
    ok(errors.length === beforeFsm, `state: no console/page errors across the state-machine checks${errors.length > beforeFsm ? ' — ' + errors.slice(beforeFsm).join('; ') : ''}`);

    // ── Circular Flow: the opt-in 3D view ─────────────────────────
    // It used to replace the validated diagram whenever its CDN loaded, and
    // it ignored every control. Now: 2D by default, 3D only on request, from
    // a local bundle, drawing exactly the model's own sectors and flows.
    const before3D = errors.length;
    await page.evaluate(() => { localStorage.removeItem('econsim-cf3d'); window.openSim('macro-gdp'); });
    await page.waitForTimeout(150);
    ok(await page.locator('svg.flow-diagram').count() === 1 && await page.locator('.cf-3d-wrapper').count() === 0, '3D: the Circular Flow opens on the validated 2D diagram, not the 3D view');
    await page.locator('[data-cf3d-toggle]').click();
    await page.waitForSelector('.cf-3d-wrapper canvas', { timeout: 15000 }).catch(() => {});
    const cf3d = () => page.evaluate(() => { const w = document.querySelector('.cf-3d-wrapper'); return w ? { nodes: w.dataset.nodes, flows: w.dataset.flows, canvas: !!w.querySelector('canvas') } : null; });
    let v3 = await cf3d();
    ok(!!v3 && v3.canvas && v3.nodes === 'hh,firm', `3D: turning it on draws a WebGL scene with only the 2-sector model's sectors (got ${JSON.stringify(v3)})`);
    await page.locator('#ctl-sector .segmented-btn').nth(2).click();
    await page.locator('#ctl-bank .segmented-btn').nth(1).click();
    await page.waitForTimeout(250);
    v3 = await cf3d();
    ok(!!v3 && v3.nodes === 'hh,firm,gov,bank,foreign', `3D: switching to 4-Sector + Financial Market adds exactly those sectors (got ${v3 && v3.nodes})`);
    ok(await page.evaluate(() => document.querySelector('.cf-3d-wrapper').dataset.labelOverlaps) === '0', '3D: with the real font measured in the browser, no flow label overlaps another label or a sector name (densest case: 4-Sector + Financial Market)');
    ok(!!v3 && /flow-exp:foreign>firm:/.test(v3.flows) && /flow-imp:firm>foreign:/.test(v3.flows) && /flow-tax:hh>gov:/.test(v3.flows) && /flow-gspend:gov>firm:/.test(v3.flows),
        '3D: export revenue flows Foreign→Firms and import spending Firms→Foreign — the same directions as the 2D diagram');
    const readings3D = await page.locator('#readings-body').innerText();
    ok(/Total Injections/.test(readings3D) && !/NaN/.test(readings3D), '3D: the readings panel still reports the model while the 3D view is showing');
    await page.locator('[data-cf3d-toggle]').click();
    await page.waitForTimeout(200);
    ok(await page.locator('svg.flow-diagram').count() === 1 && await page.locator('.cf-3d-wrapper').count() === 0, '3D: turning it off returns to the 2D diagram and removes the WebGL scene');
    await page.locator('[data-cf3d-toggle]').click();
    await page.waitForSelector('.cf-3d-wrapper canvas', { timeout: 15000 }).catch(() => {});
    // A saved 3D preference survives a reload: the bundle loads itself and the scene returns.
    await page.reload({ waitUntil: 'load' });
    await page.evaluate(() => window.openSim('macro-gdp'));
    await page.waitForSelector('.cf-3d-wrapper canvas', { timeout: 15000 }).catch(() => {});
    ok(await page.locator('.cf-3d-wrapper canvas').count() === 1, '3D: after a reload with 3D switched on, the scene comes back by itself (not stuck on 2D with a button that says the opposite)');
    await page.locator('#sim-back').click();
    await page.evaluate(() => window.openSim('micro-ppf'));
    await page.waitForTimeout(150);
    ok(await page.locator('.cf-3d-wrapper').count() === 0, '3D: leaving the Circular Flow tears the scene down (no canvas left behind in the next sim)');
    await page.evaluate(() => { localStorage.removeItem('econsim-cf3d'); window.showScreen('home'); });
    ok(errors.length === before3D, `3D: no console/page errors${errors.length > before3D ? ' — ' + errors.slice(before3D).join('; ') : ''}`);

    // Turns the panel to the page the control is on, as a student does, then clicks.
    const press = async loc => {
        await loc.evaluate(async el => {
            const p = el.closest('.fit-paged');
            if (!p) return;
            // Let entry animations end first: the pages are measured again after them.
            await Promise.all(p.getAnimations({ subtree: true }).filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished.catch(() => {})));
            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
            fitPagerShow(p, el);
        });
        await loc.click();
    };
    // ── The Living Economy (js/life-engine.js) ────────────────────
    // Every world is played start to finish through the real UI.
    const beforeLife = errors.length;
    await page.evaluate(() => { localStorage.removeItem('econsim-life-journal'); window.showScreen('home'); });
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#screen-home.active');
    const lifeIds = await page.evaluate(() => LIFE_WORLDS.map(w => ({ id: w.id, rounds: w.rounds })));
    ok(lifeIds.length >= 10 && await page.locator('.life-card').count() === lifeIds.length, `life: the home hub shows a card for each of the ${lifeIds.length} worlds`);
    const lifeState = () => page.evaluate(() => ({ app: document.body.dataset.screen, life: document.body.dataset.life, snap: econsim.state().machines.life }));
    const gutCall = async () => { const g = page.locator('[data-life-predict]'); if (await g.count()) await press(g.first()); };
    // Sets a range input the way a person does (a real input event), on its step.
    const setRange = async (loc, frac) => {
        const [mn, mx, st] = await loc.evaluate(el => [Number(el.min), Number(el.max), Number(el.step) || 1]);
        await loc.fill(String(mn + Math.round((mx - mn) * frac / st) * st));
    };
    for (const { id, rounds } of lifeIds) {
        await page.evaluate(() => homeShowTab('life'));
        await page.locator(`.life-card[data-life-id="${id}"]`).click();
        await page.waitForTimeout(80);
        let st = await lifeState();
        ok(st.app === 'life' && st.life === 'brief' && (await page.locator('.life-brief-body').innerText()).length > 80, `life ${id}: its card opens the role brief`);
        await press(page.locator('#life-start'));
        let played = 0, sawPredict = false, sawNaN = false, ledgerGrew = true, sceneChanged = true;
        while (played < rounds + 2 && await page.locator('#life-go').count()) {
            const predict = page.locator('[data-life-predict]');
            if (await predict.count()) {
                if (!sawPredict) ok(await page.locator('#life-go').isDisabled(), `life ${id}: a gut call must be made before the decision can be confirmed`);
                sawPredict = true;
                await press(predict.nth(played % await predict.count()));
            }
            const ranges = page.locator('[data-life-range]');
            for (let i = 0; i < await ranges.count(); i++) await setRange(page.locator('[data-life-range]').nth(i), ((played * 37 + i * 29) % 100) / 100);
            const groups = await page.evaluate(() => [...new Set([...document.querySelectorAll('[data-life-choice]')].map(b => b.dataset.lifeChoice))]);
            for (const g of groups) { const opts = page.locator(`[data-life-choice="${g}"]`); await press(opts.nth(played % await opts.count())); }
            if (await page.locator('#life-go').isDisabled()) { // e.g. a tray that costs more than the pocket money
                ok(await page.locator('#life-live.bad').count() === 1, `life ${id}: a decision that is not allowed says why and cannot be confirmed`);
                for (let i = 0; i < await page.locator('[data-life-range]').count(); i++) await setRange(page.locator('[data-life-range]').nth(i), 0);
            }
            const sceneBefore = await page.locator('#life-stage').innerHTML();
            await press(page.locator('#life-go'));
            await page.waitForTimeout(60);
            played++;
            const text = await page.locator('#life-panel').innerText();
            if (/NaN|undefined|Infinity/.test(text + await page.locator('#life-ledger').innerText())) sawNaN = true;
            if (await page.locator('.life-ledger-table tbody tr').count() !== played) ledgerGrew = false;
            if (await page.locator('#life-stage').innerHTML() === sceneBefore) sceneChanged = false;
            if (played === 1) {
                ok((await page.locator('#life-narration').innerText()).length > 40 && await page.locator('.life-stat').count() >= 3, `life ${id}: confirming a decision shows its consequence in words and figures`);
                ok(await page.locator('#life-chart .js-plotly-plot, #life-chart.js-plotly-plot').count() >= 1, `life ${id}: the first decision puts the first point on "your own data"`);
            }
            await press(page.locator('#life-next'));
            await page.waitForTimeout(40);
        }
        st = await lifeState();
        ok(played === rounds && st.life === 'debrief', `life ${id}: ${rounds} rounds through the UI end at the debrief (played ${played}, state ${st.life})`);
        ok(ledgerGrew && sceneChanged && !sawNaN, `life ${id}: every round added a ledger row, redrew the scene, and never showed NaN/undefined`);
        const insightCount = await page.locator('.life-insight').count();
        ok(insightCount >= 3 && await page.locator('.life-insight.lived').count() + await page.locator('.life-insight.pending').count() === insightCount, `life ${id}: the debrief names its ideas, each marked lived or not yet (${insightCount})`);
        ok(await page.locator('#life-reveal-chart.js-plotly-plot, #life-reveal-chart .js-plotly-plot').count() >= 1 && /^\d+%$/.test((await page.locator('.life-score-ring b').innerText()).trim()), `life ${id}: the reveal chart and a 0–100% score are drawn`);
        ok(await page.locator('.life-lab').count() >= 1, `life ${id}: the debrief links on to at least one lab`);
        await press(page.locator('#life-home'));
        await page.waitForTimeout(60);
        st = await lifeState();
        ok(st.app === 'home' && st.life === 'closed', `life ${id}: leaving returns Home and closes the run`);
        ok(/★/.test(await page.locator(`.life-card[data-life-id="${id}"]`).innerText()), `life ${id}: the finished run is recorded on its card`);
    }

    // A language toggle mid-run keeps the same life: same round, same history.
    await page.evaluate(() => window.lifeOpen('chai-stall', 11));
    await press(page.locator('#life-start'));
    for (let d = 0; d < 3; d++) { await page.locator('#life-in-price').fill(String(10 + 2 * d)); await press(page.locator('#life-go')); if (d < 2) await press(page.locator('#life-next')); }
    const enNarration = await page.locator('#life-narration').innerText();
    const beforeToggle = await page.evaluate(() => JSON.stringify(econsim.state().machines.life) + document.querySelector('.life-ledger-table tbody').innerText);
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(150);
    const hiNarration = await page.locator('#life-narration').innerText();
    const afterToggle = await page.evaluate(() => JSON.stringify(econsim.state().machines.life) + document.querySelector('.life-ledger-table tbody').innerText);
    ok(/[ऀ-ॿ]/.test(hiNarration) && !/[A-Za-z]{3,}/.test(hiNarration), `life: a mid-run toggle to Hindi translates the narration fully (got "${hiNarration.slice(0, 60)}…")`);
    ok(beforeToggle === afterToggle, 'life: the toggle keeps the same round, the same seed and the same ledger');
    ok((hiNarration.match(/\d+/g) || []).join() === (enNarration.match(/\d+/g) || []).join(), 'life: the Hindi narration carries exactly the numbers the English one did');
    ok(/[ऀ-ॿ]/.test(await page.locator('#life-stage svg').innerHTML()) && /[ऀ-ॿ]/.test(await page.locator('#life-title').innerText()), 'life: the scene and the title are in Hindi too');
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(150);
    ok(await page.locator('#life-narration').innerText() === enNarration, 'life: toggling back restores the exact English narration');

    // Leaving by the logo closes the run; a later toggle on Home must not resurrect it.
    await page.locator('.nav-logo').click();
    await page.waitForTimeout(60);
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(120);
    let ls = await lifeState();
    ok(ls.app === 'home' && ls.life === 'closed', `life: after leaving by the logo, a language toggle on Home stays on Home (app=${ls.app}, life=${ls.life})`);
    await page.locator('#lang-toggle').click();
    await page.waitForTimeout(120);

    // "Take it to the lab" hands over to a real sim and closes the life.
    await page.evaluate(() => window.lifeOpen('pocket-money', 3));
    await press(page.locator('#life-start'));
    for (let d = 0; d < 6; d++) { await gutCall(); await press(page.locator('#life-go')); await press(page.locator('#life-next')); }
    const labId = await page.locator('.life-lab').first().getAttribute('data-life-lab');
    await press(page.locator('.life-lab').first());
    await page.waitForTimeout(120);
    ls = await lifeState();
    const openSimId = await page.evaluate(() => econsim.state().machines.app.simId);
    ok(ls.app === 'sim' && ls.life === 'closed' && openSimId === labId, `life: a lab link opens that lab and closes the life (app=${ls.app}, sim=${openSimId})`);
    await page.evaluate(() => window.showScreen('home'));
    ok(errors.length === beforeLife, `life: no console/page errors across every world${errors.length > beforeLife ? ' — ' + errors.slice(beforeLife).join('; ') : ''}`);

    // ── Mobile viewport: no horizontal overflow ──────────────────
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'load' });
    await page.waitForSelector('#screen-home.active');
    let overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(overflow <= 4, `home screen has no horizontal overflow at 390px width (overflow=${overflow}px)`);

    for (const id of ['micro-ppf', 'stats-central-tendency', 'ied-five-year-plans']) {
        await page.evaluate((simId) => window.openSim(simId), id);
        await page.waitForTimeout(80);
        overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        ok(overflow <= 4, `${id} screen has no horizontal overflow at 390px width (overflow=${overflow}px)`);
    }

    // The Living Economy at phone width: hub, a round in play, and the debrief.
    await page.evaluate(() => window.showScreen('home'));
    await page.evaluate(() => window.lifeOpen('finance-minister', 5));
    await press(page.locator('#life-start'));
    await page.waitForTimeout(80);
    overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(overflow <= 4, `life (deciding) has no horizontal overflow at 390px width (overflow=${overflow}px)`);
    for (let y = 0; y < 5; y++) { await gutCall(); await press(page.locator('#life-go')); if (y === 0) { overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); ok(overflow <= 4, `life (outcome) has no horizontal overflow at 390px width (overflow=${overflow}px)`); } await press(page.locator('#life-next')); }
    await page.waitForTimeout(150);
    overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(overflow <= 4, `life (debrief) has no horizontal overflow at 390px width (overflow=${overflow}px)`);

    ok(errors.length === 0, `zero console/page errors across the entire run (got ${errors.length}: ${errors.slice(0, 5).join(' | ')})`);

    // Isolate an unavailable quiz feature from the rest of app startup.
    // Skip the dependent question banks too: they cannot run without the engine.
    const noQuizPage = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' });
    await noQuizPage.route(/\/js\/quiz-.*\.js(?:\?|$)/, route => route.fulfill({ contentType: 'application/javascript', body: '' }));
    const noQuizErrors = [];
    noQuizPage.on('pageerror', error => noQuizErrors.push(error.message));
    await noQuizPage.goto(`http://localhost:${PORT}/index.html`);
    ok(noQuizErrors.length === 0, `startup without quizzes does not throw${noQuizErrors.length ? ' — ' + noQuizErrors.join('; ') : ''}`);
    await noQuizPage.evaluate(() => openSim('micro-ppf'));
    ok(await noQuizPage.locator('#quiz-launch-btn').isDisabled(), 'without the quiz engine, the quiz launcher is disabled');
    await noQuizPage.locator('#sim-back').click();
    ok(await noQuizPage.locator('#screen-home').isVisible(), 'without the quiz engine, the simulation Back button still works');
    await noQuizPage.close();

    // Economics Book: every syllabus node is a page; a lab opens from it.
    await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'load' });
    await page.locator('#book-nav-btn').click();
    ok(await page.locator('#screen-book').isVisible(), 'book: nav button opens the book screen');
    ok(await page.locator('.book-toc-topic').count() === CURRICULUM_NODES_COUNT, `book: contents list every syllabus node (${CURRICULUM_NODES_COUNT})`);
    // This page is phone-sized by now: the contents open from their own button.
    await page.locator('#book-toc-btn').click();
    await press(page.locator('.book-toc-topic[data-node="XI-B-U5-IC"]'));
    ok(!(await page.locator('.book-toc').isVisible()), 'book: choosing a topic on a phone closes the contents');
    await page.locator('#book-toc-btn').click();
    ok(await page.locator('.book-toc-topic.active').evaluate(e => { const r = e.getBoundingClientRect(), p = e.closest('.fit-paged').getBoundingClientRect(); return r.top >= p.top - 1 && r.bottom <= p.bottom + 1; }), 'book: the contents reopen at the page with the current topic');
    await page.locator('#book-toc-btn').click();
    ok(await page.locator('.book-lab').count() >= 1, 'book: a topic page shows its lab(s)');
    await press(page.locator('.book-open').first());
    ok(await page.locator('#screen-sim').isVisible(), 'book: "Open this lab" opens the simulation screen');

    await browser.close();
    server.close();

    console.log(`\n${checks} assertions run, ${failures} failed.`);
    if (failures > 0) {
        console.error(`\n❌ tools/smoke.js FAILED (${failures} failing assertions).`);
        process.exit(1);
    } else {
        console.log(`\n✅ tools/smoke.js PASSED.`);
    }
})().catch(e => {
    console.error('Smoke test crashed:', e);
    process.exit(1);
});
