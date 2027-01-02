import { getToursGroupedByDeparture } from "@/lib/tours";
import Image from "next/image";
import TourCard from "@/components/sections/tour/TourCard";
import type { Metadata } from "next";
import Link from "next/link";
import BookingSteps from "@/components/ui/BookingSteps";
import CompareTable, { type CompareRow } from "@/components/ui/CompareTable";
import FaqList from "@/components/ui/FaqList";
import WhatsAppBar from "@/components/ui/WhatsAppBar";
import { PRIVATE_TOUR } from "@/lib/tourFacts";
import ListPageJsonLd from "@/components/seo/ListPageJsonLd";

const CITY_ROWS: CompareRow[] = [
  {
    label: "Marrakech",
    cells: ["2 to 10 days", "The desert first. You can return to Marrakech or finish in Fes."],
  },
  {
    label: "Fes",
    cells: ["2 to 4 days", "The desert from the north. You can return to Fes or finish in Marrakech."],
  },
  {
    label: "Casablanca",
    cells: ["5 to 14 days", "The big trips, because many flights land here: cities, mountains and the Sahara."],
  },
  {
    label: "Tangier",
    cells: ["4 to 12 days", "Arriving by boat from Spain, with Chefchaouen on the way."],
  },
];

const PRIVATE_OR_SHARED: CompareRow[] = [
  { label: "The car", cells: ["Only your group", "With other travelers"] },
  { label: "Start time", cells: ["You choose", "7:30 for everybody"] },
  { label: "Stops", cells: ["You decide with the driver", "The same for the whole group"] },
  { label: "Children", cells: ["All ages", "From 10 years"] },
  { label: "Length", cells: ["2 to 14 days", "2 to 4 days"] },
  { label: "Price", cells: ["Depends on your group, hotels and season", "Per person, usually lower"] },
];

const FAQS = [
  {
    question: "What does a private tour in Morocco mean?",
    answer:
      "You travel only with the people you booked with. You have your own car and driver from the first day to the last, and you don't share them with other guests.",
  },
  {
    question: "Is the driver also a guide?",
    answer:
      "Your driver takes you between the cities, helps you on the road and knows good places to stop. For a visit inside a medina or a monument, you need a local guide. Some of our long tours have city guides in the price, and for the others we can book one.",
  },
  {
    question: "Can you make a tour only for us?",
    answer:
      "Yes. Send us your dates, the cities where you arrive and leave, and what you like. We make a plan for you, and you can change it before you book.",
  },
  {
    question: "How big is the car?",
    answer: `A car takes up to ${PRIVATE_TOUR.maxPeopleCar} people and a minibus takes 9 to ${PRIVATE_TOUR.maxPeopleMinibus}. Tell us how many suitcases you have.`,
  },
  {
    question: "What time do we start each day?",
    answer:
      "Usually at 8:00, but you can choose. On days with a long drive, your driver tells you the best time to leave.",
  },
  {
    question: "Which meals are included?",
    answer:
      "Breakfast every day, and dinners in the desert and in the Dades Valley. In the cities you choose your own restaurant. Lunches and drinks are extra.",
  },
  {
    question: "Can we stay in a luxury camp or better hotels?",
    answer:
      "Yes. Tell us before you book what kind of hotels and camp you like. The price changes with your choice.",
  },
  {
    question: "Can we cancel a private tour?",
    answer: `Yes. You get your deposit back if you cancel ${PRIVATE_TOUR.cancelDays} days before the tour or earlier. On busy dates it is ${PRIVATE_TOUR.cancelDaysBusy} days.`,
  },
];

const LINK = "font-semibold text-primary hover:text-primary-hover";

export const metadata: Metadata = {
  title: "Private Morocco Tours with Your Own Driver and Car",

  description:
    "Private Morocco tours of 2 to 14 days from Marrakech, Fes, Casablanca or Tangier. Your own car and driver, your own times, and a plan you can change.",

  keywords: [
    "private Morocco tours",
    "Morocco private tours",
    "private tours Morocco",
    "private tours from Marrakech",
    "private tours from Fes",
    "private tours from Casablanca",
    "private tours from Tangier",
    "Morocco desert tours",
    "private sahara desert tour from marrakech",
    "Morocco multi-day tours",
    "Morocco private driver",
    "custom Morocco tours",
  ],

  alternates: {
    canonical: "/destinations",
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
    url: "/destinations",
    siteName: "Marrakech Package",
    title: "Private Morocco Tours with Your Own Driver and Car",
    description:"Explore private Morocco tours from Morocco's major departure cities, including Sahara desert journeys, cultural routes and multi-day experiences.",
    images: [
      {
        url: "/images/marrakech2.jpeg",
        alt: "Private Morocco tours and Sahara desert journeys",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Private Morocco Tours with Your Own Driver and Car",
    description:
      "Explore private Morocco tours from Marrakech, Fes, Casablanca and Tangier, including Sahara desert and multi-day journeys.",
    images: ["/images/marrakech2.jpeg"],
  },
};

export default async function ToursPage() {
  const groups = await getToursGroupedByDeparture();

  return (
    <section className="bg-background py-10">
      <ListPageJsonLd
        path="/destinations"
        name="Private Morocco Tours"
        description="Private Morocco tours departing from Marrakech, Fes, Casablanca and Tangier."
        faqs={FAQS}
        items={groups.flatMap((group) =>
          group.tours.map((tour) => ({
            name: tour.title,
            path: `/tours/${tour.slug}`,
          })),
        )}
      />
      <section className="bg-background">
        <div className="mx-auto grid min-h-[400px] max-w-6xl grid-cols-1 items-center gap-10 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.9fr)] lg:gap-16 lg:px-8 lg:py-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
              Marrakech Package Tours
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-heading sm:text-5xl">
              Private{" "}
              <span className="block text-primary">Morocco Tours</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              On our private Morocco tours, the car and the driver are only for
              your group. Choose a tour from Marrakech, Fes, Casablanca or
              Tangier, from 2 days to 2 weeks. You can change the route, the
              hotels and the stops with us.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:ml-auto">
            <div className="relative aspect-[4/4] overflow-hidden">
              <Image
                src="/images/marrakech2.jpeg"
                alt="Camel caravan crossing the Sahara Desert in Morocco"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
          Where Do You Want to Start?
        </h2>
        <CompareTable
          firstColumn="City"
          columns={["Length", "Good to know"]}
          rows={CITY_ROWS}
        />
      </div>

      <div className="mx-auto max-w-7xl mt-6 px-4 sm:px-6 lg:px-8">
        {groups.map((group) => (
          <div key={group.departure.id} className="mb-16">
            <div className="mx-auto mb-8 max-w-3xl text-center">
              <h2 className="mt-2 text-3xl font-bold leading-tight text-heading sm:text-4xl">
                Private Tours from{" "}
                <span className="text-primary">{group.departure.name}</span>
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-text-secondary sm:text-base">
                Explore private Morocco tours departing from{" "}
                {group.departure.name}, including desert journeys, cultural
                routes and multi-day experiences across Morocco.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {group.tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
          Your Private Driver in Morocco
        </h2>
        <div className="mx-auto mt-5 max-w-3xl space-y-4 text-base leading-7 text-text-secondary">
          <p>
            A private driver makes a big difference here. The roads over the
            Atlas have many bends, and the distances are long. You can look out
            of the window, sleep a little or ask to stop for a photo.
          </p>
          <p>
            The same driver stays with you during the tour. He takes you to the
            hotel or to the nearest place a car can reach, and he knows where to
            eat on the road. When you sleep in the desert, your suitcases stay in
            the car and you take only a small bag.
          </p>
        </div>

        <h2 className="mt-14 text-center text-3xl font-bold text-heading sm:text-4xl">
          Private or Shared Tour?
        </h2>
        <CompareTable
          firstColumn="What changes"
          columns={["Private tour", "Shared tour"]}
          rows={PRIVATE_OR_SHARED}
        />
        <p className="mt-6 text-base leading-7 text-text-secondary">
          If shared is better for you, see our{" "}
          <Link href="/shared-group-tours" prefetch={false} className={LINK}>
            shared group tours
          </Link>
          . If you stay in Marrakech and have only one day, look at our{" "}
          <Link href="/day-trips" prefetch={false} className={LINK}>
            private day trips
          </Link>
          .
        </p>

        <BookingSteps
          title="How to Book Your Private Tour"
          kind="tour"
          message="Hello Marrakech Package, I would like a private tour in Morocco. My dates, cities and number of people are: "
        />
      </div>

      <FaqList title="Private Morocco Tours: Questions and Answers" faqs={FAQS} />
      <WhatsAppBar tripTitle="a private Morocco tour" />
    </section>
  );
}
