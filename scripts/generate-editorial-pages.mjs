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
// Category describes the topic; kind determines news eligibility.
const isNews=a=>a.kind==="news";
const published=a=>a.publishedAt||a.date;
const recent=a=>{
 if(!isNews(a)) return false;
 const now=Date.now();
 // If only a date is known, conservatively use the two most recent local calendar days.
 // Never invent an hour. Exact timestamps take precedence.
 if(a.publishedAt){
  const ms=Date.parse(a.publishedAt);
  return Number.isFinite(ms)&&ms<=now&&now-ms<48*3600000;
 }
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(now));
 const previous=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(now-24*3600000));
 return a.date===today||a.date===previous;
};
const newsroom=JSON.parse(readFileSync("src/content/newsroom.json","utf8"));
const newsroomBody=`<h1>${esc(newsroom.title)}</h1><p>${esc(newsroom.summary)}</p>${newsroom.sections.map(s=>`<h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>`).join("")}<h2>Contato</h2><a href="https://www.instagram.com/bar_dos_amigos_online/">Instagram oficial do Bar dos Amigos</a>`;
const pages=[
 {path:"/",title:"Bar dos Amigos | Games, Anime e Cultura Pop",description:"Notícias de games, anime e cultura pop, vídeos e produções originais do Bar dos Amigos.",image:"/assets/editorial/bda-avatar.png",body:`<h1>Bar dos Amigos</h1><p>Games, anime, cultura pop e produções originais.</p><h2>Últimas notícias</h2>${list(articles)}<a href="/originais">BDA Originals</a> · <a href="/noticias">Notícias</a>`},
 {path:"/noticias",title:"Notícias | Bar dos Amigos",description:"Acompanhe notícias, lançamentos, eventos de games, anime e cultura pop.",image:"/assets/editorial/bda-avatar.png",body:`<h1>Notícias</h1>${list(articles)}`},
 {path:"/originais",title:"BDA Originals | Bar dos Amigos",description:"Produções autorais e episódios de KAIZOKU: Fragmentos do Tempo.",image:"/assets/editorial/kaizoku-ep01.webp",body:`<h1>BDA Originals</h1>${list(articles.filter(a=>a.category==="Originais"))}`},
 {path:"/redacao",title:newsroom.title+" | Bar dos Amigos",description:newsroom.summary,image:"/assets/editorial/bda-avatar.png",body:newsroomBody},
 ...articles.map(a=>({path:"/noticias/"+a.slug,title:a.title+" | Bar dos Amigos",description:a.summary,image:a.image,imageAlt:a.imageAlt,type:"article",news:isNews(a),headline:a.title,date:published(a),modified:a.modifiedAt,body:`<article><h1>${esc(a.title)}</h1><p>${esc(a.summary)}</p><p><a href="/redacao">Redação Bar dos Amigos</a> · <time datetime="${esc(published(a))}">${esc(a.date)}</time></p><img style="width:100%;max-width:780px" src="${esc(a.image)}" alt="${esc(a.imageAlt)}">${a.imageCredit?`<p>Imagem: ${esc(a.imageCredit)}</p>`:""}${a.videoId?`<p><a href="https://www.youtube.com/watch?v=${esc(a.videoId)}">Assistir ao vídeo</a></p>`:""}${a.sections.map(s=>`<h2>${esc(s.title)}</h2><p>${esc(s.body)}</p>`).join("")}<h2>Fontes</h2><ul>${a.sources.map(s=>`<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`).join("")}</ul><h2>Veja também</h2>${list(articles.filter(b=>b.slug!==a.slug).slice(0,3))}</article>`}))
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
  `<meta name="robots" content="${preview?"noindex, nofollow":"index, follow, max-image-preview:large"}">`,
  page.date?`<meta property="article:published_time" content="${esc(page.date)}">`:"",
  page.modified?`<meta property="article:modified_time" content="${esc(page.modified)}">`:"",
  page.type==="article"?`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":page.news?"NewsArticle":"Article",headline:page.headline,description:page.description,image:origin+page.image,datePublished:page.date,...(page.modified?{dateModified:page.modified}:{}),author:{"@type":"Organization",name:"Redação Bar dos Amigos",url:origin+"/redacao"},publisher:{"@type":"Organization",name:"Bar dos Amigos",url:origin,logo:{"@type":"ImageObject",url:origin+"/assets/editorial/bda-avatar.png"}},mainEntityOfPage:canonical}).replaceAll("<","\\u003c")}</script>`:""
 ].filter(Boolean).join("\n");
 return template.replace(/<title>[\s\S]*?<\/title>/i,"").replace(/<meta\s+(?:name|property)="(?:description|og:(?:type|url|title|description|image|image:alt)|twitter:(?:title|description|image)|robots)"[\s\S]*?\/>/gi,"").replace(/<link rel="canonical"[^>]*>/i,"").replace("</head>",metadata+"\n</head>").replace('<div id="app"></div>',`<div id="app"><main class="portal-shell portal-page"><a href="/">Bar dos Amigos</a> · <a href="/noticias">Notícias</a> · <a href="/redacao">Redação</a><div class="portal-prose">${page.body}</div></main></div>`);
}
for(const page of pages){const dir=join("dist",page.path);mkdirSync(dir,{recursive:true});writeFileSync(join(dir,"index.html"),render(page));}
const privacyDir=join("dist","privacidade");mkdirSync(privacyDir,{recursive:true});writeFileSync(join(privacyDir,"index.html"),render({path:"/privacidade",title:"Política de privacidade | Bar dos Amigos",description:"Política de privacidade do Bar dos Amigos.",image:"/assets/editorial/bda-avatar.png",body:"<h1>Política de privacidade</h1><p>Carregando a política de privacidade.</p>"}));
writeFileSync("dist/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages,{path:"/privacidade"}].map(p=>`<url><loc>${esc(origin+p.path)}</loc>${p.modified||p.date?`<lastmod>${esc(p.modified||p.date)}</lastmod>`:""}</url>`).join("")}</urlset>\n`);
writeFileSync("dist/news-sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${articles.filter(recent).map(a=>`<url><loc>${esc(origin+"/noticias/"+a.slug)}</loc><news:news><news:publication><news:name>Bar dos Amigos</news:name><news:language>pt</news:language></news:publication><news:publication_date>${esc(published(a))}</news:publication_date><news:title>${esc(a.title)}</news:title></news:news></url>`).join("")}</urlset>\n`);
writeFileSync("dist/robots.txt",preview?"User-agent: *\nDisallow: /\n":"User-agent: *\nAllow: /\nSitemap: "+origin+"/sitemap.xml\nSitemap: "+origin+"/news-sitemap.xml\n");
console.log("Editorial pages generated:",pages.length);
