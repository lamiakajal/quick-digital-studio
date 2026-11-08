import Link from "next/link";
import { FaGithub, FaGlobe, FaEnvelope, FaHeart } from "react-icons/fa";
import Logo from "../ui/Logo";
import NewsletterForm from "../ui/NewsletterForm";
import { navLinks, siteConfig } from "../../lib/site";

const companyLinks = [
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy policy", href: "/privacy" },
];

const socialLinks = [
  { id: "github", label: "GitHub", href: siteConfig.author.github, Icon: FaGithub },
  { id: "website", label: "lamiakajal.com", href: siteConfig.author.website, Icon: FaGlobe },
  { id: "email", label: "Email", href: `mailto:${siteConfig.email}`, Icon: FaEnvelope },
];

/** Page footer: animated waves, brand, link columns, newsletter and legal line. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 bg-night text-white">
      {/* Animated waves sitting on top of the footer */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -translate-y-[99%] overflow-hidden leading-none">
        <svg className="wave-track block h-16 sm:h-24" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path
            d="M0 60 C 240 120 480 0 720 60 C 960 120 1200 0 1440 60 C 1680 120 1920 0 2160 60 C 2400 120 2640 0 2880 60 L2880 120 L0 120 Z"
            className="fill-night"
            fillOpacity="0.55"
          />
        </svg>
        <svg className="wave-track absolute inset-x-0 bottom-0 block h-12 sm:h-16" viewBox="0 0 2880 120" preserveAspectRatio="none" style={{ animationDuration: "26s" }}>
          <path
            d="M0 80 C 300 20 540 120 720 70 C 900 20 1200 110 1440 80 C 1740 20 1980 120 2160 70 C 2340 20 2640 110 2880 80 L2880 120 L0 120 Z"
            className="fill-night"
          />
        </svg>
      </div>

      {/* Floating bubbles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(8).keys()].map((n) => (
          <span
            key={n}
            style={{
              left: `${(n * 13 + 6) % 100}%`,
              top: `${(n * 29 + 12) % 90}%`,
              animationDelay: `${n * -1.3}s`,
              animationDuration: `${6 + (n % 4)}s`,
            }}
            className="animate-float absolute h-2 w-2 rounded-full bg-brand/30"
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo onDark className="h-9" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {siteConfig.legalName} builds fast, accessible and beautifully animated websites with a real backend.
              Designed and developed by {siteConfig.author.name}.
            </p>
            <ul className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ id, label, href, Icon }, index) => (
                <li key={id}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand"
                  >
                    <Icon aria-hidden="true" className="animate-bob h-4 w-4" style={{ animationDelay: `${index * 0.3}s` }} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Explore</h2>
              <ul className="mt-5 space-y-3">
                {navLinks.slice(1, 6).map((item) => (
                  <li key={item.id}>
                    <Link href={item.href} className="text-sm text-white/65 transition-colors hover:text-brand">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Company</h2>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/65 transition-colors hover:text-brand">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Stay in the loop</h2>
            <p className="mb-5 mt-5 text-sm leading-relaxed text-white/65">
              Occasional tips on web design, performance and SEO. No spam, unsubscribe any time.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Made with <FaHeart aria-hidden="true" className="animate-bob h-3 w-3 text-coral" /> by{" "}
            <a
              href={siteConfig.author.website}
              target="_blank"
              rel="author noopener noreferrer"
              className="font-semibold text-white transition-colors hover:text-brand"
            >
              {siteConfig.author.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
