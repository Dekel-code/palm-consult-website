// Runs at the end of the build: writes the finished HTML of every page into dist/, and the site map.
// Readers see the text before any script has loaded, and search engines and link previews get it too.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { PAGES, SITE, render } from '../build/render.js';

const template = await readFile('dist/index.html', 'utf8');
const TITLE = '<title>Palm Consult</title>';
const ROOT = '<div id="root"></div>';
if (!template.includes(TITLE) || !template.includes(ROOT)) throw new Error('index.html has changed: check the title and the root element.');

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const head = (path, { title, description }) =>
  [
    `<title>${title}</title>`,
    description && `<meta name="description" content="${attr(description)}" />`,
    `<link rel="canonical" href="${SITE}${path}" />`,
    `<meta property="og:title" content="${attr(title)}" />`,
    description && `<meta property="og:description" content="${attr(description)}" />`,
    `<meta property="og:url" content="${SITE}${path}" />`,
  ]
    .filter(Boolean)
    .join('\n    ');

for (const [path, page] of Object.entries(PAGES)) {
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(
    file,
    template
      .replace(TITLE, () => head(path, page))
      .replace(ROOT, () => `<div id="root" data-page="${path}">${render(path)}</div>`)
  );
}

const urls = Object.keys(PAGES).map((path) => `  <url><loc>${SITE}${path}</loc></url>`);
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
);
console.log(`Wrote ${urls.length} pages and the site map.`);
