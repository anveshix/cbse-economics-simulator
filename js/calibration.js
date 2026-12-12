// js/calibration.js — confidence bets for PREDICT. Pure (storage is injected), no economics:
// it only records "how sure were you" next to "were you right", on the student's own device.
// The aim is calibration: a confident wrong answer is the most teachable moment, and a lucky
// guess should not be mistaken for understanding.
const Calibration = (() => {
    const KEY = 'econsim-calibration', MAX = 200;
    const LEVELS = [1, 2, 3]; // 1 = guessing, 2 = fairly sure, 3 = sure
    const store = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };
    function load(st) {
        try { const a = JSON.parse((st || store()).getItem(KEY)); return Array.isArray(a) ? a.filter(r => r && LEVELS.includes(r.c) && typeof r.ok === 'boolean') : []; } catch { return []; }
    }
    function record(simId, level, correct, st) {
        st = st || store(); if (!st || !LEVELS.includes(level)) return false;
        const a = load(st); a.push({ s: String(simId).slice(0, 64), c: level, ok: !!correct });
        try { st.setItem(KEY, JSON.stringify(a.slice(-MAX))); return true; } catch { return false; }
    }
    // → { 1: {n, right}, 2: {...}, 3: {...} }
    function stats(st) {
        const out = { 1: { n: 0, right: 0 }, 2: { n: 0, right: 0 }, 3: { n: 0, right: 0 } };
        load(st).forEach(r => { out[r.c].n++; if (r.ok) out[r.c].right++; });
        return out;
    }
    // Which message applies: 'sureWrong' | 'sureRight' | 'guessRight' | 'guessWrong' | null
    function feedbackKind(level, correct) {
        if (level === 3) return correct ? 'sureRight' : 'sureWrong';
        if (level === 1) return correct ? 'guessRight' : 'guessWrong';
        return null;
    }
    return { record, stats, feedbackKind, load, LEVELS, KEY };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Calibration;
