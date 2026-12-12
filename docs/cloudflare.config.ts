import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "bootstrap-vue-top",
		compatibilityDate: "2026-11-29",
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
