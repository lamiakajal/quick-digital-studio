import type { Faq } from "../types";

export const faqs: Faq[] = [
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "A focused landing page usually takes one to two weeks. A full website with a backend, database and admin tools takes four to eight weeks, depending on scope and how quickly feedback arrives.",
  },
  {
    id: "stack",
    question: "Which technologies do you use?",
    answer:
      "Next.js and React with TypeScript on the front end, Node.js route handlers for the API, MongoDB for data and Tailwind CSS for styling. Everything is tested and deployed to Vercel or your own server.",
  },
  {
    id: "seo",
    question: "Will my website show up on Google?",
    answer:
      "Every site ships with technical SEO: fast pages, semantic HTML, metadata, a sitemap and structured data. Rankings also depend on content and links, so we give you a checklist for those too.",
  },
  {
    id: "mobile",
    question: "Does the website work on phones and tablets?",
    answer:
      "Yes. Every layout is designed mobile-first and tested on phones, tablets, laptops and large desktop screens. Animations adapt too and switch off for visitors who prefer reduced motion.",
  },
  {
    id: "ownership",
    question: "Do I own the code?",
    answer:
      "Absolutely. You receive the full source code in your own repository, plus documentation for running, deploying and extending it.",
  },
  {
    id: "support",
    question: "What happens after launch?",
    answer:
      "We monitor the site, fix bugs for free during the first 30 days and offer simple monthly plans for updates, backups and new features.",
  },
];
