import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Location",
    detail: "Gulberg III, Lahore, Pakistan",
    sub: "Visit us in store",
  },
  {
    icon: Phone,
    title: "Phone",
    detail: "+92 300 1234567",
    sub: "Mon–Sat, 10am–8pm",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "hello@letsstep.pk",
    sub: "We reply within 24 hours",
  },
  {
    icon: Clock,
    title: "Store Hours",
    detail: "Mon–Sat: 10am – 8pm",
    sub: "Sunday: 12pm – 6pm",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <span className="green-badge mb-4">Get In Touch</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2" data-testid="contact-title">
            Contact Us
          </h1>
          <p className="text-gray-300 mt-4 text-lg">
            We'd love to hear from you. Send us a message and we'll respond shortly.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="section-title mb-2">Talk to Us</h2>
            <p className="text-muted-foreground mb-8">
              Have a question about sizing, shipping, or our products? Reach out anytime — our team is here to help.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 hover:shadow-md transition-all duration-200"
                  data-testid={`contact-info-${i}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center mb-3">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-semibold text-muted-foreground mb-0.5">{info.title}</p>
                  <p className="font-semibold text-foreground">{info.detail}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{info.sub}</p>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-6 rounded-2xl overflow-hidden border border-border">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&h=300&fit=crop&crop=center"
                alt="Lahore, Pakistan"
                className="w-full h-48 object-cover"
              />
              <div className="bg-card p-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <p className="text-sm text-foreground font-medium">Gulberg III, Lahore — Pakistan's Fashion Capital</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="bg-card border border-border rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center" data-testid="success-message">
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground text-lg mb-6">
                  Thank you, {form.name}! We've received your message and will get back to you within 24 hours.
                </p>
                <button
                  className="btn-primary"
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  data-testid="send-another-btn"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-1">Send a Message</h2>
                <p className="text-muted-foreground text-sm mb-6">Fill in the form below and we'll be in touch soon.</p>
                <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Ali Hassan"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className={`w-full px-4 py-2.5 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm ${errors.name ? "border-red-500" : "border-border"}`}
                        data-testid="input-name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="ali@example.com"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        className={`w-full px-4 py-2.5 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm ${errors.email ? "border-red-500" : "border-border"}`}
                        data-testid="input-email"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                    <input
                      type="text"
                      placeholder="Order inquiry, size guide, etc."
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                      data-testid="input-subject"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      className={`w-full px-4 py-2.5 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none ${errors.message ? "border-red-500" : "border-border"}`}
                      data-testid="input-message"
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="btn-green w-full flex items-center justify-center gap-2 text-base"
                    data-testid="submit-btn"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
