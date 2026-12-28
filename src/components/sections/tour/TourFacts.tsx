import Link from "next/link";
import {
  Baby,
  CalendarDays,
  CarFront,
  Clock,
  RotateCcw,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { getPrivatePickup, PRIVATE_TOUR, SHARED_TOUR } from "@/lib/tourFacts";

type Fact = { icon: LucideIcon; label: string; value: React.ReactNode };

type TourFactsProps = {
  slug: string;
  departureCity: string;
  isShared: boolean;
};

const POLICY_LINK = (
  <Link
    prefetch={false}
    href="/cancellation-policy"
    className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
  >
    See the policy
  </Link>
);

function getSharedFacts(departureCity: string): Fact[] {
  return [
    {
      icon: UsersRound,
      label: "Group size",
      value: `Maximum ${SHARED_TOUR.maxPeople} people`,
    },
    { icon: CalendarDays, label: "Departures", value: "Every day" },
    {
      icon: Clock,
      label: "Pick-up",
      value: `${SHARED_TOUR.pickupTime}, in ${departureCity}`,
    },
    {
      icon: Baby,
      label: "Children",
      value: `From ${SHARED_TOUR.minAge} years old`,
    },
    {
      icon: RotateCcw,
      label: "Cancellation",
      value: (
        <>
          Full deposit back up to {SHARED_TOUR.cancelDays} days before the tour.{" "}
          {POLICY_LINK}
        </>
      ),
    },
  ];
}

function getPrivateFacts(slug: string): Fact[] {
  return [
    {
      icon: UsersRound,
      label: "Group",
      value: "Private, only you and your group",
    },
    {
      icon: CarFront,
      label: "Vehicle",
      value: `Private car for up to ${PRIVATE_TOUR.maxPeopleCar} people, minibus for ${PRIVATE_TOUR.maxPeopleCar + 1} to ${PRIVATE_TOUR.maxPeopleMinibus}`,
    },
    { icon: Clock, label: "Pick-up", value: getPrivatePickup(slug) },
    {
      icon: Baby,
      label: "Children",
      value: "All ages. Tell us their ages, so we prepare the right seats.",
    },
    {
      icon: RotateCcw,
      label: "Cancellation",
      value: (
        <>
          Full deposit back up to {PRIVATE_TOUR.cancelDays} days before the
          tour, or {PRIVATE_TOUR.cancelDaysBusy} days on busy dates.{" "}
          {POLICY_LINK}
        </>
      ),
    },
  ];
}

export default function TourFacts({
  slug,
  departureCity,
  isShared,
}: TourFactsProps): React.JSX.Element {
  const facts = isShared
    ? getSharedFacts(departureCity)
    : getPrivateFacts(slug);

  return (
    <section aria-labelledby="tour-facts" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
        <h2
          id="tour-facts"
          className="text-2xl font-bold text-primary sm:text-3xl"
        >
          {isShared ? "Shared Tour Facts" : "Private Tour Facts"}
        </h2>

        <dl className="mt-5 grid gap-x-6 rounded-xl border border-border bg-card px-5 sm:grid-cols-2">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 py-4">
              <Icon
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-primary"
              />
              <div>
                <dt className="font-semibold text-heading">{label}</dt>
                <dd className="mt-0.5 text-base leading-7 text-text-secondary">
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
