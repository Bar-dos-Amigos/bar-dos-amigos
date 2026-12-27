import { describe, expect, it } from "vitest";
import { articles, searchArticles } from "./editorial";
describe("Catálogo editorial", () => {
	it("busca sem diferenciar acentos e caixa", () =>
		expect(searchArticles("SAO PAULO", "Todos").map((a) => a.slug)).toContain(
			"evo-brazil-2027",
		));
	it("filtra por categoria e permite limpar filtros", () => {
		expect(searchArticles("", "Anime")).toHaveLength(2);
		expect(searchArticles("", "Todos")).toHaveLength(articles.length);
	});
	it("não duplica URLs nem aponta para vídeos ainda não publicados", () => {
		expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
		expect(articles.find((a) => a.category === "Originais")?.videoId).toBe(
			"T92UIdoOjNE",
		);
	});
});
