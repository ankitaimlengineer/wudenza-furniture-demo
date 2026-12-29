import { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";

export default function LeadPopupModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const key = "wudenza_lead_popup";
    if (sessionStorage.getItem(key)) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(key, "shown");
    }, 20000);
    return () => clearTimeout(t);
  }, []);

  const close = () => setOpen(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Valid 10-digit mobile required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const couponWa = `Namaste Wudenza! Mane VIP discount coupon ma wetta mai joie che:\n• Name: ${form.name}\n• Phone: ${form.phone}`;

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/90 backdrop-blur p-3">
          <div className="relative w-full max-w-md bg-card gold-border rounded-2xl p-5 sm:p-7 text-center shadow-2xl max-h-[90dvh] overflow-y-auto">
            <button onClick={close} aria-label="close" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-elevated border gold-border text-ivory flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors min-h-[44px] min-w-[44px]">
              <X size={18} />
            </button>
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest bg-gold text-obsidian px-4 py-1.5 rounded-full mb-6">Thaltej Showroom Exclusive Offer</span>
            {!submitted ? (
              <>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-ivory mb-3">Get up to 40% OFF — Share your number</h2>
                <p className="text-muted text-sm mb-6">Year-End Luxury Sale brochure, best showroom price list & VIP discount coupon seedha tamara WhatsApp par melvo!</p>
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="space-y-2">
                    <label className="text-sm text-ivory font-medium block">Name</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Rohan Mehta" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
                    {errors.name && <span className="text-amber-400 text-xs">{errors.name}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-ivory font-medium block">Phone Number</label>
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 9XXXXXXXXX" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
                    {errors.phone && <span className="text-amber-400 text-xs">{errors.phone}</span>}
                  </div>
                  <button type="submit" className="w-full bg-gold hover:bg-gold-hover text-obsidian font-semibold py-3 rounded-md transition-colors">Claim Up to 40% OFF</button>
                </form>
              </>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle size={30} className="text-gold" />
                </div>
                <h2 className="font-display text-2xl text-ivory mb-3">Dhanyavaad! Tamaro VIP discount pass unlock thai gayo che — amari team jaldithi call karshe.</h2>
                <a href={`https://wa.me/919023115527?text=${encodeURIComponent(couponWa)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-gold text-obsidian font-semibold px-7 py-3 rounded-md hover:bg-gold-hover transition-colors">
                  <MessageCircle size={18} /> Get Coupon on WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
