"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    letter: "I",
    title: "Indigenous",
    description: "Culture is a starting point for innovation.",
  },
  {
    letter: "S",
    title: "Smart",
    description: "Ideas should make a meaningful difference.",
  },
  {
    letter: "É",
    title: "Efficient",
    description: "Good design respects everyday realities.",
  },
];

export default function WhatDrivesUsSection() {
  return (
    <section
      id="what-drives-us"
      className="relative overflow-hidden border-t border-[#161D13] bg-[#080A08] py-20 md:py-28 lg:py-32"
    >
      {/* Top-right diagonal olive accent block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-0 h-28 w-28 opacity-40 md:right-16 md:h-36 md:w-36"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #273808 0px, #273808 4px, transparent 4px, transparent 16px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-[820px]"
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D5DBD2]">
            WHAT DRIVES US
          </p>

          <h2 className="font-display text-[42px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[54px] md:text-[66px]">
            <span className="block">Your language.</span>
            <span className="block">Your culture.</span>
            <span className="block text-[#B8FF00]">Your place in the future.</span>
          </h2>
        </motion.div>

        {/* I · S · É Three-Column Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="border-t border-[#1F271B] pt-8"
            >
              <span className="font-display text-[56px] font-bold leading-none text-[#B8FF00] md:text-[64px]">
                {pillar.letter}
              </span>
              <h3 className="mt-5 font-display text-[20px] font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#9AA396]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
        {/* Official ADDEK Brand Visual Showcase */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              src: "/images/brand/ev-speaker.jpg",
              alt: "ADDEK acoustic hardware craft",
              label: "PRECISION ACOUSTICS",
            },
            {
              src: "/images/brand/youth-lifestyle.jpg",
              alt: "ADDEK African cultural identity",
              label: "BUILT FOR PEOPLE",
            },
            {
              src: "/images/brand/car-speaker.jpg",
              alt: "ADDEK speaker integration",
              label: "EVERYDAY REALITIES",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="group relative overflow-hidden rounded-[16px] border border-[#1E271A] bg-[#0F150C]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A08]/85 via-transparent to-transparent"
              />
              <span className="absolute bottom-3.5 left-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8FF00]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
