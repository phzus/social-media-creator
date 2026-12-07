// Carrossel de seg 07/12 (sapinho), copy do plugin de PH (07/12). Uso: node carrossel-03.mjs
// Capa = artes/03.jpg (artes.mjs). Gera os slides 2 a 5 em artes/03-carrossel/ + tira.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade'); const OUT=path.join(AQUI,'artes','03-carrossel'); fs.mkdirSync(OUT,{recursive:true});
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
const logoA=b64('logo-horizontal-azul.svg','image/svg+xml'), logoB=b64('logo-horizontal-branco.svg','image/svg+xml');
const SAPO=b64('equipamentos/compactador-sapinho.png','image/png'), OBRA='data:image/jpeg;base64,'+fs.readFileSync(path.join(AQUI,'ia','sapinho-em-obra.jpg')).toString('base64'), FACHADA=b64('loja/fotos-16-11/fachada.jpg','image/jpeg');
const fontes=fs.readFileSync(path.join(ID,'fontes/barlow.css'),'utf8');
const AZ='#284093', ESC='#16245c', LJ='#FAA227', N=5;
const hexPts=(cx,cy,r)=>[...Array(6)].map((_,i)=>{const t=Math.PI/3*i;return `${(cx+r*Math.cos(t)).toFixed(1)},${(cy+r*Math.sin(t)).toFixed(1)}`}).join(' ');
const hex=(x,y,r,dk)=>`<svg class="bg" viewBox="0 0 1080 1440" fill="none"><polygon points="${hexPts(x,y,r)}" fill="${dk?'#fff':AZ}" fill-opacity="${dk?.06:.055}"/><polygon points="${hexPts(x,y,r)}" stroke="${dk?'#fff':AZ}" stroke-opacity="${dk?.34:.26}" stroke-width="5"/><polygon points="${hexPts(x+74,y-62,r)}" stroke="${LJ}" stroke-width="6"/></svg>`;
const CSS=`${fontes}*{box-sizing:border-box;margin:0}body{width:1080px;height:1440px;overflow:hidden;font-family:'Barlow';position:relative}
.claro{background:radial-gradient(1000px 900px at 66% 68%,#fff 0%,#f4f1ea 55%,#e6e1d5 100%);color:${AZ}}
.escuro{background:radial-gradient(900px 800px at 68% 66%,#3d5cc4 0%,${AZ} 46%,${ESC} 100%);color:#fff}
svg.bg{position:absolute;inset:0}.logo{position:absolute;left:42px;top:46px;height:118px}
.tag{position:absolute;right:64px;top:90px;font:600 27px 'Barlow';opacity:.92}.tag em{font-style:normal;opacity:.55}
.cond{font-family:'Barlow Condensed';font-weight:800;line-height:.96;letter-spacing:-.5px}
.hl{display:inline-block;background:${LJ};color:#1d3079;padding:4px 18px 10px;margin-left:-18px}
.t{position:absolute;left:64px;right:64px;z-index:6}
.ap{font:500 40px/1.25 'Barlow';text-wrap:pretty}
.m{position:absolute;z-index:4}.m img{width:100%;display:block;position:relative}
.sombra{position:absolute;left:6%;right:6%;bottom:-14px;height:46px;border-radius:50%;filter:blur(20px);background:rgba(8,14,44,.42)}
.pe{position:absolute;left:64px;right:64px;bottom:56px;display:flex;align-items:center;gap:22px;z-index:9}
.seta{width:74px;height:74px;border-radius:50%;background:${LJ};display:grid;place-items:center;flex:none}
.cta{font:700 37px/1.08 'Barlow'}.tel{font:600 31px/1.15 'Barlow';margin-top:5px}
.item{display:flex;align-items:center;gap:30px;padding:30px 0;border-bottom:3px solid rgba(40,64,147,.16)}
.item:last-child{border-bottom:0}.num{width:96px;height:96px;flex:none;display:grid;place-items:center;font:800 44px/1 'Barlow Condensed';color:${ESC};background:${LJ};clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0 50%)}
.item b{font:700 50px/1.12 'Barlow'}`;
const seta=`<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${ESC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`;
const topo=(n,dk)=>`<img class="logo" src="${dk?logoB:logoA}"><div class="tag">Compactador de solo <em>· ${n}/${N}</em></div>`;
const prox=`<div class="pe" style="justify-content:flex-end"><div class="seta">${seta}</div></div>`;
const sapo=(l,t,w)=>`<div class="m" style="left:${l}px;top:${t}px;width:${w}px"><div class="sombra"></div><img src="${SAPO}"></div>`;
export const SLIDES_03=[
 'Capa: Menos trabalho no braço, mais praticidade na obra. O sapinho compacta o solo sem o esforço repetitivo do soquete manual.',
 'Quem trabalha com obra sabe o quanto dá trabalho bater o chão na mão. É força no braço, movimento repetitivo e muito esforço físico. Mas esse serviço pode ser mais simples.',
 'Conheça o compactador de solo, popularmente conhecido como sapinho. A máquina aplica impactos repetidos sobre o terreno pra compactar a terra, com menos esforço braçal. Uma alternativa prática ao soquete manual.',
 'Onde usar o sapinho: na preparação da base pra pisos, na construção de calçadas e na compactação do solo em valas.',
 'Pra serviço pontual, nem precisa comprar a máquina: a locação permite usar o equipamento pelo período necessário pra obra. Compactador sapinho disponível pra locação na Mestre da Obra, em Araruama. Orçamentos pelo WhatsApp (22) 99768-8956.',
];
const PAG=[
 // 2 · a cena
 ['escuro',`${hex(760,1110,300,1)}${topo(2,1)}
  <div class="t" style="top:250px"><div class="cond" style="font-size:104px">QUEM TRABALHA COM OBRA SABE O QUANTO DÁ TRABALHO <span style="color:${LJ}">BATER O CHÃO NA MÃO.</span></div>
  <p class="ap" style="margin-top:46px;width:640px;opacity:.92">É força no braço, movimento repetitivo e muito esforço físico.</p></div>
  <div class="t" style="top:1080px"><div class="cond hl" style="font-size:76px;margin-left:0">MAS ESSE SERVIÇO PODE</div><br><div class="cond hl" style="font-size:76px;margin-left:0;margin-top:-2px">SER MAIS SIMPLES.</div></div>${prox}`],
 // 3 · a máquina (foto gerada por IA, PH 07/12; o Pão de Açúcar do fundo fica escondido sob o degradê)
 ['escuro',`<div style="position:absolute;inset:0;background:url(${OBRA}) 50% 100%/1080px auto no-repeat"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,${ESC} 0%,${ESC} 44%,rgba(22,36,92,.7) 54%,rgba(22,36,92,0) 66%,rgba(22,36,92,0) 84%,rgba(16,26,70,.85) 100%)"></div>${topo(3,1)}
  <div class="t" style="top:206px"><div style="font:700 32px 'Barlow';letter-spacing:.14em;margin-bottom:14px">CONHEÇA O</div>
  <div class="cond" style="font-size:104px">COMPACTADOR DE SOLO</div><div class="cond hl" style="font-size:82px;margin-top:14px">O SAPINHO</div>
  <p class="ap" style="margin-top:30px;font-size:38px;width:900px;opacity:.95">A máquina aplica impactos repetidos sobre o terreno pra compactar a terra, com menos esforço braçal.</p></div>
  <div class="t" style="top:1200px;width:600px;right:auto"><p style="font:600 31px/1.25 'Barlow';background:rgba(22,36,92,.85);padding:14px 20px;border-left:6px solid ${LJ}">Uma alternativa prática ao soquete manual.</p></div>
  <div style="position:absolute;right:64px;bottom:20px;font:500 18px 'Barlow';color:#fff;opacity:.7;z-index:9">Imagem ilustrativa</div>${prox}`],
 // 4 · onde usar
 ['claro',`${hex(870,1080,210,0)}${topo(4,0)}
  <div class="t" style="top:206px"><div class="cond" style="font-size:112px">ONDE USAR</div><div class="cond hl" style="font-size:112px;margin-top:6px">O SAPINHO</div></div>
  <div class="t" style="top:540px;right:350px">${[['01','Na preparação da base pra pisos'],['02','Na construção de calçadas'],['03','Na compactação do solo em valas']].map(([n,x])=>`<div class="item"><div class="num">${n}</div><b>${x}</b></div>`).join('')}</div>
  ${sapo(745,880,285)}${prox}`],
 // 5 · alugar
 ['escuro',`<div style="position:absolute;left:0;right:0;top:760px;height:680px;background:url(${FACHADA}) 50% 40%/cover"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,${ESC} 0%,${ESC} 52%,rgba(22,36,92,.75) 64%,rgba(22,36,92,.35) 78%,rgba(16,26,70,.92) 100%)"></div>${topo(5,1)}
  <div class="t" style="top:206px"><div class="cond" style="font-size:100px">PRA SERVIÇO PONTUAL,<br>NEM PRECISA</div><div class="cond hl" style="font-size:100px;margin-top:8px">COMPRAR A MÁQUINA</div>
  <p class="ap" style="margin-top:40px;font-size:38px;width:900px">A locação permite usar o equipamento pelo período necessário pra obra, com menos esforço e mais praticidade na preparação do terreno.</p></div>
  ${sapo(680,820,330)}
  <div class="t" style="top:1080px;width:560px;right:auto"><p style="font:600 32px/1.25 'Barlow';background:rgba(22,36,92,.82);padding:16px 20px;border-left:6px solid ${LJ}">Compactador sapinho disponível pra locação na Mestre da Obra, em Araruama.</p></div>
  <div class="pe"><div class="seta"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${ESC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg></div><div><div class="cta">Orçamentos pelo WhatsApp</div><div class="tel">(22) 99768-8956</div></div></div>`],
];
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1440}});
 for(const [i,[tema,h]] of PAG.entries()){ await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${tema}">${h}</body>`); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(120);
  const larg=await pg.evaluate(()=>[...document.querySelectorAll('.t,.hl')].filter(e=>e.getBoundingClientRect().right>1040).length); if(larg)console.log(i+2,'texto passa da margem');
  await pg.screenshot({path:`${OUT}/0${i+2}.jpg`,type:'jpeg',quality:88}); }
 fs.copyFileSync(path.join(AQUI,'artes','03.jpg'),path.join(OUT,'01.jpg'));
 const imgs=[1,2,3,4,5].map(n=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${OUT}/0${n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
 await pg.setViewportSize({width:2000,height:540}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px">${imgs}`); await pg.waitForTimeout(300);
 await pg.screenshot({path:`${OUT}/tira.jpg`,type:'jpeg',quality:85,fullPage:true}); await b.close();
}
