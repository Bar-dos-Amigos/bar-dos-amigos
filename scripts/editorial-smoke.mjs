import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
const source=process.cwd(),root=fs.mkdtempSync(path.join(os.tmpdir(),'bda-editorial-smoke-'));
let server;
try {
 for(const name of ['src','scripts','public','vite.config.ts','tsconfig.json','index.html','package.json'])fs.cpSync(path.join(source,name),path.join(root,name),{recursive:true});
 fs.symlinkSync(path.join(source,'node_modules'),path.join(root,'node_modules'),'dir');
 fs.mkdirSync(path.join(root,'content/posts'),{recursive:true});fs.mkdirSync(path.join(root,'content/authors'),{recursive:true});fs.mkdirSync(path.join(root,'public/assets/editorial'),{recursive:true});
 fs.copyFileSync(path.join(source,'public/logo512.png'),path.join(root,'public/assets/editorial/fixture.png'));
 fs.writeFileSync(path.join(root,'public/assets/editorial/private.png'),'IMAGEM-PRIVADA-BDA');
 fs.writeFileSync(path.join(root,'content/authors/fixture.json'),JSON.stringify({name:'Autoria de teste, não publicar',url:'https://example.org/author'}));
 const base={summary:'Resumo verificável do teste.',section:'noticias',topics:['teste'],author:'fixture',status:'published',publishedAt:'2026-01-01T10:00:00-03:00',cover:{src:'/assets/editorial/fixture.png',alt:'Imagem da fixture',credit:'Fixture de validação',permission:'Uso apenas no teste',width:512,height:512},sources:[{label:'Fonte de teste',url:'https://example.org/source'}]};
 for(let i=1;i<=12;i++) {
  const p={...base,id:`fixture-${i}`,slug:`fixture-${i}`,title:`Matéria de validação ${i}`,featured:i===1,redirects:i===1?['/noticias/endereco-anterior']:[]};
  fs.writeFileSync(path.join(root,`content/posts/${i}.md`),'---\n'+JSON.stringify(p)+'\n---\n## Texto da publicação\n\nConteúdo principal verificável sem JavaScript.\n\n[Fonte externa](https://example.org).');
 }
 fs.writeFileSync(path.join(root,'content/posts/private.md'),'---\nstatus: draft\ntitle: SEGREDO-RASCUNHO-BDA\n---\nCORPO-PRIVADO-BDA');
 const result=spawnSync(process.execPath,['scripts/build.mjs'],{cwd:root,encoding:'utf8'});
 if(result.status!==0)throw new Error(result.stdout+'\n'+result.stderr);
 const artifact=path.join(root,'.vercel/output/static');
 const html=fs.readFileSync(path.join(artifact,'noticias/fixture-1.html'),'utf8');
 assert.match(html,/<h1>Matéria de validação 1<\/h1>/);assert.match(html,/Conteúdo principal verificável sem JavaScript/);
 assert.match(html,/name="description" content="Resumo verificável/);assert.match(html,/rel="canonical" href="https:\/\/bardosamigos.com.br\/noticias\/fixture-1"/);assert.match(html,/property="og:image" content="https:\/\/bardosamigos.com.br\/assets\/editorial\/fixture.png"/);
 const structured=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1]));assert.equal(structured[0]['@type'],'NewsArticle');assert.equal(structured[1]['@type'],'BreadcrumbList');assert.equal(structured[0].headline,'Matéria de validação 1');
 const index=fs.readFileSync(path.join(artifact,'index.html'),'utf8');assert(!index.includes('id="projects"'));assert(!index.includes('Guardian of Bravantus')); assert.equal([...index.matchAll(/href="\/noticias\/fixture-1"/g)].length,1);
 const page1=fs.readFileSync(path.join(artifact,'noticias.html'),'utf8'),page2=fs.readFileSync(path.join(artifact,'noticias/pagina/2.html'),'utf8');
 const links=s=>[...s.matchAll(/href="(\/noticias\/fixture-\d+)"/g)].map(m=>m[1]);assert.equal(links(page1).length,9);assert.equal(links(page2).length,3);assert.equal(new Set([...links(page1),...links(page2)]).size,12);
 assert.equal(links(html).length,3);assert(!links(html).includes('/noticias/fixture-1'));
 assert(!fs.existsSync(path.join(artifact,'guias.html')));
 function scan(dir) {for(const item of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,item.name);if(item.isDirectory())scan(p);else if(/\.(html|js|json|xml|txt)$/.test(p))assert(!/SEGREDO-RASCUNHO-BDA|CORPO-PRIVADO-BDA/.test(fs.readFileSync(p,'utf8')),`Rascunho vazou em ${p}`);}}
 scan(artifact);
 assert(!fs.existsSync(path.join(artifact,'assets/editorial/private.png')),'Imagem de rascunho exposta');
 server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']});
 const port=await new Promise((resolve,reject)=>{server.once('error',reject);server.stdout.on('data',chunk=>{const m=chunk.toString().match(/porta (\d+)/);if(m)resolve(m[1]);});server.once('exit',code=>reject(new Error('Servidor encerrou: '+code)));});
 for(const [url,status] of [['/',200],['/noticias',200],['/noticias/fixture-1',200],['/noticias/pagina/2',200],['/privacidade',200],['/sitemap.xml',200],['/robots.txt',200],['/ads.txt',200],['/nao-existe',404],['/guias',404],['/noticias/private',404],['/noticias/endereco-anterior',308]]) {
  const response=await fetch(`http://127.0.0.1:${port}${url}`,{redirect:'manual'});assert.equal(response.status,status,url);if(status===308)assert.equal(response.headers.get('location'),'/noticias/fixture-1');
 }
 const sitemap=fs.readFileSync(path.join(artifact,'sitemap.xml'),'utf8');assert(!sitemap.includes('private'));assert(sitemap.includes('/noticias/pagina/2'));
 console.log('PASS: publicação sem componentes; HTML, metadados e JSON-LD; paginação 9+3; relacionados; rascunhos ausentes dos artefatos; 12 verificações HTTP, incluindo 308 e 404.');
 if(process.env.BDA_KEEP_FIXTURE==='1')console.log('Fixture isolada: '+root);
} finally {
 server?.kill();if(process.env.BDA_KEEP_FIXTURE!=='1')fs.rmSync(root,{recursive:true,force:true});
}
