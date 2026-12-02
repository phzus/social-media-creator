// Fundo (wallpaper) puro da identidade de dezembro, em PNG: 3 cores, com e sem rodapé. Uso: node template.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { html } from './identidade-proposta.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url)); const OUT=path.join(AQUI,'../../identidade/template-dezembro'); fs.mkdirSync(OUT,{recursive:true});
const require=createRequire(path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1350}});
const NOME={azul:'azul-clinica',lar:'laranja-pet',creme:'creme-jardim-agro'};
for(const tema of ['azul','lar','creme']) for(const rodape of [false,true]){
 await pg.setContent(html({tema,h:'',pill:'',vazio:'x',cta:'Chame no WhatsApp'}));
 await pg.evaluate(r=>{document.querySelector('h1')?.remove();document.querySelector('.pill')?.remove();document.querySelector('.foto')?.remove();if(!r)document.querySelector('.bar')?.remove();},rodape);
 await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(150);
 await pg.screenshot({path:`${OUT}/fundo-${NOME[tema]}${rodape?'-com-rodape':''}.png`});
}
await b.close(); console.log(OUT);
