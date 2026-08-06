import { describe, expect, it } from "vitest";
import {
	ADSENSE_CLIENT_ID,
	createAdsConfig,
	hasValidClientId,
} from "./ads-config";

describe("ads config", () => {
	it("uses the approved AdSense client id by default", () => {
		const config = createAdsConfig({}, "production", "bardosamigos.com.br");

		expect(config.verificationEnabled).toBe(true);
		expect(config.clientId).toBe(ADSENSE_CLIENT_ID);
		expect(hasValidClientId(config.clientId)).toBe(true);
	});

	it("disables verification with malformed client id", () => {
		const config = createAdsConfig(
			{
				NEXT_PUBLIC_ADSENSE_VERIFICATION_ENABLED: "true",
				NEXT_PUBLIC_ADSENSE_CLIENT_ID: "ca-pub-SEU-ID",
			},
			"production",
			"bardosamigos.com.br",
		);

		expect(hasValidClientId(config.clientId)).toBe(false);
	});

	it("does not run in development", () => {
		const config = createAdsConfig(
			{
				NEXT_PUBLIC_ADSENSE_VERIFICATION_ENABLED: "true",
				NEXT_PUBLIC_ADSENSE_CLIENT_ID: "ca-pub-1234567890123456",
			},
			"development",
			"bardosamigos.com.br",
		);

		expect(config.isProduction).toBe(false);
	});

	it("does not run in preview hosts", () => {
		const config = createAdsConfig(
			{
				NEXT_PUBLIC_ADSENSE_VERIFICATION_ENABLED: "true",
				NEXT_PUBLIC_ADSENSE_CLIENT_ID: "ca-pub-1234567890123456",
			},
			"production",
			"bar-dos-amigos-git-main.vercel.app",
		);

		expect(config.isProduction).toBe(false);
	});

	it("allows manual ad units to be disabled by env", () => {
		const config = createAdsConfig(
			{ NEXT_PUBLIC_ADSENSE_AD_UNITS_ENABLED: "false" },
			"production",
			"bardosamigos.com.br",
		);

		expect(config.adUnitsEnabled).toBe(false);
	});
});
