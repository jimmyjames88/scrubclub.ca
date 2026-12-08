export interface CustomerReview {
	name: string;
	initials: string;
	quote: string;
}

const megan: CustomerReview = { name: 'Megan Fielding', initials: 'MF', quote: "Scrub is the best cleaning service I've ever had. They are precise, reliable and flexible." };
const dave: CustomerReview = { name: 'Dave Makichuk', initials: 'DM', quote: 'Amanda did a fantastic job, my condo looks like new...' };
const jessie: CustomerReview = { name: 'Jessie Meier', initials: 'JM', quote: 'Josie did a great job on our cleaning! Very thorough and efficient.' };
const marina: CustomerReview = { name: 'Marina Paarup', initials: 'MP', quote: 'They were very professional, on time, wonderful communication and did an excellent job cleaning our Townhouse!' };
const rebecca: CustomerReview = { name: 'Rebecca Stotts', initials: 'RS', quote: 'They clean my house twice monthly and offer great incentives to have a regularly scheduled cleaning.' };
const morgan: CustomerReview = { name: 'Morgan Bell', initials: 'MB', quote: 'Fantastic deep house clean after the holidays - easy to arrange! Great value and service.' };
const angel: CustomerReview = { name: 'Angel DeBock', initials: 'AD', quote: "Got a move-out clean done and couldn't be happier with the results." };
const john: CustomerReview = { name: 'John William', initials: 'JW', quote: 'We have found them reliable and flexible to fit the sometimes changeable Air Bnb schedule.' };

export const homepageReviews: CustomerReview[] = [megan, dave, jessie];

export const residentialReviews: CustomerReview[] = [marina, rebecca, morgan];

export const houseCleaningReviews: CustomerReview[] = [rebecca, megan, jessie];

export const deepCleaningReviews: CustomerReview[] = [morgan, megan, jessie];

export const moveCleaningReviews: CustomerReview[] = [angel, dave, marina];

export const rentalCleaningReviews: CustomerReview[] = [john, megan, jessie];

export const commercialReviews: CustomerReview[] = [megan, jessie, angel];
