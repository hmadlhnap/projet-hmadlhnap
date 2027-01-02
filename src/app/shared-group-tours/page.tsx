import { Fragment } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeEuro,
  BusFront,
  CalendarDays,
  Camera,
  MailCheck,
  Map,
  MapPinned,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";

import TourCard from "@/components/sections/tour/TourCard";
import { getSharedTours } from "@/lib/tours";
import { SHARED_TOUR } from "@/lib/tourFacts";
import FaqList from "@/components/ui/FaqList";
import WhatsAppBar from "@/components/ui/WhatsAppBar";
import ListPageJsonLd from "@/components/seo/ListPageJsonLd";


const benefits = [
  {
    title: "Small Groups",
    description: `No more than ${SHARED_TOUR.maxPeople} people in a group.`,
    icon: UsersRound,
  },
  {
    title: "Great Value",
    description:
      "Share transportation costs while keeping a complete itinerary.",
    icon: BadgeEuro,
  },
  {
    title: "Comfortable Transport",
    description: "Travel in air-conditioned vehicles suited to the group size.",
    icon: BusFront,
  },
  {
    title: "Local Experience",
    description:
      "Follow well-planned routes through Morocco with experienced drivers.",
    icon: MapPinned,
  },
];

const steps = [
  {
    number: "01",
    title: "Choose Your Tour",
    description: "Browse our available shared group tours.",
    icon: Map,
  },
  {
    number: "02",
    title: "Select Your Date",
    description: "Shared tours leave every day, so choose the date that works for you.",
    icon: CalendarDays,
  },
  {
    number: "03",
    title: "Get Confirmation",
    description: "Receive your tour details and meeting information.",
    icon: MailCheck,
  },
  {
    number: "04",
    title: "Meet Your Group",
    description: "Join the other travelers at the confirmed meeting point.",
    icon: UserRoundCheck,
  },
  {
    number: "05",
    title: "Enjoy Your Tour",
    description: "Travel through Morocco and enjoy the scheduled itinerary.",
    icon: Camera,
  },
];


const PAGE_DESCRIPTION =
  "Shared group tours in Morocco, every day at 7:30 from Marrakech or Fes: 2 to 4 days in the Sahara, 12 people maximum, camel ride, desert camp and dinners.";

const INCLUDED = [
  "Shared pickup from a meeting point in Marrakech or Fes",
  "Shared air-conditioned transport with a professional driver",
  "Camel ride and sandboarding in the Merzouga dunes",
  "One night in a desert camp near Erg Chebbi",
  "Dinner and breakfast on the nights of the tour",
  "Hotel nights on the 3 and 4-day tours",
];

const ROUTES = [
  {
    route: "Marrakech to Merzouga and back",
    length: "2 days",
    href: "/tours/2-day-desert-tour-from-marrakech-shared",
    nights: "Desert camp",
    driving: "9–10 h, 9–10 h",
    bestFor: "Little time, and you don't mind long days in the car",
  },
  {
    route: "Marrakech to Merzouga and back",
    length: "3 days",
    href: "/tours/3-day-sahara-desert-tour-from-marrakech-shared-group",
    nights: "Dades Valley, desert camp",
    driving: "6–7 h, 4–5 h, 9–10 h",
    bestFor: "A first Sahara trip with Ait Ben Haddou and Todra Gorge",
  },
  {
    route: "Marrakech to Merzouga and back",
    length: "4 days",
    href: "/tours/4-day-desert-tour-from-marrakech-shared",
    nights: "Dades Valley, desert camp, Ouarzazate",
    driving: "6–7 h, 4–5 h, 5–6 h, 4 h",
    bestFor: "The same trip with an easier way back",
  },
  {
    route: "Marrakech to Fes",
    length: "3 days",
    href: "/tours/3-days-desert-tour-from-marrakech-to-fes-shared",
    nights: "Dades Valley, desert camp",
    driving: "6–7 h, 4–5 h, 7–8 h",
    bestFor: "Continuing your trip in Fes",
  },
  {
    route: "Marrakech to Fes",
    length: "4 days",
    href: "/tours/marrakech-to-fes-desert-tour-4-days-shared",
    nights: "Dades Valley, Merzouga hotel, desert camp",
    driving: "6–7 h, 4–5 h, short drives, 7–8 h",
    bestFor: "Finishing in Fes with two nights in Merzouga",
  },
  {
    route: "Fes to Marrakech",
    length: "3 days",
    href: "/tours/3-day-sahara-desert-tour-morocco-shared-tour",
    nights: "Desert camp, Dades Valley",
    driving: "7–8 h, 4–5 h, 6–7 h",
    bestFor: "Starting in Fes and finishing in Marrakech",
  },
];

const EXTRAS = [
  "Lunches on the road",
  "Drinks",
  "Entrance tickets, if you want to go inside a monument",
  "Tips and personal things",
  "A luxury camp or an ATV, if you want one",
];

const GROUP_DAY = [
  {
    title: "7:30: pick-up",
    text: "You meet the group at the place we send you when we confirm your booking. After the last pick-up, the minibus leaves the city.",
  },
  {
    title: "On the road",
    text: "The driver stops for photos, coffee, toilets and lunch. The times are the same for everybody, so please be back at the minibus on time.",
  },
  {
    title: "Late afternoon in Merzouga",
    text: "Your suitcase stays in the minibus. You take a small bag and ride a camel over the dunes to see the sunset.",
  },
  {
    title: "Evening at the camp",
    text: "The group has dinner together, and then there is music by the fire. In the morning you can climb a dune for the sunrise.",
  },
];

const FAQS = [
  {
    question: "What is a shared group tour?",
    answer:
      "It is a tour you join with other travelers. You share the vehicle, the driver and the itinerary, and the price is per person. Departure times and stops are fixed for the whole group.",
  },
  {
    question: "Where do the shared tours start?",
    answer:
      "Most shared tours start in Marrakech. One 3-day desert tour starts in Fes and ends in Marrakech. Pick-up is at 7:30 in the morning. You receive the exact meeting point when your booking is confirmed.",
  },
  {
    question: "Which days do the shared tours leave?",
    answer: "Every day. Tell us your date and we confirm your place.",
  },
  {
    question: "How many people are in the group?",
    answer:
      `The maximum is ${SHARED_TOUR.maxPeople} people. Some days the group is smaller, depending on the bookings for your date.`,
  },
  {
    question: "Can children join a shared tour?",
    answer: `Yes, from ${SHARED_TOUR.minAge} years old. For younger children, choose a private tour.`,
  },
  {
    question: "What is included in a shared desert tour?",
    answer:
      "Shared air-conditioned transport, a professional driver, a camel trek in Merzouga, one night in a desert camp, and dinner and breakfast on the nights of the tour. The 3 and 4-day tours also include hotel nights on the way.",
  },
  {
    question: "Can I join a shared tour alone?",
    answer:
      "Yes. Shared tours suit solo travelers well, because you pay per person and meet other people on the road.",
  },
  {
    question: "Can a shared tour finish in Fes?",
    answer:
      "Yes. The 3-day and 4-day shared tours from Marrakech to Fes cross the desert and drop you in Fes, so you do not need to drive back to Marrakech.",
  },
  {
    question: "Can I bring my suitcase?",
    answer:
      "Yes. It stays in the minibus while you sleep in the desert. For the camp you need only a small bag with warm clothes and what you use at night.",
  },
  {
    question: "Can I have a luxury camp on a group tour?",
    answer:
      "Yes, when there is space. It costs extra, so please ask us before you book.",
  },
  {
    question: "Do I have to ride a camel?",
    answer:
      "No. A 4×4 car can take you to the camp. Tell us before the tour, so we can prepare it.",
  },
  {
    question: "Can I cancel a shared tour?",
    answer: `Yes. You get your deposit back if you cancel ${SHARED_TOUR.cancelDays} days before the tour or earlier.`,
  },
  {
    question: "Should I choose a shared or a private tour?",
    answer:
      "Choose a shared tour if you want a lower price and like to meet other travelers. Choose a private tour if you want your own vehicle, your own pace and the freedom to change the stops.",
  },
];

export const metadata: Metadata = {
  title: "Shared Group Tours in Morocco | Marrakech Group Tours",
  description: PAGE_DESCRIPTION,

  keywords: [
    "shared group tours Morocco",
    "shared tours Morocco",
    "shared group tours Marrakech",
    "shared tours from Marrakech",
    "Morocco group tours",
    "small group tours Morocco",
    "Marrakech group tours",
    "shared desert tours from Marrakech",
    "Morocco desert group tours",
    "group tours from Marrakech",
    "Morocco multi-day group tours",
  ],

  alternates: {
    canonical: "/shared-group-tours",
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
    url: "/shared-group-tours",
    siteName: "Marrakech Package",

    title: "Shared Group Tours in Morocco | Marrakech Group Tours",

    description:
      "Travel across Morocco on shared group tours from Marrakech and Fes with daily departures, comfortable transport and carefully planned itineraries.",

    images: [
      {
        url: "/images/shared.jpeg",
        alt: "Shared group tours in Morocco from Marrakech",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Shared Group Tours in Morocco | Marrakech Group Tours",

    description:
      "Explore shared group tours from Marrakech with desert journeys, cultural routes and daily departures across Morocco.",

    images: ["/images/shared.jpeg"],
  },
};

export default async function SharedGroupPage() {
  const tours = await getSharedTours();

  return (
    <section className="bg-background">
      <ListPageJsonLd
        path="/shared-group-tours"
        name="Shared Group Tours in Morocco"
        description={PAGE_DESCRIPTION}
        items={tours.map((tour) => ({
          name: tour.title,
          path: `/tours/${tour.slug}`,
        }))}
        faqs={FAQS}
      />
      <section className="bg-background py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Explore Morocco Together
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-heading sm:text-5xl lg:text-6xl">
              Shared Group Tours
              in Morocco
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              Our shared group tours go to the Sahara in 2, 3 or 4 days. They
              leave every day at 7:30 from Marrakech or Fes, with{" "}
              {SHARED_TOUR.maxPeople} people maximum. You pay only for your own
              place and sleep in a desert camp in Merzouga. Guests can join from{" "}
              {SHARED_TOUR.minAge} years old.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link prefetch={false}
                href="#shared-tours"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover"
              >
                View Tours
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>

              <Link prefetch={false}
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-heading transition hover:bg-muted"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="shared-tours" className=" py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mt-3 text-3xl font-bold text-heading sm:text-4xl">
              Popular Shared Group Tours
            </h2>

            <p className="mt-4 text-base leading-7 text-text-secondary">
              Join a daily departure from Marrakech or Fes and travel with
              other guests following the same route and itinerary.
            </p>
          </div>

          {tours.length > 0 ? (
            <>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {tours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>

              <div className="mt-10 text-center">
                <Link prefetch={false}
                  href="/destinations"
                  className="inline-flex items-center gap-2 rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  View Private Tours
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </>
          ) : (
            <div className="mt-12 rounded-2xl border border-border bg-card p-10 text-center">
              <p className="text-text-secondary">
                No shared group tours are available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
            Which Shared Tour Should You Choose?
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-7 text-text-secondary">
            All our shared tours go to the Merzouga dunes. The difference is how
            many days you have and where you want to finish.
          </p>

          <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
            <table className="block w-full text-left text-sm leading-6 md:table">
              <thead className="hidden bg-muted text-heading md:table-header-group">
                <tr>
                  <th className="px-5 py-4 font-semibold">Tour</th>
                  <th className="px-5 py-4 font-semibold">You sleep in</th>
                  <th className="px-5 py-4 font-semibold">
                    Driving each day, without stops
                  </th>
                  <th className="px-5 py-4 font-semibold">Good for</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {ROUTES.map((item) => (
                  <tr
                    key={item.href}
                    className="block border-t border-border p-5 first:border-t-0 md:table-row md:p-0 md:first:border-t"
                  >
                    <td className="block md:table-cell md:w-[27%] md:px-5 md:py-4 md:align-top">
                      <Link
                        href={item.href}
                        prefetch={false}
                        className="text-base font-semibold text-primary hover:text-primary-hover md:text-sm"
                      >
                        {item.length}: {item.route}
                      </Link>
                    </td>
                    <td className="mt-2 block text-text-secondary md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                      <span className="font-semibold text-heading md:hidden">
                        You sleep in:{" "}
                      </span>
                      {item.nights}
                    </td>
                    <td className="block text-text-secondary md:table-cell md:px-5 md:py-4 md:align-top">
                      <span className="font-semibold text-heading md:hidden">
                        Driving each day:{" "}
                      </span>
                      {item.driving.split(", ").map((hours, day) => (
                        <Fragment key={day}>
                          {day > 0 && ", "}
                          <span className="whitespace-nowrap">{hours}</span>
                        </Fragment>
                      ))}
                    </td>
                    <td className="block text-text-secondary md:table-cell md:px-5 md:py-4 md:align-top">
                      <span className="font-semibold text-heading md:hidden">
                        Good for:{" "}
                      </span>
                      {item.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-center text-3xl font-bold text-heading sm:text-4xl">
            What a Group Tour Is Like
          </h2>

          <ol className="mx-auto mt-8 max-w-3xl space-y-7 border-l-2 border-border pl-6">
            {GROUP_DAY.map((item) => (
              <li key={item.title}>
                <h3 className="text-xl font-bold text-heading">{item.title}</h3>
                <p className="mt-1 text-base leading-7 text-text-secondary">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-heading">
                What Is Included
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
                {INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-heading">
                What You Pay Extra
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
                {EXTRAS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-base leading-7 text-text-secondary">
            Each tour page shows the full day-by-day plan and exactly what is
            included. If you prefer your own vehicle and your own pace, see our{" "}
            <Link
              href="/destinations"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              private Morocco tours
            </Link>
            . Not sure which desert trip fits you? Read our guide to the{" "}
            <Link
              href="/blog/best-desert-tours-from-marrakech-which-one-should-you-choose"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              best desert tours from Marrakech
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mt-3 text-3xl font-bold text-heading sm:text-4xl">
              Why Choose Small Group Tours?
            </h2>

            <p className="mt-4 text-base leading-7 text-text-secondary">
              Shared tours combine structured itineraries, comfortable
              transportation and per-person pricing for travelers who prefer
              joining a group.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-xl border border-border bg-card p-4 text-center"
                >
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-gold-muted text-primary">
                    <Icon
                      aria-hidden="true"
                      className="size-6"
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-heading">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              How It Works
            </p>

            <h2 className="mt-3 text-3xl font-bold text-heading sm:text-4xl">
              Simple Steps to Your Adventure
            </h2>

            <p className="mt-4 text-base leading-7 text-text-secondary">
              From choosing your shared tour to meeting the group, the booking
              process stays simple and clear.
            </p>
          </div>

          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article key={step.number} className="relative text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-border bg-card text-primary">
                    <Icon
                      aria-hidden="true"
                      className="size-7"
                      strokeWidth={1.7}
                    />
                  </div>

                  <span className="absolute left-1/2 top-12 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {step.number}
                  </span>

                  <h3 className="mt-7 text-lg font-bold text-heading">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-[210px] text-sm leading-6 text-text-secondary">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FaqList title="Shared Group Tours: Questions and Answers" faqs={FAQS} />
      <WhatsAppBar tripTitle="a shared group tour" />
    </section>
  );
}
