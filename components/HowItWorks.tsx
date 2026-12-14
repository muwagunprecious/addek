"use client";

import { motion } from "framer-motion";
import { Cpu, Mic, Volume2 } from "lucide-react";

const STAGES = [
  {
    stage: "STAGE 01",
    title: "LISTEN",
    description: "Captures spoken input through precision audio hardware.",
    Icon: Mic,
  },
  {
    stage: "STAGE 02",
    title: "UNDERSTAND",
    description: "Interprets African languages, tone, and context.",
    Icon: Cpu,
  },
  {
    stage: "STAGE 03",
    title: "RESPOND",
    description: "Delivers natural voice responses in your language.",
    Icon: Volume2,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F3F5EF] py-16 md:py-24 lg:py-32"
    >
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
              BEHIND THE VOICE
            </p>
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#080A08] md:text-[48px] lg:text-[60px]">
              More than a speaker. An entire technology stack.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[#D5D8CE] bg-[#080A08]">
              <img
                src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80"
                alt="Smart speaker audio hardware"
                loading="lazy"
                className="h-52 w-full object-cover opacity-90"
              />
            </div>
          </div>
        </motion.div>

        {/* Animated Horizontal Technical Diagram */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {STAGES.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="relative flex flex-col justify-between rounded-[12px] border border-[#D5D8CE] bg-white p-7 md:p-8"
              >
                {/* Connector line on desktop */}
                {idx < STAGES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block"
                  >
                    <div className="absolute -right-8 top-14 z-10 h-[1px] w-8 bg-[#080A08]" />
                    <motion.div
                      animate={{ x: [0, 26, 0] }}
                      transition={{
                        duration: 2.6,
                        delay: idx * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -right-8 top-[53px] z-20 h-1.5 w-1.5 rounded-full bg-[#C8F000]"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
                      {item.stage}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#080A08] text-[#C8F000]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-8 font-display text-[28px] font-semibold tracking-[-0.02em] text-[#080A08]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#555B50]">
                    {item.description}
                  </p>
                </div>

                {/* Mini signal bar */}
                <div className="mt-8 flex items-center gap-1.5 border-t border-[#E8EAE3] pt-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8F000]" />
                  <span className="h-[1px] flex-1 bg-[#E8EAE3]" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#747A6D]">
                    {item.title}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
