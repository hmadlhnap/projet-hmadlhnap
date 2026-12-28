import { createWhatsAppUrl } from "@/lib/contact";
import { PRIVATE_TOUR, SHARED_TOUR } from "@/lib/tourFacts";

type BookingStepsProps = {
  title: string;
  message: string;
  kind: "tour" | "day-trip";
};

const CANCEL_TEXT = {
  tour: `You get the deposit back if you cancel ${PRIVATE_TOUR.cancelDays} days before or earlier. On busy dates it is ${PRIVATE_TOUR.cancelDaysBusy} days.`,
  "day-trip": `You get the deposit back if you cancel ${SHARED_TOUR.cancelDays} days before or earlier.`,
};

const getSteps = (kind: BookingStepsProps["kind"]) => [
  {
    title: "Write to us on WhatsApp",
    text: "Tell us your dates, how many people you are and what you want to see. We answer at any hour.",
  },
  {
    title: "Get your plan and your price",
    text:
      kind === "tour"
        ? "We send you the route day by day, the hotels and the total price for your group."
        : "We send you the times, what is included and the total price for your group.",
  },
  {
    title: "Confirm with a deposit",
    text: CANCEL_TEXT[kind],
  },
  {
    title: "Meet your driver",
    text: "Your driver comes to your hotel or riad, or to the nearest place a car can reach.",
  },
];

export default function BookingSteps({
  title,
  message,
  kind,
}: BookingStepsProps): React.JSX.Element {
  return (
    <div className="mt-14">
      <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
        {title}
      </h2>

      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {getSteps(kind).map((step, index) => (
          <li
            key={step.title}
            className="rounded-xl border border-border bg-card p-5"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-bold text-heading">
              {step.title}
            </h3>
            <p className="mt-1 text-sm leading-6 text-text-secondary">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 text-center">
        <a
          href={createWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-whatsapp px-7 py-3 text-base font-semibold text-footer transition hover:opacity-90"
        >
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
