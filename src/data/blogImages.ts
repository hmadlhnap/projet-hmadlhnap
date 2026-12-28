import type { WordPressPost } from "@/lib/blogs";

const DIRECTORY = "/images/blog";

/* Photo for posts that have no photo in their own text. */
const IMAGE_BY_SLUG: Record<string, string> = {
  "10-best-things-to-do-in-marrakech": "jemaa-el-fna",
  "2030-world-cup-in-morocco-complete-travel-guide-for-fans": "moroccan-flags",
  "3-day-sahara-desert-tour-from-marrakech-complete-guide": "group-desert",
  "3-days-desert-tour-from-marrakech": "desert",
  "7-best-festivals-in-morocco-a-complete-cultural-guide": "moroccan-flags",
  "atlas-mountains-morocco": "group-road",
  "best-desert-tours-from-marrakech-which-one-should-you-choose": "sunset",
  "best-places-to-visit-in-morocco": "kasbah",
  "beyond-ait-benhaddou-the-hidden-kasbahs-of-the-ounila-valley": "kasbah",
  "marrakech-to-fes-desert-tour": "camels",
  "marrakech-to-merzouga-desert-tour-complete-travel-guide": "desert",
  "marrakech-tour-package-how-to-choose-the-right-morocco-trip":
    "marrakech-sunset",
  "morocco-desert-tour-prices": "money",
  "morocco-desert-tours-which-sahara-experience-is-right-for-you": "camels",
  "morocco-group-tours": "group-road",
  "morocco-photography-guide-best-places-tips-and-tours": "sunset",
  "morocco-visa-requirements": "passport",
  "new-year-in-morocco-7-best-places-to-celebrate-in-2027":
    "marrakech-sunset",
  "private-morocco-desert-tours": "sunset",
  "private-morocco-tours-custom-itineraries-desert-trips": "kasbah",
  "the-ultimate-3-day-marrakech-itinerary-complete-travel-guide": "madrasa",
  "what-to-do-in-morocco": "group-desert",
  "what-to-wear-in-morocco-the-ultimate-packing-style-guide": "packing",
};

/** Path or full address of the photo that stands for a post. */
export function getBlogImage(post: WordPressPost): string {
  const ownPhoto = post.content.rendered.match(
    /<img[^>]+src=["'](https:\/\/[^"']+)["']/i,
  )?.[1];

  return (
    ownPhoto ?? `${DIRECTORY}/${IMAGE_BY_SLUG[post.slug] ?? "jemaa-el-fna"}.jpg`
  );
}
