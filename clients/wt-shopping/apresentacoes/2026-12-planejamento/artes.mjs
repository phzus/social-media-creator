// Protótipos 1080x1350 das 12 peças de dezembro da WT. Uso: node artes.mjs [num...]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { html } from './identidade-proposta.mjs'; import { PECAS } from './pecas.mjs';
const AQUI=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(process.env.PW_DIR?path.join(process.env.PW_DIR,'package.json'):path.join(AQUI,'../../../../package.json')); const { chromium }=require('@playwright/test');
const so=process.argv.slice(2); const b=await chromium.launch({channel:'chrome'}); const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(const p of PECAS){ if(so.length&&!so.includes(p.n))continue; await pg.setContent(html(p)); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(150);
 const over=await pg.evaluate(()=>{const h=document.querySelector('h1').getBoundingClientRect();return h.height>360?'headline alta '+Math.round(h.height):''}); if(over)console.log(p.n,over);
 await pg.screenshot({path:`${AQUI}/artes/${p.n}.jpg`,type:'jpeg',quality:88}); }
const g=[...PECAS].reverse().map(p=>`<img src="data:image/jpeg;base64,${fs.readFileSync(`${AQUI}/artes/${p.n}.jpg`).toString('base64')}" style="width:100%;display:block">`).join('');
await pg.setViewportSize({width:1200,height:2010}); await pg.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:start">${g}`); await pg.waitForTimeout(400); await pg.screenshot({path:`${AQUI}/artes/feed.jpg`,type:'jpeg',quality:85});
await b.close();
