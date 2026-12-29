import CarteDayTrip from "@/components/sections/day-trips/CarteDayTrip";
import ContactSection from "@/components/sections/Home/ContactSection";
import { getCarteDayTrip } from "@/lib/daytrips";
import type { Metadata } from "next";
import Link from "next/link";
import BookingSteps from "@/components/ui/BookingSteps";
import CompareTable, { type CompareRow } from "@/components/ui/CompareTable";
import FaqList from "@/components/ui/FaqList";
import { PRIVATE_TOUR, SHARED_TOUR } from "@/lib/tourFacts";
import ListPageJsonLd from "@/components/seo/ListPageJsonLd";

const TRIP_ROWS: CompareRow[] = [
  {
    label: "Agafay Desert",
    href: "/activities/agafay-desert-experience",
    cells: ["About 45 min", "4 to 6 hours, morning or evening", "Camel ride, sunset and dinner in a stone desert, private or shared"],
  },
  {
    label: "Ourika Valley",
    href: "/day-trips/ourika-valley-day-trip-from-marrakech",
    cells: ["1 to 1.5 h", "8:30 to 17:30", "Families and an easy day: river, Berber villages and waterfalls"],
  },
  {
    label: "Atlas Mountains (Imlil)",
    href: "/day-trips/imlil-day-trip-from-marrakech",
    cells: ["1.5 to 2 h", "8:00 to 18:00", "Walking and quiet mountain views in the High Atlas"],
  },
  {
    label: "Ouzoud Waterfalls",
    href: "/day-trips/ouzoud-waterfalls-day-trip-from-marrakech",
    cells: ["About 3 h", "8:00 to 19:00", "High waterfalls, viewpoints and a small boat ride if you like"],
  },
  {
    label: "Essaouira",
    href: "/day-trips/essaouira-day-trip-from-marrakech",
    cells: ["2.5 to 3 h", "8:00 to 19:00", "The sea, fresh fish and a small old town"],
  },
  {
    label: "Ait Ben Haddou",
    href: "/day-trips/ait-ben-haddou-day-trip-from-marrakech",
    cells: ["3.5 to 4 h", "7:00 to 20:00 or later", "The famous mud-brick village, if you don't mind a long day"],
  },
  {
    label: "Casablanca",
    href: "/day-trips/marrakech-to-casablanca-day-trip",
    cells: ["2.5 to 3 h", "7:00 to 19:00", "Hassan II Mosque and the city, with a local guide"],
  },
];

const FAQS = [
  {
    question: "Are the day trips private or shared?",
    answer:
      "All our day trips are private. You travel only with your own group, in your own vehicle with a driver. Only the Agafay Desert tour can also be shared, if you prefer that.",
  },
  {
    question: "Where is the pickup?",
    answer:
      "Pickup and drop-off are in Marrakech. If your hotel or riad is inside the Medina, where cars cannot always enter, we agree on a meeting point close to it.",
  },
  {
    question: "What is included in a day trip from Marrakech?",
    answer:
      "An air-conditioned vehicle, a professional driver, pickup and drop-off in Marrakech, and free time at your destination. The Casablanca trip also includes a local guide. Each page lists the full details.",
  },
  {
    question: "What are the best day trips from Marrakech?",
    answer:
      "It depends on what you like. Ourika Valley is the easiest, Imlil is best for the Atlas Mountains, Ouzoud for waterfalls, Essaouira for the sea and Ait Ben Haddou for history. If you have only half a day, go to Agafay.",
  },
  {
    question: "Which day trip is best with children?",
    answer:
      "Ourika Valley is the easiest because the drive is short. Essaouira is also a good choice if your children enjoy the beach.",
  },
  {
    question: "What time do we leave?",
    answer:
      "Between 7:00 and 8:30, depending on the trip. If you want another time, tell us and we change it when the distance allows.",
  },
  {
    question: "How many people can join a private day trip?",
    answer: `Up to ${PRIVATE_TOUR.maxPeopleCar} people in a car, and 9 to ${PRIVATE_TOUR.maxPeopleMinibus} in a minibus. All ages can come.`,
  },
  {
    question: "Can I cancel a day trip?",
    answer: `Yes. You get your deposit back if you cancel ${SHARED_TOUR.cancelDays} days before or earlier.`,
  },
  {
    question: "Can I visit the Sahara Desert in one day?",
    answer:
      "No. The Merzouga dunes are too far for a day trip, so you need at least 2 days. For a desert landscape close to Marrakech, choose the Agafay Desert, about 45 minutes away.",
  },
];

export const metadata: Metadata = {
  title: "Marrakech Excursions | Private Day Trips from Marrakech",

  description:
    "Private Marrakech excursions with your own car and driver: Ourika, Imlil, Ouzoud, Essaouira, Ait Ben Haddou and Casablanca. Compare the hours and choose.",

  keywords: [
    "Marrakech excursions",
    "day trips from Marrakech",
    "best day trips from Marrakech",
    "Marrakech day trips",
    "Ourika Valley day trip from Marrakech",
    "Ouzoud Waterfalls day trip",
    "Essaouira day trip from Marrakech",
    "Imlil day trip from Marrakech",
    "Ait Ben Haddou day trip from Marrakech",
  ],

  alternates: {
    canonical: "/day-trips",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/day-trips",
    siteName: "Marrakech Package",
    title: "Marrakech Excursions | Private Day Trips from Marrakech",
    description:"Explore day trips from Marrakech to the Ourika Valley, Ouzoud Waterfalls, Essaouira, Imlil, Ait Ben Haddou and Casablanca.",
    images: [
      {
        url: "/images/benhdou.jpeg",
        alt: "Ait Ben Haddou, a day trip from Marrakech",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Marrakech Excursions | Private Day Trips from Marrakech",
    description:
      "Explore the best day trips from Marrakech to Ourika Valley, Ouzoud Waterfalls, Essaouira, Imlil, Ait Ben Haddou and Casablanca.",
    images: ["/images/benhdou.jpeg"],
  },
};

export default async function DayTripsPage() {
  const dayTrips = await getCarteDayTrip();

  return (
    <section aria-labelledby="day-trips-title" className="bg-background py-6 sm:py-10">
      <ListPageJsonLd
        path="/day-trips"
        name="Day Trips from Marrakech"
        description="Private day trips from Marrakech to Ourika Valley, Imlil, Ouzoud Waterfalls, Essaouira, Ait Ben Haddou and Casablanca."
        items={dayTrips.map((dayTrip) => ({
          name: dayTrip.title,
          path: `/day-trips/${dayTrip.slug}`,
        }))}
        faqs={FAQS}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h1
            id="day-trips-title"
            className="text-2xl font-bold leading-tight text-heading sm:text-3xl lg:text-4xl"
          >
            Marrakech Excursions{" "}
            <span className="text-primary">and Day Trips</span>
          </h1>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-7 text-text-secondary">
            Our day trips from Marrakech take you out of the city and bring you
            back to your own hotel in the evening. You can go to the Atlas
            Mountains, the waterfalls, the sea or a famous old village. All
            these trips are private, so the car and the driver are only for your
            group.
          </p>
        </div>

        {/* Day trip cards */}
        {dayTrips.length > 0 ? (
          <div className="grid grid-cols-1 py-4 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {dayTrips.map((dayTrip) => (
              <CarteDayTrip key={dayTrip.id} dayTrip={dayTrip} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
            <h2 className="text-2xl font-semibold text-heading">
              No day trips available
            </h2>

            <p className="mt-2 text-text-secondary">
              New day trips will be available soon.
            </p>
          </div>
        )}

        <div className="mx-auto max-w-5xl py-8">
          <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
            Which Day Trip Should You Choose?
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-7 text-text-secondary">
            The hours in the car make the biggest difference. If it is hot or
            you travel with small children, choose a short drive.
          </p>

          <CompareTable
            firstColumn="Trip"
            columns={["Drive each way", "Your day", "Good for"]}
            rows={TRIP_ROWS}
          />

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-heading">
                What Is in the Price
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
                <li>Private car with air conditioning</li>
                <li>Driver and fuel</li>
                <li>Pick-up and drop-off in Marrakech</li>
                <li>Free time at the place you visit</li>
                <li>A local guide on the Casablanca trip</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-heading">
                What You Pay Extra
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
                <li>Lunch and drinks</li>
                <li>Entrance tickets and boat rides</li>
                <li>A local guide on the other trips, if you want one</li>
                <li>Tips and personal things</li>
              </ul>
            </div>
          </div>

          <p className="mt-8 text-base leading-7 text-text-secondary">
            Do you want to see the Sahara? One day is not enough. Look at our{" "}
            <Link
              href="/marrakech-tours"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              tours from Marrakech
            </Link>
            , from 2 days. For a desert evening close to the city, choose our{" "}
            <Link
              href="/activities/agafay-desert-experience"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              Agafay Desert tour from Marrakech
            </Link>
            . If you prefer to stay in the city, take a{" "}
            <Link
              href="/activities/marrakech-tour-guide"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              guided tour of Marrakech
            </Link>
            .
          </p>

          <BookingSteps
            title="How to Book a Day Trip"
            kind="day-trip"
            message="Hello Marrakech Package, I would like to book a day trip from Marrakech. The place, my date and number of people are: "
          />
        </div>

        <FaqList title="Day Trips: Questions and Answers" faqs={FAQS} />

        <ContactSection />
      </div>
    </section>
  );
}
