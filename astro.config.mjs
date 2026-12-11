// @ts-check

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import icon from "astro-icon";

import { defineConfig } from 'astro/config';

export default defineConfig({
	site: process.env.PUBLIC_SITE_URL || 'https://jlmayorgaco-me.vercel.app',
	redirects: { '/papers/distributed-control': '/papers/', '/papers/long-term-space-systems': '/papers/', '/papers/fourier-phase-visualization': '/papers/' },
	integrations: [
		mdx(), 
		react(), 
		sitemap(), 
		icon()
	],
	
	// Image optimization
	image: {
		service: {
			entrypoint: 'astro/assets/services/sharp',
		},
	},
});
