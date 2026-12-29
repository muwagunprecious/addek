"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CultureBannerSection() {
  return (
    <section
      aria-label="ADDEK Culture Showcase"
      className="relative overflow-hidden border-y border-[#1A2117] bg-[#080A08]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1440px]"
      >
        <div className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/addek-culture-banner.jpg"
            alt="ADDEK — African sound, voice, and culture"
            loading="lazy"
            className="h-[340px] w-full object-cover object-center sm:h-[440px] md:h-[540px] lg:h-[600px]"
          />
          {/* Subtle bottom vignette for crisp CTA legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080A08] via-[#080A08]/40 to-transparent"
          />

          <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:bottom-10 md:left-12 md:right-12">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8FF00]">
                THE SOUND OF AFRICA
              </p>
              <p className="mt-1 font-display text-[22px] font-bold text-white md:text-[28px]">
                Built for the way we speak and move.
              </p>
            </div>

            <Link
              href="/preorder"
              className="inline-flex items-center gap-2 rounded-full bg-[#B8FF00] px-6 py-3 text-[13px] font-bold text-[#080A08] transition-colors hover:bg-[#c8ff33]"
            >
              Pre-Order ADDEK
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
