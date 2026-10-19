import content from "virtual:editorial-content";
import type { Post, Section } from "./types";
export const ORIGIN = "https://bardosamigos.com.br";
export const labels: Record<Section, string> = {
	noticias: "Notícias",
	guias: "Guias",
	eventos: "Eventos",
};
export const PAGE_SIZE = 9;
export const posts = content.posts;
export const preview = content.preview;
export const enabledSections = (Object.keys(labels) as Section[]).filter((s) =>
	posts.some((p) => p.section === s),
);
export const dateLabel = (s?: string) =>
	s
		? new Intl.DateTimeFormat("pt-BR", {
				dateStyle: "long",
				timeZone: "America/Sao_Paulo",
			}).format(new Date(s))
		: "Rascunho";
export const relatedPosts = (post: Post) =>
	posts
		.filter(
			(p) =>
				p.id !== post.id &&
				p.status === "published" &&
				(post.related.includes(p.id) ||
					p.section === post.section ||
					p.topics.some((t) => post.topics.includes(t))),
		)
		.sort(
			(a, b) =>
				Number(post.related.includes(b.id)) -
				Number(post.related.includes(a.id)),
		)
		.slice(0, 3);
export interface Page {
	kind:
		| "home"
		| "listing"
		| "article"
		| "about"
		| "contact"
		| "privacy"
		| "404";
	path: string;
	title: string;
	description: string;
	post?: Post;
	section?: Section;
	page?: number;
}
export function getPage(path: string): Page {
	const base = {
		path,
		title: "Página não encontrada",
		description: "Este endereço não está disponível no Bar dos Amigos.",
	};
	if (path === "/")
		return {
			...base,
			kind: "home",
			title: "Games, cultura geek e comunidade online",
			description:
				"Bar dos Amigos Online: descobertas de jogos, guias e coberturas de eventos, com espaço para projetos e comunidades.",
		};
	const institutional = {
		"/sobre": [
			"about",
			"Sobre o Bar dos Amigos",
			"Uma comunidade online para quem gosta de games e cultura geek.",
		],
		"/contato": [
			"contact",
			"Contato",
			"Encontre os canais públicos do Bar dos Amigos.",
		],
		"/privacidade": [
			"privacy",
			"Política de privacidade",
			"Informações sobre navegação, publicidade e links externos no Bar dos Amigos.",
		],
	} as const;
	const info = institutional[path as keyof typeof institutional];
	if (info)
		return { ...base, kind: info[0], title: info[1], description: info[2] };
	const post = posts.find((p) => p.path === path);
	if (post)
		return {
			...base,
			kind: "article",
			title: post.seoTitle ?? post.title,
			description: post.seoDescription ?? post.summary,
			post,
		};
	const match = path.match(
		/^\/(noticias|guias|eventos)(?:\/pagina\/([2-9]|[1-9]\d+))?$/,
	);
	if (match) {
		const section = match[1] as Section,
			page = Number(match[2] ?? 1),
			count = posts.filter((p) => p.section === section).length;
		if (count && page <= Math.ceil(count / PAGE_SIZE))
			return {
				...base,
				kind: "listing",
				section,
				page,
				title: labels[section] + (page > 1 ? ` · Página ${page}` : ""),
				description: `${labels[section]} do Bar dos Amigos: publicações, fontes e descobertas para a comunidade geek e gamer.`,
			};
	}
	return { ...base, kind: "404" };
}
export function publicPaths() {
	return [
		"/",
		"/sobre",
		"/contato",
		"/privacidade",
		...posts.map((p) => p.path),
		...enabledSections.flatMap((s) =>
			Array.from(
				{
					length: Math.ceil(
						posts.filter((p) => p.section === s).length / PAGE_SIZE,
					),
				},
				(_, i) => `/${s}${i ? `/pagina/${i + 1}` : ""}`,
			),
		),
	];
}
