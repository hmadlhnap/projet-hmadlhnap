interface OverviewDayTripProps {
  overviewTitle: string;
  overviewContent: string;
  whyChoose: string;
}

export default function OverviewDayTrip({overviewTitle,overviewContent,whyChoose,}: OverviewDayTripProps) {

  return (
    <section
      aria-labelledby="day-trip-overview-title"
      className="bg-background"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-4 sm:px-6 sm:py-8">
       

        <article>
          <h2 id="day-trip-overview-title" className="text-3xl font-bold text-heading sm:text-4xl">
            {overviewTitle}
          </h2>

          <div
            className="
              mt-5 space-y-4
              text-base leading-8 text-text-secondary
              [&_h3]:mt-8
              [&_h3]:text-2xl
              [&_h3]:font-bold
              [&_h3]:leading-tight
              [&_h3]:text-heading
              [&_ul]:list-disc
              [&_ul]:space-y-2
              [&_ul]:pl-7
              [&_li::marker]:text-primary
              [&_table]:mt-6
              [&_table]:w-full
              [&_table]:border-collapse
              [&_table]:text-left
              [&_table]:text-sm
              [&_table]:leading-6
              [&_table]:text-text-secondary
              sm:[&_table]:text-base
              [&_th]:border-b-2
              [&_th]:border-border
              [&_th]:py-3
              [&_th]:pr-4
              [&_th]:align-bottom
              [&_th]:font-semibold
              [&_th]:text-heading
              [&_td]:border-b
              [&_td]:border-border
              [&_td]:py-3
              [&_td]:pr-4
              [&_td]:align-top
              [&_a]:font-semibold
              [&_a]:text-primary
              [&_a]:underline
              [&_a]:underline-offset-2
              [&_a:hover]:text-primary-hover
              [&_p]:mb-4
              [&_p:last-child]:mb-0
              [&_p]:pl-2
              [&_strong]:font-bold
              [&_strong]:text-heading
            "
            dangerouslySetInnerHTML={{
              __html: overviewContent,
            }}
          />
        </article>

        {/* Why choose */}
        <article>
          <div
            className="
              space-y-4
              text-base leading-8 text-text-secondary
              [&_h2]:mb-5
              [&_h2]:text-3xl
              [&_h2]:font-bold
              [&_h2]:leading-tight
              [&_h2]:text-heading
              sm:[&_h2]:text-4xl
              [&_p]:mb-4
              [&_p:last-child]:mb-0
              [&_p]:pl-2
              [&_strong]:font-bold
              [&_strong]:text-heading
            "
            dangerouslySetInnerHTML={{
              __html: whyChoose,
            }}
          />
        </article>
      </div>
    </section>
  );
}
