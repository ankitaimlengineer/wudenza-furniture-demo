import { Link } from "react-router-dom";
import { Heart, Star, MessageCircle } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import type { Product } from "../../data/products";

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const badgeStyle: Record<string, string> = {
  Bestseller: "bg-gold text-obsidian",
  New: "bg-emerald-600 text-ivory border border-gold/40",
  "Limited Offer": "bg-amber-700 text-ivory",
};

export function ProductCard({ product }: { product: Product }) {
  const { isInWishlist, toggleWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const emi = Math.round(product.price / 24);
  const waText = `Namaste Wudenza! Mane aa product vishe detail joie che: ${product.name} (Price: ${formatINR(product.price)}).`;
  const waUrl = `https://wa.me/919023115527?text=${encodeURIComponent(waText)}`;

  return (
    <div className="group bg-card gold-border rounded-xl overflow-hidden hover:border-gold/60 transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden aspect-[4/3]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
        </Link>
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${badgeStyle[product.badge]}`}>
            {product.badge}
          </span>
        )}
        {product.discountPercent > 0 && (
          <span className="absolute bottom-3 left-3 bg-gold text-obsidian text-[10px] font-bold px-2 py-0.5 rounded-md">
            {product.discountPercent}% OFF
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-obsidian/60 backdrop-blur flex items-center justify-center hover:bg-obsidian transition-colors"
          aria-label="wishlist"
        >
          <Heart size={16} className={wishlisted ? "fill-gold text-gold" : "text-ivory"} />
        </button>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-subtle">{product.category} · {product.materials[0]}</div>
        <Link to={`/product/${product.slug}`} className="text-ivory font-display text-lg leading-tight break-words hover:text-gold transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center gap-1.5 text-sm">
          <Star size={14} className="fill-gold text-gold" />
          <span className="text-ivory font-medium">{product.rating}</span>
          <span className="text-muted text-xs">({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-gold font-bold text-xl">{formatINR(product.price)}</span>
          <span className="text-subtle line-through text-sm">{formatINR(product.mrp)}</span>
        </div>
        <div className="text-xs text-muted">EMI from {formatINR(emi)}/mo</div>
        <div className="mt-auto pt-3 flex gap-2">
          <Link to={`/product/${product.slug}`} className="flex-1 text-center text-sm font-medium py-2 rounded-md gold-border text-ivory hover:bg-gold hover:text-obsidian transition-colors">
            View Details
          </Link>
          <a href={waUrl} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-md bg-gold/10 border border-gold/30 text-gold hover:bg-gold hover:text-obsidian transition-colors" aria-label="whatsapp enquire">
            <MessageCircle size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
