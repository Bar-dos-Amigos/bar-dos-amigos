// @vitest-environment node
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { articles } from "./editorial";

describe("Indexação por tipo editorial", () => {
  it("classifica todo o catálogo com um tipo editorial explícito", () => {
    for (const article of articles) {
      expect(["news", "analysis", "studio", "original", "recap"]).toContain(article.kind);
    }
  });

  it("mantém análises e resumão no sitemap geral, mas somente notícias recentes no News", () => {
    const dir = mkdtempSync(join(tmpdir(), "bda-editorial-"));
    const recent = new Date(Date.now() - 60_000).toISOString();
    const base = {
      title: "Matéria de teste", summary: "Resumo", image: "/cover.webp", imageAlt: "Capa",
      date: recent.slice(0, 10), publishedAt: recent, sections: [], sources: [],
    };
    try {
      mkdirSync(join(dir, "src/content"), { recursive: true });
      mkdirSync(join(dir, "dist"));
      writeFileSync(join(dir, "dist/index.html"), '<html><head></head><body><div id="app"></div></body></html>');
      writeFileSync(join(dir, "src/content/newsroom.json"), JSON.stringify({ title: "Redação", summary: "Sobre", sections: [] }));
      writeFileSync(join(dir, "src/content/articles.json"), JSON.stringify([
        { ...base, slug: "radar-games", category: "Games", kind: "news" },
        { ...base, slug: "alem-anime", category: "Anime", kind: "analysis" },
        { ...base, slug: "alem-game", category: "Games", kind: "analysis" },
        { ...base, slug: "resumao", category: "Games", kind: "recap" },
        { ...base, slug: "diario", category: "Studio", kind: "studio" },
        { ...base, slug: "noticia-antiga", category: "Anime", kind: "news", publishedAt: new Date(Date.now() - 49 * 3600_000).toISOString() },
      ]));
      execFileSync(process.execPath, [resolve("scripts/generate-editorial-pages.mjs")], { cwd: dir, env: { ...process.env, VERCEL_ENV: "production" } });
      const sitemap = readFileSync(join(dir, "dist/sitemap.xml"), "utf8");
      const newsSitemap = readFileSync(join(dir, "dist/news-sitemap.xml"), "utf8");
      const newsPage = readFileSync(join(dir, "dist/noticias/radar-games/index.html"), "utf8");
      expect(newsPage).toContain('"@type":"NewsArticle"');
      expect(newsSitemap).toContain("/noticias/radar-games");
      for (const slug of ["alem-anime", "alem-game", "resumao", "diario"]) {
        expect(sitemap).toContain(`/noticias/${slug}`);
        expect(newsSitemap).not.toContain(`/noticias/${slug}`);
        expect(readFileSync(join(dir, `dist/noticias/${slug}/index.html`), "utf8")).toContain('"@type":"Article"');
      }
      expect(sitemap).toContain("/noticias/noticia-antiga");
      expect(newsSitemap).not.toContain("/noticias/noticia-antiga");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
