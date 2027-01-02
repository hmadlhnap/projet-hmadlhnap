import { FaTripadvisor } from "react-icons/fa";

import { TRIPADVISOR } from "@/lib/contact";

/** Small line for the top photo of a page. */
export default function ReviewBadge(): React.JSX.Element {
  return (
    <a
      href={TRIPADVISOR.url}
      target="_blank"
      rel="noopener noreferrer"
      data-review-badge
      className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-sm font-semibold text-heading"
    >
      <FaTripadvisor aria-hidden="true" className="size-5" />
      {TRIPADVISOR.rating} on Tripadvisor, {TRIPADVISOR.reviewCount} reviews
    </a>
  );
}
