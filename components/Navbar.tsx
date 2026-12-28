"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Who we are", href: "#who-we-are", id: "who-we-are" },
  { label: "Products", href: "#products", id: "products" },
  { label: "What drives us", href: "#what-drives-us", id: "what-drives-us" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      const closest = offsets.reduce((a, b) => (b.top < a.top ? b : a));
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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1A2117] bg-[#0A0D08]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 md:px-10 lg:px-16">
        {/* Left: Double-chevron mark + lowercase addek */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-white focus:outline-none"
          aria-label="addek Home"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-white"
          >
            <path
              d="M4.5 14L12 6.5L19.5 14"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 19L12 13.5L17.5 19"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-[22px] font-bold tracking-[-0.03em] text-white">
            addek
          </span>
        </a>

        {/* Centre: Navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#B8FF00]"
                    : "text-[#D5DBD2] hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Pre-Order & Get in touch CTAs + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="/preorder"
            className="hidden rounded-full bg-[#B8FF00] px-5 py-2.5 text-[13px] font-semibold text-[#0A0D08] transition-all duration-150 hover:bg-[#c8ff33] md:inline-flex"
          >
            Pre-Order App
          </a>
          <a
            href="#contact"
            className="hidden rounded-full border border-white/35 px-5 py-2.5 text-[13px] font-medium text-white transition-all duration-150 hover:border-[#B8FF00] hover:text-[#B8FF00] md:inline-flex"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#222B1E] text-white md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1A2117] bg-[#0A0D08] px-6 pb-8 pt-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-[16px] font-medium text-[#D5DBD2] hover:bg-[#141B10] hover:text-[#B8FF00]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-[#B8FF00] bg-[#B8FF00] px-6 py-3 text-[14px] font-semibold text-[#0A0D08]"
            >
              Get in touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
