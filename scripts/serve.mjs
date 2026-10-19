import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
const root=path.resolve('.vercel/output/static');
const config=JSON.parse(fs.readFileSync('.vercel/output/config.json','utf8'));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.avif':'image/avif','.webp':'image/webp','.jpg':'image/jpeg','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{
 let pathname;try {pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
 const redirect=config.routes.find(r=>r.status===308&&new RegExp('^'+r.src+'$').test(pathname));
 if(redirect){res.writeHead(308,redirect.headers).end();return;}
 const route=config.routes.find(r=>r.dest&&r.status!==404&&new RegExp('^'+r.src+'$').test(pathname));
 let file=path.resolve(root,'.'+(route?.dest??pathname));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){file=path.join(root,'404.html');res.statusCode=404;}
 res.setHeader('Content-Type',mime[path.extname(file)]??'application/octet-stream');
 if(/\.(html|js|css|xml|txt|svg)$/.test(file)&&req.headers['accept-encoding']?.includes('gzip')){res.setHeader('Content-Encoding','gzip');res.setHeader('Vary','Accept-Encoding');res.end(gzipSync(fs.readFileSync(file)));}else fs.createReadStream(file).pipe(res);
}).listen(Number(process.env.PORT??4173),'127.0.0.1',()=>console.log('Artefato de produção na porta '+server.address().port));
