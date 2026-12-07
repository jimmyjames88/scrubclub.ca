export type Photo = { src: string; alt: string; width: number; height: number };

function stockPhoto(name: string, alt: string, width = 1672, height = 941): Photo {
	return { src: `/services/${name}.webp`, alt, width, height };
}

export const cleaningPhotos = {
	bathroomVanity: stockPhoto('bathroom_01', 'A bathroom vanity with a stone counter beside a glass shower', 480, 360),
	openVanity: stockPhoto('bathroom_02', 'Open cabinet doors beneath a bathroom sink', 900, 1200),
	bathtub: stockPhoto('bathroom_03', 'A white jetted bathtub beneath a window', 1200, 900),
	emptyBedroom: stockPhoto('bedroom-move-out', 'An empty carpeted bedroom with a blue accent wall', 900, 1200),
	madeBed: stockPhoto('bedroom_01', 'A bed made with a striped duvet beside a bedroom window', 900, 1200),
	microwave: stockPhoto('kitchen-microwave', 'An open microwave with its glass turntable in place', 1200, 900),
	kitchenCounters: stockPhoto('kitchen_01', 'Clear kitchen counters with wood cabinets and a stainless steel fridge', 1200, 900),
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
	rentalArrival: stockPhoto('airbnb-rental-cleaning', 'A suitcase just inside an open doorway', 1000, 667),
	cleaningSupplies: stockPhoto('cleaning-lady', 'A person holding a window squeegee and cleaning supplies', 1380, 920),
	familyAtHome: stockPhoto('happy-home-family', 'A family playing together on a living room sofa', 1480, 592),
	homeInterior: stockPhoto('house-cleaning-scene', 'A living room with plants and a tan sofa beside an open kitchen', 1380, 625),
	emptyHome: stockPhoto('move-in-move-out-cleaning', 'An empty kitchen and living area with hardwood floors', 1000, 667),
	officeInterior: stockPhoto('office-cleaning-scene', 'An open-plan office with shared desks and wide walkways', 1380, 625),
	moppingOffice: stockPhoto('office-cleaning_06', 'A cleaner mopping a hallway next to a wet-floor sign', 1000, 667),
	tidyLivingRoom: stockPhoto('standard-house-cleaning', 'A bright living and dining room with hardwood floors', 1600, 1068),
	vacuumingRug: stockPhoto('vacuum-carpet', 'A vacuum head cleaning a rug beside a chair', 1000, 667),
	relaxingAtHome: stockPhoto('woman-relaxing', 'A person leaning back in a chair with their eyes closed', 1000, 667),
};
