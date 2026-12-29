import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, X, RotateCcw, Send } from "lucide-react";
import { products, type Product } from "../../data/products";

type Msg = {
  id: number;
  sender: "bot" | "user";
  text: string;
  products?: Product[];
  quickReplies?: string[];
};

const QUICK_REPLIES = ["Sofa jovo che", "Price janvo che", "Offers shu che?", "Showroom visit book karvi che", "Delivery vishe"];

const PRICE_RANGES = ["Sofas: ₹45,000 – ₹1,50,000", "Beds: ₹35,000 – ₹90,000", "Dining: ₹30,000 – ₹85,000", "Wardrobes: ₹42,000+"];

const DELIVERY = [
  "Free White-Glove Delivery & Installation across Ahmedabad & Gandhinagar (7–10 days)",
  "Nominal shipping across Gujarat (Vadodara, Surat, Rajkot etc.)",
];

const SHOWROOM = {
  address: "Ground Floor, Titanium City Arcade, Near Thaltej Cross Road, SG Highway, Ahmedabad",
  timings: "10:30 AM – 8:30 PM, Open All 7 Days",
};

const BUDGETS = ["Under ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹2,00,000", "₹2,00,000+"];

const PRODUCT_KEYWORDS = ["sofa", "bed", "dining", "wardrobe", "chair", "office", "lounge", "table"];

function getProductReplies(query: string): Product[] {
  const q = query.toLowerCase();
  if (PRODUCT_KEYWORDS.some((k) => q.includes(k))) {
    const cats = q.includes("office") ? "Office Furniture" : q.includes("dining") ? "Dining" : q.includes("bed") ? "Beds" : q.includes("wardrobe") ? "Wardrobes" : "Sofas";
    return products.filter((p) => p.category === cats).slice(0, 4);
  }
  return products.slice(0, 3);
}

export default function WhatsAppChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<"menu" | "name" | "phone" | "product" | "budget" | "summary">("menu");
  const [enq, setEnq] = useState({ name: "", phone: "", product: "", budget: "" });
  const idRef = useRef(0);
  const endRef = useRef<HTMLDivElement | null>(null);

  const nextId = () => ++idRef.current;
  const addBot = (text: string, extra: Partial<Msg> = {}) => setMessages((prev) => [...prev, { id: nextId(), sender: "bot", text, ...extra }]);
  const addUser = (text: string) => setMessages((prev) => [...prev, { id: nextId(), sender: "user", text }]);

  useEffect(() => {
    if (open) {
      addBot("Namaste! Wudenza Furniture ma aapnu swagat che. Hu tamne kevi rite madad kari shaku?");
      addBot("", { quickReplies: QUICK_REPLIES });
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const startEnquiry = (productName?: string) => {
    setStep("name");
    addBot("Tamaro shubh naam shu che?");
    if (productName) setEnq((prev) => ({ ...prev, product: productName }));
  };

  const finishEnquiry = (budget: string) => {
    const full = `Namaste Wudenza! Enquiry:\n• Name: ${enq.name}\n• Phone: ${enq.phone}\n• Product: ${enq.product || "N/A"}\n• Budget: ${budget}`;
    setEnq((prev) => ({ ...prev, budget }));
    setStep("summary");
    addBot("Tamari enquiry mali gayi che, amari team jaldithi call karshe.");
    addBot("Send enquiry on WhatsApp", { quickReplies: ["Send on WhatsApp"] });
    // store wa link in a special way: add a message with quick reply "Send on WhatsApp" that triggers wa
    // We'll handle via a dedicated message flag
    setMessages((prev) => [...prev, { id: nextId(), sender: "bot", text: "Enquiry Summary\n\n" + full, quickReplies: ["Send on WhatsApp"] }]);
  };

  const handleQuickReply = (q: string) => {
    addUser(q);
    if (q === "Send on WhatsApp" && step === "summary") {
      const text = `Namaste Wudenza! Enquiry:\n• Name: ${enq.name}\n• Phone: ${enq.phone}\n• Product: ${enq.product || "N/A"}\n• Budget: ${enq.budget}`;
      window.location.href = `https://wa.me/919023115527?text=${encodeURIComponent(text)}`;
      return;
    }
    if (q === "Sofa jovo che") {
      addBot("Hai! Yej here sofas list chhe:", { products: getProductReplies("sofa").slice(0, 4) });
      addBot("Enquire kari shaku?", { quickReplies: ["Showroom visit book karvi che"] });
    } else if (q === "Price janvo che") {
      addBot(`Price ranges aapo chhe:\n${PRICE_RANGES.join("\n")}\n0% No-Cost EMI up to 9 months available.`);
    } else if (q === "Offers shu che?") {
      addBot("Year-End Luxury Sale: Up to 40% OFF, Combo save up to ₹85,000, Old Furniture Exchange Bonus up to ₹18,000, and 0% No-Cost EMI up to 9 months.");
      addBot("View all offers:", { quickReplies: ["Offers shu che?"] });
    } else if (q === "Delivery vishe") {
      addBot(`Delivery areas & charges:\n${DELIVERY.join("\n")}`);
    } else if (q === "Showroom visit book karvi che") {
      addBot(`Showroom: ${SHOWROOM.address}\nTimings: ${SHOWROOM.timings}`);
      startEnquiry();
    } else {
      addBot("Aapu ki madat vadchu? Quick menu ma lagoo.", { quickReplies: QUICK_REPLIES });
    }
  };

  const handleText = () => {
    const text = input.trim();
    if (!text) return;
    addUser(text);
    const ql = text.toLowerCase();

    if (step === "name") {
      setEnq((prev) => ({ ...prev, name: text }));
      setStep("phone");
      addBot("Tamaro mobile / WhatsApp number aapo (10 digits):");
      setInput("");
      return;
    }
    if (step === "phone") {
      if (!/^[6-9]\d{9}$/.test(text.replace(/\s/g, ""))) {
        addBot("Valid 10-digit number aapo. (e.g. 98XXXXXXXX)");
        setInput("");
        return;
      }
      setEnq((prev) => ({ ...prev, phone: text.replace(/\s/g, "") }));
      setStep("product");
      addBot("Tame kayu furniture jova mango cho?");
      setInput("");
      return;
    }
    if (step === "product") {
      setEnq((prev) => ({ ...prev, product: text }));
      setStep("budget");
      addBot("Tamaro approximate budget ketlo che?", { quickReplies: BUDGETS });
      setInput("");
      return;
    }
    if (step === "budget") {
      finishEnquiry(text);
      setInput("");
      return;
    }
    if (step === "summary") {
      setInput("");
      return;
    }

    // menu / free text
    if (PRODUCT_KEYWORDS.some((k) => ql.includes(k))) {
      addBot("Hai! Yej here list chhe:", { products: getProductReplies(text).slice(0, 4) });
      addBot("Enquire kari shaku?", { quickReplies: ["Showroom visit book karvi che"] });
    } else if (ql.includes("price") || ql.includes("ketlo")) {
      addBot(`Price ranges:\n${PRICE_RANGES.join("\n")}\n0% EMI up to 9 months available.`);
    } else if (ql.includes("offer")) {
      addBot("Year-End Sale: Up to 40% OFF, Combo save up to ₹85,000, Exchange Bonus up to ₹18,000, 0% EMI up to 9 months.");
    } else if (ql.includes("delivery")) {
      addBot(`Delivery:\n${DELIVERY.join("\n")}`);
    } else if (ql.includes("visit") || ql.includes("thaltej") || ql.includes("address") || ql.includes("timing") || ql.includes("showroom")) {
      addBot(`Showroom: ${SHOWROOM.address}\nTimings: ${SHOWROOM.timings}`);
      addBot("Enquiry start kari shaku?", { quickReplies: ["Showroom visit book karvi che"] });
    } else {
      addBot("Aapu ki madat vadchu? Quick menu ma lagoo.", { quickReplies: QUICK_REPLIES });
    }
    setInput("");
  };

  const renderProducts = (list: Product[]) => (
    <div className="mt-2 space-y-2">
      {list.map((p) => (
        <div key={p.id} className="flex gap-2 bg-elevated gold-border rounded-lg p-2 items-center">
          <img src={p.images[0]} alt={p.name} className="w-12 h-12 object-cover rounded" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1759722665610-e13e59aa117b?w=900&q=80&fit=crop"; }} />
          <div className="flex-1 min-w-0">
            <div className="text-ivory text-xs font-medium truncate">{p.name}</div>
            <div className="text-gold text-sm font-bold">₹{p.price.toLocaleString("en-IN")} <span className="text-subtle line-through text-[10px]">₹{p.mrp.toLocaleString("en-IN")}</span></div>
          </div>
          <Link to={`/product/${p.slug}`} className="text-gold text-xs border border-gold/30 rounded px-2 py-1 hover:bg-gold hover:text-obsidian transition-colors">View</Link>
          <button onClick={() => { startEnquiry(p.name); }} className="text-obsidian text-xs bg-gold rounded px-2 py-1 hover:bg-gold-hover transition-colors">Enquire</button>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {!open && (
        <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 text-right">
          <button onClick={() => setOpen(true)} className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-gold flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="open chat">
            <MessageCircle size={20} className="text-obsidian" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-obsidian" />
          </button>
        </div>
      )}

      {open && (
        <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 w-[360px] max-w-[calc(100vw-32px)]">
          <div className="bg-card gold-border rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-elevated px-4 py-3 flex items-center justify-between gold-border border-b">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold text-obsidian flex items-center justify-center font-bold">W</div>
                <div>
                  <div className="text-ivory font-semibold text-sm">Wudenza Concierge • Online</div>
                  <div className="text-subtle text-xs">Usually replies in 1 min</div>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setMessages([]); setStep("menu"); setEnq({ name: "", phone: "", product: "", budget: "" }); }} title="Restart Chat" className="text-subtle hover:text-gold"><RotateCcw size={16} /></button>
                <button onClick={() => setOpen(false)} aria-label="close" className="text-subtle hover:text-gold"><X size={18} /></button>
              </div>
            </div>

            <div className="h-[420px] overflow-y-auto p-4 bg-obsidian/40">
              {messages.map((m) => (
                <div key={m.id} className={`mb-3 ${m.sender === "user" ? "text-right" : ""}`}>
                  <div className={`inline-block max-w-[85%] rounded-xl px-3 py-2 text-sm ${m.sender === "bot" ? "bg-elevated text-ivory gold-border" : "bg-gold text-obsidian"}`}>
                    {m.text.split("\n").map((line, i) => <span key={i}>{line}{i < m.text.split("\n").length - 1 ? <br /> : ""}</span>)}
                    {m.products && renderProducts(m.products)}
                  </div>
                  {m.quickReplies && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {m.quickReplies.map((q) => (
                        <button key={q} onClick={() => handleQuickReply(q)} className="text-xs border border-gold/30 text-gold bg-obsidian/40 rounded-full px-3 py-1 hover:bg-gold hover:text-obsidian transition-colors">{q}</button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="flex gap-2 px-3 py-2 gold-border border-t bg-card">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleText()} placeholder="Tame likho..." className="flex-1 bg-elevated border gold-border rounded-md px-3 py-2 text-ivory text-sm focus:outline-none focus:border-gold" />
              <button onClick={handleText} aria-label="send" className="w-9 h-9 rounded-md bg-gold text-obsidian flex items-center justify-center hover:bg-gold-hover transition-colors"><Send size={18} /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
