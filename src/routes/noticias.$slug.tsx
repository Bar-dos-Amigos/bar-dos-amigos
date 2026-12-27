import { createFileRoute, notFound } from "@tanstack/react-router";
import { articles } from "@/content/editorial";
import { ArticleDetail } from "@/views/editorial/portal";
export const Route = createFileRoute("/noticias/$slug")({
	loader: ({ params }) => {
		const article = articles.find((a) => a.slug === params.slug);
		if (!article) throw notFound();
		return article;
	},
	component: Detail,
	notFoundComponent: () => (
		<div className="portal-shell portal-page">
			<h1>Matéria não encontrada</h1>
			<a href="/noticias" className="portal-button">
				Voltar às notícias
			</a>
		</div>
	),
});
function Detail() {
	const article = Route.useLoaderData();
	return (
		<div className="portal-shell portal-page">
			<ArticleDetail article={article} />
		</div>
	);
}
