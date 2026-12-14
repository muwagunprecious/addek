import { ArrowUpRight } from "lucide-react";

const FOOTER_NAV = [
  { label: "Home", href: "#top" },
  { label: "The Technology", href: "#technology" },
  { label: "Our Vision", href: "#vision" },
  { label: "The Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080A08] py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 border-b border-[#292D27] pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-[-0.04em] text-white">
              ADDEK
            </p>
            <p className="mt-3 text-[16px] text-[#C8F000]">
              A voice that knows Africa.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#747A6D]">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[15px] text-[#D5D8CE] transition-colors hover:text-[#C8F000]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Social */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#747A6D]">
              CONNECT
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="https://www.linkedin.com/in/oyindamola-deji-agboola-engr-yinka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] text-[#D5D8CE] transition-colors hover:text-[#C8F000]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-[13px] text-[#747A6D] sm:flex-row sm:items-center">
          <p>Building a future where African languages belong in technology.</p>
          <p>© 2026 ADDEK. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
