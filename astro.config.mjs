// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Sitio 100 % estático. Sin adaptador ni backend.
export default defineConfig({
	site: 'https://tools.rohdev.es',
	integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
	build: {
		// Sin CSS inline: así la CSP puede prohibir 'unsafe-inline' en style-src.
		inlineStylesheets: 'never',
	},
	compressHTML: true,
	vite: {
		build: {
			// Sin incrustar: el script de la página debe ser un archivo externo para la CSP.
			assetsInlineLimit: 0,
		},
	},
});
