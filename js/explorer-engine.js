// ══════════════════════════════════════════════════════════════
// Concept Explorer engine — for historical/policy/conceptual content
// where a numeric simulation would be artificial (Five-Year Plans, LPG
// reforms, Rural Development, Sustainable Development, classification
// of positive/normative statements, etc). Three explorer types:
//
//   explorer: { type: 'timeline', eras: [{period,title,body,insight}] }
//   explorer: { type: 'cards', cards: [{prompt,options,correctIndex,explain}] }
//   explorer: { type: 'scenario', scenarios: [{id,label,summary,sections:[{heading,items:[...]}]}] }
//
// Renders into the same #controls-panel (navigation) / #sim-dom-overlay
// (content) / #readings-body (interpretation) surfaces as every other
// mode, so switching between a Simulator, a Data Lab and a Concept
// Explorer never feels like a different app.
// ══════════════════════════════════════════════════════════════

let explorerState = { timelineIndex: 0, scenarioId: null, cardAnswers: {} };
if (typeof registerStateObserver === 'function') registerStateObserver('explorer', () => explorerState);

function renderExplorer(sim) {
    const panel = document.getElementById('controls-panel');
    const overlay = document.getElementById('sim-dom-overlay');
    if (!panel || !overlay || !sim.explorer) return;
    explorerState = { timelineIndex: 0, scenarioId: (sim.explorer.scenarios && sim.explorer.scenarios[0] && sim.explorer.scenarios[0].id) || null, cardAnswers: {} };

    const type = sim.explorer.type;
    if (type === 'timeline') return renderTimelineExplorer(sim, panel, overlay);
    if (type === 'cards') return renderCardsExplorer(sim, panel, overlay);
    if (type === 'scenario') return renderScenarioExplorer(sim, panel, overlay);
}

function explorerReadings(html) {
    const readingsBody = document.getElementById('readings-body');
    if (!readingsBody) return;
    readingsBody.innerHTML = html || '';
    readingsBody.classList.remove('pulse');
    void readingsBody.offsetWidth;
    readingsBody.classList.add('pulse');
}

function explorerFade(overlay) {
    overlay.classList.remove('chart-fresh');
    void overlay.offsetWidth;
    overlay.classList.add('chart-fresh');
}

// ── Timeline (Five-Year Plans, LPG reforms, colonial-era economy, …) ──
function renderTimelineExplorer(sim, panel, overlay) {
    const eras = sim.explorer.eras;
    // A translated era, when the sim has a matching hi.explorer.eras[idx]
    // entry (see js/i18n_hi.js) — falls back field-by-field to English.
    function tEra(idx) {
        const e = eras[idx];
        const h = hiPath(sim, `explorer.eras.${idx}`) || {};
        return {
            period: h.period || e.period,
            title: h.title || e.title,
            body: h.body || e.body,
            tags: h.tags || e.tags,
            insight: h.insight || e.insight
        };
    }

    function draw() {
        const i = explorerState.timelineIndex;
        const era = tEra(i);

        panel.innerHTML = `
            <div class="controls-panel-header collapsible-header" data-panel-key="controls" role="button" tabindex="0"><span>${tEngine('engine.exploreTimeline', '🧭 Explore the Timeline')}</span>
                <button type="button" class="reset-btn" id="explorer-reset">${tEngine('engine.reset', '↺ Reset')}</button>
                <span class="panel-chevron" aria-hidden="true">⌄</span>
            </div>
            <p class="controls-panel-hint">${tEngine('engine.timelineHint', 'Step through each period, or jump straight to one — the panel on the right explains why that period mattered economically.')}</p>
            <div class="explorer-timeline-nav" id="explorer-timeline-nav"></div>
            <div class="explorer-timeline-controls">
                <button type="button" class="datalab-btn" id="explorer-prev" ${i === 0 ? 'disabled' : ''}>${tEngine('engine.previous', '← Previous')}</button>
                <button type="button" class="datalab-btn" id="explorer-next" ${i === eras.length - 1 ? 'disabled' : ''}>${tEngine('engine.next', 'Next →')}</button>
            </div>`;

        const navEl = document.getElementById('explorer-timeline-nav');
        eras.forEach((e, idx) => {
            const te = tEra(idx);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'explorer-timeline-btn' + (idx === i ? ' active' : '');
            const periodSpan = document.createElement('span');
            periodSpan.className = 'explorer-timeline-period';
            periodSpan.textContent = te.period || '';
            const titleSpan = document.createElement('span');
            titleSpan.className = 'explorer-timeline-title';
            titleSpan.textContent = te.title || '';
            btn.appendChild(periodSpan);
            btn.appendChild(titleSpan);
            btn.addEventListener('click', () => { explorerState.timelineIndex = idx; draw(); });
            navEl.appendChild(btn);
        });
        document.getElementById('explorer-prev').addEventListener('click', () => { explorerState.timelineIndex--; draw(); });
        document.getElementById('explorer-next').addEventListener('click', () => { explorerState.timelineIndex++; draw(); });
        const timelineResetBtn = document.getElementById('explorer-reset');
        timelineResetBtn.addEventListener('click', (e) => e.stopPropagation());
        timelineResetBtn.addEventListener('click', () => { explorerState.timelineIndex = 0; draw(); });
        if (typeof initPanelCollapse === 'function') initPanelCollapse(panel, panel.querySelector('.controls-panel-header'), 'controls', false);

        overlay.innerHTML = `
            <div class="explorer-timeline-card">
                <div class="explorer-timeline-card-period">${era.period}</div>
                <h3 class="explorer-timeline-card-title">${era.title}</h3>
                <div class="explorer-timeline-card-body">${era.body}</div>
                ${era.tags ? `<div class="explorer-tags">${era.tags.map(t => `<span class="explorer-tag">${t}</span>`).join('')}</div>` : ''}
                <div class="explorer-progress-dots">${eras.map((_, idx) => `<span class="explorer-dot${idx === i ? ' active' : ''}"></span>`).join('')}</div>
            </div>`;
        if (typeof fitPager === 'function') fitPager(overlay.querySelector('.explorer-timeline-card'));
        explorerFade(overlay);

        const changed = i === 0 ? '' : `<div class="reading-row whatchanged-row">🔄 <span>${tEngine('engine.whatChanged', 'What changed:')}</span> ${tEngine('engine.movedTo', 'moved to')} "${era.title}" (${era.period}).</div>`;
        explorerReadings(changed + `<div class="reading-row insight-row">💡 ${era.insight || tEngine('engine.timelineDefaultInsight', 'Read the period card and note how it changed the answer to what/how/for whom to produce, or how it moved India along its development path.')}</div>`);
        if (typeof refreshChallenge === 'function') refreshChallenge(sim, { timelineIndex: i, eraTitle: era.title });
    }
    draw();
}

// Display order of a card's options (indices into c.options). Most decks were
// written with the answer first, so the order is shuffled — the same way every
// time, from the prompt. A sorting deck (three or more cards sharing one option
// set, with different answers) keeps its written order so the categories stay put.
function cardOptionOrder(cards, idx) {
    const key = c => c.options.slice().sort().join('|');
    const group = cards.filter(c => key(c) === key(cards[idx]));
    const order = cards[idx].options.map((_, i) => i);
    if (group.length >= 3 && new Set(group.map(c => c.options[c.correctIndex])).size > 1) return order;
    let h = 2166136261;
    for (const ch of cards[idx].prompt) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    for (let i = order.length - 1; i > 0; i--) {
        h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
        const j = (h >>> 16) % (i + 1);
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}

// ── Cards (classification exercises: Positive vs Normative, etc.) ──
function renderCardsExplorer(sim, panel, overlay) {
    const cards = sim.explorer.cards;
    // A translated card, when the sim has a matching hi.explorer.cards[idx]
    // entry (see js/i18n_hi.js) — falls back field-by-field to English.
    function tCard(idx) {
        const c = cards[idx];
        const h = hiPath(sim, `explorer.cards.${idx}`) || {};
        return {
            prompt: h.prompt || c.prompt,
            options: h.options || c.options,
            explain: h.explain || c.explain
        };
    }

    function score() {
        const answered = Object.keys(explorerState.cardAnswers).length;
        const correct = Object.values(explorerState.cardAnswers).filter(a => a.correct).length;
        return { answered, correct, total: cards.length };
    }

    function draw() {
        panel.innerHTML = `
            <div class="controls-panel-header collapsible-header" data-panel-key="controls" role="button" tabindex="0"><span>${tEngine('engine.classifyEach', '🧭 Classify Each Statement')}</span>
                <button type="button" class="reset-btn" id="explorer-reset">${tEngine('engine.reset', '↺ Reset')}</button>
                <span class="panel-chevron" aria-hidden="true">⌄</span>
            </div>
            <p class="controls-panel-hint">${tEngine('engine.cardsHint', "Pick an answer for each card on the left — you'll see the correct classification and a short explanation immediately.")}</p>`;
        const cardsResetBtn = document.getElementById('explorer-reset');
        cardsResetBtn.addEventListener('click', (e) => e.stopPropagation());
        cardsResetBtn.addEventListener('click', () => { explorerState.cardAnswers = {}; draw(); });
        if (typeof initPanelCollapse === 'function') initPanelCollapse(panel, panel.querySelector('.controls-panel-header'), 'controls', false);

        const liveScore = score();
        const scorePct = liveScore.answered === 0 ? 0 : liveScore.correct / liveScore.answered;
        const ringCirc = 100.5; // 2*pi*16, matches r=16 below
        const oldList = overlay.querySelector('.explorer-cards-list'); // stay on the page being answered
        overlay.innerHTML = `<div class="explorer-cards-stage">
        <div class="explorer-score-ring" title="${liveScore.correct} / ${liveScore.total} correct so far" role="img" aria-label="${liveScore.correct} of ${liveScore.total} correct">
            <svg viewBox="0 0 36 36" width="52" height="52">
                <circle class="ring-bg" cx="18" cy="18" r="16"></circle>
                <circle class="ring-fg" cx="18" cy="18" r="16" stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringCirc - ringCirc * scorePct}" transform="rotate(-90 18 18)"></circle>
            </svg>
            <div class="explorer-score-ring-label"><b>${liveScore.correct}</b>/${liveScore.total}</div>
        </div>
        <div class="explorer-cards-list">${cards.map((c, idx) => {
            const tc = tCard(idx);
            const ans = explorerState.cardAnswers[idx];
            return `<div class="explorer-card">
                <div class="explorer-card-prompt">${tc.prompt}</div>
                <div class="explorer-card-options" data-idx="${idx}">
                    ${cardOptionOrder(cards, idx).map(oi => [tc.options[oi], oi]).map(([opt, oi]) => `<button type="button" class="explorer-card-opt${ans ? (oi === c.correctIndex ? ' correct' : (oi === ans.chosen ? ' incorrect' : '')) : ''}" data-idx="${idx}" data-opt="${oi}" ${ans ? 'disabled' : ''}>${opt}</button>`).join('')}
                </div>
                ${ans ? `<div class="explorer-card-explain">${ans.correct ? '✅' : '❌'} ${tc.explain}</div>` : ''}
            </div>`;
        }).join('')}</div>
        </div>`;
        if (typeof fitPager === 'function') fitPager(overlay.querySelector('.explorer-cards-list'), oldList);
        explorerFade(overlay);

        overlay.querySelectorAll('.explorer-card-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx, 10);
                const oi = parseInt(btn.dataset.opt, 10);
                explorerState.cardAnswers[idx] = { chosen: oi, correct: oi === cards[idx].correctIndex };
                draw();
            });
        });

        const s = score();
        const claims = sim.id === 'micro-positive-normative'; // only this lab is about claims vs value judgements
        explorerReadings(`<div class="reading-row"><span>${tEngine('engine.answered', 'Answered')}</span><b>${s.answered} / ${s.total}</b></div>
            <div class="reading-row"><span>${tEngine('engine.correct', 'Correct')}</span><b>${s.correct} / ${s.total}</b></div>
            <div class="reading-row insight-row">💡 ${s.answered === 0 ? (claims ? tEngine('engine.cardsInsightStartClaims', 'Classify each statement — there is no single "right feeling", only whether it makes a testable claim (positive) or a value judgement (normative).') : tEngine('engine.cardsInsightStart', 'Work through the cards — each explanation names the test that decides the answer.')) : s.correct === s.total ? (claims ? tEngine('engine.cardsInsightAllCorrectClaims', "All correct — you're reliably telling a testable claim apart from a value judgement.") : tEngine('engine.cardsInsightAllCorrect', 'All correct — you are applying the tests reliably. Try the quiz next.')) : tEngine('engine.cardsInsightSomeWrong', 'Re-read any card marked ❌ — the explanation under it says exactly what tips a statement from one category to the other.')}</div>`);
        if (typeof refreshChallenge === 'function') refreshChallenge(sim, s);
    }
    draw();
}

// ── Scenario (Fixed vs Flexible exchange rate, formal vs informal
//    rural credit, LPG-era policy comparisons, …) ──
function renderScenarioExplorer(sim, panel, overlay) {
    const scenarios = sim.explorer.scenarios;
    // A translated scenario, when the sim has a matching
    // hi.explorer.scenarios.<id> entry (see js/i18n_hi.js, keyed by scenario
    // id rather than index since scenarios are looked up by id) — falls
    // back field-by-field to English.
    function tScenario(s) {
        const h = hiPath(sim, `explorer.scenarios.${s.id}`) || {};
        return {
            id: s.id,
            label: h.label || s.label,
            summary: h.summary || s.summary,
            sections: h.sections || s.sections,
            insight: h.insight || s.insight
        };
    }

    function draw() {
        const currentRaw = scenarios.find(s => s.id === explorerState.scenarioId) || scenarios[0];
        const current = tScenario(currentRaw);

        panel.innerHTML = `
            <div class="controls-panel-header collapsible-header" data-panel-key="controls" role="button" tabindex="0"><span>${tEngine('engine.chooseScenario', '🧭 Choose a Scenario')}</span>
                <button type="button" class="reset-btn" id="explorer-reset">${tEngine('engine.reset', '↺ Reset')}</button>
                <span class="panel-chevron" aria-hidden="true">⌄</span>
            </div>
            <p class="controls-panel-hint">${tEngine('engine.scenarioHint', 'Switch between scenarios to compare them side by side.')}</p>
            <div class="control-segmented control-segmented--stacked" id="explorer-scenario-group" role="group"></div>`;
        const group = document.getElementById('explorer-scenario-group');
        scenarios.forEach(s => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'segmented-btn' + (s.id === current.id ? ' active' : '');
            btn.textContent = tScenario(s).label;
            btn.addEventListener('click', () => { explorerState.scenarioId = s.id; draw(); });
            group.appendChild(btn);
        });
        const scenarioResetBtn = document.getElementById('explorer-reset');
        scenarioResetBtn.addEventListener('click', (e) => e.stopPropagation());
        scenarioResetBtn.addEventListener('click', () => { explorerState.scenarioId = scenarios[0].id; draw(); });
        if (typeof initPanelCollapse === 'function') initPanelCollapse(panel, panel.querySelector('.controls-panel-header'), 'controls', false);

        overlay.innerHTML = `<div class="explorer-scenario-card">
            <h3 class="explorer-scenario-title">${current.label}</h3>
            <p class="explorer-scenario-summary">${current.summary}</p>
            ${(current.sections || []).map(sec => `
                <div class="explorer-scenario-section">
                    <div class="explorer-scenario-heading">${sec.heading}</div>
                    <ul class="explorer-scenario-list">${sec.items.map(it => `<li>${it}</li>`).join('')}</ul>
                </div>`).join('')}
        </div>`;
        // An optional hands-on picture for a scenario (js/live-graph.js).
        if (typeof scenarioPicture === 'function') scenarioPicture(sim, current.id, overlay);
        if (typeof fitPager === 'function') fitPager(overlay.querySelector('.explorer-scenario-card'));
        explorerFade(overlay);

        const prevLabel = explorerState.__prevScenarioLabel;
        const changed = (prevLabel && prevLabel !== current.label)
            ? `<div class="reading-row whatchanged-row">🔄 <span>${tEngine('engine.whatChanged', 'What changed:')}</span> ${tEngine('engine.switchedFrom', 'switched from')} "${prevLabel}" ${tEngine('engine.to', 'to')} "${current.label}".</div>`
            : '';
        explorerState.__prevScenarioLabel = current.label;
        explorerReadings(changed + `<div class="reading-row insight-row">💡 ${current.insight || tEngine('engine.scenarioDefaultInsight', 'Compare this scenario against the others in the list — the syllabus expects you to weigh both sides, not just describe one.')}</div>`);
        if (typeof refreshChallenge === 'function') refreshChallenge(sim, { scenarioId: current.id, scenarioLabel: current.label });
    }
    draw();
}
