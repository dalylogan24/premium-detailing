import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 text-gold-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
          <path d="M10 1.5l2.6 5.4 5.9.7-4.3 4.1 1.1 5.9L10 14.9l-5.3 2.7 1.1-5.9L1.5 7.6l5.9-.7L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
}

export default function Testimonials() {
  return (
    <section id="reviews" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
          Google Reviews
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          Trusted by owners who <span className="italic gold-text">expect precision.</span>
        </Reveal>
        <Reveal delay={0.1} className="mt-6 flex items-center justify-center gap-3">
          <span className="font-display text-3xl text-ivory">4.9</span>
          <Stars count={5} />
          <span className="text-sm text-ivory-dim">from 210+ Google reviews</span>
        </Reveal>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.08} className="h-full">
            <div className="glass flex h-full flex-col rounded-3xl p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-gold-1/30 hover:shadow-[0_40px_90px_-28px_rgba(0,0,0,0.8)]">
              <Stars count={t.rating} />
              <p className="mt-5 flex-1 font-display text-lg italic leading-relaxed text-ivory">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-1 to-gold-0 text-xs font-medium text-obsidian-1">
                  {initials(t.name)}
                </div>
                <div>
                  <p className="text-sm text-ivory">{t.name}</p>
                  <p className="text-xs text-ivory-dim">{t.vehicle}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
