// Run once from the project folder: node fix-paths.mjs
import { readFileSync, writeFileSync } from 'node:fs';

function edit(file, change) {
  const before = readFileSync(file, 'utf8');
  const after = change(before);
  if (after !== before) writeFileSync(file, after);
  console.log(after === before ? 'no change:' : 'updated:  ', file);
}

// 1. Tell Astro where the site lives
edit('astro.config.mjs', (s) => /\bbase:/.test(s) ? s : s.replace(
  'defineConfig({',
  "defineConfig({\n  site: 'https://javiermahana.github.io',\n  base: '/completogames-web',"
));

// 2. Put that base in front of files from public/
const base = "import.meta.env.BASE_URL.replace(/\\/$/, '')";
for (const file of ['src/layouts/Layout.astro', 'src/components/Nav.astro', 'src/components/Home.astro']) {
  edit(file, (s) => s
    .replace(/\b(src|href)="(\/(?!\/)[^"]*)"/g, (_, attr, path) => `${attr}={${base} + '${path}'}`)
    .replace('src={person.photo}', `src={${base} + person.photo}`));
}
