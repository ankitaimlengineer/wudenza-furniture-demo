import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
};

const timeSlots = [
  "11:00 AM – 12:30 PM",
  "12:30 PM – 2:30 PM",
  "3:00 PM – 5:00 PM",
  "5:00 PM – 7:00 PM",
  "7:00 PM – 8:30 PM",
];

const categories = [
  "Sofas & Loungers",
  "King/Queen Beds",
  "Marble Dining",
  "Modular Wardrobes",
  "Full Home / Interior Consultation",
  "Office Furniture",
];

export default function BookVisit() {
  const [searchParams] = useSearchParams();
  usePageMeta("Book VIP Showroom Visit | Wudenza Furniture Thaltej, Ahmedabad", "Book a VIP showroom visit at Wudenza Furniture & Interior, Thaltej, SG Highway, Ahmedabad. Free design consultation & valet parking.");

  const [step, setStep] = useState<"form" | "confirm">("form");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: tomorrow(),
    time: timeSlots[0],
    category: categories[0],
    notes: "",
    product: searchParams.get("product") || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Valid 10-digit mobile number required";
    if (!form.date) e.date = "Preferred date required";
    if (!form.time) e.time = "Time slot required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStep("confirm");
    }, 600);
  };

  const bookingWaText = `Namaste Wudenza! Mane showroom visit book karvi che:\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Date: ${form.date}\n• Time: ${form.time}\n• Category: ${form.category}\n${form.notes ? `• Notes: ${form.notes}\n` : ""}${form.product ? `• Interested Product: ${form.product}` : ""}`;
  const bookingWaUrl = `https://wa.me/919023115527?text=${encodeURIComponent(bookingWaText)}`;

  const cleanPhone = form.phone.replace(/\s/g, "");

  if (step === "confirm") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="text-gold" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-ivory mb-4">Visit Confirmed!</h1>
        <p className="text-muted mb-8">Tamari showroom visit book thai gayi che! Amara Thaltej showroom executive tamne call kari confirm karshe.</p>
        <div className="bg-card gold-border rounded-2xl p-8 text-left mb-10">
          <h3 className="font-display text-xl text-gold mb-4">Booking Summary</h3>
          <div className="space-y-3 text-sm text-muted">
            <div className="flex justify-between"><span className="text-ivory">Name</span><span className="text-gold">{form.name}</span></div>
            <div className="flex justify-between"><span className="text-ivory">Phone</span><span className="text-gold">{cleanPhone}</span></div>
            <div className="flex justify-between"><span className="text-ivory">Date</span><span className="text-gold">{form.date}</span></div>
            <div className="flex justify-between"><span className="text-ivory">Time Slot</span><span className="text-gold">{form.time}</span></div>
            <div className="flex justify-between"><span className="text-ivory">Category</span><span className="text-gold">{form.category}</span></div>
            {form.notes && <div className="flex justify-between"><span className="text-ivory">Notes</span><span className="text-gold">{form.notes}</span></div>}
            {form.product && <div className="flex justify-between"><span className="text-ivory">Interested Product</span><span className="text-gold">{form.product}</span></div>}
          </div>
        </div>
        <a href={bookingWaUrl} target="_blank" rel="noreferrer" className="bg-gold text-obsidian font-semibold flex items-center justify-center gap-2 px-8 py-3.5 rounded-md hover:bg-gold-hover transition-colors inline-block mb-4">
          <MessageCircle size={18} /> Send Booking on WhatsApp
        </a>
        <button onClick={() => { setStep("form"); setForm({ name: "", phone: "", date: tomorrow(), time: timeSlots[0], category: categories[0], notes: "", product: searchParams.get("product") || "" }); }} className="text-muted hover:text-gold text-sm underline">Book Another Visit</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Book a Visit</span>
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words md:text-5xl text-ivory mt-3">Reserve Your VIP Showroom Visit</h1>
        <p className="text-muted text-lg mt-3">Experience 12,000+ sq. ft. of handcrafted luxury at our Thaltej, SG Highway showroom.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LEFT: Why visit */}
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-ivory mb-4">Why Visit Wudenza Thaltej?</h2>
            <p className="text-muted text-lg leading-relaxed">
              Touch, feel and compare 150+ Italian fabric shades, real Sagwan wood finishes and marble samples. Get a free 3D layout consultation with our interior expert — no obligation.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { title: "12,000+ Sq. Ft. Experience Centre", desc: "Fully dressed living, bedroom, dining & office displays at Thaltej SG Highway." },
              { title: "150+ Italian Fabrics & Finishes", desc: "Velvet, linen, leatherette and teak polish options under one roof." },
              { title: "Free 3D Layout Consultation", desc: "Book time with our interior expert to plan your space perfectly." },
              { title: "Complimentary Valet & Refreshments", desc: "Valet parking and tea/coffee service during your showroom visit." },
            ].map((f) => (
              <div key={f.title} className="flex gap-3 text-sm text-muted">
                <span className="text-gold shrink-0 mt-0.5">✓</span>
                <div>
                  <div className="text-ivory font-medium">{f.title}</div>
                  <div className="text-subtle text-xs">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="bg-card gold-border rounded-2xl p-6 md:p-10">
          <h2 className="font-display text-2xl md:text-3xl text-gold mb-6">VIP Visit Booking Form</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-ivory font-medium block">Full Name <span className="text-amber-400">*</span></label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Rohan Mehta" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
                {errors.name && <span className="text-amber-400 text-xs">{errors.name}</span>}
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory font-medium block">Mobile / WhatsApp Number <span className="text-amber-400">*</span></label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 9XXXXXXXXX" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
                {errors.phone && <span className="text-amber-400 text-xs">{errors.phone}</span>}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-ivory font-medium block">Preferred Date <span className="text-amber-400">*</span></label>
              <input type="date" min={new Date().toISOString().split("T")[0]} defaultValue={tomorrow()} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
              {errors.date && <span className="text-amber-400 text-xs">{errors.date}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm text-ivory font-medium block">Time Slot <span className="text-amber-400">*</span></label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {timeSlots.map((t) => (
                  <button key={t} type="button" onClick={() => setForm({ ...form, time: t })} className={`px-3 py-2 text-xs rounded-md border transition-colors ${form.time === t ? "bg-gold text-obsidian border-gold font-semibold" : "border-gold/30 text-muted hover:text-ivory"}`}>{t}</button>
                ))}
              </div>
              {errors.time && <span className="text-amber-400 text-xs">{errors.time}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm text-ivory font-medium block">Interested Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold">
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {form.product && (
              <div className="bg-gold/5 border border-gold/20 rounded-md p-3 text-xs text-muted mb-2">
                Interested Product: {form.product}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm text-ivory font-medium block">Notes / Specific Product</label>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} placeholder="e.g., Aarav velvet 3-seater sofa..." className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
            </div>
            <button type="submit" disabled={submitting} className="w-full bg-gold hover:bg-gold-hover text-obsidian font-semibold py-3.5 rounded-md transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
              {submitting ? "Confirming..." : "Confirm VIP Showroom Visit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
