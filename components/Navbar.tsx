"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "The Technology", href: "#technology", id: "technology" },
  { label: "Our Vision", href: "#vision", id: "vision" },
  { label: "The Founder", href: "#founder", id: "founder" },
  { label: "Updates", href: "#updates", id: "updates" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 140) };
      });

      const closest = offsets.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      if (closest.top < 420) {
        setActiveSection(closest.id);
      } else if (window.scrollY < 200) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#1C201B] transition-colors duration-200 ${
        scrolled ? "bg-[#080A08]/95 backdrop-blur-md" : "bg-[#080A08]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-16">
        {/* Left: ADDEK Wordmark in Lemon Green */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-[-0.04em] text-[#C8F000] focus:outline-none"
          aria-label="ADDEK Home"
        >
          ADDEK
        </a>

        {/* Centre: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#C8F000]"
                    : "text-[#D5D8CE] hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8F000]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Contact Us CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-[6px] bg-[#C8F000] px-5 py-2.5 text-[14px] font-semibold text-[#080A08] transition-colors duration-150 hover:bg-[#bce200] active:scale-[0.99] md:inline-flex"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#292D27] text-white md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1C201B] bg-[#080A08] px-5 pb-8 pt-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-[6px] px-3 py-3 text-[16px] font-medium ${
                    isActive
                      ? "bg-[#1C201B] text-[#C8F000]"
                      : "text-[#D5D8CE] hover:bg-[#1C201B] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#C8F000]" />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-4 inline-flex w-full items-center justify-center rounded-[6px] bg-[#C8F000] px-5 py-3 text-[15px] font-semibold text-[#080A08]"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
