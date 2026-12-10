// Protótipos 1080x1440 das peças de dezembro da Atlas ("papel e marinho"). Uso: node artes.mjs [num...]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { PECAS } from './pecas.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade');
const require=createRequire(process.env.PW_DIR?path.join(process.env.PW_DIR,'package.json'):path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
export const LOGO=b64('logo-selo.png','image/png');
const foto=n=>b64(`fotos/${n}.jpg`,'image/jpeg');
// petróleo = azul do logo; marinho = fundo de sexta; claro = azul-claro das artes da Atlas; papel = segunda (frio, pra não parecer o creme da Mestre)
export const COR={petroleo:'#004579',marinho:'#06263F',marinho2:'#0B3A5E',claro:'#4FA3FF',claro2:'#1F6FD6',papel:'#ECEFF1',tinta:'#0A2540'};
const CSS=`*{box-sizing:border-box;margin:0}body{width:1080px;height:1440px;overflow:hidden;position:relative;font-family:'Avenir Next',sans-serif;color:var(--fg);background:var(--bg)}
.papel{--fg:${COR.tinta};--bg:${COR.papel};--it:${COR.claro2};--pill:${COR.tinta};--pillfg:#fff;--fade:${COR.papel}}
.marinho{--fg:#fff;--bg:radial-gradient(900px 700px at 80% 20%,${COR.marinho2},${COR.marinho} 70%);--it:${COR.claro};--pill:${COR.claro};--pillfg:${COR.marinho};--fade:${COR.marinho}}
.foto-t{--fg:#fff;--bg:${COR.marinho};--it:${COR.claro};--pill:${COR.claro};--pillfg:${COR.marinho}}
.logo{position:absolute;left:60px;top:56px;width:108px;height:108px;z-index:9}
.tag{position:absolute;right:60px;top:96px;font:600 22px/1 'Avenir Next';letter-spacing:4px;text-transform:uppercase;opacity:.75;z-index:9}
.quadro{position:absolute;right:60px;top:84px;background:${COR.tinta};color:#fff;font:600 22px/1 'Avenir Next';letter-spacing:3px;text-transform:uppercase;padding:14px 22px 15px;z-index:9}
.quadro:before{content:'';display:inline-block;width:12px;height:12px;border-radius:50%;background:${COR.claro};margin-right:12px;vertical-align:1px}
h1{position:absolute;left:64px;right:64px;top:228px;font-family:'Bodoni 72';font-weight:400;line-height:1.04;letter-spacing:-.5px;z-index:5}
h1 span{display:block}h1 em{font-family:'Didot','Bodoni 72';font-style:italic;color:var(--it)}
h1.big em{display:block;font-size:330px;line-height:.86;margin-top:-6px}
.ap{position:absolute;left:66px;width:820px;font:500 33px/1.32 'Avenir Next';z-index:5;opacity:.9}
.foto{position:absolute;left:0;right:0;bottom:0;height:820px;background-size:cover;z-index:1;
 -webkit-mask-image:linear-gradient(180deg,transparent 0,#000 34%,#000 74%,transparent 100%)}
.foto-t .foto{height:1440px;-webkit-mask-image:none}
.foto-t .foto:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,38,63,.92) 0%,rgba(6,38,63,.7) 38%,rgba(6,38,63,.15) 62%,rgba(6,38,63,.85) 100%)}
.pe{position:absolute;left:60px;right:60px;bottom:58px;display:flex;align-items:center;gap:18px;z-index:8}
.cta{background:var(--pill);color:var(--pillfg);font:700 30px/1 'Avenir Next';padding:20px 30px 21px;border-radius:999px}
.arr{font:600 26px/1 'Avenir Next';letter-spacing:1px;opacity:.85}
.ic{width:80px;height:80px;border-radius:50%;border:3px solid currentColor;display:grid;place-items:center;flex:none}
.user{margin-left:auto;font:600 22px/1 'Avenir Next';opacity:.8;letter-spacing:.5px}

.nota{position:absolute;left:0;right:0;bottom:170px;height:560px;z-index:2;display:flex;align-items:center;justify-content:center;gap:70px;padding-right:40px}
.nota .dez{position:relative;font:400 470px/1 'Bodoni 72';color:rgba(255,255,255,.92);letter-spacing:-10px}
.nota .dez svg{position:absolute;left:-30px;top:40%;width:115%;height:160px;overflow:visible}
.nota .dois{font:italic 400 330px/1 'Didot','Bodoni 72';color:var(--it);transform:rotate(-8deg) translate(36px,40px)}
.papel .pe{color:${COR.tinta}}.papel .user,.papel .arr{color:${COR.tinta}}
.papel .pe:before{content:'';position:absolute;left:-60px;right:-60px;bottom:-58px;height:200px;background:linear-gradient(180deg,rgba(236,239,241,0),rgba(236,239,241,.92) 55%);z-index:-1}`;
const IC={video:`<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>`,carrossel:`<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`};
export function html(p){
 const sz=p.sz||(p.h.some(x=>x.length>20)?84:96);
 const linhas=p.big?1:p.h.length+1; const base=228+Math.round(sz*1.04*linhas)+(p.big?300:38);
 const tema=p.tema==='foto'?'foto-t':p.tema;
 const pe=`<div class="pe">${p.tipo!=='arte'?`<div class="ic">${IC[p.tipo]}</div>`:''}${p.cta?`<div class="cta">${p.cta}</div>`:p.tipo==='carrossel'?'<div class="arr">ARRASTA PRO LADO</div>':''}<div class="user">@__atlas.corretora</div></div>`;
 return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${tema}">
 ${p.nota?`<div class="nota"><div class="dez">10<svg viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M4 44 C 80 20, 190 34, 296 8" stroke="${COR.claro}" stroke-width="14" fill="none" stroke-linecap="round"/></svg></div><div class="dois">2</div></div>`:`<div class="foto" style="background-image:url(${foto(p.foto)});background-position:${p.pos||'center'}"></div>`}
 <img class="logo" src="${LOGO}">${p.selo?`<div class="quadro">${p.selo}</div>`:'<div class="tag">Dezembro sem susto</div>'}
 <h1 class="${p.big?'big':''}" style="font-size:${sz}px">${p.h.map(x=>`<span>${x}</span>`).join('')}<em>${p.a}</em></h1>
 ${p.ap?`<div class="ap" style="top:${base}px">${p.ap}</div>`:''}${pe}</body>`;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const so=process.argv.slice(2); fs.mkdirSync(`${AQUI}/artes`,{recursive:true});
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1440}});
 for(const p of PECAS){ if(so.length&&!so.includes(p.n))continue; await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(150);
  const over=await pg.evaluate(()=>[...document.querySelectorAll('h1 span,h1 em,.ap')].filter(e=>{const r=e.getBoundingClientRect();return r.right>1030||r.bottom>1250}).map(e=>e.tagName+':'+e.textContent.slice(0,30)+' '+Math.round(e.getBoundingClientRect().right)+'x'+Math.round(e.getBoundingClientRect().bottom)));
  if(over.length)console.log(p.n,'ESTOURA:',over.join(' | ')); await pg.screenshot({path:`${AQUI}/artes/${p.n}.jpg`,type:'jpeg',quality:88}); }
 const g=[...[...PECAS].reverse().map(p=>p.n),'antigo-1'].map(n=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${AQUI}/artes/${n}.jpg`).toString('base64')}" style="width:100%;display:block;${n.startsWith('antigo')?'opacity:.55':''}">`).join('');
 await pg.setViewportSize({width:1200,height:1610}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start">${g}`); await pg.waitForTimeout(400); await pg.screenshot({path:`${AQUI}/artes/feed.jpg`,type:'jpeg',quality:85});
 await b.close();
}
