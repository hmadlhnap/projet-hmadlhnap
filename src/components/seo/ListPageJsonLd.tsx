type ListItem = { name: string; path: string };
type Faq = { question: string; answer: string };

type ListPageJsonLdProps = {
  path: string;
  name: string;
  description: string;
  items: ListItem[];
  faqs?: Faq[];
};

const SITE_URL = "https://marrakechpackage.com";

export default function ListPageJsonLd({
  path,
  name,
  description,
  items,
  faqs = [],
}: ListPageJsonLdProps): React.JSX.Element {
  const pageUrl = `${SITE_URL}${path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        ...(items.length > 0
          ? { mainEntity: { "@id": `${pageUrl}#list` } }
          : {}),
      },
      ...(items.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${pageUrl}#list`,
              numberOfItems: items.length,
              itemListElement: items.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                url: `${SITE_URL}${item.path}`,
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name, item: pageUrl },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
