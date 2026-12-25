type FaqListProps = {
  title: string;
  faqs: { question: string; answer: string }[];
};

export default function FaqList({
  title,
  faqs,
}: FaqListProps): React.JSX.Element {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-heading sm:text-4xl">
          {title}
        </h2>

        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-xl border border-border bg-card px-6 py-4"
            >
              <summary className="cursor-pointer text-base font-semibold text-heading sm:text-lg">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
