import { useState } from "react";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="bg-gold text-obsidian text-sm font-medium py-2 px-4 text-center relative">
      ✨ Year-End Luxury Sale — Up to 40% OFF + Free Delivery in Ahmedabad | Visit Thaltej SG Highway Showroom
      <button onClick={() => setShow(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-obsidian/70 hover:text-obsidian" aria-label="dismiss">
        <X size={16} />
      </button>
    </div>
  );
}
