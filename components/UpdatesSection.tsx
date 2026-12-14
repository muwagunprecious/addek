"use client";

import { motion } from "framer-motion";

const MILESTONES = [
  {
    stage: "RESEARCH & FOUNDATION",
    date: "2026",
    title: "Defining the four-language foundation",
    description:
      "Structuring the linguistic scope and voice interaction architecture around four initial Nigerian languages.",
  },
  {
    stage: "HARDWARE & EMBEDDED",
    date: "2026",
    title: "Hybrid smart speaker architecture",
    description:
      "Exploring the hardware-led integration of audio capture, embedded processing, and voice synthesis.",
  },
  {
    stage: "COMMUNITY & PARTNERSHIPS",
    date: "Ongoing",
    title: "Open for research and ecosystem collaboration",
    description:
      "Connecting with linguists, engineers, and organisations interested in advancing African-language AI.",
  },
];

export default function UpdatesSection() {
  return (
    <section id="updates" className="bg-[#F3F5EF] py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
              BUILDING ADDEK
            </p>
            <h2 className="font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#080A08] md:text-[42px]">
              Development journey and milestones.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[#D5D8CE] bg-[#080A08]">
              <img
                src="https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=900&q=80"
                alt="ADDEK smart speaker hardware development"
                loading="lazy"
                className="h-44 w-full object-cover opacity-90"
              />
            </div>
          </div>
        </motion.div>

        <div className="mt-12 divide-y divide-[#D5D8CE] border-y border-[#D5D8CE]">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8F000]" />
                  {item.stage}
                </span>
                <p className="mt-1 text-[13px] text-[#747A6D]">{item.date}</p>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-[20px] font-semibold text-[#080A08]">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-[15px] leading-[1.65] text-[#555B50]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
