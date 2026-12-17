// Variantes de teste de copy em cima de uma peça do artes-v2 (mesmo layout, mesma foto). Uso: node artes-v2-variantes.mjs
// Saída: artes-v2/<n>-teste-<id>.jpg. A peça original não é tocada.
import { createRequire } from 'module'; import path from 'path'; import { fileURLToPath } from 'url';
import { PECAS } from './artes.mjs'; import { html, montar } from './artes-v2.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
// 09 · teste B (PH, 17/12): dor concreta no apoio e pergunta no CTA.
const VAR=[{n:'09',id:'b',h:'Quando a luz acaba, o que não pode',a:'parar na sua casa?',
 ap:'Ficar sem internet, alimentos estragando e sua rotina interrompida são consequências de quedas de energia.',
 cta:'Sua casa está preparada para isso?'},
 // 09 · teste C (PH, 17/12): o B sem as caixas EcoFlow e BLUETTI; headline e apoio maiores pra ocupar o espaço.
 {n:'09',id:'c',marcas:false,sz:112,apcss:'font-size:38px;right:72px',h:'Quando a luz acaba, o que não pode',a:'parar na sua casa?',
 ap:'Ficar sem internet, alimentos estragando e sua rotina interrompida são consequências de quedas de energia.',
 cta:'Sua casa está preparada para isso?'}];
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1440}});
for(const v of VAR){ const p={...PECAS.find(x=>x.n===v.n),...v};
 await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready);
 if(v.apcss)await pg.evaluate(c=>{const e=document.querySelector('[data-ap]');if(e)e.style.cssText+=';'+c},v.apcss);
 const prob=await pg.evaluate(montar); if(prob)console.log(v.n,v.id,prob);
 await pg.screenshot({path:path.join(AQUI,'artes-v2',`${v.n}-teste-${v.id}.jpg`),type:'jpeg',quality:88}); }
await b.close();
