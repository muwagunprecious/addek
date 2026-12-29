"use client";

import { motion } from "framer-motion";

const WAVEFORM_BARS = [
  16, 26, 38, 22, 48, 64, 40, 82, 56, 92, 68, 44, 76, 52, 34, 60, 28, 18,
];

export default function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="relative overflow-hidden border-t border-[#161D13] bg-[#0B0F09] py-20 md:py-28 lg:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_65%,rgba(140,210,0,0.08)_0%,transparent_60%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D5DBD2]">
            MORE THAN A SINGLE PRODUCT
          </p>

          <h2 className="font-display text-[42px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[54px] md:text-[66px]">
            <span className="block">A company built</span>
            <span className="block">
              around{" "}
              <span className="relative inline-block text-[#B8FF00]">
                people.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-gradient-to-r from-[#B8FF00] via-[#B8FF00]/60 to-transparent"
                />
              </span>
            </span>
          </h2>
        </motion.div>

        {/* Two-column editorial + waveform card layout */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Voice Waveform Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="relative flex min-h-[320px] flex-col items-center justify-between overflow-hidden rounded-[18px] border border-[#1E271A] bg-[#0D130A] px-8 py-10 text-center md:min-h-[360px] md:py-12">
              {/* Subtle concentric background circles */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 360"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              >
                <circle cx="250" cy="180" r="110" stroke="#4D6E12" strokeWidth="1" />
                <circle cx="250" cy="180" r="180" stroke="#4D6E12" strokeWidth="1" />
                <circle cx="250" cy="180" r="245" stroke="#4D6E12" strokeWidth="1" />
              </svg>

              <div className="relative z-10">
                <p className="font-display text-[24px] font-bold leading-[1.2] text-white md:text-[28px]">
                  Our voices.
                </p>
                <p className="font-display text-[24px] font-bold leading-[1.2] text-[#B8FF00] md:text-[28px]">
                  Our possibilities.
                </p>
              </div>

              {/* Animated vertical lime waveform */}
              <div
                aria-hidden="true"
                className="relative z-10 my-6 flex h-28 items-center justify-center gap-2"
              >
                {WAVEFORM_BARS.map((height, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      height: [height * 0.55, height, height * 0.65, height * 0.9, height * 0.55],
                    }}
                    transition={{
                      duration: 2.2,
                      delay: idx * 0.08,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ height }}
                    className="w-[3.5px] rounded-full bg-gradient-to-b from-[#B8FF00] via-[#8AD600] to-[#3E6300]"
                  />
                ))}
              </div>

              <p className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A9484]">
                ROOTED HERE. THINKING BEYOND.
              </p>
            </div>
          </motion.div>

          {/* Right: Editorial Photo + Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="max-w-[520px]">
              <div className="mb-7 overflow-hidden rounded-[16px] border border-[#1E271A] bg-[#0D130A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/youth-lifestyle.jpg"
                  alt="ADDEK built around people"
                  loading="lazy"
                  className="h-56 w-full object-cover object-top"
                />
              </div>

              <h3 className="font-display text-[22px] font-medium leading-[1.4] text-white md:text-[26px]">
                <span className="block">Our story begins with voice.</span>
                <span className="block">Our ambition reaches further.</span>
              </h3>

              <p className="mt-5 text-[15px] leading-[1.75] text-[#9AA396] md:text-[16px]">
                ADDEK brings a human perspective to technology: the languages we
                speak, the culture we carry, and the lives we want to build.
              </p>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#9AA396] md:text-[16px]">
                We believe innovation should make room for who we are.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
