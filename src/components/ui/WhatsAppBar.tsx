import { FaWhatsapp } from "react-icons/fa";

import { createWhatsAppUrl } from "@/lib/contact";

type WhatsAppBarProps = {
  tripTitle: string;
  price?: number | string | null;
  priceGroupSize?: number;
};

/** Stays at the bottom of the screen on phones and tablets. */
export default function WhatsAppBar({
  tripTitle,
  price,
  priceGroupSize,
}: WhatsAppBarProps): React.JSX.Element {
  const hasPrice = price !== null && price !== undefined && price !== "";

  return (
    <div
      data-whatsapp-bar
      className="fixed inset-x-0 bottom-0 z-[90] flex items-center gap-4 border-t border-border bg-card px-4 py-3 lg:hidden"
    >
      {hasPrice && (
        <p className="shrink-0 leading-tight">
          <span className="block text-xs text-text-muted">
            {priceGroupSize ? `Per person, for ${priceGroupSize}` : "Per person"}
          </span>
          <span className="text-xl font-bold text-primary">€{price}</span>
        </p>
      )}

      <a
        href={createWhatsAppUrl(
          `Hello Marrakech Package, I am interested in: ${tripTitle}`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 font-semibold text-footer"
      >
        <FaWhatsapp aria-hidden="true" className="size-5" />
        Ask on WhatsApp
      </a>
    </div>
  );
}
