// Protótipo de referência — Maicom Minerais · Dia do Pedreiro (seg 14/12/2026)
// Uso: PW_DIR=<pasta com @playwright/test> node gerar.mjs
// Saída: referencia.jpg (1080x1350, feed 4:5) nesta pasta.
// Assets: identidade/mascote-recorte.png (recortado da arte de horário da loja),
//         identidade/logo-selo.png, identidade/placa-avela.jpg (arte de produto da loja).
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const id = path.resolve(here, '../../identidade');
const require = createRequire(process.env.PW_DIR + '/');
const { chromium } = require('@playwright/test');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:'Avenir Next',sans-serif;position:relative;
 background:
  radial-gradient(ellipse 70% 55% at 78% 30%,rgba(255,240,150,.55),transparent 70%),
  repeating-linear-gradient(45deg,rgba(0,0,0,.035) 0 2px,transparent 2px 46px),
  repeating-linear-gradient(-45deg,rgba(0,0,0,.035) 0 2px,transparent 2px 46px),
  #FFCE00}
.logo{position:absolute;left:56px;top:48px;width:150px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25));z-index:5}
.faixa{position:absolute;left:-40px;top:236px;width:700px;height:372px;background:#E3141B;transform:rotate(-3deg);
 box-shadow:0 14px 0 #A80C12;z-index:1}
.head{position:absolute;left:56px;top:262px;z-index:6;color:#fff;font-weight:900;line-height:.98;text-transform:uppercase;transform:rotate(-3deg);transform-origin:left top}
.head .l1{font-size:56px}
.head .data{display:inline-block;font-size:56px;color:#1a1a1a;background:#FFCE00;padding:4px 14px 0;margin:6px 0 10px -4px}
.head .l3{font-size:70px}
.head .l4{font-size:96px;letter-spacing:-1px}
.chamada{position:absolute;left:56px;top:660px;width:500px;font-size:35px;font-weight:700;line-height:1.18;color:#1a1a1a;z-index:6}
.apoio{position:absolute;left:0;top:880px;width:640px;padding:26px 90px 26px 56px;background:#fff;border-radius:0 26px 26px 0;
 font-size:27px;font-weight:600;line-height:1.25;color:#1a1a1a;z-index:2}
.ass{position:absolute;left:56px;top:1052px;font-size:27px;font-weight:900;color:#1a1a1a;letter-spacing:.5px;z-index:6}
.ass span{color:#E3141B}
.rod{position:absolute;left:0;right:0;bottom:0;height:150px;background:#E3141B;z-index:1}
.rodtxt{position:absolute;left:56px;bottom:30px;z-index:6;color:#fff;font-size:23px;font-weight:600;line-height:1.35}
.rodtxt b{font-weight:900;font-size:27px}
.rodtxt svg{width:22px;height:22px;vertical-align:-4px;margin-right:8px;fill:#fff}
.masc{position:absolute;right:0;bottom:0;height:1080px;z-index:3;filter:drop-shadow(-10px 10px 18px rgba(0,0,0,.18))}
.placa{position:absolute;left:838px;top:735px;width:262px;height:540px;object-fit:cover;border-radius:6px;transform:rotate(-7deg);
 z-index:4;box-shadow:-14px 18px 28px rgba(0,0,0,.35),inset 0 0 0 1px rgba(0,0,0,.08)}
</style></head><body>
<img class="logo" src="file://${id}/logo-selo.png">
<div class="faixa"></div>
<div class="head">
 <div class="l1">Domingo,</div>
 <div class="data">13 de dezembro,</div>
 <div class="l3">foi Dia do</div>
 <div class="l4">Pedreiro!</div>
</div>
<div class="chamada">Em dezembro, é ele quem trabalha para deixar tantas casas prontas para o Natal.</div>
<div class="apoio">Nosso reconhecimento a todos os profissionais que fazem parte dessa história!</div>
<div class="ass">MAICOM MINERAIS <span>·</span> UNAMAR</div>
<div class="rod"></div>
<div class="rodtxt">
 <div><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>Rod. Amaral Peixoto, KM 131</div>
 <div style="margin-left:30px">Unamar, Cabo Frio</div>
 <div style="margin-top:6px"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg><b>(22) 99872-4568</b></div>
</div>
<img class="masc" src="file://${id}/mascote-recorte.png">
<img class="placa" src="file://${id}/placa-avela.jpg">
</body></html>`;

const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
const hf = path.join(here, 'referencia.html');
fs.writeFileSync(hf, html);
await p.goto('file://' + hf, { waitUntil: 'load' });
await p.screenshot({ path: path.join(here, 'referencia.jpg'), type: 'jpeg', quality: 92 });
await b.close();
console.log('ok', path.join(here, 'referencia.jpg'));
