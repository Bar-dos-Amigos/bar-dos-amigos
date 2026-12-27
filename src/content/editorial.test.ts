import { describe, expect, it } from "vitest";
import { articles, searchArticles } from "./editorial";
describe("Catálogo editorial", () => {
	it("busca sem diferenciar acentos e caixa", () =>
		expect(searchArticles("SAO PAULO", "Todos").map((a) => a.slug)).toContain(
			"evo-brazil-2027",
		));
	it("filtra por categoria e permite limpar filtros", () => {
		expect(searchArticles("", "Anime")).toEqual(articles.filter((a) => a.category === "Anime"));
		expect(searchArticles("", "Todos")).toHaveLength(articles.length);
	});
	it("não duplica URLs nem aponta para vídeos ainda não publicados", () => {
		expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
		expect(articles.find((a) => a.slug === "kaizoku-fragmentos-do-tempo-ep-01")?.videoId).toBe(
			"T92UIdoOjNE",
		);
	});
});
