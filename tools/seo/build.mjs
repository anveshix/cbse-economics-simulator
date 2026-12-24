// Landing pages + sitemap from the curriculum registry. Run: node tools/seo/build.mjs [--check]
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { clip, runCommitted, siteUrl, slug } from './lib.mjs';

const require = createRequire(import.meta.url);
const { CURRICULUM_NODES, partTitle } = require('../../js/curriculum-data.js');
const root = fileURLToPath(new URL('../..', import.meta.url));
const repo = 'cbse-economics-simulator';
const cfg = { repo, site: siteUrl(repo), siteName: 'EconSim Pro', credit: '© PP Developers © Paras Pranav', googleVerification: '' };

const home = { name: 'EconSim Pro', path: '' };
const hub = { name: 'Economics topics', path: 'learn/' };
const fit = (t, tail) => clip(t, 70 - tail.length) + tail;
const pathOf = (n) => `learn/${slug(n.id)}/`;
const pages = [];
const classes = ['XI', 'XII'];

pages.push({
  path: hub.path,
  title: 'CBSE Economics Class 11 & 12 Topics (2026-27) | EconSim Pro',
  description: 'All CBSE Economics (030) Class XI and XII topics for 2026-27 with learning objectives and free interactive simulations.',
  h1: 'CBSE Economics Class XI–XII: all topics (2026-27)',
  hi: 'अर्थशास्त्र के सभी विषय',
  crumbs: [home],
  open: { href: '', label: 'Open the simulator (सिम्युलेटर खोलें)' },
  sections: classes.map((c) => ({ heading: `Class ${c}`, items: [{ text: `Class ${c} Economics topics`, path: `learn/class-${c.toLowerCase()}/` }] })),
});

for (const c of classes) {
  const nodes = CURRICULUM_NODES.filter((n) => n.class === c);
  const units = [...new Set(nodes.map((n) => n.unit))];
  const classPage = { name: `Class ${c}`, path: `learn/class-${c.toLowerCase()}/` };
  pages.push({
    path: classPage.path,
    level: `Class ${c}`,
    title: `CBSE Class ${c === 'XI' ? '11' : '12'} Economics: Units & Topics | EconSim Pro`,
    description: `Unit-wise CBSE Class ${c} Economics topics for 2026-27, each with its learning objective and a free interactive simulator.`,
    h1: `CBSE Class ${c} Economics (2026-27)`,
    crumbs: [home, hub],
    open: { href: '', label: 'Open the simulator (सिम्युलेटर खोलें)' },
    sections: units.map((u) => {
      const list = nodes.filter((n) => n.unit === u);
      return {
        heading: `${partTitle(c, list[0].part)} · Unit ${u}: ${list[0].unitTitle}`,
        items: list.map((n) => ({ text: n.topic, path: pathOf(n) })),
      };
    }),
  });
  for (const n of nodes) {
    pages.push({
      path: pathOf(n),
      level: `Class ${c}`,
      name: n.topic,
      title: fit(n.topic, ` | Class ${c} Economics`),
      description: clip(`CBSE Class ${c} Economics: ${n.topic}. ${n.learningObjective}`),
      h1: n.topic,
      intro: n.learningObjective,
      crumbs: [home, hub, classPage],
      open: { href: '', label: 'Practise in the simulator (सिम्युलेटर में अभ्यास करें)' },
      sections: [
        { heading: 'What this topic covers (इस विषय में)', items: n.microContent.map((text) => ({ text })) },
        { heading: 'Syllabus place', text: `${partTitle(c, n.part)}, Unit ${n.unit}: ${n.unitTitle}` },
        {
          heading: 'Related topics (संबंधित विषय)',
          items: nodes.filter((m) => m.unit === n.unit && m !== n).map((m) => ({ text: m.topic, path: pathOf(m) })),
        },
      ].filter((s) => s.text || s.items.length),
    });
  }
}

runCommitted({
  root,
  cfg,
  pages,
  home: {
    file: 'index.html',
    page: {
      path: '',
      name: 'EconSim Pro',
      title: 'CBSE Economics Class 11 & 12 Simulator, Free | EconSim Pro',
      description: 'Free interactive CBSE Economics (030) simulator for Class XI and XII: demand and supply, national income, multiplier, statistics and Indian economy.',
    },
  },
});
