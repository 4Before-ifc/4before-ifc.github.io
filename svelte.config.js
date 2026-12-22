import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Página única pré-renderizada em build/, publicada no GitHub Pages.
		adapter: adapter({ fallback: undefined })
	}
};

export default config;
