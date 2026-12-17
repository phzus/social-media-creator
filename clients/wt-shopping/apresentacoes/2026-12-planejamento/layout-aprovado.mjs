// Layout aprovado por PH em 14/12/2026 (arte do jardim, ref. referencias/2026-12-14-layout-aprovado-jardim.png).
// Vale pra todas as peças da WT a partir de 14/12. Uso: node layout-aprovado.mjs [num...]  → artes/NN.jpg (+ NN-s2..s7 no carrossel)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade');
const require=createRequire(process.env.PW_DIR?path.join(process.env.PW_DIR,'package.json'):path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
const LOGO=b64('logo-wt-shopping.png','image/png');
const F=w=>`@font-face{font-family:Poppins;font-weight:${{SemiBold:600,Bold:700,ExtraBold:800}[w]};src:url(${b64(`fontes/Poppins-${w}.ttf`,'font/ttf')})}`;
export const COR={lar:'#FF5A0F',azul:'#1C44E6',azul2:'#1B3FB4',creme:'#FDF0E4',pessego:'#FBDFC8',pata:'#F8C7A2',ama:'#FFC31F',tinta:'#1B2047'};
const pata=(x,y,s,r)=>`<svg class="pata" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;transform:rotate(${r}deg);opacity:.75" viewBox="0 0 100 100" fill="${COR.pata}"><ellipse cx="50" cy="66" rx="24" ry="20"/><ellipse cx="22" cy="40" rx="10" ry="13"/><ellipse cx="40" cy="24" rx="10" ry="13"/><ellipse cx="60" cy="24" rx="10" ry="13"/><ellipse cx="78" cy="40" rx="10" ry="13"/></svg>`;
const CSS=`${F('SemiBold')}${F('Bold')}${F('ExtraBold')}*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:${COR.creme};font-family:Poppins;display:flex;flex-direction:column;align-items:center;padding:16px 0 0}
.bl{position:absolute;border-radius:50%;background:${COR.pessego};opacity:.75}
.logo{width:214px;margin-bottom:-6px;position:relative;z-index:3}
h1{position:relative;z-index:3;margin-top:4px;text-align:center;max-width:930px;font:800 79px/1.16 Poppins;letter-spacing:-1px;color:#fff;text-wrap:balance}
h1 span{background:${COR.lar};padding:0 30px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.fx{position:relative;z-index:3;margin-top:22px;background:${COR.azul};color:#fff;text-align:center;text-transform:uppercase;font:600 36px/1.24 Poppins;padding:12px 40px 13px;max-width:740px;text-wrap:balance}
.ft{position:relative;z-index:2;margin-top:24px;width:792px;flex:1;max-height:540px;min-height:300px;margin-bottom:200px;border-radius:38px;background-size:cover;background-position:center;overflow:hidden}
.vz{display:grid;place-items:center;background:rgba(255,90,15,.10);text-align:center;padding:0 80px}.vz span{font:600 30px/1.3 Poppins;color:${COR.tinta};opacity:.75}
.play{position:absolute;right:26px;top:26px;width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.92);display:grid;place-items:center}
.tag{position:absolute;left:24px;bottom:24px;background:#fff;color:${COR.tinta};font:700 28px/1 Poppins;padding:13px 20px;border-radius:12px}
.rs{position:relative;z-index:4;margin:14px 0 200px;text-align:center;font:600 22px Poppins;color:${COR.tinta};opacity:.8}.com-rs .ft{margin-bottom:0}
.mio{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-bottom:200px;gap:0}.mio h1{margin-top:34px}.mio .rs{margin:30px 0 0}
.bar{position:absolute;left:37px;right:36px;bottom:60px;height:128px;border-radius:64px;background:${COR.azul2};z-index:5}
.bar .e{position:absolute;left:0;top:0;bottom:0;width:494px;border-radius:64px;background:${COR.lar};display:flex;align-items:center;gap:22px;padding-left:40px;color:#fff;font:700 19.5px/1.3 Poppins}
.bar svg{flex:none}.bar .t{position:absolute;left:512px;top:0;bottom:0;display:flex;align-items:center;gap:20px;color:#fff;font:700 19px/1.1 Poppins}.bar .t b{display:block;font:800 29px/1.15 Poppins}
.bar .sep{position:absolute;left:808px;top:28px;bottom:28px;width:2px;background:${COR.ama};opacity:.8}
.bar .bt{position:absolute;right:24px;top:26px;bottom:26px;width:166px;border-radius:40px;background:${COR.ama};display:flex;align-items:center;justify-content:center;gap:9px}
.num{position:relative;z-index:3;width:230px;height:230px;border-radius:50%;background:${COR.azul};color:#fff;display:grid;place-items:center;font:800 112px Poppins;box-shadow:0 0 0 14px ${COR.pessego}}
/* Fundo azul (PH, 17/12: carrossel de castração no fundo do planejamento de 02/12) */
.az{background:${COR.azul}}.az .bl{background:#fff;opacity:.06}.az .pata{opacity:.16!important;fill:#fff}
.az .logo{background:#fff;border-radius:34px;padding:10px 30px 8px;width:236px;margin-bottom:14px}
.az .fx{background:#fff;color:${COR.azul};border-radius:14px}
.az .num{background:#fff;color:${COR.azul};box-shadow:0 0 0 14px rgba(255,255,255,.18)}
.az .rs{color:#fff;opacity:.85}.az .vz{background:rgba(255,255,255,.1)}.az .vz span{color:#fff}
.az .bar{background:#14298F;box-shadow:0 10px 30px rgba(0,0,0,.18)}`;
const PIN=`<svg width="58" height="72" viewBox="0 0 24 30" fill="none" stroke="${COR.ama}" stroke-width="2.6"><path d="M12 2a8 8 0 0 0-8 8c0 6 8 13 8 13s8-7 8-13a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/><path d="M5 28h14" stroke-linecap="round"/></svg>`;
const FONE=`<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="${COR.ama}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.4v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.6 5.2 2 2 0 0 1 4.6 3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.6 10.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/><path d="M15 3h6v0M18 0.5 21 3l-3 2.5M21 8h-6M18 5.5 15 8l3 2.5"/></svg>`;
const IC=['<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>','<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="M10 13 21 3"/>','<path d="M4 4h16v12H9l-5 4z"/><path d="M8 8h8M8 12h5"/>','<path d="M6 3h12v18l-6-4.5L6 21z"/>'].map(p=>`<svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="${COR.tinta}" stroke-width="2.2" stroke-linejoin="round">${p}</svg>`).join('');
const fundo=`<div class="bl" style="left:-300px;top:-330px;width:820px;height:820px"></div><div class="bl" style="right:-330px;bottom:80px;width:820px;height:820px"></div>`
 +[[62,600,92,-12],[1000,560,86,14],[84,1030,74,8],[1012,1048,76,-10]].map(a=>pata(...a)).join('');
const rodape=`<div class="bar"><div class="e">${PIN}<span>Estrada do Morro Grande, s/n, R. Salomão, s/n – Fundos, Itatiquara, Araruama – RJ</span></div><div class="t">${FONE}<span>Nosso Atendimento:<b>22 99789-8072</b></span></div><div class="sep"></div><div class="bt">${IC}</div></div>`;
const h1=t=>`<h1>${t.split('|').map(l=>`<span>${l}</span>`).join('<br>')}</h1>`;
const PLAY=`<div class="play"><svg width="40" height="40" viewBox="0 0 24 24" fill="${COR.azul}"><path d="M7 4v16l13-8z"/></svg></div>`;
export function html(p){
 const foto=p.foto?`<div class="ft" style="background-image:url(${b64('fotos/'+p.foto,'image/jpeg')});background-position:${p.fpos||'center'}${p.fsz?';background-size:'+p.fsz:''}${p.fw?';width:'+p.fw+'px':''}">${p.tag?`<div class="tag">${p.tag}</div>`:''}${p.video?PLAY:''}</div>`
  :`<div class="ft vz"><span>Foto: ${p.vazio}</span>${p.video?PLAY:''}</div>`;
 const rs=p.rs?`<div class="rs">${p.rs}</div>`:'';
 if(p.interno) return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${p.az?'az':''}">${fundo}<img class="logo" src="${LOGO}"><div class="mio">${p.num?`<div class="num">${p.num}</div>`:''}${h1(p.h)}<div class="fx">${p.fx}</div>${rs}</div>${rodape}</body>`;
 return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body class="${p.rs?'com-rs':''} ${p.az?'az':''}">${fundo}<img class="logo" src="${LOGO}">${h1(p.h)}<div class="fx">${p.fx}</div>${foto}${rs}${rodape}</body>`;
}
// Copy = pecas.mjs (v3 aprovada em 02/12). Aqui só muda a caixa: headline em caixa normal, faixa azul em caixa alta.
export const PECAS=[
 {n:'05',d:'14/12',h:'Seu jardim precisa|de água. Não de|mais trabalho.',fx:'Mangueiras e acessórios para jardim é na WT!',vazio:'a mangueira da loja num jardim de verdade'},
 {n:'06',d:'16/12',video:1,h:'Tem clínica|veterinária aqui|em Itatiquara',fx:'Vem conhecer a clínica da WT',vazio:'a fachada da clínica da WT'},
 {n:'07',d:'18/12',video:1,h:'Cria cavalos em|Araruama e região?',fx:'Conheça as rações da WT',vazio:'os sacos de ração de cavalo na loja'},
 {n:'08',d:'21/12',h:'A virada do ano não|precisa ser um susto|pro seu pet',fx:'Converse com a veterinária antes do dia 31',vazio:'cão ou gato tranquilo em casa',foto:'vet-com-dois-caes.jpg',fpos:'center 24%',fw:600,az:1,rs:'Não use medicamentos sem orientação médico-veterinária.'},
 {n:'09',d:'23/12',video:1,h:'Vai receber a família|neste fim de ano?',fx:'Deixe o quintal em ordem com a WT',vazio:'a mão pegando um item de jardim na prateleira'},
 {n:'10',d:'25/12',h:'Feliz Natal!',fx:'A família WT deseja a todos um Feliz Natal',vazio:'equipe ou loja (real e autorizada)',foto:'equipe-loja-natal.jpg',fpos:'center 30%',fw:600},
 {n:'11',d:'28/12',h:'Vai castrar|seu pet?',fx:'5 perguntas pra fazer à veterinária',vazio:'cão ou gato real, de preferência da clínica',foto:'consulta-pre-castracao-vet.jpg',fpos:'center 37%',fw:600,az:1},
 {n:'12',d:'30/12',h:'Tudo pronto pra virada?|E a ração do seu pet?',fx:'Garanta a reposição antes do feriado',foto:'racao-zuppy-limpa.jpg',fpos:'45% 78%',fsz:'125% auto',tag:'Horário de fim de ano: [a confirmar]'},
 {n:'12b',d:'30/12',h:'Tudo pronto pra virada?|E a ração do seu pet?',fx:'Garanta a reposição antes do feriado',foto:'racao-zuppy-limpa.jpg',fpos:'45% 78%',fsz:'125% auto'}, // sem horário confirmado
];
export const CARROSSEL_11=[
 ['01','Como vai ser|a avaliação?','Entenda o que precisa ser avaliado antes da cirurgia'],
 ['02','Meu pet vai|precisar de exames?','Pergunte quais exames podem ser necessários'],
 ['03','Como devo|preparar meu pet?','Esclareça as orientações específicas pra ele'],
 ['04','Como vai ser|a recuperação?','Entenda os cuidados necessários em casa'],
 ['05','Quando é|o retorno?','Converse sobre o acompanhamento depois da cirurgia'],
 ['','Ainda tem dúvidas|sobre castração?','Agende uma avaliação veterinária na WT pelo WhatsApp'],
];
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const so=process.argv.slice(2); const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1350}});
 const shot=async(p,arq)=>{ await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(150);
  const o=await pg.evaluate(()=>{const f=document.querySelector('.ft'),r=document.querySelector('.bar').getBoundingClientRect();return f&&f.getBoundingClientRect().bottom>r.top-10?'foto encosta no rodapé':''}); if(o)console.log(arq,o);
  await pg.screenshot({path:`${AQUI}/artes/${arq}.jpg`,type:'jpeg',quality:88}); };
 for(const p of PECAS){ if(so.length&&!so.includes(p.n))continue; await shot(p,p.n);
  if(p.n==='11') for(const [i,[num,h,fx]] of CARROSSEL_11.entries()) await shot({h,fx,num,interno:1,az:1,rs:i===5?'Conteúdo geral, não substitui a orientação da veterinária.':''},`11-s${i+2}`); }
 await b.close(); console.log('ok');
}
