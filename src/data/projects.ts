import type { Project } from "../types";

/** Sample case studies. Replace them with your real projects. */
export const projects: Project[] = [
  {
    id: "northwind",
    title: "Northwind Store",
    category: "web",
    summary: "A fast e-commerce storefront with live inventory and one-page checkout.",
    tags: ["Next.js", "Stripe", "MongoDB"],
    accent: "blue",
  },
  {
    id: "pulse",
    title: "Pulse Fitness",
    category: "app",
    summary: "A habit-tracking progressive web app with streaks, charts and reminders.",
    tags: ["PWA", "TypeScript", "Charts"],
    accent: "coral",
  },
  {
    id: "lumen",
    title: "Lumen Brand Kit",
    category: "brand",
    summary: "Logo, colour system and a reusable component library for a design agency.",
    tags: ["Branding", "Figma", "Tailwind"],
    accent: "amber",
  },
  {
    id: "atlas",
    title: "Atlas Travel Guide",
    category: "web",
    summary: "Content-rich travel magazine with maps, search and lightning-fast pages.",
    tags: ["SEO", "CMS", "Maps"],
    accent: "mint",
  },
  {
    id: "orbit",
    title: "Orbit Dashboard",
    category: "app",
    summary: "A real-time analytics dashboard with role-based access and exports.",
    tags: ["Dashboard", "API", "Auth"],
    accent: "violet",
  },
  {
    id: "bloom",
    title: "Bloom Café",
    category: "brand",
    summary: "Identity, menu design and an online ordering page for a neighbourhood café.",
    tags: ["Identity", "Print", "Web"],
    accent: "coral",
  },
];
