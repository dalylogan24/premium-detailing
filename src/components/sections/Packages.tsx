import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { packages } from "@/lib/content";

export default function Packages() {
  return (
    <section id="packages" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
          Packages
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          Choose your <span className="italic gold-text">level of care.</span>
        </Reveal>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((pkg, i) => (
          <Reveal key={pkg.name} delay={i * 0.08} className="h-full">
            <div
              className={`relative flex h-full flex-col rounded-3xl p-9 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 ${
                pkg.highlighted
                  ? "glass-strong border border-gold-1/40 shadow-[0_0_60px_-15px_rgba(216,189,133,0.35)] hover:shadow-[0_0_80px_-12px_rgba(216,189,133,0.45)]"
                  : "glass hover:shadow-[0_40px_90px_-28px_rgba(0,0,0,0.8)]"
              }`}
            >
              {pkg.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-1 px-4 py-1 text-[10px] font-medium tracking-[0.2em] text-obsidian-1 uppercase">
                  Most Booked
                </span>
              )}
              <h3 className="font-display text-2xl text-ivory">{pkg.name}</h3>
              <p className="mt-2 text-sm text-ivory-dim">{pkg.description}</p>
              <div className="mt-6 font-display text-4xl text-ivory">{pkg.price}</div>
              <ul className="mt-8 flex-1 space-y-3.5 text-sm text-ivory-dim">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-gold-1">
                      <path d="m5 12 5 5 9-9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <MagneticButton
                href="#booking"
                className={`mt-9 rounded-full px-6 py-4 text-center text-sm font-medium transition-[background-color,box-shadow,border-color] ${
                  pkg.highlighted
                    ? "bg-gold-1 text-obsidian-1 shadow-[0_18px_44px_-14px_rgba(216,189,133,0.5)] hover:bg-gold-2"
                    : "border border-line-strong text-ivory hover:border-gold-1/60"
                }`}
              >
                Reserve {pkg.name}
              </MagneticButton>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
