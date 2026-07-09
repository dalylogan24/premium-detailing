"use client";

import { useEffect, useState } from "react";
import { nav, brand } from "@/lib/content";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#hero"
          data-cursor-hover
          className="font-display text-lg tracking-[0.3em] text-ivory"
        >
          {brand.name}
        </a>

        <nav
          className={`hidden items-center gap-6 whitespace-nowrap rounded-full px-7 py-3 text-[11px] tracking-[0.12em] uppercase text-ivory-dim transition-all duration-500 lg:flex ${
            scrolled ? "glass" : ""
          }`}
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor-hover
              className={`relative flex items-center gap-1.5 transition-colors hover:text-ivory ${
                active === item.href ? "text-ivory" : ""
              }`}
            >
              <span
                className={`h-1 w-1 rounded-full bg-gold-1 transition-opacity duration-300 ${
                  active === item.href ? "opacity-100" : "opacity-0"
                }`}
              />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MagneticButton
            href="#booking"
            className="rounded-full border border-line-strong px-6 py-3 text-xs tracking-[0.15em] uppercase text-ivory glass hover:border-gold-1/60"
          >
            Book Now
          </MagneticButton>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          data-cursor-hover
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-px w-6 bg-ivory transition-transform ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-ivory transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div
          className="glass-strong mx-6 mt-3 flex flex-col rounded-2xl p-4 lg:hidden"
          style={{ background: "rgba(10, 10, 12, 0.92)" }}
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line px-3 py-3 text-sm text-ivory-dim last:border-none"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-ivory px-3 py-3 text-center text-sm font-medium text-obsidian-1"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
