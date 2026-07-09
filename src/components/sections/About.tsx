import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { stats } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <div>
          <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
            About the Atelier
          </Reveal>
          <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
            A workshop built for owners who notice{" "}
            <span className="italic gold-text">everything.</span>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-ivory-dim">
            <p>
              Obsidian began as a single-bay studio for owners who felt every
              other detail shop treated their car like a commodity. Over a
              decade later, the philosophy hasn&rsquo;t changed — every vehicle
              that enters the atelier is documented, studied, and corrected
              with the same rigor as a concours restoration.
            </p>
            <p>
              We work on a limited number of vehicles per week, by
              appointment only, so every hour on the schedule is protected
              for the work in front of us.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass flex flex-col justify-center gap-2 p-8 transition-colors duration-300 hover:bg-white/[0.04]"
            >
              <span className="font-display text-4xl text-ivory">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="text-xs tracking-[0.15em] text-ivory-dim uppercase">
                {s.label}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
