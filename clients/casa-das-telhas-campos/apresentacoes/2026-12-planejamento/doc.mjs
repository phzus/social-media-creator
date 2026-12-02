// Documento de dezembro pra reunião (HTML + PDF A4 deitado). Uso: node doc.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { PECAS,LOGO_B,LOGO_C,COR } from './artes.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)), ID=path.join(AQUI,'../../identidade'), SAIDA=path.join(AQUI,'..');
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ct-'));
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const mini=(src,w,q=78)=>{const o=path.join(tmp,path.basename(src)+w+'.jpg');try{execFileSync('sips',['-s','format','jpeg','-s','formatOptions',String(q),'--resampleWidth',String(w),src,'--out',o],{stdio:'ignore'});return b64(o,'image/jpeg')}catch{return b64(src,'image/jpeg')}};
const vars=PECAS.map(p=>`--i${p.n}:url(${mini(`${AQUI}/artes/${p.n}.jpg`,620)})`).join(';');
const capa=mini(`${ID}/fotos/fachada.jpg`,1300,74);
const lone=b64(path.join(AQUI,'../../../../shared/identidade-lone/lone-midia-logo-branco-azul.png'),'image/png');
const P=Object.fromEntries(PECAS.map(p=>[p.n,p]));
const IC={video:'<svg viewBox="0 0 24 24"><path d="M6 3.5v17l15-8.5z"/></svg>',arte:''};
const art=(n,c='')=>`<div class="art ${c}" role="img" aria-label="Arte de ${P[n].d}: ${[...P[n].h,P[n].a].join(' ')}" style="background-image:var(--i${n})">${c==='g'?`<i>${IC[P[n].tipo]}</i>`:''}</div>`;
const FT={arte:'Arte única',video:'Vídeo'}; const DIA={seg:'segunda',qua:'quarta',sex:'sexta'};
const SEM={1:['Abertura','04/12'],2:['Telhado pronto pro Natal','07 a 11/12'],3:['Última semana pra comprar','14 a 18/12'],4:['Natal','21 a 25/12'],5:['Chuva de verão','28/12']};
const linhas=[1,2,3,4,5].map(s=>{const ps=PECAS.filter(p=>p.sem===s);const cel=d=>{const p=ps.find(p=>p.dia===d);return p?`<div class="cel">${art(p.n)}<div><b>${p.d}</b><span>${p.eq}</span></div></div>`:`<div class="cel vazio">${s===5&&d==='qua'?'<span class="nat">30/12 · stories com o horário de Réveillon</span>':''}</div>`};return `<div class="sem"><div class="semt"><b>${SEM[s][0]}</b><span>${SEM[s][1]}</span></div>${cel('seg')}${cel('qua')}${cel('sex')}</div>`}).join('');
const cards=PECAS.map(p=>`<article class="card">${art(p.n)}<div class="ct"><div class="cab"><b>${p.d}</b><span>${DIA[p.dia]}</span><em>${p.encarte?'Encarte':FT[p.tipo]}</em></div><h3>${p.eq}</h3><p class="obj">${p.obj}</p><p class="bb"><b>No conceito “debaixo do mesmo teto”:</b> ${p.b}</p></div></article>`).join('');
const PERG=[
 ['Papai Noel combina com vocês?','O Getúlio topa virar Noel na caricatura, como na Black do Apocalipse? Se preferirem sem Papai Noel, a campanha vira “Natal debaixo do mesmo teto”.'],
 ['Preços e condições de dezembro','A lista de 05/11 continua valendo? Tem algum produto pra puxar ou estoque parado?'],
 ['Entrega antes do Natal','Até que dia dá pra comprar e receber antes do Natal? Quais cidades têm frete grátis?'],
 ['Quem grava os vídeos','Getúlio e os vendedores conseguem gravar 3 vídeos curtos (09, 16 e 23/12)?'],
 ['Dia do Engenheiro e Dia do Pedreiro','Tem uma oferta especial pra 11/12 e 13/12?'],
 ['Horário de fim de ano','Como fica o horário das 3 lojas em 24, 25 e 31/12 e 01/01?'],
 ['Produtos','A telha Plan PVC tem estoque pra dezembro? O Telhão 3,66 é de 6 ou 7 mm?'],
 ['WhatsApp','O número de divulgação é mesmo o (22) 99858-4910?'],
];
const html=`<title>Casa das Telhas — dezembro 2026</title>
<style>
:root{--vinho:${COR.vinho};--verm:${COR.verm};--escuro:${COR.escuro};--creme:${COR.creme};--tinta:${COR.grafite};--cinza:#6a5f5c;--linha:#e6dbd0;${vars}}
*{box-sizing:border-box}body{background:#fff;color:var(--tinta);font:400 16px/1.5 'Avenir Next',Arial,sans-serif;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,p{margin:0}h1,h2{font-family:Futura,'Avenir Next Condensed',sans-serif;font-weight:800;font-stretch:condensed;line-height:1.02;text-transform:uppercase;letter-spacing:-.3px}h2{color:var(--vinho)}
.in{max-width:1120px;margin:0 auto;padding:0 24px}
.capa{background:linear-gradient(100deg,rgba(94,15,21,.97) 12%,rgba(158,28,36,.88) 48%,rgba(158,28,36,.2) 100%),url(${capa}) 80% 20%/cover;color:#fff}
.capa .in{padding-block:52px 46px;display:grid;gap:22px}.capa .lg{width:230px}.capa .st{justify-self:start;background:var(--creme);color:var(--vinho);font-weight:800;padding:6px 16px;border-radius:20px;font-size:14px;letter-spacing:1px}
.capa h1{font-size:clamp(48px,7.4vw,92px);max-width:9em}.capa h1 span{background:var(--creme);color:var(--vinho);padding:0 12px;box-decoration-break:clone;-webkit-box-decoration-break:clone}.capa p{font-size:20px;max-width:32em;font-weight:500}.capa .lone{height:28px;justify-self:start;margin-top:14px}
section{padding-block:52px}section+section{border-top:1px solid var(--linha)}
h2{font-size:clamp(32px,4.2vw,46px);margin-bottom:10px}.sub{font-size:18px;color:var(--cinza);max-width:44em;margin-bottom:24px}
.frase{font:800 34px/1.15 Futura,sans-serif;text-transform:uppercase;color:var(--vinho);margin:6px 0 26px;max-width:28em}
.dois{display:grid;grid-template-columns:1fr 1fr;gap:24px}.conc{border-radius:20px;padding:26px 28px;display:grid;gap:10px;align-content:start}
.conc h3{font:800 30px/1.05 Futura,sans-serif;text-transform:uppercase}.conc .q{font:600 22px/1.3 'Avenir Next'}.conc p{font-size:15px}
.ca{background:var(--vinho);color:#fff}.cb{background:var(--creme);color:var(--tinta)}.cb h3{color:var(--vinho)}
.art{position:relative;aspect-ratio:4/5;background-size:cover;background-position:center;width:100%}.art i{position:absolute;right:5px;top:4px;width:15px;height:15px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}.art i svg{width:100%;display:block;fill:#fff}
.sem{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr;gap:16px;align-items:center;padding-block:12px;border-top:1px solid var(--linha)}.sem.th{border:0;padding-block:0 8px;font-weight:800;color:var(--vinho)}
.semt b{display:block;font:800 21px/1.05 Futura,sans-serif;text-transform:uppercase;color:var(--vinho)}.semt span{color:var(--cinza);font-size:15px}.nat{color:var(--cinza);font-size:14px}
.cel{display:grid;grid-template-columns:56px minmax(0,1fr);gap:12px;align-items:center;font-size:14px;line-height:1.3}.cel b{display:block;font-size:16px}.cel span{color:var(--cinza)}.cel.vazio{display:block}
.prev{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:54px;align-items:start}
.fone{background:#fff;border:1px solid var(--linha);border-radius:26px;overflow:hidden;box-shadow:0 18px 50px rgba(94,15,21,.14)}
.ig{display:grid;grid-template-columns:74px 1fr;gap:16px;padding:20px 18px 14px;align-items:center}.av{width:74px;height:74px;border-radius:50%;background:#fff;border:1px solid var(--linha);display:grid;place-items:center}.av img{width:60px}
.ig b{display:block;font-size:17px}.ig span{display:block;font-size:14px;color:var(--cinza);line-height:1.35}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.regras{display:grid;gap:18px}.regras b{display:block;font-size:19px;color:var(--vinho)}.regras p{color:var(--cinza);max-width:32em}
.cards{display:grid;gap:34px}.card{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:30px;align-items:start}
.cab{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:6px}.cab b{font:800 30px/1 Futura,sans-serif;color:var(--vinho)}.cab span{color:var(--cinza)}.cab em{font-style:normal;font-weight:700;font-size:13px;background:var(--creme);color:var(--vinho);padding:3px 10px;border-radius:6px}
.card h3{font-size:21px;line-height:1.2;margin-bottom:6px}.obj{margin-bottom:12px;max-width:40em}.bb{color:var(--cinza);font-size:15px;border-top:1px solid var(--linha);padding-top:10px;max-width:40em}.bb b{color:var(--tinta)}
.perg{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}.perg div{border-left:5px solid var(--verm);background:var(--creme);border-radius:8px;padding:14px 18px}.perg b{display:block;color:var(--vinho);font-size:17px;margin-bottom:4px}.perg span{font-size:15px}
.nota{color:var(--cinza);font-size:14px;margin-top:20px}
@media screen and (max-width:820px){.dois,.prev,.perg{grid-template-columns:1fr}.card{grid-template-columns:1fr}.card .art{max-width:320px}.sem{grid-template-columns:1fr}.sem.th{display:none}.cel.vazio{display:none}}
@page{size:A4 landscape;margin:0}
@media print{body{font-size:10.2pt}.in{max-width:none;padding:0 14mm!important}
 section,.capa{break-before:page;page-break-before:always;break-inside:avoid;border:0!important;padding-block:11mm 0}.capa{min-height:209.5mm;break-before:auto;display:grid;align-items:center}.capa .in{width:100%}
 h2{font-size:26pt;margin-bottom:2mm}.sub{font-size:11.5pt;margin-bottom:4mm}.frase{font-size:20pt;margin-bottom:6mm}.conc{padding:6mm}
 .prev{grid-template-columns:86mm 1fr;gap:14mm}.fone{box-shadow:none}.ig{padding:3mm 5mm 2.5mm;grid-template-columns:12mm 1fr}.av{width:12mm;height:12mm}.av img{width:10mm}.ig span{font-size:8.5pt}
 .sem{padding-block:1.6mm}.semt b{font-size:14pt}.cel{font-size:9.2pt;grid-template-columns:12mm 1fr}.sem .cel .art{width:12mm}
 .pecas{break-inside:auto}.cards{display:block}.card{grid-template-columns:52mm 1fr;gap:9mm;break-inside:avoid;page-break-inside:avoid;margin:0 0 6mm}.card .art{width:52mm}.pecas .head{display:none}
 .card:nth-child(2n){break-after:page;page-break-after:always;margin-bottom:0}.card:last-child{break-after:auto}.card:nth-child(2n+1):not(:first-child){margin-top:11mm}
 .perg{gap:4mm}.perg div{padding:3mm 5mm}}
</style>
<div class="capa"><div class="in"><img class="lg" src="${LOGO_B}" alt="Casa das Telhas"><span class="st">PROPOSTA PRA CONVERSAR</span><h1>Planejamento de <span>dezembro</span></h1><p>11 publicações e os stories de fim de ano. A ideia é vender telhado antes do Natal e antes da chuva de verão.</p><img class="lone" src="${lone}" alt="Lone Mídia"></div></div>
<section><div class="in"><h2>A ideia do mês</h2><p class="frase">Arruma o telhado antes do Natal e antes da chuva.</p>
<p class="sub">Dezembro em Campos tem casa cheia nas festas e chuva de verão. Até 18/12 ainda dá pra comprar, receber e trocar antes do Natal. Por isso a venda se concentra nas duas primeiras semanas.</p>
<div class="dois"><div class="conc ca"><h3>Natal do Trenó</h3><p class="q">“O Papai Noel vai pousar no seu telhado. Ele aguenta?”</p><p>Humor, como na Black do Apocalipse. O Getúlio de Papai Noel em caricatura e os vendedores nos vídeos. As artes deste documento mostram este conceito.</p></div>
<div class="conc cb"><h3>Natal debaixo do mesmo teto</h3><p class="q">“No Natal, cabe todo mundo debaixo do mesmo teto.”</p><p>Família reunida e a casa pronta pra receber. Mais emocional, sem Papai Noel. Cada peça tem a sua versão no card.</p></div></div>
<p class="nota">Vocês escolhem um dos dois. O calendário e os produtos são os mesmos.</p></div></section>
<section><div class="in"><h2>Calendário</h2><p class="sub">Segunda, quarta e sexta, com um produto diferente da loja em cada peça.</p><div class="sem th"><div>Semana</div><div>Segunda</div><div>Quarta</div><div>Sexta</div></div>${linhas}</div></section>
<section><div class="in"><div class="prev"><div class="fone"><div class="ig"><div class="av"><img src="${LOGO_C}" alt=""></div><div><b>casadastelhascampos</b><span>Casa das Telhas<br>A escolha certa para sua construção</span></div></div><div class="grid">${[...PECAS].reverse().map(p=>art(p.n,'g')).join('')}</div></div>
<div><h2>Prévia do feed</h2><p class="sub">O perfil no fim do mês, do mais novo pro mais antigo.</p><div class="regras">
<div><b>O vermelho da marca</b><p>O vinho e o vermelho da logo em todas as peças, com destaque em creme na última linha da frase.</p></div>
<div><b>A loja de verdade</b><p>Fotos do pátio, das telhas, da fachada e da equipe, tiradas dos vídeos de vocês.</p></div>
<div><b>Dois preços, sempre</b><p>À vista e em até 21x, com o aviso de Visa e Mastercard. Sem percentual.</p></div>
<div><b>Rodapé fixo</b><p>WhatsApp, as 3 lojas em Campos e o frete grátis com “consulte sua cidade”.</p></div></div>
<p class="nota">As imagens são protótipos. Os preços são os da lista de 05/11 e precisam ser confirmados pra dezembro.</p></div></div></div></section>
<section class="pecas"><div class="in"><div class="head"><h2>As 11 publicações</h2></div><div class="cards">${cards}</div></div></section>
<section><div class="in"><h2>O que precisamos saber de vocês</h2><p class="sub">Com essas respostas, dezembro fecha.</p><div class="perg">${PERG.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div></section>`;
const base='2026-12-02-planejamento-dezembro';
const doc=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${html}</body></html>`;
fs.writeFileSync(`${SAIDA}/${base}.html`,doc);
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1200,height:850}});
await pg.setContent(doc,{waitUntil:'load'}); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(600);
await pg.pdf({path:`${SAIDA}/${base}.pdf`,preferCSSPageSize:true,printBackground:true}); await b.close(); console.log(`${SAIDA}/${base}.pdf`);
