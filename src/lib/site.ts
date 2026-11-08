import type { NavLink } from "../types";

/** Central site configuration: one place for names, URLs and SEO text. */

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  url: string;
  email: string;
  description: string;
  keywords: string[];
  author: {
    name: string;
    github: string;
    website: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Quick.",
  legalName: "Quick Digital Studio",
  tagline: "Amplify your online business",
  // No trailing slash, so paths can be appended safely
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lamiakajal.com").replace(/\/+$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@lamiakajal.com",
  description:
    "Quick. is a digital studio by Lamia Kajal: fast, accessible and beautifully animated full-stack websites built with Next.js, TypeScript and MongoDB.",
  keywords: [
    "Lamia Kajal",
    "Lamia Kajal web developer",
    "Lamia Kajal portfolio",
    "Lamia Kajal Next.js",
    "lamiakajal.com",
    "Quick digital studio",
    "full-stack website",
    "Next.js TypeScript website",
    "responsive web design",
  ],
  author: {
    name: "Lamia Kajal",
    github: "https://github.com/lamiakajal",
    website: "https://lamiakajal.com",
  },
};

/** Navigation shared by the navbar and the footer. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Features", href: "/#features", id: "features" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Reviews", href: "/#reviews", id: "reviews" },
  { label: "FAQ", href: "/#faq", id: "faq" },
  { label: "Contact", href: "/#contact", id: "contact" },
];
