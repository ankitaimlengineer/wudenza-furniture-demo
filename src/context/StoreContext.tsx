import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface StoreContextValue {
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  recentlyViewedIds: string[];
  addRecentlyViewed: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("wudenza_wishlist") || "[]"); } catch { return []; }
  });
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("wudenza_recent") || "[]"); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("wudenza_wishlist", JSON.stringify(wishlistIds)); }, [wishlistIds]);
  useEffect(() => { localStorage.setItem("wudenza_recent", JSON.stringify(recentlyViewedIds)); }, [recentlyViewedIds]);

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };
  const isInWishlist = (id: string) => wishlistIds.includes(id);
  const addRecentlyViewed = (id: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((x) => x !== id);
      return [id, ...filtered].slice(0, 8);
    });
  };

  return (
    <StoreContext.Provider value={{ wishlistIds, toggleWishlist, isInWishlist, recentlyViewedIds, addRecentlyViewed }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
