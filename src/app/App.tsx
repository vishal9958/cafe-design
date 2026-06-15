import { useState } from "react";
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter, Star, Wifi, Coffee, Leaf, ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS = ["Menu", "About", "Experience", "Gallery", "Visit Us"];

const MENU_ITEMS = [
  {
    category: "Espresso",
    icon: "☕",
    items: [
      { name: "Single Origin Espresso", desc: "Bright, complex, 18g extraction", price: "$4.50" },
      { name: "Cortado", desc: "1:1 espresso to warm milk", price: "$5.00" },
      { name: "Ristretto", desc: "Concentrated, 15ml pull", price: "$4.00" },
    ],
  },
  {
    category: "Coffee",
    icon: "☕",
    items: [
      { name: "Pour Over", desc: "Chemex, light roast, fruity notes", price: "$6.50" },
      { name: "Cold Brew", desc: "18-hour steep, smooth & rich", price: "$6.00" },
      { name: "Americano", desc: "Espresso & hot water, bold", price: "$4.50" },
    ],
  },
  {
    category: "Cappuccino",
    icon: "☕",
    items: [
      { name: "Classic Cappuccino", desc: "Velvety microfoam, Italian style", price: "$5.50" },
      { name: "Dry Cappuccino", desc: "More foam, less milk", price: "$5.50" },
      { name: "Iced Cappuccino", desc: "Shaken over ice", price: "$6.00" },
    ],
  },
  {
    category: "Signature",
    icon: "✦",
    items: [
      { name: "Rose Cardamom Latte", desc: "House syrup, oat milk", price: "$7.00" },
      { name: "Brown Sugar Shaken", desc: "Cinnamon, oat espresso", price: "$7.50" },
      { name: "Golden Turmeric Flat White", desc: "Anti-inflammatory blend", price: "$7.00" },
    ],
  },
  {
    category: "Bakery",
    icon: "🥐",
    items: [
      { name: "Butter Croissant", desc: "Laminated, baked in-house daily", price: "$4.50" },
      { name: "Almond Tart", desc: "Frangipane, seasonal fruit", price: "$5.50" },
      { name: "Sourdough Toast", desc: "With cultured butter & jam", price: "$6.00" },
    ],
  },
];

const BEST_SELLERS = [
  {
    name: "Rose Cardamom Latte",
    price: "$7.00",
    tag: "Most Loved",
    img: "https://images.unsplash.com/photo-1670404161009-29548c027d06?w=600&h=700&fit=crop&auto=format",
    alt: "Rose cardamom latte in ceramic cup",
  },
  {
    name: "Classic Cappuccino",
    price: "$5.50",
    tag: "Staff Pick",
    img: "https://images.unsplash.com/photo-1646972807954-2b35c5959fa0?w=600&h=700&fit=crop&auto=format",
    alt: "Two cappuccinos on a wooden table",
  },
  {
    name: "Butter Croissant",
    price: "$4.50",
    tag: "Baked Daily",
    img: "https://images.unsplash.com/photo-1629610207316-1f58e0ea19e4?w=600&h=700&fit=crop&auto=format",
    alt: "Golden butter croissants",
  },
  {
    name: "Pour Over — Single Origin",
    price: "$6.50",
    tag: "Seasonal",
    img: "https://images.unsplash.com/photo-1733860442875-aa8c87757b3a?w=600&h=700&fit=crop&auto=format",
    alt: "Barista pouring pour over coffee",
  },
];

const EXPERIENCE = [
  { icon: Coffee, label: "Cozy Ambience", desc: "Warm lighting, natural materials, and curated music for a calm retreat." },
  { icon: Leaf, label: "Fresh Ingredients", desc: "Single-origin beans, seasonal milk, and house-made syrups every morning." },
  { icon: Star, label: "Skilled Baristas", desc: "SCA-certified, competition-trained, and genuinely passionate about craft." },
  { icon: Wifi, label: "Free Wi-Fi", desc: "Reliable high-speed internet so you can work, create, or simply unwind." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=800&h=1000&fit=crop&auto=format", alt: "Cafe interior with hanging bulbs", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1563311977-d285756282dc?w=800&h=500&fit=crop&auto=format", alt: "Cappuccino with latte art" },
  { src: "https://images.unsplash.com/photo-1683771419613-0a608d8f5cf6?w=800&h=500&fit=crop&auto=format", alt: "Cafe table spread with pastries" },
  { src: "https://images.unsplash.com/photo-1590741861173-85035e8af62c?w=800&h=1000&fit=crop&auto=format", alt: "Wooden cafe tables and chairs", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1775923650943-4430ec997372?w=800&h=500&fit=crop&auto=format", alt: "Barista pouring hot water into dripper" },
  { src: "https://images.unsplash.com/photo-1531441802565-2948024f1b22?w=800&h=500&fit=crop&auto=format", alt: "White ceramic cup with latte art" },
];

const TESTIMONIALS = [
  {
    name: "Isabelle Marchetti",
    role: "Interior Architect",
    stars: 5,
    quote: "The kind of place that makes you understand why people fall in love with third-wave coffee. Every detail — the light, the cups, the silence — is intentional.",
    avatar: "IM",
  },
  {
    name: "James Okafor",
    role: "Novelist",
    stars: 5,
    quote: "I've written three chapters here this month alone. The espresso is extraordinary and the staff leave you to your thoughts. Rare and precious.",
    avatar: "JO",
  },
  {
    name: "Priya Nambiar",
    role: "Brand Strategist",
    stars: 5,
    quote: "My go-to for client meetings. The ambience does half the work — everything feels elevated the moment you walk in.",
    avatar: "PN",
  },
];

export default function App() {
  const [activeMenu, setActiveMenu] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen" style={{ fontFamily: "'Manrope', sans-serif" }}>

      {/* ─── NAV ─────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
          <a href="#" className="text-xl tracking-widest uppercase text-foreground" style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.18em" }}>
            Atelier
          </a>
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(" ", "-")}`} className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a href="#visit-us" className="hidden md:inline-block text-xs tracking-widest uppercase border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-primary-foreground transition-all duration-200">
            Reserve
          </a>
          <button className="md:hidden text-foreground p-2 -mr-2 cursor-pointer focus:outline-hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-background border-t border-border px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} onClick={() => setMobileOpen(false)} className="text-sm tracking-widest uppercase text-muted-foreground">
                {l}
              </a>
            ))}
            <a href="#visit-us" className="text-sm tracking-widest uppercase border border-foreground px-5 py-3 text-center">
              Reserve a Table
            </a>
          </div>
        )}
      </nav>

      {/* ─── HERO ────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] flex items-end bg-stone-800">
        <img
          src="https://images.unsplash.com/photo-1565650839149-2c48a094196c?w=1800&h=1200&fit=crop&auto=format"
          alt="Premium cafe interior with warm lighting"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f09]/80 via-[#1a0f09]/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28 w-full">
          <p className="text-xs tracking-[0.3em] uppercase text-[#c8a882] mb-6">Est. 2018 — Melbourne</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[88px] text-white leading-[1.05] mb-6 max-w-3xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
            Crafted Coffee,<br />
            <em>Meaningful</em><br />
            Moments.
          </h1>
          <p className="text-[#d4c4b4] text-base md:text-lg max-w-md mb-10 leading-relaxed font-light">
            A sanctuary for those who appreciate the quiet art of a perfectly made cup. Come as you are. Stay as long as you like.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#menu" className="inline-block bg-[#8B5E3C] text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#7a5234] transition-colors duration-200">
              Explore Menu
            </a>
            <a href="#visit-us" className="inline-block border border-white/50 text-white text-xs tracking-widest uppercase px-8 py-4 hover:border-white transition-colors duration-200">
              Reserve a Table
            </a>
          </div>
        </div>
        <a href="#menu" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white/80 transition-colors animate-bounce">
          <ChevronDown size={24} />
        </a>
      </section>

      {/* ─── FEATURED MENU ───────────────────────────────────────────── */}
      <section id="menu" className="py-16 md:py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Our Offerings</p>
              <h2 className="text-4xl md:text-5xl text-foreground leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                The Menu
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Every item made to order. No shortcuts, no compromises.
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex gap-0 border-b border-border mb-12 overflow-x-auto no-scrollbar">
            {MENU_ITEMS.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => setActiveMenu(i)}
                className={`px-6 py-3 text-xs tracking-widest uppercase whitespace-nowrap transition-all duration-200 border-b-2 -mb-px ${
                  activeMenu === i
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Menu items */}
          <div className="grid md:grid-cols-3 gap-px bg-border">
            {MENU_ITEMS[activeMenu].items.map((item) => (
              <div key={item.name} className="bg-background p-8 group hover:bg-secondary transition-colors duration-300">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg text-foreground leading-snug" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}>
                    {item.name}
                  </h3>
                  <span className="text-primary text-sm font-medium ml-4 shrink-0">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ───────────────────────────────────────────────────── */}
      <section id="about" className="py-16 md:py-28 lg:py-36 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1469631423273-6995642a6a40?w=900&h=1100&fit=crop&auto=format"
                alt="Cafe with premium coffee equipment"
                className="w-full aspect-[4/5] object-cover bg-stone-300"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-background hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1774294536061-1a5dd16437d2?w=400&h=400&fit=crop&auto=format"
                  alt="Pour over coffee being prepared"
                  className="w-full h-full object-cover bg-stone-200"
                />
              </div>
            </div>
            <div className="lg:pl-8">
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Our Story</p>
              <h2 className="text-4xl md:text-5xl text-foreground leading-tight mb-8" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                A Place Built<br />
                on <em>Patience</em>.
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed text-sm">
                <p>
                  Atelier began with a single question: what does a cup of coffee feel like when nothing is rushed? We spent two years sourcing, tasting, and traveling before opening our doors in the Fitzroy neighbourhood of Melbourne.
                </p>
                <p>
                  We source green beans directly from twelve farms across Ethiopia, Colombia, and Guatemala — farmers we visit in person, whose names we know, whose stories we carry into every extraction.
                </p>
                <p>
                  Our space was designed by local architect Yuki Tanaka to feel like a private library that happens to serve extraordinary coffee. Natural timber, handmade ceramics, and morning light doing most of the work.
                </p>
              </div>
              <div className="mt-10 flex gap-12">
                <div>
                  <p className="text-3xl text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>12</p>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">Partner Farms</p>
                </div>
                <div>
                  <p className="text-3xl text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>6+</p>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">Years Serving</p>
                </div>
                <div>
                  <p className="text-3xl text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>38k</p>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">Regulars</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BEST SELLERS ────────────────────────────────────────────── */}
      <section id="best-sellers" className="py-16 md:py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">The Favourites</p>
            <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
              Best Sellers
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {BEST_SELLERS.map((item, i) => (
              <div key={item.name} className="group cursor-pointer">
                <div className="relative overflow-hidden bg-stone-200 mb-5">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-background px-3 py-1">
                    <span className="text-[10px] tracking-widest uppercase text-primary">{item.tag}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {item.name}
                  </h3>
                  <span className="text-sm text-primary font-medium">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ──────────────────────────────────────────────── */}
      <section id="experience" className="py-16 md:py-28 lg:py-36 bg-[#2D221C] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#c8a882] mb-4">Why Atelier</p>
              <h2 className="text-4xl md:text-5xl text-white leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                The Atelier<br />
                <em>Experience</em>
              </h2>
              <p className="text-[#b5a090] text-sm mt-6 leading-relaxed max-w-sm">
                We obsess over every detail so you can relax into every visit. Here is what you can always count on.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-px bg-white/10">
              {EXPERIENCE.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-[#2D221C] p-8 hover:bg-[#3d2e26] transition-colors duration-300">
                  <Icon size={20} className="text-[#c8a882] mb-5" />
                  <h3 className="text-base text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {label}
                  </h3>
                  <p className="text-[#a09080] text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── GALLERY ─────────────────────────────────────────────────── */}
      <section id="gallery" className="py-16 md:py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Atmosphere</p>
            <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
              Gallery
            </h2>
          </div>
          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
            <div className="row-span-2 overflow-hidden bg-stone-200">
              <img src={GALLERY[0].src} alt={GALLERY[0].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden bg-stone-200">
              <img src={GALLERY[1].src} alt={GALLERY[1].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden bg-stone-200">
              <img src={GALLERY[2].src} alt={GALLERY[2].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="row-span-2 overflow-hidden bg-stone-200">
              <img src={GALLERY[3].src} alt={GALLERY[3].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden bg-stone-200">
              <img src={GALLERY[4].src} alt={GALLERY[4].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden bg-stone-200">
              <img src={GALLERY[5].src} alt={GALLERY[5].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────────────────────── */}
      <section id="testimonials" className="py-16 md:py-28 lg:py-36 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Word of Mouth</p>
            <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
              What People Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-card p-8 lg:p-10">
                <div className="flex gap-0.5 mb-6">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={12} className="fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-foreground text-base leading-relaxed mb-8" style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <span className="text-xs text-muted-foreground font-medium">{t.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VISIT US ────────────────────────────────────────────────── */}
      <section id="visit-us" className="py-16 md:py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Find Us</p>
              <h2 className="text-4xl md:text-5xl text-foreground mb-12 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                Come In,<br />
                <em>You're Welcome.</em>
              </h2>
              <div className="space-y-8">
                <div className="flex gap-5">
                  <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Location</p>
                    <p className="text-sm text-foreground leading-relaxed">142 Smith Street<br />Fitzroy, Melbourne VIC 3065</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Clock size={18} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Hours</p>
                    <div className="text-sm text-foreground space-y-1">
                      <div className="flex gap-8"><span>Monday – Friday</span><span className="text-muted-foreground">7:00 am – 6:00 pm</span></div>
                      <div className="flex gap-8"><span>Saturday</span><span className="text-muted-foreground">8:00 am – 5:00 pm</span></div>
                      <div className="flex gap-8"><span>Sunday</span><span className="text-muted-foreground">8:00 am – 4:00 pm</span></div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Phone size={18} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Phone</p>
                    <a href="tel:+61391234567" className="text-sm text-foreground hover:text-primary transition-colors">+61 3 9123 4567</a>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Mail size={18} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Email</p>
                    <a href="mailto:hello@ateliercafe.com" className="text-sm text-foreground hover:text-primary transition-colors">hello@ateliercafe.com</a>
                  </div>
                </div>
              </div>
              <div className="mt-10">
                <a href="mailto:reservations@ateliercafe.com" className="inline-block bg-foreground text-primary-foreground text-xs tracking-widest uppercase px-8 py-4 hover:bg-primary transition-colors duration-200">
                  Reserve a Table
                </a>
              </div>
            </div>
            <div className="bg-stone-200 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1680528221511-e495d841c4e5?w=900&h=700&fit=crop&auto=format"
                alt="Restaurant with warm ambient lighting"
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="bg-[#2D221C] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-12 mb-14 pb-14 border-b border-white/10">
            <div>
              <h3 className="text-2xl mb-3" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, letterSpacing: "0.12em" }}>Atelier</h3>
              <p className="text-[#9a8070] text-sm leading-relaxed max-w-xs">
                A quiet space for serious coffee, honest food, and unhurried mornings in Fitzroy, Melbourne.
              </p>
              <div className="flex gap-4 mt-6">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 border border-white/20 flex items-center justify-center text-[#9a8070] hover:text-white hover:border-white/50 transition-colors duration-200">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-[#c8a882] mb-5">Navigate</p>
              <ul className="space-y-3">
                {["Menu", "About", "Experience", "Gallery", "Reserve"].map((l) => (
                  <li key={l}>
                    <a href={`#${l.toLowerCase()}`} className="text-sm text-[#9a8070] hover:text-white transition-colors duration-200">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-[#c8a882] mb-5">Contact</p>
              <div className="space-y-3 text-sm text-[#9a8070]">
                <p>142 Smith Street<br />Fitzroy, Melbourne VIC 3065</p>
                <a href="mailto:hello@ateliercafe.com" className="block hover:text-white transition-colors duration-200">hello@ateliercafe.com</a>
                <a href="tel:+61391234567" className="block hover:text-white transition-colors duration-200">+61 3 9123 4567</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#6a5548] text-xs">© 2024 Atelier Cafe. All rights reserved.</p>
            <p className="text-[#6a5548] text-xs">Fitzroy, Melbourne · Crafted with care</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
