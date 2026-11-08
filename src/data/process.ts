import type { ProcessStep } from "../types";

export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    description: "We learn about your goals, your audience and your competition before a single pixel is drawn.",
    icon: "compass",
  },
  {
    id: "design",
    title: "Design",
    description: "Wireframes and clickable prototypes show exactly how the site will look and feel.",
    icon: "palette",
  },
  {
    id: "develop",
    title: "Develop",
    description: "Clean, typed and tested code with a real backend, database and API behind every page.",
    icon: "code",
  },
  {
    id: "deliver",
    title: "Deliver",
    description: "Launch, monitor and improve. You get the code, the docs and ongoing support.",
    icon: "rocket",
  },
];
