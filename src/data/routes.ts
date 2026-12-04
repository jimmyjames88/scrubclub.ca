export const residential = {
	label: 'Residential',
	href: '/residential/',
	children: [
		{ slug: 'house-cleaning', label: 'House Cleaning', href: '/residential/house-cleaning/', cardId: 'recurring-cleaning' },
		{ slug: 'deep-cleaning', label: 'Deep Cleaning', href: '/residential/deep-cleaning/', cardId: 'deep-cleaning' },
		{ slug: 'move-in-out-cleaning', label: 'Move In/Out Cleaning', href: '/residential/move-in-out-cleaning/', cardId: 'move-cleaning' },
		{ slug: 'short-term-rental-cleaning', label: 'Short-Term Rental Cleaning', href: '/residential/short-term-rental-cleaning/', cardId: 'short-term-rental-cleaning' },
	],
} as const;

export const commercial = { slug: 'commercial', label: 'Commercial', href: '/commercial/' } as const;
export const navigation = [
	{ label: 'Home', href: '/' },
	residential,
	commercial,
	{ label: 'About', href: '/about/' },
	{ label: 'Contact', href: '/contact/' },
] as const;
export const legal = [
	{ label: 'Terms', href: '/terms/' },
	{ label: 'Privacy', href: '/privacy/' },
] as const;
export const serviceAreaHref = '/contact/#call';
export const quoteServices = [...residential.children, commercial, { slug: 'not-sure', label: 'Not sure' }] as const;
export const quoteHref = (service?: (typeof quoteServices)[number]['slug']) =>
	`/contact/${service ? `?service=${service}` : ''}#quote-form`;
