import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { SOCIAL_LINKS } from "@/config/constants";
describe("Header navigation", () => {
	it("keeps project and partner navigation available and introduces the editorial sections", () => {
		const source = readFileSync(resolve("src/components/header.tsx"), "utf8");
		const footer = readFileSync(resolve("src/components/footer.tsx"), "utf8");
		expect(source).toContain("/#projects");
		expect(footer).toContain("/#sponsors");
		expect(source).toContain("/noticias");
		expect(source).toContain("/originais");
		expect(Object.keys(SOCIAL_LINKS)).toEqual([
			"instagram",
			"youtube",
			"tiktok",
		]);
	});
});
