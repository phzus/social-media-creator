// Carrossel de seg 14/12 (viabilidade do telhado), versão de PH de 01/12. Uso: node carrossel-06.mjs
// Capa = artes-v2/06.jpg (não muda). Gera os slides 2 a 5 em artes-v2/06-carrossel/ e uma tira com os 5 lado a lado.
// Mesmo sistema v2 do PADROES §0: fundo azul com luz no canto, laranja só no acento, Plus Jakarta Sans sem caixa alta.
// Fotos: recortes sem texto dos vídeos da Contele (cópia reduzida em ia/; o 4K está na pasta do designer da Downloads).
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { C } from './artes-v2.mjs';
import { SLIDES } from './textos.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const OUT=path.join(AQUI,'artes-v2','06-carrossel'); fs.mkdirSync(OUT,{recursive:true});
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const FONTE=fs.readFileSync(path.join(AQUI,'../../identidade/fontes/plus-jakarta-sans.css'),'utf8');
const b64=f=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(AQUI,'ia',f)).toString('base64');
const SIMBOLO='data:image/png;base64,'+fs.readFileSync(path.join(AQUI,'../../identidade/logo-simbolo.png')).toString('base64');
const W=1080,H=1440,M=72;
const PINCEL='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 30" preserveAspectRatio="none"><path d="M3 18 C 70 8, 170 6, 297 12 L 295 24 C 175 18, 85 21, 5 28 Z" fill="#FC6C00"/></svg>');
const CSS=`${FONTE}*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:'Plus Jakarta Sans',sans-serif;color:#fff;display:flex;flex-direction:column;padding:${M-6}px 0 ${M}px;
 background:radial-gradient(120% 90% at 78% 8%,${C.azulClaro} 0%,${C.azul} 42%,${C.indigo} 100%)}
.topo{display:flex;justify-content:space-between;align-items:center;padding:0 ${M}px;position:relative;z-index:5}
.logo{display:flex;align-items:center;gap:12px}.logo img{width:54px;height:54px}
.logo b{display:block;font:800 32px/1 'Plus Jakarta Sans';letter-spacing:.02em}.logo small{display:block;font:500 14px/1 'Plus Jakarta Sans';letter-spacing:.18em;opacity:.85;margin-top:4px}
.n{font:700 22px/1 'Plus Jakarta Sans';letter-spacing:.14em;background:rgba(21,18,122,.55);padding:12px 16px;border-radius:6px}
.n em{font-style:normal;opacity:.6}
.txt{padding:0 ${M}px;position:relative;z-index:4}
.lead{font:500 38px/1.36 'Plus Jakarta Sans';opacity:.9;text-wrap:pretty}
h2{font-weight:800;letter-spacing:-.015em;line-height:1.08;text-wrap:balance}
.pincel{background:url("${PINCEL}") left 100%/100% .34em no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding-bottom:.08em}
.mt span{box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:.04em .2em .08em;border-radius:4px;line-height:1.5}
.mt.b span{background:#fff;color:${C.indigo}}.lj{background:${C.laranja};color:#fff;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:.02em .18em .06em;border-radius:4px}
.quadro{position:relative;margin-left:${M}px;flex:1;min-height:380px}
.quadro .f,.quadro .m{position:absolute;inset:0;border-radius:26px 0 0 26px}
.quadro .f{z-index:2;box-shadow:0 22px 50px rgba(10,8,70,.35)}
.quadro .m{z-index:1;border:4px solid ${C.laranja};border-right:0;transform:translate(-22px,22px)}
.banda{position:relative;height:660px;border-bottom:6px solid ${C.laranja};margin-top:34px}
.arco{position:absolute;width:2700px;height:2700px;left:${(W-2700)/2}px;border-radius:50%;border-top:9px solid ${C.laranja};
 background:radial-gradient(120% 40% at 70% 0%,${C.azulClaro} 0%,${C.azul} 30%,${C.indigo} 70%)}
.sol{position:absolute;border-radius:50%;background:${C.laranja}}
.pe{display:flex;justify-content:space-between;align-items:center;padding:0 ${M}px;font:600 26px/1 'Plus Jakarta Sans';position:relative;z-index:5}
.pe .h{opacity:.75;font-weight:500}
.cta{font:700 30px/1 'Plus Jakarta Sans';display:flex;align-items:center;gap:16px}
.cta i,.prox{width:60px;height:60px;border-radius:50%;background:${C.laranja};display:grid;place-items:center}
.prox{width:52px;height:52px}`;
const seta=`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`;
const topo=n=>`<div class="topo"><div class="logo"><img src="${SIMBOLO}" alt=""><div><b>CONTELE</b><small>SOLAR ENERGY</small></div></div><div class="n">${n}<em> / 5</em></div></div>`;
const pe=`<div class="pe"><span class="h">@contelesolarenergy</span><div class="prox">${seta}</div></div>`;
const [,s1,s2,s3,s4]=SLIDES['06'];
// separa a frase final de cada slide pra receber o destaque, sem mudar o texto de PH
const corta=(s,fim)=>{const i=s.lastIndexOf(fim);return [s.slice(0,i),s.slice(i)]};
const [s1a,s1b]=corta(s1,'Mas o que');           const [s1c,s1d]=corta(s1b,'ter o projeto certo.');
const [s2a,s2b]=corta(s2,'Por isso');            const [s2c,s2d]=corta(s2b,'pode ser um mau negócio.');
const [s3a,s3b]=corta(s3,'continuar pagando');
const [s4a,s4b]=corta(s4,'Para começar');        const [s4c,s4d]=corta(s4a,'economia de verdade.');
const PAG=[
 // 2: abre a virada (investir é bom, o projeto é que decide) + foto de sistema grande e bem montado
 `${topo(2)}<div class="txt" style="margin-top:70px"><p class="lead">${s1a.trim()}</p>
  <h2 style="font-size:66px;margin-top:26px">${s1c}<span class="pincel">${s1d}</span></h2></div>
  <div class="quadro" style="margin-top:58px;margin-bottom:56px"><div class="m"></div><div class="f" style="background:url(${b64('contele-1_06s-recorte.jpg')}) center 40%/cover"></div></div>${pe}`,
 // 3: cada imóvel é um caso. Foto de cima com sombra do prédio vizinho e telhados em níveis diferentes
 `${topo(3)}<div class="banda" style="background:url(${b64('contele-1_08s-recorte.jpg')}) center 70%/cover"></div>
  <div class="txt" style="margin-top:54px"><h2 class="mt b" style="font-size:56px"><span>${s2a.trim()}</span></h2>
  <p class="lead" style="margin-top:34px">${s2c}<span class="lj">${s2d}</span></p></div><div style="flex:1"></div>${pe}`,
 // 4: só tipografia, a frase da dor. Arco do horizonte e sol embaixo (elementos do logo)
 `${topo(4)}<div class="txt" style="margin-top:210px"><h2 style="font-size:90px;line-height:1.1">${s3a}<span style="color:${C.laranja}">${s3b}</span></h2></div>
  <div class="arco" style="top:1130px"></div><div class="sol" style="width:120px;height:120px;left:${W-M-150}px;top:1060px"></div><div style="flex:1"></div>${pe}`,
 // 5: a Contele como resposta + o que mandar. Foto de PH (01/12): alguém da equipe com o cliente na frente da casa com painéis
 `${topo(5)}<div class="quadro" style="margin-top:48px;flex:none;height:620px"><div class="m"></div><div class="f" style="background:url(${b64('contele-equipe-com-cliente.jpg')}) center 18%/cover"></div></div>
  <div class="txt" style="margin-top:62px"><h2 style="font-size:54px">${s4c}<span class="pincel">${s4d}</span></h2>
  <p class="lead" style="margin-top:28px">${s4b}</p></div><div style="flex:1"></div>
  <div class="pe"><div class="cta"><i>${seta}</i>Chame no WhatsApp</div><span class="h">(22) 98806-0342</span></div>`,
];
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:W,height:H}});
for(const [i,h] of PAG.entries()){ await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}</style><body>${h}</body>`); await pg.evaluate(()=>document.fonts.ready);
 const so=await pg.evaluate(()=>{const p=document.querySelector('.pe').getBoundingClientRect().top;const t=[...document.querySelectorAll('.txt')].map(e=>e.getBoundingClientRect().bottom);return Math.max(...t)>p-20?'texto encosta no rodapé':''}); if(so)console.log(i+2,so);
 await pg.screenshot({path:`${OUT}/0${i+2}.jpg`,type:'jpeg',quality:88}); }
fs.copyFileSync(path.join(AQUI,'artes-v2','06.jpg'),path.join(OUT,'01.jpg'));
const imgs=[1,2,3,4,5].map(n=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${OUT}/0${n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
await pg.setViewportSize({width:2000,height:540}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px">${imgs}`); await pg.waitForTimeout(300);
await pg.screenshot({path:`${OUT}/tira.jpg`,type:'jpeg',quality:85,fullPage:true}); await b.close();
