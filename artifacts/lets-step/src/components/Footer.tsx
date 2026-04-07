import { Link } from "wouter";
import { Instagram, Twitter, Facebook, Youtube, ArrowRight } from "lucide-react";

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const categories = [
  "Running Shoes",
  "Casual Sneakers",
  "Formal Shoes",
  "Boots",
  "Sports Shoes",
  "Traditional Khussa",
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Stay in the loop</h3>
              <p className="text-gray-400 text-sm mt-1">New drops, exclusive deals — right to your inbox.</p>
            </div>
            <div className="flex gap-2 max-w-md w-full">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                data-testid="newsletter-email"
              />
              <button
                className="btn-green flex items-center gap-1.5 text-sm px-4 py-2.5 whitespace-nowrap"
                data-testid="newsletter-submit"
                onClick={() => alert("Thanks for subscribing!")}
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <span className="text-foreground font-bold text-xs">LS</span>
              </div>
              <span className="font-serif text-xl font-bold text-white">
                Lets <span className="text-primary">Step</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Pakistan's premier footwear brand — blending style, comfort, and affordability since 2018.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-primary flex items-center justify-center transition-colors duration-200"
                  data-testid={`social-${s.label.split("/")[0].toLowerCase().trim()}`}
                >
                  <s.icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>
                    <span className="text-gray-400 text-sm hover:text-primary transition-colors cursor-pointer">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2.5">
              {categories.map((c) => (
                <li key={c}>
                  <Link href="/products">
                    <span className="text-gray-400 text-sm hover:text-primary transition-colors cursor-pointer">
                      {c}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">Address</span>
                Gulberg III, Lahore, Pakistan
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">Phone</span>
                +92 300 1234567
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">Email</span>
                hello@letsstep.pk
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-0.5">Hours</span>
                Mon–Sat: 10am – 8pm
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Lets Step. All rights reserved. Made with ❤️ in Pakistan.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Shipping Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
