/* Rules for every shared tour. Change them here and all shared pages follow. */
export const SHARED_TOUR = {
  maxPeople: 12,
  pickupTime: "7:30 in the morning",
  minAge: 10,
  cancelDays: 3,
};

/* Rules for every private tour. */
export const PRIVATE_TOUR = {
  maxPeopleCar: 8,
  maxPeopleMinibus: 16,
  cancelDays: 7,
  cancelDaysBusy: 15,
};

/* These tours begin on the day the traveler lands, so there is no fixed hour. */
const STARTS_ON_ARRIVAL = new Set([
  "7-days-tour-from-casablanca",
  "8-days-tour-from-casablanca",
  "10-days-tour-from-casablanca",
  "10-days-in-morocco-tour-from-marrakech",
  "12-day-morocco-tour-from-casablanca",
  "12-day-morocco-itinerary-tangier-to-casablanca",
  "14-day-morocco-guided-tour",
  "2-week-morocco-itinerary-from-casablanca",
  "moroccan-desert-adventure-7-days",
  "morocco-family-holiday",
  "morocco-kasbahs-desert-8-days",
]);

export function getPrivatePickup(slug: string): string {
  if (slug === "morocco-solar-eclipse-tour-2027") {
    return "Early in the morning on August 2, in Tangier";
  }

  return STARTS_ON_ARRIVAL.has(slug)
    ? "Your driver meets you when you arrive"
    : "8:00 in the morning, or choose your own time";
}
