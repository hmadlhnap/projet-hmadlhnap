/*
 * Private tours with a price on the website.
 * The amount itself comes from WordPress. This file says what it covers.
 */

/** The displayed price is per person for a group of this size. */
export const PRICE_GROUP_SIZE = 4;

type PrivateTourPrice = {
  name: string;
  includes: string;
  alsoChanges: string;
};

const CAMP_AND_SEASON = "The season and a luxury desert camp also change the price.";

const PRIVATE_TOUR_PRICES: Record<string, PrivateTourPrice> = {
  "3-day-sahara-desert-tour-from-marrakech-to-merzouga": {
    name: "3 Day Desert Tour from Marrakech",
    includes:
      "You start and finish in Marrakech with your own car and driver. The price includes one hotel night in the Dades Valley, one night in a desert camp, the camel ride in Merzouga, 2 breakfasts and 2 dinners.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "3-days-desert-tour-from-marrakech-to-fes": {
    name: "3 Days Marrakech to Fes Desert Tour",
    includes:
      "Your driver takes you from Marrakech to Fes, so you don't drive the same road twice. One night in the Dades Valley, one night in a desert camp, the camel ride, 2 breakfasts and 2 dinners are included.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "3-days-desert-tour-from-fes-to-marrakech-via-merzouga": {
    name: "3 Days Fes to Marrakech Desert Tour",
    includes:
      "It covers the private car and driver from Fes to Marrakech, the first night in a desert camp in Merzouga, the second night in the Dades Valley, the camel ride, 2 breakfasts and 2 dinners.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "3-days-tour-from-fes-to-merzouga": {
    name: "3 Days Tour from Fes to Merzouga",
    includes:
      "You leave from Fes and come back to Fes. The price includes the private car, driver and fuel, one night in a hotel or riad in Merzouga, one night in a desert camp, the camel ride, 2 breakfasts and 2 dinners.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "4-day-desert-tour-from-marrakech": {
    name: "4 Day Desert Tour from Marrakech",
    includes:
      "For this you get a private car and driver for 4 days, a night in the Dades Valley, a night in a desert camp in Merzouga, a night in Ouarzazate, the camel ride, 3 breakfasts and 3 dinners.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "marrakech-to-fes-desert-tour-4-days": {
    name: "Marrakech to Fes Desert Tour 4 Days",
    includes:
      "You have two nights in Merzouga, one in a hotel and one in a desert camp, and one night in the Dades Valley. The private car and driver to Fes, the camel ride, 3 breakfasts and 3 dinners are in the price.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "4-days-tour-from-fes-to-marrakech": {
    name: "4 Days Tour from Fes to Marrakech",
    includes:
      "The price includes the private car, driver and fuel from Fes to Marrakech, one night in a hotel or riad in Merzouga, one night in a desert camp, one night in the Dades Valley, the camel ride, 3 breakfasts and 3 dinners.",
    alsoChanges: CAMP_AND_SEASON,
  },
  "morocco-atlas-mountains-desert-merzouga-6-day-itinerary": {
    name: "6 Day Atlas and Merzouga Tour",
    includes:
      "It covers 5 nights, with hotels and a night in a luxury desert camp, the private car with an English-speaking driver, the pickup in Marrakech and the drop-off in Fes, the camel ride, daily breakfast and 3 dinners (Dades, Merzouga and the desert camp).",
    alsoChanges: "The season and the type of hotels also change the price.",
  },
};

export function getPrivateTourPrice(slug: string): PrivateTourPrice | null {
  return Object.hasOwn(PRIVATE_TOUR_PRICES, slug)
    ? PRIVATE_TOUR_PRICES[slug]
    : null;
}
