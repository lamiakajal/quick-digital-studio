"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const FAILSAFE_MS = 12_000; // never leave the bar hanging if a navigation stalls

/**
 * Thin loading bar at the very top that shows while the visitor navigates to
 * another page. It starts when an internal link is clicked and completes
 * when the new route has rendered.
 */
export default function RouteProgress() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickle = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastPath = useRef(pathname);

  const finish = useCallback(() => {
    clearInterval(trickle.current);
    clearTimeout(hideTimer.current);
    setProgress(100);
    hideTimer.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 450);
  }, []);

  const start = useCallback(() => {
    clearInterval(trickle.current);
    clearTimeout(hideTimer.current);
    setVisible(true);
    setProgress(8);
    // Creep towards 90% so the bar always looks alive
    trickle.current = setInterval(() => setProgress((value) => value + (90 - value) * 0.12), 180);
    hideTimer.current = setTimeout(finish, FAILSAFE_MS);
  }, [finish]);

  // Start the bar when an internal link to another page is clicked
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return; // external link
      if (url.pathname === window.location.pathname) return; // same page (hash links)
      start();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [start]);

  // Complete the bar once the new route is on screen
  useEffect(() => {
    if (lastPath.current === pathname) return undefined;
    lastPath.current = pathname;
    const frame = requestAnimationFrame(finish);
    return () => cancelAnimationFrame(frame);
  }, [pathname, finish]);

  // Clean up timers when the component unmounts
  useEffect(
    () => () => {
      clearInterval(trickle.current);
      clearTimeout(hideTimer.current);
    },
    []
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 right-0 top-0 z-[1500] h-1 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className="gradient-bar bar-stripes h-full rounded-r-full shadow-[0_0_12px_rgba(0,138,255,0.8)]"
        style={{ width: `${progress}%`, transition: "width 0.2s ease-out" }}
      />
    </div>
  );
}
