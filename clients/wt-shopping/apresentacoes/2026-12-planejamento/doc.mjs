// Documento de dezembro da WT (HTML + PDF A4 deitado). Uso: node doc.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { PECAS,SEM,CONCEITO,ANUNCIOS,STORIES,WHATS,KPIS,CHECK } from './pecas.mjs'; import { LOGO,COR } from './identidade-proposta.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)), ID=path.join(AQUI,'../../identidade'), SAIDA=path.join(AQUI,'..');
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'wt-'));
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const mini=(src,w,q=78)=>{const o=path.join(tmp,path.basename(src)+w+'.jpg');try{execFileSync('sips',['-s','format','jpeg','-s','formatOptions',String(q),'--resampleWidth',String(w),src,'--out',o],{stdio:'ignore'});return b64(o,'image/jpeg')}catch{return b64(src,'image/jpeg')}};
const vars=PECAS.map(p=>`--i${p.n}:url(${mini(`${AQUI}/artes/${p.n}.jpg`,620)})`).join(';');
const FONTES=`@font-face{font-family:Lilita;src:url(${b64(`${ID}/fontes/LilitaOne.ttf`,'font/ttf')})}@font-face{font-family:Nunito;src:url(${b64(`${ID}/fontes/Nunito.ttf`,'font/ttf')});font-weight:200 1000}`;
const lone=b64(path.join(AQUI,'../../../../shared/identidade-lone/lone-midia-logo-branco-azul.png'),'image/png');
const P=Object.fromEntries(PECAS.map(p=>[p.n,p]));
const tira=h=>h.replace(/<\/?b>/g,'');
const IC={carrossel:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10a3 3 0 0 1 3 3v10" fill="none" stroke="#fff" stroke-width="2.4"/></svg>',video:'<svg viewBox="0 0 24 24"><path d="M6 3.5v17l15-8.5z"/></svg>',arte:''};
const art=(n,c='')=>`<div class="art ${c}" role="img" aria-label="Arte de ${P[n].d}: ${tira(P[n].h)}" style="background-image:var(--i${n})">${c==='g'?`<i>${IC[P[n].tipo]}</i>`:''}</div>`;
const FT={arte:'Arte única',carrossel:'Carrossel, 7 cards',video:'Reels'}; const DIA={seg:'segunda',qua:'quarta',sex:'sexta'};
const COR_FRENTE={azul:['#e3e8fd','#1D3BD6'],lar:['#ffe6d5','#a3420a'],creme:['#f4ead8','#6b5320']};
const par=t=>t.split('\n\n').map(x=>`<p>${x.replace(/\n/g,'<br>')}</p>`).join('');
const linhas=[1,2,3,4,5].map(s=>{const ps=PECAS.filter(p=>p.sem===s);const cel=d=>{const p=ps.find(p=>p.dia===d);return p?`<div class="cel">${art(p.n)}<div><b>${p.d}</b><span>${p.eq}</span></div></div>`:'<div class="cel vazio"></div>'};return `<div class="sem"><div class="semt"><b>${SEM[s][0]}</b><span>${SEM[s][1]}</span></div>${cel('seg')}${cel('qua')}${cel('sex')}</div>`}).join('');
const cards=PECAS.map(p=>{const [bg,fg]=COR_FRENTE[p.tema];const extra=p.video?`<div><b>Roteiro</b>${par(p.video)}</div>`:p.slides?`<div><b>Texto dos cards</b><ol class="sl">${p.slides.map(x=>`<li>${x}</li>`).join('')}</ol></div>`:p.versoes?`<div><b>Versões (sai a do produto que a WT tiver)</b><ul class="sl">${p.versoes.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'';
 return `<article class="card">${art(p.n)}<div class="ct"><div class="cab"><b>${p.d}</b><span>${DIA[p.dia]}</span><em style="background:${bg};color:${fg}">${p.frente}</em><em>${FT[p.tipo]}</em></div><h3>${p.eq}</h3><p class="obj">${p.obj}</p><div class="leg ${extra?'duas':''}">${extra}<div><b>Legenda</b>${par(p.leg)}</div></div><p class="cri"><b>Criativo:</b> ${p.criativo}</p></div></article>`}).join('');
const anuncios=ANUNCIOS.map(a=>`<div class="anu"><div class="an">Anúncio ${a.n}</div><h3>${a.t}</h3><span class="fmt">${a.f}</span><div class="arteA">${a.arte.map((x,i)=>`<div class="${i===0?'h':''}">${x}</div>`).join('')}</div>${a.texto?`<p><b>${a.f.startsWith('Reels')?'Roteiro':'Texto do anúncio'}:</b> ${a.texto}</p>`:''}<p class="nota2">${a.nota}</p></div>`).join('');
const tab=(rows,c1,c2)=>`<div class="tab"><div class="tr th"><div>${c1}</div><div>${c2}</div></div>${rows.map(([a,b])=>`<div class="tr"><div><b>${a}</b></div><div>${b}</div></div>`).join('')}</div>`;
const html=`<title>WT Shopping — Planejamento de dezembro 2026</title>
<style>${FONTES}
:root{--azul:${COR.azul};--lar:${COR.lar};--creme:${COR.creme};--tinta:${COR.tinta};--cinza:#5d6283;--linha:#e3dccd;${vars}}
*{box-sizing:border-box}body{background:#fffaf2;color:var(--tinta);font:400 16px/1.5 Nunito,Arial,sans-serif;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,p{margin:0}h1,h2{font-family:Lilita,sans-serif;font-weight:400;line-height:1.02;text-wrap:balance}h2{color:var(--azul)}
.in{max-width:1120px;margin:0 auto;padding:0 24px}
.capa{background:radial-gradient(900px 700px at 80% 20%,#2B4FF0,var(--azul));color:#fff;position:relative;overflow:hidden}
.capa .in{padding-block:52px 46px;display:grid;gap:22px;position:relative;z-index:2}.capa .lg{width:120px;background:#fff;border-radius:50%;padding:10px}
.capa h1{font-size:clamp(48px,7.6vw,92px);max-width:11em}.capa h1 span{color:#FF8A3D}.capa p{font-size:20px;max-width:34em;font-weight:600}.capa .lone{height:28px;justify-self:start;margin-top:16px}
.capa .st{justify-self:start;background:var(--lar);color:#fff;font-weight:900;padding:6px 16px;border-radius:10px;font-size:15px}
section{padding-block:52px}section+section{border-top:1px solid var(--linha)}
h2{font-size:clamp(34px,4.4vw,48px);margin-bottom:10px}.sub{font-size:18px;color:var(--cinza);max-width:44em;margin-bottom:24px}
.quatro{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:24px}.quatro h3{font:400 26px/1.05 Lilita;color:var(--lar);margin-bottom:6px}
.conceito{margin-top:34px;background:var(--azul);color:#fff;border-radius:24px;padding:30px 34px;display:grid;gap:18px}.conceito .t{font:400 40px/1.05 Lilita}.conceito .a{color:#FFB37E;font-weight:800}
.conceito .fr{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.conceito .fr div{background:rgba(255,255,255,.12);border-radius:14px;padding:12px 14px;font-size:15px}.conceito .fr b{display:block;color:#FFB37E;font-size:13px;letter-spacing:1px;text-transform:uppercase}
.art{position:relative;aspect-ratio:4/5;background-size:cover;background-position:center;width:100%}.art i{position:absolute;right:5px;top:4px;width:15px;height:15px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}.art i svg{width:100%;display:block;fill:#fff}
.sem{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr;gap:16px;align-items:center;padding-block:12px;border-top:1px solid var(--linha)}.sem.th{border:0;padding-block:0 8px;font-weight:900;color:var(--azul)}
.semt b{display:block;font:400 23px/1.05 Lilita;color:var(--azul)}.semt span{color:var(--cinza);font-size:15px}
.cel{display:grid;grid-template-columns:58px minmax(0,1fr);gap:12px;align-items:center;font-size:14px;line-height:1.3}.cel b{display:block;font-size:16px}.cel span{color:var(--cinza)}.cel.vazio{display:block}
.prev{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:54px;align-items:start}
.fone{background:#fff;border:1px solid var(--linha);border-radius:26px;overflow:hidden;box-shadow:0 18px 50px rgba(29,59,214,.14)}
.ig{display:grid;grid-template-columns:76px 1fr;gap:16px;padding:20px 18px 14px;align-items:center}.av{width:76px;height:76px;border-radius:50%;background:var(--azul);display:grid;place-items:center}.av img{width:58px;background:#fff;border-radius:50%;padding:4px}
.ig b{display:block;font-size:17px}.ig span{display:block;font-size:14px;color:var(--cinza);line-height:1.35}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.regras{display:grid;gap:18px}.regras b{display:block;font-size:19px;color:var(--azul)}.regras p{color:var(--cinza);max-width:32em}
.cards{display:grid;gap:38px}.card{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:32px;align-items:start}
.cab{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:6px}.cab b{font:400 30px/1 Lilita;color:var(--azul)}.cab span{color:var(--cinza)}.cab em{font-style:normal;font-weight:800;font-size:13px;background:#eee;color:#444;padding:3px 10px;border-radius:6px}
.card h3{font-size:21px;line-height:1.2;margin-bottom:4px}.obj{color:var(--cinza);margin-bottom:12px}.leg{border-top:1px solid var(--linha);padding-top:12px;display:grid;gap:8px;max-width:42em}.leg p{margin-bottom:6px}
.duas{grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:26px;max-width:none}.duas>div{align-content:start}.duas b{color:var(--azul);display:block;margin-bottom:4px}.sl{margin:0;padding-left:20px;display:grid;gap:5px}.cri{margin-top:10px;font-size:14px;color:var(--cinza)}.cri b{color:var(--tinta)}
.anus{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:22px}.anu{background:#fff;border:1px solid var(--linha);border-radius:20px;padding:22px;display:grid;gap:10px;align-content:start}
.an{font:400 18px Lilita;color:var(--lar)}.anu h3{font:400 26px/1.05 Lilita;color:var(--azul)}.fmt{font-size:13px;font-weight:800;color:var(--cinza)}
.arteA{background:var(--creme);border-radius:14px;padding:14px 16px;display:grid;gap:4px;font-weight:700}.arteA .h{font:400 22px/1.1 Lilita;color:var(--lar)}.nota2{font-size:14px;color:var(--cinza)}
.verba{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:22px}.verba div{border-radius:16px;padding:18px;color:#fff}.verba b{display:block;font:400 34px/1 Lilita}.verba span{font-weight:700}
.tab{display:grid;border-top:1px solid var(--linha)}.tr{display:grid;grid-template-columns:220px 1fr;gap:20px;padding:11px 0;border-bottom:1px solid var(--linha)}.tr.th{font-weight:900;color:var(--azul)}
.dois{display:grid;grid-template-columns:1fr 1fr;gap:40px}.dois h3{font:400 28px/1.05 Lilita;color:var(--azul);margin-bottom:12px}
.lista{display:grid;gap:12px;padding:0;margin:0;list-style:none;max-width:56em}.lista li{display:grid;grid-template-columns:26px 1fr;gap:12px}.lista li:before{content:"";width:18px;height:18px;border:2.5px solid var(--lar);border-radius:4px;margin-top:3px}
.nota{color:var(--cinza);font-size:14px;margin-top:20px}
@media screen and (max-width:820px){.prev,.dois{grid-template-columns:1fr}.card{grid-template-columns:1fr}.card .art{max-width:320px}.sem{grid-template-columns:1fr}.sem.th{display:none}.cel.vazio{display:none}.conceito .fr{grid-template-columns:1fr 1fr}.verba{grid-template-columns:1fr}}
@page{size:A4 landscape;margin:0}
@media print{body{background:#fff;font-size:10pt}.in{max-width:none;padding:0 13mm!important}
 section,.capa{break-before:page;page-break-before:always;border:0!important;padding-block:10mm 6mm}.capa{min-height:209.5mm;break-before:auto;display:grid;align-items:center}.capa .in{width:100%}
 h2{font-size:26pt;margin-bottom:2mm}.sub{font-size:11.5pt;margin-bottom:4mm}.conceito{margin-top:6mm;padding:6mm 8mm}.conceito .t{font-size:24pt}
 .prev{grid-template-columns:88mm 1fr;gap:14mm}.fone{box-shadow:none}.ig{padding:3mm 5mm 2.5mm;grid-template-columns:12mm 1fr}.av{width:12mm;height:12mm}.av img{width:9mm}.ig span{font-size:8.5pt}
 .sem{padding-block:1.4mm}.semt b{font-size:15pt}.cel{font-size:9pt;grid-template-columns:12mm 1fr}.sem .cel .art{width:12mm}
 .pecas{break-inside:auto}.cards{display:block}.card{grid-template-columns:58mm 1fr;gap:8mm;break-inside:avoid;page-break-inside:avoid;margin:0 0 7mm}.card .art{width:58mm}.leg{font-size:9.6pt;line-height:1.38;max-width:none}.duas{grid-template-columns:1fr 1fr;gap:7mm}.cri{font-size:8.8pt}.pecas .head{display:none}
 .anus{grid-template-columns:repeat(3,1fr);gap:5mm;font-size:9pt}.anu{padding:4mm;break-inside:avoid}.verba{margin-top:5mm}.tr{padding:2mm 0;grid-template-columns:50mm 1fr}.lista{font-size:11pt;gap:3mm}}
</style>
<div class="capa"><div class="in"><img class="lg" src="${LOGO}" alt="WT Shopping"><span class="st">Copy aprovada · 02/12</span><h1>Planejamento estratégico, criativo e comercial · <span>dezembro 2026</span></h1><p>12 publicações, 5 anúncios, stories e atendimento pelo WhatsApp. Clínica, ração, jardim e cavalos, cada um no seu post.</p><img class="lone" src="${lone}" alt="Lone Mídia"></div></div>
<section><div class="in"><h2>O que dezembro precisa entregar</h2><p class="sub">Mais gente entrando na loja, comprando ração, conhecendo a clínica e voltando pra comprar de novo. Cada post responde: o que a pessoa precisa, o que a WT oferece e qual é o próximo passo.</p>
<div class="quatro"><div><h3>Agendamento da clínica</h3><p>Castração no Dezembro Verde, consulta em Itatiquara e os fogos da virada. A avaliação vem antes de qualquer procedimento.</p></div><div><h3>Recompra de ração</h3><p>A ração que o pet já conhece, com marca, peso e preço quando houver condição confirmada.</p></div><div><h3>Jardim e cavalos</h3><p>Provar que a WT atende quem cuida do quintal e dos animais de criação, com produto real da loja.</p></div><div><h3>Fim de ano</h3><p>Natal como mensagem da família WT. Virada como prevenção e reposição.</p></div></div>
<div class="conceito"><div class="t">${CONCEITO.titulo}</div><div class="a">${CONCEITO.assinatura}</div><div class="fr">${CONCEITO.frentes.map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('')}</div></div>
<p class="nota">O conceito dá unidade ao mês. Ele não vai escrito em todas as artes: cada peça continua com a sua função de venda.</p></div></section>
<section><div class="in"><h2>Calendário</h2><p class="sub">Segunda, quarta e sexta. Uma frente por post.</p><div class="sem th"><div>Semana</div><div>Segunda</div><div>Quarta</div><div>Sexta</div></div>${linhas}</div></section>
<section><div class="in"><div class="prev"><div class="fone"><div class="ig"><div class="av"><img src="${LOGO}" alt=""></div><div><b>_wtshopping</b><span>WT Shopping<br>Agropecuária, pet shop e clínica veterinária</span></div></div><div class="grid">${[...PECAS].reverse().map(p=>art(p.n,'g')).join('')}</div></div>
<div><h2>Prévia do feed e direção visual</h2><p class="sub">O perfil no fim do mês, do mais novo pro mais antigo.</p><div class="regras">
<div><b>Cor por assunto</b><p>Clínica em azul, ração e pet em laranja, jardim e cavalos em creme. Quem passa o dedo sabe na hora do que é o post.</p></div>
<div><b>Frase grande e direta</b><p>Fonte Lilita One na chamada, com a segunda parte na outra cor da marca, e Nunito na faixa de apoio.</p></div>
<div><b>Foto sem moldura</b><p>A foto ocupa a parte de baixo da arte e se dissolve na cor do fundo, sem quadrado nem margem. Produto, clínica e equipe sempre reais.</p></div>
<div><b>A patinha da logo e o rodapé fixo</b><p>WhatsApp, logo e endereço sempre no mesmo lugar, em toda arte.</p></div></div>
<p class="nota">As imagens são protótipos. Onde aparece “Foto:”, entra a foto real, sangrando pra borda e se dissolvendo no fundo, sem moldura. O designer finaliza cada arte.</p></div></div></div></section>
<section class="pecas"><div class="in"><div class="head"><h2>As 12 publicações</h2></div><div class="cards">${cards}</div></div></section>
<section><div class="in"><h2>Tráfego pago: 5 anúncios</h2><p class="sub">Criativos feitos pra trazer cliente novo, separados por assunto. Clínica mede agendamento, ração mede venda.</p><div class="anus">${anuncios}</div>
<h3 style="font:400 26px Lilita;color:var(--azul);margin-top:30px">Distribuição da verba (simulação)</h3>
<div class="verba"><div style="background:var(--azul)"><span>Clínica veterinária · 40%</span><b>R$ 600</b></div><div style="background:var(--lar)"><span>Ração pet · 40%</span><b>R$ 600</b></div><div style="background:#8a6a2a"><span>Agro / cavalos · 20%</span><b>R$ 300</b></div></div>
<p class="nota">Exemplo com R$ 1.500 no mês (média de R$ 48,39 por dia). Não é a verba real da WT nem previsão de resultado. Com verba menor, concentrar em uma ou duas frentes. Jardim fica no orgânico até ter um produto com procura e margem.</p></div></section>
<section><div class="in"><div class="dois"><div><h3>Stories</h3>${tab(STORIES,'Quando','O quê')}</div><div><h3>Atendimento no WhatsApp</h3><p class="sub" style="font-size:15px">A primeira resposta já pergunta o que a pessoa precisa.</p>${tab(WHATS,'Assunto','Primeira resposta')}</div></div></div></section>
<section><div class="in"><h2>Como medir</h2><p class="sub">Não adianta comemorar 100 conversas se ninguém sabe quantas pessoas compraram.</p>${tab(KPIS,'Indicador','O que acompanhar')}</div></section>
<section><div class="in"><h2>Checklist antes de publicar</h2><p class="sub">Nenhuma informação comercial é inventada. O que falta é confirmação da WT.</p><ul class="lista">${CHECK.map(x=>`<li><span>${x}</span></li>`).join('')}</ul></div></section>`;
const base='2026-12-02-planejamento-dezembro';
const doc=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${html}</body></html>`;
fs.writeFileSync(`${SAIDA}/${base}.html`,doc);
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1200,height:850}});
await pg.setContent(doc,{waitUntil:'load'}); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(600);
await pg.pdf({path:`${SAIDA}/${base}.pdf`,preferCSSPageSize:true,printBackground:true}); await b.close(); console.log(`${SAIDA}/${base}.pdf`);
