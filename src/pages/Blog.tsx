import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Clock, Calendar, ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

const U = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&q=80&fit=crop`;

const ARTICLES = [
  {
    id: "a1",
    category: "Living & Sofas",
    title: "How to Choose the Perfect Sofa Size & Fabric for Your Ahmedabad Living Room",
    date: "2026-11-18",
    read: "4 min read",
    img: U("1759722665610-e13e59aa117b"),
    excerpt: "Guide to sizing a sofa for your space and picking fabrics that breathe through Gujarat's heat.",
    proTip: "Measure your room doorway and ceiling height before buying — 84\" L-shape needs a wide entry in most 1500 sq. ft. homes.",
    body: (
      <div className="space-y-4 text-muted leading-relaxed">
        <p>Ahmedabad's living rooms can be either compact city flats or sprawling penthouses, so sofa sizing is the first decision. Start by measuring wall space for a 3-seater (typically 80–84\"), and remember an L-shape often needs more floor than its footprint suggests.</p>
        <h3 className="text-ivory font-semibold">L-shape vs 3+2 layout</h3>
        <p>For a 12–15 ft long wall, an L-shape plus recliner creates a cozy conversation zone. For smaller rooms, a 3-seater with two accent chairs keeps circulation open.</p>
        <h3 className="text-ivory font-semibold">Fabric for Gujarat's climate</h3>
        <p>Breathable linen-blends and performance velvet handle heat better than heavy heavy-duty fabrics. Choose light-to-mid tones in summer and richer shades in winter.</p>
      </div>
    ),
  },
  {
    id: "a2",
    category: "Wood & Durability",
    title: "Seasoned Sagwan (Teak) vs Engineered Wood: What Really Lasts 20+ Years?",
    date: "2026-11-05",
    read: "5 min read",
    img: U("1604011854873-76e939ef5a5e"),
    excerpt: "How to spot real kiln-dried wood, understand termite resistance, and calculate long-term ROI.",
    proTip: "Ask for moisture content (<12%) and milling date — seasoned wood lasts generations, MDF does not.",
    body: (
      <div className="space-y-4 text-muted leading-relaxed">
        <p>Engineered wood can look identical up close, but real seasoned hardwood is where the durability lives. Sagwan and Burma teak are naturally termite-resistant and maintain strength over decades.</p>
        <h3 className="text-ivory font-semibold">How to spot real kiln-dried wood</h3>
        <p>Check for visible grain, even finish, and solid joinery. Engineered wood often has thin veneers on particleboard cores that swell with humidity.</p>
        <h3 className="text-ivory font-semibold">Long-term ROI</h3>
        <p>A solid wood investment typically outlives engineered options by many years, making it a better value over its life even at a higher upfront price.</p>
      </div>
    ),
  },
  {
    id: "a3",
    category: "Dining & Marble",
    title: "Marble Top vs Solid Wood Dining Table: Choosing the Right Centerpiece for Your 3BHK/4BHK",
    date: "2026-10-22",
    read: "4 min read",
    img: U("1617806118233-18e1de247200"),
    excerpt: "Statuario marble maintenance tips and how to choose between 4-seater and 6-seater dining for your home.",
    proTip: "Use trivets and coasters always; marble is durable but scratches and stains with untreated acids.",
    body: (
      <div className="space-y-4 text-muted leading-relaxed">
        <p>A Statuario marble top brings a quiet luxury that matches modern interiors, while solid wood brings warmth and comfort. Marble needs care with coasters and trivets; wood benefits from polishing and wax protection.</p>
        <h3 className="text-ivory font-semibold">Room clearance and seat count</h3>
        <p>For a 3BHK, a 4-seater fits most dining spaces; a 6-seater suits larger 4BHK or open-plan rooms. Always plan clearance for chairs on both sides.</p>
      </div>
    ),
  },
  {
    id: "a4",
    category: "Storage & Wardrobes",
    title: "5 Smart Wardrobe & Storage Ideas for Modern Apartments in Thaltej & Bopal",
    date: "2026-10-10",
    read: "6 min read",
    img: U("1784651858840-0f077fad4e1e"),
    excerpt: "Sliding vs hinged wardrobes, loft storage, and soft-close German hardware for smaller city homes.",
    proTip: "In small bedrooms, sliding doors save swing space and keep the room visually lighter.",
    body: (
      <div className="space-y-4 text-muted leading-relaxed">
        <p>Modern apartments often lack built-in space, so storage design matters. Sliding-door wardrobes conserve floor space; hinged doors offer full visual access and suit wider rooms.</p>
        <h3 className="text-ivory font-semibold">Loft and modular storage</h3>
        <p>Use modular interiors with adjustable shelves, hanging rods and soft-close German hardware for smooth daily use.</p>
        <h3 className="text-ivory font-semibold">Maximizing every inch</h3>
        <p>Corbels, side cabinets and vertical storage keep clutter controlled while preserving a calm, luxury look.</p>
      </div>
    ),
  },
];

export default function Blog() {
  usePageMeta("Blog / Interior Tips | Wudenza Furniture Thaltej, Ahmedabad", "Expert interior tips for Ahmedabad homes — sofa sizing, wood vs engineered, dining tables and smart wardrobes.");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (openId) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [openId]);

  const article = ARTICLES.find((a) => a.id === openId);

  return (
    <div className="bg-obsidian">
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Blog / Interior Tips</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-10">Advice from Our Interior Team</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ARTICLES.map((a) => (
            <button key={a.id} onClick={() => setOpenId(a.id)} className="group bg-card gold-border rounded-2xl overflow-hidden text-left hover:border-gold/60 transition-colors">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={a.img} alt={a.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
                <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider bg-gold text-obsidian px-2 py-1 rounded-md">{a.category}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-subtle mb-3">
                  <span className="flex items-center gap-1"><Clock size={14} /> {a.read}</span>
                  <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
                <h2 className="font-display text-2xl text-ivory mb-2">{a.title}</h2>
                <p className="text-muted text-sm leading-relaxed mb-4">{a.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-gold text-sm font-medium">Read Full Article <ArrowRight size={16} /></span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* READER MODAL */}
      {article && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 backdrop-blur p-4">
          <div className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl gold-border bg-card p-4 sm:p-8">
            <button onClick={() => setOpenId(null)} aria-label="close" className="absolute top-4 right-4 w-10 h-10 rounded-full bg-obsidian/70 text-ivory flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors z-10">
              <span className="text-xl font-bold">X</span>
            </button>
            <img src={article.img} alt={article.title} className="w-full h-72 object-cover" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
            <div className="p-8">
              <span className="text-gold text-xs font-bold uppercase tracking-wider">{article.category}</span>
              <h2 className="font-display text-3xl text-ivory mt-2 mb-2">{article.title}</h2>
              <div className="flex items-center gap-4 text-xs text-subtle mb-6">
                <span className="flex items-center gap-1"><Clock size={14} /> {article.read}</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(article.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
              <div className="mb-6">{article.body}</div>
              <div className="bg-gold/5 gold-border rounded-xl p-5 mb-6">
                <p className="text-gold font-semibold text-sm mb-1">Designer Pro-Tip</p>
                <p className="text-muted text-sm leading-relaxed">{article.proTip}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/collections" className="bg-gold text-obsidian font-semibold px-6 py-3 rounded-md hover:bg-gold-hover transition-colors">Explore Related Collection</Link>
                <a href={`https://wa.me/919023115527?text=${encodeURIComponent(`Namaste Wudenza! Mane ye article padli che: ${article.title}. Ami interior expert na madat sevaye.`)}`} target="_blank" rel="noreferrer" className="glass gold-border text-ivory font-semibold px-6 py-3 rounded-md hover:border-gold transition-colors inline-flex items-center gap-2">
                  <MessageCircle size={18} /> Ask Interior Expert on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
