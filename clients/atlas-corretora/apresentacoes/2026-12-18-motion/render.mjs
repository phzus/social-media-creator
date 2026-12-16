// Renderiza motion.html em mp4 (1080x1920, 30 fps, H.264), frame a frame, com o Chrome do sistema.
// Uso: MOTION_DEPS=/caminho/com/node_modules node render.mjs [--still 0,60,200]
//   MOTION_DEPS: pasta onde rodou `npm i playwright-core ffmpeg-static`.
//   --still: gera só os PNGs desses frames (conferência antes de animar).
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DEPS = process.env.MOTION_DEPS; if (!DEPS) { console.error('defina MOTION_DEPS'); process.exit(1); }
const require = createRequire(path.join(DEPS, 'package.json'));
const { chromium } = require('playwright-core'); const ffmpeg = require('ffmpeg-static');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SAIDA = path.join(AQUI, '2026-12-18-atlas-carro-quebrou-na-estrada.mp4');
const stillArg = process.argv.indexOf('--still');

const browser = await chromium.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(AQUI, 'motion.html'));
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const TOTAL = await page.evaluate(() => window.TOTAL);

if (stillArg > -1) {
  for (const f of process.argv[stillArg + 1].split(',').map(Number)) {
    await page.evaluate(n => window.render(n), f);
    await page.screenshot({ path: path.join(AQUI, `still-${String(f).padStart(3, '0')}.png`) });
  }
  await browser.close(); process.exit(0);
}

const TMP = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'atlas-motion-'));
for (let f = 0; f < TOTAL; f++) {
  await page.evaluate(n => window.render(n), f);
  await page.screenshot({ path: path.join(TMP, `${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
}
await browser.close();
execFileSync(ffmpeg, ['-y', '-framerate', '30', '-i', path.join(TMP, '%04d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', SAIDA], { stdio: 'inherit' });
fs.rmSync(TMP, { recursive: true, force: true });
console.log('ok:', SAIDA);
