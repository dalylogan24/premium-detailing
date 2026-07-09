import { brand, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-line px-6 py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-2xl tracking-[0.3em] text-ivory">{brand.name}</p>
          <p className="mt-4 text-sm text-ivory-dim">{brand.tagline}</p>
          <p className="mt-6 text-xs tracking-[0.15em] text-ivory-dim uppercase">
            {brand.address}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <p className="mb-4 text-xs tracking-[0.2em] text-gold-1 uppercase">Explore</p>
            <ul className="space-y-3 text-sm text-ivory-dim">
              {nav.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <a href={item.href} data-cursor-hover className="transition-colors hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs tracking-[0.2em] text-gold-1 uppercase">Studio</p>
            <ul className="space-y-3 text-sm text-ivory-dim">
              <li>
                <a href="#contact" data-cursor-hover className="transition-colors hover:text-ivory">Contact</a>
              </li>
              <li>
                <a href="#booking" data-cursor-hover className="transition-colors hover:text-ivory">Booking</a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} data-cursor-hover className="transition-colors hover:text-ivory">
                  {brand.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs tracking-[0.2em] text-gold-1 uppercase">Follow</p>
            <ul className="space-y-3 text-sm text-ivory-dim">
              <li>
                <a href="#" data-cursor-hover className="transition-colors hover:text-ivory">
                  {brand.instagram}
                </a>
              </li>
              <li>
                <a href="#" data-cursor-hover className="transition-colors hover:text-ivory">
                  Google Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-ivory-dim sm:flex-row">
        <p>© {new Date().getFullYear()} {brand.full}. All rights reserved.</p>
        <p>Crafted with obsession, one panel at a time.</p>
      </div>
    </footer>
  );
}
