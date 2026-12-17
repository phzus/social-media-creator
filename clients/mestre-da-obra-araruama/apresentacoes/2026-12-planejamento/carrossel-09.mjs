// Carrossel de seg 21/12 (marteletes), slides 2 a 5 escritos em 17/12. Uso: PW_DIR=<pasta com @playwright/test> node carrossel-09.mjs
// Capa = artes/09.jpg (artes.mjs). Gera os slides 2 a 5 em artes/09-carrossel/ + tira. Slide 4 (leve pra parede, pesado pro chão): guia da Bosch, ver lote.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade'); const OUT=path.join(AQUI,'artes','09-carrossel'); fs.mkdirSync(OUT,{recursive:true});
const require=createRequire(process.env.PW_DIR?process.env.PW_DIR+'/':path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
const logoA=b64('logo-horizontal-azul.svg','image/svg+xml'), logoB=b64('logo-horizontal-branco.svg','image/svg+xml');
const M57=b64('equipamentos/martelete-5-7kg.png','image/png'), M10=b64('equipamentos/martelete-10kg.png','image/png'), M18=b64('equipamentos/martelete-18-3kg.png','image/png'), M29=b64('equipamentos/martelete-29-5kg.png','image/png'), FACHADA=b64('loja/fotos-16-11/fachada.jpg','image/jpeg');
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
const topo=(n,dk)=>`<img class="logo" src="${dk?logoB:logoA}"><div class="tag">Marteletes <em>· ${n}/${N}</em></div>`;
const prox=`<div class="pe" style="justify-content:flex-end"><div class="seta">${seta}</div></div>`;
const maq=(src,l,t,w,sb=1)=>`<div class="m" style="left:${l}px;top:${t}px;width:${w}px">${sb?'<div class="sombra"></div>':''}<img src="${src}"></div>`;
const peso=(t,l,tp)=>`<div style="position:absolute;left:${l}px;top:${tp}px;z-index:7;background:${AZ};color:#fff;font:800 40px/1 'Barlow Condensed';padding:8px 14px 10px">${t}</div>`;
export const SLIDES_09=[
 'Capa: Dê férias ao seu braço, troque a marreta pelo martelete. Alugue marteletes de 5,7 a 29,5 kg pra sua reforma.',
 'Toda reforma começa com quebradeira. Tirar piso velho, azulejo e contrapiso na marreta e na talhadeira é um trabalho que demora e exige força bruta, e quem segura a marreta sente no ombro no fim do dia.',
 'Na marreta, o golpe é seu. No martelete, é da máquina. O martelete bate na ponteira ou na talhadeira, e você só segura e direciona.',
 'Aqui temos do leve ao pesado, pra parede ou pro chão. Parede (os mais leves: 5,7 e 10 kg): azulejo, reboco e rasgo pra cano e conduíte. Chão (os mais pesados: 18,3 e 29,5 kg): piso, contrapiso e concreto. Na dúvida sobre o tamanho, conte o serviço no WhatsApp.',
 'Alugue o martelete na Mestre da Obra. Quatro tamanhos de martelete, de 5,7 a 29,5 kg. Rod. Amaral Peixoto, 156, perto da Fiat, Araruama. Peça seu orçamento pelo WhatsApp (22) 99768-8956.',
];
const PAG=[
 // 2 · a cena
 ['escuro',`${hex(900,1300,190,1)}${topo(2,1)}
  <div class="t" style="top:250px"><div class="cond" style="font-size:118px">TODA REFORMA COMEÇA COM <span style="color:${LJ}">QUEBRADEIRA.</span></div></div>
  <div class="t" style="top:720px;right:170px"><p class="ap" style="font-size:46px;line-height:1.24">Tirar piso velho, azulejo e contrapiso na marreta e na talhadeira é um trabalho que <b style="color:${LJ}">demora e exige força bruta</b>, e quem segura a marreta sente no ombro no fim do dia.</p></div>${prox}`],
 // 3 · a máquina
 ['claro',`${hex(700,1010,250,0)}${topo(3,0)}
  <div class="t" style="top:206px"><div class="cond" style="font-size:80px">NA MARRETA, O GOLPE É SEU.</div><div class="cond hl" style="font-size:80px;margin-top:6px;white-space:nowrap">NO MARTELETE, É DA MÁQUINA.</div>
  <p class="ap" style="margin-top:34px;width:900px">O martelete bate na ponteira ou na talhadeira, e você só segura e direciona.</p></div>
  ${maq(M18,500,660,340)}${prox}`],
 // 4 · tamanho por serviço
 ['claro',`${topo(4,0)}
  <div class="t" style="top:200px"><div style="font:700 32px 'Barlow';letter-spacing:.14em;margin-bottom:12px">AQUI TEMOS</div><div class="cond" style="font-size:94px">DO LEVE AO PESADO,</div><div class="cond hl" style="font-size:94px;margin-top:6px;white-space:nowrap">PRA PAREDE OU PRO CHÃO</div></div>
  <div style="position:absolute;left:64px;right:64px;top:510px;height:390px;background:#fff;border-left:10px solid ${LJ};box-shadow:0 10px 30px rgba(22,36,92,.10)"></div>
  <div class="t" style="top:560px;left:112px;width:430px;right:auto"><div style="font:800 54px/1 'Barlow Condensed';letter-spacing:.02em">PAREDE</div><div style="font:700 31px/1.15 'Barlow';color:#c97c00;margin-top:10px">Os mais leves: 5,7 e 10 kg</div><p style="font:500 34px/1.28 'Barlow';margin-top:18px">Azulejo, reboco e rasgo pra cano e conduíte.</p></div>
  ${maq(M57,600,530,360,0)}${maq(M10,600,725,370,0)}
  <div style="position:absolute;left:64px;right:64px;top:930px;height:390px;background:${AZ};border-left:10px solid ${LJ}"></div>
  <div class="t" style="top:975px;left:112px;width:480px;right:auto;color:#fff"><div style="font:800 54px/1 'Barlow Condensed';letter-spacing:.02em">CHÃO</div><div style="font:700 31px/1.15 'Barlow';color:${LJ};margin-top:10px">Os mais pesados: 18,3 e 29,5 kg</div><p style="font:500 34px/1.28 'Barlow';margin-top:18px">Piso, contrapiso e concreto.</p>
  <p style="font:500 26px/1.3 'Barlow';margin-top:26px;opacity:.8">Na dúvida sobre o tamanho, conte o serviço no WhatsApp.</p></div>
  ${maq(M18,620,960,160,0)}${maq(M29,800,950,190,0)}<div class="pe" style="justify-content:flex-end;bottom:28px"><div class="seta" style="width:64px;height:64px">${seta}</div></div>`],
 // 5 · alugar
 ['escuro',`<div style="position:absolute;left:0;right:0;top:760px;height:680px;background:url(${FACHADA}) 50% 40%/cover"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,${ESC} 0%,${ESC} 52%,rgba(22,36,92,.75) 64%,rgba(22,36,92,.35) 78%,rgba(16,26,70,.92) 100%)"></div>${topo(5,1)}
  <div class="t" style="top:206px"><div class="cond" style="font-size:106px">ALUGUE O MARTELETE</div><div class="cond hl" style="font-size:106px;margin-top:8px">NA MESTRE DA OBRA</div>
  <p class="ap" style="margin-top:40px;font-size:40px;width:640px">Quatro tamanhos de martelete, de 5,7 a 29,5 kg.</p></div>
  ${maq(M29,700,560,300)}
  <div class="t" style="top:1060px;width:600px;right:auto"><p style="font:600 31px/1.25 'Barlow';background:rgba(22,36,92,.82);padding:16px 20px;border-left:6px solid ${LJ}">Rod. Amaral Peixoto, 156, perto da Fiat, Araruama.</p></div>
  <div class="pe"><div class="seta">${seta}</div><div><div class="cta">Peça seu orçamento pelo WhatsApp</div><div class="tel">(22) 99768-8956</div></div></div>`],
];
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1440}});
 for(const [i,[tema,h]] of PAG.entries()){ await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${tema}">${h}</body>`); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(120);
  const larg=await pg.evaluate(()=>[...document.querySelectorAll('.t,.hl')].filter(e=>e.getBoundingClientRect().right>1040).length); if(larg)console.log(i+2,'texto passa da margem');
  await pg.screenshot({path:`${OUT}/0${i+2}.jpg`,type:'jpeg',quality:88}); }
 fs.copyFileSync(path.join(AQUI,'artes','09.jpg'),path.join(OUT,'01.jpg'));
 const imgs=[1,2,3,4,5].map(n=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${OUT}/0${n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
 await pg.setViewportSize({width:2000,height:540}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px">${imgs}`); await pg.waitForTimeout(300);
 await pg.screenshot({path:`${OUT}/tira.jpg`,type:'jpeg',quality:85,fullPage:true}); await b.close();
}
