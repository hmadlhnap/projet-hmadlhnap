export type TourPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** The photo is shown only when the day-by-day plan names this place. */
  shows: RegExp;
};

/*
 * Photos for all tour pages. Add a photo here once, and every tour that goes
 * to that place shows it.
 */
export const TOUR_PHOTOS: TourPhoto[] = [
  {
    src: "/images/desert.jpeg",
    alt: "Travelers on camels in a line on the dunes of the Sahara",
    caption: "Camel ride in the dunes",
    shows: /Merzouga/i,
  },
  {
    src: "/images/benhdou.jpeg",
    alt: "The old village of Ait Ben Haddou with palm trees below it",
    caption: "Ait Ben Haddou",
    shows: /Ben ?haddou/i,
  },
  {
    src: "/personnels/lhnap.jpeg",
    alt: "A traveler with a local guide next to the white tents of a desert camp",
    caption: "At a desert camp",
    shows: /Merzouga/i,
  },
  {
    src: "/images/marrakech.webp",
    alt: "The market stalls of Jemaa el-Fna square in Marrakech in the evening",
    caption: "Jemaa el-Fna, Marrakech",
    shows: /J[ea]maa/i,
  },
  {
    src: "/images/merzouga.webp",
    alt: "Three camels crossing orange dunes at sunset",
    caption: "Sunset in the Sahara",
    shows: /Merzouga/i,
  },
];

const MIN_PHOTOS = 3;

/** Photos of the places in this itinerary, or none when there are too few. */
export function getTourPhotos(itinerary: string): TourPhoto[] {
  const photos = TOUR_PHOTOS.filter((photo) => photo.shows.test(itinerary));

  return photos.length >= MIN_PHOTOS ? photos : [];
}
