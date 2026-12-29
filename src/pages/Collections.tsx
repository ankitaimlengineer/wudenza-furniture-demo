import { useState, useMemo, useEffect } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProductCard } from "../components/product/ProductCard";
import { products } from "../data/products";
import { navCollections } from "../data/siteData";

const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
const unslug = (s: string) => s.replace(/-/g, " ");

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹40,000", min: 0, max: 40000 },
  { label: "₹40,000 – ₹75,000", min: 40000, max: 75000 },
  { label: "₹75,000 – ₹1,10,000", min: 75000, max: 110000 },
  { label: "Above ₹1,10,000", min: 110000, max: Infinity },
];

const materials = ["Sagwan Teak Wood", "Sheesham Wood", "Italian Velvet", "Leatherette", "Italian Marble", "Fabric", "Linen Fabric", "Mesh", "Engineered Wood", "Velour Fabric"];

export default function Collections() {
  const { category, subcategory } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";

  const [search, setSearch] = useState(q);
  const [sort, setSort] = useState("popularity");
  const [priceIdx, setPriceIdx] = useState(0);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selMaterials, setSelMaterials] = useState<string[]>([]);
  const [selSizes, setSelSizes] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => { setSearch(q); }, [q]);

  const catInfo = navCollections.find((c) => c.slug === category);
  const catName = catInfo?.label || (category ? category.replace(/-/g, " ") : "All Collections");
  const subName = subcategory ? unslug(subcategory) : null;

  usePageMeta(
    category ? `${catName} in Ahmedabad | Wudenza Furniture` : "Luxury Furniture Collections | Wudenza Furniture Ahmedabad",
    "Browse premium sofas, beds, dining, wardrobes and more."
  );

  const allSizes = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => p.sizes.forEach((x) => s.add(x)));
    return Array.from(s);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category) list = list.filter((p) => p.category.toLowerCase().replace(/\s+/g, "-") === category || (catInfo && p.category === catInfo.label));
    if (subcategory) {
      const target = unslug(subcategory).toLowerCase();
      list = list.filter((p) => p.subcategory.toLowerCase() === target);
    }
    if (q.trim()) {
      const t = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(t) || p.category.toLowerCase().includes(t) || p.subcategory.toLowerCase().includes(t));
    }
    if (search.trim() && search !== q) {
      const t = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(t));
    }
    const pr = priceRanges[priceIdx];
    list = list.filter((p) => p.price >= pr.min && p.price <= pr.max);
    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice));
    if (selMaterials.length) list = list.filter((p) => p.materials.some((m) => selMaterials.includes(m)));
    if (selSizes.length) list = list.filter((p) => p.sizes.some((s) => selSizes.includes(s)));

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "discount": list.sort((a, b) => b.discountPercent - a.discountPercent); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }
    return list;
  }, [category, subcategory, q, search, sort, priceIdx, minPrice, maxPrice, selMaterials, selSizes, catInfo]);

  const toggleMat = (m: string) => setSelMaterials((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));
  const toggleSize = (s: string) => setSelSizes((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const resetFilters = () => { setPriceIdx(0); setMinPrice(""); setMaxPrice(""); setSelMaterials([]); setSelSizes([]); setSearch(""); setSearchParams({}); };

  const activeChips = [
    ...selMaterials.map((m) => ({ label: m, clear: () => toggleMat(m) })),
    ...selSizes.map((s) => ({ label: s, clear: () => toggleSize(s) })),
  ];

  const subs = catInfo ? catInfo.subs : null;

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <h4 className="text-ivory font-semibold mb-3 text-sm">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((r, i) => (
            <label key={r.label} className="flex items-center gap-2 text-sm text-muted cursor-pointer">
              <input type="radio" name="price" checked={priceIdx === i} onChange={() => setPriceIdx(i)} className="accent-gold" />
              {r.label}
            </label>
          ))}
        </div>
        <div className="flex gap-2 mt-3">
          <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" className="w-1/2 bg-elevated border gold-border rounded px-2 py-1.5 text-ivory text-xs" />
          <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" className="w-1/2 bg-elevated border gold-border rounded px-2 py-1.5 text-ivory text-xs" />
        </div>
      </div>
      <div>
        <h4 className="text-ivory font-semibold mb-3 text-sm">Material</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {materials.map((m) => (
            <label key={m} className="flex items-center gap-2 text-sm text-muted cursor-pointer">
              <input type="checkbox" checked={selMaterials.includes(m)} onChange={() => toggleMat(m)} className="accent-gold" />
              {m}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-ivory font-semibold mb-3 text-sm">Size</h4>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button key={s} onClick={() => toggleSize(s)} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${selSizes.includes(s) ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <button onClick={resetFilters} className="w-full text-sm text-gold border border-gold/40 rounded-md py-2 hover:bg-gold hover:text-obsidian transition-colors">
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory">{catName}{subName ? ` — ${subName}` : ""}</h1>
        <p className="text-muted mt-2">{filtered.length} products found</p>
      </div>

      {subs && (
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 max-w-full">
          <Link to={`/collections/${category}`} className={`px-4 py-2 rounded-full text-sm border transition-colors whitespace-nowrap ${!subcategory ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>All {catName}</Link>
          {subs.map((s) => (
            <Link key={s} to={`/collections/${category}/${slugify(s)}`} className={`px-4 py-2 rounded-full text-sm border transition-colors whitespace-nowrap ${subcategory === slugify(s) ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>
              {s}
            </Link>
          ))}
        </div>
      )}

      {!category && (
        <div className="flex flex-wrap gap-2 mb-6">
          {navCollections.map((c) => (
            <Link key={c.slug} to={`/collections/${c.slug}`} className="px-4 py-2 rounded-full text-sm border border-gold/30 text-muted hover:text-ivory transition-colors">{c.label}</Link>
          ))}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); const sp = new URLSearchParams(searchParams); if (e.target.value) sp.set("q", e.target.value); else sp.delete("q"); setSearchParams(sp); }}
            placeholder="Search furniture..."
            className="w-full bg-card gold-border rounded-md pl-10 pr-4 py-2.5 text-ivory placeholder-subtle focus:outline-none focus:border-gold"
          />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-card gold-border rounded-md px-4 py-2.5 text-ivory focus:outline-none focus:border-gold">
          <option value="popularity">Popularity (Bestsellers First)</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="discount">Highest Discount</option>
          <option value="rating">Top Rated</option>
        </select>
        <button onClick={() => setDrawerOpen(true)} className="md:hidden flex items-center gap-2 bg-card gold-border rounded-md px-4 py-2.5 text-ivory">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {activeChips.map((c, i) => (
            <button key={i} onClick={c.clear} className="flex items-center gap-1 text-xs bg-gold/10 border border-gold/30 text-gold px-3 py-1.5 rounded-full">
              {c.label} <X size={12} />
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-8">
        <aside className="hidden md:block w-64 shrink-0">{FilterPanel}</aside>
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted mb-4">No furniture matches these exact filters.</p>
              <button onClick={resetFilters} className="text-gold border border-gold/40 px-4 py-2 rounded-md hover:bg-gold hover:text-obsidian transition-colors text-sm">Reset Filters</button>
              <div className="mt-6">
                <a href="https://wa.me/919023115527?text=Namaste%20Wudenza!%20Mane%20custom%20design%20joie%20che." target="_blank" rel="noreferrer" className="text-gold text-sm underline">Need a custom design? WhatsApp our Thaltej showroom team</a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end md:hidden">
          <div className="absolute inset-0 bg-obsidian/70" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-80 max-w-full bg-card h-full overflow-y-auto p-6 gold-border border-l">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl text-gold">Filters</h3>
              <button onClick={() => setDrawerOpen(false)} className="text-ivory"><X size={22} /></button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
