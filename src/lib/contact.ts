export const WHATSAPP_NUMBER = "212642618936";

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* Update these two numbers when the Tripadvisor page changes. */
export const TRIPADVISOR = {
  url: "https://www.tripadvisor.co.uk/Attraction_Review-g293734-d34329503-Reviews-Marrakech_Package-Marrakech_Marrakech_Safi.html",
  rating: "5.0",
  reviewCount: 13,
};
