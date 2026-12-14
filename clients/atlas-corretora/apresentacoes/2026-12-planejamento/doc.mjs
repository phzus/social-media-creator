// Documento do cliente (HTML + PDF A4 deitado). Uso: PW_DIR=<pasta com @playwright/test> node doc.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { PECAS,SEM } from './pecas.mjs'; import { LOGO,COR } from './artes.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)), ID=path.join(AQUI,'../../identidade'), SAIDA=path.join(AQUI,'..');
const require=createRequire(process.env.PW_DIR?path.join(process.env.PW_DIR,'package.json'):path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'at-'));
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const mini=(src,w,q=78)=>{const o=path.join(tmp,path.basename(src)+w+'.jpg');try{execFileSync('sips',['-s','format','jpeg','-s','formatOptions',String(q),'--resampleWidth',String(w),src,'--out',o],{stdio:'ignore'});return b64(o,'image/jpeg')}catch{return b64(src,'image/jpeg')}};
const ANT=['antigo-1'];
const vars=[...PECAS.map(p=>p.n),...ANT].map(n=>`--i${n}:url(${mini(`${AQUI}/artes/${n}.jpg`,640)})`).join(';');
const capaFoto=mini(`${ID}/fotos/conversivel.jpg`,1600,74);
const lone=b64(path.join(AQUI,'../../../../shared/identidade-lone/lone-midia-logo-branco-azul.png'),'image/png');
const IC={carrossel:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10a3 3 0 0 1 3 3v10" fill="none" stroke="#fff" stroke-width="2.4"/></svg>',video:'<svg viewBox="0 0 24 24"><path d="M6 3.5v17l15-8.5z"/></svg>',arte:''};
const P=Object.fromEntries(PECAS.map(p=>[p.n,p]));
const art=(n,c='')=>P[n]?`<div class="art ${c}" role="img" aria-label="Arte de ${P[n].d}: ${[...P[n].h,P[n].a].join(' ')}" style="background-image:var(--i${n})">${c==='g'?`<i>${IC[P[n].tipo]}</i>`:''}</div>`:`<div class="art ${c} ant" role="img" aria-label="Post que já está no ar" style="background-image:var(--i${n})"></div>`;
const FT={arte:'Arte única',carrossel:'Carrossel, 6 slides',video:'Animação'};
const DIA={seg:'segunda',qua:'quarta',sex:'sexta'};
const VAZIO={'2seg':'07/12 · já no ar','2qua':'','5qua':'30/12 · Réveillon, só stories','5sex':''};
const linhas=[2,3,4,5].map(s=>{const ps=PECAS.filter(p=>p.sem===s);const cel=d=>{const p=ps.find(p=>p.dia===d);return p?`<div class="cel">${art(p.n)}<div><b>${p.d}</b><span>${p.eq}</span></div></div>`:`<div class="cel vazio"><span class="nat">${VAZIO[s+d]||''}</span></div>`};return `<div class="sem"><div class="semt"><b>${SEM[s][1]}</b><span>${SEM[s][0]}</span></div>${cel('seg')}${cel('qua')}${cel('sex')}</div>`}).join('');
const par=t=>t.split('\n\n').map(x=>`<p>${x.replace(/\n/g,'<br>')}</p>`).join('');
const cards=PECAS.map(p=>{const dois=p.slides||p.video;return `<article class="card">${art(p.n)}<div class="ct"><div class="cab"><b>${p.d}</b><span>${DIA[p.dia]}</span><em>${p.ft||FT[p.tipo]}</em>${p.selo?`<em class="q">Quadro: ${p.selo}</em>`:''}</div><h3>${p.eq}</h3><p class="obj">${p.obj}</p><div class="leg ${dois?'duas':''}">${dois?`<div><b>${p.slides?'Slides':(p.vlabel||'Animação')}</b>${p.slides?`<ol class="sl">${p.slides.map(x=>`<li>${x}</li>`).join('')}</ol>`:`<p>${p.video}</p>`}</div><div><b>Legenda</b>${par(p.leg)}</div>`:par(p.leg)}</div></div></article>`}).join('');
const html=`<title>Dezembro da Atlas Corretora</title>
<style>
:root{--mar:${COR.marinho};--pet:${COR.petroleo};--claro:${COR.claro};--claro2:${COR.claro2};--papel:#f6f7f8;--tinta:${COR.tinta};--cinza:#5b6672;--linha:#dfe3e7;${vars}}
*{box-sizing:border-box}body{background:var(--papel);color:var(--tinta);font:400 16px/1.5 'Avenir Next',Arial,sans-serif;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,p{margin:0}h1,h2{font-family:'Bodoni 72',Georgia,serif;font-weight:400;line-height:1.02;text-wrap:balance}h1 em,h2 em{color:var(--claro2)}
.in{max-width:1120px;margin:0 auto;padding:0 24px}
.capa{background:linear-gradient(100deg,rgba(6,38,63,.98) 12%,rgba(6,38,63,.88) 46%,rgba(6,38,63,.1) 100%),url(${capaFoto}) 70% 60%/cover;color:#fff}
.capa .in{padding-block:52px 46px;display:grid;gap:24px}.capa .lg{height:96px;justify-self:start}
.capa .selo{justify-self:start;color:var(--claro);font-weight:600;letter-spacing:4px;font-size:14px;text-transform:uppercase}
.capa h1{font-size:clamp(54px,8vw,104px);max-width:9em}.capa h1 em{color:var(--claro)}.capa p{font-size:20px;max-width:30em;opacity:.92}
.capa .lone{height:28px;justify-self:start;margin-top:18px}
section{padding-block:54px}section+section{border-top:1px solid var(--linha)}
h2{font-size:clamp(36px,4.6vw,54px);margin-bottom:10px}.sub{font-size:18px;color:var(--cinza);max-width:42em;margin-bottom:26px}
.tres{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:30px}.tres h3{font:400 28px/1.08 'Bodoni 72',serif;margin-bottom:8px}.tres h3 em{color:var(--claro2)}
.art{position:relative;aspect-ratio:3/4;background-size:cover;background-position:center;width:100%}.art.ant{opacity:.5}.art i{position:absolute;right:5px;top:4px;width:15px;height:15px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}.art i svg{width:100%;display:block;fill:#fff}
.prev{display:grid;grid-template-columns:minmax(0,440px) minmax(0,1fr);gap:56px;align-items:start}
.fone{background:#fff;border:1px solid var(--linha);border-radius:26px;overflow:hidden;box-shadow:0 18px 50px rgba(6,38,63,.14)}
.ig{display:grid;grid-template-columns:80px 1fr;gap:16px;padding:20px 18px 14px;align-items:center}.av{width:80px;height:80px;border-radius:50%;overflow:hidden}.av img{width:100%;display:block}
.ig b{display:block;font-size:17px}.ig span{display:block;font-size:14px;color:var(--cinza);line-height:1.35}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.regras{display:grid;gap:18px}.regras b{display:block;font-size:19px}.regras p{color:var(--cinza);max-width:32em}
.sem{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr;gap:16px;align-items:center;padding-block:14px;border-top:1px solid var(--linha)}.sem.th{border:0;padding-block:0 8px;font-weight:700}
.semt b{display:block;font:400 25px/1.05 'Bodoni 72',serif}.semt span{color:var(--cinza);font-size:15px}.nat{color:var(--cinza);font-size:14px}
.cel{display:grid;grid-template-columns:62px minmax(0,1fr);gap:12px;align-items:center;font-size:14px;line-height:1.3}.cel b{display:block;font-size:16px}.cel span{color:var(--cinza)}.cel.vazio{display:block}
.cards{display:grid;gap:40px}.card{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:34px;align-items:start}
.cab{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:8px}.cab b{font:400 32px/1 'Bodoni 72',serif}.cab span{color:var(--cinza)}.cab em{font-style:normal;font-weight:600;font-size:13px;background:#dcebfb;color:#0b3a66;padding:3px 10px}.cab em.q{background:var(--mar);color:#fff}
.card h3{font-size:21px;line-height:1.2;margin-bottom:4px}.obj{color:var(--cinza);margin-bottom:14px}.leg{border-top:1px solid var(--linha);padding-top:12px;display:grid;gap:8px;max-width:40em}
.duas{grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:26px;max-width:none}.duas>div{display:grid;gap:7px;align-content:start}.sl{margin:0;padding-left:22px;display:grid;gap:4px}
.lista{display:grid;gap:13px;padding:0;margin:0;list-style:none;max-width:52em}.lista li{display:grid;grid-template-columns:26px 1fr;gap:12px}.lista li:before{content:"";width:18px;height:18px;border:2px solid var(--claro2);margin-top:4px}
.nota{color:var(--cinza);font-size:14px;margin-top:22px}
@media screen and (max-width:820px){.prev{grid-template-columns:1fr}.card{grid-template-columns:1fr;gap:16px}.card .art{max-width:340px}.sem{grid-template-columns:1fr}.sem.th{display:none}.cel.vazio{display:none}}
@page{size:A4 landscape;margin:0}
@media print{body{background:#fff;font-size:10.4pt}.in{max-width:none;padding:0 14mm!important}
 section,.capa{break-before:page;page-break-before:always;break-inside:avoid;border:0!important;padding-block:11mm 0}.capa{min-height:209.5mm;break-before:auto;display:grid;align-items:center}.capa .in{width:100%}
 h2{font-size:30pt;margin-bottom:2mm}.sub{font-size:12pt;margin-bottom:5mm}
 .prev{grid-template-columns:86mm 1fr;gap:16mm}.fone{box-shadow:none}.ig{padding:3mm 5mm 2.5mm;grid-template-columns:13mm 1fr}.av{width:13mm;height:13mm}.ig span{font-size:8.5pt}
 .regras{gap:3mm}.regras b{font-size:13pt}.regras p{font-size:11pt}.sem{padding-block:1.8mm}.tres{gap:8mm}.tres p{font-size:10.5pt}.semt b{font-size:16pt}.cel{font-size:9.4pt;grid-template-columns:15mm 1fr}.sem .cel .art{width:15mm}
 .pecas{break-inside:auto;padding-block:12mm 0}.cards{display:block}.card{grid-template-columns:60mm 1fr;gap:9mm;height:86mm;break-inside:avoid;margin:0 0 6mm}.card .art{height:80mm;width:60mm}.leg.duas{grid-template-columns:104mm 1fr;gap:7mm;font-size:8.9pt;line-height:1.3}.leg.duas p,.leg.duas li{line-height:1.3}.leg{gap:1.3mm;padding-top:2.2mm;max-width:none;font-size:10pt;line-height:1.38}.obj{margin-bottom:2.2mm}
 .card:nth-child(2n){break-after:page;page-break-after:always;margin-bottom:0}.card:last-child{break-after:auto}.card:nth-child(2n+1):not(:first-child){margin-top:12mm}.pecas .head{display:none}
 .lista{font-size:12.5pt;gap:4mm;max-width:none}.nota{font-size:10.5pt}}
</style>
<div class="capa"><div class="in"><img class="lg" src="${LOGO}" alt="Atlas Corretora de Seguros"><div class="selo">Dezembro sem susto</div><h1>Planejamento de <em>dezembro</em></h1><p>8 publicações: 3 artes, 3 carrosséis e 2 vídeos gravados por vocês. O carro na estrada, a equipe da Atlas, a casa vazia nas férias e o nosso ano com vocês. Versão atualizada em 14/12.</p><img class="lone" src="${lone}" alt="Lone Mídia"></div></div>
<section><div class="in"><h2>Como o mês <em>funciona</em></h2><p class="sub">Abre no dia 11 com a frase de vocês, “O maior presente que você pode dar é a segurança”, e volta a ela no Natal. As chamadas levam pro direct e pro link da bio.</p>
<div class="tres"><div><h3>14 a 18/12: <em>estrada</em></h3><p>Quem vai viajar de carro nas férias. Um carrossel leve com os “D” de dezembro, que fecha chamando pra Atlas analisar o seguro. Na quarta, a trend “ele é um 10, mas…” em vídeo gravado por vocês, chamando pra cotar o seguro auto. Na sexta, a dúvida do guincho na estrada, com a Atlas conferindo a apólice.</p></div><div><h3>21 a 25/12: <em>quem cuida de você</em></h3><p>Na segunda, a equipe da Atlas se apresenta, com rosto e nome. Na quarta, o vídeo gravado por vocês com o atendimento do início ao fim, num seguro residencial pra quem vai viajar. No dia 25, a homenagem de Natal, sem venda.</p></div><div><h3>28/12: <em>o nosso ano com você</em></h3><p>Uma retrospectiva com o que a Atlas cuidou em 2026: a viagem pra ver a família, a casa no seguro no feriado, a dúvida respondida no direct. Com a foto da equipe na capa.</p></div></div>
<div style="margin-top:32px"><div class="sem th"><div>Semana</div><div>Segunda</div><div>Quarta</div><div>Sexta</div></div>${linhas}</div></div></section>
<section><div class="in"><div class="prev"><div class="fone"><div class="ig"><div class="av"><img src="${LOGO}" alt=""></div><div><b>__atlas.corretora</b><span>Atlas Corretora de Seguros<br>O seu mundo em segurança!</span></div></div><div class="grid">${[...PECAS].reverse().map(p=>art(p.n,'g')).join('')}${ANT.map(n=>art(n,'g')).join('')}</div></div>
<div><h2>Prévia do <em>feed</em></h2><p class="sub">O perfil no fim do mês, do mais novo pro mais antigo. Em cinza, o que já está no ar.</p><div class="regras">
<div><b>A marca continua, o feed se organiza</b><p>O azul, o branco, a letra serifada e o selo da Atlas ficam. O que muda é a ordem: cada dia da semana tem a sua cara.</p></div>
<div><b>Segunda clara, sexta azul</b><p>Segunda é dia de conteúdo leve, em fundo claro. Sexta é dia de chamar pra cotar, em azul profundo. A quarta é vídeo: animação ou gravação de vocês.</p></div>
<div><b>O fim da frase em itálico azul</b><p>No lugar da tarja em todas as artes. A frase fica mais leve e o perfil, mais reconhecível de longe.</p></div>
<div><b>Selo e rodapé sempre no mesmo lugar</b><p>Selo da Atlas no alto à esquerda, o tema do mês à direita e, embaixo, a chamada e o @.</p></div>
<div><b>Gente de verdade</b><p>A equipe da Atlas no carrossel, no vídeo e na retrospectiva. Onde não tem pessoa, foto de situação real: estrada, presente, a mala na porta.</p></div></div>
<p class="nota">As imagens são protótipos com fotos de banco. O designer finaliza cada arte.</p></div></div></div></section>
<section class="pecas"><div class="in"><div class="head"><h2>As 8 <em>publicações</em></h2><p class="sub">Arte, objetivo e texto de cada uma.</p></div><div class="cards">${cards}</div></div></section>
<section><div class="in"><h2>O que precisamos <em>de vocês</em></h2><p class="sub">As publicações começaram na sexta, 11/12.</p><ul class="lista">
<li><span>Aprovação desta versão ajustada.</span></li>
<li><span>A regra da cesta de Natal: vale pra qualquer seguro? Até 31/12? Como o cliente recebe? A arte do dia 11 já fala da cesta, e no direct a gente explica as condições.</span></li>
<li><span>Até terça, 15/12, 17h: o vídeo “ele é um 10, mas…”, gravado pelo roteiro que mandamos junto. Se não chegar, a quarta sai com a arte da nota.</span></li>
<li><span>Até quarta, 16/12: foto de cada pessoa da equipe (do peito pra cima, com luz natural), nome, função e uma frase sobre o que faz no dia a dia. Se tiver uma foto de todo mundo junto, ela vira a capa.</span></li>
<li><span>Até sexta, 18/12: as imagens e a narração do vídeo do atendimento, gravadas pelo roteiro que mandamos junto. Na tela, só dados de teste, nada de cliente real. A referência do áudio contínuo que vocês comentaram ajuda a gente na edição.</span></li>
<li><span>O logo em arquivo grande (PDF, SVG ou PNG em alta). O que temos é pequeno pro feed novo.</span></li>
<li><span>Quem responde o direct de 24/12 a 01/01, e se o link da bio (linktr.ee/atlascorretora) leva direto pra cotação.</span></li>
<li><span>Se podemos arquivar a arte da Black Week que saiu com “até 50%” no seguro empresarial. A condição era de até 15%.</span></li></ul>
<p class="nota">No dia 30/12, véspera do Réveillon, a mensagem de fim de ano vai nos stories.</p></div></section>`;
const base='2026-12-14-planejamento-dezembro';
const doc=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${html}</body></html>`;
fs.writeFileSync(`${SAIDA}/${base}.html`,doc);
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1200,height:850}});
await pg.setContent(doc,{waitUntil:'load'}); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(600);
await pg.pdf({path:`${SAIDA}/${base}.pdf`,preferCSSPageSize:true,printBackground:true}); await b.close();
console.log(`${SAIDA}/${base}.pdf`);
