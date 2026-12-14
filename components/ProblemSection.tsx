"use client";

import { motion } from "framer-motion";

const PROBLEM_POINTS = [
  {
    number: "01",
    title: "Language gaps",
    description:
      "Mainstream voice AI struggles with underrepresented African languages.",
  },
  {
    number: "02",
    title: "Cultural context",
    description:
      "Pronunciation, intonation, and nuance matter as much as words.",
  },
  {
    number: "03",
    title: "The next generation",
    description:
      "Children deserve modern technology in their native languages.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="bg-[#F3F5EF] py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Concise Headline & 3 Tight Points */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
              THE PROBLEM
            </p>
            <h2 className="font-display text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#080A08] md:text-[44px] lg:text-[52px]">
              Technology has learned to speak. But has it learned to understand
              us?
            </h2>

            <div className="mt-10 divide-y divide-[#D5D8CE] border-y border-[#D5D8CE]">
              {PROBLEM_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-5">
                    <span className="font-display text-[14px] font-semibold text-[#080A08]">
                      <span className="mr-2 text-[#555B50]">{point.number}</span>
                      {point.title}
                    </span>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-[15px] leading-[1.6] text-[#555B50]">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Photography with Lemon-Green Accent */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[14px] border border-[#D5D8CE] bg-[#080A08]">
              <img
                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=80"
                alt="African woman smiling and speaking naturally"
                loading="lazy"
                className="h-[440px] w-full object-cover object-center opacity-90 transition-transform duration-700 hover:scale-[1.02] md:h-[520px]"
              />
              {/* Subtle Lemon-Green Gradient Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A08] via-transparent to-[#C8F000]/15"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-[8px] border border-[#292D27] bg-[#080A08]/85 px-5 py-3.5 backdrop-blur-sm">
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#C8F000]">
                  VOICE WITHOUT BARRIERS
                </span>
                <span className="h-2 w-2 rounded-full bg-[#C8F000]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
