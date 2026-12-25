// ══════════════════════════════════════════════════════════════
// The controls panel under the graph can be folded away for a bigger graph:
// click its header. The choice is remembered in localStorage across labs and
// visits. (Home books, chapters and the lab's info cards are tabs, not
// collapsible panels — see js/one-screen.js.)
//
// The panel is rebuilt from scratch on every sim switch (and, for Data Labs,
// on every add/remove row), so its engine calls initPanelCollapse() again
// each time; it is idempotent, so listeners never stack.
// ══════════════════════════════════════════════════════════════

function loadPanelCollapsed(key, defaultCollapsed) {
    try {
        const v = localStorage.getItem('econsim-panel-' + key);
        if (v === null) return !!defaultCollapsed;
        return v === '1';
    } catch {
        return !!defaultCollapsed;
    }
}

function savePanelCollapsed(key, collapsed) {
    try { localStorage.setItem('econsim-panel-' + key, collapsed ? '1' : '0'); } catch { /* ignore (private browsing etc.) */ }
}

function setPanelCollapsed(panelEl, headerEl, key, collapsed) {
    panelEl.classList.toggle('collapsed', collapsed);
    if (headerEl) (headerEl._ariaTarget || headerEl).setAttribute('aria-expanded', String(!collapsed));
    savePanelCollapsed(key, collapsed);
}

// Wires `headerEl` up as the collapse/expand toggle for `panelEl`,
// applying whatever state was last saved under `key` (or
// `defaultCollapsed` on first visit). Safe to call repeatedly on a
// header that gets rebuilt (e.g. every time the controls panel
// re-renders) — re-applies the persisted state without adding a
// second click listener.
function initPanelCollapse(panelEl, headerEl, key, defaultCollapsed) {
    if (!panelEl || !headerEl) return;
    let collapsed = loadPanelCollapsed(key, defaultCollapsed);
    panelEl.classList.toggle('collapsed', collapsed);
    // A header that holds its own buttons (e.g. "Reset") must not itself be a
    // role=button — interactive controls cannot nest. The chevron becomes the
    // keyboard/screen-reader toggle instead; a mouse click anywhere still toggles.
    if (!headerEl._ariaTarget) {
        headerEl._ariaTarget = headerEl;
        if (headerEl.querySelector && headerEl.querySelector('button, a[href], input, select, textarea')) {
            const chev = headerEl.querySelector('.panel-chevron');
            headerEl.removeAttribute('role'); headerEl.removeAttribute('tabindex'); headerEl.removeAttribute('aria-expanded');
            if (chev) {
                chev.setAttribute('role', 'button'); chev.setAttribute('tabindex', '0');
                chev.setAttribute('aria-label', 'Expand or collapse this panel'); chev.removeAttribute('aria-hidden');
                headerEl._ariaTarget = chev;
            }
        }
    }
    headerEl._ariaTarget.setAttribute('aria-expanded', String(!collapsed));
    if (headerEl.dataset.collapseWired === '1') return;
    headerEl.dataset.collapseWired = '1';
    const toggle = () => {
        collapsed = !collapsed;
        setPanelCollapsed(panelEl, headerEl, key, collapsed);
    };
    headerEl.addEventListener('click', toggle);
    headerEl._ariaTarget.addEventListener('keydown', (e) => {
        if (e.target === headerEl._ariaTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(); }
    });
}
