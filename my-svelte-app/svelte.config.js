import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// adapter-auto automatically picks the right adapter when you deploy
		// (Vercel, Netlify, Cloudflare Pages, etc.). Swap it out for a specific
		// adapter (e.g. adapter-static, adapter-node) once you know where this
		// will be hosted long-term.
		adapter: adapter()
	}
};

export default config;
