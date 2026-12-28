import data from "./articles.json";
export type Category = "Anime" | "Games" | "Originais" | "Studio";
export type EditorialKind = "news" | "analysis" | "studio" | "original" | "recap";
export interface Article {
	slug: string;
	category: Category;
	kind: EditorialKind;
	title: string;
	summary: string;
	date: string;
	publishedAt?: string;
	modifiedAt?: string;
	imageCredit?: string;
	image: string;
	imageAlt: string;
	videoId?: string;
	videoVertical?: boolean;
	sections: { title: string; body: string }[];
	sources: { label: string; href: string }[];
}
export const articles: Article[] = data as Article[];
export const categories = [
	"Todos",
	"Anime",
	"Games",
	"Originais",
	"Studio",
] as const;
export function searchArticles(term: string, category: string) {
	const normalize = (value: string) =>
		value
			.normalize("NFD")
			.replace(/[\u0300-\u036f]/g, "")
			.toLocaleLowerCase("pt-BR");
	return articles.filter(
		(article) =>
			(category === "Todos" || article.category === category) &&
			normalize(
				`${article.title} ${article.summary} ${article.category}`,
			).includes(normalize(term.trim())),
	);
}
export const dateLabel = (date: string) =>
	new Intl.DateTimeFormat("pt-BR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date + "T12:00:00Z"));
