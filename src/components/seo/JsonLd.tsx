import { siteConfig } from "../../lib/site";
import type { Faq } from "../../types";

interface JsonLdProps {
  /** When provided, a FAQPage is added so Google can show the questions in search results. */
  faqs?: Faq[];
}

/**
 * Renders schema.org structured data (JSON-LD) so search engines can connect
 * this website with its author, Lamia Kajal.
 */
export default function JsonLd({ faqs }: JsonLdProps) {
  const { url, author, name, legalName, description } = siteConfig;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: author.name,
      url: author.website,
      sameAs: [author.github, author.website],
    },
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: `${name} by ${author.name}`,
      description,
      inLanguage: "en",
      publisher: { "@id": `${url}/#person` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${url}/#studio`,
      name: legalName,
      url,
      description,
      founder: { "@id": `${url}/#person` },
      areaServed: "Worldwide",
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url,
      name: `${name} - Digital studio by ${author.name}`,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": `${url}/#studio` },
      inLanguage: "en",
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  const data = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
