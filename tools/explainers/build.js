// Builds explainers/<name>.html from tools/explainers/kit.js + sheets/<name>.js.
// Each page is one self-contained file (no network), opened from a sim's
// "Picture story" button. Run: node tools/explainers/build.js  (or --check)
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(__dirname, 'sheets');
const OUT = path.join(ROOT, 'explainers');
const TITLES = {
  'multiplier-rounds': 'The multiplier, round by round · EconSim Pro',
  'money-creation': 'How banks create money · EconSim Pro',
  'circular-flow': 'The circular flow of income · EconSim Pro',
  'national-income': 'Three ways to count GDP · EconSim Pro',
};
const CSS = `:root{color-scheme:light dark;--bg:light-dark(#faf7f0,#15171c);--ink:light-dark(#1f2328,#e8e6e1);--mute:light-dark(#5b6168,#a8adb4);--card:light-dark(#fff,#1f232a);--line:light-dark(#c9c2b2,#4a4f57);--acc:light-dark(#b4500f,#f0a35e)}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI","Noto Sans Devanagari",sans-serif}
header{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:baseline;padding:14px 18px;border-bottom:1px solid var(--line)}
h1{margin:0;font-size:clamp(22px,4vw,32px);line-height:1.1}header p{margin:0;color:var(--mute)}#back{margin-left:auto;color:var(--acc);font-weight:600}
main{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:18px;padding:16px 18px;max-width:1240px;margin:auto}
@media(max-width:820px){main{grid-template-columns:minmax(0,1fr)}}
svg{width:100%;height:auto;background:var(--card);border:1px solid var(--line);border-radius:14px}
.edge{fill:none;stroke:var(--line);stroke-width:3;color:var(--line)}.edge.on{stroke:var(--acc);color:var(--acc);stroke-width:5}.edge.dash{stroke-dasharray:6 6}
.disc{fill:var(--tint);stroke:var(--line);stroke-width:2}.node.active .disc{stroke:var(--acc);stroke-width:5}
@media(prefers-color-scheme:dark){.disc,.bar{fill-opacity:.25}}
.icon{font-size:24px}.lab{font-size:14px;font-weight:600;fill:var(--ink)}.amt{font-size:13px;fill:var(--ink);font-weight:700}.bar{fill:var(--tint);stroke:var(--line)}
#say{font-size:19px;font-weight:600;margin:0 0 4px}#sayhi{color:var(--mute);margin:0 0 14px}
.btns{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}button{font:inherit;min-height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
#next{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700}button:disabled{opacity:.5;cursor:default}button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
#ledger .row{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)}#ledger small{width:100%;color:var(--mute)}
#chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.chip{font-size:13px;padding:3px 8px;border-radius:999px;border:1px solid var(--line);color:var(--mute)}.chip.on{border-color:var(--acc);color:var(--ink)}
footer{padding:10px 18px 18px;color:var(--mute);font-size:13px;max-width:1240px;margin:auto}`;

function build(name) {
  const kit = fs.readFileSync(path.join(__dirname, 'kit.js'), 'utf8');
  const sheet = fs.readFileSync(path.join(SRC, name + '.js'), 'utf8');
  const title = TITLES[name];
  if (!title) throw new Error(`No page title for ${name} in tools/explainers/build.js`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<!-- Picture story for EconSim Pro. Original code: tools/explainers/ (kit.js + sheets/${name}.js). No third-party code or fonts. -->
<style>${CSS}</style>
</head>
<body>
<header><h1 id="title"></h1><p id="titlehi"></p><a id="back" href="../index.html">← Back to EconSim Pro</a></header>
<main>
<svg id="dia" role="img" aria-label="Step-by-step diagram"></svg>
<section aria-live="polite">
<p id="say"></p><p id="sayhi"></p>
<div class="btns"><button id="next" type="button"></button><button id="rest" type="button" hidden>Add up the rest</button><button id="play" type="button">Play all</button><button id="again" type="button">Start again</button><button id="opt" type="button" hidden></button></div>
<div id="ledger"></div><div id="chips"></div>
</section>
</main>
<footer><p class="econsim-credit">Picture story drawn for EconSim Pro · PP Creations. Press → for the next step.</p></footer>
<script>
${kit}
</script>
<script>
{
${sheet}
document.getElementById('title').textContent = VIEW.title;
document.getElementById('titlehi').textContent = VIEW.titleHi;
ExplainerKit.mount(SHEET);
}
</script>
</body>
</html>
`;
}
const check = process.argv.includes('--check');
let bad = 0;
for (const f of fs.readdirSync(SRC).filter(f => f.endsWith('.js'))) {
  const name = f.replace(/\.js$/, ''), file = path.join(OUT, name + '.html'), html = build(name);
  if (check) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) { console.error(`stale: explainers/${name}.html`); bad++; } }
  else { fs.writeFileSync(file, html); console.log(`built explainers/${name}.html`); }
}
if (bad) process.exit(1);
