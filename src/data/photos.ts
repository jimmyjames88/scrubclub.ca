export type Photo = { src: string; alt: string; width: number; height: number };

function stockPhoto(name: string, alt: string): Photo {
	return { src: `/services/${name}.webp`, alt, width: 1672, height: 941 };
}

export const cleaningPhotos = {
	houseVacuuming: stockPhoto('house-cleaning_01', 'A cleaner vacuuming a rug in a living room'),
	livingArea: stockPhoto('house-cleaning_02', 'A cleaner vacuuming a living room beside a sofa'),
	dusting: stockPhoto('house-cleaning_03', 'A cleaner dusting shelves in a living room'),
	bathroom: stockPhoto('house-cleaning_04', 'A cleaner wiping a bathroom vanity'),
	meetingRoom: stockPhoto('office-cleaning_01', 'A cleaner wiping down a conference table in a glass-walled meeting room'),
	reception: stockPhoto('office-cleaning_02', 'Cleaners mopping the floor and wiping the reception desk in an office lobby'),
	officeDesk: stockPhoto('office-cleaning_03', 'A cleaner wiping an office desk beside a computer monitor'),
	officeTeam: stockPhoto('office-cleaning_05', 'Two cleaners vacuuming and wiping desks in an office'),
	moveKitchen: stockPhoto('move-in-out-cleaning_01', 'A cleaner wiping the inside of an empty kitchen cabinet'),
	moveFloors: stockPhoto('move-in-out-cleaning_02', 'A cleaner vacuuming an unfurnished room with moving boxes by the door'),
	membership: stockPhoto('scrub-club_01', 'A cleaner carrying supplies beside a Scrub Club van parked outside a home'),
};
