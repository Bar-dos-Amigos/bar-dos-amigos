import { createFileRoute } from "@tanstack/react-router";
import { ArticleBrowser } from "@/views/editorial/portal";
export const Route = createFileRoute("/noticias/")({
	validateSearch: (search: Record<string, unknown>) => ({
		categoria:
			typeof search.categoria === "string" ? search.categoria : "Todos",
	}),
	component: News,
});
function News() {
	const { categoria } = Route.useSearch();
	return (
		<div className="portal-shell portal-page">
			<p className="portal-kicker">RADAR BDA</p>
			<h1 className="portal-page-title">Notícias.</h1>
			<p className="portal-deck">
				Games, anime, cultura pop e tudo o que vale acompanhar.
			</p>
			<ArticleBrowser key={categoria} initialCategory={categoria} />
		</div>
	);
}
