import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "bootstrap-vue-top-v13",
		compatibilityDate: "2026-11-29",
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
