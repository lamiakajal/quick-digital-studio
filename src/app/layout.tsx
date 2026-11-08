import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Footer from "../components/sections/Footer";
import Navbar from "../components/sections/Navbar";
import BackToTop from "../components/ui/BackToTop";
import Preloader from "../components/ui/Preloader";
import RouteProgress from "../components/ui/RouteProgress";
import ScrollProgress from "../components/ui/ScrollProgress";
import { siteConfig } from "../lib/site";
import { themeInitScript } from "../lib/theme";

const title = `${siteConfig.name} | Digital Studio by ${siteConfig.author.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name} by ${siteConfig.author.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.website }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: `${siteConfig.name} by ${siteConfig.author.name}`,
    locale: "en_US",
    title,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - digital studio by ${siteConfig.author.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  // Optional: set GOOGLE_SITE_VERIFICATION to prove ownership in Google Search Console
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // The browser UI (address bar on phones) matches the system theme
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // suppressHydrationWarning: the theme script adds the "dark" class before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved (or system) theme before the first paint, so there is no flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/*
          The font is loaded by the visitor's browser instead of during `next build`,
          so a slow or blocked connection to Google can never break the build (CI).
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> */}
      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* Without JavaScript the scroll-reveal never runs and the preloader never closes */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.preloader{display:none!important}"}</style>
        </noscript>

        <Preloader />
        <ScrollProgress />
        <RouteProgress />

        {/* Lets keyboard users jump straight past the navigation */}
        <a
          href="#main"
          className="sr-only z-[3000] rounded-full bg-brand px-5 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>

        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
