import { BrushCleaning, BuildingComplex, Hammer, House, Package, Sparkles } from '@lucide/astro';

export const phone = { label: '(587) 333-6540', href: 'tel:+15873336540' };

export const links = [
	['residential', 'Residential'],
	['commercial', 'Commercial'],
	['why-scrubclub', 'Why Us'],
	['how-it-works', 'How It Works'],
	['services', 'Services'],
	['service-area', 'Service Area'],
] as const;

export const services = [
	{
		id: 'deep-cleaning', name: 'Residential Deep Cleaning', icon: BrushCleaning, tone: 'sky', badge: 'HEPA Sanitized', rate: 'From $179',
		photo: '/services/residential-interior.jpg',
		description: 'Top-to-bottom interior detailing including kitchen degreasing, bathroom disinfection, baseboard scrubbing, and HEPA vacuuming.',
	},
	{
		id: 'recurring-cleaning', name: 'Recurring Home Cleaning', icon: House, tone: 'blue', badge: 'Weekly / Bi-Weekly', rate: 'From $139',
		photo: '/services/home-cleaning.jpg',
		description: 'Consistent upkeep for busy households, with a familiar team, eco-friendly products, and spotless rooms every visit.',
	},
	{
		id: 'office-cleaning', name: 'Commercial Office & Janitorial', icon: BuildingComplex, tone: 'purple', badge: 'Commercial Facility', rate: 'Custom Sq. Ft. Rates',
		photo: '/services/commercial-office.jpg',
		description: 'Tailored office cleaning, workstation dusting, lobby floor care, breakroom hygiene, and high-touch disinfection.',
	},
	{
		id: 'move-cleaning', name: 'Move-In / Move-Out Detailing', icon: Package, tone: 'emerald', badge: 'Turnkey Ready', rate: 'From $249',
		photo: '/services/bathroom-detailing.jpg',
		description: 'A complete empty-home reset, including the inside of cabinets, drawers, appliances, and closets, plus full floor sanitization.',
	},
	{
		id: 'post-construction', name: 'Post-Construction Interior Clean', icon: Hammer, tone: 'amber', badge: 'Fine Dust Removal', rate: 'Custom Quote',
		photo: '/services/bathroom-detailing.jpg',
		description: 'Multi-stage HEPA fine-dust extraction, adhesive and paint-speck removal, and a final interior polish after construction or renovation.',
	},
	{
		id: 'membership', name: 'Scrub Club Membership', icon: Sparkles, tone: 'cyan', badge: 'Scheduled Recurring', rate: 'Save 20% Annually',
		photo: '/services/home-cleaning.jpg',
		description: 'Monthly or quarterly interior maintenance plans with locked-in pricing, seasonal deep-clean add-ons, and priority booking.',
	},
] as const;
