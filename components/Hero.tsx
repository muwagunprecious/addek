"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#0A0D08] py-20 md:py-28"
    >
      {/* Subtle olive-green radial ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,rgba(140,210,0,0.14)_0%,rgba(26,38,14,0.22)_40%,transparent_72%)]"
      />

      {/* Concentric subtle soundwave arcs behind headline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 h-[85%] w-[65%] opacity-20"
      >
        <circle cx="240" cy="540" r="240" stroke="#8CC600" strokeWidth="1" />
        <circle cx="240" cy="540" r="320" stroke="#8CC600" strokeWidth="1" />
        <circle cx="240" cy="540" r="400" stroke="#8CC600" strokeWidth="1" />
      </svg>

      {/* Large angled olive-green double-chevron brand graphic on right */}
      <motion.svg
        aria-hidden="true"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewBox="0 0 520 520"
        fill="none"
        className="pointer-events-none absolute -bottom-16 -right-12 h-[420px] w-[420px] opacity-35 md:h-[560px] md:w-[560px] lg:-right-6 lg:h-[640px] lg:w-[640px]"
      >
        <path
          d="M110 355L255 125L495 275"
          stroke="#6A9A00"
          strokeWidth="62"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        <path
          d="M195 470L300 305L485 420"
          stroke="#6A9A00"
          strokeWidth="62"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
      </motion.svg>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col justify-between px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[780px]"
        >
          <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8FF00] md:text-[12px]">
            INDIGENOUS. SMART. EFFICIENT.
          </p>

          <h1 className="font-display text-[52px] font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-[68px] md:text-[84px] lg:text-[96px]">
            <span className="block">Technology.</span>
            <span className="block">In our</span>
            <span className="block text-[#B8FF00]">own voice.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-20 md:mt-28"
        >
          <a
            href="#who-we-are"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#D5DBD2] transition-colors hover:text-[#B8FF00]"
          >
            We are ADDEK
          </a>
        </motion.div>
      </div>
    </section>
  );
}
