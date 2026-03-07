import { Link } from "wouter";
import { EnkiMark } from "@/components/logo-mark";

export default function Footer() {
  return (
    <footer className="relative bg-[#111111]" data-testid="footer">
      <div className="relative bg-[#0d0d0d]/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <EnkiMark color="#FAD6A5" size={28} />
                <span className="text-[#FAD6A5] font-semibold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Enki Solutions
                </span>
              </div>
              <p className="text-[#FAD6A5]/50 text-sm leading-relaxed max-w-xs">
                AI built on creativity and wisdom. We help businesses use technology to do what they've always done — just better, faster, and smarter.
              </p>
            </div>

            {/* Pages */}
            <div>
              <p className="text-[#FAD6A5]/40 text-xs font-semibold uppercase tracking-widest mb-4">Pages</p>
              <ul className="space-y-3">
                {[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} data-testid={`link-footer-${link.label.toLowerCase()}`}>
                      <span className="text-[#FAD6A5]/50 text-sm hover:text-[#FAD6A5] transition-colors cursor-pointer">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[#FAD6A5]/40 text-xs font-semibold uppercase tracking-widest mb-4">Get in Touch</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:benjamin.rytting@enkisolutions.net"
                    className="text-[#FAD6A5]/50 text-sm hover:text-[#FAD6A5] transition-colors"
                    data-testid="link-footer-email"
                  >
                    benjamin.rytting@enkisolutions.net
                  </a>
                </li>
                <li>
                  <a
                    href="https://enkisolutions.net"
                    className="text-[#FAD6A5]/50 text-sm hover:text-[#FAD6A5] transition-colors"
                    data-testid="link-footer-website"
                  >
                    enkisolutions.net
                  </a>
                </li>
                <li>
                  <a
                    href="https://calendly.com/enkisolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7FFFD4] text-sm hover:text-[#afffec] transition-colors"
                    data-testid="link-footer-calendly"
                  >
                    Book a Free Call →
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[#FAD6A5]/30 text-xs">
              © 2026 Benjamin Rytting · Enki Solutions. All rights reserved.
            </p>
            <p className="text-[#FAD6A5]/20 text-xs italic">
              Wisdom-driven AI for businesses ready to grow.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
