import { BrushCleaning, BuildingComplex, House, KeyRound, Package, Sparkles } from '@lucide/astro';
import { cleaningPhotos } from './photos';
import { commercial, residential } from './routes';

export const phone = { label: '(587) 333-6540', href: 'tel:+15873336540' };
export const googleRating = '4.8';
export const googleMapsUrl = 'https://maps.app.goo.gl/U34RGGX3PkFTNkuX7';
export const serviceAreas = ['Calgary', 'Airdrie', 'Chestermere', 'Cochrane', 'Okotoks'];
export const serviceAreaList = new Intl.ListFormat('en-CA', { type: 'conjunction' }).format(serviceAreas);

export const services = [
	{
		id: 'deep-cleaning', name: 'Deep House Cleaning', icon: BrushCleaning, tone: 'sky', badge: 'Extra Detail',
		href: residential.children[1].href,
		photo: cleaningPhotos.dusting,
		description: 'Go beyond routine upkeep with detail work on baseboards, blinds, and the inside of the oven.',
	},
	{
		id: 'recurring-cleaning', name: 'Standard House Cleaning', icon: House, tone: 'blue', badge: 'One-Time or Recurring',
		href: residential.children[0].href,
		photo: cleaningPhotos.tidyLivingRoom,
		description: 'Get help with kitchens, bathrooms, and floors. Book a one-time clean or ask about weekly and biweekly visits.',
	},
	{
		id: 'office-cleaning', name: 'Office Cleaning & Janitorial Services', icon: BuildingComplex, tone: 'purple', badge: 'Commercial Cleaning',
		href: commercial.href,
		photo: cleaningPhotos.officeDesk,
		description: 'Compare cleaning options for meeting rooms, restrooms, and other spaces your team shares.',
	},
	{
		id: 'move-cleaning', name: 'Move-In & Move-Out Cleaning', icon: Package, tone: 'emerald', badge: 'For Moving',
		href: residential.children[2].href,
		photo: cleaningPhotos.emptyHome,
		description: 'Get the floors, empty cabinets, and appliance interiors cleaned before you unpack or hand over the keys.',
	},
	{
		id: 'short-term-rental-cleaning', name: 'Short-Term Rental Cleaning', icon: KeyRound, tone: 'amber', badge: 'For Hosts',
		href: residential.children[3].href,
		photo: cleaningPhotos.rentalArrival,
		description: 'Plan turnover cleaning for your Airbnb or vacation rental between checkout and the next arrival.',
	},
	{
		id: 'membership', name: 'Scrub Club Membership', icon: Sparkles, tone: 'cyan', badge: 'Scheduled Cleaning',
		href: `${residential.children[0].href}#membership`,
		photo: cleaningPhotos.membership,
		description: 'Ask which membership options are available for keeping up with the rooms you use most.',
	},
] as const;
