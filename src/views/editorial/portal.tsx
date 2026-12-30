import { useState } from "react";
import {
	ArrowDown,
	ArrowRight,
	ArrowUpRight,
	CalendarDays,
	ChevronRight,
	Play,
	Search,
	Share2,
} from "lucide-react";
import {
	articles,
	categories,
	dateLabel,
	searchArticles,
	type Article,
} from "@/content/editorial";
import { SOCIAL_LINKS } from "@/config/constants";
import { adsConfig } from "@/config/ads-config";
const url = (a: Article) => "/noticias/" + a.slug;
export function Badge({ text }: { text: string }) {
	return <span className="portal-badge">{text}</span>;
}
export function AdPreview({
	label,
	vertical = false,
}: {
	label: string;
	vertical?: boolean;
}) {
	if (adsConfig.isProduction) return null;
	return (
		<aside
			aria-label="Espaço de publicidade na prévia"
			className={"portal-ad-preview" + (vertical ? " vertical" : "")}
		>
			<span>PUBLICIDADE</span>
			<strong>{label}</strong>
			<small>Espaço reservado · sem anúncio ativo na prévia</small>
		</aside>
	);
}
export function Headline({
	eyebrow,
	title,
	children,
}: {
	eyebrow: string;
	title: string;
	children?: React.ReactNode;
}) {
	return (
		<div className="portal-heading">
			<div>
				<p className="portal-kicker">{eyebrow}</p>
				<h2>{title}</h2>
			</div>
			{children}
		</div>
	);
}
export function ArticleCard({ article }: { article: Article }) {
	return (
		<article className="portal-card">
			<a href={url(article)} className="portal-card-image">
				<img
					src={article.image}
					alt={article.imageAlt}
					loading="lazy"
					width="1200"
					height="675"
				/>
				{article.videoId && (
					<span className="portal-play">
						<Play size={16} fill="currentColor" />
					</span>
				)}
			</a>
			<div className="portal-card-copy">
				<div className="portal-meta">
					<Badge text={article.category} />
					<time dateTime={article.publishedAt || article.date}>{dateLabel(article.date)}</time>
				</div>
				<h3>
					<a href={url(article)}>{article.title}</a>
				</h3>
				<p>{article.summary}</p>
				<a href={url(article)} className="portal-read">
					Ler matéria <ArrowRight size={15} />
				</a>
			</div>
		</article>
	);
}
export function Hero() {
	const main = articles[0];
	const secondary = articles.slice(1, 3);
	return (
		<section aria-label="Destaques">
			<div className="portal-intro">
				<div>
					<p className="portal-kicker">
						<span className="portal-live-dot" /> RADAR BDA / EDIÇÃO 01
					</p>
					<h1>
						O seu próximo
						<br /> <em>universo.</em>
					</h1>
				</div>
				<div>
					<p>
						Games, anime e histórias originais. O melhor da cultura pop em um só
						lugar.
					</p>
					<a href="#noticias" className="portal-read">
						Explore as novidades <ArrowDown size={16} />
					</a>
				</div>
			</div>
			<div className="portal-hero-grid">
				<a className="portal-hero-card" href={url(main)} aria-label={main.title}>
					<div className="portal-hero-art">
						<img src={main.image} alt={main.imageAlt} width="1280" height="720" />
					</div>
					<div className="portal-hero-copy">
						<div className="portal-meta">
							<Badge text={main.category} />
							<span>{main.videoId ? "VÍDEO" : "NOTÍCIA"}</span>
						</div>
						<h2>{main.title}</h2>
						<p>{main.summary}</p>
						<span className="portal-button">
							{main.videoId ? "Assistir e ler" : "Ler matéria"} <ArrowRight size={17} />
						</span>
					</div>
				</a>
				<div className="portal-hero-side">
					{secondary.map((a) => (
						<a key={a.slug} className="portal-hero-small" href={url(a)} aria-label={a.title}>
							<div className="portal-hero-art">
								<img src={a.image} alt={a.imageAlt} width="1200" height="675" />
							</div>
							<div className="portal-hero-copy">
								<Badge text={a.category} />
								<h3>{a.title}</h3>
								<span>
									Saiba mais <ChevronRight size={15} />
								</span>
							</div>
						</a>
					))}
				</div>
			</div>
		</section>
	);
}
export function ArticleBrowser({
	initialCategory = "Todos",
}: {
	initialCategory?: string;
}) {
	const [category, setCategory] = useState(
		categories.includes(initialCategory as (typeof categories)[number])
			? initialCategory
			: "Todos",
	);
	const [term, setTerm] = useState("");
	const visible = searchArticles(term, category);
	return (
		<section id="noticias" className="portal-section">
			<Headline eyebrow="FIQUE POR DENTRO" title="Últimas notícias">
				<a className="portal-read" href="/noticias">
					Todas as notícias <ArrowRight size={16} />
				</a>
			</Headline>
			<div className="portal-filters">
				<div
					role="group"
					aria-label="Filtrar categoria"
					className="portal-chips"
				>
					{categories.map((c) => (
						<button
							type="button"
							key={c}
							aria-pressed={category === c}
							onClick={() => setCategory(c)}
							className={category === c ? "active" : ""}
						>
							{c}
						</button>
					))}
				</div>
				<label className="portal-search">
					<Search size={18} />
					<input
						aria-label="Buscar matérias"
						placeholder="Buscar matérias..."
						value={term}
						onChange={(e) => setTerm(e.target.value)}
					/>
				</label>
			</div>
			{visible.length ? (
				<div className="portal-news-grid">
					{visible.map((a) => (
						<ArticleCard key={a.slug} article={a} />
					))}
				</div>
			) : (
				<div className="portal-empty">
					<h3>Nenhuma matéria encontrada.</h3>
					<p>Tente outra busca ou explore todas as categorias.</p>
					<button
						className="portal-button"
						onClick={() => {
							setCategory("Todos");
							setTerm("");
						}}
						type="button"
					>
						Limpar filtros
					</button>
				</div>
			)}
		</section>
	);
}
export function SeriesFeature() {
	const a = articles.find((item) => item.slug === "kaizoku-fragmentos-do-tempo-ep-01");
	if (!a) return null;
	return (
		<section className="portal-series portal-section" id="originais">
			<div className="portal-series-art">
				<img src={a.image} alt={a.imageAlt} loading="lazy" />
				<span className="portal-play">
					<Play size={24} fill="currentColor" />
				</span>
			</div>
			<div className="portal-series-content">
				<p className="portal-kicker">BDA ORIGINALS • SÉRIE AUTORAL</p>
				<h2>
					KAIZOKU<span>Fragmentos do Tempo</span>
				</h2>
				<p>
					Um guerreiro, um passado esquecido e o poder de enxergar o impossível.
					A história começa pelo fim.
				</p>
				<a className="portal-button" href="/originais">
					Ver episódios <ArrowRight size={17} />
				</a>
			</div>
		</section>
	);
}
export function SocialFeature() {
	return (
		<section className="portal-social-feature">
			<Headline eyebrow="BDA NAS REDES" title="A conversa continua." />
			<div className="portal-social-grid">
				{Object.values(SOCIAL_LINKS).map((s) => (
					<a
						href={s.href}
						key={s.name}
						target="_blank"
						rel="noopener noreferrer"
					>
						<s.icon size={27} />
						<div>
							<strong>{s.name}</strong>
							<small>
								{s.name === "YouTube"
									? "Vídeos e Shorts"
									: s.name === "TikTok"
										? "Cortes e animações"
										: "Notícias e bastidores"}
							</small>
						</div>
						<ArrowUpRight size={18} />
					</a>
				))}
			</div>
		</section>
	);
}
export function EventsFeature() {
	return (
		<section id="eventos" className="portal-section">
			<Headline eyebrow="MARQUE NO CALENDÁRIO" title="Agenda geek" />
			<div className="portal-event">
				<div className="portal-event-date">
					<span>MAR</span>
					<strong>26–28</strong>
					<span>2027</span>
				</div>
				<div>
					<Badge text="Games de luta" />
					<h3>Evo Brazil 2027</h3>
					<p>
						<CalendarDays size={16} /> Expo Center Norte • São Paulo
					</p>
				</div>
				<a href="/noticias/evo-brazil-2027" className="portal-read">
					Ver detalhes <ArrowRight size={16} />
				</a>
			</div>
		</section>
	);
}
export function VideoPlayer({ article }: { article: Article }) {
	const [playing, setPlaying] = useState(false);
	if (!article.videoId) return null;
	return (
		<div
			className={"portal-video" + (article.videoVertical ? " portrait" : "")}
		>
			{playing ? (
				<iframe
					src={
						"https://www.youtube-nocookie.com/embed/" +
						article.videoId +
						"?autoplay=1"
					}
					title={article.title}
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					allowFullScreen
					referrerPolicy="strict-origin-when-cross-origin"
				/>
			) : (
				<button
					type="button"
					onClick={() => setPlaying(true)}
					aria-label={"Reproduzir " + article.title}
				>
					<img src={article.image} alt="" />
					<span className="portal-big-play">
						<Play size={32} fill="currentColor" />
					</span>
					<span className="portal-video-label">Assistir vídeo</span>
				</button>
			)}
		</div>
	);
}
export function ArticleDetail({ article }: { article: Article }) {
	const [feedback, setFeedback] = useState("");
	async function share() {
		const link = window.location.origin + url(article);
		try {
			if (navigator.share) {
				await navigator.share({ title: article.title, url: link });
			} else {
				await navigator.clipboard.writeText(link);
				setFeedback("Link copiado!");
			}
		} catch {
			setFeedback("Link: " + link);
		}
	}
	return (
		<div className="portal-detail">
			<div className="portal-breadcrumb">
				<a href="/">Início</a>
				<ChevronRight size={14} />
				<a href="/noticias">Notícias</a>
				<ChevronRight size={14} />
				<span>{article.category}</span>
			</div>
			<div className="portal-detail-layout">
				<article>
					<Badge text={article.category} />
					<h1>{article.title}</h1>
					<p className="portal-deck">{article.summary}</p>
					<div className="portal-byline">
						<span>
							<a href="/redacao">Redação Bar dos Amigos</a> ·{" "}
							<time dateTime={article.publishedAt || article.date}>{dateLabel(article.date)}</time>
						</span>
						<button className="portal-read" type="button" onClick={share}>
							<Share2 size={17} /> Compartilhar
						</button>
					</div>
					{feedback && (
						<p role="status" className="portal-share-feedback">
							{feedback}
						</p>
					)}
					{article.videoId ? (
						<>
							<VideoPlayer article={article} />
							<a
								className="portal-read portal-external-video"
								target="_blank"
								rel="noopener noreferrer"
								href={"https://www.youtube.com/watch?v=" + article.videoId}
							>
								Abrir no YouTube <ArrowUpRight size={15} />
							</a>
						</>
					) : (
						<img
							className="portal-detail-cover"
							src={article.image}
							alt={article.imageAlt}
						/>
					)}
					{article.imageCredit && <small>Imagem: {article.imageCredit}</small>}
					<div className="portal-prose">
						{article.sections.map((section) => (
							<section key={section.title}>
								<h2>{section.title}</h2>
								<p>{section.body}</p>
							</section>
						))}
						<h2>Fontes e links</h2>
						<ul>
							{article.sources.map((s) => (
								<li key={s.href}>
									<a href={s.href} target="_blank" rel="noopener noreferrer">
										{s.label} <ArrowUpRight size={13} />
									</a>
								</li>
							))}
						</ul>
					</div>
				</article>
				<aside className="portal-detail-sidebar">
					<AdPreview label="300 × 250" vertical />
					<Headline eyebrow="CONTINUE EXPLORANDO" title="Veja também" />
					{articles
						.filter((a) => a.slug !== article.slug)
						.slice(0, 3)
						.map((a) => (
							<a className="portal-related" href={url(a)} key={a.slug}>
								<img src={a.image} alt="" />
								<div>
									<Badge text={a.category} />
									<strong>{a.title}</strong>
								</div>
							</a>
						))}
				</aside>
			</div>
		</div>
	);
}
