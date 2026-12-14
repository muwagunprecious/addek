"use client";

import { motion } from "framer-motion";

const FUTURE_THEMES = [
  "More African languages.",
  "More accessible voice technology.",
  "A more inclusive AI ecosystem.",
];

export default function FutureSection() {
  return (
    <section className="bg-[#C8F000] py-16 text-[#080A08] md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#080A08]/80">
              THE FUTURE
            </p>
            <h2 className="font-display text-[40px] font-bold leading-[1.02] tracking-[-0.04em] text-[#080A08] md:text-[56px] lg:text-[72px]">
              The future should sound like us.
            </h2>
            <p className="mt-6 max-w-[600px] text-[17px] leading-[1.7] text-[#080A08]/85 md:text-[18px]">
              ADDEK begins with four Nigerian languages, building toward a future
              where African languages participate fully in voice AI.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[14px] border-2 border-[#080A08] bg-[#080A08]">
              <img
                src="https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80"
                alt="Smart speaker in future home"
                loading="lazy"
                className="h-60 w-full object-cover opacity-90"
              />
            </div>
          </div>
        </motion.div>

        {/* Subtle animated audio waveform */}
        <div
          aria-hidden="true"
          className="my-12 flex h-16 items-center gap-2 overflow-hidden"
        >
          {[
            16, 28, 42, 24, 54, 36, 48, 22, 60, 38, 52, 26, 44, 30, 56, 24,
            40, 20, 48, 32, 22, 36, 18,
          ].map((h, idx) => (
            <motion.span
              key={idx}
              animate={{ height: [h, h * 0.45, h] }}
              transition={{
                duration: 2.5,
                delay: idx * 0.09,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ height: h }}
              className="w-1.5 rounded-full bg-[#080A08]"
            />
          ))}
        </div>

        {/* Three Future-Facing Aspirational Themes */}
        <div className="grid grid-cols-1 gap-6 border-t border-[#080A08]/20 pt-8 md:grid-cols-3">
          {FUTURE_THEMES.map((theme, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#080A08]" />
              <p className="font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#080A08]">
                {theme}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
