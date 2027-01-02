import type { Metadata } from "next";
import Link from "next/link";
import BookingSteps from "@/components/ui/BookingSteps";
import CompareTable, { type CompareRow } from "@/components/ui/CompareTable";
import FaqList from "@/components/ui/FaqList";
import WhatsAppBar from "@/components/ui/WhatsAppBar";
import { PRIVATE_TOUR } from "@/lib/tourFacts";
import TourCard from "@/components/sections/tour/TourCard";
import { getToursByDepartureAndType } from "@/lib/tours";
import ContactSection from "@/components/sections/Home/ContactSection";
import {getActivitiesCards} from "@/data/activities";
import ListPageJsonLd from "@/components/seo/ListPageJsonLd";
import ActivityCard from "@/components/sections/activities/ActivityCard";

const TOUR_ROWS: CompareRow[] = [
  {
    label: "2 days: Zagora desert",
    href: "/tours/2-day-desert-tour-from-marrakech-to-zagora",
    cells: ["Marrakech", "6 to 7 h", "One night in the desert without two very long days"],
  },
  {
    label: "2 days: Merzouga dunes",
    href: "/tours/2-day-desert-tour-from-marrakech-to-merzouga",
    cells: ["Marrakech", "9 to 10 h", "The high dunes when you have only two days"],
  },
  {
    label: "3 days: Merzouga dunes",
    href: "/tours/3-day-sahara-desert-tour-from-marrakech-to-merzouga",
    cells: ["Marrakech", "9 to 10 h", "A first desert trip, with Ait Ben Haddou and Todra Gorge"],
  },
  {
    label: "4 days: Merzouga dunes",
    href: "/tours/4-day-desert-tour-from-marrakech",
    cells: ["Marrakech", "6 to 7 h", "Families and guests who want an easier way back"],
  },
  {
    label: "5 days: Merzouga dunes",
    href: "/tours/5-day-desert-tour-from-marrakech",
    cells: ["Marrakech", "6 to 7 h", "Two nights in Merzouga and an easy way back"],
  },
  {
    label: "3 days: desert and Fes",
    href: "/tours/3-days-desert-tour-from-marrakech-to-fes",
    cells: ["Fes", "7 to 8 h", "Going to Fes and seeing the desert on the way"],
  },
  {
    label: "4 days: desert and Fes",
    href: "/tours/marrakech-to-fes-desert-tour-4-days",
    cells: ["Fes", "7 to 8 h", "Two nights in Merzouga before Fes"],
  },
  {
    label: "5 days: desert and Fes",
    href: "/tours/5-days-tour-from-marrakech-to-fes",
    cells: ["Fes", "7 to 8 h", "Short first days, then two nights in Merzouga"],
  },
  {
    label: "6 days: Atlas, desert and Fes",
    href: "/tours/morocco-atlas-mountains-desert-merzouga-6-day-itinerary",
    cells: ["Fes", "7 to 8 h", "A luxury camp and a full day in Fes"],
  },
  {
    label: "7 days: desert adventure",
    href: "/tours/moroccan-desert-adventure-7-days",
    cells: ["Marrakech", "6 to 7 h", "A slow trip with a cooking class and sandboarding"],
  },
  {
    label: "10 days: desert and big cities",
    href: "/tours/10-days-in-morocco-tour-from-marrakech",
    cells: ["Marrakech", "7 to 8 h", "Seeing the south, Fes, Chefchaouen and Casablanca in one trip"],
  },
];

const FAQS = [
  {
    question: "Are your Marrakech tours private?",
    answer:
      "The tours on this page are private. The car and the driver are only for your group. If you want to pay less and travel with other people, look at our shared group tours.",
  },
  {
    question: "Which tour from Marrakech is best for the desert?",
    answer:
      "For most people it is the 3-day tour to Merzouga. With 2 days, Zagora is easier because it is closer, but the dunes there are small. With 4 days, the way back is not so long.",
  },
  {
    question: "Where do you pick us up?",
    answer:
      "At your hotel or riad in Marrakech, or at the nearest place a car can reach. Inside the Medina, many streets are too small for cars.",
  },
  {
    question: "What time do the tours start?",
    answer:
      "Usually at 8:00 in the morning, but you can choose your own time. For the 2-day tour to Merzouga we leave earlier.",
  },
  {
    question: "How many people can travel together?",
    answer: `Up to ${PRIVATE_TOUR.maxPeopleCar} people in a car, and 9 to ${PRIVATE_TOUR.maxPeopleMinibus} in a minibus. All ages can come.`,
  },
  {
    question: "What is included in a private tour from Marrakech?",
    answer:
      "The car, the driver and the fuel, the nights on the way, breakfast every day, the camel ride and the dinners in the desert and in the Dades Valley. Lunches, drinks and entrance tickets are extra.",
  },
  {
    question: "Can we finish the tour in Fes?",
    answer:
      "Yes. We have tours of 3, 4, 5 and 6 days that start in Marrakech and end in Fes, so you don't drive back.",
  },
  {
    question: "Can we change a tour?",
    answer:
      "Yes. You can add a night, choose a better hotel or camp, or change the stops. Tell us before you book, because the price can change.",
  },
];

export const metadata: Metadata = {
  title: "Marrakech Tours | Private Desert, City and Day Trips",

  description:
    "Marrakech tours with your own driver: desert trips of 2 to 10 days, city tours and day trips. Compare the days, the hours in the car and how to book.",

  keywords: [
    "Marrakech tours",
    "tours from Marrakech",
    "Marrakech desert tour",
    "private tours from Marrakech",
    "private sahara desert tour from marrakech",
    "Morocco tours from Marrakech",
    "Marrakech activities",
    "Sahara desert tours from Marrakech",
    "Atlas Mountains tours",
    "Agafay Desert",
    "agafay desert camp",
  ],

  alternates: {
    canonical: "/marrakech-tours",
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
    url: "/marrakech-tours",
    siteName: "Marrakech Package",
    title: "Marrakech Tours | Private Desert, City and Day Trips",
    description:
      "Explore private tours from Marrakech, Sahara desert journeys, Atlas Mountains escapes, Agafay Desert experiences and top activities in Marrakech.",
    images: [
      {
        url: "/images/desert.webp",
        width: 1200,
        height: 630,
        alt: "Private Marrakech tours and activities in Morocco",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Marrakech Tours | Private Desert, City and Day Trips",
    description:
      "Explore private tours from Marrakech, Sahara trips, Atlas Mountains, Agafay Desert and top Marrakech activities.",
    images: ["/images/desert.webp"],
  },
};


export default async function ToursPage(): Promise<React.JSX.Element> {
  const tours = await getToursByDepartureAndType("marrakech", "private");
  const activities = getActivitiesCards();


  return (
    <section
      aria-labelledby="tours-title"
      className="bg-background py-6 lg:py-8"
    >
      <ListPageJsonLd
        path="/marrakech-tours"
        name="Marrakech Tours"
        description="Private tours from Marrakech and activities in and around the city."
        faqs={FAQS}
        items={[
          ...tours.map((tour) => ({
            name: tour.title,
            path: `/tours/${tour.slug}`,
          })),
          ...activities.map((activity) => ({
            name: activity.title,
            path: `/activities/${activity.slug}`,
          })),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Private Morocco Tours
          </span>

          <h1
            id="tours-title"
            className="mt-2 text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl"
          >
            Marrakech Tours{" "}
            <span className="text-primary">with Your Own Driver</span>
          </h1>

          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Our Marrakech tours start at your hotel or riad. You can go to the
            Sahara for 2 days, cross the country in 10 days or stay near the
            city for a few hours. On every private tour, the car and the driver
            are only for your group.
          </p>
        </div>

        {/* Tours grid */}
        {tours.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-lg rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-sm">
            <h2 className="text-xl font-bold text-heading">
              Tours coming soon
            </h2>
            <p className="mt-2 text-text-secondary">
              We&apos;re preparing new Morocco tours. Please check back shortly.
            </p>
          </div>
        )}

        <div className="mx-auto max-w-5xl">
          <h2 className="mt-14 text-center text-3xl font-bold text-heading sm:text-4xl">
            Which Tour from Marrakech Is Right for You?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-7 text-text-secondary">
            Look first at the days you have, and then at the longest day in the
            car. The hours are without stops.
          </p>
          <CompareTable
            firstColumn="Tour"
            columns={["Ends in", "Longest day in the car", "Good for"]}
            rows={TOUR_ROWS}
          />

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-heading">
                What Is in the Price
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
                <li>Private car or minibus, driver and fuel</li>
                <li>Hotels and desert camp on the way</li>
                <li>Breakfast every day</li>
                <li>Dinners in the desert and in the Dades Valley</li>
                <li>Camel ride, and sandboarding in Merzouga</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-heading">
                What You Pay Extra
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
                <li>Lunches and drinks</li>
                <li>Dinners in the big cities</li>
                <li>Entrance tickets</li>
                <li>Tips and personal things</li>
              </ul>
            </div>
          </div>

          <p className="mt-8 text-base leading-7 text-text-secondary">
            Do you want a lower price? On our{" "}
            <Link
              href="/shared-group-tours"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              shared group tours
            </Link>{" "}
            you travel with other people and pay only for your own place. Do you
            start in another city? See all our{" "}
            <Link
              href="/destinations"
              prefetch={false}
              className="font-semibold text-primary hover:text-primary-hover"
            >
              private Morocco tours
            </Link>
            .
          </p>
        </div>

        {activities.length > 0 && (
          <div className="mt-14">
            <div className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Things to Do
              </span>

              <h2 className="mt-2 text-3xl font-bold leading-tight text-heading sm:text-4xl">
                Tours in the City{" "}
                <span className="text-primary">for a Few Hours</span>
              </h2>

              <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
                Are you staying in Marrakech? Walk in the Medina with a guide,
                fly in a balloon at sunrise or spend the evening in the Agafay
                Desert. For a full day outside the city, choose one of our{" "}
                <Link
                  href="/day-trips"
                  prefetch={false}
                  className="font-semibold text-primary hover:text-primary-hover"
                >
                  day trips from Marrakech
                </Link>
                .
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        )}

        <BookingSteps
          title="How to Book"
          kind="tour"
          message="Hello Marrakech Package, I would like to book a tour from Marrakech. My dates and number of people are: "
        />

        <FaqList title="Marrakech Tours: Questions and Answers" faqs={FAQS} />

        <ContactSection />
      </div>
      <WhatsAppBar tripTitle="a tour from Marrakech" />
    </section>
  );
}
