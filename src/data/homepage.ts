import { BrushCleaning, BuildingComplex, House, KeyRound, Package, Sparkles } from '@lucide/astro';
import { commercial, residential } from './routes';

export const phone = { label: '(587) 333-6540', href: 'tel:+15873336540' };
export const googleRating = '4.8';
export const serviceAreas = ['Calgary', 'Airdrie', 'Chestermere', 'Cochrane', 'Okotoks'];

export const services = [
	{
		id: 'deep-cleaning', name: 'Residential Deep Cleaning', icon: BrushCleaning, tone: 'sky', badge: 'Extra Detail',
		href: residential.children[1].href,
		photo: '/services/residential-interior.jpg',
		description: 'Everything in a standard home clean, with extra attention to areas that need a more thorough clean.',
	},
	{
		id: 'recurring-cleaning', name: 'Recurring Home Cleaning', icon: House, tone: 'blue', badge: 'Weekly / Biweekly',
		href: residential.children[0].href,
		photo: '/services/home-cleaning.jpg',
		description: 'Regular maintenance cleaning to help keep your home clean and tidy.',
	},
	{
		id: 'office-cleaning', name: 'Commercial Office & Janitorial', icon: BuildingComplex, tone: 'purple', badge: 'Commercial Cleaning',
		href: commercial.href,
		photo: '/services/commercial-office.jpg',
		description: 'Office cleaning and janitorial maintenance to help keep your workplace tidy and presentable.',
	},
	{
		id: 'move-cleaning', name: 'Move-In / Move-Out Cleaning', icon: Package, tone: 'emerald', badge: 'Moving Day',
		href: residential.children[2].href,
		photo: '/services/bathroom-detailing.jpg',
		description: 'Cleaning for your home before you move in or after you move out.',
	},
	{
		id: 'short-term-rental-cleaning', name: 'Short-Term Rental Cleaning', icon: KeyRound, tone: 'amber', badge: 'For Hosts',
		href: residential.children[3].href,
		photo: '/services/residential-banner.jpg',
		description: 'Turnover cleaning between guest stays to get your short-term rental ready for the next arrival.',
	},
	{
		id: 'membership', name: 'Scrub Club Membership', icon: Sparkles, tone: 'cyan', badge: 'Scheduled Cleaning',
		href: `${residential.children[0].href}#membership`,
		photo: '/services/home-cleaning.jpg',
		description: 'Ask about membership options for regular home cleaning and find a schedule that works for you.',
	},
] as const;
