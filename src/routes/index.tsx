import { createFileRoute } from "@tanstack/react-router";
import { AdSlot } from "@/components/ads/ad-slot";
import { ADSENSE_HOME_SLOT_ID } from "@/config/ads-config";
import { Ads } from "@/views/home/ads/ads";
import { ProjectsSection } from "@/views/home/projects/projects-section";
import { SponsorsSection } from "@/views/home/sponsors/sponsors-section";
import {
	AdPreview,
	ArticleBrowser,
	EventsFeature,
	Hero,
	SeriesFeature,
	SocialFeature,
} from "@/views/editorial/portal";
export const Route = createFileRoute("/")({ component: App });
function App() {
	return (
		<div className="portal-shell portal-home">
			<Hero />
			<AdPreview label="970 × 90" />
			<ArticleBrowser />
			<SeriesFeature />
			<section className="portal-section portal-studio">
				<p className="portal-kicker">BAR DOS AMIGOS STUDIO</p>
				<ProjectsSection />
			</section>
			<AdPreview label="728 × 90 · posição existente" />
			<AdSlot slot={ADSENSE_HOME_SLOT_ID} eligible position="after-projects" />
			<EventsFeature />
			<SocialFeature />
			<section className="portal-section">
				<SponsorsSection />
			</section>
			<Ads />
		</div>
	);
}
