// Writes the finished site to docs/. Photos and clips already live in docs/media.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { pages, render } from './src/pages.mjs';
import { NAV } from './src/content.mjs';
mkdirSync('docs/fonts', { recursive: true });
for (const p of pages) { const dir = p.path && p.path !== '404' ? `docs/${p.path}` : 'docs/'; mkdirSync(dir, { recursive: true }); let html = render(p); if (p.path === '404') html = html.replace(/(href|src)="\.\//g, '$1="/latch-and-lintel-site/').replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n'); writeFileSync(dir + (p.path === '404' ? '404.html' : 'index.html'), html); }
for (const f of ['site.css', 'site.js', 'walk.js', 'estimate.js']) cpSync(`src/${f}`, `docs/${f}`);
cpSync('src/fonts', 'docs/fonts', { recursive: true });
console.log(pages.length, 'pages written');
