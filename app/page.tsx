"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAreSection from "@/components/WhoWeAreSection";
import CultureBannerSection from "@/components/CultureBannerSection";
import ProductSection from "@/components/ProductSection";
import SpeakerLineupSection from "@/components/SpeakerLineupSection";
import WhatDrivesUsSection from "@/components/WhatDrivesUsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#0A0D08] text-white">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <WhoWeAreSection />
          <CultureBannerSection />
          <ProductSection />
          <SpeakerLineupSection />
          <WhatDrivesUsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
