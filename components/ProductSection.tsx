"use client";

import { motion } from "framer-motion";

export default function ProductSection() {
  return (
    <section
      id="introducing-addek"
      className="bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        {/* Full-Width Dark Studio Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[16px] bg-[#080A08] p-8 text-white md:p-12 lg:p-16"
        >
          {/* Dramatic Bottom-Up Studio Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(200,240,0,0.22)_0%,rgba(255,255,255,0.06)_35%,transparent_70%)]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Top-Left Category & Headline */}
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#C8F000]">
                INTRODUCING ADDEK
              </p>
              <h2 className="mt-3 font-display text-[36px] font-semibold leading-[1.04] tracking-[-0.03em] text-white md:text-[52px]">
                Your language. Your voice. Your technology.
              </h2>
              <p className="mt-5 max-w-[480px] text-[16px] leading-[1.65] text-[#D5D8CE]">
                A hybrid multilingual smart speaker engineered to bring
                African-language understanding into everyday life.
              </p>
            </div>

            {/* Right Studio Hardware Visual */}
            <div className="flex flex-col items-center justify-center lg:col-span-6">
              <div className="relative overflow-hidden rounded-[16px] border border-[#292D27] bg-[#080A08] shadow-[0_32px_70px_rgba(0,0,0,0.9)]">
                <img
                  src="https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1000&q=85"
                  alt="ADDEK Smart Speaker Studio"
                  loading="lazy"
                  className="h-[300px] w-full max-w-[420px] object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A08] via-transparent to-[#C8F000]/15"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two-Column Dark Studio Feature Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 01 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[16px] bg-[#080A08] p-8 text-white md:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[radial-gradient(ellipse_at_bottom,rgba(200,240,0,0.16)_0%,transparent_70%)]"
            />
            <div className="relative z-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C8F000]">
                01 — MULTILINGUAL INTERACTION
              </span>
              <h3 className="mt-3 font-display text-[26px] font-semibold text-white">
                Built around African voices
              </h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-[1.65] text-[#A5AA9D]">
                Focused on pronunciation, intonation, and linguistic nuance
                across supported African languages.
              </p>
            </div>
            <div className="relative z-10 mt-8 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-[#C8F000]" />
              <span className="h-1.5 w-2 rounded-full bg-[#353A32]" />
              <span className="h-1.5 w-2 rounded-full bg-[#353A32]" />
            </div>
          </motion.div>

          {/* Card 02 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[16px] bg-[#080A08] p-8 text-white md:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.1)_0%,transparent_70%)]"
            />
            <div className="relative z-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C8F000]">
                02 — HYBRID INTELLIGENCE
              </span>
              <h3 className="mt-3 font-display text-[26px] font-semibold text-white">
                Hardware-led voice AI
              </h3>
              <p className="mt-3 max-w-[420px] text-[15px] leading-[1.65] text-[#A5AA9D]">
                Bringing AI-powered voice interaction into a dedicated,
                purpose-built physical device.
              </p>
            </div>
            <div className="relative z-10 mt-8 flex items-center gap-2">
              <span className="h-1.5 w-2 rounded-full bg-[#353A32]" />
              <span className="h-1.5 w-8 rounded-full bg-[#C8F000]" />
              <span className="h-1.5 w-2 rounded-full bg-[#353A32]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
