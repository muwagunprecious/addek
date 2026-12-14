"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";

/**
 * Hero image: swap this URL for `/images/hero.jpg` once your custom ADDEK photo is saved in `public/images/hero.jpg`.
 */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=2000&q=85";

const VOICES = [
  {
    id: "yoruba",
    language: "Yorùbá",
    phrase: "Ẹ káàbọ̀ sí ilé.",
    translation: "Welcome home.",
    langCode: "yo-NG",
  },
  {
    id: "igbo",
    language: "Igbo",
    phrase: "Nnọọ n'ụlọ.",
    translation: "Welcome home.",
    langCode: "ig-NG",
  },
  {
    id: "hausa",
    language: "Hausa",
    phrase: "Barka da zuwa gida.",
    translation: "Welcome home.",
    langCode: "ha-NG",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [voiceOn, setVoiceOn] = useState(false);
  const lastSpoken = useRef(-1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Gentle parallax on the photo
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  // Cycle Yorùbá → Igbo → Hausa as the hero scrolls away
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = v < 0.2 ? 0 : v < 0.45 ? 1 : 2;
    if (next !== voiceIndex) setVoiceIndex(next);
  });

  useEffect(() => {
    if (!voiceOn || lastSpoken.current === voiceIndex) return;
    lastSpoken.current = voiceIndex;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const v = VOICES[voiceIndex];
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(v.phrase);
    u.lang = v.langCode;
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }, [voiceIndex, voiceOn]);

  const toggleVoice = () => {
    if (voiceOn && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    lastSpoken.current = -1;
    setVoiceOn((p) => !p);
  };

  const voice = VOICES[voiceIndex];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[calc(100svh-80px)] min-h-[560px] w-full overflow-hidden bg-[#080A08]"
    >
      {/* Full-bleed lifestyle photograph */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMAGE}
          alt="A woman smiling in a warm, sunlit living room"
          fetchPriority="high"
          className="h-full w-full object-cover object-[center_30%]"
        />
      </motion.div>

      {/* Legibility gradients – black base with a faint lemon edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A08] via-[#080A08]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#C8F000]"
      />

      {/* Minimal overlay content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-10 md:px-8 md:pb-14 lg:px-16 lg:pb-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[42px] font-bold leading-[0.98] tracking-[-0.055em] text-white md:text-[56px] lg:text-[76px]"
          >
            A voice that
            <br />
            <span className="text-[#C8F000]">knows Africa.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 md:items-end"
          >
            {/* Live language pill – changes on scroll */}
            <button
              type="button"
              onClick={toggleVoice}
              aria-pressed={voiceOn}
              aria-label={voiceOn ? "Mute ADDEK voice" : "Hear ADDEK speak"}
              className="flex items-center gap-3 rounded-full border border-white/15 bg-[#080A08]/70 py-2 pl-2 pr-4 backdrop-blur-md transition-colors hover:border-[#C8F000]"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  voiceOn ? "bg-[#C8F000] text-[#080A08]" : "bg-white/10 text-white"
                }`}
              >
                {voiceOn ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </span>
              <span className="flex h-4 items-center gap-[3px]" aria-hidden="true">
                {[8, 14, 10, 16, 9].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={voiceOn ? { height: [h * 0.4, h, h * 0.4] } : { height: 3 }}
                    transition={{
                      duration: 1.1,
                      delay: i * 0.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-[3px] rounded-full bg-[#C8F000]"
                  />
                ))}
              </span>
              <motion.span
                key={voice.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-left text-[13px] leading-tight text-white"
              >
                <span className="block font-semibold text-[#C8F000]">
                  {voice.language}
                </span>
                <span className="block text-white/80">{voice.phrase}</span>
              </motion.span>
            </button>

            <a
              href="#introducing-addek"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#C8F000] px-6 py-3.5 text-[15px] font-semibold text-[#080A08] transition-colors hover:bg-[#bce200] active:scale-[0.99]"
            >
              Discover ADDEK
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
