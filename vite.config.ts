import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import { resolve } from "node:path";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import fs from 'node:fs';
// @ts-expect-error Node-only content compiler is shared with build validation.
import { loadContent } from './scripts/content.mjs';

// https://vitejs.dev/config/
export default defineConfig({
	envPrefix: ["VITE_", "NEXT_PUBLIC_"],
	plugins: [
		{
			name: 'editorial-content',
			resolveId(id) { if(id==='virtual:editorial-content')return '\0editorial-content'; },
			load(id) { if(id==='\0editorial-content')return `export default ${JSON.stringify(loadContent(process.cwd(),{preview:process.env.EDITORIAL_PREVIEW==='1'}))}`; },
			configureServer(server) {
				server.watcher.add('content');
				server.watcher.on('all',(_event,file)=>{if(file.includes('/content/')) {const mod=server.moduleGraph.getModuleById('\0editorial-content');if(mod)server.moduleGraph.invalidateModule(mod);server.ws.send({type:'full-reload'});}});
				server.middlewares.use(async(req,res,next)=>{
					if(!req.headers.accept?.includes('text/html'))return next();
					try {
						const pathname=new URL(req.url??'/','http://localhost').pathname;
						const {render,getPage}=await server.ssrLoadModule('/src/editorial/render.tsx');
						const page=getPage(pathname);
						const html=await server.transformIndexHtml(pathname,fs.readFileSync('index.html','utf8'));
						res.statusCode=page.kind==='404'?404:200;
						res.setHeader('Content-Type','text/html; charset=utf-8');
						res.setHeader('Cache-Control','no-store');res.setHeader('X-Robots-Tag','noindex, nofollow');
						res.end(html.replace('<!--editorial-head-->',`<title>${page.title.replace(/[<>&]/g,'')} | Bar dos Amigos</title><meta name="robots" content="noindex,nofollow"/>`).replace('<div id="app"></div>',`<div id="app">${render(pathname)}</div>`));
					}catch(error){next(error);}
				});
			},
		},
		TanStackRouterVite({ autoCodeSplitting: true }),
		viteReact(),
		tailwindcss(),
	],
	resolve: {
		alias: {
			"@": resolve(__dirname, "./src"),
		},
	},
});
