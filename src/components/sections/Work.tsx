"use client";

import { useState } from "react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TiltCard from "../ui/TiltCard";
import { projects } from "../../data/projects";
import type { Accent, ProjectCategory } from "../../types";

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Websites" },
  { id: "app", label: "Apps" },
  { id: "brand", label: "Branding" },
];

const categoryLabels: Record<ProjectCategory, string> = {
  web: "Website",
  app: "Web app",
  brand: "Branding",
};

const accentGradients: Record<Accent, string> = {
  blue: "from-brand to-[#7fd0ff]",
  coral: "from-coral to-[#ffb199]",
  mint: "from-emerald-400 to-teal-200",
  amber: "from-amber-400 to-orange-200",
  violet: "from-[#7a5cff] to-[#c3b5ff]",
};

/** A tiny animated browser window used as the preview of each project. */
function BrowserMock({ accent, index }: { accent: Accent; index: number }) {
  return (
    <div className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${accentGradients[accent]}`}>
      <div aria-hidden="true" className="animate-spin-slow absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-dashed border-white/40" />
      <div
        aria-hidden="true"
        style={{ animationDelay: `${index * -1.2}s` }}
        className="animate-float-slow w-4/5 rounded-xl bg-card p-3 shadow-2xl shadow-shade/20 transition-transform duration-500 group-hover:scale-105"
      >
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-coral" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <div className="mb-2 h-3 w-2/3 rounded bg-ink/80" />
        <div className="mb-3 h-2 w-full rounded bg-ink/10" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded bg-brand-light" />
          <div className="h-10 rounded bg-blush" />
          <div className="h-10 rounded bg-mint" />
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? projects : projects.filter((project) => project.category === active);

  return (
    <section id="work" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects that make an impact"
            description="A few recent builds. Filter by type to see what we can create for you."
          />
        </Reveal>

        {/* Filter tabs */}
        <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {filters.map((filter) => {
            const selected = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(filter.id)}
                className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${
                  selected
                    ? "bg-brand text-white shadow-lg shadow-brand/30"
                    : "bg-brand-light text-brand hover:bg-brand hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Changing the key restarts the pop-in animation on every filter change */}
        <div key={active} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visible.map((project, index) => (
            <div key={project.id} style={{ animationDelay: `${index * 80}ms` }} className="animate-pop-in">
              <TiltCard max={5}>
                <article className="group overflow-hidden rounded-3xl border border-ink/10 bg-card shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-shade/10">
                  <BrowserMock accent={project.accent} index={index} />
                  <div className="p-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-brand">
                      {categoryLabels[project.category]}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink-soft">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
