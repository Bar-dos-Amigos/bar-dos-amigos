import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { loadContent } from './content.mjs';
if(process.env.EDITORIAL_PREVIEW) throw new Error('Prévia privada não pode gerar build público.');
const {redirects,posts}=loadContent();
for(const args of [['build'],['build','--ssr','src/editorial/render.tsx','--outDir','.ssr']]) {
 const r=spawnSync('node',['node_modules/vite/bin/vite.js',...args],{stdio:'inherit'});
 if(r.status!==0)process.exit(r.status??1);
}
const {render,getPage,publicPaths,ORIGIN}=await import('../.ssr/render.js');
// public/ is copied wholesale by Vite. Remove unpublished editorial media before delivery.
fs.rmSync('dist/assets/editorial',{recursive:true,force:true});
for(const asset of new Set(posts.flatMap(p=>[p.cover,...p.media].map(m=>m.src)))) {
 const dest=path.join('dist',asset);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join('public',asset),dest);
}
const template=fs.readFileSync('dist/index.html','utf8');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const pathname of [...publicPaths(),'/404']) {
 const page=getPage(pathname),p=page.post,canonical=ORIGIN+pathname,image=ORIGIN+(p?.cover.src??'/logo512.png');
 const structured=p?[
  {'@context':'https://schema.org','@type':p.section==='noticias'?'NewsArticle':'Article',headline:p.title,description:p.summary,image:[image],datePublished:p.publishedAt,dateModified:p.updatedAt??p.publishedAt,author:{'@type':'Person',name:p.author.name,url:p.author.url},publisher:{'@type':'Organization',name:'Bar dos Amigos Online',url:ORIGIN},mainEntityOfPage:canonical},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Início',item:ORIGIN+'/'},{'@type':'ListItem',position:2,name:({noticias:'Notícias',guias:'Guias',eventos:'Eventos'})[p.section],item:ORIGIN+'/'+p.section},{'@type':'ListItem',position:3,name:p.title,item:canonical}]}
 ]:[];
 const head=`<title>${esc(page.title)} | Bar dos Amigos</title>
<meta name="description" content="${esc(page.description)}"/><link rel="canonical" href="${canonical}"/>
<meta name="robots" content="${page.kind==='404'?'noindex, follow':'index, follow'}"/>
<meta property="og:type" content="${p?'article':'website'}"/><meta property="og:locale" content="pt_BR"/><meta property="og:site_name" content="Bar dos Amigos Online"/>
<meta property="og:title" content="${esc(page.title)}"/><meta property="og:description" content="${esc(page.description)}"/><meta property="og:url" content="${canonical}"/>
<meta property="og:image" content="${image}"/><meta property="og:image:alt" content="${esc(p?.cover.alt??'Bar dos Amigos Online')}"/>
<meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${esc(page.title)}"/><meta name="twitter:description" content="${esc(page.description)}"/><meta name="twitter:image" content="${image}"/>
${p?`<meta property="article:published_time" content="${p.publishedAt}"/>${p.updatedAt?`<meta property="article:modified_time" content="${p.updatedAt}"/>`:''}`:''}
${structured.map(s=>`<script type="application/ld+json">${JSON.stringify(s).replace(/</g,'\\u003c')}</script>`).join('\n')}`;
 const html=template.replace('<!--editorial-head-->',head).replace('<div id="app"></div>',`<div id="app">${render(pathname)}</div>`);
 const target=pathname==='/'?'dist/index.html':pathname==='/404'?'dist/404.html':`dist${pathname}.html`;
 fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);
}
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publicPaths().map(p=>`<url><loc>${ORIGIN+p}</loc>${getPage(p).post?`<lastmod>${getPage(p).post.updatedAt??getPage(p).post.publishedAt}</lastmod>`:''}</url>`).join('')}</urlset>`);
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
const output='.vercel/output';fs.mkdirSync(output,{recursive:true});
fs.rmSync(`${output}/static`,{recursive:true,force:true});fs.cpSync('dist',`${output}/static`,{recursive:true});
const publisher=process.env.ADSENSE_PUBLISHER_ID?.trim()??'';
fs.writeFileSync(`${output}/static/ads.txt`,`${/^pub-\d{10,}$/.test(publisher)&&publisher!=='pub-0000000000000000'?`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`:'# ADSENSE_PUBLISHER_ID is not configured.\n'}subdomain=paldexbr.bardosamigos.com.br\n`);
const routes=[...Object.entries(redirects).map(([src,destination])=>({src:src+'/?',status:308,headers:{Location:destination}})),{src:'/',dest:'/index.html'},...publicPaths().filter(p=>p!=='/').map(p=>({src:p+'/?',dest:p+'.html'})),{handle:'filesystem'},{src:'/.*',dest:'/404.html',status:404}];
fs.writeFileSync(`${output}/config.json`,JSON.stringify({version:3,routes},null,2));
console.log(`HTML estático: ${publicPaths().length} páginas; sitemap e 404 gerados.`);
