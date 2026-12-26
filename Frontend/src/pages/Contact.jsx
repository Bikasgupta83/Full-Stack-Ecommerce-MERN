import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "react-toastify";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message received. Our support team will reply within 24 hours.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="border-b border-[#E5E2DC] pb-6 mb-10">
        <p className="text-xs text-[#78716C] mb-2">
          <Link to="/" className="hover:text-[#171614]">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#171614]">Contact</span>
        </p>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#171614]">
          Get in touch
        </h1>
        <p className="text-sm sm:text-base text-[#57534E] mt-2 max-w-lg">
          Questions about an order, product availability, or returns? Send us a note and we&apos;ll get back within one business day.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct channels */}
        <aside className="lg:col-span-4 bg-white border border-[#E5E2DC] rounded-lg divide-y divide-[#E5E2DC]">
          <div className="p-6 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
              <Phone className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#171614] mb-1">Phone</h2>
              <p className="text-xs text-[#78716C] mb-2">Mon–Sun, 9am–8pm EST</p>
              <p className="font-mono text-sm text-[#171614]">+1 (800) 555-0194</p>
            </div>
          </div>

          <div className="p-6 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
              <Mail className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#171614] mb-1">Email</h2>
              <p className="text-xs text-[#78716C] mb-2">Replies within 24 hours</p>
              <p className="text-sm text-[#171614]">support@exclusive-store.com</p>
              <p className="text-sm text-[#57534E]">orders@exclusive-store.com</p>
            </div>
          </div>

          <div className="p-6 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
              <MapPin className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#171614] mb-1">Studio</h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                742 Market Street, Suite 400
                <br />
                San Francisco, CA 94103
              </p>
            </div>
          </div>
        </aside>

        {/* Right: Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white border border-[#E5E2DC] rounded-lg p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="field-label">
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field py-2.5"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="field-label">
                Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field py-2.5"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-phone" className="field-label">
              Phone (optional)
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="+1 415 555 0198"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field py-2.5"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="field-label">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              placeholder="Tell us how we can help..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-field py-2.5 resize-none"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button type="submit" className="btn-primary px-6 py-2.5">
              <Send className="h-3.5 w-3.5" />
              Send message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
