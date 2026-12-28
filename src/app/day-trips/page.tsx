import CarteDayTrip from "@/components/sections/day-trips/CarteDayTrip";
import ContactSection from "@/components/sections/Home/ContactSection";
import { getCarteDayTrip } from "@/lib/daytrips";
import type { Metadata } from "next";
import Link from "next/link";
import FaqList from "@/components/ui/FaqList";
import ListPageJsonLd from "@/components/seo/ListPageJsonLd";

const GUIDE = [
  {
    name: "Ourika Valley",
    href: "/day-trips/ourika-valley-day-trip-from-marrakech",
    text: "The closest choice, with a river valley, Berber villages and mountain views. Good for families.",
  },
  {
    name: "Imlil",
    href: "/day-trips/imlil-day-trip-from-marrakech",
    text: "A mountain village at the foot of the High Atlas, for walkers and quiet landscapes.",
  },
  {
    name: "Ouzoud Waterfalls",
    href: "/day-trips/ouzoud-waterfalls-day-trip-from-marrakech",
    text: "High waterfalls with viewpoints and free time to walk around.",
  },
  {
    name: "Essaouira",
    href: "/day-trips/essaouira-day-trip-from-marrakech",
    text: "An Atlantic port town with a walled medina, a fishing harbor and a beach.",
  },
  {
    name: "Ait Ben Haddou",
    href: "/day-trips/ait-ben-haddou-day-trip-from-marrakech",
    text: "The UNESCO mud-brick village on the other side of the Atlas. A long day of about 12 to 13 hours.",
  },
  {
    name: "Casablanca",
    href: "/day-trips/marrakech-to-casablanca-day-trip",
    text: "A full day of about 12 hours with a local guide in the city.",
  },
];

const FAQS = [
  {
    question: "Are the day trips private or shared?",
    answer:
      "All our day trips are private. You travel only with your own group, in your own vehicle with a driver.",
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
    question: "Which day trip is best with children?",
    answer:
      "Ourika Valley is the easiest because the drive is short. Essaouira is also a good choice if your children enjoy the beach.",
  },
  {
    question: "Can I visit the Sahara Desert in one day?",
    answer:
      "No. The Merzouga dunes are too far for a day trip, so you need at least 2 days. For a desert landscape close to Marrakech, choose Agafay.",
  },
];

export const metadata: Metadata = {
  title: "Day Trips from Marrakech | Ourika, Ouzoud & Essaouira",

  description: "Private day trips from Marrakech to Ourika Valley, Ouzoud Waterfalls, Essaouira, Imlil, Ait Ben Haddou and Casablanca, with your own car and driver.",

  keywords: [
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
    title: "Day Trips from Marrakech | Ourika, Ouzoud & Essaouira",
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
    title: "Day Trips from Marrakech | Ourika, Ouzoud & Essaouira",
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
            Our Day Trips from <span className="text-primary">Marrakech</span>
          </h1>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-7 text-text-secondary">
            Make the most of your stay with carefully planned day trips from
            Marrakech to some of Morocco&apos;s most beautiful destinations.
            Travel to the Ourika Valley, Ouzoud Waterfalls, Essaouira, Imlil,
            Ait Ben Haddou and Casablanca while enjoying comfortable transport, authentic local
            experiences and memorable scenery.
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

        <div className="mx-auto max-w-4xl py-8">
          <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
            Which Day Trip Should You Choose?
          </h2>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {GUIDE.map((item) => (
              <li
                key={item.href}
                className="rounded-xl border border-border bg-card p-5"
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  className="font-semibold text-primary hover:text-primary-hover"
                >
                  {item.name}
                </Link>
                <p className="mt-1 text-sm leading-6 text-text-secondary">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <FaqList title="Day Trips: Questions and Answers" faqs={FAQS} />

        <ContactSection />
      </div>
    </section>
  );
}
