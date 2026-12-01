// Baixa o vídeo de um anúncio da Meta a partir do link de prévia (preview_url do ads_get_ad_preview).
// A API de vídeos não libera o arquivo (download_hd_url vem nulo); a página de prévia carrega o .mp4.
// Uso: node scripts/meta/baixar-video-anuncio.mjs "<preview_url>" <saida.mp4>
// Depois, a fala: uv run --offline --no-project --with faster-whisper python -I scripts/meta/transcrever.py <pasta>
import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const [url, saida] = process.argv.slice(2);
if (!url || !saida) { console.error('Uso: node scripts/meta/baixar-video-anuncio.mjs "<preview_url>" <saida.mp4>'); process.exit(1); }
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
const achados = new Set();
page.on('response', r => { if (/\.mp4/.test(r.url())) achados.add(r.url()); });
await page.goto(url.replaceAll('&amp;', '&'), { waitUntil: 'networkidle' }).catch(() => {});
await page.waitForTimeout(4000);
for (const f of page.frames()) {
  const srcs = await f.$$eval('video', vs => vs.map(v => v.currentSrc || v.src)).catch(() => []);
  srcs.filter(Boolean).forEach(s => achados.add(s));
}
await browser.close();
const src = [...achados].find(s => s.startsWith('http'));
if (!src) { console.error('Nenhum vídeo na prévia.'); process.exit(2); }
const res = await fetch(src);
await fs.writeFile(saida, Buffer.from(await res.arrayBuffer()));
console.log(`ok ${saida}`);
