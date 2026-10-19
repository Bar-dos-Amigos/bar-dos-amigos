export type Section = "noticias" | "guias" | "eventos";
export interface Post {
	id: string;
	slug: string;
	title: string;
	summary: string;
	section: Section;
	topics: string[];
	author: { name: string; url: string };
	status: "draft" | "published";
	publishedAt?: string;
	updatedAt?: string;
	updateReason?: string;
	featured: boolean;
	cover: {
		src: string;
		alt: string;
		credit: string;
		permission: string;
		width: number;
		height: number;
	};
	media: {
		src: string;
		alt: string;
		credit: string;
		permission: string;
		width: number;
		height: number;
	}[];
	videos: { provider: "youtube"; id: string; title: string; context: string }[];
	sources: { label: string; url: string }[];
	firsthand?: string;
	related: string[];
	seoTitle?: string;
	seoDescription?: string;
	path: string;
	html: string;
}
export interface Content {
	posts: Post[];
	redirects: Record<string, string>;
	preview: boolean;
}
