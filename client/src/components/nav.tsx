import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Nav() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const links = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111111]/95 backdrop-blur-md border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
      data-testid="nav-header"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" data-testid="link-logo">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <polygon
                    points="16,2 30,26 2,26"
                    fill="none"
                    stroke="#7FFFD4"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="16,9 24,23 8,23"
                    fill="#7FFFD4"
                    opacity="0.25"
                  />
                  <circle cx="16" cy="16" r="2.5" fill="#7FFFD4" />
                </svg>
              </div>
              <span className="text-[#FAD6A5] font-semibold text-lg tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Enki Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
            {links.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-nav-${link.label.toLowerCase()}`}>
                <span
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive(link.href)
                      ? "text-[#FAD6A5]"
                      : "text-[#FAD6A5]/60 hover:text-[#FAD6A5]"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="ml-4">
              <Button
                asChild
                className="bg-[#7FFFD4] text-[#111111] font-semibold px-5 rounded-md"
                data-testid="button-nav-book-call"
              >
                <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer">
                  Book a Free Call
                </a>
              </Button>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-[#FAD6A5] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden bg-[#111111]/98 backdrop-blur-md border-t border-white/[0.06]"
          data-testid="nav-mobile"
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-mobile-${link.label.toLowerCase()}`}>
                <span
                  className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive(link.href)
                      ? "text-[#FAD6A5] bg-white/5"
                      : "text-[#FAD6A5]/60"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="pt-2 pb-2">
              <Button
                asChild
                className="w-full bg-[#7FFFD4] text-[#111111] font-semibold rounded-md"
                data-testid="button-mobile-book-call"
              >
                <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer">
                  Book a Free Call
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
