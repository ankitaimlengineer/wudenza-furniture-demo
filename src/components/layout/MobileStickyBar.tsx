import { Phone, MessageCircle, MapPin } from "lucide-react";
import { siteData } from "../../data/siteData";

export function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card gold-border border-t flex">
      <a href={siteData.telUrl} className="flex-1 flex flex-col items-center justify-center py-2 text-ivory hover:text-gold transition-colors">
        <Phone size={18} /><span className="text-[10px] mt-1">Call</span>
      </a>
      <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer" className="flex-1 flex flex-col items-center justify-center py-2 text-ivory hover:text-gold transition-colors">
        <MessageCircle size={18} /><span className="text-[10px] mt-1">WhatsApp</span>
      </a>
      <a href="/book-visit" className="flex-1 flex flex-col items-center justify-center py-2 text-ivory hover:text-gold transition-colors">
        <MapPin size={18} /><span className="text-[10px] mt-1">Visit Showroom</span>
      </a>
    </div>
  );
}
