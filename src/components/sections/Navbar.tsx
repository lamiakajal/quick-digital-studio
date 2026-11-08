"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";
import { navLinks } from "../../lib/site";

const sectionIds = navLinks.map((item) => item.id);

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  // Solid, blurred background once the page is scrolled
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Highlight the link of the section crossing the middle of the screen (home page only)
  useEffect(() => {
    if (!onHome) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [onHome]);

  // Close the mobile drawer with Escape or when the screen grows to desktop size
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, []);

  const current = onHome ? activeId : "";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled || open ? "bg-surface/90 py-3 shadow-lg shadow-shade/5 backdrop-blur-lg" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = current === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`group relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-brand" : "text-ink hover:text-brand"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-brand transition-all duration-300 group-hover:w-5 ${
                    isActive ? "w-5" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="shimmer relative hidden overflow-hidden rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-block"
          >
            Let&apos;s talk
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-brand-light active:scale-90 lg:hidden"
          >
            {open ? <FaTimes aria-hidden="true" className="h-5 w-5" /> : <FaBars aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer (inert while closed so hidden links cannot be tabbed to) */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-4 pt-3 sm:px-6">
          {navLinks.map((item, index) => {
            const isActive = current === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "location" : undefined}
                style={{ transitionDelay: open ? `${index * 40}ms` : "0ms" }}
                className={`rounded-xl px-4 py-3 text-base font-medium transition-all duration-300 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                } ${isActive ? "bg-brand-light text-brand" : "text-ink hover:bg-brand-light/60"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-xl bg-brand px-4 py-3 text-center text-base font-semibold text-white sm:hidden"
          >
            Let&apos;s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
