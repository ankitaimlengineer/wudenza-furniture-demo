import { Link } from "react-router-dom";
import { Shield, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { siteData } from "../data/siteData";

export default function Terms() {
  usePageMeta("Terms & Conditions | Wudenza Furniture Thaltej, SG Highway, Ahmedabad", "Wudenza Furniture & Interior terms and conditions — booking, delivery, warranty, exchange and payment policies for our Thaltej showroom.");

  return (
    <div className="bg-obsidian">
      <section className="max-w-3xl mx-auto px-4 py-16 md:py-24">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Terms & Conditions</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-10">Terms & Conditions</h1>
        <p className="text-muted text-sm mb-6">Last updated: December 2026</p>

        <div className="space-y-8 text-muted text-sm leading-relaxed">
          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">1. Booking & Orders</h2>
            <p>
              A booking advance (usually 20–30%) is required to confirm furniture orders. Orders are confirmed only after advance payment and receipt of a GST invoice. Custom-sized furniture is non-returnable once production begins.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">2. Delivery & Installation</h2>
            <p>
              Free white-glove delivery and installation across Ahmedabad & Gandhinagar within the stated delivery timeline (3–7 days for standard items, 10–20 days for custom/imported pieces). Delivery to other Gujarat cities is available at quoted freight cost.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">3. Warranty</h2>
            <p>
              Most structural items carry a 5-year structural warranty. Recliners and hydraulic storage beds include an additional 3-year mechanism warranty. Warranty covers manufacturing defects and does not cover normal wear, misuse or damage during transit after delivery.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">4. Exchange Bonus</h2>
            <p>
              Trade in your old sofa, bed or dining set and receive up to ₹18,000 instant exchange bonus plus free pickup in Ahmedabad. Exchange value is assessed after photos are shared on WhatsApp and cannot be clubbed with other weekend offers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">5. Payment & EMI</h2>
            <p>
              0% No-Cost EMI up to 9 months is available on select items and payment plans. For 12–24 month tenures, a reducing-rate interest may apply. Instant approval is available at our Thaltej showroom on select cards.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">6. Cancellation & Returns</h2>
            <p>
              You may change sizes, materials or options, or cancel your order, before dispatch. After dispatch, returns are coordinated with our logistics partner as applicable. Custom-made furniture cannot be cancelled once production begins.
            </p>
          </div>

          <div className="bg-card gold-border rounded-xl p-6 mt-8">
            <div className="flex items-center gap-3 mb-3">
              <Shield size={18} className="text-gold shrink-0" />
              <span className="text-ivory font-medium">Contact Us</span>
            </div>
            <p className="text-muted text-sm mb-4">
              For questions about these Terms, contact our Thaltej showroom at {siteData.email} or WhatsApp {siteData.phone}.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer" className="bg-gold text-obsidian font-semibold flex items-center gap-2 px-6 py-3 rounded-md hover:bg-gold-hover transition-colors">
                <MessageCircle size={18} /> WhatsApp
              </a>
              <Link to="/" className="text-gold hover:text-gold-hover text-sm font-medium underline">Back to Home</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
