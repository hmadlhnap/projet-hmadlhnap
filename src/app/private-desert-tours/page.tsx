import type { Metadata } from "next";

import AdPage, {
  createAdPageMetadata,
  type AdPageContent,
} from "@/components/sections/ads/AdPage";
import { TOUR_PHOTOS } from "@/data/tourPhotos";
import { PRIVATE_TOUR } from "@/lib/tourFacts";

const CONTENT: AdPageContent = {
  path: "/private-desert-tours",
  seoTitle: "Private Desert Tours from Marrakech | 2 to 5 Days",
  seoDescription:
    "Private desert tours from Marrakech to Merzouga or Zagora. Your own car and driver, a camel ride and a night in a desert camp. Choose 2, 3, 4 or 5 days.",
  label: "Only your group",
  title: "Private Desert Tours from Marrakech",
  intro:
    "Go to the Sahara with your own car and driver. Choose 2, 3, 4 or 5 days, and come back to Marrakech or finish in Fes.",
  image: {
    src: "/images/desert.webp",
    alt: "Travelers riding camels over the dunes of the Sahara",
  },
  points: [
    "No other travelers in your car",
    "Pick-up at your hotel or riad",
    "Camel ride and desert camp included",
    "You choose the start time and the stops",
  ],
  message:
    "Hello Marrakech Package, I would like a price for a private desert tour from Marrakech. My date, number of days and number of people are: ",
  askAbout: "a private desert tour from Marrakech",
  tourGroups: [
    {
      id: "tours",
      title: "From Marrakech and Back",
      text: "The high dunes are in Merzouga. Zagora is closer, so it is easier when you have only two days, but the dunes there are small.",
      slugs: [
        "3-day-sahara-desert-tour-from-marrakech-to-merzouga",
        "4-day-desert-tour-from-marrakech",
        "2-day-desert-tour-from-marrakech-to-zagora",
        "2-day-desert-tour-from-marrakech-to-merzouga",
        "5-day-desert-tour-from-marrakech",
      ],
    },
    {
      id: "fes",
      title: "From Marrakech to Fes",
      text: "You see the desert on the way and finish in Fes, so you don't drive the same road twice.",
      slugs: [
        "3-days-desert-tour-from-marrakech-to-fes",
        "marrakech-to-fes-desert-tour-4-days",
        "5-days-tour-from-marrakech-to-fes",
      ],
    },
  ],
  photos: TOUR_PHOTOS.filter((photo) => !photo.src.includes("marrakech")),
  compare: {
    title: "How Many Days Do You Need?",
    firstColumn: "Tour",
    columns: ["Ends in", "Longest day in the car", "Good for"],
    rows: [
      {
        label: "2 days: Zagora",
        href: "/tours/2-day-desert-tour-from-marrakech-to-zagora",
        cells: ["Marrakech", "6 to 7 h", "A night in the desert when you have little time"],
      },
      {
        label: "2 days: Merzouga",
        href: "/tours/2-day-desert-tour-from-marrakech-to-merzouga",
        cells: ["Marrakech", "9 to 10 h", "The high dunes when you have only two days"],
      },
      {
        label: "3 days: Merzouga",
        href: "/tours/3-day-sahara-desert-tour-from-marrakech-to-merzouga",
        cells: ["Marrakech", "9 to 10 h", "A first desert trip"],
      },
      {
        label: "4 days: Merzouga",
        href: "/tours/4-day-desert-tour-from-marrakech",
        cells: ["Marrakech", "6 to 7 h", "Families, and an easier way back"],
      },
      {
        label: "5 days: Merzouga",
        href: "/tours/5-day-desert-tour-from-marrakech",
        cells: ["Marrakech", "6 to 7 h", "Two nights in Merzouga"],
      },
      {
        label: "3, 4 or 5 days: to Fes",
        href: "/private-desert-tours#fes",
        cells: ["Fes", "7 to 8 h", "Continuing your trip in Fes"],
      },
    ],
  },
  included: [
    "Private car or minibus, driver and fuel",
    "Nights in hotels on the way and in a desert camp",
    "Breakfast every morning",
    "Dinner at the desert camp, and in the Dades Valley when you sleep there",
    "Camel ride",
  ],
  extra: [
    "Lunches and drinks",
    "Entrance tickets",
    "A luxury desert camp, if you want one",
    "Tips and personal things",
  ],
  otherChoice: {
    before: "Do you want to pay less and travel with other people? See our",
    label: "shared group tours",
    href: "/shared-group-tours",
    after: ".",
  },
  faqTitle: "Private Desert Tours: Questions and Answers",
  faqs: [
    {
      question: "How much does a private desert tour cost?",
      answer:
        "It depends on your date, the number of people, the days and the camp. Write to us on WhatsApp with these details, and we send you the total price for your group.",
    },
    {
      question: "Is the tour really only for us?",
      answer:
        "Yes. You share the car and the driver only with the people you booked with.",
    },
    {
      question: "How many people can come?",
      answer: `Up to ${PRIVATE_TOUR.maxPeopleCar} people in a car, and 9 to ${PRIVATE_TOUR.maxPeopleMinibus} in a minibus. Children of all ages can come.`,
    },
    {
      question: "What time do we leave?",
      answer:
        "Usually at 8:00 in the morning, but you can choose your own time. For the 2-day tour to Merzouga we leave earlier.",
    },
    {
      question: "Do we have to ride a camel?",
      answer:
        "No. A 4×4 car can take you to the camp. Tell us before the tour, so we can prepare it.",
    },
    {
      question: "Can we cancel?",
      answer: `Yes. You get your deposit back if you cancel ${PRIVATE_TOUR.cancelDays} days before the tour or earlier. On busy dates it is ${PRIVATE_TOUR.cancelDaysBusy} days.`,
    },
  ],
};

export const metadata: Metadata = createAdPageMetadata(CONTENT);

export default function PrivateDesertToursPage(): React.JSX.Element {
  return <AdPage content={CONTENT} />;
}
