"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatNaira } from "@/lib/speakers";

const LINEUP = [
  {
    id: "core-lime",
    badge: "Bestseller",
    name: "ADDEK Core",
    finish: "Obsidian Lime",
    spec: "30W · 6-Mic · Smart Display",
    price: 135000,
    image: "/images/speaker-obsidian-lime.jpg",
  },
  {
    id: "pro-cyan",
    badge: "Flagship",
    name: "ADDEK Studio Pro",
    finish: "Midnight Cyan",
    spec: "60W · 8-Mic · Dual Woofer",
    price: 210000,
    image: "/images/speaker-midnight-cyan.jpg",
  },
  {
    id: "mini-silver",
    badge: "Compact",
    name: "ADDEK Mini",
    finish: "Titanium Silver",
    spec: "15W · 4-Mic · 8hr Battery",
    price: 85000,
    image: "/images/speaker-titanium-silver.jpg",
  },
  {
    id: "core-white",
    badge: "Limited",
    name: "ADDEK Core",
    finish: "Stealth White",
    spec: "30W · 6-Mic · Smart Display",
    price: 135000,
    image: "/images/speaker-stealth-white.jpg",
  },
];

export default function SpeakerLineupSection() {
  return (
    <section
      id="preorder-lineup"
      className="relative overflow-hidden border-t border-[#161D13] bg-[#0A0D08] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8FF00]">
              PRE-ORDER LINEUP
            </p>
            <h2 className="font-display text-[40px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[52px]">
              Choose your{" "}
              <span className="text-[#B8FF00]">ADDEK.</span>
            </h2>
          </motion.div>

          <Link
            href="/preorder"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:border-[#B8FF00] hover:text-[#B8FF00] md:self-auto"
          >
            Open ADDEK App
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4-Card Speaker Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LINEUP.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#1F291A] bg-[#0F150C] p-4 transition-colors hover:border-[#B8FF00]/60"
            >
              <div>
                <div className="relative overflow-hidden rounded-[14px] bg-[#080A08]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.name} in ${item.finish}`}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0A0D08]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#B8FF00] backdrop-blur-md">
                    {item.badge}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-[19px] font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="text-[13px] font-medium text-[#B8FF00]">
                    {item.finish}
                  </p>
                  <p className="mt-1.5 text-[12px] text-[#9AA396]">
                    {item.spec}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1D2619] pt-4">
                <span className="font-display text-[17px] font-bold text-white">
                  {formatNaira(item.price)}
                </span>
                <Link
                  href="/preorder"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#B8FF00] px-4 py-2 text-[12px] font-bold text-[#0A0D08] transition-colors hover:bg-[#c8ff33]"
                >
                  Pre-Order
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
