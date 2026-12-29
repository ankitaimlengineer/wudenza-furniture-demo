import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Star, ChevronRight, MessageCircle, Truck, Shield, Wrench, RefreshCw } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { useStore } from "../context/StoreContext";
import { products } from "../data/products";
import { ProductCard } from "../components/product/ProductCard";

const formatINR = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { isInWishlist, toggleWishlist, addRecentlyViewed, recentlyViewedIds } = useStore();

  const [activeImg, setActiveImg] = useState(0);
  const [material, setMaterial] = useState(product?.materials[0] || "");
  const [size, setSize] = useState(product?.sizes[0] || "");
  const [downPct, setDownPct] = useState(0);
  const [tenure, setTenure] = useState(6);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setMaterial(product.materials[0] || "");
      setSize(product.sizes[0] || "");
      setActiveImg(0);
    }
  }, [product?.id]);

  usePageMeta(product ? `${product.name} | Wudenza Furniture Ahmedabad` : "Product Not Found | Wudenza Furniture");

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-gold mb-4">Product Not Found</h1>
        <p className="text-muted mb-6">The product you're looking for doesn't exist.</p>
        <Link to="/collections" className="bg-gold text-obsidian font-semibold px-6 py-3 rounded-md">Back to Collections</Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const recentProducts = products.filter((p) => recentlyViewedIds.includes(p.id) && p.id !== product.id).slice(0, 4);

  const emiCalc = useMemo(() => {
    const price = product.price;
    const down = Math.round(price * (downPct / 100));
    const loan = price - down;
    let rate = 0;
    if (tenure > 9) rate = 0.12; // 12% p.a. reducing for 12/18/24
    const monthlyRate = rate / 12;
    let emi = 0;
    if (monthlyRate === 0) emi = loan / tenure;
    else emi = (loan * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
    const total = emi * tenure + down;
    const noCost = tenure <= 9;
    return { down, loan, emi: Math.round(emi), total: Math.round(total), noCost };
  }, [product.price, downPct, tenure]);

  const waText = `Namaste Wudenza! Mane aa product vishe detail ane best showroom offer janvu che:\n• Product: ${product.name}\n• Selected Material: ${material}\n• Selected Size: ${size}\n• Price: ₹${product.price.toLocaleString("en-IN")} (MRP ₹${product.mrp.toLocaleString("en-IN")})`;
  const waUrl = `https://wa.me/919023115527?text=${encodeURIComponent(waText)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-muted mb-6 flex flex-wrap items-center gap-1">
        <Link to="/" className="hover:text-gold">Home</Link><ChevronRight size={12} />
        <Link to="/collections" className="hover:text-gold">Collections</Link><ChevronRight size={12} />
        <Link to={`/collections/${product.category.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-gold">{product.category}</Link><ChevronRight size={12} />
        <span className="text-ivory">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden gold-border group">
            <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="eager" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent pointer-events-none" />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-gold text-obsidian text-xs font-bold px-3 py-1 rounded-md">{product.badge}</span>
            )}
            <button onClick={() => toggleWishlist(product.id)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-obsidian/60 backdrop-blur flex items-center justify-center hover:bg-obsidian transition-colors">
              <Heart size={18} className={wishlisted ? "fill-gold text-gold" : "text-ivory"} />
            </button>
          </div>
           <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {product.images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`w-20 h-20 rounded-lg overflow-hidden gold-border transition-all ${activeImg === i ? "border-gold ring-2 ring-gold/40" : "opacity-70 hover:opacity-100"}`}>
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="text-[11px] uppercase tracking-widest text-subtle mb-2">{product.category} · {product.subcategory}</div>
          <div className="flex items-center gap-2 mb-3">
            <Star size={16} className="fill-gold text-gold" />
            <span className="text-ivory font-medium">{product.rating}</span>
            <span className="text-muted text-sm">• {product.reviewCount} Verified Reviews</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mb-4">{product.name}</h1>

          <div className="flex flex-wrap items-baseline gap-2 mb-2">
            <span className="text-gold font-bold text-3xl">{formatINR(product.price)}</span>
            <span className="text-subtle line-through text-lg">{formatINR(product.mrp)}</span>
            <span className="bg-gold/15 text-gold text-xs font-bold px-2 py-1 rounded-md">{product.discountPercent}% OFF</span>
          </div>
          <p className="text-muted text-sm mb-6">Inclusive of GST • Free Delivery in Ahmedabad</p>

          {/* Material selector */}
          <div className="mb-5">
            <div className="text-sm text-ivory font-medium mb-2">Material</div>
            <div className="flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <button key={m} onClick={() => setMaterial(m)} className={`px-4 py-2 rounded-md text-sm border transition-colors ${material === m ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="mb-5">
            <div className="text-sm text-ivory font-medium mb-2">Size / Variant</div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`px-4 py-2 rounded-md text-sm border transition-colors ${size === s ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>
                  {s}
                </button>
              ))}
            </div>
            <p className="text-muted text-xs mt-2">Dimensions: {product.dimensions}</p>
            <p className="text-subtle text-xs mt-1">Custom dimensions & 150+ fabric shades available at our Thaltej showroom.</p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <a href={waUrl} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-obsidian font-semibold py-3.5 rounded-md transition-colors">
              <MessageCircle size={18} /> Enquire on WhatsApp
            </a>
            <Link to={`/book-visit?product=${encodeURIComponent(product.name)}`} className="flex-1 flex items-center justify-center gap-2 glass gold-border text-ivory font-semibold py-3.5 rounded-md hover:border-gold transition-colors">
              Book Showroom Visit
            </Link>
          </div>
          <button onClick={() => toggleWishlist(product.id)} className="w-full flex items-center justify-center gap-2 border border-gold/30 text-ivory py-3 rounded-md hover:border-gold transition-colors text-sm">
            <Heart size={16} className={wishlisted ? "fill-gold text-gold" : ""} />
            {wishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
          </button>
        </div>
      </div>

      {/* EMI Calculator */}
      <section className="mt-12 bg-card gold-border rounded-2xl p-6 md:p-8">
        <h3 className="font-display text-2xl text-gold mb-6">EMI Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2"><span className="text-muted">Down Payment</span><span className="text-ivory font-medium">{downPct}% ({formatINR(emiCalc.down)})</span></div>
              <div className="flex gap-2">
                {[0, 10, 20, 30].map((p) => (
                  <button key={p} onClick={() => setDownPct(p)} className={`flex-1 py-2 rounded-md text-sm border transition-colors ${downPct === p ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>{p}%</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted mb-2">Tenure (months)</div>
              <div className="flex gap-2 flex-wrap">
                {[3, 6, 9, 12, 18, 24].map((t) => (
                  <button key={t} onClick={() => setTenure(t)} className={`px-4 py-2 rounded-md text-sm border transition-colors ${tenure === t ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>{t}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-elevated rounded-xl p-6 gold-border">
            {emiCalc.noCost && (
              <div className="inline-block bg-gold/15 text-gold text-xs font-bold px-3 py-1 rounded-full mb-4">0% No-Cost EMI</div>
            )}
            {!emiCalc.noCost && (
              <div className="inline-block bg-amber-700/30 text-amber-300 text-xs font-bold px-3 py-1 rounded-full mb-4">12% p.a. reducing rate</div>
            )}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted">Product Price</span><span className="text-ivory">{formatINR(product.price)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Down Payment</span><span className="text-ivory">{formatINR(emiCalc.down)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Loan Amount</span><span className="text-ivory">{formatINR(emiCalc.loan)}</span></div>
              <div className="flex justify-between items-baseline pt-3 border-t border-gold/20">
                <span className="text-ivory font-semibold">Monthly EMI</span>
                <span className="text-gold font-bold text-2xl">{formatINR(emiCalc.emi)}/mo</span>
              </div>
              <div className="flex justify-between"><span className="text-muted">Total Payable</span><span className="text-ivory">{formatINR(emiCalc.total)}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery/Warranty/Description */}
      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-display text-2xl text-gold mb-4">Delivery, Warranty & Craftsmanship</h3>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex gap-3"><Truck size={18} className="text-gold shrink-0" />{product.deliveryTime}</li>
            <li className="flex gap-3"><Shield size={18} className="text-gold shrink-0" />{product.warranty}</li>
            <li className="flex gap-3"><Wrench size={18} className="text-gold shrink-0" />Free Installation by Wudenza Technicians</li>
            <li className="flex gap-3"><RefreshCw size={18} className="text-gold shrink-0" />Old Furniture Exchange Bonus Available</li>
          </ul>
          <p className="text-muted text-sm leading-relaxed mt-6">{product.description}</p>
        </div>
        <div className="bg-card gold-border rounded-xl p-6">
          <h4 className="text-ivory font-semibold mb-3">Highlights</h4>
          <ul className="space-y-2 text-sm text-muted">
            {product.materials.map((m) => <li key={m}>• Premium {m}</li>)}
            <li>• Dimensions: {product.dimensions}</li>
            <li>• {product.sizes.length} size options + custom</li>
            <li>• {product.reviewCount}+ verified reviews ({product.rating}★)</li>
          </ul>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h3 className="font-display text-3xl text-ivory mb-6">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-16">
          <h3 className="font-display text-3xl text-ivory mb-6">Recently Viewed</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProducts.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}