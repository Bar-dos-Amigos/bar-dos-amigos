const PRODUCTION_DOMAIN = "bardosamigos.com.br";
export const ADSENSE_CLIENT_ID = "ca-pub-1860520355492237";
export const ADSENSE_HOME_SLOT_ID = "8419006487";

type AdsEnv = Record<string, string | boolean | undefined>;

export function createAdsConfig(env: AdsEnv, mode = "", host = "") {
	const clientId =
		typeof env.NEXT_PUBLIC_ADSENSE_CLIENT_ID === "string"
			? env.NEXT_PUBLIC_ADSENSE_CLIENT_ID.trim()
			: ADSENSE_CLIENT_ID;

	return {
		verificationEnabled:
			env.NEXT_PUBLIC_ADSENSE_VERIFICATION_ENABLED !== "false",
		adUnitsEnabled: env.NEXT_PUBLIC_ADSENSE_AD_UNITS_ENABLED !== "false",
		testMode: env.NEXT_PUBLIC_ADSENSE_TEST_MODE === "true",
		clientId,
		isProduction: mode === "production" && (!host || host === PRODUCTION_DOMAIN),
	};
}

export const adsConfig = createAdsConfig(
	import.meta.env,
	import.meta.env.MODE,
	typeof window === "undefined" ? "" : window.location.hostname,
);

export const hasValidAdsenseClientId = /^ca-pub-\d{10,}$/.test(
	adsConfig.clientId,
);

export function hasValidClientId(clientId: string) {
	return /^ca-pub-\d{10,}$/.test(clientId);
}
