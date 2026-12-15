/** @type {import('tailwindcss').Config} */
// Preset de marca rohdev.es (fuente: porfolio-dev/docs/BRAND.md).
// Un cambio de marca se hace aquí y en el repo de referencia a la vez.
export default {
	content: ['./src/**/*.{astro,html,js,ts}'],
	theme: {
		extend: {
			colors: {
				bg: '#050810',
				primary: '#0ea5e9', // cian de marca
				secondary: '#8b5cf6', // violeta
				accent: '#ec4899', // rosa
				'cyan-hud': '#67e8f9', // cian claro para palabras clave
				online: '#4ade80', // solo estados
			},
			fontFamily: {
				sans: ['"Onest Variable"', 'Onest', 'system-ui', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
			},
			backgroundImage: {
				brand: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 55%, #ec4899 100%)',
				'brand-h': 'linear-gradient(90deg, #0ea5e9 0%, #8b5cf6 50%, #ec4899 100%)',
			},
		},
	},
	plugins: [],
};
