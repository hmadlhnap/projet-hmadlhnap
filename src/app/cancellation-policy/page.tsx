import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

import { createWhatsAppUrl } from "@/lib/contact";

const SITE_URL = "https://marrakechpackage.com";
const PAGE_URL = `${SITE_URL}/cancellation-policy`;
const TITLE = "Booking & Cancellation Policy | Marrakech Package";
const DESCRIPTION =
  "How to book a tour with Marrakech Package, how the deposit works, and when you get it back if you cancel a private tour, a shared tour or a day trip.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/cancellation-policy" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Marrakech Package",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/images/hero.jpeg", width: 1200, height: 630 }],
  },
};

const RULES = [
  {
    tour: "Private tours, normal dates",
    limit: "7 days or more before the tour",
  },
  {
    tour: "Private tours, busy dates",
    note: "1 March to 31 May, 1 to 31 October, 21 December to 4 January",
    limit: "15 days or more before the tour",
  },
  {
    tour: "Shared tours, day trips and activities",
    limit: "3 days or more before the tour",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Booking and Cancellation Policy",
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Booking and Cancellation Policy",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-heading sm:text-3xl">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-7 text-text-secondary">
        {children}
      </div>
    </section>
  );
}

export default function CancellationPolicyPage(): React.JSX.Element {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-4xl font-bold leading-tight text-heading sm:text-5xl">
            Booking and Cancellation Policy
          </h1>
          <p className="mt-4 text-base leading-7 text-text-secondary">
            Plans can change, and we want the rules to be clear before you pay
            anything. If something is not clear, ask us first.
          </p>

          <Block title="How to book">
            <p>
              Tell us which tour you like by WhatsApp, email or our{" "}
              <Link prefetch={false}
                href="/contact"
                className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
              >
                contact form
              </Link>
              . We agree on the dates, the route and the price with you.
            </p>
            <p>
              You then pay a small deposit. We tell you the amount and how to
              pay it before you confirm. Your place is booked when we have your
              deposit and you have our written confirmation.
            </p>
            <p>
              You pay the rest on or before the first day of your tour. We
              accept cash, bank transfers, major credit cards and PayPal.
            </p>
          </Block>

          <Block title="If you cancel">
            <p>You get your full deposit back when you tell us in time:</p>
            <dl className="overflow-hidden rounded-xl border border-border bg-card">
              {RULES.map((rule) => (
                <div
                  key={rule.tour}
                  className="grid gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-2 sm:gap-6"
                >
                  <dt className="font-semibold text-heading">
                    {rule.tour}
                    {rule.note && (
                      <span className="mt-1 block text-sm font-normal leading-6 text-text-secondary">
                        {rule.note}
                      </span>
                    )}
                  </dt>
                  <dd>{rule.limit}</dd>
                </div>
              ))}
            </dl>
            <p>
              If you prefer, we keep your deposit and you use it for another
              date.
            </p>
            <p>
              If you cancel later than this, or do not come on the day, the
              deposit is not returned.
            </p>
          </Block>

          <Block title="If we cancel">
            <p>
              You choose a new date for your tour, or we refund everything you
              paid us.
            </p>
          </Block>

          <Block title="How to cancel">
            <p>
              Send us a message by WhatsApp or email with your name and your
              tour date. The person who made the booking should write to us for
              the whole group. We count the days from the moment we receive your
              message until the first day of your original tour date.
            </p>
            <p>We return deposits the same way you paid, when possible.</p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a
                href={createWhatsAppUrl(
                  "Hello Marrakech Package, I have a question about my booking.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground transition hover:bg-primary-hover"
              >
                <MessageCircle aria-hidden="true" className="size-5" />
                +212 642 618 936
              </a>
              <a
                href="mailto:info@marrakechpackage.com"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-primary px-5 font-semibold text-primary transition hover:bg-gold-muted"
              >
                <Mail aria-hidden="true" className="size-5" />
                info@marrakechpackage.com
              </a>
            </div>
          </Block>

          <p className="mt-10 border-t border-border pt-4 text-sm text-text-muted">
            Last updated: 26 December 2026
          </p>
        </div>
      </article>
    </>
  );
}
