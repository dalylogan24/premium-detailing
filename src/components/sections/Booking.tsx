"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { services } from "@/lib/content";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="booking" className="relative mx-auto max-w-5xl px-6 py-32 sm:py-40">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
          Booking
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          Reserve your <span className="italic gold-text">appointment.</span>
        </Reveal>
        <Reveal delay={0.1} className="mt-5 text-ivory-dim">
          By appointment only. We respond to every request within one business day.
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="glass-strong rounded-3xl p-8 sm:p-12">
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-1/50 text-gold-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                  <path d="m5 12 5 5 9-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display text-2xl text-ivory">Request received.</h3>
              <p className="max-w-sm text-ivory-dim">
                Thank you — a member of the atelier will reach out shortly to
                confirm your appointment.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid gap-6 sm:grid-cols-2"
            >
              <label className="flex flex-col gap-2 text-xs tracking-[0.1em] text-ivory-dim uppercase">
                Full name
                <input
                  required
                  type="text"
                  placeholder="Alex Rivera"
                  className="rounded-xl border border-line bg-obsidian-2/60 px-4 py-3 text-sm text-ivory normal-case placeholder:text-ivory-dim/50 focus:border-gold-1/60 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs tracking-[0.1em] text-ivory-dim uppercase">
                Phone
                <input
                  required
                  type="tel"
                  placeholder="(415) 555-0100"
                  className="rounded-xl border border-line bg-obsidian-2/60 px-4 py-3 text-sm text-ivory normal-case placeholder:text-ivory-dim/50 focus:border-gold-1/60 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs tracking-[0.1em] text-ivory-dim uppercase sm:col-span-2">
                Email
                <input
                  required
                  type="email"
                  placeholder="alex@email.com"
                  className="rounded-xl border border-line bg-obsidian-2/60 px-4 py-3 text-sm text-ivory normal-case placeholder:text-ivory-dim/50 focus:border-gold-1/60 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs tracking-[0.1em] text-ivory-dim uppercase">
                Vehicle
                <input
                  type="text"
                  placeholder="e.g. Porsche 911 GT3"
                  className="rounded-xl border border-line bg-obsidian-2/60 px-4 py-3 text-sm text-ivory normal-case placeholder:text-ivory-dim/50 focus:border-gold-1/60 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs tracking-[0.1em] text-ivory-dim uppercase">
                Service
                <select className="rounded-xl border border-line bg-obsidian-2/60 px-4 py-3 text-sm text-ivory normal-case focus:border-gold-1/60 focus:outline-none">
                  {services.map((s) => (
                    <option key={s.id} value={s.id} className="bg-obsidian-2">
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-xs tracking-[0.1em] text-ivory-dim uppercase sm:col-span-2">
                Notes
                <textarea
                  rows={3}
                  placeholder="Tell us about your vehicle and what you'd like done."
                  className="resize-none rounded-xl border border-line bg-obsidian-2/60 px-4 py-3 text-sm text-ivory normal-case placeholder:text-ivory-dim/50 focus:border-gold-1/60 focus:outline-none"
                />
              </label>

              <MagneticButton
                className="mt-2 rounded-full bg-ivory px-8 py-4 text-sm font-medium text-obsidian-1 shadow-[0_18px_44px_-14px_rgba(246,244,238,0.4)] transition-[background-color,box-shadow] hover:bg-gold-1 hover:shadow-[0_18px_44px_-14px_rgba(216,189,133,0.55)] sm:col-span-2"
              >
                Submit Request
              </MagneticButton>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
