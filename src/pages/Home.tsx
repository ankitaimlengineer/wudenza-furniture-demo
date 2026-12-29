import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, MapPin, Clock, ChevronRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProductCard } from "../components/product/ProductCard";
import { products } from "../data/products";
import { siteData, navCollections } from "../data/siteData";

const U = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&q=80&fit=crop`;

const heroImg = U("1759722665610-e13e59aa117b");
const showroomImg = U("1714872245785-674ae3038d21");

const categoryImages: Record<string, string> = {
  sofas: U("1759722665610-e13e59aa117b"),
  beds: U("1716078585943-cb45d6c21abb"),
  dining: U("1617806118233-18e1de247200"),
  wardrobes: U("1784651858840-0f077fad4e1e"),
  "tv-units-living": U("1714872245785-674ae3038d21"),
  "office-furniture": U("1623177623442-979c1e42c255"),
};

const categoryStartPrice: Record<string, string> = {
  sofas: "Starting ₹38,000",
  beds: "Starting ₹35,000",
  dining: "Starting ₹30,000",
  wardrobes: "Starting ₹42,000",
  "tv-units-living": "Starting ₹18,000",
  "office-furniture": "Starting ₹16,000",
};

export default function Home() {
  usePageMeta("Wudenza Furniture & Interior | Luxury Furniture Showroom in Thaltej, SG Highway, Ahmedabad", "Premium luxury furniture showroom in Thaltej, SG Highway, Ahmedabad. Handcrafted sofas, beds, marble dining, wardrobes & office furniture.");

  const [tab, setTab] = useState("All");
  const bestsellers = products.filter((p) => p.isBestseller);
  const filtered = tab === "All" ? bestsellers.slice(0, 8) : bestsellers.filter((p) => p.category === tab).slice(0, 8);

  const tabs = ["All", "Sofas", "Beds", "Dining", "Wardrobes"];

  const pillars = [
    { title: "Seasoned Sagwan & Teak Wood", desc: "Termite-resistant, kiln-dried hardwood built to last generations." },
    { title: "100% Customisation", desc: "Choose fabric, leatherette, polish & exact room dimensions." },
    { title: "Factory-Direct Showroom Prices", desc: "Luxury without middleman markups — straight from our factory." },
    { title: "5-Year Structural Warranty", desc: "Plus free white-glove delivery across Ahmedabad & Gandhinagar." },
    { title: "Zero-Cost EMI & Exchange", desc: "No-cost EMI up to 24 months + old furniture exchange bonus." },
    { title: "12,000+ Sq. Ft. Experience Centre", desc: "Walk through fully dressed rooms at our Thaltej showroom." },
  ];

  const testimonials = [
    { name: "Keyur & Mansi Patel", area: "Sindhu Bhavan Road", text: "Wudenza ni quality genuinely premium che. Rajwada bed ane Onyx dining table dono eka j visit ma order karya — delivery pan time par ane installation flawless." },
    { name: "Dr. Harshil Shah", area: "Satellite", text: "Custom sofa set banavyu exactly as per our drawing room dimensions. Fabric quality ane finishing top-notch. Highly recommended for Ahmedabad homes." },
    { name: "Nidhi Desai", area: "Bopal", text: "Vastraa wardrobe ane Ergo Pro chair — both excellent. Showroom experience was VIP-level, staff very patient. 5 stars!" },
    { name: "Rohan Mehta", area: "Prahlad Nagar", text: "Best showroom on SG Highway. Marble dining table is a showstopper; guests always ask where we bought it." },
  ];

  return (
    <div className="bg-obsidian">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <img src={heroImg} alt="Wudenza showroom" className="absolute inset-0 w-full h-full object-cover" loading="eager" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=1200&q=80&fit=crop"; }} />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] tracking-[0.3em] text-gold border border-gold/40 px-4 py-1.5 rounded-full mb-6">THALTEJ, SG HIGHWAY • AHMEDABAD'S PREMIER SHOWROOM</span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-7xl text-ivory leading-[1.05] mb-6">
              Crafted for <span className="italic text-gold">Royal</span> Gujarati Homes
            </h1>
            <p className="text-muted text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Bespoke Italian-inspired Sofas, Solid Sagwan Beds, Statuario Marble Dining & Modular Wardrobes — handcrafted to fit your space & style.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/collections" className="bg-gold hover:bg-gold-hover text-obsidian font-semibold px-7 py-3.5 rounded-md transition-colors">Explore Collections</Link>
              <Link to="/book-visit" className="glass gold-border text-ivory font-semibold px-7 py-3.5 rounded-md hover:border-gold transition-colors">Book Showroom Visit</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <span>4.9★ Google Rating (420+ Reviews)</span>
              <span>•</span>
              <span>15+ Years Legacy</span>
              <span>•</span>
              <span>Free Delivery in Ahmedabad</span>
              <span>•</span>
              <span>0% EMI Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-gold text-xs tracking-[0.3em] uppercase">Collections</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mt-3">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {navCollections.map((c) => (
            <Link key={c.slug} to={`/collections/${c.slug}`} className="group relative overflow-hidden rounded-xl gold-border aspect-[4/5]">
              <img src={categoryImages[c.slug]} alt={c.label} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=1200&q=80&fit=crop"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-2xl text-ivory">{c.label}</h3>
                <p className="text-gold text-sm mt-1">{categoryStartPrice[c.slug]}</p>
                <p className="text-muted text-xs mt-1">{c.subs.length} subcategories</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Masterpieces</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mt-3">Best-Selling Masterpieces</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-full text-sm border transition-colors ${tab === t ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-10">
          <Link to="/collections" className="inline-flex items-center gap-2 text-gold hover:text-gold-hover font-medium">
            View All 42+ Designs <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="relative overflow-hidden rounded-2xl gold-border bg-gradient-to-br from-card to-elevated p-8 md:p-14">
          <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 20% 50%, #D4AF37 0%, transparent 50%)" }} />
          <div className="relative z-10 max-w-3xl">
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Year-End Grand Showroom Sale</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mt-3 mb-4">Up to 40% OFF</h2>
            <ul className="text-muted space-y-1 mb-6 text-sm md:text-base">
              <li>• Extra Exchange Bonus up to ₹15,000</li>
              <li>• No-Cost EMI on all furniture</li>
              <li>• Free White-Glove Delivery across Ahmedabad & Gandhinagar</li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link to="/offers" className="bg-gold hover:bg-gold-hover text-obsidian font-semibold px-6 py-3 rounded-md transition-colors">View All Offers</Link>
              <a href="https://wa.me/919023115527?text=Namaste%20Wudenza!%20Mane%20year-end%20offer%20vishe%20detail%20joie%20che." target="_blank" rel="noreferrer" className="glass gold-border text-ivory font-semibold px-6 py-3 rounded-md hover:border-gold transition-colors flex items-center gap-2">
                <MessageCircle size={16} /> Claim Offer on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-gold text-xs tracking-[0.3em] uppercase">Why Wudenza</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mt-3">Crafted for Generations</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-card gold-border rounded-xl p-6 hover:border-gold/60 transition-colors">
              <h3 className="font-display text-xl text-gold mb-2">{p.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS + GOOGLE RATING */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-card gold-border rounded-2xl p-8 flex flex-col items-center justify-center text-center">
            <div className="text-6xl font-display text-gold">4.9</div>
            <div className="flex gap-1 my-3">
              {[1,2,3,4,5].map((i) => <Star key={i} size={20} className="fill-gold text-gold" />)}
            </div>
            <div className="text-ivory font-semibold">Based on 420+ Verified Ahmedabad Homeowners</div>
            <div className="text-muted text-xs mt-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[10px] font-bold text-blue-600">G</span>
              Google Rating
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card gold-border rounded-xl p-6">
                <div className="flex gap-1 mb-3">
                  {[1,2,3,4,5].map((i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
                </div>
                <p className="text-muted text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="text-ivory font-medium text-sm">{t.name}</div>
                <div className="text-subtle text-xs">{t.area}, Ahmedabad</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-8">
          <Link to="/testimonials" className="text-gold hover:text-gold-hover text-sm font-medium">Read All Reviews →</Link>
        </div>
      </section>

      {/* SHOWROOM VISIT */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden gold-border aspect-[4/3]">
            <img src={showroomImg} alt="Wudenza showroom" className="w-full h-full object-cover" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=1200&q=80&fit=crop"; }} />
          </div>
          <div>
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Visit Us</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mt-3 mb-6">Our Thaltej Showroom</h2>
            <div className="space-y-3 text-muted mb-6">
              <div className="flex gap-3"><MapPin size={18} className="text-gold shrink-0 mt-0.5" /><span>{siteData.address}</span></div>
              <div className="flex gap-3"><Clock size={18} className="text-gold shrink-0" /><span>{siteData.timings} · Valet Parking Available</span></div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/book-visit" className="bg-gold hover:bg-gold-hover text-obsidian font-semibold px-6 py-3 rounded-md transition-colors">Book VIP Showroom Visit</Link>
              <a href="https://maps.google.com/?q=Ground+Floor+Titanium+City+Arcade+Thaltej+SG+Highway+Ahmedabad" target="_blank" rel="noreferrer" className="glass gold-border text-ivory font-semibold px-6 py-3 rounded-md hover:border-gold transition-colors">Get Directions</a>
              <a href={siteData.telUrl} className="glass gold-border text-ivory font-semibold px-6 py-3 rounded-md hover:border-gold transition-colors">Call {siteData.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}