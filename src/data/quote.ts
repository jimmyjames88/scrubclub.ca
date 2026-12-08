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
	bedrooms: { label: 'Bedrooms', min: 1, max: 999, step: 1 },
	bathrooms: { label: 'Bathrooms', min: 1, max: 999, step: 0.5 },
	squareFeet: { label: 'Approximate square feet', min: 1, max: 999999, step: 1 },
} as const;

export function isValidMeasurement(value: string, field: (typeof quoteMeasurements)[keyof typeof quoteMeasurements]) {
	const number = Number(value);
	const format = field.step === 1 ? /^\d+$/ : /^\d+(?:\.(?:0+|50*))?$/;
	return format.test(value) && number >= field.min && number <= field.max;
}

export const quoteCondition = { min: 1, max: 10, defaultValue: 5 } as const;
