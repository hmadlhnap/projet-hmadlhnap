
interface OverviewTourProps {
  overviewTitle: string;
  overviewContent: string;
}

export default function OverviewTour({
  overviewTitle,
  overviewContent,
}: OverviewTourProps) {
  return (
    <section
      aria-labelledby="tour-overview"
      className="bg-background py- sm:py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center">
          {/* Content */}
          <div>
            <h2
              id="tour-overview"
              className="text-3xl font-bold leading-tight text-heading sm:text-4xl"
            >
              {overviewTitle}
            </h2>

            <div
              className="
                mt-6
                space-y-4
                text-base
                leading-8
                text-text-secondary

                [&_p]:mb-4
                [&_p:last-child]:mb-0
                [&_strong]:font-semibold
                [&_strong]:text-text-main

                [&_a]:font-semibold
                [&_a]:text-primary
                [&_a]:underline
                [&_a]:underline-offset-2
                [&_a:hover]:text-primary-hover
              "
              dangerouslySetInnerHTML={{
                __html: overviewContent,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
