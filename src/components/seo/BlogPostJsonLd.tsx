import { getBlogImage } from "@/data/blogImages";
import { WordPressPost, getPostSeoDescription, htmlToText } from "@/lib/blogs";

export default function BlogPostJsonLd({post,siteUrl,}: {post: WordPressPost;siteUrl: string;}): React.JSX.Element {
  const dateModified = post.modified >= post.date ? post.modified : post.date;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteUrl}/blog/${post.slug}/#article`,
    headline: htmlToText(post.title.rendered).slice(0, 110),
    description: getPostSeoDescription(post),
    image: new URL(getBlogImage(post), siteUrl).toString(),
    datePublished: post.date,
    dateModified,
    url: `${siteUrl}/blog/${post.slug}`,
    inLanguage: "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
    author: {
      "@type": "Person",
      name: "Ahmed",
      jobTitle: "Founder of Marrakech Package",
      url: `${siteUrl}/about`,
    },
    publisher: {
      "@type": "TravelAgency",
      "@id": `${siteUrl}/#organization`,
      name: "Marrakech Package",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logofooter.jpeg`,
      },
    },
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
