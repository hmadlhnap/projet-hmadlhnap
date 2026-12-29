import {
  Camera,
  Car,
  Castle,
  Fish,
  Footprints,
  type LucideIcon,
  MapPin,
  Mountain,
  Ship,
  ShoppingBag,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

import { linesToArray } from "@/lib/daytrips";

interface HighlightsDayTripProps {
  title: string;
  highlights: string;
}

/** The first rule that matches the text decides the icon. */
const ICON_RULES: [RegExp, LucideIcon][] = [
  [/lunch|dinner|food|cuisine|seafood|fish for/i, UtensilsCrossed],
  [/private|car and driver|transport|drive /i, Car],
  [/boat ride/i, Ship],
  [/fishing|port\b/i, Fish],
  [/pickup|pick-up/i, MapPin],
  [/shop|souvenir|argan|market/i, ShoppingBag],
  [/photo|views? |viewpoint|monkey|macaque/i, Camera],
  [/waterfall|river|beach|falls/i, Waves],
  [/walk/i, Footprints],
  [/village|kasbah|old town|medina|mosque|haddou/i, Castle],
  [/mountain|atlas|pass\b/i, Mountain],
];

function getIcon(text: string): LucideIcon {
  return ICON_RULES.find(([rule]) => rule.test(text))?.[1] ?? Camera;
}

export default function HighlightsDayTrip({ title, highlights,}: HighlightsDayTripProps) {
  
  const highlightItems = linesToArray(highlights);

  if (highlightItems.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="day-trip-highlights"
      className="bg-background pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          id="day-trip-highlights"
          className="text-center text-3xl font-bold text-heading sm:text-4xl"
        >
          {title} <span className="text-primary">Highlights</span>
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {highlightItems.map((highlight, index) => {
            const Icon = getIcon(highlight);

            return (
              <article
                key={`${highlight}-${index}`}
                className="flex min-h-[160px] flex-col items-center justify-center rounded-xl border border-border bg-surface-soft px-4 py-6 text-center"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-gold-muted text-primary">
                  <Icon
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.8}
                  />
                </div>

                <p className="mt-4 text-sm font-semibold leading-6 text-heading">
                  {highlight}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
