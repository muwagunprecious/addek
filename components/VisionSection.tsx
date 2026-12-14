"use client";

import { motion } from "framer-motion";

export default function VisionSection() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-[#080A08] py-16 text-white md:py-24 lg:py-32"
    >
      {/* Subtle Portrait Background with Lemon-Green Tint */}
      <img
        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=80"
        alt="African portrait"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080A08] via-[#080A08]/90 to-[#C8F000]/10"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Core Vision */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#C8F000]">
              WHY AFRICAN LANGUAGES MATTER
            </p>
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-white md:text-[48px] lg:text-[60px]">
              Language carries more than words.
            </h2>
            <p className="mt-7 max-w-[600px] text-[17px] leading-[1.7] text-[#D5D8CE] md:text-[18px]">
              It carries memory, identity, knowledge, history and the ways
              communities understand the world. As artificial intelligence becomes
              part of everyday life, African languages deserve a place in that
              future.
            </p>
          </motion.div>

          {/* Right Column: Three Statements */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center divide-y divide-[#292D27] border-y border-[#292D27] lg:col-span-5"
          >
            <div className="py-7">
              <p className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-white md:text-[28px]">
                <span className="text-[#C8F000]">Preserve</span> what makes us
                unique.
              </p>
            </div>
            <div className="py-7">
              <p className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-white md:text-[28px]">
                Make technology more{" "}
                <span className="text-[#C8F000]">accessible.</span>
              </p>
            </div>
            <div className="py-7">
              <p className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-white md:text-[28px]">
                Bring our languages into the{" "}
                <span className="text-[#C8F000]">future.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
