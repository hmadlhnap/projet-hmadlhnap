type TourLink = { href: string; label: string; text: string };

/* The pages that a reader can book. Change a text here and all articles follow. */
const LINKS = {
  guide: {
    href: "/activities/marrakech-tour-guide",
    label: "Marrakech guided tour",
    text: "a private walk in the Medina, 3 to 4 hours",
  },
  balloon: {
    href: "/activities/air-balloon-ride-marrakech",
    label: "Hot air balloon near Marrakech",
    text: "a sunrise flight with breakfast",
  },
  agafay: {
    href: "/activities/agafay-desert-experience",
    label: "Agafay desert tour from Marrakech",
    text: "a camel ride close to the city",
  },
  dayTrips: {
    href: "/day-trips",
    label: "Marrakech excursions",
    text: "private day trips with your own driver",
  },
  ourika: {
    href: "/day-trips/ourika-valley-day-trip-from-marrakech",
    label: "Ourika Valley day trip",
    text: "the easiest mountain trip from Marrakech",
  },
  imlil: {
    href: "/day-trips/imlil-day-trip-from-marrakech",
    label: "Imlil day trip",
    text: "a walk in the High Atlas",
  },
  essaouira: {
    href: "/day-trips/essaouira-day-trip-from-marrakech",
    label: "Essaouira day trip",
    text: "one day by the sea",
  },
  aitBenHaddou: {
    href: "/day-trips/ait-ben-haddou-day-trip-from-marrakech",
    label: "Ait Ben Haddou day trip",
    text: "over the Atlas and back in one day",
  },
  marrakechTours: {
    href: "/marrakech-tours",
    label: "Private tours from Marrakech",
    text: "2 to 10 days with your own driver",
  },
  privateTours: {
    href: "/destinations",
    label: "Private Morocco tours",
    text: "from Marrakech, Fes, Casablanca or Tangier",
  },
  shared: {
    href: "/shared-group-tours",
    label: "Shared group tours",
    text: "every day, 12 people maximum",
  },
  desert2: {
    href: "/tours/2-day-desert-tour-from-marrakech-to-merzouga",
    label: "2 day desert tour from Marrakech",
    text: "one night in the Merzouga dunes",
  },
  zagora2: {
    href: "/tours/2-day-desert-tour-from-marrakech-to-zagora",
    label: "2 day tour to Zagora",
    text: "less driving, small dunes",
  },
  desert3: {
    href: "/tours/3-day-sahara-desert-tour-from-marrakech-to-merzouga",
    label: "3 day desert tour from Marrakech",
    text: "private, with Ait Ben Haddou and Todra Gorge",
  },
  desert3Shared: {
    href: "/tours/3-day-sahara-desert-tour-from-marrakech-shared-group",
    label: "Shared 3 day desert tour",
    text: "the same road with a small group",
  },
  desert4: {
    href: "/tours/4-day-desert-tour-from-marrakech",
    label: "4 day desert tour from Marrakech",
    text: "with an easier way back",
  },
  desert5: {
    href: "/tours/5-day-desert-tour-from-marrakech",
    label: "5 day desert tour from Marrakech",
    text: "with two nights in Merzouga",
  },
  fes5: {
    href: "/tours/5-days-tour-from-marrakech-to-fes",
    label: "5 days tour from Marrakech to Fes",
    text: "short first days and a free day in the desert",
  },
  fes3Back: {
    href: "/tours/3-days-desert-tour-from-fes-to-marrakech-via-merzouga",
    label: "Fes to Marrakech desert tour",
    text: "3 days, private",
  },
  fes3: {
    href: "/tours/3-days-desert-tour-from-marrakech-to-fes",
    label: "3 days from Marrakech to Fes",
    text: "through the desert, private",
  },
  fes4: {
    href: "/tours/marrakech-to-fes-desert-tour-4-days",
    label: "4 days from Marrakech to Fes",
    text: "with two nights in Merzouga",
  },
  itinerary6: {
    href: "/tours/morocco-atlas-mountains-desert-merzouga-6-day-itinerary",
    label: "6 day Morocco itinerary",
    text: "Marrakech, Merzouga and Fes",
  },
  adventure7: {
    href: "/tours/moroccan-desert-adventure-7-days",
    label: "7 day desert adventure",
    text: "from Marrakech and back",
  },
  casablanca7: {
    href: "/tours/7-days-tour-from-casablanca",
    label: "7 days tour from Casablanca",
    text: "the big cities and the Sahara",
  },
  casablanca8: {
    href: "/tours/8-days-tour-from-casablanca",
    label: "8 days tour from Casablanca",
    text: "cities, mountains and desert",
  },
  kasbahs8: {
    href: "/tours/morocco-kasbahs-desert-8-days",
    label: "Kasbahs and desert in 8 days",
    text: "a private tour of the south",
  },
  marrakech10: {
    href: "/tours/10-days-in-morocco-tour-from-marrakech",
    label: "Morocco itinerary of 10 days",
    text: "a private tour from Marrakech",
  },
  tangier12: {
    href: "/tours/12-day-morocco-itinerary-tangier-to-casablanca",
    label: "12 day Morocco itinerary",
    text: "from Tangier to Casablanca",
  },
  guided14: {
    href: "/tours/14-day-morocco-guided-tour",
    label: "14 day guided Morocco tour",
    text: "the whole country without a race",
  },
  family: {
    href: "/tours/morocco-family-holiday",
    label: "Morocco family tour",
    text: "10 days with children",
  },
  eclipse: {
    href: "/tours/morocco-solar-eclipse-tour-2027",
    label: "Solar eclipse tour 2027",
    text: "8 days, starting in Tangier",
  },
} satisfies Record<string, TourLink>;

type LinkKey = keyof typeof LINKS;

const TOURS_BY_SLUG: Record<string, LinkKey[]> = {
  "10-best-things-to-do-in-marrakech": ["guide", "dayTrips", "balloon"],
  "2030-world-cup-in-morocco-complete-travel-guide-for-fans": ["privateTours", "casablanca7", "dayTrips"],
  "3-day-sahara-desert-tour-from-marrakech-complete-guide": ["desert3", "desert3Shared"],
  "3-days-desert-tour-from-marrakech": ["desert3", "desert3Shared"],
  "7-best-festivals-in-morocco-a-complete-cultural-guide": ["privateTours", "marrakechTours", "guide"],
  "atlas-mountains-morocco": ["imlil", "ourika", "itinerary6"],
  "best-day-trips-from-marrakech": ["dayTrips", "ourika", "essaouira"],
  "best-desert-tours-from-marrakech-which-one-should-you-choose": ["desert3", "zagora2", "shared"],
  "best-places-to-visit-in-morocco": ["marrakech10", "guided14", "privateTours"],
  "beyond-ait-benhaddou-the-hidden-kasbahs-of-the-ounila-valley": ["aitBenHaddou", "kasbahs8", "desert3"],
  "marrakech-airport-to-city-center-taxi-bus-transfers": ["guide", "dayTrips", "marrakechTours"],
  "marrakech-to-fes-desert-tour": ["fes4", "fes5", "fes3Back"],
  "marrakech-to-merzouga-desert-tour-complete-travel-guide": ["desert3", "desert5", "desert2"],
  "marrakech-tour-package-how-to-choose-the-right-morocco-trip": ["marrakechTours", "shared", "dayTrips"],
  "marrakech-with-kids": ["ourika", "family", "guide"],
  "merzouga-desert-camp-luxury-or-standard": ["desert3", "desert5", "shared"],
  "moroccan-pottery": ["guide", "marrakech10"],
  "morocco-culinary-tour": ["guide", "adventure7", "essaouira"],
  "morocco-desert-tour-prices": ["desert3", "shared", "marrakechTours"],
  "morocco-desert-tours-which-sahara-experience-is-right-for-you": ["desert3", "zagora2", "agafay"],
  "morocco-group-tours": ["shared", "desert3Shared"],
  "morocco-itinerary-7-days": ["adventure7", "casablanca7", "itinerary6"],
  "morocco-jewish": ["guide", "privateTours", "essaouira"],
  "morocco-photography-guide-best-places-tips-and-tours": ["desert5", "marrakech10", "balloon"],
  "morocco-visa-requirements": ["privateTours", "marrakechTours", "shared"],
  "new-year-in-morocco-7-best-places-to-celebrate-in-2027": ["desert3", "marrakechTours", "dayTrips"],
  "private-morocco-desert-tours": ["desert3", "shared"],
  "private-morocco-tours-custom-itineraries-desert-trips": ["privateTours", "marrakech10", "tangier12"],
  "roman-ruins-morocco": ["casablanca8", "tangier12"],
  "solar-eclipse-2027-morocco": ["eclipse", "privateTours"],
  "solo-female-travel-in-morocco-safety-tips-tours": ["shared", "guide", "dayTrips"],
  "the-ultimate-3-day-marrakech-itinerary-complete-travel-guide": ["guide", "dayTrips", "agafay"],
  "traditional-moroccan-clothing": ["guide", "marrakechTours"],
  "traditional-moroccan-dishes": ["guide", "adventure7"],
  "water-park-marrakech": ["ourika", "balloon", "agafay"],
  "what-to-do-in-morocco": ["marrakechTours", "guide", "balloon"],
  "what-to-wear-in-morocco-the-ultimate-packing-style-guide": ["marrakechTours", "shared", "dayTrips"],
};

const DEFAULT_TOURS: LinkKey[] = ["marrakechTours", "shared", "dayTrips"];

/** Puts a small box with the right tours before the first section of an article. */
export function addTourBox(slug: string, content: string): string {
  const items = (TOURS_BY_SLUG[slug] ?? DEFAULT_TOURS)
    .map((key) => LINKS[key])
    .map(
      (tour) =>
        `<li><a href="${tour.href}">${tour.label}</a><span>${tour.text}</span></li>`,
    )
    .join("");

  const box = `<aside class="tour-box" aria-label="Tours you can book"><p>Tours you can book with us</p><ul>${items}</ul></aside>`;
  const firstHeading = content.search(/<h[23][\s>]/i);

  if (firstHeading > 0) {
    return `${content.slice(0, firstHeading)}${box}${content.slice(firstHeading)}`;
  }

  return `${content}${box}`;
}
