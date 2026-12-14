"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

const LANGUAGES = [
  {
    id: "yoruba",
    index: "01",
    name: "Yorùbá",
    langCode: "yo-NG",
    greeting: "Ẹ káàbọ̀ sí ilé. Báwo ni mo ṣe lè ràn yín lọ́wọ́?",
    translation: "Welcome home. How can I help you?",
    status: "Active Voice Model",
  },
  {
    id: "igbo",
    index: "02",
    name: "Igbo",
    langCode: "ig-NG",
    greeting: "Nnọọ n'ụlọ. Kedu ka m ga-esi nyere gị aka?",
    translation: "Welcome home. How can I assist you?",
    status: "Active Voice Model",
  },
  {
    id: "hausa",
    index: "03",
    name: "Hausa",
    langCode: "ha-NG",
    greeting: "Barka da zuwa gida. Yaya zan iya taimaka muku?",
    translation: "Welcome home. How can I help you?",
    status: "Active Voice Model",
  },
  {
    id: "lang-04",
    index: "04",
    name: "Nigerian Language 04",
    langCode: "en-NG",
    greeting: "Expanding to additional Nigerian languages",
    translation: "4th foundational language slot",
    status: "In Development",
  },
];

export default function LanguageSection() {
  const [activeId, setActiveId] = useState<string>("yoruba");
  const activeLang =
    LANGUAGES.find((l) => l.id === activeId) ?? LANGUAGES[0];

  const handleSelectAndSpeak = (lang: (typeof LANGUAGES)[number]) => {
    setActiveId(lang.id);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(lang.greeting);
      utterance.lang = lang.langCode;
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section id="languages" className="bg-white py-16 md:py-24 lg:py-32">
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
              LANGUAGE IS IDENTITY
            </p>
            <h2 className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#080A08] md:text-[48px] lg:text-[60px]">
              Four Nigerian languages. One bigger vision.
            </h2>
            <p className="mt-6 text-[17px] leading-[1.7] text-[#555B50] md:text-[18px]">
              ADDEK is beginning its journey with four Nigerian languages. Select
              any language below to hear ADDEK speak.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[#E8EAE3] bg-[#080A08]">
              <img
                src="https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80"
                alt="Smart speaker in a modern home"
                loading="lazy"
                className="h-56 w-full object-cover opacity-90"
              />
            </div>
          </div>
        </motion.div>

        {/* Horizontal Language Showcase */}
        <div className="mt-12 grid grid-cols-1 border-y border-[#080A08] md:grid-cols-2 lg:grid-cols-4">
          {LANGUAGES.map((lang, index) => {
            const isActive = lang.id === activeId;
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => handleSelectAndSpeak(lang)}
                className={`group relative flex flex-col justify-between border-b border-[#080A08] p-6 text-left transition-colors duration-200 md:p-8 lg:border-b-0 ${
                  index < 3 ? "lg:border-r lg:border-[#080A08]" : ""
                } ${
                  index % 2 === 0 ? "md:border-r md:border-[#080A08]" : ""
                } ${
                  isActive
                    ? "bg-[#080A08] text-white"
                    : "bg-white text-[#080A08] hover:bg-[#F8F9F5]"
                }`}
              >
                {/* Lemon-green active indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-[3px] w-full transition-colors duration-200 ${
                    isActive ? "bg-[#C8F000]" : "bg-transparent"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-[13px] font-semibold ${
                        isActive ? "text-[#C8F000]" : "text-[#555B50]"
                      }`}
                    >
                      {lang.index}
                    </span>
                    <Volume2
                      className={`h-4 w-4 transition-colors ${
                        isActive ? "text-[#C8F000]" : "text-[#A5AA9D]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 font-display text-[26px] font-semibold tracking-[-0.02em]">
                    {lang.name}
                  </h3>
                </div>

                <div
                  className={`mt-8 border-t pt-4 ${
                    isActive ? "border-[#292D27]" : "border-[#E8EAE3]"
                  }`}
                >
                  <p
                    className={`text-[12px] font-medium uppercase tracking-[0.06em] ${
                      isActive ? "text-[#A5AA9D]" : "text-[#747A6D]"
                    }`}
                  >
                    {lang.status}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Language Detail Bar */}
        <motion.div
          key={activeLang.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 flex flex-col justify-between gap-4 rounded-[8px] border border-[#E8EAE3] bg-[#F3F5EF] p-6 md:flex-row md:items-center"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555B50]">
              {activeLang.name} — VOICE SAMPLE
            </p>
            <p className="mt-1 font-display text-[20px] font-semibold text-[#080A08]">
              &ldquo;{activeLang.greeting}&rdquo;
            </p>
            <p className="mt-1 text-[14px] text-[#555B50]">
              {activeLang.translation}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleSelectAndSpeak(activeLang)}
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-[#080A08] px-4 py-2.5 text-[13px] font-semibold text-[#C8F000] transition-colors hover:bg-[#1C201B]"
          >
            <Volume2 className="h-4 w-4" />
            Play Voice
          </button>
        </motion.div>

        <p className="mt-12 max-w-[780px] font-display text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#080A08] md:text-[28px]">
          &ldquo;Because the future of technology should not be limited by the
          language you speak.&rdquo;
        </p>
      </div>
    </section>
  );
}
