/*
 * Counting for the ads.
 *
 * Put the Google Ads or Google Analytics number in GOOGLE_TAG_IDS and the
 * conversion codes below. While the list is empty, the website loads nothing
 * from Google and shows no cookie question.
 */
export const GOOGLE_TAG_IDS: string[] = [];

export type ContactEvent = "whatsapp" | "form" | "phone" | "email";

/** Google Ads conversion codes, for example "AW-123456789/AbCdEf". */
const CONVERSIONS: Partial<Record<ContactEvent, string>> = {};

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function trackContact(event: ContactEvent): void {
  if (!window.gtag) {
    return;
  }

  window.gtag("event", `contact_${event}`, { page_path: window.location.pathname });

  const sendTo = CONVERSIONS[event];

  if (sendTo) {
    window.gtag("event", "conversion", { send_to: sendTo });
  }
}

/* The ad that brought this visitor. It is kept only while the page is open. */
let adName = "";

export function readAdName(search: string): void {
  const parameters = new URLSearchParams(search);
  const name = parameters.get("ad")?.toLowerCase() ?? "";

  if (/^[a-z0-9-]{1,24}$/.test(name)) {
    adName = name;
  } else if (
    !adName &&
    ["gclid", "gbraid", "wbraid"].some((key) => parameters.has(key))
  ) {
    adName = "google";
  }
}

/** Adds "Ref: ..." to a WhatsApp link when the visitor came from an ad. */
export function addAdName(whatsappUrl: string): string {
  if (!adName) {
    return whatsappUrl;
  }

  const url = new URL(whatsappUrl);
  const text = url.searchParams.get("text") ?? "Hello Marrakech Package";
  const reference = `Ref: ${adName}`;

  if (text.includes(reference)) {
    return whatsappUrl;
  }

  return `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text}\n\n${reference}`)}`;
}

/** For the forms that open WhatsApp with a ready message. */
export function openWhatsApp(whatsappUrl: string): void {
  trackContact("whatsapp");
  window.open(addAdName(whatsappUrl), "_blank", "noopener,noreferrer");
}
