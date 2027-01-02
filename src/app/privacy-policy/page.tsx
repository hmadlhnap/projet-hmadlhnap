import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";

import { createWhatsAppUrl } from "@/lib/contact";
import { GOOGLE_TAG_IDS } from "@/lib/tracking";

const SITE_URL = "https://marrakechpackage.com";
const PAGE_URL = `${SITE_URL}/privacy-policy`;
const TITLE = "Privacy Policy | Marrakech Package";
const DESCRIPTION =
  "Which personal details Marrakech Package asks for in its contact form and on WhatsApp, how we use them, and how to ask us to delete them.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Privacy Policy",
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
          name: "Privacy Policy",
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

export default function PrivacyPolicyPage(): React.JSX.Element {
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
            Privacy Policy
          </h1>
          <p className="mt-4 text-base leading-7 text-text-secondary">
            This page explains which personal details you give us on
            marrakechpackage.com, and what we do with them.
          </p>

          <Block title="What you send us">
            <p>
              <strong className="text-heading">Contact form:</strong> your name, your
              email address, your message and, if you want, your WhatsApp number. The
              form sends them to us by email.
            </p>
            <p>
              <strong className="text-heading">WhatsApp forms:</strong> your tour, your
              travel date, the number of people and, on some forms, your name and
              message. The form opens WhatsApp with this text. We only receive it when
              you press send in WhatsApp.
            </p>
            <p>
              Please do not send passport or bank card details in these forms.
            </p>
          </Block>

          <Block title="How we use your details">
            <p>
              We use them to answer you, to prepare your price and to organise your
              tour. When you book, we share only what is needed with the people who
              take part in your tour, for example your driver, guide, hotel or desert
              camp.
            </p>
            <p>
              We do not sell your details.
            </p>
          </Block>

          <Block title="Cookies and other services">
            {GOOGLE_TAG_IDS.length > 0 ? (
              <p>
                When you say yes to our cookie question, Google uses cookies to
                count visits and to show us which of our ads bring visitors. When
                you say no, we do not load them.
              </p>
            ) : (
              <p>
                We do not use advertising or visitor-tracking cookies on this
                website.
              </p>
            )}
            <p>
              When you come from one of our ads, your WhatsApp message can have a
              short line like &ldquo;Ref: desert&rdquo;. It tells us which ad you
              saw. You can delete this line before you send the message.
            </p>
            <p>
              Some pages show a Google map. When a map loads, Google can receive your
              IP address and can use its own cookies. When you write to us on WhatsApp
              or open our Instagram or Tripadvisor page, the privacy rules of those
              companies apply.
            </p>
            <p>
              To run the website and stop spam, our server uses technical information
              such as your IP address.
            </p>
          </Block>

          <Block title="See, correct or delete your details">
            <p>
              You can ask us at any time which details we have about you, and ask us to
              correct or delete them. We may need to keep some booking and payment
              records when the law asks for it.
            </p>
            <p>
              Write to us by WhatsApp or email:
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a
                href={createWhatsAppUrl(
                  "Hello Marrakech Package, I have a question about my personal details.",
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
            Last updated: 2 January 2027
          </p>
        </div>
      </article>
    </>
  );
}
