import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { brand, galleryTiles } from "@/lib/content";

const gradients = [
  "from-[#3a2f1f] via-[#151313] to-[#050506]",
  "from-[#20242c] via-[#141518] to-[#050506]",
  "from-[#2c2015] via-[#171310] to-[#050506]",
  "from-[#242424] via-[#161616] to-[#050506]",
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="mb-14 flex flex-col items-center gap-5 text-center">
        <Reveal as="p" className="text-xs tracking-[0.4em] text-gold-1 uppercase">
          Gallery
        </Reveal>
        <Reveal as="h2" className="font-display text-4xl leading-tight tracking-tight text-ivory sm:text-5xl">
          Follow the <span className="italic gold-text">craftsmanship.</span>
        </Reveal>
        <Reveal delay={0.1}>
          <MagneticButton
            href="#"
            className="rounded-full border border-line-strong px-6 py-3 text-xs tracking-[0.15em] uppercase text-ivory glass hover:border-gold-1/60"
          >
            {brand.instagram} on Instagram
          </MagneticButton>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {galleryTiles.map((tile, i) => (
          <Reveal key={tile.label} delay={(i % 4) * 0.05}>
            <div
              data-cursor-hover
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br transition-transform duration-300 ease-out hover:-translate-y-1 ${gradients[i % gradients.length]}`}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_40%,rgba(216,189,133,0.25),transparent_60%)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} className="h-6 w-6 text-ivory">
                  <path d="M4 8a2 2 0 0 1 2-2h1.2l.8-1.5h8l.8 1.5H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
                  <circle cx="12" cy="13" r="3.2" />
                </svg>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <span className="text-xs text-ivory">{tile.label}</span>
                <span className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] tracking-[0.1em] text-gold-2 uppercase backdrop-blur">
                  {tile.tag}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
