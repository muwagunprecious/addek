"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bluetooth,
  Check,
  Globe,
  Home,
  Layers,
  Mic,
  Music,
  Shield,
  SlidersHorizontal,
  Sun,
  Wifi,
} from "lucide-react";

type CompanionTab = "home" | "audio" | "voice" | "settings";
type AssistantLangId = "en" | "yo" | "ig" | "ha";

interface LangOption {
  id: AssistantLangId;
  label: string;
  sublabel?: string;
  langCode: string;
  proverbRequest: string;
  proverbReply: string;
  proverbMeaning: string;
}

const ASSISTANT_LANGUAGES: LangOption[] = [
  {
    id: "en",
    label: "English",
    langCode: "en-NG",
    proverbRequest: "ADDEK, share a proverb for today.",
    proverbReply:
      "A river that forgets its source will soon dry up.",
    proverbMeaning: "Stay rooted in your heritage as you grow.",
  },
  {
    id: "yo",
    label: "Yorùbá",
    sublabel: "Yoruba",
    langCode: "yo-NG",
    proverbRequest: "ADDEK, sọ òwe kan fún mi lónìí.",
    proverbReply: "Ìṣẹ́ ni oògùn ìṣẹ́.",
    proverbMeaning: "Hard work is the cure for poverty.",
  },
  {
    id: "ig",
    label: "Igbo",
    langCode: "ig-NG",
    proverbRequest: "ADDEK, tụọrọ m ilu taa.",
    proverbReply: "Otu osisi anaghị eme ọhịa.",
    proverbMeaning: "One tree does not make a forest.",
  },
  {
    id: "ha",
    label: "Hausa",
    langCode: "ha-NG",
    proverbRequest: "ADDEK, faɗa mini karin magana yau.",
    proverbReply: "Hannu ɗaya ba ya ɗaukar jinka.",
    proverbMeaning: "One hand alone cannot lift a roof.",
  },
];

interface Props {
  onBackToHub: () => void;
  onSwitchToStore: () => void;
}

export default function SpeakerControlMode({
  onBackToHub,
  onSwitchToStore,
}: Props) {
  const [setupDone, setSetupDone] = useState(false);
  const [tab, setTab] = useState<CompanionTab>("home");
  const [selectedLangId, setSelectedLangId] = useState<AssistantLangId>("en");

  // Interactive companion states
  const [assemblyAngle, setAssemblyAngle] = useState<"front" | "detail">(
    "front"
  );
  const [btPaired, setBtPaired] = useState(false);
  const [btPairing, setBtPairing] = useState(false);
  const [sampleOpen, setSampleOpen] = useState(false);
  const [micAllowed, setMicAllowed] = useState(true);
  const [wifiGuideOpen, setWifiGuideOpen] = useState(false);
  const [appearance, setAppearance] = useState<"Dark" | "Light">("Dark");

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(
        "addek_assistant_lang"
      ) as AssistantLangId | null;
      if (savedLang && ASSISTANT_LANGUAGES.some((l) => l.id === savedLang)) {
        setSelectedLangId(savedLang);
      }
    } catch {
      // ignore
    }
  }, []);

  const chooseLanguage = (id: AssistantLangId) => {
    setSelectedLangId(id);
    try {
      localStorage.setItem("addek_assistant_lang", id);
    } catch {
      // ignore
    }
  };

  const activeLang =
    ASSISTANT_LANGUAGES.find((l) => l.id === selectedLangId) ??
    ASSISTANT_LANGUAGES[0];

  const handlePairBluetooth = () => {
    if (btPaired) {
      setBtPaired(false);
      return;
    }
    setBtPairing(true);
    setTimeout(() => {
      setBtPairing(false);
      setBtPaired(true);
    }, 900);
  };

  const handleTrySample = () => {
    setSampleOpen(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(activeLang.proverbReply);
      u.lang = activeLang.langCode;
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const isLight = appearance === "Light";
  const shellBg = isLight
    ? "bg-white text-[#080A08]"
    : "bg-[#090C08] text-white";
  const cardBg = isLight
    ? "border-[#E5E8E0] bg-[#F5F7F2]"
    : "border-[#232B20] bg-[#131811]";
  const mutedText = isLight ? "text-[#5C6358]" : "text-[#9AA396]";

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden transition-colors duration-300 sm:h-[820px] sm:max-h-[92dvh] sm:max-w-[400px] sm:rounded-[34px] sm:border sm:border-[#222B1E] sm:shadow-[0_40px_100px_rgba(0,0,0,0.85)] ${shellBg}`}
    >
      {/* Top Bar */}
      <header
        className={`sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b px-4 backdrop-blur-md ${
          isLight
            ? "border-[#EAECE6] bg-white/95"
            : "border-[#1A2117] bg-[#090C08]/95"
        }`}
      >
        <button
          type="button"
          onClick={onBackToHub}
          className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
            isLight
              ? "border-[#DCE1D6] text-[#080A08] hover:border-[#080A08]"
              : "border-[#252E21] text-[#D5DBD2] hover:border-[#B8FF00] hover:text-[#B8FF00]"
          }`}
        >
          Hub
        </button>

        <div className="inline-flex items-center gap-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/addek-mark-lime.png"
            alt="ADDEK"
            className="h-4 w-4 object-contain"
          />
          <span className="font-display text-[14px] font-bold tracking-[-0.02em]">
            ADDEK
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToStore}
          className="rounded-full bg-[#B8FF00] px-3 py-1 text-[11px] font-bold text-[#080A08]"
        >
          Store
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-5 pb-24 pt-4">
        {!setupDone ? (
          /* SCREEN 1: MEET ADDEK (LANGUAGE PICKER) */
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col"
          >
            {/* Branded Lime Logo Banner with Diagonal Stripes */}
            <div
              className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#10160B]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, transparent 0px, transparent 18px, rgba(184,255,0,0.12) 18px, rgba(184,255,0,0.12) 24px)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/addek-mark-lime.png"
                alt="ADDEK logo"
                className="h-14 w-14 object-contain"
              />
            </div>

            <h1 className="mt-6 font-display text-[32px] font-bold tracking-[-0.03em]">
              Meet ADDEK.
            </h1>
            <p className={`mt-1.5 text-[14px] leading-[1.5] ${mutedText}`}>
              Choose the language you&apos;d like to use with your assistant.
            </p>

            {/* 4 Language Cards */}
            <div className="mt-5 space-y-2.5">
              {ASSISTANT_LANGUAGES.map((lang) => {
                const selected = lang.id === selectedLangId;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => chooseLanguage(lang.id)}
                    className={`flex w-full items-center justify-between rounded-[14px] border px-4 py-3.5 text-left transition-all ${
                      selected
                        ? "border-[#B8FF00] bg-[#131C0D] text-white"
                        : `${cardBg}`
                    }`}
                  >
                    <div>
                      <p className="text-[15px] font-bold">{lang.label}</p>
                      {lang.sublabel && (
                        <p className={`text-[12px] ${mutedText}`}>
                          {lang.sublabel}
                        </p>
                      )}
                    </div>
                    {selected ? (
                      <Check className="h-4 w-4 text-[#B8FF00]" />
                    ) : (
                      <span className="h-4 w-4 rounded-full border border-[#465141]" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className={`mt-4 text-[12px] leading-[1.5] ${mutedText}`}>
              This saves your preference here. Available voice languages depend
              on your device.
            </p>

            <button
              type="button"
              onClick={() => setSetupDone(true)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#B8FF00] py-3.5 text-[14px] font-bold text-[#080A08] transition-transform active:scale-[0.99]"
            >
              <span>Continue to Home</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            {/* TAB 1: HOME — YOUR ADDEK. */}
            {tab === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="font-display text-[32px] font-bold tracking-[-0.03em]">
                  Your ADDEK.
                </h1>

                {/* Speaker 3D / Assembly Showcase Card */}
                <div className="relative mt-4 flex h-[300px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#232B20] bg-[#131912]">
                  {/* Perspective floor grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 opacity-25"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #3E4C38 1px, transparent 1px), linear-gradient(to bottom, #3E4C38 1px, transparent 1px)",
                      backgroundSize: "24px 18px",
                    }}
                  />

                  {/* Speaker image toggling between Front & Acoustic Detail */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      assemblyAngle === "front"
                        ? "/images/speaker-obsidian-lime.jpg"
                        : "/images/brand/ev-speaker.jpg"
                    }
                    alt="Your ADDEK Speaker"
                    className={`relative z-10 transition-all duration-300 ${
                      assemblyAngle === "front"
                        ? "h-[230px] w-[230px] rounded-[16px] object-cover"
                        : "h-full w-full object-cover opacity-90"
                    }`}
                  />

                  {/* Assembly Angle Switch Button */}
                  <button
                    type="button"
                    onClick={() =>
                      setAssemblyAngle((a) =>
                        a === "front" ? "detail" : "front"
                      )
                    }
                    className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-2 rounded-[12px] border border-[#2E382A] bg-[#0B0F0A]/90 px-4 py-2 text-[13px] font-bold text-white backdrop-blur-md transition-colors hover:border-[#B8FF00]"
                  >
                    <span>
                      {assemblyAngle === "front" ? "Assembly" : "Front View"}
                    </span>
                    <Layers className="h-4 w-4 text-[#B8FF00]" />
                  </button>
                </div>

                {/* Quick Action Rows */}
                <div className="mt-4 space-y-3">
                  <button
                    type="button"
                    onClick={() => setTab("audio")}
                    className={`flex w-full items-center justify-between rounded-[16px] border p-4 text-left transition-colors hover:border-[#B8FF00] ${cardBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                        <Bluetooth className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold">Bluetooth audio</p>
                        <p className={`text-[12px] ${mutedText}`}>
                          Play from an audio app on your phone
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setTab("voice")}
                    className={`flex w-full items-center justify-between rounded-[16px] border p-4 text-left transition-colors hover:border-[#B8FF00] ${cardBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                        <Mic className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold">Voice assistant</p>
                        <p className={`text-[12px] ${mutedText}`}>
                          Active language: {activeLang.label}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB 2: AUDIO — BLUETOOTH AUDIO. */}
            {tab === "audio" && (
              <motion.div
                key="audio"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {/* Concentric Sonar Rings Visual */}
                <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-[20px] border border-[#232B20] bg-[#131811]">
                  {[148, 120, 94, 68].map((size, idx) => (
                    <span
                      key={size}
                      aria-hidden="true"
                      style={{ width: size, height: size }}
                      className={`absolute rounded-full border ${
                        btPaired
                          ? "border-[#B8FF00]/35"
                          : "border-[#2B3527]"
                      } ${idx === 0 && btPairing ? "animate-ping" : ""}`}
                    />
                  ))}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#B8FF00] text-[#080A08] shadow-[0_0_24px_rgba(184,255,0,0.45)]">
                    <Bluetooth className="h-6 w-6" />
                  </div>
                </div>

                <h1 className="mt-5 font-display text-[30px] font-bold tracking-[-0.03em]">
                  Bluetooth audio.
                </h1>
                <p className={`mt-1 text-[14px] ${mutedText}`}>
                  Play from your favourite app.
                </p>

                {/* ADDEK Speaker Status Card */}
                <div
                  className={`mt-5 flex items-center gap-3.5 rounded-[16px] border p-4 ${cardBg}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                    <Bluetooth className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[15px] font-bold">ADDEK speaker</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[#9AA396]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          btPaired ? "bg-[#B8FF00]" : "border border-[#7E877A]"
                        }`}
                      />
                      {btPairing
                        ? "Searching for ADDEK speaker..."
                        : btPaired
                        ? "Connected · Ready to play audio"
                        : "Bluetooth status unavailable"}
                    </p>
                  </div>
                </div>

                <p className={`mt-5 text-[13px] leading-[1.6] ${mutedText}`}>
                  Pair in your phone&apos;s Bluetooth settings, then use your
                  phone to play audio and adjust the volume.
                </p>

                <button
                  type="button"
                  onClick={handlePairBluetooth}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#B8FF00] py-3.5 text-[14px] font-bold text-[#080A08] transition-transform active:scale-[0.99]"
                >
                  <span>
                    {btPaired ? "Disconnect speaker" : "Pair your phone"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {/* TAB 3: VOICE — SPEAK YOUR WAY. */}
            {tab === "voice" && (
              <motion.div
                key="voice"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {/* Branded Lime Logo Banner */}
                <div
                  className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#10160B]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(-45deg, transparent 0px, transparent 18px, rgba(184,255,0,0.12) 18px, rgba(184,255,0,0.12) 24px)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/addek-mark-lime.png"
                    alt="ADDEK logo"
                    className="h-14 w-14 object-contain"
                  />
                </div>

                <h1 className="mt-5 font-display text-[30px] font-bold tracking-[-0.03em]">
                  Speak your way.
                </h1>

                {/* Assistant Language Row */}
                <button
                  type="button"
                  onClick={() => setSetupDone(false)}
                  className={`mt-4 flex w-full items-center justify-between rounded-[16px] border p-4 text-left transition-colors hover:border-[#B8FF00] ${cardBg}`}
                >
                  <div className="flex items-center gap-3.5">
                    <Globe className="h-5 w-5 text-[#B8FF00]" />
                    <div>
                      <p className="text-[15px] font-bold">
                        Assistant language
                      </p>
                      <p className={`text-[13px] ${mutedText}`}>
                        {activeLang.label}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                </button>

                {/* Voice Sample Card */}
                <div className={`mt-4 rounded-[18px] border p-5 ${cardBg}`}>
                  <p className={`text-[12px] ${mutedText}`}>
                    {activeLang.label} voice sample · uses no microphone
                  </p>
                  <h2 className="mt-2 font-display text-[20px] font-bold leading-snug">
                    {sampleOpen
                      ? "Sample proverb response"
                      : "Voice connection unavailable"}
                  </h2>

                  {sampleOpen ? (
                    <div className="mt-3 space-y-2.5 rounded-[12px] border border-[#263121] bg-[#0B0F0A] p-3.5 text-[13px] text-white">
                      <p className="text-[#9AA396]">
                        You: &ldquo;{activeLang.proverbRequest}&rdquo;
                      </p>
                      <p className="font-semibold text-[#B8FF00]">
                        ADDEK: &ldquo;{activeLang.proverbReply}&rdquo;
                      </p>
                      <p className="text-[12px] text-[#B8C0B4]">
                        {activeLang.proverbMeaning}
                      </p>
                    </div>
                  ) : (
                    <p className={`mt-1.5 text-[13px] leading-[1.55] ${mutedText}`}>
                      Try a sample to see how a proverb request appears.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleTrySample}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#B8FF00] py-3.5 text-[14px] font-bold text-[#080A08] transition-transform active:scale-[0.99]"
                  >
                    <span>Try sample conversation</span>
                    <Mic className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB 4: SETTINGS */}
            {tab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="font-display text-[32px] font-bold tracking-[-0.03em]">
                  Settings
                </h1>

                <div className="mt-5 space-y-3">
                  {/* Language */}
                  <button
                    type="button"
                    onClick={() => setSetupDone(false)}
                    className={`flex w-full items-center justify-between rounded-[16px] border p-4 text-left hover:border-[#B8FF00] ${cardBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                        <Globe className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold">Language</p>
                        <p className={`text-[12px] ${mutedText}`}>
                          {activeLang.label}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                  </button>

                  {/* Wi-Fi */}
                  <div className={`rounded-[16px] border ${cardBg}`}>
                    <button
                      type="button"
                      onClick={() => setWifiGuideOpen((o) => !o)}
                      className="flex w-full items-center justify-between p-4 text-left"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                          <Wifi className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[15px] font-bold">Wi-Fi</p>
                          <p className={`text-[12px] ${mutedText}`}>
                            Find setup guidance
                          </p>
                        </div>
                      </div>
                      <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                    </button>
                    {wifiGuideOpen && (
                      <div
                        className={`border-t border-[#232B20] px-4 pb-4 pt-3 text-[12px] ${mutedText}`}
                      >
                        1. Power on your ADDEK speaker. 2. Hold the top ring for
                        3 seconds until the lime pulse appears. 3. Connect to
                        ADDEK-Setup Wi-Fi from your phone settings.
                      </div>
                    )}
                  </div>

                  {/* Voice privacy */}
                  <button
                    type="button"
                    onClick={() => setMicAllowed((m) => !m)}
                    className={`flex w-full items-center justify-between rounded-[16px] border p-4 text-left hover:border-[#B8FF00] ${cardBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                        <Shield className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold">Voice privacy</p>
                        <p className={`text-[12px] ${mutedText}`}>
                          Microphone access ·{" "}
                          {micAllowed ? "Enabled" : "Muted"}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                  </button>

                  {/* Assembly */}
                  <button
                    type="button"
                    onClick={() => {
                      setAssemblyAngle((a) =>
                        a === "front" ? "detail" : "front"
                      );
                      setTab("home");
                    }}
                    className={`flex w-full items-center justify-between rounded-[16px] border p-4 text-left hover:border-[#B8FF00] ${cardBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                        <Layers className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold">Assembly</p>
                        <p className={`text-[12px] ${mutedText}`}>
                          See your ADDEK from two angles
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                  </button>

                  {/* Appearance */}
                  <button
                    type="button"
                    onClick={() =>
                      setAppearance((a) => (a === "Dark" ? "Light" : "Dark"))
                    }
                    className={`flex w-full items-center justify-between rounded-[16px] border p-4 text-left hover:border-[#B8FF00] ${cardBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1C2318] text-[#B8FF00]">
                        <Sun className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold">Appearance</p>
                        <p className={`text-[12px] ${mutedText}`}>
                          {appearance}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 ${mutedText}`} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      {/* Bottom 4-Tab Bar (Home, Audio, Voice, Settings) */}
      {setupDone && (
        <nav
          aria-label="ADDEK Companion Navigation"
          className={`sticky bottom-0 z-30 grid grid-cols-4 border-t px-2 py-2 backdrop-blur-md ${
            isLight
              ? "border-[#EAECE6] bg-white/95"
              : "border-[#1A2117] bg-[#090C08]/95"
          }`}
        >
          {[
            { id: "home" as CompanionTab, label: "Home", Icon: Home },
            { id: "audio" as CompanionTab, label: "Audio", Icon: Music },
            { id: "voice" as CompanionTab, label: "Voice", Icon: Mic },
            {
              id: "settings" as CompanionTab,
              label: "Settings",
              Icon: SlidersHorizontal,
            },
          ].map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-[12px] py-2 transition-colors ${
                  active
                    ? isLight
                      ? "border border-[#080A08] bg-[#080A08] text-[#B8FF00]"
                      : "border border-[#2D3829] bg-[#121810] text-[#B8FF00]"
                    : `${mutedText}`
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[11px] font-semibold">{label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
