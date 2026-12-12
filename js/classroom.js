// ══════════════════════════════════════════════════════════════
// js/classroom.js — the teacher ↔ student loop with NO backend.
// Pure codec (no DOM). Two payloads travel as plain text:
//   • Assignment link  — index.html#a=<b64url(JSON)>   teacher → students
//   • Exit-ticket code — ES1.<b64url(JSON)>.<check>     student → teacher
// A ticket's check is a tamper-EVIDENT checksum (typo / casual-edit catch), NOT
// security: anyone can forge one. Never use it for high-stakes grades.
// Contains no economics: it moves control values and a quiz score, nothing more.
// ══════════════════════════════════════════════════════════════
const Classroom = (() => {
    const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    const MAX_NOTE = 140, MAX_NAME = 24, MAX_CTL = 24, MAX_LEN = 2000;

    function utf8(str) {
        const out = [];
        const s = unescape(encodeURIComponent(str));
        for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
        return out;
    }
    function fromUtf8(bytes) {
        let s = '';
        for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
        return decodeURIComponent(escape(s));
    }
    function b64enc(str) {
        const b = utf8(str); let o = '';
        for (let i = 0; i < b.length; i += 3) {
            const n = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0);
            o += B64[(n >> 18) & 63] + B64[(n >> 12) & 63];
            if (i + 1 < b.length) o += B64[(n >> 6) & 63];
            if (i + 2 < b.length) o += B64[n & 63];
        }
        return o;
    }
    function b64dec(s) {
        if (typeof s !== 'string' || s.length > MAX_LEN || /[^A-Za-z0-9_-]/.test(s) || s.length % 4 === 1) return null;
        const bytes = [];
        for (let i = 0; i < s.length; i += 4) {
            const v = [0, 1, 2, 3].map(k => (i + k < s.length ? B64.indexOf(s[i + k]) : 0));
            const n = (v[0] << 18) | (v[1] << 12) | (v[2] << 6) | v[3];
            bytes.push((n >> 16) & 255);
            if (i + 2 < s.length) bytes.push((n >> 8) & 255);
            if (i + 3 < s.length) bytes.push(n & 255);
        }
        try { return fromUtf8(bytes); } catch { return null; }
    }
    function fnv(str) {
        let h = 0x811c9dc5;
        const b = utf8(str);
        for (let i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; }
        return h.toString(36).padStart(7, '0');
    }
    // Strip C0 control characters and angle brackets (built from code points: a literal control-char regex trips no-control-regex).
    const BAD = new RegExp('[' + String.fromCharCode(0) + '-' + String.fromCharCode(31) + '<>]', 'g');
    const clean = (t, n) => String(t == null ? '' : t).replace(BAD, '').trim().slice(0, n);
    const parse = s => { try { const o = JSON.parse(s); return o && typeof o === 'object' ? o : null; } catch { return null; } };

    // ── assignment ──────────────────────────────────────────
    // opts: { simId, lang?, controls?: {id: number|string}, note? }
    function encodeAssignment(opts) {
        const a = { v: 1, s: clean(opts.simId, 64) };
        if (opts.lang === 'hi' || opts.lang === 'en') a.l = opts.lang;
        const c = {};
        Object.keys(opts.controls || {}).slice(0, MAX_CTL).forEach(k => {
            const v = opts.controls[k];
            if (typeof v === 'number' ? Number.isFinite(v) : typeof v === 'string') c[clean(k, 48)] = typeof v === 'string' ? clean(v, 48) : v;
        });
        if (Object.keys(c).length) a.c = c;
        const n = clean(opts.note, MAX_NOTE);
        if (n) a.n = n;
        return b64enc(JSON.stringify(a));
    }
    // → {simId, lang, controls, note} or null. Never throws; ignores unknown fields.
    function decodeAssignment(text) {
        const o = parse(b64dec(String(text || '').replace(/^#?a=/, '')));
        if (!o || o.v !== 1 || typeof o.s !== 'string' || !o.s) return null;
        const controls = {};
        if (o.c && typeof o.c === 'object') Object.keys(o.c).slice(0, MAX_CTL).forEach(k => {
            const v = o.c[k];
            if ((typeof v === 'number' && Number.isFinite(v)) || typeof v === 'string') controls[k] = v;
        });
        return { simId: clean(o.s, 64), lang: o.l === 'hi' || o.l === 'en' ? o.l : null, controls, note: clean(o.n, MAX_NOTE) };
    }

    // ── exit ticket ─────────────────────────────────────────
    // Topic ids of questions answered wrongly (one entry per wrong answer, max 10).
    const TOPIC = /^[A-Za-z0-9._-]{1,48}$/;
    const topics = a => (Array.isArray(a) ? a : []).filter(x => typeof x === 'string' && TOPIC.test(x)).slice(0, 10);
    // t: { simId, name, score, total, day? (YYYYMMDD), lang?, missed?: [topicId] }
    function encodeTicket(t) {
        const total = Math.max(0, Math.floor(t.total)), score = Math.min(total, Math.max(0, Math.floor(t.score)));
        const o = { s: clean(t.simId, 64), n: clean(t.name, MAX_NAME), k: score, t: total, d: t.day || 0, l: t.lang === 'hi' ? 'hi' : 'en' };
        const w = topics(t.missed); if (w.length) o.w = w;
        const body = b64enc(JSON.stringify(o));
        return `ES1.${body}.${fnv('ES1.' + body)}`;
    }
    // → {ok:true, simId, name, score, total, day, lang} | {ok:false, reason}
    function decodeTicket(code) {
        const m = /^ES1\.([A-Za-z0-9_-]+)\.([0-9a-z]{7})$/.exec(String(code || '').trim());
        if (!m) return { ok: false, reason: 'format' };
        if (fnv('ES1.' + m[1]) !== m[2]) return { ok: false, reason: 'checksum' };
        const o = parse(b64dec(m[1]));
        if (!o || typeof o.s !== 'string' || !Number.isInteger(o.k) || !Number.isInteger(o.t) || o.k < 0 || o.t < 1 || o.k > o.t || (o.w && o.w.length > o.t - o.k)) return { ok: false, reason: 'content' };
        return { ok: true, simId: clean(o.s, 64), name: clean(o.n, MAX_NAME), score: o.k, total: o.t, day: Number(o.d) || 0, lang: o.l === 'hi' ? 'hi' : 'en', missed: topics(o.w) };
    }
    // Teacher side: pasted text → {rows, bad, duplicates, bySim}. Identical codes count once.
    function summarise(text) {
        const seen = new Set(), rows = []; let bad = 0, duplicates = 0;
        String(text || '').split(/\s+/).filter(Boolean).forEach(tok => {
            if (seen.has(tok)) { duplicates++; return; }
            seen.add(tok);
            const r = decodeTicket(tok);
            if (r.ok) rows.push(r); else bad++;
        });
        const bySim = {};
        rows.forEach(r => {
            const b = bySim[r.simId] || (bySim[r.simId] = { n: 0, score: 0, total: 0 });
            b.n++; b.score += r.score; b.total += r.total;
        });
        // Per topic: how many students missed it at least once, and how many wrong answers in all.
        const byTopic = {};
        rows.forEach(r => {
            const mine = {};
            r.missed.forEach(id => { mine[id] = (mine[id] || 0) + 1; });
            Object.keys(mine).forEach(id => {
                const b = byTopic[id] || (byTopic[id] = { students: 0, wrong: 0 });
                b.students++; b.wrong += mine[id];
            });
        });
        Object.keys(bySim).forEach(k => { bySim[k].pct = Math.round(100 * bySim[k].score / bySim[k].total); });
        return { rows, bad, duplicates, bySim, byTopic };
    }
    // CSV cell safe against spreadsheet formula injection (same rule as the Data Lab export).
    function csvCell(v) {
        let s = String(v);
        if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }
    function toCSV(rows) {
        return ['name,sim,score,total,percent,day,missed_topics'].concat(rows.map(r =>
            [r.name, r.simId, r.score, r.total, Math.round(100 * r.score / r.total), r.day, (r.missed || []).join(' ')].map(csvCell).join(','))).join('\n');
    }
    return { encodeAssignment, decodeAssignment, encodeTicket, decodeTicket, summarise, toCSV, csvCell };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Classroom;
