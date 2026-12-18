import { defineConfig } from "cf/config";

// Static site: Vite builds index.html (+ public/) into assets; no Worker code.
export default defineConfig({
	worker: {
		name: "portfolio",
		compatibilityDate: "2026-12-08",
	},
});
