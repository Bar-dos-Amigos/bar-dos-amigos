import { useEffect, useId, useState } from "react";
import { AdSlot } from "@/components/ads/ad-slot";
import { AdsenseScript } from "@/components/ads/adsense-script";
import { ADSENSE_HOME_SLOT_ID } from "@/config/ads-config";
import { activeProjects as projects, sponsors } from "@/config/community";
import { SOCIAL_LINKS } from "@/config/constants";
import { CONSENT_KEY, readConsent, startAnalytics, track } from "./analytics";
import type { Consent } from "./analytics";
import {
	dateLabel,
	enabledSections,
	getPage,
	labels,
	PAGE_SIZE,
	posts,
	preview,
	relatedPosts,
} from "./pages";
import type { Post } from "./types";

function Card({
	post,
	featured = false,
	relatedTo,
}: {
	post: Post;
	featured?: boolean;
	relatedTo?: string;
}) {
	return (
		<article className={`story-card ${featured ? "featured" : ""}`}>
			<a
				href={post.path}
				onClick={() => {
					if (relatedTo)
						track("related_content_click", {
							content_id: relatedTo,
							target_content_id: post.id,
							placement: "article_footer",
						});
				}}
			>
				<img
					src={post.cover.src}
					width={post.cover.width}
					height={post.cover.height}
					alt={post.cover.alt}
					loading={featured ? "eager" : "lazy"}
					fetchPriority={featured ? "high" : "auto"}
				/>
				<div className="story-copy">
					<span className="eyebrow">{labels[post.section]}</span>
					<h2>{post.title}</h2>
					<p>{post.summary}</p>
					<time dateTime={post.publishedAt}>{dateLabel(post.publishedAt)}</time>
				</div>
			</a>
		</article>
	);
}
function CommunityLink({
	contentId = "site",
	placement = "footer",
}: {
	contentId?: string;
	placement?: string;
}) {
	return (
		<a
			href={SOCIAL_LINKS.discord.href}
			target="_blank"
			rel="noopener noreferrer"
			onClick={() =>
				track("community_link_click", {
					content_id: contentId,
					destination: "discord",
					placement,
				})
			}
		>
			Conversar no Discord <span aria-hidden="true">↗</span>
		</a>
	);
}
function CookieChoices({ onChange }: { onChange: (c: Consent) => void }) {
	const [open, setOpen] = useState(false);
	const privacyId = useId();
	useEffect(() => {
		setOpen(!readConsent());
	}, []);
	function save(c: Consent) {
		try {
			localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
		} catch {
			/* Storage unavailable: remain opted out. */
		}
		onChange(c);
		setOpen(false);
		if (c.analytics) startAnalytics();
	}
	return (
		<>
			<button
				type="button"
				className="text-button"
				onClick={() => setOpen((v) => !v)}
				aria-expanded={open}
				aria-controls={privacyId}
			>
				Preferências de privacidade
			</button>
			{open && (
				<section
					id={privacyId}
					className="privacy-choices"
					aria-label="Escolhas de privacidade"
				>
					<h2>Sua escolha de privacidade</h2>
					<p>
						A leitura funciona sem medição ou publicidade do Google. Você pode
						autorizar cada finalidade e mudar sua escolha aqui a qualquer
						momento.
					</p>
					<div className="actions">
						<button
							type="button"
							onClick={() => save({ analytics: false, advertising: false })}
						>
							Somente o necessário
						</button>
						<button
							type="button"
							onClick={() => save({ analytics: true, advertising: false })}
						>
							Permitir medição
						</button>
						<button
							type="button"
							onClick={() => save({ analytics: false, advertising: true })}
						>
							Permitir publicidade
						</button>
						<button
							type="button"
							onClick={() => save({ analytics: true, advertising: true })}
						>
							Permitir ambos
						</button>
					</div>
					<a href="/privacidade">Entenda o uso de dados</a>
				</section>
			)}
		</>
	);
}
function Header({ path }: { path: string }) {
	return (
		<>
			<a className="skip-link" href="#conteudo">
				Pular para o conteúdo
			</a>
			<header className="editorial-header">
				<div className="brand-row">
					<a className="brand" href="/" aria-label="Bar dos Amigos — início">
						<img src="/logo512.png" alt="" width="44" height="44" />
						<span>
							BAR DOS AMIGOS<small>ONLINE · GAMES & CULTURA GEEK</small>
						</span>
					</a>
					<a
						className="social-link"
						href={SOCIAL_LINKS.instagram.href}
						target="_blank"
						rel="noopener noreferrer"
					>
						Instagram ↗
					</a>
				</div>
				<nav aria-label="Navegação principal">
					<a href="/" aria-current={path === "/" ? "page" : undefined}>
						Início
					</a>
					{enabledSections.map((s) => (
						<a
							key={s}
							href={`/${s}`}
							aria-current={path.startsWith(`/${s}`) ? "page" : undefined}
						>
							{labels[s]}
						</a>
					))}
					<a
						href="/sobre"
						aria-current={path === "/sobre" ? "page" : undefined}
					>
						Sobre
					</a>
					<a
						href="/contato"
						aria-current={path === "/contato" ? "page" : undefined}
					>
						Contato
					</a>
				</nav>
			</header>
		</>
	);
}
function CommunityProjects({ advertising }: { advertising: boolean }) {
	const projectsTitle = useId(),
		partnersTitle = useId();
	return (
		<div className="community-sections">
			{projects.length > 0 && (
				// biome-ignore lint/correctness/useUniqueElementIds: Stable public anchor in a singleton section.
				<section id="projects" aria-labelledby={projectsTitle}>
					<div className="section-heading">
						<span className="eyebrow">Feito em comunidade</span>
						<h2 id={projectsTitle}>Projetos do Bar</h2>
					</div>
					<div className="project-grid">
						{projects.map((p) => (
							<article className="project-card" key={p.id}>
								<img
									src={p.image}
									width="640"
									height="360"
									alt={p.imageAlt ?? p.title}
									loading="lazy"
								/>
								<div>
									<span className="eyebrow">{p.topic}</span>
									<h3>{p.title}</h3>
									<p>{p.description}</p>
									{p.url && (
										<a href={p.url} target="_blank" rel="noopener noreferrer">
											{p.linkLabel} ↗
										</a>
									)}
								</div>
							</article>
						))}
					</div>
				</section>
			)}
			{advertising && projects.length > 0 && (
				<AdSlot
					slot={ADSENSE_HOME_SLOT_ID}
					eligible
					position="after-projects"
				/>
			)}
			{/* biome-ignore lint/correctness/useUniqueElementIds: Public anchor retained from the existing site; this section occurs once. */}
			<section id="sponsors" aria-labelledby={partnersTitle}>
				<div className="section-heading">
					<span className="eyebrow">Conexões da comunidade</span>
					<h2 id={partnersTitle}>Parceiros</h2>
				</div>
				<div className="project-grid">
					{sponsors.map((p) => (
						<article className="project-card" key={p.id}>
							<img
								src={p.image}
								width="640"
								height="360"
								alt={p.title}
								loading="lazy"
							/>
							<div>
								<h3>{p.title}</h3>
								<p>{p.description}</p>
							</div>
						</article>
					))}
				</div>
			</section>
			<aside className="sponsor-banner" aria-label="Publicidade ExitLag">
				<p className="eyebrow">Publicidade · ExitLag</p>
				<a
					href="https://www.exitlag.com/refer/10206908"
					target="_blank"
					rel="sponsored noopener noreferrer"
				>
					<picture>
						<source
							media="(max-width:640px)"
							srcSet="/assets/ads/exit-lag-mobile.webp"
						/>
						<img
							src="/assets/ads/exit-lag.webp"
							width="728"
							height="90"
							loading="lazy"
							alt="Conheça a ExitLag"
						/>
					</picture>
				</a>
			</aside>
		</div>
	);
}
function Home({ advertising }: { advertising: boolean }) {
	const featured = posts.find((p) => p.featured) ?? posts[0];
	const recent = posts.filter((p) => p.id !== featured?.id).slice(0, 6);
	return (
		<>
			<section className="editorial-intro">
				<span className="eyebrow">O ponto de encontro é online</span>
				<h1>
					Games, cultura geek
					<br />
					<span>e boas descobertas.</span>
				</h1>
				<p>
					Um espaço para descobrir jogos, acompanhar eventos e trocar
					experiências com a comunidade Bar dos Amigos.
				</p>
				<a className="inline-link" href="/sobre">
					Conheça o Bar <span aria-hidden="true">→</span>
				</a>
			</section>
			{featured && (
				<section aria-label="Destaque editorial">
					<Card post={featured} featured />
				</section>
			)}
			{recent.length > 0 && (
				<section>
					<div className="section-heading">
						<span className="eyebrow">Para continuar descobrindo</span>
						<h2>Últimas publicações</h2>
					</div>
					<div className="story-grid">
						{recent.map((p) => (
							<Card post={p} key={p.id} />
						))}
					</div>
				</section>
			)}
			{enabledSections.map((s) => (
				<p key={s}>
					<a className="inline-link" href={`/${s}`}>
						Todas as publicações de {labels[s]} →
					</a>
				</p>
			))}
			<CommunityProjects advertising={advertising} />
		</>
	);
}
function Video({ video }: { video: Post["videos"][number] }) {
	const [loaded, setLoaded] = useState(false);
	return (
		<figure className="editorial-video">
			<h2>{video.title}</h2>
			<p>{video.context}</p>
			{loaded ? (
				<iframe
					src={`https://www.youtube-nocookie.com/embed/${video.id}`}
					title={video.title}
					loading="lazy"
					allow="fullscreen; picture-in-picture"
					sandbox="allow-scripts allow-same-origin allow-presentation"
					referrerPolicy="strict-origin-when-cross-origin"
					allowFullScreen
				/>
			) : (
				<button type="button" onClick={() => setLoaded(true)}>
					Carregar vídeo do YouTube (serviço externo)
				</button>
			)}
			<figcaption>
				O YouTube recebe dados da conexão quando você carrega este vídeo.
			</figcaption>
		</figure>
	);
}
function Article({ post }: { post: Post }) {
	const related = relatedPosts(post);
	return (
		<>
			<article className="reading">
				<nav className="breadcrumbs" aria-label="Caminho da página">
					<a href="/">Início</a>
					<span aria-hidden="true">/</span>
					<a href={`/${post.section}`}>{labels[post.section]}</a>
				</nav>
				<header>
					<span className="eyebrow">
						{labels[post.section]}
						{post.status === "draft" ? " · Prévia privada" : ""}
					</span>
					<h1>{post.title}</h1>
					<p className="standfirst">{post.summary}</p>
					<div className="byline">
						Por{" "}
						<a
							href={post.author.url}
							rel="author noopener noreferrer"
							target="_blank"
						>
							{post.author.name}
						</a>
						<span>
							Publicado em{" "}
							<time dateTime={post.publishedAt}>
								{dateLabel(post.publishedAt)}
							</time>
						</span>
						{post.updatedAt && (
							<span>
								Atualizado em{" "}
								<time dateTime={post.updatedAt}>
									{dateLabel(post.updatedAt)}
								</time>{" "}
								— {post.updateReason}
							</span>
						)}
					</div>
				</header>
				<figure>
					<img
						src={post.cover.src}
						alt={post.cover.alt}
						width={post.cover.width}
						height={post.cover.height}
						fetchPriority="high"
					/>
					<figcaption>{post.cover.credit}</figcaption>
				</figure>
				<div
					className="article-body"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: Content is sanitized by scripts/content.mjs before serialization.
					dangerouslySetInnerHTML={{ __html: post.html }}
				/>
				{post.media.length > 0 && (
					<section className="media-credits">
						<h2>Créditos das imagens</h2>
						<ul>
							{post.media.map((m) => (
								<li key={m.src}>
									{m.alt} — {m.credit}
								</li>
							))}
						</ul>
					</section>
				)}
				{post.videos.map((video) => (
					<Video key={video.id} video={video} />
				))}
				{post.firsthand && (
					<p className="report-note">Relato próprio: {post.firsthand}</p>
				)}
				{post.sources.length > 0 && (
					<section className="sources">
						<h2>Fontes e referências</h2>
						<ul>
							{post.sources.map((s) => (
								<li key={s.url}>
									<a href={s.url} target="_blank" rel="noopener noreferrer">
										{s.label} ↗
									</a>
								</li>
							))}
						</ul>
					</section>
				)}
				<aside className="community-invite">
					<h2>A conversa continua</h2>
					<p>
						Se quiser trocar experiências com a comunidade, o convite está
						aberto.
					</p>
					<CommunityLink contentId={post.id} placement="article_footer" />
				</aside>
			</article>
			{related.length > 0 && (
				<section>
					<div className="section-heading">
						<span className="eyebrow">Continue a leitura</span>
						<h2>Mais descobertas</h2>
					</div>
					<div className="story-grid">
						{related.map((p) => (
							<Card key={p.id} post={p} relatedTo={post.id} />
						))}
					</div>
				</section>
			)}
		</>
	);
}
function Privacy() {
	return (
		<div className="article-body">
			<p>Atualização: 19 de outubro de 2026.</p>
			<h2>Leitura e dados técnicos</h2>
			<p>
				Não exigimos cadastro para ler e não oferecemos comentários ou
				newsletter. A hospedagem pode tratar registros técnicos, como endereço
				IP e horário, para entregar e proteger o site. Dados de retenção e
				responsabilidades operacionais serão revisados com a equipe antes do
				lançamento editorial.
			</p>
			<h2>Suas escolhas</h2>
			<p>
				As preferências são guardadas neste navegador para lembrar sua escolha.
				A medição e a publicidade do Google ficam desativadas até sua
				autorização. Use “Preferências de privacidade” no rodapé para alterar ou
				retirar a permissão. Ao retirar uma permissão, a página é recarregada
				para interromper as integrações; cookies anteriores podem ser removidos
				nas configurações do navegador.
			</p>
			<h2>Medição</h2>
			<p>
				Quando configurado para este domínio e autorizado, o Google Analytics
				recebe visualizações de página e cliques em conteúdos relacionados e na
				comunidade. Os eventos usam identificadores de conteúdo e posição dos
				links. Não enviamos nomes, e-mails ou texto livre nos parâmetros desses
				eventos.
			</p>
			<h2>Publicidade e parceiros</h2>
			<p>
				O Google AdSense, quando autorizado, pode usar cookies e identificadores
				para entregar anúncios, prevenir fraude e medir desempenho. A
				publicidade ExitLag é um banner local com link externo de indicação; a
				imagem não carrega um script de rastreamento. Saiba mais em{" "}
				<a
					href="https://policies.google.com/technologies/partner-sites?hl=pt-BR"
					target="_blank"
					rel="noopener noreferrer"
				>
					como o Google usa dados de sites parceiros
				</a>{" "}
				e nas{" "}
				<a
					href="https://www.google.com/settings/ads"
					target="_blank"
					rel="noopener noreferrer"
				>
					preferências de anúncios do Google
				</a>
				.
			</p>
			<h2>Vídeos</h2>
			<p>
				Vídeos do YouTube só carregam após clicar no controle de reprodução
				externa. Ao carregar, você se conecta ao domínio youtube-nocookie.com e
				o serviço passa a receber dados técnicos da conexão.
			</p>
			<h2>Links externos e contato</h2>
			<p>
				Instagram, Discord, Twitch, projetos e parceiros têm suas próprias
				políticas. Os serviços externos só são acessados ao seguir seus links.
				Para falar com a equipe sobre privacidade, consulte os{" "}
				<a href="/contato">canais públicos de contato</a>.
			</p>
		</div>
	);
}
export function EditorialApp({ path }: { path: string }) {
	const page = getPage(path);
	const [consent, setConsent] = useState<Consent>({
		analytics: false,
		advertising: false,
	});
	useEffect(() => {
		const c = readConsent();
		if (c) setConsent(c);
		startAnalytics();
	}, []);
	function changeConsent(c: Consent) {
		const previous = consent;
		setConsent(c);
		if (
			(previous.analytics && !c.analytics) ||
			(previous.advertising && !c.advertising)
		)
			location.reload();
	}
	return (
		<>
			{consent.advertising && <AdsenseScript />}
			<Header path={path} />
			{preview && (
				<p className="preview-notice">
					PRÉVIA LOCAL PRIVADA — não publique nem compartilhe este servidor.
				</p>
			)}
			{/* biome-ignore lint/correctness/useUniqueElementIds: Single document main target for the public skip link. */}
			<main id="conteudo" className="editorial-main" tabIndex={-1}>
				{page.kind === "home" ? (
					<Home advertising={consent.advertising} />
				) : page.kind === "article" && page.post ? (
					<Article post={page.post} />
				) : page.kind === "listing" && page.section ? (
					<>
						<header className="section-heading">
							<span className="eyebrow">Editorial · Bar dos Amigos</span>
							<h1>{page.title}</h1>
							<p>{page.description}</p>
						</header>
						<div className="story-grid">
							{posts
								.filter((p) => p.section === page.section)
								.slice(
									((page.page ?? 1) - 1) * PAGE_SIZE,
									(page.page ?? 1) * PAGE_SIZE,
								)
								.map((p) => (
									<Card key={p.id} post={p} />
								))}
						</div>
						<nav className="pagination" aria-label="Paginação">
							{Array.from(
								{
									length: Math.ceil(
										posts.filter((p) => p.section === page.section).length /
											PAGE_SIZE,
									),
								},
								(_, index) => index + 1,
							).map((number) => (
								<a
									key={number}
									href={`/${page.section}${number > 1 ? `/pagina/${number}` : ""}`}
									aria-current={page.page === number ? "page" : undefined}
								>
									Página {number}
								</a>
							))}
						</nav>
					</>
				) : (
					<article className="reading institutional">
						<span className="eyebrow">Bar dos Amigos Online</span>
						<h1>{page.title}</h1>
						{page.kind === "about" ? (
							<div className="article-body">
								<p>
									O Bar dos Amigos é uma comunidade online para pessoas que
									gostam de games, animes, RPG e cultura geek. Nosso ponto de
									encontro é a internet, onde compartilhamos descobertas e
									experiências.
								</p>
								<p>
									O espaço editorial nasce para reunir notícias, guias e
									coberturas próprias, com autoria, fontes e contexto para quem
									quer continuar a conversa além das redes sociais.
								</p>
								<p>
									Conheça os <a href="/#sponsors">parceiros</a> e os{" "}
									<a href="/contato">canais da comunidade</a>.
								</p>
							</div>
						) : page.kind === "contact" ? (
							<div className="article-body">
								<p>
									Encontre o Bar dos Amigos nos canais que já fazem parte da
									comunidade:
								</p>
								<ul>
									<li>
										<a
											href={SOCIAL_LINKS.instagram.href}
											target="_blank"
											rel="noopener noreferrer"
										>
											Instagram — @bar_dos_amigos_online
										</a>
									</li>
									<li>
										<CommunityLink placement="contact" />
									</li>
									<li>
										<a
											href={SOCIAL_LINKS.stream.href}
											target="_blank"
											rel="noopener noreferrer"
										>
											Twitch — @kauso1
										</a>
									</li>
								</ul>
								<p>
									Para conversar sobre conteúdos e projetos, procure o perfil do
									Bar dos Amigos no Instagram.
								</p>
							</div>
						) : page.kind === "privacy" ? (
							<Privacy />
						) : (
							<div className="article-body">
								<p>
									Este endereço não existe ou a publicação não está disponível.
								</p>
								<a href="/">Voltar ao início →</a>
							</div>
						)}
					</article>
				)}
			</main>
			<footer className="editorial-footer">
				<div>
					<a className="brand" href="/">
						BAR DOS AMIGOS <small>Uma comunidade online.</small>
					</a>
					<CommunityLink />
				</div>
				<nav aria-label="Navegação do rodapé">
					{projects.length > 0 && <a href="/#projects">Projetos</a>}
					<a href="/#sponsors">Parceiros</a>
					<a href="/sobre">Sobre</a>
					<a href="/contato">Contato</a>
					<a href="/privacidade">Privacidade</a>
					<CookieChoices onChange={changeConsent} />
				</nav>
				<p>
					© 2026 Bar dos Amigos. Desenvolvido por{" "}
					<a href="https://jrdan.dev" target="_blank" rel="noopener noreferrer">
						jrdan.dev
					</a>
					.
				</p>
			</footer>
		</>
	);
}
