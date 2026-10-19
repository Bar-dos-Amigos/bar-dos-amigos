declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
	}
}
export type Consent = { analytics: boolean; advertising: boolean };
export const CONSENT_KEY = "bda-privacy-v1";
export function readConsent(): Consent | null {
	try {
		const value = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
		return value &&
			typeof value.analytics === "boolean" &&
			typeof value.advertising === "boolean"
			? value
			: null;
	} catch {
		return null;
	}
}
export function track(
	name: "related_content_click" | "community_link_click",
	params: Record<string, string>,
) {
	if (!readConsent()?.analytics || !window.gtag) return;
	window.gtag("event", name, params);
}
let initialized = false;
export function startAnalytics() {
	const id = import.meta.env.VITE_GA4_ID;
	if (
		initialized ||
		!readConsent()?.analytics ||
		!/^G-[A-Z0-9]+$/.test(id ?? "")
	)
		return;
	// Full-document links: one explicit page_view per document; automatic views disabled.
	initialized = true;
	window.dataLayer = window.dataLayer ?? [];
	window.gtag = function () {
		window.dataLayer?.push(arguments);
	};
	window.gtag("js", new Date());
	// Keep only the pilot's approved acquisition parameters, never arbitrary query strings.
	const acquisition = new URLSearchParams(location.search),
		safe = new URLSearchParams();
	if (acquisition.get("utm_source") === "instagram")
		safe.set("utm_source", "instagram");
	if (acquisition.get("utm_medium") === "organic_social")
		safe.set("utm_medium", "organic_social");
	const pageLocation =
		location.origin + location.pathname + (safe.size ? "?" + safe : "");
	let referrer = "";
	try {
		const r = new URL(document.referrer);
		referrer = r.origin + r.pathname;
	} catch {
		/* No referrer. */
	}
	window.gtag("config", id, {
		send_page_view: false,
		allow_google_signals: false,
		allow_ad_personalization_signals: false,
		page_location: pageLocation,
		page_referrer: referrer,
	});
	window.gtag("event", "page_view", {
		page_location: pageLocation,
		page_title: document.title,
		page_referrer: referrer,
	});
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
	document.head.append(script);
}
