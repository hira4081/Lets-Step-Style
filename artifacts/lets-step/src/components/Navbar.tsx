import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingBag } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <span className="flex items-center gap-2 group cursor-pointer" data-testid="nav-logo">
            <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
              <span className="text-background font-bold text-xs">LS</span>
            </div>
            <span className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-200">
              Lets <span className="text-primary">Step</span>
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`nav-link text-sm pb-0.5 cursor-pointer ${location === link.href ? "active" : ""}`}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/products">
            <button
              className="btn-primary text-sm flex items-center gap-2"
              data-testid="nav-shop-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              Shop Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-btn"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background" data-testid="mobile-menu">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    location === link.href
                      ? "bg-accent text-primary"
                      : "text-foreground hover:bg-muted"
                  }`}
                  onClick={() => setMenuOpen(false)}
                  data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-border">
              <Link href="/products">
                <button
                  className="btn-green w-full text-sm flex items-center justify-center gap-2"
                  onClick={() => setMenuOpen(false)}
                  data-testid="mobile-shop-btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Shop Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
