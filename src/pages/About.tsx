import { Link } from "react-router-dom";
import { Truck, CheckCircle2, Shield, Coffee } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta("About Us | Wudenza Furniture & Interior Thaltej, SG Highway, Ahmedabad", "About Wudenza Furniture & Interior — Ahmedabad's trusted luxury furniture showroom on SG Highway with 15+ years of craftsmanship.");

  const stats = [
    ["15+", "Years of Craftsmanship"],
    ["4,800+", "Happy Ahmedabad & Gujarat Homes"],
    ["350+", "Bespoke Designs & 150+ Fabric Options"],
    ["4.9★", "Google Rating (420+ Reviews)"],
  ];

  const materials = [
    { title: "Seasoned Sagwan & Burma Teak", desc: "Termite-resistant, kiln-dried hardwood frames built for generations of Indian homes." },
    { title: "High-Density 40D Foam", desc: "Sleepwell-grade memory foam that holds its shape for years, not months." },
    { title: "Italian Statuario Marble", desc: "Genuine marble tops with brass inlay, hand-polished for a showroom finish." },
    { title: "German Hardware", desc: "Soft-close hinges, hydraulic lifts and precision drawer runners." },
  ];

  const pillars = [
    { title: "Heirloom Quality", desc: "Solid wood frames & premium upholstery meant to last a lifetime.", icon: <Shield size={20} className="text-gold" /> },
    { title: "100% Customisation", desc: "Choose fabric, leatherette, polish shade and exact dimensions.", icon: <Coffee size={20} className="text-gold" /> },
    { title: "Factory-Direct Prices", desc: "No middleman markups — luxury showroom prices you can actually afford.", icon: <Truck size={20} className="text-gold" /> },
    { title: "Ahmedabad Service", desc: "Free delivery, installation & old-furniture exchange across the city.", icon: <CheckCircle2 size={20} className="text-gold" /> },
  ];

  return (
    <div className="bg-obsidian">
      {/* HERO */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden px-4 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/60 to-obsidian/20" />
        <div className="relative z-10 max-w-3xl">
          <span className="text-gold text-xs tracking-[0.3em] uppercase border border-gold/40 px-3 py-1 rounded-full mb-6 inline-block">Our Story</span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mb-6 leading-[1.05]">Crafted in Ahmedabad, <br className="hidden md:block" />Loved Across Gujarat</h1>
          <p className="text-muted text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            Wudenza Furniture & Interior is Thaltej, SG Highway's trusted destination for heirloom-quality Sagwan wood furniture and Italian-inspired luxury interiors. Every piece is handcrafted in our own workshops and finished to match your space — not a template, not imported stock.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/book-visit" className="bg-gold hover:bg-gold-hover text-obsidian font-semibold px-7 py-3.5 rounded-md transition-colors">Book Showroom Visit</Link>
            <Link to="/collections" className="glass gold-border text-ivory font-semibold px-7 py-3.5 rounded-md hover:border-gold transition-colors">Explore Collections</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-y border-gold/10">
        <div className="flex flex-wrap justify-center gap-8 text-center">
          {stats.map(([val, label]) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span className="text-gold font-mono text-4xl md:text-5xl font-bold">{val}</span>
              <span className="text-muted text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CRAFTSMANSHIP */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Craftsmanship</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-ivory mt-3 mb-6">Materials That Last Generations</h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              We use seasoned Sagwan and Burma teak — termite-resistant, kiln-dried and hand-sanded. Upholstery ranges from Italian velvet to breathable linen, and our marble tops are genuine Statuario with brass inlay. Nothing is MDF, nothing is veneer shortcut.
            </p>
            <div className="space-y-4">
              {materials.map((m) => (
                <div key={m.title} className="flex gap-3 text-sm text-muted">
                  <span className="text-gold shrink-0 mt-0.5">✓</span>
                  <div>
                    <div className="text-ivory font-medium">{m.title}</div>
                    <div className="text-subtle text-xs">{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden gold-border">
            <img src="https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=800&q=80&fit=crop" alt="Workshop" className="w-full h-full object-cover" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=800&q=80&fit=crop"; }} />
          </div>
        </div>
      </section>

      {/* WHY WUDENZA */}
      <section className="max-w-7xl mx-auto px-4 py-20 bg-card/30 rounded-3xl gold-border border">
        <div className="text-center mb-12">
          <span className="text-gold text-xs tracking-[0.3em] uppercase">Compare</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-ivory mt-3">Wudenza vs Regular Furniture Stores</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-card gold-border rounded-2xl p-6 text-center hover:border-gold/60 transition-colors">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">{p.icon}</div>
              <h4 className="font-display text-xl text-gold mb-2">{p.title}</h4>
              <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mb-6">Visit Our Thaltej Experience Centre</h2>
        <p className="text-muted text-lg mb-10 max-w-2xl mx-auto">Ground Floor, Titanium City Arcade, Near Thaltej Cross Road, SG Highway, Ahmedabad.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/book-visit" className="bg-gold hover:bg-gold-hover text-obsidian font-semibold px-7 py-3.5 rounded-md transition-colors">Book VIP Visit</Link>
          <Link to="/collections" className="glass gold-border text-ivory font-semibold px-7 py-3.5 rounded-md hover:border-gold transition-colors">Shop Collections</Link>
        </div>
      </section>
    </div>
  );
}
