import Image from "next/image";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";
import { features } from "../../data/features";
import type { FeatureItem } from "../../types";

const toneClasses: Record<FeatureItem["tone"], string> = {
  blush: "bg-blush",
  mint: "bg-mint",
  peach: "bg-peach",
};

export default function Features() {
  return (
    <section id="features" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 sm:mb-16">
          <SectionHeading
            eyebrow="Why Quick."
            title="Everything your business needs"
            description="One small studio, three big promises: creative thinking, smooth teamwork and results that keep growing."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {features.map((item, index) => (
            <Reveal key={item.id} delay={index * 140} className="h-full">
              <TiltCard className="h-full">
                <article
                  className={`group flex h-full flex-col rounded-3xl p-7 transition-shadow duration-300 hover:shadow-2xl hover:shadow-shade/10 sm:p-8 ${toneClasses[item.tone]}`}
                >
                  <div className="flex h-48 items-center justify-center rounded-2xl dark:bg-slate-100/95 dark:p-3">
                    <Image
                      src={item.image}
                      alt=""
                      width={400}
                      height={240}
                      unoptimized
                      style={{ animationDelay: `${index * -1.5}s` }}
                      className="animate-float-slow h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{item.description}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
