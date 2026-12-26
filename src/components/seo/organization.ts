import { TRIPADVISOR, WHATSAPP_NUMBER } from "@/lib/contact";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://marrakechpackage.com";

/* One company description for every page, so search engines see one business. */
export const ORGANIZATION_NODE = {
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: "Marrakech Package",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logofooter.jpeg`,
  image: `${SITE_URL}/images/hero.jpeg`,
  telephone: `+${WHATSAPP_NUMBER}`,
  email: "info@marrakechpackage.com",
  sameAs: ["https://www.instagram.com/marrakech_package", TRIPADVISOR.url],
  areaServed: {
    "@type": "Country",
    name: "Morocco",
  },
};
