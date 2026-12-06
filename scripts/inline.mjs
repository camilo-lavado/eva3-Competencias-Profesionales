// Convierte dist/ en UN solo HTML autocontenido (CSS, JS, fuentes e imágenes embebidos) para abrirlo sin servidor.
import fs from 'node:fs'; import path from 'node:path';
const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const mime = { '.woff2': 'font/woff2', '.woff': 'font/woff', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const uri = (f) => { const p = path.join(dist, f.replace(/^\//, '')); return `data:${mime[path.extname(p)] || 'application/octet-stream'};base64,` + fs.readFileSync(p).toString('base64'); };
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const embeberUrls = (txt) => txt.replace(/url\(\s*["']?(\/_astro\/[^"')]+)["']?\s*\)/g, (_, u) => `url(${uri(u)})`);
html = html.replace(/<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)"\s*\/?>/g, (_, h) => `<style>${embeberUrls(fs.readFileSync(path.join(dist, h), 'utf8'))}</style>`);
html = html.replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => `<style>${embeberUrls(c)}</style>`);
html = html.replace(/(src|href)="(\/_astro\/[^"]+\.(?:webp|png|jpg|svg))"/g, (_, a, u) => `${a}="${uri(u)}"`);
html = html.replace(/<script type="module" src="(\/_astro\/[^"]+\.js)"><\/script>/g, (_, s) => `<script type="module">${fs.readFileSync(path.join(dist, s), 'utf8').replace(/<\/script>/g, '<\\/script>')}</script>`);
fs.writeFileSync(path.join(dist, 'EVU3_LAVADO_CAMILO_20.html'), html);
console.log('OK EVU3_LAVADO_CAMILO_20.html', (html.length / 1024).toFixed(0) + ' KB', /\/_astro\//.test(html) ? 'ATENCIÓN: quedan rutas /_astro/' : 'sin rutas externas');
