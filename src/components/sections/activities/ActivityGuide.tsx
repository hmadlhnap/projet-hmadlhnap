import Link from "next/link";

import type { ActivityGuideSection } from "@/data/activities";

type ActivityGuideProps = { sections: ActivityGuideSection[] };

export default function ActivityGuide({
  sections,
}: ActivityGuideProps): React.JSX.Element {
  return (
    <section className="bg-background py-6 lg:py-8">
      <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="text-3xl font-bold leading-tight text-heading sm:text-4xl">
              {section.title}
            </h2>

            {section.intro && (
              <p className="mt-4 text-base leading-7 text-text-secondary">
                {section.intro}
              </p>
            )}

            {section.items && (
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-xl border border-border bg-card p-4 text-base leading-7 text-text-secondary"
                  >
                    <strong className="text-heading">{item.name}:</strong>{" "}
                    {item.text}
                  </li>
                ))}
              </ul>
            )}

            {section.links && (
              <ul className="mt-4 list-disc space-y-2 pl-6">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="font-semibold text-primary hover:text-primary-hover"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
