import { createFileRoute } from "@tanstack/react-router";
import { articles } from "@/content/editorial";
import { ArticleCard, Headline, SeriesFeature } from "@/views/editorial/portal";
export const Route = createFileRoute("/originais")({ component: Originals });
function Originals() {
	return (
		<div className="portal-shell portal-page">
			<p className="portal-kicker">PRODUÇÕES AUTORAIS</p>
			<h1 className="portal-page-title">BDA Originals.</h1>
			<p className="portal-deck">
				Novos mundos, personagens e histórias criados pelo Bar dos Amigos.
			</p>
			<SeriesFeature />
			<section className="portal-section">
				<Headline eyebrow="FRAGMENTOS DO TEMPO" title="Episódios" />
				<div className="portal-news-grid">
					{articles
						.filter((a) => a.category === "Originais")
						.map((a) => (
							<ArticleCard article={a} key={a.slug} />
						))}
				</div>
			</section>
		</div>
	);
}
