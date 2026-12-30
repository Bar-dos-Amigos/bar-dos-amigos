// @vitest-environment jsdom
import { cleanup, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { articles } from "@/content/editorial";
import { ArticleCard, Hero } from "./portal";

afterEach(cleanup);

describe("Cartões editoriais", () => {
	it("separa as capas dos títulos em todos os destaques e mantém os links", () => {
		const { getByRole } = render(<Hero />);
		for (const article of articles.slice(0, 3)) {
			const link = getByRole("link", { name: article.title });
			expect(link.getAttribute("href")).toBe(`/noticias/${article.slug}`);
			const image = within(link).getByRole("img");
			const heading = within(link).getByRole("heading", { name: article.title });
			const art = image.closest(".portal-hero-art");
			const copy = heading.closest(".portal-hero-copy");
			expect(art).not.toBeNull();
			expect(copy).not.toBeNull();
			expect(art?.nextElementSibling).toBe(copy);
			expect(art?.querySelector("h2, h3, p")).toBeNull();
		}
	});

	it("mantém a imagem e a descrição em áreas distintas na lista de notícias", () => {
		const article = articles[0];
		const { container, getByRole } = render(<ArticleCard article={article} />);
		const art = container.querySelector(".portal-card-image");
		const copy = container.querySelector(".portal-card-copy");
		expect(art?.nextElementSibling).toBe(copy);
		expect(art?.querySelector("img")?.getAttribute("src")).toBe(article.image);
		expect(getByRole("link", { name: article.title }).getAttribute("href")).toBe(`/noticias/${article.slug}`);
	});
});
