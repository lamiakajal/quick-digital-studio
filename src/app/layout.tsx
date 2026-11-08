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

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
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
