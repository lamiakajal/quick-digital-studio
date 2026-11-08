import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/site";

/** Web app manifest: lets the site be installed and improves the mobile browser UI. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} by ${siteConfig.author.name}`,
    short_name: "Quick.",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#008aff",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
