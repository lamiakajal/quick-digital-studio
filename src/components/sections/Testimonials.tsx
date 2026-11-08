"use client";

import { useRef, useState, type TouchEvent } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { testimonials } from "../../data/testimonials";
import type { Accent } from "../../types";

const SWIPE_THRESHOLD = 50; // px

const avatarColors: Record<Accent, string> = {
  blue: "bg-brand",
  coral: "bg-coral",
  mint: "bg-emerald-500",
  amber: "bg-amber-400",
  violet: "bg-[#7a5cff]",
};

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = (index: number) => setCurrent((index + testimonials.length) % testimonials.length);

  // Swipe left/right on touch screens
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    setPaused(true);
  };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null) {
      const delta = event.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > SWIPE_THRESHOLD) goTo(current + (delta < 0 ? 1 : -1));
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <section
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-night py-20 sm:py-24"
    >
      {/* Twinkling dots */}
      {[...Array(14).keys()].map((n) => (
        <span
          key={n}
          aria-hidden="true"
          style={{
            left: `${(n * 37 + 11) % 100}%`,
            top: `${(n * 53 + 7) % 100}%`,
            animationDelay: `${(n % 5) * 0.6}s`,
          }}
          className="animate-twinkle pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-white/70"
        />
      ))}
      <div aria-hidden="true" className="animate-drift pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14">
          <SectionHeading eyebrow="Kind words" title="Loved by clients" tone="dark" />
        </Reveal>

        <Reveal delay={150}>
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Client reviews"
            className="overflow-hidden rounded-3xl bg-white/5 p-1 backdrop-blur"
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((item, index) => (
                <figure
                  key={item.id}
                  inert={index !== current}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${testimonials.length}`}
                  className="w-full shrink-0 px-6 py-10 text-center sm:px-14"
                >
                  <FaQuoteLeft aria-hidden="true" className="animate-bob mx-auto mb-6 h-8 w-8 text-brand" />
                  <div className="mb-5 flex justify-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    {[...Array(5).keys()].map((star) => (
                      <FaStar
                        key={star}
                        aria-hidden="true"
                        style={{ animationDelay: `${star * 0.15}s` }}
                        className="animate-bob h-4 w-4"
                      />
                    ))}
                  </div>
                  <blockquote className="text-lg font-light leading-relaxed text-white sm:text-xl">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center justify-center gap-4 text-left">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white ${avatarColors[item.accent]}`}
                      aria-hidden="true"
                    >
                      {item.initials}
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{item.name}</span>
                      <span className="block text-sm text-white/60">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show review ${index + 1}`}
              aria-current={current === index}
              className={`cursor-pointer rounded-full transition-all duration-300 ${
                current === index ? "h-3 w-8 bg-brand" : "h-3 w-3 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Timer bar: its CSS animation is the timer. When it ends, the next review shows. */}
        <div aria-hidden="true" className="mx-auto mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-white/15">
          <div
            key={current}
            onAnimationEnd={() => goTo(current + 1)}
            style={{ animationPlayState: paused ? "paused" : "running" }}
            className="carousel-progress h-full w-full bg-brand"
          />
        </div>
      </div>
    </section>
  );
}
