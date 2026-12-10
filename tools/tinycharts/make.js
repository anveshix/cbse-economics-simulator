#!/usr/bin/env node
// Builds the hand-drawn explainer sheets in explainers/ from the sources in
// tools/tinycharts/sheets/, with a local checkout of the fan-made tinycharts
// generator (https://github.com/tunglt1810/tinycharts, PolyForm Noncommercial
// 1.0.0). Development-only, like the Python oracle: the app and
// `npm run verify` never need Bun, tinycharts or this script. The built
// pages are committed.
//
//   TINYCHARTS_DIR=/path/to/tinycharts node tools/tinycharts/make.js [name ...]
//
// For each sheet it does what tinycharts' make.mjs does, in three steps:
//   1. rules: runs <name>.check.mjs with Bun (every rule must hold) and keeps
//      the result in <name>.json;
//   2. build: build.mjs --logic into explainers/<name>.html, then adds the
//      licence notice, the page title and the way back to the app;
//   3. audit: opens the page in Chromium (Playwright) with #audit=all, reads
//      the text-overlap audit, checks every state has a mark, plays the whole
//      story, and fails on any page error or any request that leaves the file
//      (the page must work offline). With --png DIR it saves a picture of
//      every state.
// make.mjs's own audit leans on Chrome's virtual time; on slow machines it
// can run for many minutes, so this audit runs in real time instead.
//
// Env: TINYCHARTS_DIR (default /tmp/tinycharts), BUN (default "bun"),
//      CHROME (a Chromium binary for Playwright, optional).
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(__dirname, 'sheets');
const OUT = path.join(ROOT, 'explainers');
const TC = path.resolve(process.env.TINYCHARTS_DIR || '/tmp/tinycharts');
const SKILL = path.join(TC, 'tinycharts');
const WORK = path.join(SKILL, 'econsim');
const BUN = process.env.BUN || 'bun';

// The page title for each sheet; every sheet in sheets/ needs one.
const TITLES = {
    'multiplier-rounds': 'The multiplier, round by round',
    'money-creation': 'Money creation, deposit by deposit',
    'circular-flow': 'The circular flow, round and round',
    'national-income': 'National income, counted three ways',
};

const NOTICE = `<!--
  Built by tools/tinycharts/make.js from tools/tinycharts/sheets/ (EconSim Pro).
  Drawn with the fan-made tinycharts generator, https://github.com/tunglt1810/tinycharts,
  used under the PolyForm Noncommercial License 1.0.0,
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810)
  The page includes, from that generator: statechart-art (MIT, Kevin T. Ngo),
  pele (MIT, kepano), and the fonts Young Serif, Gaegu and DM Sans (SIL Open
  Font License 1.1). The tinycharts design and name belong to April Zhu; no
  rights to them are given. Licence texts: explainers/LICENSES/ and
  THIRD_PARTY_NOTICES.md.
-->`;
const CREDIT = '<p class="econsim-credit" style="margin-top:auto;padding-top:12px;font-size:11px;line-height:1.4;color:#8a8073">' +
    'Drawn with the fan-made <a href="https://github.com/tunglt1810/tinycharts" style="color:inherit">tinycharts</a> generator ' +
    '(<a href="https://polyformproject.org/licenses/noncommercial/1.0.0" style="color:inherit">PolyForm Noncommercial 1.0.0</a>). ' +
    'Required Notice: Copyright 2026 TLT. Free and non-commercial, for learning.</p>';

function fail(msg) { console.error(`tinycharts: ${msg}`); process.exit(1); }

function run(cmd, args, opts = {}) {
    const r = spawnSync(cmd, args, { encoding: 'utf8', ...opts });
    if (r.error) fail(`${cmd} could not start (${r.error.message}). Is it installed and on PATH?`);
    return r;
}

function replaceOnce(html, from, to, name) {
    const at = html.indexOf(from);
    if (at < 0 || html.indexOf(from, at + 1) >= 0) fail(`${name}: expected exactly one "${from}" in the built page`);
    return html.slice(0, at) + to + html.slice(at + from.length);
}

// the leaf states of a sheet's .mmd that must each carry a data-state mark
function leafStates(mmd) {
    const choice = new Set([...mmd.matchAll(/^\s*state\s+([\w.-]+)\s+<<choice>>/gm)].map(m => m[1]));
    const ids = new Set();
    for (const m of mmd.matchAll(/^\s*([\w.-]+|\[\*\])\s*-->\s*([\w.-]+|\[\*\])/gm)) for (const id of [m[1], m[2]]) if (id !== '[*]') ids.add(id);
    return [...ids].filter(id => !choice.has(id));
}

function rules(name) {
    fs.mkdirSync(WORK, { recursive: true });
    for (const ext of ['.mmd', '.js', '.check.mjs']) {
        const f = path.join(SRC, name + ext);
        if (!fs.existsSync(f)) fail(`${name}: missing ${path.relative(ROOT, f)}`);
        fs.copyFileSync(f, path.join(WORK, name + ext));
    }
    const r = run(BUN, [path.join(WORK, name + '.check.mjs')], { cwd: TC });
    if (r.status !== 0) fail(`${name}: rule check failed:\n${(r.stderr || r.stdout).trim()}`);
    const json = path.join(WORK, name + '.json');
    const res = JSON.parse(fs.readFileSync(json, 'utf8'));
    fs.copyFileSync(json, path.join(SRC, name + '.json'));
    if (!/All \d+ rules hold\./.test(res.checked)) {
        for (const x of res.rules.filter(x => !/^(Holds|Take away)/.test(x.path))) console.error(`  rule "${x.rule}": ${x.path}`);
        fail(`${name}: ${res.checked}`);
    }
    console.log(`${name}: ${res.checked}`);
    for (const x of res.rules) console.log(`  - ${x.rule}: ${x.path.length > 110 ? x.path.slice(0, 107) + '...' : x.path}`);
}

function build(name) {
    const out = path.join(OUT, name + '.html');
    const r = run(BUN, [path.join(SKILL, 'build', 'build.mjs'), path.join(WORK, name + '.js'), '-o', out, '--logic'], { cwd: TC });
    if (r.status !== 0) fail(`${name}: build failed:\n${(r.stderr || r.stdout).trim()}`);
    let html = fs.readFileSync(out, 'utf8');
    html = replaceOnce(html, '<!doctype html>', `<!doctype html>\n${NOTICE}`, name);
    html = replaceOnce(html, `<title>${name}</title>`, `<title>${TITLES[name]} · EconSim Pro</title>`, name);
    // the shell sets the tab title and the header from META's name
    html = replaceOnce(html, `{"key":${JSON.stringify(name)},"name":${JSON.stringify(name)}}`, `{"key":${JSON.stringify(name)},"name":${JSON.stringify(TITLES[name])}}`, name);
    html = replaceOnce(html, '<a id="back" href="index.html">&larr; All charts</a>', '<a id="back" href="../index.html">&larr; EconSim Pro</a>', name);
    html = replaceOnce(html, '<pre id="error" hidden></pre>', `<pre id="error" hidden></pre>\n  ${CREDIT}`, name);
    fs.writeFileSync(out, html);
    console.log(`${name}: built ${path.relative(ROOT, out)} (${Math.round(html.length / 1024)} KB)`);
    return out;
}

// The licence texts travel with the pages: PolyForm's terms (with the
// Required Notice) and the fonts' SIL Open Font License texts.
function licences() {
    const dir = path.join(OUT, 'LICENSES');
    fs.mkdirSync(dir, { recursive: true });
    const poly = fs.readFileSync(path.join(TC, 'LICENSE'), 'utf8');
    if (!poly.includes('PolyForm Noncommercial License 1.0.0')) fail('the tinycharts LICENSE is no longer PolyForm Noncommercial 1.0.0; check the new terms before building');
    fs.writeFileSync(path.join(dir, 'tinycharts-PolyForm-Noncommercial-1.0.0.txt'),
        'The explainer pages in explainers/ are drawn with the fan-made tinycharts generator,\n' +
        'https://github.com/tunglt1810/tinycharts, used under the licence below.\n\n' +
        'Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810)\n\n' + poly);
    for (const f of fs.readdirSync(path.join(SKILL, 'fonts')).filter(f => /^OFL-.*\.txt$/.test(f))) fs.copyFileSync(path.join(SKILL, 'fonts', f), path.join(dir, f));
}

async function audit(name, file, pngDir) {
    const { chromium } = require('playwright');
    const opts = process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-gpu', '--no-zygote', '--disable-dev-shm-usage'] } : {};
    const browser = await chromium.launch(opts);
    const problems = [];
    try {
        const page = await browser.newPage({ viewport: { width: 1500, height: 1000 } });
        page.on('pageerror', e => problems.push(`page error: ${e.message}`));
        page.on('console', m => { if (m.type() === 'error') problems.push(`console error: ${m.text()}`); });
        page.on('request', q => { if (!/^(file|data|blob|about):/.test(q.url())) problems.push(`request leaves the page: ${q.url()}`); });
        const url = pathToFileURL(file).href;
        await page.goto(`${url}#sheet=${encodeURIComponent(name)}&audit=all`);
        await page.waitForSelector('pre#audit', { state: 'attached', timeout: 60000 });
        const lines = (await page.textContent('pre#audit')).split('\n').filter(Boolean);
        problems.push(...lines.map(l => `audit: ${l}`));
        const marked = new Set(await page.$$eval('[data-state]', els => els.map(e => e.dataset.state)));
        for (const id of leafStates(fs.readFileSync(path.join(SRC, name + '.mmd'), 'utf8'))) if (!marked.has(id)) problems.push(`no mark for state "${id}"`);
        // Play all: every move of the story, in real time
        await page.waitForFunction(() => document.body.dataset.played || document.body.dataset.error, null, { timeout: 300000 });
        if (await page.evaluate(() => document.body.dataset.error)) problems.push(`error: ${await page.textContent('#error')}`);
        if (pngDir) {
            fs.mkdirSync(pngDir, { recursive: true });
            const story = await page.evaluate(() => [...new Set([...document.querySelectorAll('[data-state]')].map(e => e.dataset.state))]);
            for (const id of story) {
                // a new hash alone does not reload the page, so leave it first
                await page.goto('about:blank');
                await page.setViewportSize({ width: 1400, height: 1400 });
                await page.goto(`${url}#sheet=${encodeURIComponent(name)}&state=${encodeURIComponent(id)}&bare=1`);
                await page.waitForFunction(() => document.body.dataset.ready || document.body.dataset.error, null, { timeout: 60000 });
                await page.screenshot({ path: path.join(pngDir, `${name}-${id}.png`) });
            }
            console.log(`${name}: pictures in ${pngDir}`);
        }
    } finally {
        await browser.close();
    }
    return problems;
}

async function main() {
    const args = process.argv.slice(2);
    let pngDir = null;
    const pi = args.indexOf('--png');
    if (pi >= 0) { pngDir = path.resolve(args[pi + 1] || fail('--png needs a folder')); args.splice(pi, 2); }
    if (!fs.existsSync(path.join(SKILL, 'build', 'build.mjs'))) fail(`no tinycharts checkout at ${TC}. Clone https://github.com/tunglt1810/tinycharts and set TINYCHARTS_DIR.`);
    const names = args.length ? args : fs.readdirSync(SRC).filter(f => f.endsWith('.check.mjs')).map(f => f.replace(/\.check\.mjs$/, ''));
    let bad = 0;
    licences();
    for (const name of names) {
        if (!TITLES[name]) fail(`${name}: add a page title to TITLES in tools/tinycharts/make.js`);
        rules(name);
        const file = build(name);
        const problems = await audit(name, file, pngDir);
        for (const p of problems) console.log(`${name}: ${p}`);
        if (problems.length) bad++; else console.log(`${name}: audit ok (every state marked, no overlaps, story plays, no network)`);
    }
    if (bad) fail(`${bad} sheet(s) with problems`);
    console.log('ok');
}

main().catch(e => fail(e.stack || e.message));
