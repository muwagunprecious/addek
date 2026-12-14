"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FounderSection() {
  return (
    <section id="founder" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Founder Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="flex aspect-[4/5] w-full flex-col justify-between rounded-[12px] border border-[#D5D8CE] bg-[#F3F5EF] p-8">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
                  FOUNDER PORTRAIT
                </span>
                <span className="h-2 w-2 rounded-full bg-[#C8F000]" />
              </div>

              <div className="my-auto text-center">
                <p className="font-display text-[20px] font-semibold text-[#080A08]">
                  Oyindamola Deji-Agboola
                </p>
                <p className="mt-2 text-[13px] text-[#747A6D]">
                  Authentic founder photograph to be supplied.
                </p>
              </div>

              <div className="border-t border-[#D5D8CE] pt-4 text-[12px] text-[#555B50]">
                Electrical &amp; Electronics Engineering · Embedded Systems · AI
              </div>
            </div>
          </motion.div>

          {/* Right Column: Biography & Info Block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
              THE PERSON BEHIND THE IDEA
            </p>
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#080A08] md:text-[48px]">
              Building technology that understands where we come from.
            </h2>

            <p className="mt-7 text-[17px] leading-[1.7] text-[#353A32] md:text-[18px]">
              Oyindamola Deji-Agboola is an Electrical and Electronics
              Engineering professional, embedded systems and IoT engineer, and AI
              builder developing ADDEK — a hybrid multilingual smart speaker
              designed to understand and speak African languages.
            </p>

            <p className="mt-5 text-[16px] leading-[1.7] text-[#555B50]">
              Through ADDEK, she is exploring the intersection of artificial
              intelligence, hardware engineering and African linguistic
              identity, working towards a future where technology can interact
              more naturally with the languages people speak.
            </p>

            {/* Professional Information Block */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#E8EAE3] py-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#747A6D]">
                  FOUNDER
                </p>
                <p className="mt-1.5 font-display text-[17px] font-semibold text-[#080A08]">
                  Oyindamola Deji-Agboola
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#747A6D]">
                  FOCUS AREAS
                </p>
                <p className="mt-1.5 text-[15px] font-medium text-[#080A08]">
                  Embedded Systems · AI · IoT · Hardware Innovation
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://www.linkedin.com/in/oyindamola-deji-agboola-engr-yinka"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#080A08] px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#1C201B] active:scale-[0.99]"
              >
                Connect with the Founder
                <ArrowUpRight className="h-4 w-4 text-[#C8F000]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
