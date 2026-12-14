"use client";

import { motion } from "framer-motion";

const TECHNOLOGIES = [
  {
    number: "01",
    name: "Artificial Intelligence",
    description: "Tuned for African linguistic diversity.",
  },
  {
    number: "02",
    name: "Speech Recognition",
    description: "Accurately interprets spoken words and tone.",
  },
  {
    number: "03",
    name: "Natural Language Processing",
    description: "Understands meaning, context, and structure.",
  },
  {
    number: "04",
    name: "Speech Synthesis",
    description: "Generates natural-sounding spoken responses.",
  },
  {
    number: "05",
    name: "Embedded Systems",
    description: "Dedicated edge computing inside the device.",
  },
  {
    number: "06",
    name: "Hardware Engineering",
    description: "Purpose-built acoustic and electronic design.",
  },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="bg-white py-16 md:py-24 lg:py-32">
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
              ENGINEERING AFRICAN INTELLIGENCE
            </p>
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#080A08] md:text-[48px] lg:text-[60px]">
              Built at the intersection of AI and hardware.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[#E8EAE3] bg-[#080A08]">
              <img
                src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80"
                alt="Speaker acoustic engineering"
                loading="lazy"
                className="h-52 w-full object-cover opacity-90"
              />
            </div>
          </div>
        </motion.div>

        {/* Two-column editorial grid */}
        <div className="mt-14 grid grid-cols-1 border-t border-[#080A08] md:grid-cols-2">
          {TECHNOLOGIES.map((tech, idx) => (
            <motion.div
              key={tech.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
              className={`border-b border-[#E8EAE3] py-8 ${
                idx % 2 === 0 ? "md:border-r md:border-[#E8EAE3] md:pr-10" : "md:pl-10"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-[13px] font-semibold text-[#555B50]">
                  {tech.number}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8F000]" />
              </div>
              <h3 className="mt-4 font-display text-[24px] font-semibold tracking-[-0.02em] text-[#080A08]">
                {tech.name}
              </h3>
              <p className="mt-3 max-w-[460px] text-[15px] leading-[1.65] text-[#555B50]">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
