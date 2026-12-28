"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

const SAMPLE_LANGUAGES = [
  {
    id: "yoruba",
    name: "Yorùbá",
    phrase: "Ẹ káàbọ̀ sí ilé. Báwo ni mo ṣe lè ràn yín lọ́wọ́?",
    translation: "Welcome home. How can I help you?",
    langCode: "yo-NG",
  },
  {
    id: "igbo",
    name: "Igbo",
    phrase: "Nnọọ n'ụlọ. Kedu ka m ga-esi nyere gị aka?",
    translation: "Welcome home. How can I assist you?",
    langCode: "ig-NG",
  },
  {
    id: "hausa",
    name: "Hausa",
    phrase: "Barka da zuwa gida. Yaya zan iya taimaka muku?",
    translation: "Welcome home. How can I help you?",
    langCode: "ha-NG",
  },
];

export default function ProductSection() {
  const [showExplorer, setShowExplorer] = useState(false);
  const [activeLang, setActiveLang] = useState(SAMPLE_LANGUAGES[0]);

  const speakLanguage = (lang: (typeof SAMPLE_LANGUAGES)[number]) => {
    setActiveLang(lang);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(lang.phrase);
      utterance.lang = lang.langCode;
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section
      id="products"
      className="relative overflow-hidden border-t border-[#161D13] bg-[#0D130A] py-20 md:py-28 lg:py-32"
    >
      {/* Subtle diagonal stripe texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #B8FF00 0px, #B8FF00 1px, transparent 1px, transparent 28px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Headline, Description, Lime Pill CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D5DBD2]">
              FROM ADDEK
            </p>

            <h2 className="font-display text-[48px] font-bold leading-[1.03] tracking-[-0.035em] text-white sm:text-[60px] md:text-[72px]">
              <span className="block">Meet our</span>
              <span className="block text-[#B8FF00]">smart</span>
              <span className="block text-[#B8FF00]">speaker.</span>
            </h2>

            <p className="mt-7 max-w-[440px] text-[15px] leading-[1.7] text-[#B8C0B4] md:text-[16px]">
              A voice experience closer to home, shaped around our languages and
              everyday lives.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/preorder"
                className="inline-flex items-center justify-center rounded-full bg-[#B8FF00] px-7 py-3.5 text-[14px] font-semibold text-[#0A0D08] transition-all duration-150 hover:bg-[#c8ff33] active:scale-[0.99]"
              >
                Pre-order smart speaker
              </a>
              <button
                type="button"
                onClick={() => setShowExplorer((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-[14px] font-medium text-white transition-all duration-150 hover:border-[#B8FF00] hover:text-[#B8FF00]"
              >
                {showExplorer ? "Hide voice preview" : "Hear voice preview"}
              </button>
            </div>

            {/* Expandable Interactive Voice Preview */}
            {showExplorer && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-7 rounded-[14px] border border-[#232F1D] bg-[#0A0E08] p-5"
              >
                <div className="flex flex-wrap gap-2">
                  {SAMPLE_LANGUAGES.map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => speakLanguage(lang)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                        activeLang.id === lang.id
                          ? "bg-[#B8FF00] text-[#0A0D08]"
                          : "border border-[#263220] text-[#D5DBD2] hover:border-[#B8FF00]"
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {lang.name}
                    </button>
                  ))}
                </div>
                <p className="mt-4 font-display text-[17px] font-semibold text-white">
                  &ldquo;{activeLang.phrase}&rdquo;
                </p>
                <p className="mt-1 text-[13px] text-[#9AA396]">
                  {activeLang.translation}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Right Column: ADDEK Smart Speaker Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:col-span-6"
          >
            <div className="w-full max-w-[460px] overflow-hidden rounded-[20px] border border-[#232C1E] bg-[#14181F] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/addek-speaker.jpg"
                alt="ADDEK Smart Speaker"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>

            <p className="mt-5 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8FF00]">
              DESIGNED AROUND YOUR VOICE
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
