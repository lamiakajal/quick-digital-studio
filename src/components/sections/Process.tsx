import type { CSSProperties, ReactElement } from "react";
import { FaCode, FaCompass, FaPalette, FaRocket } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { processSteps } from "../../data/process";
import type { StepIcon } from "../../types";

const icons: Record<StepIcon, ReactElement> = {
  compass: <FaCompass aria-hidden="true" className="h-7 w-7" />,
  palette: <FaPalette aria-hidden="true" className="h-7 w-7" />,
  code: <FaCode aria-hidden="true" className="h-7 w-7" />,
  rocket: <FaRocket aria-hidden="true" className="h-7 w-7" />,
};

const colors = ["bg-brand", "bg-[#7a5cff]", "bg-coral", "bg-amber-400"];

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-brand-light/50 py-20 sm:py-24">
      {/* Decorative spinning ring */}
      <div
        aria-hidden="true"
        className="animate-spin-slow pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border-2 border-dashed border-brand/20"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16">
          <SectionHeading
            eyebrow="How it works"
            title="From first idea to launch day"
            description="A simple four-step process keeps every project calm, transparent and on schedule."
          />
        </Reveal>

        <Reveal>
          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* Connecting line that draws itself (large screens only) */}
            <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-1 rounded-full bg-ink/10 lg:block">
              <div className="draw-line gradient-bar h-full w-full rounded-full" />
            </div>

            {processSteps.map((step, index) => (
              <Reveal key={step.id} delay={index * 150}>
                <div className="group relative flex flex-col items-center text-center">
                  <div
                    style={{ "--ring-delay": `${index * 0.5}s` } as CSSProperties}
                    className={`pulse-ring relative z-10 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${colors[index % colors.length]}`}
                  >
                    {icons[step.icon]}
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-ink shadow-md">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-soft">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
