import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Shield, Truck, CheckCircle2, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { siteData } from "../data/siteData";

const REVIEWS: { name: string; area: string; rating: number; item: string; text: string; verified: boolean }[] = [
  { name: "Keyur & Mansi Patel", area: "Sindhu Bhavan Road", rating: 5, item: "Rajwada King Bed + Royal Sofa Set", text: "Wudenza ni quality genuinely premium che. Rajwada bed ane Royal sofa set dono eka j visit ma order karya — delivery pan time par ane installation flawless. 5 stars!", verified: true },
  { name: "Dr. Harshil Shah", area: "Satellite", rating: 5, item: "Aarav Velvet 3-Seater (Custom)", text: "Custom sofa set banavyu exactly as per our drawing room dimensions. Fabric quality ane finishing top-notch. Highly recommended for Ahmedabad homes.", verified: true },
  { name: "Nidhi Desai", area: "South Bopal", rating: 5, item: "Vastraa Sliding Wardrobe + Ergo Pro Chair", text: "Vastraa wardrobe ane Ergo Pro chair — both excellent. Showroom experience was VIP-level, staff very patient. 5 stars!", verified: true },
  { name: "Rohan & Krishna Mehta", area: "Prahlad Nagar", rating: 5, item: "Onyx Statuario 6-Seater Dining", text: "Best showroom on SG Highway. Marble dining table is a showstopper; guests always ask where we bought it. Zero-cost EMI made it easy.", verified: true },
  { name: "Bharatbhai Amin", area: "Thaltej", rating: 4, item: "Teak 6-Seater Dining Set", text: "Solid teak dining set, delivery on time. Installation was quick. Only small note — support could call one extra day before installation. Overall happy.", verified: true },
  { name: "Pooja Kothari", area: "Science City", rating: 5, item: "Vastraa 3-Door Sliding Wardrobe", text: "Measurement at home was free and accurate. Wardrobe fits perfectly in our bedroom. Export-quality finish. Highly recommend.", verified: true },
  { name: "Mihir & Foram Joshi", area: "Navrangpura", rating: 5, item: "Sovereign L-Shape Lounger", text: "The L-shape lounger is absolutely beautiful and comfortable. Delivery team handled it with care. Showroom experience was top-notch.", verified: true },
  { name: "Devansh Patel", area: "Sargasan, Gandhinagar", rating: 4, item: "Executive Desk + Ergo Pro Chair", text: "Office furniture set was delivered within promised days. Good value. Exchange bonus got me a small extra discount on next purchase.", verified: true },
  { name: "Kalpit & Riddhi Shah", area: "Prahalad Nagar", rating: 5, item: "Composite Full Home Package", text: "Full home package — sofas, beds, dining, wardrobes. Interior expert guided us through 3D layout. Amazing experience.", verified: true },
  { name: "Amisha Trivedi", area: "Bodakdev", rating: 5, item: "Marble Top 4-Seater Dining", text: "Marble top feels premium and maintenance is easy with the provided care kit. Delivery polite and professional.", verified: true },
];

export default function Testimonials() {
  usePageMeta("Testimonials & Reviews | Wudenza Furniture Thaltej, Ahmedabad", "Read 420+ verified Google reviews of Ahmedabad homeowners who furnished their homes with Wudenza.");
  const [filter, setFilter] = useState("All");

  const categories = ["All Reviews", "Sofas", "Beds", "Dining", "Full Home"];

  const filtered = filter === "All Reviews" ? REVIEWS : REVIEWS.filter((r) => r.item.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="bg-obsidian">
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Testimonials</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-10">Loved by Ahmedabad Homeowners</h1>

        {/* Google rating summary */}
        <div className="bg-card gold-border rounded-2xl p-8 mb-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="text-center">
            <div className="text-7xl font-mono text-gold font-bold">4.9</div>
            <div className="flex gap-1 justify-center my-2">
              {[1,2,3,4,5].map((i) => <Star key={i} size={20} className="fill-gold text-gold" />)}
            </div>
            <div className="text-muted text-sm">420+ Verified Google Reviews</div>
          </div>
          <div className="space-y-2">
            {[
              ["5★", "91%"], ["4★", "7%"], ["3★", "2%"], ["2★", "0%"], ["1★", "0%"],
            ].map(([star, pct]) => (
              <div key={star} className="flex items-center gap-3 text-sm">
                <span className="text-ivory w-12 text-right">{star}</span>
                <div className="flex-1 h-3 bg-elevated rounded-full overflow-hidden">
                  <div className="h-full bg-gold" style={{ width: pct === "91%" ? "91%" : pct === "7%" ? "7%" : "2%" }} />
                </div>
                <span className="text-subtle w-10 text-right">{pct}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted"><Shield size={16} className="text-gold" /> 98% On-Time Delivery</div>
            <div className="flex items-center gap-2 text-muted"><CheckCircle2 size={16} className="text-gold" /> 4,800+ Homes Furnished</div>
            <div className="flex items-center gap-2 text-muted"><Truck size={16} className="text-gold" /> Free Ahmedabad Delivery</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full text-sm border transition-colors ${filter === c ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>{c}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((r) => (
            <div key={r.name} className="bg-card gold-border rounded-2xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex gap-1">
                  {Array.from({ length: r.rating }).map((_, s) => <Star key={s} size={16} className="fill-gold text-gold" />)}
                </div>
                {r.verified && <span className="text-[10px] bg-emerald-900/60 text-emerald-300 border border-emerald-700 px-2 py-0.5 rounded-full">Verified Homeowner</span>}
              </div>
              <p className="text-muted text-sm leading-relaxed mb-4 flex-1">"{r.text}"</p>
              <div>
                <div className="text-ivory font-medium">{r.name}</div>
                <div className="text-subtle text-xs">{r.area}, Ahmedabad</div>
                <div className="text-gold text-xs mt-2 font-medium">Purchased: {r.item}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted mb-4">Experience the Quality in Person</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/book-visit" className="bg-gold text-obsidian font-semibold px-7 py-3.5 rounded-md hover:bg-gold-hover transition-colors">Book Showroom Visit</Link>
            <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer" className="glass gold-border text-ivory font-semibold px-7 py-3.5 rounded-md hover:border-gold transition-colors inline-flex items-center gap-2"><MessageCircle size={18} /> WhatsApp Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}


