import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Icon from "@/components/ui/Icon";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
          Services
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          Full-spectrum <span className="italic gold-text">vehicle care.</span>
        </Reveal>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.06} className="h-full">
            <TiltCard className="glass group h-full rounded-3xl p-8" >
              <div
                data-cursor-hover
                className="flex h-full flex-col"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-gold-1 transition-colors group-hover:border-gold-1/60">
                  <Icon name={s.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl text-ivory">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm text-ivory-dim">{s.short}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs tracking-[0.1em] text-ivory-dim uppercase">
                  <span>{s.duration}</span>
                  <span className="text-gold-1 opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more →
                  </span>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
