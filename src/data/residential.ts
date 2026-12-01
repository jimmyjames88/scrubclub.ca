import { residential } from './routes';

interface Detail {
	title: string;
	description: string;
	scopeTitle: string;
	scope: readonly { title: string; text: string }[];
	note: string;
	related: (typeof residential.children)[number];
}

export const residentialDetails = {
	'house-cleaning': {
		title: 'House Cleaning in Calgary',
		description: 'Keep up with everyday cleaning without giving up your evenings or weekends. Ask us about weekly or biweekly visits.',
		scopeTitle: 'What’s included in a standard clean',
		scope: [
			{ title: 'Kitchen', text: 'Wipe counters, sink, stovetop, backsplash, and appliance exteriors. Clean the microwave inside and out.' },
			{ title: 'Bathrooms', text: 'Clean showers, tubs, toilets, sinks, counters, and mirrors.' },
			{ title: 'Bedrooms & living areas', text: 'Make beds and lightly dust furniture. Vacuum or sweep and mop floors as appropriate. Ask separately about changing sheets.' },
		],
		note: 'Before the visit, let us know about pets, product preferences, and any areas that need special attention. Clearing surfaces helps cleaners reach the areas you want cleaned.',
		related: residential.children[1],
	},
	'deep-cleaning': {
		title: 'Deep Cleaning in Calgary',
		description: 'When everyday upkeep isn’t enough, a deep clean adds time and attention to details beyond a standard house clean.',
		scopeTitle: 'What a deep clean adds',
		scope: [
			{ title: 'Kitchens', text: 'Clean inside the oven, along with baseboards, interior window areas, and door frames listed for the kitchen.' },
			{ title: 'Bathrooms', text: 'Detail baseboards, doors and frames, and interior windows, sills, and blinds.' },
			{ title: 'Bedrooms & living areas', text: 'Give trim and interior window areas more attention and vacuum upholstery, including beneath cushions.' },
		],
		note: 'Ask about extras such as cleaning inside the fridge, freezer, or dishwasher. Exterior window cleaning is not included.',
		related: residential.children[2],
	},
	'move-in-out-cleaning': {
		title: 'Move-In & Move-Out Cleaning in Calgary',
		description: 'Start fresh before you unpack or get the home cleaned after your belongings are out. Tell us when you have access and when you need to hand over the keys.',
		scopeTitle: 'What’s included in a moving clean',
		scope: [
			{ title: 'Kitchen', text: 'Clean inside the oven, fridge, freezer, and kitchen cabinets and drawers.' },
			{ title: 'Bathrooms', text: 'Clean bathroom fixtures and surfaces, including inside cabinets and drawers.' },
			{ title: 'Other rooms', text: 'Vacuum or sweep and mop floors as appropriate, and pay attention to baseboards, doors, and trim.' },
		],
		note: 'Tell us if belongings will still be in the home. Ask separately about extras such as cleaning inside the dishwasher, washer, or dryer.',
		related: residential.children[1],
	},
	'short-term-rental-cleaning': {
		title: 'Short-Term Rental Cleaning in Calgary',
		description: 'Set up a cleaning plan for the time between guest stays. We’ll talk through your property and turnover needs before confirming the scope.',
		scopeTitle: 'What to discuss before a turnover',
		scope: [
			{ title: 'Property & access', text: 'Tell us the property size, which rooms guests use, and how cleaners can access the rental.' },
			{ title: 'Guest schedule', text: 'Share your checkout and check-in windows and how often the property needs cleaning.' },
			{ title: 'Host requests', text: 'Ask whether laundry, linen changes, or restocking can be included in your plan. These are not automatic inclusions.' },
		],
		note: 'If you have a tight turnaround, call before relying on a particular date or time.',
		related: residential.children[0],
	},
} satisfies Record<(typeof residential.children)[number]['slug'], Detail>;
