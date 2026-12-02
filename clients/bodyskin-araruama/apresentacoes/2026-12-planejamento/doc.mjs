// Documento do cliente (HTML + PDF A4 deitado). Uso: node doc.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { PECAS,SEM } from './pecas.mjs'; import { LOGO,COR } from './artes.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)), ID=path.join(AQUI,'../../identidade'), SAIDA=path.join(AQUI,'..');
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bs-'));
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const mini=(src,w,q=78)=>{const o=path.join(tmp,path.basename(src)+w+'.jpg');try{execFileSync('sips',['-s','format','jpeg','-s','formatOptions',String(q),'--resampleWidth',String(w),src,'--out',o],{stdio:'ignore'});return b64(o,'image/jpeg')}catch{return b64(src,'image/jpeg')}};
const vars=PECAS.map(p=>`--i${p.n}:url(${mini(`${AQUI}/artes/${p.n}.jpg`,640)})`).join(';');
const capaFoto=mini(`${ID}/fotos/procedimento-laser.jpg`,1400,74);
const lone=b64(path.join(AQUI,'../../../../shared/identidade-lone/lone-midia-logo-branco-azul.png'),'image/png');
const IC={carrossel:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10a3 3 0 0 1 3 3v10" fill="none" stroke="#fff" stroke-width="2.4"/></svg>',video:'<svg viewBox="0 0 24 24"><path d="M6 3.5v17l15-8.5z"/></svg>',arte:''};
const P=Object.fromEntries(PECAS.map(p=>[p.n,p]));
const art=(n,c='')=>`<div class="art ${c}" role="img" aria-label="Arte de ${P[n].d}: ${[...P[n].h,P[n].a].join(' ')}" style="background-image:var(--i${n})">${c==='g'?`<i>${IC[P[n].tipo]}</i>`:''}</div>`;
const FT={arte:'Arte única',carrossel:'Carrossel, 6 slides',video:'Vídeo'};
const DIA={seg:'segunda',qua:'quarta',sex:'sexta'};
const linhas=[1,2,3,4,5].map(s=>{const ps=PECAS.filter(p=>p.sem===s);const cel=d=>{const p=ps.find(p=>p.dia===d);return p?`<div class="cel">${art(p.n)}<div><b>${p.d}</b><span>${p.eq}</span></div></div>`:`<div class="cel vazio">${s===4&&d==='sex'?'<span class="nat">25/12 · Natal, sem post</span>':''}</div>`};return `<div class="sem"><div class="semt"><b>${SEM[s][0]}</b><span>${SEM[s][1]}</span></div>${cel('seg')}${cel('qua')}${cel('sex')}</div>`}).join('');
const par=t=>t.split('\n\n').map(x=>`<p>${x.replace(/\n/g,'<br>')}</p>`).join('');
const cards=PECAS.map(p=>{const dois=p.slides||p.video;return `<article class="card">${art(p.n)}<div class="ct"><div class="cab"><b>${p.d}</b><span>${DIA[p.dia]}</span><em>${FT[p.tipo]}</em>${p.rt?'<em class="rt">Precisa do OK da responsável técnica</em>':''}</div><h3>${p.eq}</h3><p class="obj">${p.obj}</p><div class="leg ${dois?'duas':''}">${dois?`<div><b>${p.slides?'Slides':'Vídeo'}</b>${p.slides?`<ol class="sl">${p.slides.map(x=>`<li>${x}</li>`).join('')}</ol>`:`<p>${p.video}</p>`}</div><div><b>Legenda</b>${par(p.leg)}</div>`:par(p.leg)}</div></div></article>`}).join('');
const html=`<title>Dezembro da BodySkin Araruama</title>
<style>
:root{--verde:${COR.verde};--ouro:${COR.ouro};--lar:${COR.lar};--papel:${COR.creme};--tinta:${COR.preto};--cinza:#5b6a64;--linha:#e2d7c2;${vars}}
*{box-sizing:border-box}body{background:var(--papel);color:var(--tinta);font:400 16px/1.5 'Avenir Next',Arial,sans-serif;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,p{margin:0}h2{color:var(--verde)}h1,h2{font-family:'Avenir Next Condensed','Arial Narrow',sans-serif;font-weight:800;line-height:1;text-wrap:balance}
.in{max-width:1120px;margin:0 auto;padding:0 24px}
.capa{position:relative;overflow:hidden;background:linear-gradient(100deg,rgba(11,47,41,.98) 10%,rgba(14,59,52,.9) 45%,rgba(14,59,52,.25) 100%),url(${capaFoto}) 85% 30%/cover;color:${COR.creme}}
.capa:after{content:'Natal Body dos Sonhos';position:absolute;right:-120px;top:60px;width:520px;transform:rotate(38deg);background:${COR.ouro};color:${COR.verde};text-align:center;padding:12px 0 14px;font:italic 400 24px/1 Didot,serif;box-shadow:inset 0 4px 0 ${COR.ouro2},inset 0 -4px 0 #a8833a}
.capa .in{padding-block:52px 46px;display:grid;gap:24px}.capa .lg{height:76px;justify-self:start;mix-blend-mode:lighten}
.capa .selo{justify-self:start;color:var(--ouro);font:italic 400 26px/1 Didot,serif}
.capa h1{font-size:clamp(50px,8vw,96px);max-width:9em}.capa h1 span{background:var(--ouro);color:var(--verde);padding:0 12px;-webkit-box-decoration-break:clone;box-decoration-break:clone}.capa p{font-size:20px;max-width:30em}
.capa .lone{height:28px;justify-self:start;margin-top:18px}
section{padding-block:54px}section+section{border-top:1px solid var(--linha)}
h2{font-size:clamp(34px,4.6vw,50px);margin-bottom:10px}.sub{font-size:18px;color:var(--cinza);max-width:42em;margin-bottom:26px}
.tres{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:30px}.tres h3{font:800 28px/1.05 'Avenir Next Condensed';margin-bottom:8px}.tres h3 i{font-style:normal;background:var(--ouro);padding:0 8px 2px}
.art{position:relative;aspect-ratio:3/4;background-size:cover;background-position:center;width:100%}.art i{position:absolute;right:5px;top:4px;width:15px;height:15px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}.art i svg{width:100%;display:block;fill:#fff}
.prev{display:grid;grid-template-columns:minmax(0,440px) minmax(0,1fr);gap:56px;align-items:start}
.fone{background:#fff;border:1px solid var(--linha);border-radius:26px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.14)}
.ig{display:grid;grid-template-columns:80px 1fr;gap:16px;padding:20px 18px 14px;align-items:center}.av{width:80px;height:80px;border-radius:50%;background:var(--verde);display:grid;place-items:center;overflow:hidden}.av img{width:74px;mix-blend-mode:lighten}
.ig b{display:block;font-size:17px}.ig span{display:block;font-size:14px;color:var(--cinza);line-height:1.35}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.regras{display:grid;gap:20px}.regras b{display:block;font-size:19px}.regras p{color:var(--cinza);max-width:32em}
.sem{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr;gap:16px;align-items:center;padding-block:14px;border-top:1px solid var(--linha)}.sem.th{border:0;padding-block:0 8px;font-weight:700}
.semt b{display:block;font:800 25px/1.05 'Avenir Next Condensed'}.semt span{color:var(--cinza);font-size:15px}.nat{color:var(--cinza);font-size:14px}
.cel{display:grid;grid-template-columns:62px minmax(0,1fr);gap:12px;align-items:center;font-size:14px;line-height:1.3}.cel b{display:block;font-size:16px}.cel span{color:var(--cinza)}.cel.vazio{display:block}
.cards{display:grid;gap:40px}.card{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:34px;align-items:start}
.cab{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:8px}.cab b{font:800 30px/1 'Avenir Next Condensed'}.cab span{color:var(--cinza)}.cab em{font-style:normal;font-weight:600;font-size:13px;background:#efe2c2;color:#5c4512;padding:3px 10px}.cab em.rt{background:#fde3d2;color:#7a3000}
.card h3{font-size:21px;line-height:1.2;margin-bottom:4px}.obj{color:var(--cinza);margin-bottom:14px}.leg{border-top:1px solid var(--linha);padding-top:12px;display:grid;gap:8px;max-width:40em}
.duas{grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:26px;max-width:none}.duas>div{display:grid;gap:7px;align-content:start}.sl{margin:0;padding-left:22px;display:grid;gap:4px}
.lista{display:grid;gap:13px;padding:0;margin:0;list-style:none;max-width:52em}.lista li{display:grid;grid-template-columns:26px 1fr;gap:12px}.lista li:before{content:"";width:18px;height:18px;border:2px solid var(--ouro);margin-top:4px}
.nota{color:var(--cinza);font-size:14px;margin-top:22px}
@media screen and (max-width:820px){.prev{grid-template-columns:1fr}.card{grid-template-columns:1fr;gap:16px}.card .art{max-width:340px}.sem{grid-template-columns:1fr}.sem.th{display:none}.cel.vazio{display:none}}
@page{size:A4 landscape;margin:0}
@media print{body{background:#fff;font-size:10.4pt}.in{max-width:none;padding:0 14mm!important}
 section,.capa{break-before:page;page-break-before:always;break-inside:avoid;border:0!important;padding-block:11mm 0}.capa{min-height:209.5mm;break-before:auto;display:grid;align-items:center}.capa .in{width:100%}
 h2{font-size:28pt;margin-bottom:2mm}.sub{font-size:12pt;margin-bottom:5mm}
 .prev{grid-template-columns:92mm 1fr;gap:16mm}.fone{box-shadow:none}.ig{padding:3mm 5mm 2.5mm;grid-template-columns:13mm 1fr}.av{width:13mm;height:13mm}.av img{width:12mm}.ig span{font-size:8.5pt}
 .regras{gap:3.4mm}.sem{padding-block:1.6mm}.tres{gap:8mm}.semt b{font-size:16pt}.cel{font-size:9.4pt;grid-template-columns:14mm 1fr}.sem .cel .art{width:14mm}
 .pecas{break-inside:auto;padding-block:12mm 0}.cards{display:block}.card{grid-template-columns:60mm 1fr;gap:9mm;height:86mm;break-inside:avoid;margin:0 0 6mm}.card .art{height:80mm;width:60mm}.leg.duas{grid-template-columns:80mm 1fr;gap:8mm;font-size:9.6pt}.leg{gap:1.4mm;padding-top:2.2mm;max-width:none;font-size:10.4pt;line-height:1.4}.obj{margin-bottom:2.2mm}
 .card:nth-child(2n){break-after:page;page-break-after:always;margin-bottom:0}.card:last-child{break-after:auto}.card:nth-child(2n+1):not(:first-child){margin-top:12mm}.pecas .head{display:none}
 .lista{font-size:12.5pt;gap:4mm;max-width:none}.nota{font-size:10.5pt}.regras b{font-size:14pt}.regras p{font-size:11.5pt}}
</style>
<div class="capa"><div class="in"><img class="lg" src="${LOGO}" alt="BodySkin Araruama"><div class="selo">Natal Body dos Sonhos</div><h1>Planejamento de <span>dezembro</span></h1><p>10 publicações: 6 artes, 1 carrossel e 3 vídeos. O foco é vender o Natal Body dos Sonhos até 24/12.</p><img class="lone" src="${lone}" alt="Lone Mídia"></div></div>
<section><div class="in"><h2>Como o mês funciona</h2><p class="sub">Toda publicação leva pra avaliação pelo link do perfil.</p>
<div class="tres"><div><h3>Até 24/12: <i>Natal Body dos Sonhos</i></h3><p>Seis publicações vendem a oferta do laser: R$ 899 por área com 10 sessões, e 2 áreas pequenas de presente. A sexta 11/12 mostra as 9 áreas juntas num carrossel, pra nenhuma ficar de fora.</p></div><div><h3>Toxina e <i>enzima</i></h3><p>Uma publicação de cada, como vocês pediram. Saem depois do OK da responsável técnica.</p></div><div><h3>Depois do Natal: <i>janeiro</i></h3><p>Dia 25 sem post. No dia 28, o convite pra quem quer começar o laser em janeiro.</p></div></div>
<div style="margin-top:32px"><div class="sem th"><div>Semana</div><div>Segunda</div><div>Quarta</div><div>Sexta</div></div>${linhas}</div></div></section>
<section><div class="in"><div class="prev"><div class="fone"><div class="ig"><div class="av"><img src="${LOGO}" alt=""></div><div><b>bodyskin.araruama</b><span>Bodyskin Araruama<br>Corpo · Pele · Laser</span></div></div><div class="grid">${[...PECAS].reverse().map(p=>art(p.n,'g')).join('')}</div></div>
<div><h2>Prévia do feed</h2><p class="sub">O perfil no fim do mês, do mais novo pro mais antigo.</p><div class="regras">
<div><b>As cores do Natal</b><p>Verde-escuro, dourado e creme, as mesmas da campanha de vocês. Toxina e enzima ficam no creme, fora da campanha.</p></div>
<div><b>A fita da campanha</b><p>“Natal Body dos Sonhos” numa fita dourada no canto, como um presente, em toda peça da oferta. A data de fim, 24/12, fica no rodapé.</p></div>
<div><b>A frase manda, o preço confirma</b><p>A última linha da frase em destaque dourado. O preço aparece inteiro e com “valor por área”.</p></div>
<div><b>Foto real de atendimento</b><p>Fotos da clínica e do laser, sem modelo de banco com cara de inteligência artificial.</p></div></div>
<p class="nota">As imagens são protótipos. O designer finaliza cada arte.</p></div></div></div></section>
<section class="pecas"><div class="in"><div class="head"><h2>As 10 publicações</h2><p class="sub">Arte, objetivo e texto de cada uma.</p></div><div class="cards">${cards}</div></div></section>
<section><div class="in"><h2>O que precisamos de vocês</h2><p class="sub">Com isso, a oferta entra no ar na segunda, 07/12.</p><ul class="lista">
<li><span>Aprovação do visual e dos textos.</span></li>
<li><span>Quais são as 2 áreas pequenas de presente, e se “virilha” é a virilha total.</span></li>
<li><span>Se o laser de R$ 899 pode ser parcelado no cartão, e em quantas vezes.</span></li>
<li><span>O OK da responsável técnica nos posts de toxina (14/12) e enzima (21/12). Sem ele, os dois saem sem citar o procedimento.</span></li>
<li><span>Um vídeo de 20 a 30 segundos de alguém da equipe pro dia 16/12, com o texto do card. Sem vídeo, vira animação.</span></li>
<li><span>A tabela de janeiro até 22/12, pro post do dia 28 sair com preço.</span></li>
<li><span>O horário de atendimento de 24/12 a 02/01.</span></li></ul>
<p class="nota">Nos stories: a arte de cada área da oferta ao longo do mês e o lembrete do último dia, 24/12.</p></div></section>`;
const base='2026-12-02-planejamento-dezembro';
const doc=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${html}</body></html>`;
fs.writeFileSync(`${SAIDA}/${base}.html`,doc);
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1200,height:850}});
await pg.setContent(doc,{waitUntil:'load'}); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(600);
await pg.pdf({path:`${SAIDA}/${base}.pdf`,preferCSSPageSize:true,printBackground:true}); await b.close();
console.log(`${SAIDA}/${base}.pdf`);
