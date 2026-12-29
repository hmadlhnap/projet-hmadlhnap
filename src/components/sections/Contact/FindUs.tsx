import { MapPin } from "lucide-react";

/* The number is the Google Business Profile of Marrakech Package.
 * hl=fr: the English version of Google Maps still shows the old business name. */
const GOOGLE_PROFILE_ID = "6024314087332841402";
const MAP_LINK_URL = `https://maps.google.com/maps?cid=${GOOGLE_PROFILE_ID}&hl=fr`;
const MAP_EMBED_URL = `https://maps.google.com/maps?cid=${GOOGLE_PROFILE_ID}&hl=fr&z=15&output=embed`;

export default function FindUs(): React.JSX.Element {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 px-4 py-12 sm:px-6 lg:px-10 lg:py-16 items-center gap-0 lg:grid-cols-2">
        {/* Text side */}
        <div className="">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Find Us
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-heading sm:text-4xl">
            Based in Marrakech, Exploring All of Morocco
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
            We are based in Marrakech, but our tours cover every corner of
            Morocco—from the Sahara Desert to Chefchaouen, Fes, Casablanca,
            and beyond.
          </p>

          <a
            href={MAP_LINK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            See us on Google Maps
          </a>
        </div>

        {/* Map side */}
        <div className="mt-8 h-[300px] w-full lg:mt-0 lg:h-[380px]">
          <iframe
            src={MAP_EMBED_URL}
            title="Marrakech Package on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
