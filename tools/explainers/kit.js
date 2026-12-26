// EconSim Pro picture-story kit: a step-by-step diagram page.
// Original code for EconSim Pro (PP Creations). No third-party code.
// A sheet supplies a model (pure functions) and a VIEW object; this file
// draws the diagram, the step text, the buttons and the running ledger.
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, kids) => {
    const n = tag.startsWith('svg:') ? document.createElementNS(NS, tag.slice(4)) : document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(c => c && n.appendChild(c));
    return n;
  };
  const W = 640, H = 560, CX = 320, CY = 280, R = 190, NR = 62;
  const rad = a => a * Math.PI / 180;
  const at = a => [CX + R * Math.cos(rad(a)), CY + R * Math.sin(rad(a))];

  function arrowPath(a0, a1) {
    // an arc on the ring from node a0 to node a1 (clockwise), trimmed at both nodes
    const gap = 21;
    const s = at(a0 + gap), e = at(a1 - gap);
    const sweep = ((a1 - a0) + 360) % 360 > 180 ? 1 : 0;
    return `M${s[0].toFixed(1)} ${s[1].toFixed(1)} A${R} ${R} 0 ${sweep} 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  }

  function wrapText(svgText, words, maxChars, x, lineH) {
    const lines = [];
    let cur = '';
    String(words).split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > maxChars) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; });
    if (cur.trim()) lines.push(cur.trim());
    lines.forEach((t, i) => svgText.appendChild(el('svg:tspan', { x, dy: i ? lineH : 0, text: t })));
    return lines.length;
  }

  // the ring diagram: nodes placed by angle, plus optional off-ring nodes
  function drawRing(svg, view, active, v) {
    svg.textContent = '';
    svg.appendChild(el('svg:defs', {}, [el('svg:marker', { id: 'ah', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, [el('svg:path', { d: 'M0 0 L10 5 L0 10 z', fill: 'currentColor' })])]));
    const ring = view.ring;
    ring.forEach((id, i) => {
      const a0 = view.nodes[id].angle, a1 = view.nodes[ring[(i + 1) % ring.length]].angle;
      const on = view.edgeOn ? view.edgeOn(id, ring[(i + 1) % ring.length], active, v) : false;
      svg.appendChild(el('svg:path', { d: arrowPath(a0, a1 < a0 ? a1 + 360 : a1), class: 'edge' + (on ? ' on' : ''), 'marker-end': 'url(#ah)' }));
    });
    (view.extraEdges || []).forEach(e => {
      const p = view.pos(e.from), q = view.pos(e.to);
      const on = e.on ? e.on(active, v) : false;
      if (e.hidden && e.hidden(v)) return;
      const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      svg.appendChild(el('svg:line', { x1: p[0] + ux * (NR + 4), y1: p[1] + uy * (NR + 4), x2: q[0] - ux * (NR + 8), y2: q[1] - uy * (NR + 8), class: 'edge' + (e.dashed ? ' dash' : '') + (on ? ' on' : ''), 'marker-end': 'url(#ah)' }));
    });
    Object.keys(view.nodes).forEach(id => {
      const n = view.nodes[id];
      if (n.hidden && n.hidden(v)) return;
      const [x, y] = view.pos(id);
      const g = el('svg:g', { class: 'node' + (id === active ? ' active' : ''), transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
      g.appendChild(el('svg:circle', { r: NR, class: 'disc', style: `--tint:${n.tint || 'var(--card)'}` }));
      g.appendChild(el('svg:text', { class: 'icon', y: -20, 'text-anchor': 'middle', text: n.icon || '' }));
      const t = el('svg:text', { class: 'lab', y: 6, 'text-anchor': 'middle' });
      wrapText(t, n.label, 13, 0, 15);
      g.appendChild(t);
      const amt = n.amount ? n.amount(v) : '';
      if (amt) g.appendChild(el('svg:text', { class: 'amt', y: 44, 'text-anchor': 'middle', text: amt }));
      svg.appendChild(g);
    });
    if (view.overlay) view.overlay(svg, el, v, active);
  }

  function mount(SHEET) {
    const V = SHEET.VIEW;
    let opt = V.options ? V.options.values[0] : null;
    let v = SHEET.fresh(opt), stepIx = -1, active = V.startNode, log = [];
    const $ = id => document.getElementById(id);
    const svg = $('dia');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    V.pos = V.pos || (id => (V.nodes[id].xy ? V.nodes[id].xy : at(V.nodes[id].angle)));

    function render() {
      if (V.draw) V.draw(svg, el, v, active); else drawRing(svg, V, active, v);
      const s = stepIx < 0 ? V.intro : V.say(log[log.length - 1], v);
      $('say').textContent = s.en;
      $('sayhi').textContent = s.hi || '';
      $('ledger').innerHTML = '';
      V.ledger(v).forEach(([k, val, note]) => $('ledger').appendChild(el('div', { class: 'row' }, [el('span', { text: k }), el('b', { text: val }), note ? el('small', { text: note }) : null])));
      $('chips').innerHTML = '';
      (V.chips ? V.chips(v) : []).forEach(c => $('chips').appendChild(el('span', { class: 'chip' + (c.on ? ' on' : ''), text: c.t })));
      const ended = V.ended(v);
      $('next').disabled = ended;
      $('rest').hidden = !V.canAddUp || !V.canAddUp(v) || ended;
      $('next').textContent = stepIx < 0 ? V.firstLabel : (ended ? 'Done' : 'Next step');
      if (V.options) $('opt').textContent = V.options.label(opt);
    }
    function apply(ev) {
      v = SHEET.EFFECT[ev](v);
      log.push(ev);
      active = V.nodeFor(ev, v);
      stepIx++;
      render();
    }
    $('next').addEventListener('click', () => apply(V.nextEvent(log[log.length - 1], v)));
    $('rest').addEventListener('click', () => apply('add up the rest'));
    let timer = null;
    const stop = () => { clearInterval(timer); timer = null; $('play').textContent = 'Play all'; };
    $('play').addEventListener('click', () => {
      if (timer) return stop();
      $('play').textContent = 'Pause';
      timer = setInterval(() => { if ($('next').disabled || (V.ended(v) || stepIx > 40)) stop(); else $('next').click(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 400 : 1400);
    });
    $('again').addEventListener('click', () => { stop(); v = SHEET.fresh(opt); log = []; stepIx = -1; active = V.startNode; render(); });
    if (V.options) {
      $('opt').hidden = false;
      $('opt').addEventListener('click', () => {
        stop(); const vals = V.options.values; opt = vals[(vals.indexOf(opt) + 1) % vals.length];
        v = SHEET.fresh(opt); log = []; stepIx = -1; active = V.startNode; render();
      });
    }
    document.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && !$('next').disabled) $('next').click(); });
    render();
  }
  window.ExplainerKit = { mount, el, at, W, H, CX, CY, R, NR };
})();
