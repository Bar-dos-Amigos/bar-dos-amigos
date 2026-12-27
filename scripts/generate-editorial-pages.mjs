// Emit real static landing pages for indexing and social previews.
// The React app takes over the pre-rendered content after loading.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const articles=JSON.parse(readFileSync("src/content/articles.json","utf8"));
const template=readFileSync("dist/index.html","utf8");
const origin="https://bardosamigos.com.br";
const preview=process.env.VERCEL_ENV==="preview";
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const articleLink=a=>`<li><a href="/noticias/${esc(a.slug)}">${esc(a.title)}</a><p>${esc(a.summary)}</p></li>`;
const list=items=>`<ul>${items.map(articleLink).join("")}</ul>`;
const pages=[
 {path:"/",title:"Bar dos Amigos | Games, Anime e Cultura Pop",description:"Notícias de games, anime e cultura pop, vídeos e produções originais do Bar dos Amigos.",image:"/assets/editorial/bda-avatar.png",body:`<h1>Bar dos Amigos</h1><p>Games, anime, cultura pop e produções originais.</p><h2>Últimas notícias</h2>${list(articles)}<a href="/originais">BDA Originals</a> · <a href="/noticias">Notícias</a>`},
 {path:"/noticias",title:"Notícias | Bar dos Amigos",description:"Acompanhe notícias, lançamentos, eventos de games, anime e cultura pop.",image:"/assets/editorial/bda-avatar.png",body:`<h1>Notícias</h1>${list(articles)}`},
 {path:"/originais",title:"BDA Originals | Bar dos Amigos",description:"Produções autorais e episódios de KAIZOKU: Fragmentos do Tempo.",image:"/assets/editorial/kaizoku-ep01.webp",body:`<h1>BDA Originals</h1>${list(articles.filter(a=>a.category==="Originais"))}`},
 ...articles.map(a=>({path:"/noticias/"+a.slug,title:a.title+" | Bar dos Amigos",description:a.summary,image:a.image,imageAlt:a.imageAlt,type:"article",date:a.date,body:`<article><h1>${esc(a.title)}</h1><p>${esc(a.summary)}</p><p>Redação Bar dos Amigos · ${esc(a.date)}</p><img style="width:100%;max-width:780px" src="${esc(a.image)}" alt="${esc(a.imageAlt)}">${a.videoId?`<p><a href="https://www.youtube.com/watch?v=${esc(a.videoId)}">Assistir ao vídeo</a></p>`:""}${a.sections.map(s=>`<h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>`).join("")}<h2>Fontes</h2><ul>${a.sources.map(s=>`<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`).join("")}</ul></article>`}))
];
function render(page) {
 const canonical=origin+page.path;
 const type=page.type||"website";
 const metadata=[
  `<title>${esc(page.title)}</title>`,
  `<meta name="description" content="${esc(page.description)}">`,
  `<meta property="og:type" content="${type}">`,
  `<meta property="og:url" content="${esc(canonical)}">`,
  `<meta property="og:title" content="${esc(page.title)}">`,
  `<meta property="og:description" content="${esc(page.description)}">`,
  `<meta property="og:image" content="${esc(origin+page.image)}">`,
  `<meta property="og:image:alt" content="${esc(page.imageAlt||"Bar dos Amigos")}">`,
  `<meta name="twitter:title" content="${esc(page.title)}">`,
  `<meta name="twitter:description" content="${esc(page.description)}">`,
  `<meta name="twitter:image" content="${esc(origin+page.image)}">`,
  `<link rel="canonical" href="${esc(canonical)}">`,
  `<meta name="robots" content="${preview?"noindex, nofollow":"index, follow"}">`,
  page.date?`<meta property="article:published_time" content="${page.date}T12:00:00-03:00">`:"",
  page.type==="article"?`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Article",headline:page.title,description:page.description,image:origin+page.image,datePublished:page.date,author:{"@type":"Organization",name:"Bar dos Amigos"},publisher:{"@type":"Organization",name:"Bar dos Amigos"},mainEntityOfPage:canonical}).replaceAll("<","\\u003c")}</script>`:""
 ].filter(Boolean).join("\n");
 return template.replace(/<title>[\s\S]*?<\/title>/i,"").replace(/<meta\s+(?:name|property)="(?:description|og:(?:type|url|title|description|image|image:alt)|twitter:(?:title|description|image)|robots)"[\s\S]*?\/>/gi,"").replace(/<link rel="canonical"[^>]*>/i,"").replace("</head>",metadata+"\n</head>").replace('<div id="app"></div>',`<div id="app"><main class="portal-shell portal-page"><a href="/">Bar dos Amigos</a> · <a href="/noticias">Notícias</a><div class="portal-prose">${page.body}</div></main></div>`);
}
for(const page of pages){const dir=join("dist",page.path);mkdirSync(dir,{recursive:true});writeFileSync(join(dir,"index.html"),render(page));}
const privacyDir=join("dist","privacidade");mkdirSync(privacyDir,{recursive:true});writeFileSync(join(privacyDir,"index.html"),render({path:"/privacidade",title:"Política de privacidade | Bar dos Amigos",description:"Política de privacidade do Bar dos Amigos.",image:"/assets/editorial/bda-avatar.png",body:"<h1>Política de privacidade</h1><p>Carregando a política de privacidade.</p>"}));
writeFileSync("dist/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages,{path:"/privacidade"}].map(p=>`<url><loc>${esc(origin+p.path)}</loc></url>`).join("")}</urlset>\n`);
writeFileSync("dist/robots.txt",preview?"User-agent: *\nDisallow: /\n":"User-agent: *\nAllow: /\nSitemap: "+origin+"/sitemap.xml\n");
console.log("Editorial pages generated:",pages.length);
