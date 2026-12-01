// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
	site: 'https://scrubclub.ca',
	adapter: node({ mode: 'standalone' }),
	security: {
		allowedDomains: [
			{ hostname: 'scrubclub.ca', protocol: 'https' },
			{ hostname: 'www.scrubclub.ca', protocol: 'https' },
		],
	},
	redirects: {
		'/home': '/',
		'/services': '/residential/',
		'/our-mission': '/about/',
		'/contact-us': '/contact/',
		'/recurring-service': '/residential/house-cleaning/#membership',
		'/privacy-policy': '/privacy/',
		'/checklists': '/residential/#cleaning-options',
	},
	vite: { plugins: [tailwindcss()] },
});
