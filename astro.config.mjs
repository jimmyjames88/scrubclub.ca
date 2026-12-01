// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
	site: 'https://scrubclub.ca',
	adapter: vercel(),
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
