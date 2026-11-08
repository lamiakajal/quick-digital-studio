"use client";

import { useEffect, useRef } from "react";

/**
 * Animated reading-progress bar fixed to the top of the screen.
 * A flowing gradient fills it as the visitor scrolls, and a glowing dot leads the way.
 * It is updated through a ref, so scrolling never re-renders React.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      // The bar is full width and slides in from the left, so the glowing head stays round
      if (barRef.current) barRef.current.style.transform = `translate3d(${(ratio - 1) * 100}%, 0, 0)`;
    };

    // Throttle to one update per animation frame
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[5px] overflow-hidden">
      <div
        ref={barRef}
        className="gradient-bar relative h-full w-full -translate-x-full will-change-transform"
        style={{ transition: "transform 0.1s linear" }}
      >
        {/* Glowing head */}
        <span className="animate-glow absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(0,138,255,0.9)]" />
      </div>
    </div>
  );
}
