// Protótipos 1080x1350 do planejamento de dezembro (rascunho pra reunião). Uso: node artes.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const ID=path.join(AQUI,'../../identidade');
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ID,f)).toString('base64');
export const LOGO_B=b64('logo-branco.png','image/png'), LOGO_C=b64('logo-cor.png','image/png');
export const COR={vinho:'#9E1C24',verm:'#E52A36',escuro:'#5E0F15',creme:'#F7F1EA',grafite:'#1E1A1A'};
const foto=n=>b64(`fotos/${n}.jpg`,'image/jpeg');
// conceito A nas artes; a versão B fica no card do documento
export const PECAS=[
 {n:'01',d:'04/12',dia:'sex',sem:1,tipo:'arte',foto:'fachada',fy:'center 18%',h:['O PAPAI NOEL VAI POUSAR','NO SEU TELHADO.'],a:'ELE AGUENTA?',
  eq:'Abre a campanha',obj:'Lança o Natal da loja sem preço, com o gancho que só uma loja de telhado tem.',b:'"No Natal, cabe todo mundo debaixo do mesmo teto." Foto da fachada das 3 lojas.'},
 {n:'02',d:'07/12',dia:'seg',sem:2,tipo:'arte',foto:'telha-portuguesa',fy:'center 10%',h:['PAPAI NOEL NÃO POUSA','EM TELHADO COM'],a:'TELHA QUEBRADA!',prod:'Telha portuguesa vermelha',p:['R$ 1,87','R$ 2,20'],
  eq:'Telha quebrada antes das festas',obj:'Venda pela dor: goteira e telha quebrada antes de a família chegar.',b:'"Goteira em cima da mesa da ceia, não." Mesmo produto e preço.'},
 {n:'03',d:'09/12',dia:'qua',sem:2,tipo:'video',foto:'getulio-loja',fy:'center 30%',h:['O GETÚLIO JÁ CONFERIU','O TELHADO'],a:'ANTES DO NOEL CHEGAR',
  eq:'Humor com os vendedores',obj:'Vídeo curto de humor com o Getúlio e a equipe, como na Black do Apocalipse. Sem duplo sentido.',b:'A equipe montando "a lista de Natal da obra" na loja.'},
 {n:'04',d:'11/12',dia:'sex',sem:2,tipo:'arte',foto:'fibrocimento-casalit',fy:'center 12%',tag:'11/12 · Dia do Engenheiro',h:['PARABÉNS, ENGENHEIROS!'],a:'A COBERTURA DA OBRA TÁ AQUI.',prod:'Telhão Casalit 3,66 × 1,10 m',p:['R$ 116,00','R$ 145,00'],
  eq:'Dia do Engenheiro',obj:'Data do segmento, com oferta. Fala com quem especifica a obra maior.',b:'Igual nos dois conceitos.'},
 {n:'05',d:'14/12',dia:'seg',sem:3,tipo:'arte',foto:'telhas-coloridas',fy:'center 10%',tag:'13/12 · Dia do Pedreiro',h:['PARABÉNS, PEDREIRO!'],a:'RIPA E TELHA PRA FECHAR O TELHADO.',prod:'Ripa aparajur 4 × 1,5',p:['R$ 3,15','R$ 3,72'],
  eq:'Dia do Pedreiro',obj:'Data do segmento, com oferta ou entrega grátis. A data (13/12) tem fonte fraca e precisa ser confirmada.',b:'Igual nos dois conceitos.'},
 {n:'06',d:'16/12',dia:'qua',sem:3,tipo:'video',foto:'rua-loja',fy:'center 20%',h:['AS RENAS DA','CASA DAS TELHAS'],a:'ENTREGAM NA SUA CASA',
  eq:'Entrega antes do Natal',obj:'Vídeo do caminhão saindo da loja. Frete grátis com "consulte a sua cidade", sem prazo.',b:'"Do nosso pátio pro seu telhado, antes do Natal." Mesmo vídeo.'},
 {n:'07',d:'18/12',dia:'sex',sem:3,tipo:'arte',encarte:true,h:['A LISTA'],a:'DO NOEL',
  eq:'A lista do Noel (encarte)',obj:'Última sexta pra comprar antes do Natal. Encarte com 5 itens e os dois preços.',b:'"A lista de Natal da obra."'},
 {n:'08',d:'21/12',dia:'seg',sem:4,tipo:'arte',vazio:'varanda coberta com telha Plan, pronta pra ceia',h:['A FAMÍLIA TODA NA CEIA'],a:'E A VARANDA COBERTA.',prod:'Telha Plan PVC terracota 2,42 × 0,88',p:['R$ 89,90','R$ 120,00'],
  eq:'Varanda pra ceia',obj:'Área coberta pra receber a família. Depende de ter Plan PVC em estoque.',b:'Encaixa melhor ainda no conceito B.'},
 {n:'09',d:'23/12',dia:'qua',sem:4,tipo:'video',foto:'getulio-joinha',fy:'center 45%',h:['FELIZ NATAL','DA NOSSA EQUIPE'],a:'PRA SUA FAMÍLIA',
  eq:'Feliz Natal da equipe',obj:'Getúlio e a equipe desejando Feliz Natal, com o horário de 24 e 25/12 das 3 lojas no fim.',b:'Igual nos dois conceitos.'},
 {n:'10',d:'25/12',dia:'sex',sem:4,tipo:'arte',natal:true,h:['FELIZ'],a:'NATAL!',
  eq:'Feliz Natal',obj:'Sem venda. A fé da família pode entrar aqui, com a mensagem que vocês aprovarem.',b:'Igual nos dois conceitos.'},
 {n:'11',d:'28/12',dia:'seg',sem:5,tipo:'arte',foto:'telha-esmaltada',fy:'center 4%',h:['ONDE PINGA EM JANEIRO'],a:'SE TROCA AGORA.',prod:'Telha esmaltada 1 face (Wave)',p:['R$ 3,25','R$ 4,36'],
  eq:'Chuva de verão',obj:'Fecha o mês na chuva de janeiro, sem Natal.',b:'Igual nos dois conceitos.'},
];
export const ENCARTE=[['Telha portuguesa vermelha','R$ 1,87','R$ 2,20'],['Telha esmaltada 1 face (Wave)','R$ 3,25','R$ 4,36'],['Ripa aparajur 4 × 1,5','R$ 3,15','R$ 3,72'],['Telhão Casalit 2,44 × 0,50 m','R$ 22,50','R$ 27,90'],['Telha Plan PVC terracota','R$ 89,90','R$ 120,00']];
const CSS=`*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Avenir Next',sans-serif;background:${COR.vinho};color:#fff}
.foto{position:absolute;left:0;right:0;top:0;height:830px;background-size:cover}
.foto:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,10,12,.55) 0%,rgba(30,10,12,0) 22%,rgba(158,28,36,0) 55%,${COR.vinho} 100%)}
.vazio{position:absolute;left:0;right:0;top:0;height:830px;background:linear-gradient(180deg,#7d151c,${COR.vinho});display:grid;place-items:center}
.vazio span{background:rgba(255,255,255,.92);color:${COR.grafite};font:700 30px/1.3 'Avenir Next';padding:16px 26px;border-radius:14px;max-width:760px;text-align:center}
.logo{position:absolute;left:56px;top:48px;width:210px;z-index:5}
.selo{position:absolute;right:56px;top:66px;background:${COR.creme};color:${COR.vinho};font:800 24px/1 'Avenir Next';letter-spacing:2px;padding:12px 20px;border-radius:40px;z-index:5}
.tg{display:inline-block!important;background:${COR.verm};color:#fff;font:800 28px/1 'Avenir Next';letter-spacing:0;padding:12px 20px;margin-bottom:18px}
h1{position:absolute;left:56px;right:56px;bottom:330px;font-family:'Futura';font-weight:800;font-stretch:condensed;line-height:1;letter-spacing:-.5px;z-index:5}
h1 span{display:block}h1 .a{display:inline;background:${COR.creme};color:${COR.vinho};padding:2px 12px 6px;line-height:1.22;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.prod{position:absolute;left:56px;right:56px;bottom:200px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;z-index:5}
.prod .nm{font:600 30px/1.2 'Avenir Next';max-width:440px}
.preco{display:flex;gap:14px;align-items:stretch}.preco div{background:#fff;color:${COR.grafite};border-radius:12px;padding:10px 16px 12px;text-align:center}
.preco b{display:block;font:800 44px/1 'Futura';color:${COR.vinho}}.preco small{font:600 18px/1.2 'Avenir Next'}
.bar{position:absolute;left:0;right:0;bottom:0;height:140px;background:${COR.escuro};display:flex;align-items:center;justify-content:space-between;padding:0 56px;z-index:6;font:600 26px/1.25 'Avenir Next'}
.bar b{display:block;font:800 34px/1 'Avenir Next'}.nota{position:absolute;left:56px;bottom:152px;font:500 17px 'Avenir Next';opacity:.75;z-index:6}
.play{position:absolute;left:50%;top:330px;transform:translateX(-50%);width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.9);display:grid;place-items:center;z-index:5}
.enc{position:absolute;left:56px;right:56px;top:540px;background:${COR.creme};color:${COR.grafite};border-radius:18px;padding:18px 26px;z-index:5}
.enc div{display:grid;grid-template-columns:1fr 190px 150px;align-items:center;padding:14px 0;border-bottom:2px dashed #d9c9b8;font:600 28px 'Avenir Next'}.enc div:last-child{border:0}
.enc b{font:800 34px 'Futura';color:${COR.vinho};text-align:right}.enc i{font-style:normal;font:500 22px 'Avenir Next';text-align:right;opacity:.8}
.enc .th{font:700 18px 'Avenir Next';letter-spacing:1px;opacity:.7;padding-top:0}`;
export function html(p){
 const fundo=p.natal?`<div class="vazio" style="height:1350px;background:radial-gradient(800px 700px at 50% 40%,${COR.verm},${COR.vinho} 60%,${COR.escuro})"></div>`:p.encarte?'':p.vazio?`<div class="vazio"><span>Foto: ${p.vazio}</span></div>`:`<div class="foto" style="background-image:url(${foto(p.foto)});background-position:${p.fy}"></div>`;
 const h1=p.natal?`<h1 style="bottom:560px;text-align:center;font-size:170px"><span>${p.h[0]}</span><span class="a">${p.a}</span></h1><div style="position:absolute;left:120px;right:120px;top:880px;text-align:center;font:500 36px/1.35 'Avenir Next';z-index:5">Que o Natal seja de paz debaixo do teto de cada família.<br><b>Equipe Casa das Telhas</b></div>`:
  p.encarte?`<h1 style="top:200px;bottom:auto;font-size:120px"><span>${p.h[0]}</span><span class="a">${p.a}</span></h1><div style="position:absolute;left:56px;top:470px;font:600 32px 'Avenir Next';z-index:5">Última sexta pra comprar antes do Natal</div>`:
  `<h1 style="font-size:${Math.max(...p.h.map(x=>x.length),p.a.length*0.8)>22?70:86}px">${p.tag?`<span class="tg">${p.tag}</span>`:''}${p.h.map(x=>`<span>${x}</span>`).join('')}<span class="a">${p.a}</span></h1>`;
 const prod=p.prod?`<div class="prod"><div class="nm">${p.prod}</div><div class="preco"><div><b>${p.p[0]}</b><small>à vista</small></div><div><b style="font-size:34px">${p.p[1]}</b><small>em até 21x*</small></div></div></div><div class="nota">*21x sem juros em Visa e Mastercard. Preços da lista de 05/11, a confirmar.</div>`:'';
 const enc=p.encarte?`<div class="enc"><div class="th"><span>PRODUTO</span><span style="text-align:right">À VISTA</span><span style="text-align:right">EM ATÉ 21x*</span></div>${ENCARTE.map(([a,b,c])=>`<div><span>${a}</span><b>${b}</b><i>${c}</i></div>`).join('')}</div><div class="nota">*21x sem juros em Visa e Mastercard. Preços da lista de 05/11, a confirmar.</div>`:'';
 return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body>${fundo}<img class="logo" src="${LOGO_B}">${p.natal?'':'<div class="selo">NATAL DO TRENÓ</div>'}
 ${p.tipo==='video'?`<div class="play"><svg width="56" height="56" viewBox="0 0 24 24" fill="${COR.vinho}"><path d="M7 4v16l13-8z"/></svg></div>`:''}${h1}${prod}${enc}
 ${p.natal?'':`<div class="bar"><div><b>(22) 99858-4910</b>Peça seu orçamento no WhatsApp</div><div style="text-align:right">3 lojas em Campos<br>Frete grátis: consulte sua cidade</div></div>`}</body>`;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1350}});
 for(const p of PECAS){ await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(120);
  const o=await pg.evaluate(()=>{const h=document.querySelector('h1').getBoundingClientRect();const pr=document.querySelector('.prod,.bar');return [...document.querySelectorAll('h1 span')].some(s=>s.getBoundingClientRect().right>1030)?'largo':''}); if(o)console.log(p.n,o);
  await pg.screenshot({path:`${AQUI}/artes/${p.n}.jpg`,type:'jpeg',quality:88}); }
 const g=[...PECAS].reverse().map(p=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${AQUI}/artes/${p.n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
 await pg.setViewportSize({width:1200,height:2010}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start">${g}`); await pg.waitForTimeout(400); await pg.screenshot({path:`${AQUI}/artes/feed.jpg`,type:'jpeg',quality:85});
 await b.close();
}
