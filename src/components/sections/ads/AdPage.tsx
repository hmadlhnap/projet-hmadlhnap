import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import TripAdvisorReviews from "@/components/sections/Home/TripAdvisorReviews";
import PhotoStrip from "@/components/sections/tour/PhotoStrip";
import TourCard from "@/components/sections/tour/TourCard";
import BookingSteps from "@/components/ui/BookingSteps";
import CompareTable, { type CompareRow } from "@/components/ui/CompareTable";
import FaqList from "@/components/ui/FaqList";
import ReviewBadge from "@/components/ui/ReviewBadge";
import WhatsAppBar from "@/components/ui/WhatsAppBar";
import type { TourPhoto } from "@/data/tourPhotos";
import { createWhatsAppUrl } from "@/lib/contact";
import { getToursBySlugs } from "@/lib/tours";

export type AdPageContent = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  label: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  points: string[];
  /** The start of the WhatsApp message. */
  message: string;
  /** What the client asks about in the button at the bottom of the phone. */
  askAbout: string;
  tourGroups: { id: string; title: string; text: string; slugs: string[] }[];
  photos: TourPhoto[];
  compare: {
    title: string;
    firstColumn: string;
    columns: string[];
    rows: CompareRow[];
  };
  included: string[];
  extra: string[];
  otherChoice: { before: string; label: string; href: string; after: string };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
};

/*
 * These pages are made for the ads. They stay out of Google's free results,
 * so they don't compete with the normal tour pages.
 */
export function createAdPageMetadata(content: AdPageContent): Metadata {
  return {
    title: content.seoTitle,
    description: content.seoDescription,
    alternates: { canonical: content.path },
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: content.path,
      siteName: "Marrakech Package",
      title: content.seoTitle,
      description: content.seoDescription,
      images: [{ url: content.image.src, alt: content.image.alt }],
    },
  };
}

function TextList({
  title,
  items,
}: {
  title: string;
  items: string[];
}): React.JSX.Element {
  return (
    <div>
      <h2 className="text-3xl font-bold text-heading">{title}</h2>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function AdPage({
  content,
}: {
  content: AdPageContent;
}): Promise<React.JSX.Element> {
  const groups = await Promise.all(
    content.tourGroups.map(async (group) => ({
      ...group,
      tours: await getToursBySlugs(group.slugs),
    })),
  );

  return (
    <>
      <section
        aria-labelledby="ad-page-title"
        className="relative overflow-hidden"
      >
        <Image
          src={content.image.src}
          alt={content.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-footer/85 via-footer/60 to-footer/20"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex rounded-md bg-primary px-2 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground">
            {content.label}
          </p>
          <h1
            id="ad-page-title"
            className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-footer-foreground lg:text-5xl"
          >
            {content.title}
          </h1>
          <ReviewBadge />
          <p className="mt-5 max-w-2xl text-base leading-7 text-footer-foreground sm:text-lg">
            {content.intro}
          </p>

          <ul className="mt-5 grid max-w-2xl gap-2 sm:grid-cols-2">
            {content.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-sm font-medium leading-6 text-footer-foreground"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0"
                  strokeWidth={2.4}
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={createWhatsAppUrl(content.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 font-semibold text-footer transition hover:opacity-90"
            >
              <FaWhatsapp aria-hidden="true" className="size-5" />
              Get My Price on WhatsApp
            </a>
            <a
              href={`#${content.tourGroups[0].id}`}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-card px-5 font-semibold text-heading transition hover:bg-muted"
            >
              See the Tours
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {groups.map((group) =>
          group.tours.length > 0 ? (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="scroll-mt-20 pt-12"
            >
              <h2
                id={`${group.id}-title`}
                className="text-3xl font-bold text-heading sm:text-4xl"
              >
                {group.title}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-text-secondary">
                {group.text}
              </p>
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.tours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            </section>
          ) : null,
        )}
      </div>

      <div className="pt-12">
        <PhotoStrip title="What You Will See" photos={content.photos} />
      </div>

      <TripAdvisorReviews />

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
          {content.compare.title}
        </h2>
        <CompareTable
          firstColumn={content.compare.firstColumn}
          columns={content.compare.columns}
          rows={content.compare.rows}
        />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <TextList title="What Is in the Price" items={content.included} />
          <TextList title="What You Pay Extra" items={content.extra} />
        </div>

        <p className="mt-8 text-base leading-7 text-text-secondary">
          {content.otherChoice.before}{" "}
          <Link
            href={content.otherChoice.href}
            prefetch={false}
            className="font-semibold text-primary hover:text-primary-hover"
          >
            {content.otherChoice.label}
          </Link>
          {content.otherChoice.after}
        </p>

        <BookingSteps
          title="How to Book"
          kind="tour"
          message={content.message}
        />
      </div>

      <FaqList title={content.faqTitle} faqs={content.faqs} />

      <WhatsAppBar tripTitle={content.askAbout} />
    </>
  );
}
