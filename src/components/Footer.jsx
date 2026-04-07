import React from "react";
import { Waves } from "lucide-react";

const exploreLinks = [
  { label: "Marine Life", href: "#MarineLife" },
  { label: "Conservation", href: "#Conservation" },
  { label: "Expeditions", href: "#Expeditions" },
  { label: "About Us", href: "#About" },
];

const connectLinks = [
  { label: "Contact", href: "#" },
  { label: "Write for Us", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const Footer = () => {
  const handleScroll = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-dark-section pt-12 pb-6">
      <div className="container">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Logo + About (spans 2 cols on desktop) */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded-full p-1.5">
                <Waves className="w-5 h-5 text-white" />
              </div>
              <span className="text-white text-lg font-semibold font-serif tracking-tight">
                DeepBlue
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Dedicated to exploring and preserving the wonders of our oceans.
              Educate, inspire, protect.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h5>Explore</h5>
            <ul className="footer-link">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h5>Connect</h5>
            <ul className="footer-link">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 pt-6 text-white/40 text-xs">
          <p>© 2026 DeepBlue Blog. All rights reserved.</p>
          <p>
            Made with <span className="text-primary">♥</span> for the Ocean
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
