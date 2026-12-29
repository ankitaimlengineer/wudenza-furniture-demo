import { Link } from "react-router-dom";
import { Shield, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { siteData } from "../data/siteData";

export default function PrivacyPolicy() {
  usePageMeta("Privacy Policy | Wudenza Furniture Thaltej, SG Highway, Ahmedabad", "Wudenza Furniture & Interior privacy policy — how we collect, use and protect your personal information at our Thaltej showroom.");

  return (
    <div className="bg-obsidian">
      <section className="max-w-3xl mx-auto px-4 py-16 md:py-24">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Privacy Policy</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-10">Privacy Policy</h1>
        <p className="text-muted text-sm mb-6">Last updated: December 2026</p>

        <div className="space-y-8 text-muted text-sm leading-relaxed">
          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as your name, phone number, email address and address when you book a showroom visit, request a callback, submit a contact form or chat with us on WhatsApp. We may also collect information about your furniture preferences and budget.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">2. How We Use Your Information</h2>
            <p>
              We use your information to confirm showroom visits, send you offers and catalogues, respond to your enquiries, process orders and deliveries, and provide after-sales support. We do not sell your data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">3. Sharing & Disclosure</h2>
            <p>
              We share your details only with our delivery and installation partners and payment providers to fulfil your order. Your WhatsApp number is used solely for order updates and showroom communication.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">4. Cookies & Tracking</h2>
            <p>
              Our website uses cookies to remember your preferences, analyse traffic and improve your browsing experience. You can disable cookies through your browser settings.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">5. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal data at any time. Contact us at {siteData.email} or WhatsApp {siteData.phone} to exercise these rights.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ivory mb-4">6. Data Security</h2>
            <p>
              We use industry-standard safeguards to protect your information. All data is stored on secure servers and access is restricted to authorised personnel only.
            </p>
          </div>

          <div className="bg-card gold-border rounded-xl p-6 mt-8">
            <div className="flex items-center gap-3 mb-3">
              <Shield size={18} className="text-gold shrink-0" />
              <span className="text-ivory font-medium">Questions?</span>
            </div>
            <p className="text-muted text-sm mb-4">
              If you have any questions about this Privacy Policy, contact our Thaltej showroom team at {siteData.email} or WhatsApp us.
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
