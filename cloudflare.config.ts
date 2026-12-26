import { bindings, defineConfig } from 'cf/config';

// The itsaydrian.com domain and the webhook secrets (WEBHOOK_URL, WEBHOOK_AUTH_TOKEN,
// UGC_WEBHOOK_URL, UGC_WEBHOOK_AUTH_TOKEN) are managed in the Cloudflare dashboard.
// Deploys leave both in place. The secrets aren't declared here because declared
// secrets are required, and PR preview Workers don't have them.
export default defineConfig({
	worker: {
		// PR previews deploy as their own Worker (see .github/workflows/preview.yml)
		name: process.env.PREVIEW_WORKER_NAME || 'itsaydrian',
		compatibilityDate: '2026-08-04',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
		observability: { enabled: true },
		env: {
			TRAVEL_INQUIRIES: bindings.kv({ id: 'a069b0f8afb448289b67c3db68a04fcb' }),
			SESSION: bindings.kv({ id: '01feb6b07ad54b8b9614c1b7e6853b52' }),
			ASSETS: bindings.assets(),
		},
	},
});
