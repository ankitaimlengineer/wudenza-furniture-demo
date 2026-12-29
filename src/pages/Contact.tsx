import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Send, ExternalLink, CheckCircle2, Clock } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { siteData } from "../data/siteData";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", subject: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waText = `Namaste Wudenza! Mane showroom ma sampark karva malto che:\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Subject: ${form.subject}`;
  const waUrl = `https://wa.me/919023115527?text=${encodeURIComponent(waText)}`;

  usePageMeta("Contact Wudenza Furniture & Interior Thaltej, Ahmedabad", "Contact Wudenza Furniture & Interior showroom at Thaltej, SG Highway, Ahmedabad. Call +91 90231 15527 or WhatsApp us.");

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="text-gold" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15] break-words text-ivory mb-4">Message Sent</h1>
        <p className="text-muted mb-8">Thank you! Amari team jaldithi tamne call karshe.</p>
        <a href={waUrl} target="_blank" rel="noreferrer" className="bg-gold text-obsidian font-semibold flex items-center justify-center gap-2 px-8 py-3.5 rounded-md hover:bg-gold-hover transition-colors inline-block mb-4">
          <MessageCircle size={18} /> Send Directly on WhatsApp
        </a>
        <Link to="/" className="text-muted hover:text-gold text-sm underline mt-6 inline-block">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-obsidian">
      {/* HERO */}
      <section className="px-4 py-16 md:py-24 max-w-7xl mx-auto">
        <span className="text-gold text-xs tracking-[0.3em] uppercase">Get in Touch</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] break-words md:text-6xl text-ivory mt-3 mb-8">Visit Our Thaltej Showroom</h1>
        <p className="text-muted text-lg">Ground Floor, Titanium City Arcade, Near Thaltej Cross Road, SG Highway, Ahmedabad, Gujarat 380054.</p>
      </section>

      {/* CONTACT CARDS */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-card gold-border rounded-2xl p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-5">
              <MapPin size={24} className="text-gold" />
            </div>
            <h3 className="font-display text-xl text-ivory mb-3">Showroom Address</h3>
            <p className="text-muted text-sm leading-relaxed">{siteData.address}</p>
          </div>
          <div className="bg-card gold-border rounded-2xl p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-5">
              <Phone size={24} className="text-gold" />
            </div>
            <h3 className="font-display text-xl text-ivory mb-3">Click to Call</h3>
            <a href={siteData.telUrl} className="text-gold font-semibold text-lg hover:text-gold-hover">{siteData.phone}</a>
          </div>
          <div className="bg-card gold-border rounded-2xl p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-5">
              <MessageCircle size={24} className="text-gold" />
            </div>
            <h3 className="font-display text-xl text-ivory mb-3">WhatsApp Concierge</h3>
            <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer" className="text-gold font-semibold hover:text-gold-hover">Chat Now on WhatsApp</a>
          </div>
        </div>
        <div className="bg-card gold-border rounded-2xl p-8 mb-16">
          <div className="flex items-center gap-3 mb-3">
            <Clock size={18} className="text-gold shrink-0" />
            <span className="text-ivory font-medium">Showroom Timings</span>
          </div>
          <p className="text-gold text-lg font-medium">{siteData.timings}</p>
          <p className="text-subtle text-sm mt-2">Open All 7 Days · Valet Parking Available</p>
        </div>
      </section>

      {/* MAP + FORM */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-card gold-border rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[3/2]">
            <div className="relative w-full h-full">
              <iframe
                title="Wudenza Furniture Showroom Location"
                src="https://www.google.com/maps/embed/v1/place?q=Ground+Floor+Titanium+City+Arcade+Near+Thaltej+Cross+Road+SG+Highway+Ahmedabad+Gujarat+380054&key=AIzaSyDUMMY_KEY_FOR_DEMO"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 right-4 z-10">
                <a href="https://maps.google.com/?q=Ground+Floor+Titanium+City+Arcade+Thaltej+SG+Highway+Ahmedabad" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gold text-obsidian font-semibold px-4 py-2 rounded-md hover:bg-gold-hover transition-colors">
                  Open in Google Maps <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
          <div className="bg-card gold-border rounded-2xl p-6 md:p-10">
            <h2 className="font-display text-2xl md:text-3xl text-gold mb-6">Quick Contact / Callback</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-ivory font-medium block">Full Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Rohan Mehta" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory font-medium block">Phone Number</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 9XXXXXXXXX" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-ivory font-medium block">Subject / Message</label>
                <textarea value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} rows={3} placeholder="How can we help you?" className="w-full bg-elevated border gold-border rounded-md px-3 py-2.5 text-ivory focus:outline-none focus:border-gold" />
              </div>
              <button type="submit" className="w-full bg-gold hover:bg-gold-hover text-obsidian font-semibold py-3.5 rounded-md transition-colors flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
