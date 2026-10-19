// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
beforeEach(() => {
	vi.resetModules();
	localStorage.clear();
	document.head.innerHTML = "";
	delete window.gtag;
	delete window.dataLayer;
	vi.stubEnv("VITE_GA4_ID", "G-TESTBDA");
	window.history.replaceState(
		{},
		"",
		"/noticias/teste?utm_source=instagram&utm_medium=organic_social&email=privado",
	);
});
describe("Medição com escolha explícita", () => {
	it("não carrega GA nem envia cliques sem permissão", async () => {
		const { startAnalytics, track } = await import("./analytics");
		startAnalytics();
		track("community_link_click", { destination: "discord" });
		expect(document.scripts).toHaveLength(0);
		expect(window.dataLayer).toBeUndefined();
	});
	it("gera um único page_view e não inclui parâmetros livres da URL", async () => {
		const { CONSENT_KEY, startAnalytics } = await import("./analytics");
		localStorage.setItem(
			CONSENT_KEY,
			JSON.stringify({ analytics: true, advertising: false }),
		);
		startAnalytics();
		startAnalytics();
		expect(document.scripts).toHaveLength(1);
		const events = (window.dataLayer ?? []).map((v) =>
			Array.from(v as IArguments),
		);
		expect(events.filter((v) => v[1] === "page_view")).toHaveLength(1);
		expect(JSON.stringify(events)).toContain("utm_source=instagram");
		expect(JSON.stringify(events)).not.toContain("privado");
		expect(events.find((v) => v[0] === "config")?.[2]).toMatchObject({
			send_page_view: false,
		});
	});
	it("envia os parâmetros do relacionado e respeita a retirada", async () => {
		const { CONSENT_KEY, startAnalytics, track } = await import("./analytics");
		localStorage.setItem(
			CONSENT_KEY,
			JSON.stringify({ analytics: true, advertising: false }),
		);
		startAnalytics();
		track("related_content_click", {
			content_id: "one",
			target_content_id: "two",
			placement: "article_footer",
		});
		const count = window.dataLayer?.length;
		localStorage.setItem(
			CONSENT_KEY,
			JSON.stringify({ analytics: false, advertising: false }),
		);
		track("related_content_click", { content_id: "one" });
		expect(window.dataLayer?.length).toBe(count);
		expect(
			JSON.stringify(window.dataLayer?.map((v) => Array.from(v as IArguments))),
		).toContain("target_content_id");
	});
});
