// Builds the site: node _src/build.mjs   (run from anywhere)
// The texts are in pages.mjs; the generated .html files are what GitHub Pages serves.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, letters, legalComplete } from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://tdrns.com';
const nav = [['/games/', 'Games'], ['/apps/', 'Apps'], ['/solutions/', 'Solutions'], ['/news/', 'News'], ['/about/', 'About'], ['/contact/', 'Contact']];
const links = p => nav.map(([h, t]) => `<a href="${h}"${h === p.path ? ' aria-current="page"' : ''}>${t}</a>`).join('');
const logo = `<svg viewBox="253 826 1425 222" aria-hidden="true">${letters.map(l => `<path d="${l.d}"/>`).join('')}</svg>`;

const layout = p => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site}${p.path}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="TDRNS Studio">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${site}${p.path}">
<meta property="og:image" content="${site}/assets/share.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14171c">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top band">
<a class="logo" href="/" aria-label="TDRNS Studio, home">${logo}</a>
<nav aria-label="Main">${links(p)}</nav>
</header>
<main id="main">
${p.body.trim()}
</main>
<footer class="band">
<div class="foot">
<div><a class="logo" href="/" aria-label="TDRNS Studio, home">${logo}</a><p>Think. Design. Refine. Navigate. Ship.</p></div>
<nav aria-label="Studio"><h2>Studio</h2>${links(p)}</nav>
<nav aria-label="Legal"><h2>Legal</h2><a href="/legal/">Overview</a><a href="/impressum/">Impressum</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms of use</a></nav>
<nav aria-label="Follow"><h2>Follow</h2><a href="https://www.instagram.com/tdrns_studio/" rel="me noopener">Instagram</a><a href="https://www.tiktok.com/@tdrns.com" rel="me noopener">TikTok</a><a href="mailto:hello@tdrns.com">hello@tdrns.com</a></nav>
</div>
<p class="copy">© 2026 TDRNS Studio</p>
</footer>
</body>
</html>
`;

for (const p of pages) {
  const file = join(root, p.path.endsWith('/') ? p.path + 'index.html' : p.path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}
const listed = pages.filter(p => !p.noindex);
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map(p => `<url><loc>${site}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
writeFileSync(join(root, 'assets/icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="203 757 360 360"><rect x="203" y="757" width="360" height="360" rx="72" fill="#14171c"/><path d="${letters[0].d}" fill="#fff"/></svg>\n`);
writeFileSync(join(root, 'assets/logo.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="253 826 1425 222"><title>TDRNS</title><path d="${letters.map(l => l.d).join('')}"/></svg>\n`);
console.log(`${pages.length} pages written`);
if (!legalComplete) console.warn('Impressum incomplete: add the name and address at the top of _src/pages.mjs');
