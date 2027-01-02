import Image from "next/image";

import type { TourPhoto } from "@/data/tourPhotos";

type PhotoStripProps = { title: string; photos: TourPhoto[] };

/** Swipe from side to side on phones, one row on large screens. */
export default function PhotoStrip({
  title,
  photos,
}: PhotoStripProps): React.JSX.Element | null {
  if (photos.length === 0) {
    return null;
  }

  return (
    <section aria-label={title} className="bg-background pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-heading sm:text-3xl">{title}</h2>

        <ul
          tabIndex={0}
          aria-label={title}
          className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:overflow-visible"
        >
          {photos.map((photo) => (
            <li
              key={photo.src}
              className="w-[72vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-text-secondary">
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
