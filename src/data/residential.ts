import { cleaningPhotos, type Photo } from './photos';
import { residential } from './routes';

type Service = (typeof residential.children)[number];
type Step = { title: string; text: string };
type RoomId = 'kitchen' | 'bathrooms' | 'bedrooms' | 'living-areas' | 'laundry';

export interface CleaningChecklist {
	title: string;
	label: string;
	rooms: readonly { id: RoomId; title: string; tasks: readonly string[] }[];
	extras?: { title: string; tasks: readonly string[]; note?: string };
}

interface Detail {
	title: string;
	description: string;
	metaTitle: string;
	metaDescription: string;
	photo: Photo;
	problem: { title: string; description: string; takeaway: string; photo: Photo };
	stepsTitle: string;
	steps: readonly [Step, Step, Step];
	scopeTitle: string;
	scopeIntro: string;
	scope: readonly { title: string; photo: Photo; tasks: readonly string[] }[];
	comparison: { title: string; text: string; related: Service };
	guidance: { title: string; description: string; cards: readonly Step[] };
	prep: { title: string; description: string; photo: Photo; tips: readonly string[] };
	faqs: readonly { question: string; answer: string }[];
	reviewsIntro: string;
	quote: { title: string; description: string };
}

const kitchen: Photo = { src: '/services/residential-banner.jpg', alt: 'A bright kitchen with a large island', width: 304, height: 111 };
const { bathroom, livingArea, dusting, houseVacuuming } = cleaningPhotos;

export const standardChecklist = [
	{
		title: 'Kitchen',
		photo: kitchen,
		tasks: [
			'Wipe counters, the sink, stovetop, and backsplash.',
			'Wipe the outside of appliances.',
			'Clean the microwave inside and out.',
		],
	},
	{
		title: 'Bathrooms',
		photo: bathroom,
		tasks: [
			'Clean showers, tubs, and toilets.',
			'Clean sinks, counters, and mirrors.',
		],
	},
	{
		title: 'Bedrooms and living areas',
		photo: cleaningPhotos.vacuumingRug,
		tasks: [
			'Make beds with the linens already on them.',
			'Lightly dust furniture.',
			'Vacuum or sweep and mop floors as appropriate.',
		],
	},
];

const recurringRoomTasks = [
	'Wipe glass surfaces.',
	'Wipe mirrors.',
	'Wipe shelves.',
	'Sweep or vacuum floors.',
	'Mop floors where appropriate.',
	'Dust ceiling fans.',
	'Dust vents.',
	'Remove cobwebs.',
	'Wipe light switches.',
	'Wipe doorknobs.',
	'Check walls for visible marks.',
	'Check doors for visible marks.',
];

export const fullStandardChecklist = {
	title: 'Standard House Cleaning Checklist',
	label: 'View the complete standard cleaning checklist',
	rooms: [
		{
			id: 'kitchen',
			title: 'Kitchen',
			tasks: [
				'Clean the stovetop.',
				'Wipe the backsplash.',
				'Wipe the counters.',
				'Clean the sink.',
				'Clean the faucet.',
				'Clean inside the microwave.',
				'Wipe appliance exteriors, including the microwave.',
				'Wipe the outside of the range hood.',
				'Wipe the top of the fridge.',
				'Wipe cabinet fronts.',
				'Wipe drawer fronts.',
				'Lightly dust furniture.',
				'Empty the trash.',
				'Wipe the outside of the trash bin.',
				...recurringRoomTasks,
			],
		},
		{
			id: 'bathrooms',
			title: 'Bathrooms',
			tasks: [
				'Clean the shower.',
				'Clean the tub.',
				'Clean the toilet.',
				'Clean the sink.',
				'Clean the faucet.',
				'Wipe the counters.',
				'Wipe cabinet fronts.',
				'Wipe drawer fronts.',
				'Empty the trash.',
				'Wipe the outside of the trash bin.',
				...recurringRoomTasks,
			],
		},
		{
			id: 'bedrooms',
			title: 'Bedrooms',
			tasks: [
				'Make beds with the linens already on them.',
				'Lightly dust furniture.',
				'Wipe cabinet fronts.',
				'Wipe drawer fronts.',
				...recurringRoomTasks,
			],
		},
		{
			id: 'living-areas',
			title: 'Living room, dining room, and home office',
			tasks: [
				'Lightly dust furniture.',
				'Empty the trash.',
				'Wipe the outside of the trash bin.',
				...recurringRoomTasks,
			],
		},
		{
			id: 'laundry',
			title: 'Laundry room',
			tasks: [
				'Wipe appliance exteriors.',
				'Wipe cabinet fronts.',
				'Wipe drawer fronts.',
				'Lightly dust furniture.',
				'Empty the trash.',
				'Wipe the outside of the trash bin.',
				...recurringRoomTasks,
			],
		},
	] as const,
	extras: {
		title: 'Not included in a standard clean',
		note: 'Patios and balconies are outside the standard indoor checklist.',
		tasks: [
			'Clean inside the fridge.',
			'Clean inside the oven.',
			'Clean inside the dishwasher.',
			'Clean inside the washer.',
			'Clean inside the dryer.',
			'Clean inside kitchen cabinets.',
			'Change bed sheets.',
			'Fold laundry.',
			'Hang laundry.',
			'Wash dishes.',
			'Organize belongings.',
			'Vacuum upholstery.',
			'Vacuum beneath cushions.',
			'Clean interior windows.',
			'Wipe window sills.',
			'Dust blinds.',
			'Clean baseboards.',
		],
	},
} satisfies CleaningChecklist;

const detailTasks = [
	'Clean interior windows.',
	'Wipe window sills.',
	'Dust blinds.',
	'Wipe doors.',
	'Wipe door frames.',
	'Clean baseboards.',
];
const cabinetInteriors = ['Clean inside cabinets.', 'Clean inside drawers.'];
const coldApplianceInteriors = ['Clean inside the fridge.', 'Clean inside the freezer.'];
const movingExtras = [
	'Clean inside the dishwasher.',
	'Clean inside the washer.',
	'Clean inside the dryer.',
	'Change bed sheets.',
	'Organize belongings.',
	'Fold laundry.',
	'Hang laundry.',
	'Wash dishes.',
	'Clean the patio.',
	'Clean the balcony.',
];
const deepRooms = fullStandardChecklist.rooms.map(({ id, title, tasks }) => ({
	id,
	title,
	tasks: [
		...tasks,
		...detailTasks,
		...(id === 'kitchen' ? ['Clean inside the oven.'] : []),
		...(id === 'bedrooms' || id === 'living-areas' ? ['Vacuum upholstery.', 'Vacuum beneath cushions.'] : []),
	],
}));

// The published deep and moving checklists share the standard room tasks.
export const serviceChecklists = {
	'deep-cleaning': {
		title: 'Deep Cleaning Checklist',
		label: 'View the complete deep cleaning checklist',
		rooms: deepRooms,
		extras: {
			title: 'Not included in a deep clean',
			tasks: [...coldApplianceInteriors, 'Clean inside kitchen cabinets.', ...movingExtras],
		},
	},
	'move-in-out-cleaning': {
		title: 'Move-In & Move-Out Cleaning Checklist',
		label: 'View the complete move-in and move-out cleaning checklist',
		rooms: deepRooms.map(({ id, title, tasks }) => ({
			id,
			title,
			tasks: [
				...tasks,
				...(id === 'kitchen' ? coldApplianceInteriors : []),
				...(id === 'kitchen' || id === 'bathrooms' || id === 'laundry' ? cabinetInteriors : []),
			],
		})),
		extras: {
			title: 'Not included in a moving clean',
			tasks: movingExtras,
		},
	},
} satisfies Record<Exclude<Service['slug'], 'house-cleaning' | 'short-term-rental-cleaning'>, CleaningChecklist>;

const [houseCleaning, deepCleaning] = residential.children;

export const residentialDetails: Record<Exclude<Service['slug'], 'house-cleaning'>, Detail> = {
	'deep-cleaning': {
		title: 'Deep Cleaning',
		description: 'A deep house clean tackles the spots that routine upkeep can miss, like dusty blinds, marked baseboards, and grease inside the oven.',
		metaTitle: 'Calgary Deep House Cleaning',
		metaDescription: 'See what a deep house clean in Calgary adds, from baseboards and blinds to upholstery and the oven interior. Ask Scrub Club for a free quote.',
		photo: bathroom,
		problem: {
			title: 'Some spots need more than a quick wipe',
			description: 'The counters may be clean, but grease inside the oven, dust along the trim, and crumbs under the sofa cushions can still make the house feel like it needs a reset.',
			takeaway: 'Start with the spots that bother you most. Tell us where the buildup is so we can talk through what needs extra time.',
			photo: dusting,
		},
		stepsTitle: 'How to plan a deep house clean',
		steps: [
			{ title: 'Point out the buildup', text: 'Tell us which rooms, surfaces, and appliances need more attention than they get during routine upkeep.' },
			{ title: 'Confirm the details', text: 'We’ll go over what’s included, any extras you’re considering, and the price before you book.' },
			{ title: 'Get back to easier upkeep', text: 'Once the detail work is done, decide whether you want help maintaining the rooms you use most.' },
		],
		scopeTitle: 'What a deep clean adds',
		scopeIntro: 'These are examples of the detail work that sets a deep clean apart from routine house cleaning.',
		scope: [
			{ title: 'Kitchen', photo: cleaningPhotos.moveKitchen, tasks: ['Clean inside the oven.', 'Clean baseboards.', 'Wipe door frames.', 'Clean interior window areas.'] },
			{ title: 'Bathrooms', photo: bathroom, tasks: ['Clean baseboards.', 'Wipe doors.', 'Wipe door frames.', 'Clean the inside of windows.', 'Wipe window sills.', 'Dust blinds.'] },
			{ title: 'Bedrooms and living areas', photo: livingArea, tasks: ['Detail the trim.', 'Clean interior window areas.', 'Vacuum upholstery.', 'Vacuum underneath cushions.'] },
		],
		comparison: { title: 'Deep clean or standard clean?', text: 'Choose a deep clean for buildup and detail work. If the home is already in good shape and you mainly want the everyday surfaces maintained, a standard clean may fit better.', related: houseCleaning },
		guidance: {
			title: 'When is a deep clean worth it?',
			description: 'Use the condition of the home, not just the calendar, to decide where to start.',
			cards: [
				{ title: 'After a busy stretch', text: 'If routine cleaning hasn’t reached the trim, blinds, or oven in a while, ask about a one-time clean focused on those areas.' },
				{ title: 'Before setting up regular visits', text: 'If you want ongoing help but the home needs more attention first, tell us what you want the first visit to address.' },
			],
		},
		prep: {
			title: 'Before your deep clean',
			description: 'Help us focus on the areas that will make the biggest difference to you.',
			photo: houseVacuuming,
			tips: ['List the areas with the most buildup when you ask for a quote.', 'Clear access to the trim, window sills, and appliances you want cleaned where practical.', 'Mention delicate surfaces or anything that should be left untouched.', 'Confirm appliance extras before booking.'],
		},
		faqs: [
			{ question: 'Does deep cleaning include the inside of the oven?', answer: 'Yes, oven-interior cleaning is part of the deep-clean kitchen checklist.' },
			{ question: 'Are the fridge, freezer, or dishwasher interiors included?', answer: 'Ask about those separately before booking so we can confirm whether they can be added to your clean.' },
			{ question: 'Do you wash exterior windows?', answer: 'No. The detail work described here covers interior window areas, not exterior windows.' },
			{ question: 'Which areas should I mention when asking for a quote?', answer: 'Tell us which rooms need attention, where buildup is heaviest, and whether details like the oven, trim, or blinds are your priority.' },
		],
		reviewsIntro: 'If you’re deciding who to trust with a bigger clean, hear what customers say about working with Scrub Club across home cleaning, move-out cleaning, and rental turnovers.',
		quote: { title: 'Ready to tackle the spots that keep getting missed?', description: 'Tell us where the buildup is and what you’d like us to focus on. We’ll talk through the scope before you book.' },
	},
	'move-in-out-cleaning': {
		title: 'Move-In & Move-Out Cleaning',
		description: 'Start fresh before you unpack, or leave the old place ready for handover. A moving clean reaches places that are easier to clean once the home is empty.',
		metaTitle: 'Calgary Move-In & Move-Out Cleaning',
		metaDescription: 'Plan move-in or move-out cleaning in Calgary. Check what’s included, from empty cabinets to appliance interiors, and get a free quote before handover.',
		photo: cleaningPhotos.emptyHome,
		problem: {
			title: 'The move is enough work on its own',
			description: 'Packing, coordinating movers, and exchanging keys already take up the day. Once the boxes are out, the cupboards, appliance interiors, and floors can still need attention.',
			takeaway: 'Plan the clean around when the space is clear and the keys are available, not just around the date you’re moving.',
			photo: dusting,
		},
		stepsTitle: 'How to schedule a move-in or move-out clean',
		steps: [
			{ title: 'Share your move dates', text: 'Tell us when the movers finish, when someone can let us in, and when the keys need to change hands.' },
			{ title: 'Confirm the scope and access', text: 'Point out which rooms will be empty and flag any inspection priorities before you book.' },
			{ title: 'Unpack or hand over the keys', text: 'Schedule the clean so you can focus on getting settled or closing out your old place.' },
		],
		scopeTitle: 'What’s included in a moving clean',
		scopeIntro: 'Empty rooms and storage areas give the cleaner access to places that are harder to reach during everyday upkeep.',
		scope: [
			{ title: 'Kitchen', photo: cleaningPhotos.moveKitchen, tasks: ['Clean inside the oven.', 'Clean inside the fridge.', 'Clean inside the freezer.', 'Clean inside kitchen cabinets.', 'Clean inside kitchen drawers.'] },
			{ title: 'Bathrooms', photo: bathroom, tasks: ['Clean bathroom fixtures.', 'Wipe bathroom surfaces.', 'Clean inside bathroom cabinets.', 'Clean inside bathroom drawers.'] },
			{ title: 'Other rooms', photo: cleaningPhotos.moveFloors, tasks: ['Vacuum or sweep floors.', 'Mop floors where appropriate.', 'Clean baseboards.', 'Wipe doors.', 'Detail trim.'] },
		],
		comparison: { title: 'Moving clean or deep clean?', text: 'Choose a moving clean if you need attention inside empty storage and appliances around a move. If you’re staying put and buildup is the main issue, consider a deep clean.', related: deepCleaning },
		guidance: {
			title: 'Finding the right window for your move',
			description: 'The best time depends on whether you’re getting the new place ready or handing the old one back.',
			cards: [
				{ title: 'Moving in', text: 'Aim for after you get access and before boxes and furniture arrive, so floors, drawers, and cupboards are easier to reach.' },
				{ title: 'Moving out', text: 'Aim for after the movers finish and before the walkthrough or key handoff. Share any cleaning requirements you’ve been given.' },
			],
		},
		prep: {
			title: 'Before the moving clean',
			description: 'A little coordination helps avoid working around movers or losing access mid-visit.',
			photo: houseVacuuming,
			tips: ['Empty the cabinets and drawers you want cleaned.', 'Empty the fridge and freezer if you want the interiors cleaned.', 'Tell us about belongings that will still be in the property.', 'Share building access, parking, and key handoff details when arranging the visit.'],
		},
		faqs: [
			{ question: 'Can I book while boxes or furniture are still in the home?', answer: 'Tell us what will still be there and which areas will be clear so we can confirm what can be reached.' },
			{ question: 'Are the dishwasher, washer, or dryer interiors included?', answer: 'Ask separately about those appliance interiors before booking.' },
			{ question: 'What if I have a landlord or property manager’s checklist?', answer: 'Share it before booking so we can compare it with the moving-clean scope and discuss any requests that fall outside it.' },
			{ question: 'How should I plan around the inspection?', answer: 'Tell us the inspection time and when the movers will be finished. Confirm the cleaning window before you commit to the handoff.' },
		],
		reviewsIntro: 'Rebecca shared her experience with a difficult move-out clean. Read her story alongside feedback from property management and short-term rental customers.',
		quote: { title: 'Make room in your moving plan for a clean handoff', description: 'Share your move date, access window, and the areas you need cleaned so we can talk through your quote.' },
	},
	'short-term-rental-cleaning': {
		title: 'Short-Term Rental Cleaning',
		description: 'Plan cleaning for your Airbnb or vacation rental between guest stays. Tell us when the next guest arrives and what needs to be ready before check-in.',
		metaTitle: 'Calgary Short-Term Rental & Airbnb Cleaning',
		metaDescription: 'Plan cleaning between guest stays at your Calgary Airbnb or vacation rental. Check turnover availability and discuss linens or restocking before booking.',
		photo: cleaningPhotos.rentalArrival,
		problem: {
			title: 'The next check-in sets the deadline',
			description: 'A late checkout can shrink the window before the next guest arrives. Add access instructions, linens, and supplies, and there’s more to coordinate than cleaning alone.',
			takeaway: 'Agree on the tasks and timing up front so you know what’s covered and what you’ll handle as host.',
			photo: livingArea,
		},
		stepsTitle: 'Plan cleaning between rental guests',
		steps: [
			{ title: 'Describe the rental', text: 'Tell us how big it is, which rooms guests use, and what a typical checkout and check-in window looks like.' },
			{ title: 'Agree on the turnover plan', text: 'Confirm access, cleaning priorities, and whether any linen, laundry, or restocking requests can be included.' },
			{ title: 'Confirm the next turnover', text: 'If bookings shift or timing is tight, check availability before promising a check-in time.' },
		],
		scopeTitle: 'What to discuss before a turnover',
		scopeIntro: 'Share the details below when requesting a quote so we can confirm the timing and which tasks your plan covers.',
		scope: [
			{ title: 'Guest spaces', photo: livingArea, tasks: ['List the bedrooms and bathrooms guests use.', 'Identify the kitchen and shared areas that need cleaning.', 'Note any locked or owner-only areas.'] },
			{ title: 'Timing and access', photo: dusting, tasks: ['Share the checkout time.', 'Share the next check-in time.', 'Discuss how the cleaner will get in.', 'Share how often you expect to need turnovers.'] },
			{ title: 'Linens and supplies', photo: bathroom, tasks: ['Ask about linen changes, laundry, or restocking before booking. These tasks aren’t included automatically.'] },
		],
		comparison: { title: 'Guest turnover or regular house cleaning?', text: 'A turnover is planned around arrivals and departures. If you’re looking for routine upkeep in your own home rather than a guest schedule, start with standard house cleaning.', related: houseCleaning },
		guidance: {
			title: 'Plan around the gap between guests',
			description: 'The shorter the gap, the more important it is to confirm timing and responsibilities early.',
			cards: [
				{ title: 'Same-day check-ins', text: 'Share both times and call before relying on a tight window. Confirm who can adjust check-in if the previous guest leaves late.' },
				{ title: 'A gap between stays', text: 'Share the next arrival deadline and say whether the cleaning time is flexible. Flag any extra tasks you’d like to discuss when there’s more time.' },
			],
		},
		prep: {
			title: 'Before the first turnover',
			description: 'Put the essentials in one place so it’s clear how to get in and what the next guest needs.',
			photo: kitchen,
			tips: ['List the rooms guests use and any areas the cleaner should leave alone.', 'Identify the locations of spare linens and supplies if those tasks are agreed on.', 'Arrange access directly; don’t put codes in the quote form.', 'Decide who to contact if the schedule changes.'],
		},
		faqs: [
			{ question: 'Are laundry and linen changes included automatically?', answer: 'No. Tell us what you want done and ask whether those tasks can be included in your turnover plan.' },
			{ question: 'Can you restock guest supplies?', answer: 'Ask before booking. If restocking is agreed on, clarify which items to place out and where to find the supplies.' },
			{ question: 'Can I count on a same-day turnover?', answer: 'Call with the checkout and check-in times so we can discuss availability. Don’t rely on a tight window until it’s confirmed.' },
			{ question: 'What if a guest changes the booking?', answer: 'Contact us with the revised times as soon as you know them so we can confirm whether the cleaning slot still works.' },
		],
		reviewsIntro: 'John shared what it was like to work with Scrub Club when his short-term rental schedule changed. See his experience alongside feedback from other customers.',
		quote: { title: 'Request a rental turnover quote', description: 'Share your property’s location, the checkout and check-in times, and any extras you’d like to discuss.' },
	},
};
