// Carrossel de seg 07/12 (projetos reais), cases pedidos por PH em 02/12. Uso: node carrossel-03.mjs
// Capa = artes-v2/03.jpg. 5 slides (PH, 02/12): o último junta os 700 sistemas e o CTA, sem foto. Gera os slides 2 a 5 em artes-v2/03-carrossel/ + tira.
// Números: os que a própria Contele publicou (Instagram e anúncio). Casa do Dragão: anúncio ativo; Bendita: Reels de 06/12/2025; Top Fitness: Reels de 03/12/2025.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { C } from './artes-v2.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const OUT=path.join(AQUI,'artes-v2','03-carrossel'); fs.mkdirSync(OUT,{recursive:true});
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const FONTE=fs.readFileSync(path.join(AQUI,'../../identidade/fontes/plus-jakarta-sans.css'),'utf8');
const b64=f=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(AQUI,'ia',f)).toString('base64');
const SIMBOLO='data:image/png;base64,'+fs.readFileSync(path.join(AQUI,'../../identidade/logo-simbolo.png')).toString('base64');
const W=1080,H=1440,M=72,N=5;
const PINCEL='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 30" preserveAspectRatio="none"><path d="M3 18 C 70 8, 170 6, 297 12 L 295 24 C 175 18, 85 21, 5 28 Z" fill="#FC6C00"/></svg>');
const CSS=`${FONTE}*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:'Plus Jakarta Sans',sans-serif;color:#fff;display:flex;flex-direction:column;padding:${M-6}px 0 ${M}px;
 background:radial-gradient(120% 90% at 78% 8%,${C.azulClaro} 0%,${C.azul} 42%,${C.indigo} 100%)}
.topo{display:flex;justify-content:space-between;align-items:center;padding:0 ${M}px;position:relative;z-index:5}
.logo{display:flex;align-items:center;gap:12px}.logo img{width:54px;height:54px}
.logo b{display:block;font:800 32px/1 'Plus Jakarta Sans';letter-spacing:.02em}.logo small{display:block;font:500 14px/1 'Plus Jakarta Sans';letter-spacing:.18em;opacity:.85;margin-top:4px}
.n{font:700 22px/1 'Plus Jakarta Sans';letter-spacing:.14em;background:rgba(21,18,122,.55);padding:12px 16px;border-radius:6px}.n em{font-style:normal;opacity:.6}
.txt{padding:0 ${M}px;position:relative;z-index:4}
.lead{font:500 38px/1.36 'Plus Jakarta Sans';opacity:.9;text-wrap:pretty}
.kick{font:700 26px/1 'Plus Jakarta Sans';letter-spacing:.16em;text-transform:uppercase;color:${C.laranja};margin-bottom:18px}
h2{font-weight:800;letter-spacing:-.015em;line-height:1.08;text-wrap:balance}
.pincel{background:url("${PINCEL}") left 100%/100% .34em no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding-bottom:.08em}
.quadro{position:relative;margin-left:${M}px;flex:none;height:640px}
.quadro .f,.quadro .m{position:absolute;inset:0;border-radius:26px 0 0 26px}
.quadro .f{z-index:2;box-shadow:0 22px 50px rgba(10,8,70,.35)}
.quadro .m{z-index:1;border:4px solid ${C.laranja};border-right:0;transform:translate(-22px,22px)}
.play{position:absolute;z-index:3;left:36px;bottom:36px;display:flex;align-items:center;gap:14px;background:rgba(21,18,122,.78);padding:14px 22px 14px 14px;border-radius:40px;font:700 26px/1 'Plus Jakarta Sans'}
.play i{width:52px;height:52px;border-radius:50%;background:${C.laranja};display:grid;place-items:center}
.dados{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:34px}
.dados div{background:rgba(255,255,255,.1);border-left:5px solid ${C.laranja};border-radius:6px;padding:18px 20px}
.dados b{display:block;font:800 40px/1.05 'Plus Jakarta Sans'}.dados span{display:block;font:500 22px/1.2 'Plus Jakarta Sans';opacity:.8;margin-top:6px}
.fonte{font:500 19px/1.3 'Plus Jakarta Sans';opacity:.6;margin-top:18px}
.arco{position:absolute;width:2700px;height:2700px;left:${(W-2700)/2}px;border-radius:50%;border-top:9px solid ${C.laranja};background:radial-gradient(120% 40% at 70% 0%,${C.azulClaro} 0%,${C.azul} 30%,${C.indigo} 70%)}
.sol{position:absolute;border-radius:50%;background:${C.laranja}}
.pe{display:flex;justify-content:space-between;align-items:center;padding:0 ${M}px;font:600 26px/1 'Plus Jakarta Sans';position:relative;z-index:5}
.pe .h{opacity:.75;font-weight:500}
.cta{font:700 30px/1 'Plus Jakarta Sans';display:flex;align-items:center;gap:16px}
.cta i,.prox{width:60px;height:60px;border-radius:50%;background:${C.laranja};display:grid;place-items:center}.prox{width:52px;height:52px}`;
const seta=`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`;
const tri=`<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M7 4v16l13-8z"/></svg>`;
const topo=n=>`<div class="topo"><div class="logo"><img src="${SIMBOLO}" alt=""><div><b>CONTELE</b><small>SOLAR ENERGY</small></div></div><div class="n">${n}<em> / ${N}</em></div></div>`;
const pe=`<div class="pe"><span class="h">@contelesolarenergy</span><div class="prox">${seta}</div></div>`;
const caso=(n,foto,pos,kick,h2,dados,fonte,video)=>`${topo(n)}<div class="quadro" style="margin-top:44px"><div class="m"></div><div class="f" style="background:url(${b64(foto)}) ${pos}/cover"></div>${video?`<div class="play"><i>${tri}</i>${video}</div>`:''}</div>
 <div class="txt" style="margin-top:56px"><div class="kick">${kick}</div><h2 style="font-size:54px">${h2}</h2>
 <div class="dados">${dados.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>${fonte?`<p class="fonte">${fonte}</p>`:''}</div><div style="flex:1"></div>${pe}`;
export const SLIDES_03=[
 'Capa: Você pode encontrar nosso trabalho nos telhados da Região dos Lagos.',
 'Casa do Dragão (vídeo do Vinícius rodando no slide): 21 painéis solares e economia de mais de R$ 1.500 por mês.',
 'Bendita Pizzaria, Araruama: projeto de ampliação com 24 painéis, que geram cerca de 1.700 kWh por mês.',
 'Top Fitness: uma academia com R$ 96.000 por ano de economia, com 119 painéis.',
 'Mais de 700 sistemas instalados. Quer saber quanto o seu imóvel poderia economizar? Chame a nossa equipe no WhatsApp e peça a sua simulação.',
];
const PAG=[
 caso(2,'casa-do-dragao-video.jpg','center 30%','Casa do Dragão','21 painéis e <span class="pincel">mais de R$ 1.500 por mês</span> de economia.',[['21','painéis solares'],['+ R$ 1.500','de economia por mês']],'','Vídeo do projeto'),
 caso(3,'benditta-drone.jpg','center 32%','Bendita Pizzaria · Araruama','Uma ampliação com <span class="pincel">24 painéis</span> no telhado da pizzaria.',[['24','painéis na ampliação'],['~1.700 kWh','gerados por mês']],'',''),
 caso(4,'top-fitness-drone.jpg','center 42%','Top Fitness','Uma academia com <span class="pincel">R$&nbsp;96.000 por ano</span> de economia.',[['R$ 8 mil','de economia por mês'],['119','painéis instalados']],'',''),
 `${topo(5)}<div class="txt" style="margin-top:150px"><h2 style="font-size:88px;line-height:1.08">Mais de <span style="color:${C.laranja}">700 sistemas</span> instalados.</h2>
  <p class="lead" style="margin-top:40px">Quer saber quanto o seu imóvel poderia economizar? Chame a nossa equipe no WhatsApp e peça a sua simulação.</p></div>
  <div class="arco" style="top:1090px"></div><div class="sol" style="width:120px;height:120px;left:${W-M-150}px;top:1020px"></div><div style="flex:1"></div>
  <div class="pe"><div class="cta"><i>${seta}</i>Chame no WhatsApp</div><span class="h">(22) 98806-0342</span></div>`,
];
if(process.argv[1]===fileURLToPath(import.meta.url)&&process.argv[2]==='overlay'){
 // slide 2 sem o selo de vídeo, pra virar a camada de cima do vídeo no Remotion; mede a moldura
 const D=path.join(OUT,'video-slide-2'); fs.mkdirSync(D,{recursive:true});
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:W,height:H}});
 await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}.play{display:none}</style><body>${PAG[0]}</body>`); await pg.evaluate(()=>document.fonts.ready);
 const r=await pg.evaluate(()=>{const e=document.querySelector('.quadro .f').getBoundingClientRect();return {left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height),radius:'26px 0 0 26px'}});
 await pg.screenshot({path:`${D}/slide2-base.png`}); fs.writeFileSync(`${D}/moldura.json`,JSON.stringify(r,null,1)); console.log(JSON.stringify(r)); await b.close(); process.exit(0);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:W,height:H}});
 for(const [i,h] of PAG.entries()){ await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}</style><body>${h}</body>`); await pg.evaluate(()=>document.fonts.ready);
  const so=await pg.evaluate(()=>{const p=document.querySelector('.pe').getBoundingClientRect().top;const t=[...document.querySelectorAll('.txt')].map(e=>e.getBoundingClientRect().bottom);return Math.max(...t)>p-20?'texto encosta no rodapé':''}); if(so)console.log(i+2,so);
  await pg.screenshot({path:`${OUT}/0${i+2}.jpg`,type:'jpeg',quality:88}); }
 fs.copyFileSync(path.join(AQUI,'artes-v2','03.jpg'),path.join(OUT,'01.jpg'));
 const imgs=[1,2,3,4,5].map(n=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${OUT}/0${n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
 await pg.setViewportSize({width:2000,height:540}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px">${imgs}`); await pg.waitForTimeout(300);
 await pg.screenshot({path:`${OUT}/tira.jpg`,type:'jpeg',quality:85,fullPage:true}); await b.close();
}
