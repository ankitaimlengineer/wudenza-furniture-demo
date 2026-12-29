import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteData, navCollections } from "../../data/siteData";

export function Footer() {
  return (
    <footer className="bg-card gold-border border-t mt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="font-display text-2xl text-gold tracking-widest mb-2">WUDENZA</div>
          <div className="text-[10px] tracking-[0.3em] text-muted mb-4">FURNITURE & INTERIOR</div>
          <p className="text-muted text-sm leading-relaxed">
            Premium handcrafted furniture and interior solutions for modern Indian homes. Showroom in Thaltej, SG Highway, Ahmedabad.
          </p>
        </div>
        <div>
          <h4 className="text-ivory font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["/", "/collections", "/offers", "/gallery", "/about", "/testimonials", "/blog", "/faq", "/contact", "/book-visit", "/privacy-policy", "/terms"].map((href) => (
              <li key={href}>
                <Link to={href} className="text-muted hover:text-gold transition-colors">
                  {href === "/" ? "Home" : href === "/faq" ? "FAQ" : href.replace("/", "").replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-ivory font-semibold mb-3">Collections</h4>
          <ul className="space-y-2 text-sm">
            {navCollections.map((c) => (
              <li key={c.slug}>
                <Link to={`/collections/${c.slug}`} className="text-muted hover:text-gold transition-colors">{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-ivory font-semibold mb-3">Visit Us</h4>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex gap-2"><MapPin size={16} className="text-gold shrink-0 mt-0.5" /> {siteData.address}</li>
            <li className="flex gap-2"><Phone size={16} className="text-gold shrink-0" /> <a href={siteData.telUrl} className="hover:text-gold">{siteData.phone}</a></li>
            <li className="flex gap-2"><Mail size={16} className="text-gold shrink-0" /> <a href={`mailto:${siteData.email}`} className="hover:text-gold">{siteData.email}</a></li>
            <li className="flex gap-2"><Clock size={16} className="text-gold shrink-0" /> {siteData.timings}</li>
          </ul>
        </div>
      </div>
      <div className="border-t gold-border py-4 text-center text-xs text-subtle">
        {siteData.demoNote}
      </div>
    </footer>
  );
}
