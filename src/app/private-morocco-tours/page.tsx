import type { Metadata } from "next";

import AdPage, {
  createAdPageMetadata,
  type AdPageContent,
} from "@/components/sections/ads/AdPage";
import { TOUR_PHOTOS } from "@/data/tourPhotos";
import { PRIVATE_TOUR } from "@/lib/tourFacts";

const CONTENT: AdPageContent = {
  path: "/private-morocco-tours",
  seoTitle: "Private Morocco Tours | 7 to 14 Days with Your Own Driver",
  seoDescription:
    "Private Morocco tours of 7 to 14 days. Your driver meets you when you land, and you see the cities, the mountains and the Sahara with only your group.",
  label: "7 to 14 days, only your group",
  title: "Private Morocco Tours with Your Own Driver",
  intro:
    "Your driver meets you when you arrive and stays with you on the road. You see the old cities, the mountains and the Sahara in one trip, and we book the hotels for you.",
  image: {
    src: "/images/benhdou.jpeg",
    alt: "The old village of Ait Ben Haddou in the south of Morocco",
  },
  points: [
    "Start in Casablanca, Marrakech or Tangier",
    "Hotels, riads and a desert camp included",
    "Breakfast every morning",
    "You can change the plan before you book",
  ],
  message:
    "Hello Marrakech Package, I would like a plan and a price for a private Morocco tour. My dates, arrival city and number of people are: ",
  askAbout: "a private Morocco tour of 7 to 14 days",
  tourGroups: [
    {
      id: "tours",
      title: "One Week: 7 and 8 Days",
      text: "Enough time for the Sahara and one or two old cities, when you have one week of holiday.",
      slugs: [
        "8-days-tour-from-casablanca",
        "7-days-tour-from-casablanca",
        "moroccan-desert-adventure-7-days",
        "morocco-kasbahs-desert-8-days",
      ],
    },
    {
      id: "10-days",
      title: "10 Days",
      text: "The north, the desert and the big cities, with a free day or an easier plan for children.",
      slugs: [
        "10-days-tour-from-casablanca",
        "10-days-in-morocco-tour-from-marrakech",
        "morocco-family-holiday",
      ],
    },
    {
      id: "2-weeks",
      title: "12 to 14 Days",
      text: "For a slower trip with more nights in the same place, or for the cities, the desert and the sea together.",
      slugs: [
        "12-day-morocco-tour-from-casablanca",
        "14-day-morocco-guided-tour",
        "2-week-morocco-itinerary-from-casablanca",
        "12-day-morocco-itinerary-tangier-to-casablanca",
      ],
    },
  ],
  photos: TOUR_PHOTOS,
  compare: {
    title: "Which Tour Is Right for You?",
    firstColumn: "Tour",
    columns: ["Starts and ends in", "You see"],
    rows: [
      {
        label: "7 days from Casablanca",
        href: "/tours/7-days-tour-from-casablanca",
        cells: ["Casablanca to Marrakech", "Rabat, Fes, Merzouga and Marrakech"],
      },
      {
        label: "7 days from Marrakech",
        href: "/tours/moroccan-desert-adventure-7-days",
        cells: ["Marrakech to Marrakech", "Skoura, Merzouga and Ait Ben Haddou"],
      },
      {
        label: "8 days from Casablanca",
        href: "/tours/8-days-tour-from-casablanca",
        cells: ["Casablanca to Marrakech", "Chefchaouen, Fes, Merzouga and Marrakech"],
      },
      {
        label: "10 days from Casablanca",
        href: "/tours/10-days-tour-from-casablanca",
        cells: ["Casablanca to Marrakech", "Rabat, Chefchaouen, Fes, Merzouga and a free day in Marrakech"],
      },
      {
        label: "10 days from Marrakech",
        href: "/tours/10-days-in-morocco-tour-from-marrakech",
        cells: ["Marrakech to Marrakech", "Merzouga, Fes, Chefchaouen and Casablanca"],
      },
      {
        label: "10 days with children",
        href: "/tours/morocco-family-holiday",
        cells: ["Casablanca to Marrakech", "Fes, a luxury desert camp, Ait Ben Haddou and Marrakech"],
      },
      {
        label: "12 days from Casablanca",
        href: "/tours/12-day-morocco-tour-from-casablanca",
        cells: ["Casablanca to Casablanca", "Chefchaouen, Fes, Merzouga, Marrakech and Essaouira"],
      },
      {
        label: "14 days with local guides",
        href: "/tours/14-day-morocco-guided-tour",
        cells: ["Casablanca to Casablanca", "Rabat, Fes, two nights in Merzouga, and Marrakech"],
      },
      {
        label: "2 weeks with the sea",
        href: "/tours/2-week-morocco-itinerary-from-casablanca",
        cells: ["Casablanca to Casablanca", "Tangier, Chefchaouen, Fes, Merzouga, Marrakech, Agadir and Essaouira"],
      },
    ],
  },
  included: [
    "Private car or minibus, driver and fuel",
    "Hotels, riads and a desert camp",
    "Breakfast every morning",
    "Dinner at the desert camp",
    "Camel ride in Merzouga",
  ],
  extra: [
    "Flights and travel insurance",
    "Lunches, drinks and dinners in the cities",
    "Entrance tickets",
    "Tips and personal things",
  ],
  otherChoice: {
    before: "Are you already in Marrakech and have only 2 to 5 days? See our",
    label: "private desert tours from Marrakech",
    href: "/private-desert-tours",
    after: ".",
  },
  faqTitle: "Private Morocco Tours: Questions and Answers",
  faqs: [
    {
      question: "How much does a private Morocco tour cost?",
      answer:
        "It depends on your dates, the number of people, the days and the hotels. Write to us on WhatsApp with these details, and we send you the plan and the total price for your group.",
    },
    {
      question: "Can you meet us at the airport?",
      answer:
        "Yes. Send us your flight number when you book, and your driver waits for you when you land.",
    },
    {
      question: "Can we change the tour?",
      answer:
        "Yes. You can add or remove days, choose better hotels or a luxury camp, and start or finish in another city. Tell us before you book, because the price can change.",
    },
    {
      question: "Is the driver also a guide?",
      answer:
        "Your driver takes you between the cities, helps you on the road and knows good places to stop. In the old cities you need a local guide. Some of these tours have city guides in the price, and for the others we can book one.",
    },
    {
      question: "Can we come with children?",
      answer: `Yes, children of all ages can come. Tell us their ages, so we prepare the right seats. A car takes up to ${PRIVATE_TOUR.maxPeopleCar} people and a minibus 9 to ${PRIVATE_TOUR.maxPeopleMinibus}.`,
    },
    {
      question: "Can we cancel?",
      answer: `Yes. You get your deposit back if you cancel ${PRIVATE_TOUR.cancelDays} days before the tour or earlier. On busy dates it is ${PRIVATE_TOUR.cancelDaysBusy} days.`,
    },
  ],
};

export const metadata: Metadata = createAdPageMetadata(CONTENT);

export default function PrivateMoroccoToursPage(): React.JSX.Element {
  return <AdPage content={CONTENT} />;
}
