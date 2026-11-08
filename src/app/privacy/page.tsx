import type { Metadata } from "next";
import ButtonLink from "../../components/ui/ButtonLink";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal data.`,
  alternates: { canonical: "/privacy" },
};

interface PolicySection {
  title: string;
  body: string[];
}

const sections: PolicySection[] = [
  {
    title: "What we collect",
    body: [
      "Contact form: your name, email address, subject, message and, optionally, your budget range. We also store your browser's user agent string to help us detect spam.",
      "Newsletter: only your email address.",
      "This website does not use advertising or tracking cookies.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your details only to reply to your message and to send the newsletter you asked for. We never sell your data or share it with advertisers.",
    ],
  },
  {
    title: "Where it is stored",
    body: [
      "Messages and subscriber addresses are stored in a database hosted by our infrastructure provider. Access is limited to the site owner and protected by a secret key.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "Contact messages are kept for as long as needed to handle your request, and newsletter addresses until you unsubscribe or ask us to delete them.",
    ],
  },
  {
    title: "Your rights",
    body: [
      `You can ask to see, correct or delete your personal data at any time by writing to ${siteConfig.email}. We will answer within 30 days.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-gradient-to-b from-brand-light/50 to-surface pb-20 pt-32 sm:pt-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-ink sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink-soft">Last updated: November 8, 2026</p>
        <p className="mt-6 text-base leading-relaxed text-ink-soft">
          {siteConfig.legalName}, run by {siteConfig.author.name}, respects your privacy. This page explains in plain
          language what happens to the information you share with us.
        </p>

        <div className="mt-10 space-y-6">
          {sections.map((section) => (
            <article key={section.title} className="rounded-3xl border border-ink/10 bg-card p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
