import {
  BedDouble,
  Camera,
  Car,
  Castle,
  Fish,
  Footprints,
  Landmark,
  type LucideIcon,
  MapPin,
  Mountain,
  Ship,
  ShoppingBag,
  Sunrise,
  Tent,
  Trees,
  UsersRound,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

import { linesToArray } from "@/lib/daytrips";

interface HighlightsDayTripProps {
  title: string;
  highlights: string;
}

/** Rules are read from top to bottom. An icon is used only once per page if possible. */
const ICON_RULES: [RegExp, LucideIcon][] = [
  [/lunch|dinner|food|cuisine|seafood|fish for|cooking/i, UtensilsCrossed],
  [/camel|camp\b|dune|sahara|desert|merzouga|erg chebbi|sandboard/i, Tent],
  [/private|car and driver|transport|vehicle|4×4|4x4/i, Car],
  [/boat ride/i, Ship],
  [/fishing|port\b/i, Fish],
  [/pickup|pick-up/i, MapPin],
  [/shop|souvenir|argan|market|souk/i, ShoppingBag],
  [/guide/i, UsersRound],
  [/sunrise|sunset/i, Sunrise],
  [/waterfall|river|beach|falls|coast|sea\b/i, Waves],
  [/mosque|ruins|roman|imperial|historic|medina|palace|capital|old city/i, Landmark],
  [/village|kasbah|old town|haddou|blue|chefchaouen/i, Castle],
  [/gorge|walk/i, Footprints],
  [/forest|cedar|palm|oasis|ziz/i, Trees],
  [/mountain|atlas|pass\b/i, Mountain],
  [/photo|views? |viewpoint|monkey|macaque/i, Camera],
  [/night|hotel|riad/i, BedDouble],
  [/drive|travel|road|route|start/i, Car],
];

const FALLBACK_ICONS: LucideIcon[] = [
  MapPin,
  Camera,
  Landmark,
  Mountain,
  Trees,
  UsersRound,
  Castle,
];

function pickIcons(texts: string[]): LucideIcon[] {
  const used = new Set<LucideIcon>();

  return texts.map((text) => {
    const matches = ICON_RULES.filter(([rule]) => rule.test(text)).map(
      ([, icon]) => icon,
    );
    const icon =
      matches.find((candidate) => !used.has(candidate)) ??
      matches[0] ??
      FALLBACK_ICONS.find((candidate) => !used.has(candidate)) ??
      Camera;

    used.add(icon);
    return icon;
  });
}

export default function HighlightsDayTrip({ title, highlights,}: HighlightsDayTripProps) {
  
  const highlightItems = linesToArray(highlights);

  if (highlightItems.length === 0) {
    return null;
  }

  const highlightIcons = pickIcons(highlightItems);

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
            const Icon = highlightIcons[index];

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
