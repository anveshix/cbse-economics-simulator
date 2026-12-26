// ══════════════════════════════════════════════════════════════
// Fit pager (पन्ना पलटें) — the app has no scrollbars: a panel whose content
// is taller than its box is split into pages, turned like a book.
//
//   fitPager(el)          watch a fixed-height element and page it if needed
//   fitPager(el, old)     the same, for a panel rebuilt from scratch: keep the
//                         page its predecessor `old` was open at
//   fitPagerReset(el)     back to page 1 (new lab, new topic, new tab)
//   fitPagerShow(el, child)  turn to the page that holds `child`
//
// How: the element keeps its real DOM and stays a scroll container
// (overflow: hidden), so focus(), Ctrl+F and scrollIntoView() still work —
// the pager just snaps to the page that contains the target. Breaks are
// MEASURED: a page never ends in the middle of a text line, a button, a
// slider row or a small card. Content that fits is left completely alone.
// ══════════════════════════════════════════════════════════════
/* exported fitPager, fitPagerReset, fitPagerShow, fitPagerRefreshAll, fitPagerBreaks */

const FIT_PAGERS = new Map();

// Never split (when they fit on a page at all).
const FIT_ATOMS = 'button, input, select, textarea, img, svg, canvas, summary, .js-plotly-plot';
// Kept whole when they fit on a page, unless that would leave this page mostly
// empty; then split between lines.
const FIT_KEEP = 'p, tr, td, li, h2, h3, h4, article, .control-row, .sim-card, .life-card, .explorer-card, .gl-scenario-btn, .gl-var-group, '
    + '.reading-row, .formula-line, .exam-bridge-step, .exam-bridge-trap, .story-launcher, .predict-card, .gl-predict-gate, .datalab-toolbar, '
    + '.life-decision, .life-stats, .life-predict, .life-news, .life-nudge, .life-actions, .book-obj, .book-chips, .book-pager, .badge-tile, .cw-controls, .cw-meaning, .cw-quiz';

// Pure page-breaking: boxes are {top, bottom, keep} in content coordinates.
// Returns the start offset of every page. Exported for tools/test-one-screen.js.
function fitPagerBreaks(boxes, contentEnd, avail) {
    const starts = [0];
    if (!(avail > 0) || contentEnd <= avail) return starts;
    const cut = (y0, list) => {
        let y = y0 + avail, moved = true;
        while (moved) {
            moved = false;
            for (const b of list) {
                if (b.top > y0 + 1 && b.top < y - 1 && b.bottom > y + 1) { y = b.top; moved = true; }
            }
        }
        return y;
    };
    const atoms = boxes.filter(b => !b.keep);
    const whole = boxes.filter(b => b.bottom - b.top <= avail);
    for (let guard = 0; guard < 400; guard++) {
        const y0 = starts[starts.length - 1];
        if (contentEnd <= y0 + avail + 1) break;
        let y = cut(y0, whole);
        if (y - y0 < avail * 0.42) y = cut(y0, atoms);
        if (y - y0 < 24) y = y0 + avail; // one unbreakable thing taller than the page
        starts.push(y);
    }
    return starts;
}

function fitPagerLang(en, hi) { return typeof currentLang !== 'undefined' && currentLang === 'hi' ? hi : en; }

function fitPagerBoxes(el, bar) {
    const base = el.getBoundingClientRect().top + el.clientTop - el.scrollTop;
    const boxes = [];
    // Part of a drawing or a button within el (el itself may sit in a former chart).
    const inside = n => { const h = n.closest('svg, button, .js-plotly-plot'); return !!h && h !== el && el.contains(h); };
    const push = (r, keep, extra) => { if (r.height > 0 && r.width > 0) boxes.push({ top: r.top - base, bottom: r.bottom - base + (extra || 0), keep }); };
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
            if (n === bar || (n.classList && n.classList.contains('fit-end'))) return NodeFilter.FILTER_REJECT;
            if (n.nodeType === 3) return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            if (n.parentElement && inside(n.parentElement)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });
    const range = document.createRange();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (n.nodeType === 3) {
            if (inside(n.parentElement)) continue;
            range.selectNodeContents(n);
            for (const r of range.getClientRects()) push(r, false);
        } else if (n.matches(FIT_ATOMS)) push(n.getBoundingClientRect(), false);
        // A heading is kept with the first line under it.
        else if (n.matches(FIT_KEEP)) push(n.getBoundingClientRect(), true, /^H[234]$/.test(n.tagName) || n.closest('thead') ? 30 : 0);
    }
    return boxes;
}

function fitPagerSet(st, i) {
    const { el, bar } = st;
    st.page = Math.max(0, Math.min(st.starts.length - 1, i));
    const y = st.starts[st.page];
    const end = st.page + 1 < st.starts.length ? st.starts[st.page + 1] : y + st.avail;
    el.scrollTop = y;
    el.scrollLeft = 0;
    st.expect = el.scrollTop;
    bar.style.top = `${st.expect + st.avail}px`;
    bar.style.setProperty('--fit-mask', `${Math.max(0, y + st.avail - end)}px`);
    st.label.textContent = `${st.page + 1} / ${st.starts.length}`;
    // aria-disabled (not disabled) keeps keyboard focus on the button at the ends.
    st.prev.setAttribute('aria-disabled', String(st.page === 0));
    st.next.setAttribute('aria-disabled', String(st.page === st.starts.length - 1));
}

function fitPagerMakeBar(st) {
    const bar = document.createElement('div');
    bar.className = 'fit-bar';
    bar.setAttribute('role', 'group');
    const mk = (cls, step) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'fit-btn ' + cls;
        b.addEventListener('click', e => { e.stopPropagation(); fitPagerSet(st, st.page + step); });
        return b;
    };
    st.prev = mk('fit-prev', -1); st.next = mk('fit-next', 1);
    st.label = document.createElement('span');
    st.label.className = 'fit-count'; st.label.setAttribute('aria-live', 'polite');
    bar.append(st.prev, st.label, st.next);
    bar.addEventListener('click', e => e.stopPropagation());
    st.end = document.createElement('i');
    st.end.className = 'fit-end'; st.end.setAttribute('aria-hidden', 'true');
    return bar;
}

function fitPagerUpdate(st) {
    st.raf = 0;
    const { el } = st;
    if (!el.isConnected) { st.mo.disconnect(); st.ro.disconnect(); FIT_PAGERS.delete(el); return; }
    if (!el.clientHeight || !el.getClientRects().length) return; // hidden: the ResizeObserver calls back when shown
    st.mo.disconnect();
    const focusIn = st.bar && st.bar.contains(document.activeElement) ? document.activeElement : null;
    if (st.bar) { st.bar.remove(); st.end.remove(); }
    el.classList.remove('fit-on');
    if (el.scrollHeight <= el.clientHeight + 2) {
        st.starts = [0]; st.page = 0; st.expect = 0;
        if (el.scrollTop) el.scrollTop = 0;
    } else {
        if (!st.bar) st.bar = fitPagerMakeBar(st);
        el.classList.add('fit-on');
        const prevText = fitPagerLang('Previous', 'पिछला'), nextText = fitPagerLang('Next', 'अगला');
        st.prev.innerHTML = `<span aria-hidden="true">◀</span> ${prevText}`; st.next.innerHTML = `${nextText} <span aria-hidden="true">▶</span>`;
        st.bar.setAttribute('aria-label', fitPagerLang('Pages of this panel (पन्ने)', 'इस पैनल के पन्ने'));
        el.append(st.bar);
        st.bar.style.top = '0px';
        st.avail = el.clientHeight - st.bar.offsetHeight;
        const boxes = fitPagerBoxes(el, st.bar);
        const contentEnd = boxes.reduce((m, b) => Math.max(m, b.bottom), 0);
        st.starts = fitPagerBreaks(boxes, contentEnd, st.avail);
        st.end.style.top = `${st.starts[st.starts.length - 1] + el.clientHeight - 1}px`;
        el.append(st.end);
        fitPagerSet(st, st.page);
        if (focusIn) focusIn.focus({ preventScroll: true });
    }
    st.mo.takeRecords();
    st.mo.observe(el, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden', 'open'] });
}

function fitPagerQueue(st) { if (!st.raf) st.raf = requestAnimationFrame(() => fitPagerUpdate(st)); }

function fitPager(el, old) {
    if (!el || FIT_PAGERS.has(el) || typeof ResizeObserver === 'undefined') return;
    const was = old && FIT_PAGERS.get(old);
    const st = { el, page: was ? was.page : 0, starts: [0], avail: 0, expect: 0, raf: 0, bar: null, wheelAt: 0 };
    FIT_PAGERS.set(el, st);
    el.classList.add('fit-paged');
    st.mo = new MutationObserver(() => fitPagerQueue(st));
    st.ro = new ResizeObserver(() => fitPagerQueue(st));
    st.ro.observe(el);

    // Something else scrolled us (keyboard focus, find-in-page, a script):
    // snap to the page that now holds the middle of the view.
    el.addEventListener('scroll', () => {
        if (st.starts.length < 2 || Math.abs(el.scrollTop - st.expect) < 2) return;
        fitPagerSet(st, fitPagerPageAt(st, el.scrollTop + st.avail / 2));
    });
    el.addEventListener('focusin', e => { if (st.starts.length > 1 && !(st.bar && st.bar.contains(e.target))) fitPagerShow(el, e.target); });

    el.addEventListener('wheel', e => {
        if (st.starts.length < 2 || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
        e.preventDefault();
        if (Date.now() - st.wheelAt < 380) return;
        st.wheelAt = Date.now();
        fitPagerSet(st, st.page + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });
    let touch = null;
    el.addEventListener('touchstart', e => {
        const t = e.touches[0];
        touch = e.touches.length === 1 && !e.target.closest('input, .gl-handle, .lg-handle, .gl-chip-track, .js-plotly-plot') ? { x: t.clientX, y: t.clientY } : null;
    }, { passive: true });
    el.addEventListener('touchend', e => {
        if (!touch || st.starts.length < 2) return;
        const t = e.changedTouches[0], dy = t.clientY - touch.y, dx = t.clientX - touch.x;
        touch = null;
        if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx) * 1.3) fitPagerSet(st, st.page + (dy < 0 ? 1 : -1));
    }, { passive: true });
    el.addEventListener('keydown', e => {
        if (st.starts.length < 2 || (e.key !== 'PageDown' && e.key !== 'PageUp')) return;
        e.preventDefault(); e.stopPropagation();
        fitPagerSet(st, st.page + (e.key === 'PageDown' ? 1 : -1));
    });
    // Boxes measured in the middle of an animation are not where they end up.
    ['animationend', 'transitionend'].forEach(ev => el.addEventListener(ev, e => { if (e.target !== el) fitPagerQueue(st); }));
    fitPagerUpdate(st);
}

function fitPagerPageAt(st, y) {
    let p = 0;
    st.starts.forEach((s, i) => { if (s <= y + 1) p = i; });
    return p;
}

function fitPagerShow(el, child) {
    const st = FIT_PAGERS.get(el);
    if (!st || !child) return;
    // Content added a moment ago has not been measured yet: do it now.
    if (st.mo.takeRecords().length || st.raf || st.starts.length < 2) { cancelAnimationFrame(st.raf); fitPagerUpdate(st); }
    if (st.starts.length < 2) return;
    // Measured a little below its top edge: a button that lifts a pixel or two when
    // pressed must not count as part of the page before.
    const r = child.getBoundingClientRect();
    const y = r.top + Math.min(r.height / 2, 12) - el.getBoundingClientRect().top - el.clientTop + el.scrollTop;
    fitPagerSet(st, fitPagerPageAt(st, y));
}

function fitPagerReset(el) {
    const st = FIT_PAGERS.get(el);
    if (!st) return;
    st.page = 0;
    fitPagerQueue(st);
}

function fitPagerRefreshAll() { FIT_PAGERS.forEach(fitPagerQueue); }

if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('load', fitPagerRefreshAll);
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) document.fonts.ready.then(fitPagerRefreshAll);
}
