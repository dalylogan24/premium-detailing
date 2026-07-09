export const brand = {
  name: "OBSIDIAN",
  full: "Obsidian Auto Detailing",
  tagline: "Precision, perfected in the dark.",
  phone: "(415) 555-0142",
  email: "shop@obsidian-auto.com",
  address: "1180 Folsom Street, San Francisco, CA",
  hours: "Tue – Sat, 9:00 – 18:00",
  instagram: "@obsidian.auto",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Before / After", href: "#showcase" },
  { label: "Packages", href: "#packages" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 2400, suffix: "+", label: "Vehicles Detailed" },
  { value: 11, suffix: " yrs", label: "Master Craftsmanship" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 5, suffix: "★", label: "Average Rating" },
];

export const services = [
  {
    id: "ceramic-coating",
    title: "Ceramic Coating",
    short: "9H nano-ceramic armor for permanent gloss and protection.",
    description:
      "A multi-layer nano-ceramic system chemically bonded to your paint, delivering years of hydrophobic protection, UV resistance, and a depth of gloss that factory paint can't achieve alone.",
    duration: "2–4 days",
    icon: "shield",
  },
  {
    id: "paint-correction",
    title: "Paint Correction",
    short: "Multi-stage machine polishing to remove swirls and defects.",
    description:
      "Precision multi-stage compounding and polishing removes swirl marks, oxidation, and micro-scratches — revealing the true clarity of your paint before any protective layer is applied.",
    duration: "1–3 days",
    icon: "sparkle",
  },
  {
    id: "interior-detail",
    title: "Interior Detail",
    short: "Deep sanitization, leather care, and fabric restoration.",
    description:
      "Steam extraction, leather conditioning, and UV-protectant treatments restore your cabin to a showroom state — every stitch, vent, and surface addressed by hand.",
    duration: "4–6 hrs",
    icon: "seat",
  },
  {
    id: "exterior-detail",
    title: "Exterior Detail",
    short: "Hand wash, clay, and finish for a flawless exterior.",
    description:
      "A meticulous hand-wash, chemical decontamination, and clay-bar treatment strips embedded contaminants before a finishing polish brings out true paint depth.",
    duration: "2–3 hrs",
    icon: "drop",
  },
  {
    id: "ppf",
    title: "Paint Protection Film",
    short: "Self-healing film shielding against chips and abrasion.",
    description:
      "Optically clear, self-healing polyurethane film applied to high-impact panels — invisible protection against rock chips, road debris, and everyday abrasion.",
    duration: "1–2 days",
    icon: "layer",
  },
  {
    id: "window-tint",
    title: "Window Tint",
    short: "Ceramic film for heat rejection and privacy.",
    description:
      "Precision-cut ceramic window film rejects up to 99% of UV rays and significant infrared heat, without interfering with signal or visibility.",
    duration: "3–5 hrs",
    icon: "window",
  },
  {
    id: "maintenance",
    title: "Maintenance Plans",
    short: "Scheduled upkeep to preserve your investment year-round.",
    description:
      "Recurring detail visits tailored to your driving habits and climate — keeping coatings, film, and interior in peak condition between full services.",
    duration: "Ongoing",
    icon: "calendar",
  },
];

export const packages = [
  {
    name: "Essential",
    price: "$450",
    description: "A refined refresh for vehicles in good standing condition.",
    features: [
      "Hand wash & decontamination",
      "Clay bar treatment",
      "One-step gloss polish",
      "Interior deep clean",
      "Tire & trim dressing",
    ],
    highlighted: false,
  },
  {
    name: "Signature",
    price: "$1,250",
    description: "Our most requested package — correction plus lasting protection.",
    features: [
      "Everything in Essential",
      "Two-stage paint correction",
      "12-month ceramic coating",
      "Leather deep conditioning",
      "Engine bay detail",
      "Complimentary maintenance wash",
    ],
    highlighted: true,
  },
  {
    name: "Bespoke",
    price: "From $3,200",
    description: "The full detailing experience for the discerning owner.",
    features: [
      "Everything in Signature",
      "Full-body Paint Protection Film",
      "5-year ceramic coating system",
      "Ceramic window tint",
      "Wheel-off detail",
      "Annual maintenance plan included",
    ],
    highlighted: false,
  },
];

export const testimonials = [
  {
    name: "Marcus Whitfield",
    vehicle: "Porsche 911 Turbo S",
    quote:
      "Obsidian doesn't just clean cars — they reveal them. The correction work on my 911 looked better than the day I picked it up from the dealership.",
    rating: 5,
  },
  {
    name: "Elena Cho",
    vehicle: "Range Rover Autobiography",
    quote:
      "Booked the Bespoke package for a car I'm keeping for the long haul. Two years later, water still beads like it was coated yesterday.",
    rating: 5,
  },
  {
    name: "David Renner",
    vehicle: "Mercedes-AMG GT",
    quote:
      "Meticulous, transparent, and genuinely obsessed with the craft. This is the only shop I trust with the car.",
    rating: 5,
  },
  {
    name: "Sasha Patel",
    vehicle: "BMW M4 Competition",
    quote:
      "The PPF install is seamless — you cannot find the edges. Worth every dollar for peace of mind on a car I track regularly.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "How long does ceramic coating actually last?",
    a: "Our coating systems are rated between 2 and 5 years depending on the tier selected, maintenance routine, and exposure conditions. We walk every client through an aftercare plan to maximize longevity.",
  },
  {
    q: "Do I need paint correction before a ceramic coating?",
    a: "We strongly recommend it. Ceramic coating locks in whatever condition your paint is in — correction removes swirls and defects first, so the coating seals in a flawless finish rather than trapping imperfections.",
  },
  {
    q: "Is PPF noticeable on the vehicle?",
    a: "Not with a proper install. We use optically clear film and precision-cut patterns with seams tucked into panel gaps, so the film is virtually invisible while offering serious impact protection.",
  },
  {
    q: "How do I book, and what should I expect on arrival?",
    a: "Reserve a slot through our booking section or by phone. On arrival we do a full walk-around consultation, document existing paint condition, and confirm scope before any work begins.",
  },
  {
    q: "Do you work on exotics and classic cars?",
    a: "Yes — a significant share of our work is exotics, collector vehicles, and daily drivers alike. Every vehicle receives the same level of care regardless of make or year.",
  },
];

export const galleryTiles = [
  { label: "Ceramic Gloss", tag: "Coating" },
  { label: "Mirror Correction", tag: "Correction" },
  { label: "Cabin Restoration", tag: "Interior" },
  { label: "Track Prep", tag: "Exterior" },
  { label: "Full Front PPF", tag: "PPF" },
  { label: "Ceramic Tint", tag: "Window" },
  { label: "Wheel Detail", tag: "Exterior" },
  { label: "Concours Finish", tag: "Coating" },
];
