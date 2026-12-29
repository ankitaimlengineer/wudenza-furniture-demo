import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, Menu, X, ChevronDown, Phone, MessageCircle, Trash2 } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { products } from "../../data/products";
import { siteData, navCollections } from "../../data/siteData";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { wishlistIds, toggleWishlist } = useStore();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (searchOpen) searchRef.current?.focus(); }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    if (wishlistOpen) document.body.style.overflow = "hidden";
    else if (!mobileOpen) document.body.style.overflow = "";
    return () => { if (!mobileOpen) document.body.style.overflow = ""; };
  }, [wishlistOpen, mobileOpen]);

  const suggestions = searchQuery.trim().length > 1
    ? products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6)
    : [];
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <>
    <header className={`sticky top-0 z-50 ${scrolled ? "bg-obsidian" : "glass"} gold-border border-b`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex flex-col leading-tight">
          <span className="font-display text-xl tracking-widest text-gold">WUDENZA</span>
          <span className="text-[10px] tracking-[0.3em] text-muted">FURNITURE & INTERIOR</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm">
          <Link to="/" className="text-ivory hover:text-gold transition-colors">Home</Link>
          <div className="relative" onMouseEnter={() => setCollectionsOpen(true)} onMouseLeave={() => setCollectionsOpen(false)}>
            <button className="text-ivory hover:text-gold transition-colors flex items-center gap-1">
              Collections <ChevronDown size={14} />
            </button>
            {collectionsOpen && (
              <div className="absolute top-full left-0 mt-2 w-[560px] bg-card gold-border rounded-lg shadow-xl p-6 grid grid-cols-3 gap-4">
                {navCollections.map((c) => (
                  <div key={c.slug}>
                    <Link to={`/collections/${c.slug}`} className="text-gold font-semibold text-sm block mb-2 hover:text-gold-hover">{c.label}</Link>
                    <ul className="space-y-1">
                      {c.subs.map((s) => (
                        <li key={s}>
                          <Link to={`/collections/${c.slug}/${s.toLowerCase().replace(/\s+/g, "-")}`} className="text-muted text-xs hover:text-ivory transition-colors">
                            {s}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link to="/offers" className="text-ivory hover:text-gold transition-colors flex items-center gap-2">
            Offers <span className="bg-gold text-obsidian text-[10px] px-2 py-0.5 rounded-full font-bold">40% OFF</span>
          </Link>
          <Link to="/gallery" className="text-ivory hover:text-gold transition-colors">Gallery</Link>
          <Link to="/about" className="text-ivory hover:text-gold transition-colors">About</Link>
          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button className="text-ivory hover:text-gold transition-colors flex items-center gap-1">
              More <ChevronDown size={14} />
            </button>
            {moreOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-card gold-border rounded-lg shadow-xl py-2">
                {["Testimonials", "Blog", "FAQ", "Contact"].map((l) => (
                  <Link key={l} to={`/${l.toLowerCase()}`} className="block px-4 py-2 text-sm text-ivory hover:text-gold hover:bg-elevated transition-colors">
                    {l === "Blog" ? "Blog / Interior Tips" : l}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={() => setSearchOpen((v) => !v)} className="text-ivory hover:text-gold transition-colors" aria-label="search">
            <Search size={20} />
          </button>
          <button onClick={() => setWishlistOpen(true)} className="relative text-ivory hover:text-gold transition-colors" aria-label="wishlist">
            <Heart size={20} />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-obsidian text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </button>
          <Link to="/book-visit" className="hidden md:inline-flex bg-gold hover:bg-gold-hover text-obsidian font-semibold text-sm px-4 py-2 rounded-md transition-colors">
            Book Visit
          </Link>
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-ivory" aria-label="menu">
            <Menu size={22} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="absolute top-full left-0 right-0 glass gold-border border-b shadow-xl">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <input
              ref={searchRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sofas, beds, dining, wardrobes..."
              className="w-full bg-elevated border gold-border rounded-md px-4 py-3 text-ivory placeholder-subtle focus:outline-none focus:border-gold"
            />
            {suggestions.length > 0 && (
              <div className="mt-2 bg-card gold-border rounded-md overflow-hidden">
                {suggestions.map((p) => (
                  <button key={p.id} onClick={() => { navigate(`/product/${p.slug}`); setSearchOpen(false); setSearchQuery(""); }} className="w-full text-left px-4 py-3 hover:bg-elevated flex items-center gap-3">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
                    <div>
                      <div className="text-sm text-ivory">{p.name}</div>
                      <div className="text-xs text-muted">{p.category} · ₹{p.price.toLocaleString("en-IN")}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-obsidian">
          <div className="p-4 flex justify-between items-center gold-border border-b">
            <span className="font-display text-gold tracking-widest">WUDENZA</span>
            <button onClick={() => setMobileOpen(false)} className="text-ivory min-h-[44px] min-w-[44px] flex items-center justify-center"><X size={24} /></button>
          </div>
          <div className="p-4 space-y-1 overflow-y-auto max-h-[calc(100dvh-64px)]">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block text-ivory py-3 min-h-[44px] flex items-center">Home</Link>
            {navCollections.map((c) => (
              <details key={c.slug} className="text-ivory">
                <summary className="cursor-pointer py-2 flex items-center justify-between">{c.label}<ChevronDown size={14} /></summary>
                <div className="pl-4 space-y-1">
                  <Link to={`/collections/${c.slug}`} onClick={() => setMobileOpen(false)} className="block text-gold text-sm py-1">All {c.label}</Link>
                  {c.subs.map((s) => (
                    <Link key={s} to={`/collections/${c.slug}/${s.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setMobileOpen(false)} className="block text-muted text-sm py-1">{s}</Link>
                  ))}
                </div>
              </details>
            ))}
            <Link to="/offers" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">Offers</Link>
            <Link to="/gallery" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">Gallery</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">About</Link>
            <Link to="/testimonials" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">Testimonials</Link>
            <Link to="/blog" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">Blog / Interior Tips</Link>
            <Link to="/faq" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">FAQ</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="block text-ivory py-2">Contact</Link>
            <Link to="/book-visit" onClick={() => setMobileOpen(false)} className="block bg-gold text-obsidian font-semibold text-center py-3 rounded-md mt-4">Book Visit</Link>
            <a href={siteData.telUrl} className="block text-center text-gold py-2"><Phone size={16} className="inline mr-2" />{siteData.phone}</a>
          </div>
        </div>
      )}
    </header>
    {wishlistOpen && (
      <div className="fixed inset-0 z-[60] flex justify-end">
        <div className="absolute inset-0 bg-obsidian/70" onClick={() => setWishlistOpen(false)} />
        <div className="relative w-full max-w-md bg-card h-full max-h-[100dvh] overflow-y-auto p-6 gold-border border-l">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl text-gold">Your Wishlist</h2>
            <button onClick={() => setWishlistOpen(false)} className="text-ivory"><X size={22} /></button>
          </div>
          {wishlistedProducts.length === 0 ? (
            <p className="text-muted text-sm">No saved items yet. Tap the heart on any product.</p>
          ) : (
            <div className="space-y-4">
              {wishlistedProducts.map((p) => {
                const waText = `Namaste Wudenza! Mane aa product vishe detail joie che: ${p.name} (Price: ₹${p.price.toLocaleString("en-IN")}).`;
                return (
                  <div key={p.id} className="flex gap-3 gold-border rounded-lg p-3">
                    <img src={p.images[0]} alt={p.name} className="w-16 h-16 object-cover rounded" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
                    <div className="flex-1">
                      <div className="text-ivory text-sm font-medium">{p.name}</div>
                      <div className="text-gold text-sm font-bold">₹{p.price.toLocaleString("en-IN")}</div>
                      <div className="flex gap-2 mt-2">
                        <a href={`https://wa.me/919023115527?text=${encodeURIComponent(waText)}`} target="_blank" rel="noreferrer" className="text-xs text-gold flex items-center gap-1">
                          <MessageCircle size={12} /> Enquire
                        </a>
                        <button onClick={() => toggleWishlist(p.id)} className="text-xs text-muted flex items-center gap-1 hover:text-gold">
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    )}
    </>
  );
}
