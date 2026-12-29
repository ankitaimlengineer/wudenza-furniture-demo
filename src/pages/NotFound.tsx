import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page Not Found | Wudenza Furniture", "The page you are looking for does not exist. Return to Wudenza Furniture & Interior Thaltej showroom.");
  return (
    <div className="max-w-7xl mx-auto px-4 py-32 text-center">
      <h1 className="font-display text-7xl text-gold mb-4">404</h1>
      <p className="text-muted text-lg mb-8">This page doesn't exist. Let's get you back to the showroom.</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/" className="bg-gold text-obsidian font-semibold px-7 py-3 rounded-md hover:bg-gold-hover transition-colors">Home</Link>
        <Link to="/collections" className="glass gold-border text-ivory font-semibold px-7 py-3 rounded-md hover:border-gold transition-colors">Collections</Link>
      </div>
    </div>
  );
}
