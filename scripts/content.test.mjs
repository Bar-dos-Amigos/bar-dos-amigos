import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { loadContent, renderMarkdown } from './content.mjs';
let root;
export const fixture = {
 id:'fixture-one',slug:'fixture-one',title:'Matéria de teste',summary:'Resumo de teste.',section:'noticias',topics:['games'],author:'editor',status:'published',publishedAt:'2026-01-01T10:00:00-03:00',featured:true,
 cover:{src:'/assets/editorial/test.png',alt:'Imagem de teste',credit:'Material de teste',permission:'Fixture local, não publicar',width:10,height:10},sources:[{label:'Referência de teste',url:'https://example.org'}],
};
export function setupFixture(target) {
 fs.mkdirSync(path.join(target,'content/posts'),{recursive:true});fs.mkdirSync(path.join(target,'content/authors'),{recursive:true});fs.mkdirSync(path.join(target,'public/assets/editorial'),{recursive:true});
 fs.writeFileSync(path.join(target,'content/authors/editor.json'),JSON.stringify({name:'Editor de teste',url:'https://example.org/editor'}));
 fs.writeFileSync(path.join(target,'public/assets/editorial/test.png'),Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6u5kAAAAASUVORK5CYII=','base64'));
}
export function writePost(target,file,data=fixture,body='## Texto verificado\n\nCorpo da matéria de teste.') {fs.writeFileSync(path.join(target,'content/posts',file),'---\n'+JSON.stringify(data)+'\n---\n'+body);}
beforeEach(()=>{root=fs.mkdtempSync(path.join(os.tmpdir(),'bda-content-'));setupFixture(root);});
afterEach(()=>fs.rmSync(root,{recursive:true,force:true}));
describe('Contrato de publicação',()=>{
 it('publica Markdown e preserva autoria e URL',()=>{writePost(root,'one.md');const {posts}=loadContent(root);expect(posts[0]).toMatchObject({path:'/noticias/fixture-one',author:{name:'Editor de teste'}});expect(posts[0].html).toContain('<h2>Texto verificado</h2>');});
 it('exclui rascunhos antes de validar e serializar',()=>{writePost(root,'private.md',{status:'draft',secret:'NAO-EXPOR'},'CORPO-PRIVADO');expect(JSON.stringify(loadContent(root))).not.toMatch(/NAO-EXPOR|CORPO-PRIVADO/);});
 it('permite prévia de rascunho somente explicitamente',()=>{writePost(root,'draft.md',{...fixture,status:'draft',publishedAt:undefined});expect(loadContent(root,{preview:true}).posts).toHaveLength(1);});
 it.each(['title','summary','author','cover','section','publishedAt'])('identifica campo obrigatório %s',field=>{const data={...fixture};delete data[field];writePost(root,'one.md',data);expect(()=>loadContent(root)).toThrow(new RegExp(field));});
 it('impede data futura e atualização sem justificativa',()=>{writePost(root,'one.md',{...fixture,publishedAt:'2099-01-01T00:00:00Z'});expect(()=>loadContent(root)).toThrow(/publishedAt/);writePost(root,'one.md',{...fixture,updatedAt:'2026-02-01T00:00:00Z'});expect(()=>loadContent(root)).toThrow(/updateReason/);});
 it('impede IDs e slugs duplicados',()=>{writePost(root,'one.md');writePost(root,'two.md',{...fixture,slug:'second',featured:false});expect(()=>loadContent(root)).toThrow(/id duplicado/);writePost(root,'two.md',{...fixture,id:'second',featured:false});expect(()=>loadContent(root)).toThrow(/slug duplicado/);});
 it('impede colisões de redirecionamento',()=>{writePost(root,'one.md',{...fixture,redirects:['/noticias/fixture-one']});expect(()=>loadContent(root)).toThrow(/redirects/);});
 it('exige fonte ou relato próprio',()=>{writePost(root,'one.md',{...fixture,sources:[]});expect(()=>loadContent(root)).toThrow(/sources/);});
 it('rejeita fontes inseguras e imagens ausentes',()=>{writePost(root,'one.md',{...fixture,sources:[{label:'ruim',url:'javascript:alert(1)'}]});expect(()=>loadContent(root)).toThrow(/sources/);writePost(root,'one.md',{...fixture,cover:{...fixture.cover,src:'/assets/editorial/missing.png'}});expect(()=>loadContent(root)).toThrow(/cover.src/);});
 it('remove scripts, embeds, handlers e URLs executáveis',()=>{const html=renderMarkdown('<script>alert(1)</script><iframe src="https://example.org"></iframe>\n\n[ruim](javascript:alert)\n\n<img src=x onerror=alert(1)>\n\n[seguro](https://example.org)');expect(html).not.toMatch(/<script|iframe|onerror|javascript:/);expect(html).toContain('href="https://example.org"');});
 it('preserva HTML literal em exemplos de código sem executá-lo',()=>{expect(renderMarkdown('```html\n<div>exemplo</div>\n```')).toContain('&lt;div&gt;exemplo&lt;/div&gt;');});
 it('exige declaração de imagens e mantém dimensões e lazy loading',()=>{expect(()=>renderMarkdown('![imagem](/assets/editorial/test.png)')).toThrow(/media/);const html=renderMarkdown('![imagem](/assets/editorial/test.png)',[fixture.cover]);expect(html).toContain('width="10"');expect(html).toContain('loading="lazy"');expect(html).toContain('alt="Imagem de teste"');});
 it('rejeita IDs inseguros de incorporações',()=>{writePost(root,'one.md',{...fixture,videos:[{provider:'youtube',id:'../script',title:'Vídeo',context:'Contexto'}]});expect(()=>loadContent(root)).toThrow(/videos/);});
});
