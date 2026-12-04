export const defaultQuoteFrequency = 'Other or not sure';

export const quoteChoices = {
	property: {
		label: 'Property type',
		options: ['House', 'Apartment or condo', 'Townhouse', 'Office', 'Other'],
	},
	furnishing: {
		label: 'How furnished is the space?',
		options: ['Furnished', 'Partly furnished', 'Empty', 'Not sure'],
	},
	pets: {
		label: 'Pets on site',
		options: ['Yes', 'No', 'Not sure'],
	},
	frequency: {
		label: 'Cleaning frequency',
		options: ['One-time', 'Weekly', 'Every two weeks', 'Between guest stays', defaultQuoteFrequency],
	},
} as const;

export const quoteMeasurements = {
	rooms: { label: 'Rooms to clean (excluding bathrooms)', min: 0, max: 999 },
	bathrooms: { label: 'Bathrooms to clean', min: 0, max: 999 },
	squareFeet: { label: 'Approximate square feet to clean', min: 1, max: 999999 },
} as const;

export const quoteCondition = { min: 1, max: 10, defaultValue: 5 } as const;
