// Protótipos 1080x1440 das peças de dezembro da BodySkin. Uso: node artes.mjs [num...]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { PECAS } from './pecas.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade');
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
export const LOGO=b64('logo-fundo-preto.png','image/png');
const foto=n=>b64(`fotos/${n}.jpg`,'image/jpeg');
export const COR={preto:'#0B2F29',verde:'#0E3B34',verde2:'#18584C',ouro:'#C9A14A',ouro2:'#E2C27C',creme:'#F5EEDF',lar:'#E8692A',turq:'#3CC8CE'};
const CSS=`*{box-sizing:border-box;margin:0}body{width:1080px;height:1440px;overflow:hidden;position:relative;font-family:'Avenir Next',sans-serif}
.escuro{background:radial-gradient(1000px 900px at 85% 95%,${COR.verde2},${COR.verde} 62%,${COR.preto});color:${COR.creme}}
.claro{background:${COR.creme};color:${COR.verde}}
.carta{background:radial-gradient(1000px 900px at 50% 40%,${COR.verde2},${COR.verde} 60%,${COR.preto});color:${COR.verde}}
.logo{position:absolute;left:58px;top:54px;height:92px;mix-blend-mode:lighten}
.claro .logo{filter:invert(1) hue-rotate(180deg);mix-blend-mode:multiply}
.selo{position:absolute;right:-190px;top:128px;width:720px;transform:rotate(38deg);background:${COR.ouro};color:${COR.verde};text-align:center;padding:16px 0 18px;font:italic 400 40px/1 'Didot';letter-spacing:.5px;box-shadow:inset 0 5px 0 ${COR.ouro2},inset 0 -5px 0 #a8833a;z-index:9}
h1{position:absolute;left:64px;right:64px;top:210px;font-family:'Avenir Next Condensed';font-weight:800;line-height:.95;letter-spacing:-.5px;z-index:5}
h1 span{display:block}h1 .a{display:inline;background:${COR.ouro};color:${COR.verde};padding:2px 14px 6px;line-height:1.18;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.claro h1 .a{background:${COR.verde};color:${COR.creme}}
.ap{position:absolute;left:64px;width:860px;font:500 36px/1.3 'Avenir Next';opacity:.92;z-index:5}
.foto{position:absolute;left:0;right:0;bottom:0;height:820px;background-size:cover;background-position:center 20%}
.foto:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,${COR.verde} 0%,rgba(14,59,52,.6) 30%,rgba(14,59,52,.08) 55%,rgba(14,59,52,.6) 80%,${COR.preto} 100%)}
.preco{position:absolute;left:64px;z-index:6;display:flex;align-items:flex-end;gap:22px}
.preco b{font:800 190px/0.82 'Avenir Next Condensed';color:${COR.ouro2};letter-spacing:-3px}.preco b small{font-size:80px;margin-right:6px}
.preco div{font:600 34px/1.25 'Avenir Next';padding-bottom:10px}
.pres{position:absolute;left:64px;z-index:6;background:${COR.creme};color:${COR.verde};font:700 32px/1 'Avenir Next';padding:16px 24px 18px;border-radius:12px}
.pe{position:absolute;left:58px;right:58px;bottom:54px;display:flex;align-items:center;gap:20px;z-index:8}
.ate{background:${COR.lar};color:#fff;font:800 40px/1 'Avenir Next Condensed';padding:14px 20px 16px;border-radius:10px;flex:none}
.cta{font:600 30px/1.2 'Avenir Next'}
.nota{position:absolute;left:58px;right:58px;bottom:18px;font:500 19px 'Avenir Next';opacity:.7;z-index:8}
.play,.seta{width:92px;height:92px;border-radius:50%;background:${COR.ouro};display:grid;place-items:center;flex:none}
.cal{position:absolute;left:64px;right:64px;top:700px;display:grid;grid-template-columns:repeat(7,1fr);gap:8px;z-index:5}
.cal div{height:92px;border-radius:8px;background:rgba(255,255,255,.07);font:600 22px 'Avenir Next';padding:8px 10px;color:rgba(255,255,255,.6);position:relative}
.cal div i{position:absolute;left:8px;right:8px;bottom:8px;font:700 17px/1.1 'Avenir Next';font-style:normal;color:#fff}
.cal .c{background:rgba(255,255,255,.18)}.cal .l{background:${COR.ouro};color:${COR.verde}}.cal .l i{color:${COR.verde}}.cal .f{background:${COR.lar};color:#fff}
.chips{position:absolute;left:64px;right:64px;top:720px;display:flex;flex-wrap:wrap;gap:16px;z-index:5}
.chips span{border:3px solid rgba(255,255,255,.85);border-radius:50px;padding:14px 30px 16px;font:600 40px/1 'Avenir Next'}
.chips span:nth-child(3n+1){background:${COR.ouro};border-color:${COR.ouro};color:${COR.verde}}
.lista{position:absolute;left:64px;top:730px;display:grid;gap:26px;z-index:5}
.lista div{display:flex;align-items:center;gap:26px;font:600 44px/1 'Avenir Next'}
.lista u{width:58px;height:58px;border:4px solid #fff;border-radius:10px;display:grid;place-items:center;text-decoration:none;font-size:42px;color:${COR.ouro}}
.lista .x{color:${COR.lar}}.lista .x u{border-color:${COR.lar}}
.cartao{position:absolute;left:150px;top:330px;width:780px;height:720px;background:${COR.creme};border-radius:10px;transform:rotate(-4deg);box-shadow:0 30px 60px rgba(0,0,0,.35);padding:90px 70px;z-index:4}
.cartao h1{position:static;color:${COR.verde};font-size:96px}.cartao h1 .a{background:${COR.ouro};color:${COR.verde};padding:2px 12px 6px;font-size:1em}
.cartao .cta{margin-top:46px;display:inline-block;background:${COR.verde};color:${COR.creme};padding:14px 24px;border-radius:40px;font-weight:700}
.punho{position:absolute;left:640px;top:980px;width:300px;height:150px;background:#fff;border-radius:70px;transform:rotate(-14deg);box-shadow:inset 0 -14px 0 #e9e2d6;z-index:5}
.luva{position:absolute;left:600px;top:900px;width:260px;height:190px;background:#fbfbf8;border-radius:120px 120px 90px 90px;transform:rotate(-14deg);z-index:5}
.neve{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.55) 2px,transparent 3px);background-size:70px 90px;opacity:.22}
.end{position:absolute;left:0;right:0;bottom:56px;text-align:center;color:${COR.creme};font:600 28px 'Avenir Next';z-index:6}`;
const IC={video:`<svg width="40" height="40" viewBox="0 0 24 24" fill="${COR.verde}"><path d="M7 4v16l13-8z"/></svg>`,carrossel:`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${COR.verde}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`};
const CAL=(()=>{const ev={5:'praia',12:'amigo secreto',17:'laser',18:'confra',19:'praia',24:'ceia'};let s='';['D','S','T','Q','Q','S','S'].forEach(d=>s+=`<div style="height:auto;background:none;font-weight:800;color:#fff">${d}</div>`);s+='<div style="background:none"></div>'.repeat(2);for(let i=1;i<=26;i++){const e=ev[i];s+=`<div class="${e==='laser'?'l':i===24?'f':e?'c':''}">${i}${e?`<i>${e==='laser'?'avaliação de laser':e}</i>`:''}</div>`}return s})();
export function html(p){
 if(p.tema==='carta') return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="carta"><div class="neve"></div><img class="logo" src="${LOGO}"><div class="selo">Natal Body dos Sonhos</div>
 <div class="cartao"><h1>${p.h.map(x=>`<span>${x}</span>`).join('')}<span class="a">${p.a}</span></h1><div class="cta">${p.cta}</div></div>
 <div class="end">Av. John Kennedy, 300 — Loja 3, Centro · Araruama</div></body>`;
 const n=p.h.length+(p.a.length>18?2:1), base=210+Math.round(p.sz*.98*n)+40;
 const oferta=!p.rt&&p.n!=='10'&&p.n!=='01';
 const extra=p.preco?`<div class="preco" style="top:${base+10}px"><b><small>R$</small>899</b><div>por área<br>10 sessões</div></div><div class="pres" style="top:${base+200}px">+ 2 áreas pequenas de presente, com 10 sessões cada</div>`:p.sessao?`<div class="preco" style="top:${base+10}px"><b><small>R$</small>89,90</b><div>por sessão<br>no pacote de 10</div></div><div class="pres" style="top:${base+200}px">R$ 899 por área · + 2 áreas pequenas de presente</div>`:
  p.cal?`<div class="cal">${CAL}</div>`:p.areas||p.masc?`<div class="chips" style="top:${p.masc?base+40:720}px">${(p.masc?['Tórax','Abdômen','Lombar','Barba','Cabeça']:['Virilha','Meia perna','Glúteos médios','Abdômen','Rosto','Barba','Cabeça','Tórax','Lombar']).map(x=>`<span>${x}</span>`).join('')}</div>`:
  p.lista?`<div class="lista">${[['Presente do amigo secreto',1],['Roupa da ceia',1],['Unha feita',1],['Avaliação de laser',0]].map(([t,ok])=>`<div class="${ok?'':'x'}"><u>${ok?'✓':''}</u>${t}</div>`).join('')}</div>`:'';
 const pe=`<div class="pe">${p.tipo!=='arte'?`<div class="${p.tipo==='video'?'play':'seta'}">${IC[p.tipo]}</div>`:''}${oferta?'<div class="ate">ATÉ 24/12</div>':''}<div class="cta">${p.rt?'Marque sua avaliação pelo link do perfil':'Avaliação gratuita pelo link do perfil'}</div></div>
 <div class="nota">${p.rt?'Procedimento sujeito a avaliação profissional prévia. · Av. John Kennedy, 300 — Loja 3, Centro, Araruama':oferta?'Valor por área. Consulte as áreas pequenas participantes. Sujeito a avaliação profissional.':'Av. John Kennedy, 300 — Loja 3, Centro, Araruama'}</div>`;
 return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${p.tema}">${p.foto?`<div class="foto" style="background-image:url(${foto(p.foto)})"></div>`:''}
 <img class="logo" src="${LOGO}">${oferta?'<div class="selo">Natal Body dos Sonhos</div>':''}
 <h1 style="font-size:${p.sz}px">${p.h.map(x=>`<span>${x}</span>`).join('')}<span class="a">${p.a}</span></h1>
 ${p.ap?`<div class="ap" style="top:${base}px">${p.ap}</div>`:''}${extra}${pe}</body>`;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const so=process.argv.slice(2); fs.mkdirSync(`${AQUI}/artes`,{recursive:true});
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1440}});
 for(const p of PECAS){ if(so.length&&!so.includes(p.n))continue; await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(150);
  const over=await pg.evaluate(()=>[...document.querySelectorAll('h1 span,.ap,.cal,.chips,.lista,.preco,.pres')].filter(e=>{const r=e.getBoundingClientRect();return r.right>1040||r.bottom>1300}).map(e=>e.className+':'+e.textContent.slice(0,30)+' '+Math.round(e.getBoundingClientRect().bottom)));
  if(over.length)console.log(p.n,'ESTOURA:',over.join(' | ')); await pg.screenshot({path:`${AQUI}/artes/${p.n}.jpg`,type:'jpeg',quality:88}); }
 const g=[...PECAS].reverse().map(p=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${AQUI}/artes/${p.n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
 await pg.setViewportSize({width:1200,height:2140}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start">${g}`); await pg.waitForTimeout(400); await pg.screenshot({path:`${AQUI}/artes/feed.jpg`,type:'jpeg',quality:85});
 await b.close();
}
