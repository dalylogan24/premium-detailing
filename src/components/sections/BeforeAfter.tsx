"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="showcase" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
          The Difference
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          See the <span className="italic gold-text">correction.</span>
        </Reveal>
      </div>

      <Reveal>
        <div
          data-cursor-hover
          className="glass-strong relative aspect-[16/9] w-full overflow-hidden rounded-3xl select-none"
        >
          {/* BEFORE layer — dulled paint, hazy reflections, faded finish */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url(/images/before-detail.jpg)",
              filter: "saturate(0.7) brightness(0.87) contrast(0.94) sepia(0.08)",
            }}
          />

          {/* AFTER layer — corrected paint, deep gloss, mirror reflections */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              clipPath: `inset(0 ${100 - pos}% 0 0)`,
              backgroundImage: "url(/images/after-detail.jpg)",
            }}
          />

          {/* labels — unclipped overlay so they stay visible regardless of slider position */}
          <div className="pointer-events-none absolute inset-0">
            <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-[10px] tracking-[0.25em] text-white/70 uppercase">
              Before
            </span>
            <span className="absolute right-6 top-6 rounded-full border border-gold-1/40 bg-black/40 px-4 py-1.5 text-[10px] tracking-[0.25em] text-gold-2 uppercase">
              After
            </span>
          </div>

          {/* divider handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-px bg-gold-1/80"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-1/60 bg-obsidian-1/80 text-gold-1 backdrop-blur">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                <path d="M8 7 4 12l4 5M16 7l4 5-4 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Before and after comparison slider"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </Reveal>
      <p className="mt-5 text-center text-xs tracking-[0.2em] text-ivory-dim uppercase">
        Drag to compare — same vehicle, before and after a full correction detail
      </p>
    </section>
  );
}
