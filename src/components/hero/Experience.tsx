"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";
import { brand } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function beatOpacity(
  p: number,
  start: number,
  inLen: number,
  outLen: number,
  end: number
) {
  if (p < start || p > end) return 0;
  if (p < start + inLen) return (p - start) / inLen;
  if (p > end - outLen) return (end - p) / outLen;
  return 1;
}

const BEATS = [
  { key: "intro", start: -0.05, inLen: 0.05, outLen: 0.05, end: 0.09 },
  { key: "circle", start: 0.11, inLen: 0.04, outLen: 0.04, end: 0.27 },
  { key: "headlight", start: 0.3, inLen: 0.04, outLen: 0.04, end: 0.46 },
  { key: "cabin", start: 0.49, inLen: 0.04, outLen: 0.04, end: 0.63 },
  { key: "rear", start: 0.66, inLen: 0.04, outLen: 0.04, end: 0.82 },
  { key: "closing", start: 0.86, inLen: 0.05, outLen: 0.001, end: 1.0 },
];

export default function Experience() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const beatRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        for (const beat of BEATS) {
          const el = beatRefs.current[beat.key];
          if (!el) continue;
          const o = beatOpacity(
            self.progress,
            beat.start,
            beat.inLen,
            beat.outLen,
            beat.end
          );
          el.style.opacity = String(o);
          el.style.transform = `translateY(${(1 - o) * 24}px)`;
        }
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div ref={wrapperRef} id="hero" className="relative h-[600vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-obsidian-1">
        <div className="absolute inset-0">
          <Scene progressRef={progressRef} />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian-1/40 via-transparent to-obsidian-1/70" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_38%_at_50%_44%,rgba(5,5,6,0.4),transparent_70%)]" />

        {/* Beat: intro */}
        <div
          ref={(el) => {
            beatRefs.current.intro = el;
          }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="mb-5 text-xs tracking-[0.5em] text-gold-1 uppercase">
            {brand.full}
          </p>
          <h1 className="font-display text-[11vw] leading-[0.95] tracking-tight text-ivory sm:text-[7.5vw] lg:text-[5.4vw]">
            Precision,
            <br />
            <span className="italic gold-text">perfected in the dark.</span>
          </h1>
          <p className="mt-7 max-w-md text-sm text-ivory-dim sm:text-base">
            A private automotive atelier for ceramic coating, paint correction,
            and full-spectrum vehicle care.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
            <MagneticButton
              href="#booking"
              className="rounded-full bg-ivory px-8 py-4 text-sm font-medium text-obsidian-1 shadow-[0_18px_44px_-14px_rgba(246,244,238,0.4)] transition-[background-color,box-shadow] hover:bg-gold-1 hover:shadow-[0_18px_44px_-14px_rgba(216,189,133,0.55)]"
            >
              Reserve a Detail
            </MagneticButton>
            <MagneticButton
              href="#services"
              className="rounded-full border border-line-strong px-8 py-4 text-sm font-medium text-ivory glass hover:border-gold-1/60"
            >
              Explore Services
            </MagneticButton>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory-dim">
            <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
            <div className="h-10 w-px bg-gradient-to-b from-gold-1 to-transparent" />
          </div>
        </div>

        {/* Beat: circle */}
        <div
          ref={(el) => {
            beatRefs.current.circle = el;
          }}
          className="absolute inset-0 flex items-center opacity-0"
        >
          <div className="max-w-lg px-8 sm:px-16">
            <p className="mb-4 text-xs tracking-[0.4em] text-gold-1 uppercase">
              01 — Philosophy
            </p>
            <h2 className="font-display text-4xl italic leading-tight tracking-tight text-ivory sm:text-5xl">
              Every surface, considered.
            </h2>
            <p className="mt-5 max-w-sm text-ivory-dim">
              We treat each vehicle as a singular object worth studying — light,
              line, and material examined before a single tool touches the paint.
            </p>
          </div>
        </div>

        {/* Beat: headlight */}
        <div
          ref={(el) => {
            beatRefs.current.headlight = el;
          }}
          className="absolute inset-0 flex items-center justify-end opacity-0"
        >
          <div className="max-w-md px-8 text-right sm:px-16">
            <p className="mb-4 text-xs tracking-[0.4em] text-gold-1 uppercase">
              02 — Ceramic Armor
            </p>
            <h2 className="font-display text-4xl italic leading-tight tracking-tight text-ivory sm:text-5xl">
              Clarity that lasts years, not weeks.
            </h2>
            <p className="mt-5 ml-auto max-w-sm text-ivory-dim">
              Multi-layer 9H nano-ceramic coating bonds directly to your paint —
              hydrophobic, UV-stable, and engineered to hold its gloss.
            </p>
          </div>
        </div>

        {/* Beat: cabin */}
        <div
          ref={(el) => {
            beatRefs.current.cabin = el;
          }}
          className="absolute inset-0 flex items-center opacity-0"
        >
          <div className="max-w-md px-8 sm:px-16">
            <p className="mb-4 text-xs tracking-[0.4em] text-gold-1 uppercase">
              03 — Interior Craft
            </p>
            <h2 className="font-display text-4xl italic leading-tight tracking-tight text-ivory sm:text-5xl">
              Restored by hand, stitch by stitch.
            </h2>
            <p className="mt-5 max-w-sm text-ivory-dim">
              Steam extraction, leather conditioning, and UV protection —
              every cabin surface returned to its first day.
            </p>
          </div>
        </div>

        {/* Beat: rear */}
        <div
          ref={(el) => {
            beatRefs.current.rear = el;
          }}
          className="absolute inset-0 flex items-center justify-end opacity-0"
        >
          <div className="max-w-md px-8 text-right sm:px-16">
            <p className="mb-4 text-xs tracking-[0.4em] text-gold-1 uppercase">
              04 — Full Spectrum
            </p>
            <h2 className="font-display text-4xl italic leading-tight tracking-tight text-ivory sm:text-5xl">
              Protection from every angle.
            </h2>
            <p className="mt-5 ml-auto max-w-sm text-ivory-dim">
              PPF, ceramic tint, and coating systems work together as one
              layer of long-term defense.
            </p>
          </div>
        </div>

        {/* Beat: closing */}
        <div
          ref={(el) => {
            beatRefs.current.closing = el;
          }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <h2 className="font-display text-3xl italic text-ivory sm:text-4xl">
            Step inside the atelier.
          </h2>
          <p className="mt-3 text-ivory-dim">Scroll to continue</p>
        </div>
      </div>
    </div>
  );
}
