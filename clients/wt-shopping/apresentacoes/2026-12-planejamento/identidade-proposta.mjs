// Proposta de identidade de dezembro (referência de PH, 02/12) com a paleta da WT. Uso: node identidade-proposta.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade');
const require=createRequire(process.env.PW_DIR?path.join(process.env.PW_DIR,'package.json'):path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
export const LOGO=b64('logo-wt-shopping.png','image/png');
const FONTES=`@font-face{font-family:Lilita;src:url(${b64('fontes/LilitaOne.ttf','font/ttf')})}@font-face{font-family:Nunito;src:url(${b64('fontes/Nunito.ttf','font/ttf')});font-weight:200 1000}`;
export const COR={azul:'#1D3BD6',azul2:'#2B4FF0',lar:'#FF6B0F',lar2:'#FF8A3D',creme:'#FFF3E2',pessego:'#FFE2C2',tinta:'#1B2047'};
const pata=(x,y,s,r,c,o)=>`<svg class="pata" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;transform:rotate(${r}deg);opacity:${o}" viewBox="0 0 100 100" fill="${c}"><ellipse cx="50" cy="66" rx="24" ry="20"/><ellipse cx="22" cy="40" rx="10" ry="13"/><ellipse cx="40" cy="24" rx="10" ry="13"/><ellipse cx="60" cy="24" rx="10" ry="13"/><ellipse cx="78" cy="40" rx="10" ry="13"/></svg>`;
const CSS=`${FONTES}*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:Nunito;display:flex;flex-direction:column;align-items:center;gap:26px;padding:96px 44px 40px}
.creme{background:${COR.creme}}.lar{background:radial-gradient(900px 800px at 50% 30%,${COR.lar2},${COR.lar})}.azul{background:radial-gradient(900px 800px at 50% 30%,${COR.azul2},${COR.azul})}
.blob,.pata{position:absolute!important}.blob{border-radius:48% 52% 60% 40%/50% 45% 55% 50%}
.logo{position:absolute;right:56px;top:46px;width:120px;z-index:9}
h1{position:relative;text-align:center;font:400 104px/0.98 Lilita;z-index:5;text-wrap:balance;max-width:960px}
.creme h1{color:${COR.lar}}.creme h1 b{color:${COR.azul};font-weight:400}.lar h1,.azul h1{color:#fff}.lar h1 b{color:${COR.azul};font-weight:400}.azul h1 b{color:${COR.lar2};font-weight:400}
.pill{position:relative;margin-top:-6px;white-space:nowrap;background:${COR.azul};color:#fff;font:800 40px/1 Nunito;padding:14px 30px 16px;border-radius:14px;z-index:6}
.azul .pill{background:#fff;color:${COR.azul}}
.foto{position:absolute;left:0;right:0;bottom:0;height:66%;background-size:cover;z-index:1;-webkit-mask-image:radial-gradient(ellipse 80% 78% at 50% 88%,#000 50%,transparent 100%);mask-image:radial-gradient(ellipse 80% 78% at 50% 88%,#000 50%,transparent 100%)}
.vazio{display:grid;place-items:center;background:rgba(0,0,0,.10);text-align:center;padding:0 140px 120px}.vazio span{background:rgba(255,255,255,.92);color:${COR.tinta};font:800 30px/1.3 Nunito;padding:16px 26px;border-radius:16px}.creme .vazio{background:rgba(255,107,15,.10)}
.bar{position:absolute;left:44px;right:44px;bottom:40px;height:150px;border-radius:30px;background:${COR.azul};color:#fff;display:grid;grid-template-columns:1.25fr 0.7fr 1.25fr;align-items:center;z-index:8;padding:0 30px}
.lar .bar{background:${COR.lar};border:4px solid #fff}.azul .bar{background:#fff;color:${COR.azul}}
.bar>div{display:flex;align-items:center;gap:16px;font:700 26px/1.2 Nunito}.bar b{display:block;font:900 34px/1.1 Nunito}
.bar .mid{justify-content:center;border-left:2px solid rgba(255,255,255,.5);border-right:2px solid rgba(255,255,255,.5);height:96px}.azul .bar .mid{border-color:rgba(29,59,214,.3)}
.bar .mid img{width:92px}.ic{width:52px;height:52px;flex:none}
.tipo{position:absolute;left:44px;top:44px;width:76px;height:76px;border-radius:50%;background:#fff;display:grid;place-items:center;z-index:9;box-shadow:0 6px 16px rgba(0,0,0,.18)}
.tag{position:absolute;left:44px;bottom:220px;background:#fff;color:${COR.tinta};font:900 34px/1 Nunito;padding:14px 22px;border-radius:14px;z-index:5}
.natalbox{flex:1;align-self:stretch;margin:20px 46px 40px;border-radius:0;background:none;display:grid;place-items:center;text-align:center;color:#fff;padding:60px;font:700 46px/1.35 Nunito}
.natalbox small{display:block;margin-top:30px;font:800 32px/1.3 Nunito;color:${COR.lar2}}`;
const WA=c=>`<svg class="ic" viewBox="0 0 24 24" fill="${c}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.6-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;
const PIN=c=>`<svg class="ic" viewBox="0 0 24 24" fill="${c}"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`;
export const PROTO=[
 {n:'a',tema:'azul',h:'AGENDE A CASTRAÇÃO <b>DO SEU PET</b>',pill:'Clínica veterinária WT',pillTop:400,foto:'gatos.jpg',fpos:'center 0%',fsz:'150% auto',cta:'Agende pelo WhatsApp'},
 {n:'b',tema:'lar',h:'ACABOU A RAÇÃO? <b>TEM NA WT!</b>',pill:'Marcas pra cão e gato',pillTop:400,foto:'racao-zuppy.jpg',fpos:'30% 0%',fsz:'118% auto',cta:'Peça pelo WhatsApp'},
 {n:'c',tema:'creme',h:'NO CALOR, SUA PLANTA <b>PEDE CUIDADO</b>',pill:'Tudo pro seu jardim na WT',pillTop:400,vazio:'Foto real: canteiro ou vaso<br>no sol forte, da loja ou de cliente',fy:500,fh:600,cta:'Chame no WhatsApp'},
];
export function html(p){
 const branco=p.tema!=='creme', cp=branco?'rgba(255,255,255,1)':COR.lar;
 const patas=[[40,560,120,-20],[930,520,110,18],[70,1000,90,10],[920,1020,100,-14],[480,40,70,8]].map(([x,y,s,r])=>pata(x,y,s,r,branco?'#fff':COR.lar,branco?.16:.18)).join('');
 const blobs=p.tema==='creme'?`<div class="blob" style="left:-160px;top:-120px;width:620px;height:520px;background:${COR.pessego}"></div><div class="blob" style="right:-200px;bottom:120px;width:640px;height:600px;background:${COR.pessego}"></div>`:`<div class="blob" style="left:-180px;bottom:180px;width:600px;height:560px;background:rgba(255,255,255,.08)"></div><div class="blob" style="right:-160px;top:-140px;width:560px;height:520px;background:rgba(255,255,255,.08)"></div>`;
 const icc=p.tema==='azul'?COR.azul:'#fff';
 const foto=p.natal?`<div class="natalbox"><div>Que o nascimento de Jesus renove a esperança, a fé e o amor em cada lar.<small>A família WT deseja a todos os nossos clientes e amigos um Feliz Natal!</small></div></div>`:p.vazio?`<div class="foto vazio"><span>Foto: ${p.vazio}</span></div>`:`<div class="foto" style="background-image:url(${b64('fotos/'+p.foto,'image/jpeg')});background-position:${p.fpos};background-size:${p.fsz||'cover'}">${p.tag?`<div class="tag">${p.tag}</div>`:''}</div>`;
 return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${p.tema}">${blobs}${patas}
 ${p.tipo==='video'?`<div class="tipo"><svg width="34" height="34" viewBox="0 0 24 24" fill="${COR.azul}"><path d="M7 4v16l13-8z"/></svg></div>`:p.tipo==='carrossel'?`<div class="tipo"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="${COR.azul}" stroke-width="2.6"><rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10a3 3 0 0 1 3 3v10"/></svg></div>`:''}<h1>${p.h}</h1><div class="pill">${p.pill}</div>${foto}
 ${p.ress?`<div style="position:absolute;left:0;right:0;bottom:200px;text-align:center;z-index:9;font:700 24px Nunito;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.55)">${p.ress}</div>`:''}${p.natal?'':`<div class="bar"><div>${WA(icc)}<span>${p.cta}<b>(22) 99789-8072</b></span></div><div class="mid"><img src="${LOGO}" alt="WT Shopping"></div><div>${PIN(icc)}<span>Estrada do Morro Grande, s/n<br>Itatiquara · Araruama</span></div></div>`}</body>`;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1350}});
 for(const p of PROTO){ await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(200); await pg.screenshot({path:`${AQUI}/artes/proposta-${p.n}.jpg`,type:'jpeg',quality:88}); }
 const g=PROTO.map(p=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${AQUI}/artes/proposta-${p.n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
 await pg.setViewportSize({width:1500,height:625}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${g}`); await pg.waitForTimeout(300); await pg.screenshot({path:`${AQUI}/artes/proposta.jpg`,type:'jpeg',quality:85});
 await b.close();
}
