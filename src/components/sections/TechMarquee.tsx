import Marquee from "../ui/Marquee";
import Reveal from "../ui/Reveal";
import { techStack } from "../../data/marquee";

/** "Built with" strip: an endless marquee of the tools used on every project. */
export default function TechMarquee() {
  return (
    <section aria-label="Technologies we use" className="border-y border-ink/5 bg-surface py-10">
      <Reveal>
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-ink-soft">
          Built with modern tools you can trust
        </p>
        <Marquee items={techStack} />
      </Reveal>
    </section>
  );
}
