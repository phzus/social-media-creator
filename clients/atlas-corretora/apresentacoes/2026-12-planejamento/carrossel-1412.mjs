// Carrossel de seg 14/12 ("Dezembro com D"), os 6 slides no sistema "papel". Uso: node carrossel-1412.mjs
// Copy: plugin de PH (09/12), aprovada pela Bharbara em 10/12. Fonte da legenda: pecas.mjs (n:'02').
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { html } from './artes.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(process.env.PW_DIR?path.join(process.env.PW_DIR,'package.json'):path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const base={tipo:'carrossel',tema:'papel',h:['Dezembro com'],a:'D',big:true};
const S=[
 {foto:'conversivel',pos:'center 60%',ap:'de dirigir por horas para reencontrar quem você não vê há meses.'},
 {foto:'saindo',pos:'center 55%',ap:'de descobrir lugares que passaram o ano inteiro na sua lista de desejos.'},
 {foto:'volante',pos:'center 45%',ap:'de dar uma pausa na rotina e pegar a estrada sem pressa de voltar.'},
 {foto:'ceia',pos:'center 50%',ap:'de demorar no almoço porque, finalmente, você não tem horário para cumprir.'},
 {foto:'malas',pos:'center 40%',ap:'de deixar <b>o seguro do carro em dia</b> antes de colocar as malas no porta-malas.'},
 {foto:'estrada-mato',pos:'center 50%',tipo:'arte',cta:'Salva e manda pra quem vai pegar a estrada',fim:true,
  ap:'de dedicar seu tempo ao que você planejou o ano inteiro.<br><br><b>Antes da viagem, a Atlas confere seu seguro com você.</b>'},
];
const out=path.join(AQUI,'artes/1412'); fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1440}});
for(const [i,s] of S.entries()){
 let h=html({...base,...s}).replace('<div class="tag">Dezembro sem susto</div>',`<div class="tag">Dezembro sem susto · ${i+1}/6</div>`);
 h=h.replace('</style>','.ap b{font-weight:700;color:var(--it)}.foto{height:'+(s.fim?640:700)+'px}'+(s.fim?'.user{display:none}':'')+'</style>');
 await pg.setContent(h); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(150);
 const over=await pg.evaluate(()=>[...document.querySelectorAll('h1 span,h1 em,.ap,.cta')].filter(e=>{const r=e.getBoundingClientRect();return r.right>1030}).map(e=>e.className+e.tagName));
 if(over.length)console.log(i+1,'ESTOURA',over);
 await pg.screenshot({path:`${out}/0${i+1}.jpg`,type:'jpeg',quality:90});
}
await b.close(); console.log('ok');
