import { useState, useMemo } from "react";
import { MessageCircle, Phone, ChevronDown } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { siteData } from "../data/siteData";

const FAQS: { category: string; q: string; a: string }[] = [
  { category: "Delivery & Installation", q: "Do you provide free delivery in Ahmedabad and Gandhinagar?", a: "Yes. All orders placed at our Thaltej SG Highway showroom or online get free white-glove delivery across Ahmedabad & Gandhinagar within the stated delivery timeline." },
  { category: "Delivery & Installation", q: "How long does delivery take?", a: "Standard items deliver in 3–7 days, and imported/custom pieces take 10–20 days. We share exact dates at booking." },
  { category: "Delivery & Installation", q: "Do you install upstairs or in buildings without a lift?", a: "Our technicians handle upstairs delivery; for heavy items without a lift we charge a small handling fee and confirm before dispatch." },
  { category: "Delivery & Installation", q: "Is Gujarat outside Ahmedabad included in delivery?", a: "Delivery to other Gujarat cities (like Vadodara, Surat) is available at a quoted freight cost; Ahmedabad & Gandhinagar remain free." },
  { category: "Warranty & Quality", q: "What warranty comes with Wudenza furniture?", a: "Most structural items carry a 5-year structural warranty, with an additional 3-year mechanism warranty on recliners and hydraulic beds." },
  { category: "Warranty & Quality", q: "Is the wood truly seasoned and termite-resistant?", a: "We use kiln-dried, seasoned Sagwan and Burma teak with termite protection — no MDF or veneer shortcuts on our structural frames." },
  { category: "Warranty & Quality", q: "What kind of foam and upholstery is used?", a: "40D high-density foam (Sleepwell) and high-quality Italian velvet, performance fabric or leatherette. We provide fabric care guidance for long life." },
  { category: "EMI & Payment", q: "Can I get 0% No-Cost EMI?", a: "Yes — 0% No-Cost EMI up to 9 months is available on select items and payment plans. For 12–24 months a reducing-rate interest may apply." },
  { category: "EMI & Payment", q: "Can I pay cardless using Bajaj/bank EMI?", a: "Absolutely. Our showroom team helps you with cardless Bajaj/bank EMI and instant approval, including zero down payment on select offers." },
  { category: "EMI & Payment", q: "Is a booking advance required and do I get a GST invoice?", a: "A booking advance (usually 20–30%) is taken for orders, and you receive a proper GST invoice with delivery and warranty details." },
  { category: "Customisation", q: "Can I get custom sizes and room-fit furniture?", a: "Yes. We offer 100% customisation including room dimensions, fabric, leatherette, polish and hardware. Free home measurement is done in Ahmedabad." },
  { category: "Customisation", q: "How many fabric and finish options are available?", a: "We have 150+ upholstery fabric options, multiple polish shades, and Italian marble choices — view them at the Thaltej showroom or via WhatsApp." },
  { category: "Customisation", q: "Can you choose between sliding and hinged wardrobes?", a: "Yes. Both sliding and hinged door options are available, and we recommend the best fit based on your room layout and space." },
  { category: "Exchange & Support", q: "What is the old furniture exchange bonus?", a: "Trade in your old sofa, bed or dining and get up to ₹18,000 instant exchange bonus plus free pickup in Ahmedabad." },
  { category: "Exchange & Support", q: "How do I get exchange value for my old furniture?", a: "Send photos on WhatsApp to +91 90231 15527 and our team will assess and share the exchange value within 24 hours." },
  { category: "Exchange & Support", q: "What post-sale support do you offer?", a: "We provide after-sales service, warranty claims, and spare parts support. Our Thaltej team is reachable on call/WhatsApp for any issues." },
  { category: "Exchange & Support", q: "Do you support delivery in other states?", a: "Yes, we support pan-India delivery on select items at quoted freight and lead times; confirm at booking for specifics." },
  { category: "Delivery & Installation", q: "Can I change or cancel my order after booking?", a: "You can change sizes/options or cancel before dispatch; after dispatch we coordinate with the logistics partner for pickup/return as applicable." },
];

const CATEGORIES = ["Delivery & Installation", "Warranty & Quality", "EMI & Payment", "Customisation", "Exchange & Support"];

export default function FAQ() {
  usePageMeta("FAQ | Wudenza Furniture Thaltej, SG Highway, Ahmedabad", "Answers to delivery, warranty, EMI, customisation and exchange questions for Wudenza furniture showroom in Thaltej.");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(() => {
    let list = FAQS;
    if (category !== "All") list = list.filter((f) => f.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
    }
    return list;
  }, [category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <span className="text-gold text-xs tracking-[0.3em] uppercase">FAQ</span>
      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-8">Frequently Asked Questions</h1>

      <div className="relative mb-8 max-w-xl">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions..."
          className="w-full bg-card gold-border rounded-md pl-4 pr-10 py-3 text-ivory placeholder-subtle focus:outline-none focus:border-gold"
        />
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-subtle" />
      </div>

      <div className="flex flex-wrap gap-2 mb-12">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full text-sm border transition-colors ${category === c ? "bg-gold text-obsidian border-gold" : "border-gold/30 text-muted hover:text-ivory"}`}>{c}</button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((f, i) => (
          <div key={i} className="bg-card gold-border rounded-xl overflow-hidden">
            <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-3 hover:bg-elevated transition-colors">
              <span className="text-ivory font-medium">{f.q}</span>
              <ChevronDown size={18} className={`text-gold transition-transform ${openIdx === i ? "rotate-180" : ""}`} />
            </button>
            {openIdx === i && (
              <div className="px-6 pb-5 text-muted text-sm leading-relaxed">{f.a}</div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="text-center text-muted py-8">No questions match your search. Try a different keyword.</p>}

      <div className="mt-16 bg-gold/5 gold-border rounded-2xl p-8 text-center">
        <h2 className="font-display text-2xl text-ivory mb-2">Tamaro prashna ahiya nathi?</h2>
        <p className="text-muted mb-6">Amari team sathe direct vaat karo — we'll help you from the showroom.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer" className="bg-gold text-obsidian font-semibold flex items-center gap-2 px-7 py-3 rounded-md hover:bg-gold-hover transition-colors">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a href={siteData.telUrl} className="glass gold-border text-ivory font-semibold flex items-center gap-2 px-7 py-3 rounded-md hover:border-gold transition-colors">
            <Phone size={18} /> Call {siteData.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
