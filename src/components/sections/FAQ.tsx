"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative mx-auto max-w-4xl px-6 py-32 sm:py-40">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
          FAQ
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          Questions, <span className="italic gold-text">answered.</span>
        </Reveal>
      </div>

      <div className="divide-y divide-line rounded-3xl border border-line">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                data-cursor-hover
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
              >
                <span className="font-display text-lg text-ivory">{f.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-gold-1 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              <div
                className="grid overflow-hidden px-7 text-sm text-ivory-dim transition-[grid-template-rows,opacity,padding] duration-400 ease-out"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  opacity: isOpen ? 1 : 0,
                  paddingBottom: isOpen ? "1.75rem" : "0rem",
                }}
              >
                <div className="min-h-0 max-w-2xl">{f.a}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
