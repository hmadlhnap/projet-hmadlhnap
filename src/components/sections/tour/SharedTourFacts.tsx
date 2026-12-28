import Link from "next/link";
import {
  Baby,
  CalendarDays,
  Clock,
  RotateCcw,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { SHARED_TOUR } from "@/lib/sharedTours";

type Fact = { icon: LucideIcon; label: string; value: React.ReactNode };

export default function SharedTourFacts({
  departureCity,
}: {
  departureCity: string;
}): React.JSX.Element {
  const facts: Fact[] = [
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
          <Link
            prefetch={false}
            href="/cancellation-policy"
            className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
          >
            See the policy
          </Link>
        </>
      ),
    },
  ];

  return (
    <section aria-labelledby="shared-tour-facts" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
        <h2
          id="shared-tour-facts"
          className="text-2xl font-bold text-primary sm:text-3xl"
        >
          Shared Tour Facts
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
