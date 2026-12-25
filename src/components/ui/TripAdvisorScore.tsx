import { FaTripadvisor } from "react-icons/fa";

import { TRIPADVISOR } from "@/lib/contact";

export default function TripAdvisorScore(): React.JSX.Element {
  return (
    <a
      href={TRIPADVISOR.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mb-4 flex items-center gap-3 rounded-[8px] border border-border bg-card p-4 transition hover:border-primary"
    >
      <FaTripadvisor
        aria-hidden="true"
        className="size-8 shrink-0 text-heading"
      />

      <span className="leading-tight">
        <span className="block font-bold text-heading">
          {TRIPADVISOR.rating} out of 5 on Tripadvisor
        </span>
        <span className="text-sm text-text-secondary">
          Read our {TRIPADVISOR.reviewCount} reviews
        </span>
      </span>
    </a>
  );
}
