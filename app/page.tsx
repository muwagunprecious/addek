"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ProductSection from "@/components/ProductSection";
import LanguageSection from "@/components/LanguageSection";
import HowItWorks from "@/components/HowItWorks";
import TechnologySection from "@/components/TechnologySection";
import VisionSection from "@/components/VisionSection";
import FounderSection from "@/components/FounderSection";
import FutureSection from "@/components/FutureSection";
import UpdatesSection from "@/components/UpdatesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-white text-[#080A08]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ProblemSection />
          <ProductSection />
          <LanguageSection />
          <HowItWorks />
          <TechnologySection />
          <VisionSection />
          <FounderSection />
          <FutureSection />
          <UpdatesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
