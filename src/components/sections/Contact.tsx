import Reveal from "@/components/ui/Reveal";
import { brand } from "@/lib/content";

const rows = [
  { label: "Address", value: brand.address },
  { label: "Phone", value: brand.phone },
  { label: "Email", value: brand.email },
  { label: "Hours", value: brand.hours },
];

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal as="p" className="mb-5 text-xs tracking-[0.4em] text-gold-1 uppercase">
            Contact
          </Reveal>
          <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
            Visit the <span className="italic gold-text">atelier.</span>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between py-5">
                <span className="text-xs tracking-[0.15em] text-ivory-dim uppercase">
                  {r.label}
                </span>
                <span className="text-right text-sm text-ivory">{r.value}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="glass relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:aspect-auto lg:h-full">
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(216,189,133,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(216,189,133,0.08) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(5,5,6,0.85)_85%)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="relative flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-1 opacity-60" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-gold-1" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-center">
              <p className="font-display text-lg text-ivory">San Francisco, CA</p>
              <p className="text-xs text-ivory-dim">Folsom Street Studio</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
