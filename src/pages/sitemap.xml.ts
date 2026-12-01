import type { APIRoute } from 'astro';
import { navigation, residential } from '../data/routes';

export const GET: APIRoute = ({ site }) => {
	const pages = [...navigation, ...residential.children].map(({ href }) =>
		`<url><loc>${new URL(href, site).href}</loc></url>`);
	return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.join('')}</urlset>\n`, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
