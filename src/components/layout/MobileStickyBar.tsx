import { Phone, MessageCircle, MapPin } from "lucide-react";
import { siteData } from "../../data/siteData";

export function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card gold-border border-t grid grid-cols-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <a href={siteData.telUrl} className="flex flex-col items-center justify-center py-2 text-ivory hover:text-gold transition-colors min-h-[44px]">
        <Phone size={18} /><span className="text-[10px] mt-1">Call</span>
      </a>
      <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center py-2 text-ivory hover:text-gold transition-colors min-h-[44px]">
        <MessageCircle size={18} /><span className="text-[10px] mt-1">WhatsApp</span>
      </a>
      <a href="/book-visit" className="flex flex-col items-center justify-center py-2 text-ivory hover:text-gold transition-colors min-h-[44px]">
        <MapPin size={18} /><span className="text-[10px] mt-1">Book Visit</span>
      </a>
    </div>
  );
}
