import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
const markdown = new Marked({renderer:{html:()=>''}});
import sanitize from 'sanitize-html';
import { z } from 'zod';

export const origin = 'https://bardosamigos.com.br';
export const sections = { noticias: 'Notícias', guias: 'Guias', eventos: 'Eventos' };
const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const url = z.string().url().refine(v => /^https:\/\//.test(v), 'Use uma URL HTTPS');
const date = z.iso.datetime({ offset: true });
const imageSchema = z.object({ src: z.string().regex(/^\/assets\/editorial\/[a-zA-Z0-9/_-]+\.(avif|webp|png|jpg|jpeg)$/), alt: text, credit: text, permission: text, width: z.number().int().positive(), height: z.number().int().positive() });
const schema = z.object({
  id: slug, slug, title: text, summary: text, section: z.enum(['noticias','guias','eventos']),
  topics: z.array(slug).default([]), author: slug, status: z.enum(['draft','published']),
  publishedAt: date.optional(), updatedAt: date.optional(), updateReason: text.optional(),
  featured: z.boolean().default(false), seoTitle: text.optional(), seoDescription: text.optional(),
  cover: imageSchema, media: z.array(imageSchema).default([]),
  videos: z.array(z.object({provider:z.literal('youtube'),id:z.string().regex(/^[A-Za-z0-9_-]{11}$/),title:text,context:text})).default([]),
  sources: z.array(z.object({ label: text, url })).default([]),
  firsthand: text.optional(), related: z.array(slug).default([]), redirects: z.array(z.string().regex(/^\/(noticias|guias|eventos)\/[a-z0-9-]+$/)).default([]),
}).strict();

export function renderMarkdown(body, media = []) {
  // HTML and embeds supplied by editors are never executed. Video links use normal HTTPS links.
  const html = markdown.parse(body, { gfm: true });
  return sanitize(html, { allowedTags: ['p','h2','h3','h4','ul','ol','li','strong','em','blockquote','a','pre','code','hr','br','img'], allowedAttributes: { a: ['href','title'], img: ['src','alt','width','height','loading','decoding'] }, allowedSchemes: ['https'], allowProtocolRelative: false,
    transformTags: { img: (_tag, attrs) => {
      const image = media.find(m=>m.src===attrs.src);
      if(!image)throw new Error(`media: imagem não declarada: ${attrs.src}`);
      return {tagName:'img',attribs:{src:image.src,alt:image.alt,width:String(image.width),height:String(image.height),loading:'lazy',decoding:'async'}};
    } },
  });
}

export function loadContent(root = process.cwd(), { preview = false, now = new Date() } = {}) {
  const dir = path.join(root, 'content/posts');
  const authorsDir = path.join(root, 'content/authors');
  const authors = Object.fromEntries(fs.existsSync(authorsDir) ? fs.readdirSync(authorsDir).filter(f=>f.endsWith('.json')).map(f => {
    const author = z.object({ name: text, url }).strict().parse(JSON.parse(fs.readFileSync(path.join(authorsDir,f),'utf8')));
    return [f.slice(0,-5), author];
  }) : []);
  const ids = new Set(), paths = new Set();
  const posts = (fs.existsSync(dir) ? fs.readdirSync(dir).filter(f=>f.endsWith('.md')).sort() : []).flatMap(file => {
    const {data, content} = matter(fs.readFileSync(path.join(dir,file),'utf8'));
    // Drafts are excluded BEFORE validation, serialization, or browser bundling.
    if (data.status === 'draft' && !preview) return [];
    const result = schema.safeParse(data);
    if (!result.success) throw new Error(`${file}: ${result.error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join('; ')}`);
    const p = result.data;
    const fail = field => { throw new Error(`${file}: campo inválido: ${field}`); };
    if (!content.trim()) fail('body');
    if (!authors[p.author]) fail('author (cadastre uma pessoa real em content/authors)');
    if (!p.sources.length && !p.firsthand) fail('sources ou firsthand');
    if (p.status === 'published' && (!p.publishedAt || new Date(p.publishedAt)>now)) fail('publishedAt (data futura não publica automaticamente)');
    if (p.updatedAt && (!p.updateReason || !p.publishedAt || new Date(p.updatedAt)<new Date(p.publishedAt) || new Date(p.updatedAt)>now)) fail('updatedAt/updateReason');
    const pathname = `/${p.section}/${p.slug}`;
    if (ids.has(p.id)) fail('id duplicado');
    if (paths.has(pathname)) fail('slug duplicado');
    ids.add(p.id); paths.add(pathname);
    for (const [i,item] of [p.cover,...p.media].entries()) {
     const image = path.join(root,'public',item.src), field=i?'media.src':'cover.src';
     if (!fs.existsSync(image) || !fs.realpathSync(image).startsWith(fs.realpathSync(path.join(root,'public'))+path.sep)) fail(`${field} (arquivo público inexistente ou fora de public)`);
     if (fs.statSync(image).size>2*1024*1024) fail(`${field} (limite de 2 MB)`);
    }
    return [{...p, author: authors[p.author], path: pathname, html: renderMarkdown(content,p.media)}];
  }).sort((a,b)=>(b.publishedAt??'').localeCompare(a.publishedAt??''));
  const redirects = new Map();
  for (const p of posts) for (const old of p.redirects) {
    if (paths.has(old) || redirects.has(old)) throw new Error(`redirects: colisão em ${old}`);
    redirects.set(old,p.path);
  }
  const featured = posts.filter(p=>p.featured);
  if (featured.length>1) throw new Error('featured: selecione apenas um destaque');
  return { posts, redirects: Object.fromEntries(redirects), preview };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const {posts}=loadContent();
  console.log(`Conteúdo validado: ${posts.length} publicações públicas. Rascunhos excluídos.`);
}
