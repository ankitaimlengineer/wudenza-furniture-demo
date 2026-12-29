import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProductCard } from "../components/product/ProductCard";
import { products } from "../data/products";

const targetDate = () => {
  const now = Date.now();
  // Always 7 days ahead from first visit (stored in sessionStorage so it stays stable during session)
  const stored = sessionStorage.getItem("wudenza_offer_end");
  if (stored) return Number(stored);
  const end = now + 7 * 24 * 60 * 60 * 1000;
  sessionStorage.setItem("wudenza_offer_end", String(end));
  return end;
};

const OFFER_END = targetDate();

export default function Offers() {
  usePageMeta("Year-End Grand Luxury Sale — Up to 40% OFF | Wudenza Furniture Ahmedabad", "Wudenza year-end luxury sale on sofas, beds, dining & wardrobes. Up to 40% OFF with free delivery in Ahmedabad & Gandhinagar.");

  const timer = useMemo(() => {
    const diff = Math.max(0, OFFER_END - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    return { d, h, m, s };
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {}, 1000);
    return () => clearInterval(iv);
  }, []);

  const combo = [
    {
      name: "2BHK Royal Living + Bedroom Combo",
      items: "3-Seater Sofa + King Storage Bed + Center Table",
      price: "₹1,48,000",
      mrp: "₹1,96,000",
      save: "₹48,000",
    },
    {
      name: "3BHK Bungalow Signature Combo",
      items: "L-Shape Lounger + 6-Seater Marble Dining + King Bed",
      price: "₹2,45,000",
      mrp: "₹3,30,000",
      save: "₹85,000",
    },
    {
      name: "NRI / New Home Turnkey Package",
      items: "Complete Living + Dining + 2 Bedrooms",
      price: "Custom Quote",
      mrp: "",
      save: "Extra 10% Festive Privilege",
    },
  ];

  const limited = products.filter((p) => p.badge === "Limited Offer").slice(0, 8);

  const comboWaText = (n: string, p: string) => `Namaste Wudenza! Mane ${n} combo package vishe detail joie che. Price: ${p}. Kindly share showroom offer details.`;

  return (
    <div className="bg-obsidian">
      {/* HERO + COUNTDOWN */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden px-4 py-20 md:py-32 max-w-7xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/60 to-obsidian/20" />
        <div className="relative z-10 max-w-3xl">
          <span className="text-gold text-xs tracking-[0.3em] uppercase border border-gold/40 px-3 py-1 rounded-full mb-6 inline-block">Year-End Grand Luxury Sale</span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mb-6 leading-[1.05]">Up to 40% OFF</h1>
          <p className="text-muted text-lg mb-8 max-w-lg">
            On Sofas, Beds & Dining Sets + Free White-Glove Delivery in Ahmedabad & Gandhinagar. Limited-time festive privilege at our Thaltej SG Highway showroom.
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 mb-10 max-w-sm sm:max-w-none">
            {["d", "h", "m", "s"].map((unit) => {
              const val = timer[unit as keyof typeof timer];
              return (
                <div key={unit} className="flex flex-col items-center min-w-[70px]">
                  <span className="text-gold font-mono text-xl sm:text-4xl md:text-5xl font-bold">{String(val).padStart(2, "0")}</span>
                  <span className="text-subtle text-xs uppercase tracking-wider mt-1">
                    {unit === "d" ? "Days" : unit === "h" ? "Hours" : unit === "m" ? "Minutes" : "Seconds"}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/collections" className="bg-gold hover:bg-gold-hover text-obsidian font-semibold px-7 py-3.5 rounded-md transition-colors">Shop the Sale</Link>
            <a href="https://wa.me/919023115527?text=Namaste%20Wudenza!%20Mane%20year-end%20offer%20joie%20che." target="_blank" rel="noreferrer" className="glass gold-border text-ivory font-semibold px-7 py-3.5 rounded-md hover:border-gold transition-colors">Claim on WhatsApp</a>
          </div>
        </div>
      </section>

      {/* OFFER SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <span className="text-gold text-xs tracking-[0.3em] uppercase">Active Offers</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-ivory mt-3">Luxury Savings for Your Home</h2>
        </div>

        {/* 1. Flat Discounts */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1 h-12 bg-gold" />
            <h3 className="font-display text-3xl text-ivory">Festive & Showroom Flat Discounts</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card gold-border rounded-2xl p-8">
              <span className="text-gold text-xs font-bold uppercase mb-2 block">Up to 40% OFF</span>
              <h4 className="text-2xl font-display text-ivory mb-3">Sofas, Beds & Dining Sets</h4>
              <p className="text-muted mb-6">Flat festive discounts on all sofas, beds & dining sets across every subcategory.</p>
              <ul className="space-y-2 text-sm text-muted">
                <li>✓ Free White-Glove Delivery in Ahmedabad & Gandhinagar</li>
                <li>✓ 3–4 day delivery on in-stock items</li>
                <li>✓ Valid across 3-Seater, King, Marble Dining & more</li>
              </ul>
            </div>
            <div className="bg-gold/5 gold-border rounded-2xl p-8 border-2">
              <span className="text-gold text-xs font-bold uppercase mb-2 block">Flash Deal</span>
              <h4 className="text-2xl font-display text-ivory mb-3">Weekend Special</h4>
              <p className="text-muted mb-6">Extra 5% OFF on full-home purchases made this weekend at the showroom.</p>
              <ul className="space-y-2 text-sm text-muted">
                <li>✓ Ends Sunday 8:30 PM</li>
                <li>✓ Cannot be clubbed with exchange</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Combo Packages */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1 h-12 bg-gold" />
            <h3 className="font-display text-3xl text-ivory">Home Combo Packages</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {combo.map((c) => (
              <div key={c.name} className="bg-card gold-border rounded-2xl p-6 flex flex-col">
                <span className="text-gold text-xs font-bold uppercase mb-2 block">Combo Offer</span>
                <h4 className="font-display text-xl text-ivory mb-2">{c.name}</h4>
                <p className="text-muted text-sm mb-3">{c.items}</p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-gold font-bold text-2xl">{c.price}</span>
                  {c.mrp && <span className="text-subtle line-through text-sm">{c.mrp}</span>}
                  <span className="text-amber-400 text-xs font-bold">{c.save}</span>
                </div>
                <a
                  href={`https://wa.me/919023115527?text=${encodeURIComponent(comboWaText(c.name, c.price))}`}
                  target="_blank" rel="noreferrer"
                  className="w-full text-center bg-gold text-obsidian font-semibold text-sm py-2.5 rounded-md hover:bg-gold-hover transition-colors"
                >
                  Claim Combo on WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Exchange Bonus */}
        <div className="mb-20">
          <div className="bg-card gold-border rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="text-5xl text-gold mb-6 md:mb-0 md:w-1/3">♻</div>
            <div className="md:w-2/3">
              <h3 className="font-display text-3xl text-ivory mb-4">Old Furniture Exchange Bonus</h3>
              <p className="text-muted mb-6">Trade in your old sofa, bed or dining set and get up to <span className="text-gold font-bold">₹18,000 instant exchange bonus</span> plus free pickup in Ahmedabad.</p>
              <a href="https://wa.me/919023115527?text=Namaste%20Wudenza!%20Mane%20old%20furniture%20exchange%20value%20check%20karva%20che." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gold font-semibold hover:text-gold-hover">Check Exchange Value on WhatsApp</a>
            </div>
          </div>
        </div>

        {/* 4. Zero-Cost EMI */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-gold/20 to-card gold-border rounded-2xl p-8 md:p-12 border-2">
            <div className="flex flex-wrap gap-4 md:gap-8 items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold text-obsidian flex items-center justify-center font-bold text-xl">0%</div>
                <div><h4 className="font-display text-2xl text-ivory">Zero-Cost EMI</h4><p className="text-muted text-sm">Up to 9 months interest-free</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold text-obsidian flex items-center justify-center font-bold text-xl">₹0</div>
                <div><h4 className="font-display text-2xl text-ivory">Zero Down Payment</h4><p className="text-muted text-sm">On select cards at showroom</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold text-obsidian flex items-center justify-center font-bold text-xl">✓</div>
                <div><h4 className="font-display text-2xl text-ivory">Instant Approval</h4><p className="text-muted text-sm">At Thaltej showroom only</p></div>
              </div>
            </div>
            <div className="pt-6 border-t border-gold/20 text-center md:text-left">
              <p className="text-muted mb-4">Available on all credit cards & select debit cards. Walk into our Thaltej SG Highway showroom for instant EMI approval.</p>
              <Link to="/collections" className="bg-gold text-obsidian font-semibold px-6 py-2.5 rounded-md hover:bg-gold-hover transition-colors text-sm">Shop Now on EMI</Link>
            </div>
          </div>
        </div>

        {/* FEATURED OFFER PRODUCTS */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-gold text-xs tracking-[0.3em] uppercase">Featured Deals</span>
              <h2 className="font-display text-3xl text-ivory mt-2">Limited Offer Products</h2>
            </div>
            <Link to="/collections" className="text-gold text-sm font-medium hover:text-gold-hover">View All →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {limited.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
