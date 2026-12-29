import { useState, useEffect, useCallback } from "react";
import { MessageCircle, X, ChevronLeft, ChevronRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&fit=crop`;

const GALLERY_IMAGES: { id: string; img: string; category: string; title: string; location: string; desc: string }[] = [
  { id: "g1", img: U("1759722665610-e13e59aa117b"), category: "Thaltej Showroom", title: "Thaltej Experience Centre — Italian Velvet Zone", location: "Ground Floor, Titanium City Arcade, Thaltej", desc: "Seating lounge featuring Aarav velvet 3-seater and Royal armchairs." },
  { id: "g2", img: U("1714872245785-674ae3038d21"), category: "Living & Sofas", title: "4BHK Penthouse Living — Sindhu Bhavan Road", location: "Sindhu Bhavan Road, Ahmedabad", desc: "Monarch L-shape recliner + Aurum marble coffee table." },
  { id: "g3", img: U("1716078585943-cb45d6c21abb"), category: "Bedrooms", title: "Master Suite — South Bopal", location: "South Bopal, Ahmedabad", desc: "Rajwada king storage bed with hydraulic lift." },
  { id: "g4", img: U("1617806118233-18e1de247200"), category: "Dining Spaces", title: "Bungalow Dining — Bodakdev", location: "Bodakdev, Ahmedabad", desc: "Onyx Statuario 6-seater marble dining with brass inlay." },
  { id: "g5", img: U("1784651858840-0f077fad4e1e"), category: "Thaltej Showroom", title: "Walk-in Wardrobe Showcase — Thaltej", location: "Thaltej Experience Centre, Ahmedabad", desc: "Vastraa 3-door sliding wardrobe with full-length mirror." },
  { id: "g6", img: U("1623177623442-979c1e42c255"), category: "Living & Sofas", title: "Executive Lounge — Prahlad Nagar", location: "Prahlad Nagar, Ahmedabad", desc: "Ergo Pro chair + Onyx lowboard TV unit." },
  { id: "g7", img: U("1797328181498-1a9bf1888184"), category: "Bedrooms", title: "Kids Room — Bopal", location: "Bopal, Ahmedabad", desc: "Little Prince kids bed with rounded safety edges." },
  { id: "g8", img: U("1577140917170-285929fb55b7"), category: "Dining Spaces", title: "3BHK Compact Dining — Prahlad Nagar", location: "Prahlad Nagar, Ahmedabad", desc: "Compact 4-seater sheesham dining set for city homes." },
  { id: "g9", img: U("1604011854873-76e939ef5a5e"), category: "Thaltej Showroom", title: "Indian Craft & Silver Zone — Thaltej", location: "Thaltej Experience Centre, Ahmedabad", desc: "Teak wood coffee table and Heritage sofa set display." },
  { id: "g10", img: U("1617806118233-18e1de247200"), category: "Bedrooms", title: "New Home Turnkey — Sargasan, Gandhinagar", location: "Sargasan, Gandhinagar", desc: "Imperial king bed + Luxe wardrobe system." },
  { id: "g11", img: U("1759722665610-e13e59aa117b"), category: "Living & Sofas", title: "Full Home Consultation — Navrangpura", location: "Navrangpura, Ahmedabad", desc: "Interior expert reviewing L-shape layout with client." },
  { id: "g12", img: U("1797328181498-1a9bf1888184"), category: "Dining Spaces", title: "Marble inlay 4-seater — Bodakdev", location: "Bodakdev, Ahmedabad", desc: "Onyx marble 4-seater with brass inlay accent." },
  { id: "g13", img: U("1784651858840-0f077fad4e1e"), category: "Bedrooms", title: "NRI Master Suite — Science City", location: "Science City, Ahmedabad", desc: "Premium walk-in wardrobe with glass doors and LED." },
  { id: "g14", img: U("1714872245785-674ae3038d21"), category: "Living & Sofas", title: "Bespoke L-shape Family Room — Mitellah", location: "Mitellah, Ahmedabad", desc: "Sovereign L-shape lounge with dual recliners." },
  { id: "g15", img: U("1716078585943-cb45d6c21abb"), category: "Bedrooms", title: "Guest Room — Thaltej Rental", location: "Thaltej, Ahmedabad", desc: "Classic queen bed in warm sheesham." },
];

export default function Gallery() {
  usePageMeta("Gallery | Wudenza Furniture Thaltej, SG Highway, Ahmedabad", "Explore Wudenza's Thaltej showroom and Ahmedabad customer home installations — living, bedroom and dining spaces.");

  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const categories = ["All", "Thaltej Showroom", "Customer Homes", "Living & Sofas", "Bedrooms", "Dining Spaces"];

  const filtered = filter === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((g) => g.category === filter);

  const goNext = useCallback(() => {
    setLightbox((prev) => (prev === null ? prev : (prev + 1) % filtered.length));
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setLightbox((prev) => (prev === null ? prev : (prev - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, goNext, goPrev]);

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div className="bg-obsidian">
      <section className="px-4 py-16 md:py-24 max-w-7xl mx-auto">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Gallery</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-8">Our Showroom & Real Installations</h1>
        <p className="text-muted text-lg mb-10 max-w-2xl">A glimpse inside the Thaltej Experience Centre and real Ahmedabad customer homes — living rooms, bedrooms & dining spaces completed by Wudenza.</p>
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full text-sm border transition-colors ${filter === c ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {filtered.map((g, i) => (
            <button key={g.id} onClick={() => setLightbox(i)} className="relative block w-full mb-6 group overflow-hidden rounded-xl gold-border">
              <img src={g.img} alt={g.title} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-110" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-gold mb-1">{g.category}</span>
                <p className="text-ivory font-display text-lg leading-tight">{g.title}</p>
                <p className="text-subtle text-xs mt-1">{g.location}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      {current && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 backdrop-blur p-3">
          <div className="relative w-full max-w-4xl max-h-[80dvh] overflow-hidden rounded-2xl gold-border">
            <img src={current.img} alt={current.title} className="w-full h-full object-contain max-h-[80vh] bg-elevated" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
            <button onClick={() => setLightbox(null)} aria-label="close" className="absolute top-4 right-4 w-10 h-10 rounded-full bg-obsidian/70 text-ivory flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors">
              <X size={22} />
            </button>
            <button onClick={goPrev} aria-label="prev" className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-obsidian/70 text-ivory flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors">
              <ChevronLeft size={22} />
            </button>
            <button onClick={goNext} aria-label="next" className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-obsidian/70 text-ivory flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors">
              <ChevronRight size={22} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-obsidian to-transparent">
              <span className="text-gold text-xs font-bold uppercase tracking-wider">{current.category}</span>
              <h3 className="font-display text-2xl text-ivory mt-1">{current.title}</h3>
              <p className="text-muted text-sm mt-1">{current.location}</p>
              <p className="text-subtle text-xs mt-2">{current.desc}</p>
              <a href={`https://wa.me/919023115527?text=${encodeURIComponent(`Namaste Wudenza! Mane ye design detail joie che: ${current.title}. Kindly share best showroom offer.`)}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 bg-gold text-obsidian font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-gold-hover transition-colors">
                <MessageCircle size={16} /> Enquire Similar Design on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
