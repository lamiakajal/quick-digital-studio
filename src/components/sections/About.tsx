import { FaGithub, FaGlobe } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { siteConfig } from "../../lib/site";

const skills = ["Next.js", "TypeScript", "Node.js", "MongoDB", "UI design", "SEO", "Accessibility"];

/** "Meet the maker" section: introduces Lamia Kajal, the person behind the studio. */
export default function About() {
  return (
    <section id="about" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Monogram with orbiting rings */}
        <Reveal direction="left" className="flex justify-center">
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <div aria-hidden="true" className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-brand/40" />
            <div aria-hidden="true" className="animate-spin-reverse absolute inset-6 rounded-full border-2 border-dashed border-coral/40" />
            <span
              aria-hidden="true"
              className="animate-spin-slow absolute inset-0"
            >
              <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-lg shadow-brand/50" />
            </span>
            <span
              aria-hidden="true"
              className="animate-spin-reverse absolute inset-6"
            >
              <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-coral shadow-lg shadow-coral/50" />
            </span>
            <div className="animate-float relative flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-brand to-[#7a5cff] text-6xl font-bold text-white shadow-2xl shadow-brand/40 sm:h-52 sm:w-52 sm:text-7xl">
              LK
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" className="text-center lg:text-left">
          <SectionHeading
            eyebrow="Meet the maker"
            title={`Hi, I'm ${siteConfig.author.name}`}
            align="left"
            className="mb-6"
          />
          <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base lg:mx-0">
            I design and build fast, accessible, full-stack websites. From the first sketch to the database behind
            the contact form, I care about every detail, because small details are what make a website feel
            trustworthy.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base lg:mx-0">
            Quick. is my studio: a place where clean code, smooth animation and honest communication meet.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {skills.map((skill, index) => (
              <li
                key={skill}
                style={{ animationDelay: `${index * 0.2}s` }}
                className="animate-bob rounded-full bg-brand-light px-4 py-1.5 text-sm font-medium text-brand"
              >
                {skill}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href={siteConfig.author.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href={siteConfig.author.website}
              target="_blank"
              rel="noopener noreferrer author"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              <FaGlobe aria-hidden="true" /> lamiakajal.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
