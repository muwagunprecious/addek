"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  MapPin,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Sliders,
  Sparkles,
  Store,
  Volume2,
  AlertCircle,
} from "lucide-react";
import {
  NIGERIAN_STATES,
  SPEAKER_COLORS,
  SPEAKER_SIZES,
  formatNaira,
} from "@/lib/speakers";
import SpeakerControlMode from "@/components/SpeakerControlMode";

type AppMode = "onboarding" | "hub" | "store" | "control";
type AppTab = "store" | "customize" | "checkout" | "orders";

const ONBOARDING_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "01 · ADDEK SMART SPEAKER",
    title: "Intelligence built",
    highlight: "for your home.",
    description:
      "360° spatial sound, smart touch display, and hybrid backup battery built for everyday life.",
    image: "/images/speaker-obsidian-lime.jpg",
    bgColor: "#080C06",
    bottomFade: "from-[#080C06] via-[#080C06]/85 to-transparent",
    glowColor: "rgba(184,255,0,0.22)",
    accentHex: "#B8FF00",
    speakerScale: 1.0,
    showLanguages: false,
    hudBadges: ["360° Spatial Audio", "12hr Backup Battery"],
  },
  {
    id: "slide-2",
    eyebrow: "02 · MULTILINGUAL VOICE AI",
    title: "Speaks Yorùbá,",
    highlight: "Igbo & Hausa.",
    description:
      "Speak naturally in your language. ADDEK understands tone, pronunciation, and cultural context.",
    image: "/images/speaker-savannah-gold.jpg",
    bgColor: "#171009",
    bottomFade: "from-[#171009] via-[#171009]/85 to-transparent",
    glowColor: "rgba(245,158,11,0.26)",
    accentHex: "#F59E0B",
    speakerScale: 1.12,
    showLanguages: true,
    hudBadges: ["Ẹ káàbọ̀", "Nnọọ", "Barka da zuwa"],
  },
  {
    id: "slide-3",
    eyebrow: "03 · INTELLIGENT CONTROL",
    title: "Full control right",
    highlight: "from your phone.",
    description:
      "Monitor battery health, Wi-Fi & Bluetooth connections, sound EQ profiles, and smart daily routines.",
    image: "/images/speaker-titanium-silver.jpg",
    bgColor: "#141D07",
    bottomFade: "from-[#141D07] via-[#141D07]/85 to-transparent",
    glowColor: "rgba(184,255,0,0.32)",
    accentHex: "#B8FF00",
    speakerScale: 1.22,
    showLanguages: false,
    hudBadges: ["86% Battery", "Wi-Fi 6 Active", "Afrobeats EQ"],
  },
];

interface SavedOrder {
  orderRef: string;
  fullName: string;
  email: string;
  phone: string;
  houseAddress: string;
  state: string;
  deliveryNotes?: string;
  sizeName: string;
  colorName: string;
  image: string;
  quantity: number;
  totalNgn: number;
  createdAt: string;
  status: string;
}

const BANNERS = [
  {
    id: "banner-pro",
    badge: "FLAGSHIP EDITION",
    title: "ADDEK Studio Pro",
    subtitle: "60W spatial sound. Speaks Yorùbá, Igbo & Hausa.",
    price: "₦210,000",
    image: "/images/speaker-obsidian-lime.jpg",
    sizeId: "studio-pro",
    colorId: "obsidian-lime",
    bgClass: "bg-[#0A0D08] text-white",
    accentText: "text-[#B8FF00]",
  },
  {
    id: "banner-core",
    badge: "MOST POPULAR",
    title: "ADDEK Core",
    subtitle: "Smart touch display. Built for every living room.",
    price: "₦135,000",
    image: "/images/speaker-savannah-gold.jpg",
    sizeId: "core",
    colorId: "savannah-gold",
    bgClass: "bg-[#171410] text-white",
    accentText: "text-[#F59E0B]",
  },
  {
    id: "banner-mini",
    badge: "COMPACT SERIES",
    title: "ADDEK Mini",
    subtitle: "Sleek bedside intelligence with 8-hour backup battery.",
    price: "₦85,000",
    image: "/images/speaker-titanium-silver.jpg",
    sizeId: "mini",
    colorId: "titanium-silver",
    bgClass: "bg-[#121614] text-white",
    accentText: "text-[#B8FF00]",
  },
];

const CATALOG_PRODUCTS = [
  {
    id: "cat-core-lime",
    sizeId: "core",
    colorId: "obsidian-lime",
    tag: "Bestseller",
    name: "ADDEK Core",
    variant: "Obsidian Lime",
    spec: "30W · 6-Mic · Touch Display",
    priceNgn: 135000,
    image: "/images/speaker-obsidian-lime.jpg",
  },
  {
    id: "cat-pro-cyan",
    sizeId: "studio-pro",
    colorId: "midnight-cyan",
    tag: "Flagship",
    name: "ADDEK Studio Pro",
    variant: "Midnight Cyan",
    spec: "60W · 8-Mic · Dual Woofer",
    priceNgn: 210000,
    image: "/images/speaker-midnight-cyan.jpg",
  },
  {
    id: "cat-mini-silver",
    sizeId: "mini",
    colorId: "titanium-silver",
    tag: "Compact",
    name: "ADDEK Mini",
    variant: "Titanium Silver",
    spec: "15W · 4-Mic · 8hr Battery",
    priceNgn: 85000,
    image: "/images/speaker-titanium-silver.jpg",
  },
  {
    id: "cat-core-gold",
    sizeId: "core",
    colorId: "savannah-gold",
    tag: "Limited",
    name: "ADDEK Core",
    variant: "Savannah Gold",
    spec: "30W · 6-Mic · Touch Display",
    priceNgn: 135000,
    image: "/images/speaker-savannah-gold.jpg",
  },
];

const VOICE_SAMPLES = [
  {
    name: "Yorùbá",
    phrase: "Ẹ káàbọ̀ sí ilé. ADDEK ti ṣetán.",
    langCode: "yo-NG",
  },
  {
    name: "Igbo",
    phrase: "Nnọọ n'ụlọ. ADDEK dị njikere.",
    langCode: "ig-NG",
  },
  {
    name: "Hausa",
    phrase: "Barka da zuwa gida. ADDEK a shirye take.",
    langCode: "ha-NG",
  },
];

const STORAGE_KEY = "addek_preorders_v1";

export default function PreOrderMobileApp() {
  const [appMode, setAppMode] = useState<AppMode>("onboarding");
  const [slideIdx, setSlideIdx] = useState(0);
  const lastWheelRef = useRef(0);
  const [activeTab, setActiveTab] = useState<AppTab>("store");
  const [bannerIndex, setBannerIndex] = useState(0);
  const [filterSize, setFilterSize] = useState<string>("all");

  const [selectedColorId, setSelectedColorId] = useState(SPEAKER_COLORS[0].id);
  const [selectedSizeId, setSelectedSizeId] = useState(SPEAKER_SIZES[1].id);
  const [showSpecsDrawer, setShowSpecsDrawer] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeVoiceIdx, setActiveVoiceIdx] = useState(0);

  // Checkout form fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [houseAddress, setHouseAddress] = useState("");
  const [state, setState] = useState("Lagos");
  const [deliveryNotes, setDeliveryNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);
  const [savedOrders, setSavedOrders] = useState<SavedOrder[]>([]);

  const selectedColor =
    SPEAKER_COLORS.find((c) => c.id === selectedColorId) ?? SPEAKER_COLORS[0];
  const selectedSize =
    SPEAKER_SIZES.find((s) => s.id === selectedSizeId) ?? SPEAKER_SIZES[1];
  const totalPrice = selectedSize.priceNgn * quantity;

  // Auto-glide hero banners every 4.2 seconds when on store tab
  useEffect(() => {
    if (activeTab !== "store") return;
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % BANNERS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [activeTab]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSavedOrders(JSON.parse(raw) as SavedOrder[]);
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistOrders = (next: SavedOrder[]) => {
    setSavedOrders(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const openSpeakerConfigurator = (sizeId: string, colorId: string) => {
    setSelectedSizeId(sizeId);
    setSelectedColorId(colorId);
    setShowSpecsDrawer(false);
    setActiveTab("customize");
  };

  const playVoiceSample = (idx: number) => {
    setActiveVoiceIdx(idx);
    const sample = VOICE_SAMPLES[idx];
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(sample.phrase);
      u.lang = sample.langCode;
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const handleSubmitPreOrder = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          houseAddress,
          state,
          deliveryNotes,
          sizeId: selectedSize.id,
          colorId: selectedColor.id,
          quantity,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        order?: SavedOrder;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.order) {
        setErrorMsg(data.error || "Please check your details and try again.");
        return;
      }

      setConfirmedOrder(data.order);
      persistOrders([data.order, ...savedOrders]);
      setFullName("");
      setPhone("");
      setEmail("");
      setHouseAddress("");
      setDeliveryNotes("");
      setQuantity(1);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredCatalog =
    filterSize === "all"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((p) => p.sizeId === filterSize);

  const currentBanner = BANNERS[bannerIndex];

  // MODE 0: FULL-BLEED CINEMATIC ONBOARDING FLOW (DISTINCT BACKGROUNDS & PROGRESSIVE ZOOM)
  if (appMode === "onboarding") {
    const slide = ONBOARDING_SLIDES[slideIdx];
    const isLast = slideIdx === ONBOARDING_SLIDES.length - 1;

    const handleWheelAdvance = (e: React.WheelEvent) => {
      if (Math.abs(e.deltaY) < 50) return;
      const now = Date.now();
      if (now - lastWheelRef.current < 750) return;
      lastWheelRef.current = now;
      if (e.deltaY > 0 && !isLast) {
        setSlideIdx((i) => Math.min(ONBOARDING_SLIDES.length - 1, i + 1));
      } else if (e.deltaY < 0 && slideIdx > 0) {
        setSlideIdx((i) => Math.max(0, i - 1));
      }
    };

    return (
      <div
        onWheel={handleWheelAdvance}
        className="min-h-screen bg-[#050704] text-white sm:flex sm:items-center sm:justify-center sm:py-6"
      >
        <motion.div
          animate={{ backgroundColor: slide.bgColor }}
          transition={{ duration: 0.55 }}
          className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden sm:min-h-[844px] sm:max-w-[430px] sm:rounded-[34px] sm:border sm:border-white/10 sm:shadow-[0_40px_100px_rgba(0,0,0,0.85)]"
        >
          {/* Full-Bleed Edge-to-Edge Speaker Backdrop (No Boxed Frame!) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: slide.speakerScale * 0.92 }}
              animate={{ opacity: 1, scale: slide.speakerScale }}
              exit={{ opacity: 0, scale: slide.speakerScale * 1.08 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%] overflow-hidden"
            >
              {/* Dynamic Colored Halo Behind Speaker */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 48%, ${slide.glowColor} 0%, transparent 70%)`,
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover object-center"
              />
              {/* Seamless Bottom Studio Blend into Slide Background */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t ${slide.bottomFade}`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Top Bar: Floating Logo + Skip */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-md">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-white"
              >
                <path
                  d="M4.5 14L12 6.5L19.5 14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 19L12 13.5L17.5 19"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-[17px] font-bold tracking-[-0.03em]">
                addek
              </span>
            </div>

            <button
              type="button"
              onClick={() => setAppMode("hub")}
              className="rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur-md transition-colors hover:border-white"
            >
              Skip
            </button>
          </div>

          {/* Floating Dynamic HUD Pills Over the Speaker */}
          <div className="relative z-20 mt-auto px-6 pb-8 pt-64">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${slide.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Floating Smart Feature Pills */}
                <div className="mb-5 flex flex-wrap gap-2">
                  {slide.hudBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <p
                  className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: slide.accentHex }}
                >
                  {slide.eyebrow}
                </p>

                <h1 className="mt-2 font-display text-[36px] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                  <span className="block">{slide.title}</span>
                  <span className="block" style={{ color: slide.accentHex }}>
                    {slide.highlight}
                  </span>
                </h1>

                <p className="mt-3 text-[14px] leading-[1.6] text-white/75">
                  {slide.description}
                </p>

                {/* Interactive Language Voice Pills on Slide 2 */}
                {slide.showLanguages && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {VOICE_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.name}
                        type="button"
                        onClick={() => playVoiceSample(idx)}
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
                          activeVoiceIdx === idx
                            ? "bg-[#F59E0B] text-[#0A0D08]"
                            : "border border-white/20 bg-black/35 text-white backdrop-blur-md hover:border-[#F59E0B]"
                        }`}
                      >
                        <Volume2 className="h-3 w-3" />
                        {sample.name}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Progress Dots + Scroll/Tap Controls */}
            <div className="mt-7 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {ONBOARDING_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className="h-1.5 rounded-full transition-all"
                      style={{
                        width: idx === slideIdx ? 30 : 8,
                        backgroundColor:
                          idx === slideIdx
                            ? slide.accentHex
                            : "rgba(255,255,255,0.22)",
                      }}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-white/50">
                  Scroll or tap
                </span>
              </div>

              <div className="flex items-center gap-3">
                {slideIdx > 0 && (
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => i - 1)}
                    className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-colors hover:border-white"
                    aria-label="Previous slide"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (isLast) setAppMode("hub");
                    else setSlideIdx((i) => i + 1);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full py-4 text-[14px] font-bold text-[#0A0D08] transition-transform active:scale-[0.99]"
                  style={{ backgroundColor: slide.accentHex }}
                >
                  <span>{isLast ? "Get Started" : "Next"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // MODE 1: APP HUB (DARK ADDEK WEBSITE THEME GATEWAY)
  if (appMode === "hub") {
    return (
      <div className="min-h-screen bg-[#050704] text-white sm:flex sm:items-center sm:justify-center sm:py-6">
        <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0D08] px-6 py-8 sm:min-h-[844px] sm:max-w-[430px] sm:rounded-[34px] sm:border sm:border-[#222B1E] sm:shadow-[0_40px_100px_rgba(0,0,0,0.85)]">
          {/* Subtle olive radial glow & concentric arcs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(184,255,0,0.12)_0%,transparent_65%)]"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-white"
              >
                <path
                  d="M4.5 14L12 6.5L19.5 14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 19L12 13.5L17.5 19"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-[20px] font-bold tracking-[-0.03em]">
                addek
              </span>
            </div>

            <Link
              href="/"
              className="rounded-full border border-[#24301E] px-3.5 py-1.5 text-[11px] font-medium text-[#C8D0C4] hover:border-[#B8FF00] hover:text-[#B8FF00]"
            >
              Website
            </Link>
          </div>

          {/* Center Hero Graphic & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative z-10 my-auto py-8"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8FF00]">
              INDIGENOUS. SMART. EFFICIENT.
            </p>
            <h1 className="mt-3 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.035em] text-white">
              <span className="block">Technology.</span>
              <span className="block">In our</span>
              <span className="block text-[#B8FF00]">own voice.</span>
            </h1>

            <div className="mx-auto mt-8 h-[210px] w-[210px] overflow-hidden rounded-[22px] border border-[#24301E] bg-[#10160D] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/speaker-obsidian-lime.jpg"
                alt="ADDEK Smart Speaker"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Bottom 2 Clear Action Buttons (No Conflict) */}
          <div className="relative z-10 space-y-3">
            <button
              type="button"
              onClick={() => {
                setActiveTab("store");
                setAppMode("store");
              }}
              className="flex w-full items-center justify-between rounded-full bg-[#B8FF00] px-6 py-4 text-[14px] font-bold text-[#0A0D08] transition-transform active:scale-[0.99]"
            >
              <span>Pre-Order a Speaker</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setAppMode("control")}
              className="flex w-full items-center justify-between rounded-full border border-white/30 bg-[#10160D] px-6 py-4 text-[14px] font-semibold text-white transition-colors hover:border-[#B8FF00] hover:text-[#B8FF00]"
            >
              <span>Control My Speaker</span>
              <Sliders className="h-4 w-4 text-[#B8FF00]" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODE 2: DARK INTELLIGENT SPEAKER COMPANION CONTROL APP
  if (appMode === "control") {
    return (
      <div className="min-h-screen bg-[#050704] text-white sm:flex sm:items-center sm:justify-center sm:py-6">
        <SpeakerControlMode
          onBackToHub={() => setAppMode("hub")}
          onSwitchToStore={() => {
            setActiveTab("store");
            setAppMode("store");
          }}
        />
      </div>
    );
  }

  // MODE 3: WHITE E-COMMERCE PRE-ORDER STOREFRONT
  return (
    <div className="min-h-screen bg-[#EEF1EA] text-[#080A08] sm:flex sm:items-center sm:justify-center sm:py-6">
      {/* White E-Commerce Mobile App Shell */}
      <div className="relative flex min-h-screen w-full flex-col bg-white sm:min-h-[844px] sm:max-w-[430px] sm:overflow-hidden sm:rounded-[34px] sm:border sm:border-[#DCE1D6] sm:shadow-[0_32px_90px_rgba(8,10,8,0.14)]">
        {/* Sticky White App Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EAECE6] bg-white/95 px-4 backdrop-blur-md">
          {activeTab === "store" ? (
            <button
              type="button"
              onClick={() => setAppMode("hub")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6EAE0] text-[#080A08] transition-colors hover:bg-[#F4F6F1]"
              aria-label="Back to ADDEK App Hub"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab("store")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6EAE0] text-[#080A08] transition-colors hover:bg-[#F4F6F1]"
              aria-label="Back to store"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}

          <div className="inline-flex items-center gap-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#080A08]"
            >
              <path
                d="M4.5 14L12 6.5L19.5 14"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 19L12 13.5L17.5 19"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-[18px] font-bold tracking-[-0.03em] text-[#080A08]">
              addek
            </span>
            <span className="rounded-full bg-[#B8FF00] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#080A08]">
              STORE
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6EAE0] text-[#080A08] hover:bg-[#F4F6F1]"
            aria-label="View pre-orders"
          >
            <ShoppingBag className="h-4 w-4" />
            {savedOrders.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#080A08] px-1 text-[10px] font-bold text-[#B8FF00]">
                {savedOrders.length}
              </span>
            )}
          </button>
        </header>

        {/* Scrollable App Content */}
        <main className="flex-1 overflow-y-auto bg-white px-4 pb-28 pt-4">
          <AnimatePresence mode="wait">
            {/* TAB 1: E-COMMERCE STOREFRONT WITH GLIDING BANNERS */}
            {activeTab === "store" && (
              <motion.div
                key="store"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {/* Gliding Hero Banner Carousel */}
                <div className="relative overflow-hidden rounded-[22px] shadow-[0_14px_34px_rgba(8,10,8,0.12)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentBanner.id}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className={`relative flex min-h-[210px] items-center justify-between gap-3 overflow-hidden p-5 ${currentBanner.bgClass}`}
                    >
                      <div className="z-10 flex max-w-[58%] flex-col justify-between">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.14em] ${currentBanner.accentText}`}
                        >
                          {currentBanner.badge}
                        </span>
                        <h1 className="mt-1.5 font-display text-[22px] font-bold leading-tight text-white">
                          {currentBanner.title}
                        </h1>
                        <p className="mt-1.5 text-[12px] leading-[1.45] text-white/75">
                          {currentBanner.subtitle}
                        </p>
                        <div className="mt-4 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              openSpeakerConfigurator(
                                currentBanner.sizeId,
                                currentBanner.colorId
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-[#B8FF00] px-4 py-2 text-[11px] font-bold text-[#080A08] transition-transform active:scale-95"
                          >
                            Pre-Order
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-display text-[13px] font-semibold text-white">
                            {currentBanner.price}
                          </span>
                        </div>
                      </div>

                      <div className="relative z-10 h-[155px] w-[140px] shrink-0 overflow-hidden rounded-[16px] border border-white/15 shadow-lg">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={currentBanner.image}
                          alt={currentBanner.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Gliding Banner Dots */}
                  <div className="absolute bottom-2.5 left-5 z-20 flex items-center gap-1.5">
                    {BANNERS.map((b, i) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBannerIndex(i)}
                        aria-label={`Show banner ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === bannerIndex
                            ? "w-6 bg-[#B8FF00]"
                            : "w-1.5 bg-white/35"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Category Filter Pills */}
                <div className="mt-6 flex items-center justify-between">
                  <h2 className="font-display text-[18px] font-bold text-[#080A08]">
                    Smart Speakers
                  </h2>
                  <span className="text-[11px] font-medium text-[#6C7367]">
                    {filteredCatalog.length} models
                  </span>
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {[
                    { id: "all", label: "All" },
                    { id: "mini", label: "Mini" },
                    { id: "core", label: "Core" },
                    { id: "studio-pro", label: "Studio Pro" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFilterSize(cat.id)}
                      className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                        filterSize === cat.id
                          ? "bg-[#080A08] text-[#B8FF00]"
                          : "border border-[#E4E8DF] bg-[#F6F8F3] text-[#4C5347] hover:border-[#080A08]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* E-Commerce Speaker Grid */}
                <div className="mt-4 grid grid-cols-2 gap-3.5">
                  {filteredCatalog.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E8ECE3] bg-[#F7F9F4] p-2.5 transition-shadow hover:shadow-md"
                    >
                      <div>
                        <div className="relative overflow-hidden rounded-[14px] bg-[#0A0D08]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={`${product.name} ${product.variant}`}
                            className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                          <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#080A08]">
                            {product.tag}
                          </span>
                        </div>

                        <div className="mt-2.5 px-0.5">
                          <h3 className="font-display text-[14px] font-bold text-[#080A08]">
                            {product.name}
                          </h3>
                          <p className="text-[11px] font-medium text-[#61685C]">
                            {product.variant}
                          </p>
                          <p className="mt-1 text-[10px] text-[#7D8578]">
                            {product.spec}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#E6EAE0] pt-2.5">
                        <span className="font-display text-[13px] font-bold text-[#080A08]">
                          {formatNaira(product.priceNgn)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            openSpeakerConfigurator(
                              product.sizeId,
                              product.colorId
                            )
                          }
                          className="rounded-full bg-[#080A08] px-3 py-1.5 text-[10px] font-bold text-[#B8FF00] transition-transform active:scale-95"
                        >
                          Pre-Order
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 2: CUSTOMIZE (COLORS, SIZES, SPECS & VOICE TEST) */}
            {activeTab === "customize" && (
              <motion.div
                key="customize"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {/* Product Showcase Card */}
                <div className="relative overflow-hidden rounded-[22px] border border-[#E6EAE0] bg-[#F5F7F2] p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#080A08] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#B8FF00]">
                      {selectedSize.name}
                    </span>
                    <span className="text-[11px] font-semibold text-[#555B50]">
                      {selectedSize.dimensions}
                    </span>
                  </div>

                  {/* Live Color & Size Scaled Speaker */}
                  <div className="relative my-4 flex h-[230px] items-center justify-center">
                    <motion.div
                      key={`${selectedColor.id}-${selectedSize.id}`}
                      initial={{ opacity: 0.4, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className={`h-[215px] w-[215px] overflow-hidden rounded-[18px] border border-[#DCE1D6] bg-[#0A0D08] shadow-[0_18px_40px_rgba(8,10,8,0.18)] transition-transform duration-300 ${selectedSize.scaleClass}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedColor.image}
                        alt={`${selectedSize.name} in ${selectedColor.name}`}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </div>

                  {/* Voice Test Row */}
                  <div className="flex items-center justify-center gap-1.5">
                    {VOICE_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.name}
                        type="button"
                        onClick={() => playVoiceSample(idx)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          activeVoiceIdx === idx
                            ? "bg-[#080A08] text-[#B8FF00]"
                            : "border border-[#DCE1D6] bg-white text-[#353A32] hover:border-[#080A08]"
                        }`}
                      >
                        <Volume2 className="h-3 w-3" />
                        {sample.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selector */}
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#61685C]">
                      Select Color
                    </p>
                    <p className="text-[12px] font-bold text-[#080A08]">
                      {selectedColor.name}
                    </p>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-2.5">
                    {SPEAKER_COLORS.map((color) => {
                      const isSelected = color.id === selectedColor.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => setSelectedColorId(color.id)}
                          className={`flex flex-col items-center gap-2 rounded-[14px] border p-2.5 transition-all ${
                            isSelected
                              ? "border-[#080A08] bg-[#F4F7EE] ring-1 ring-[#080A08]"
                              : "border-[#E6EAE0] bg-white hover:border-[#A5AA9D]"
                          }`}
                        >
                          <span
                            className="h-6 w-6 rounded-full border border-black/15 shadow-inner"
                            style={{ backgroundColor: color.swatch }}
                          />
                          <span className="truncate text-[10px] font-semibold text-[#080A08]">
                            {color.name.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-[#6C7367]">
                    {selectedColor.finish}
                  </p>
                </div>

                {/* Size Selector */}
                <div className="mt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#61685C]">
                    Select Size
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {SPEAKER_SIZES.map((size) => {
                      const isSelected = size.id === selectedSize.id;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => setSelectedSizeId(size.id)}
                          className={`flex w-full items-center justify-between rounded-[14px] border px-4 py-3.5 text-left transition-all ${
                            isSelected
                              ? "border-[#080A08] bg-[#F4F7EE] ring-1 ring-[#080A08]"
                              : "border-[#E6EAE0] bg-white hover:border-[#A5AA9D]"
                          }`}
                        >
                          <div>
                            <p className="font-display text-[15px] font-bold text-[#080A08]">
                              {size.name}
                            </p>
                            <p className="mt-0.5 text-[12px] text-[#61685C]">
                              {size.subtitle} · {size.dimensions}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-display text-[15px] font-bold text-[#080A08]">
                              {formatNaira(size.priceNgn)}
                            </p>
                            <p className="text-[10px] text-[#747A6D]">
                              {size.weight}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Expandable Technical Specifications */}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setShowSpecsDrawer((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-[14px] border border-[#E6EAE0] bg-[#F7F9F4] px-4 py-3.5 text-left"
                  >
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#080A08]">
                      <Cpu className="h-4 w-4 text-[#080A08]" />
                      Speaker Specifications
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 text-[#555B50] transition-transform ${
                        showSpecsDrawer ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {showSpecsDrawer && (
                    <div className="mt-2.5 grid grid-cols-1 gap-2 rounded-[14px] border border-[#E6EAE0] bg-white p-4 text-[12px]">
                      {[
                        { label: "Audio", value: selectedSize.specs.audio },
                        {
                          label: "Microphones",
                          value: selectedSize.specs.microphones,
                        },
                        {
                          label: "Languages",
                          value: selectedSize.specs.languages,
                        },
                        { label: "Display", value: selectedSize.specs.display },
                        {
                          label: "Connectivity",
                          value: selectedSize.specs.connectivity,
                        },
                        { label: "Power", value: selectedSize.specs.power },
                      ].map((spec) => (
                        <div
                          key={spec.label}
                          className="flex justify-between gap-4 border-b border-[#F0F2EC] pb-2 last:border-b-0 last:pb-0"
                        >
                          <span className="font-semibold text-[#61685C]">
                            {spec.label}
                          </span>
                          <span className="text-right font-medium text-[#080A08]">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Proceed to Checkout CTA */}
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    setActiveTab("checkout");
                  }}
                  className="mt-6 w-full rounded-full bg-[#080A08] py-4 text-[14px] font-bold text-[#B8FF00] shadow-md transition-transform active:scale-[0.99]"
                >
                  Continue to Pre-Order · {formatNaira(selectedSize.priceNgn)}
                </button>
              </motion.div>
            )}

            {/* TAB 3: CHECKOUT (HOUSE ADDRESS & NIGERIAN STATE) */}
            {activeTab === "checkout" && (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {confirmedOrder ? (
                  <div className="rounded-[22px] border border-[#DCE1D6] bg-[#F7F9F4] p-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B8FF00] text-[#080A08]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#555B50]">
                      PRE-ORDER CONFIRMED
                    </p>
                    <h2 className="mt-1.5 font-display text-[26px] font-bold text-[#080A08]">
                      Order Reserved!
                    </h2>
                    <p className="mt-1 text-[13px] text-[#555B50]">
                      Ref:{" "}
                      <span className="font-mono font-bold text-[#080A08]">
                        {confirmedOrder.orderRef}
                      </span>
                    </p>

                    <div className="mt-5 rounded-[14px] border border-[#E4E8DF] bg-white p-4 text-left text-[13px]">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={confirmedOrder.image}
                          alt={confirmedOrder.sizeName}
                          className="h-14 w-14 rounded-[10px] object-cover"
                        />
                        <div>
                          <p className="font-bold text-[#080A08]">
                            {confirmedOrder.sizeName} × {confirmedOrder.quantity}
                          </p>
                          <p className="text-[12px] text-[#61685C]">
                            {confirmedOrder.colorName}
                          </p>
                          <p className="mt-0.5 font-display font-bold text-[#080A08]">
                            {formatNaira(confirmedOrder.totalNgn)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 border-t border-[#EAECE6] pt-3 text-[12px] text-[#555B50]">
                        <p className="font-bold text-[#080A08]">
                          Delivery Address
                        </p>
                        <p className="mt-1">
                          {confirmedOrder.houseAddress}, {confirmedOrder.state}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab("orders")}
                        className="flex-1 rounded-full bg-[#080A08] py-3 text-[13px] font-bold text-[#B8FF00]"
                      >
                        View Orders
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedOrder(null);
                          setActiveTab("store");
                        }}
                        className="flex-1 rounded-full border border-[#DCE1D6] bg-white py-3 text-[13px] font-semibold text-[#080A08]"
                      >
                        Back to Store
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitPreOrder} noValidate>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#61685C]">
                      CHECKOUT
                    </p>
                    <h1 className="mt-1 font-display text-[26px] font-bold text-[#080A08]">
                      Shipping &amp; Pre-Order
                    </h1>

                    {/* Selected Item Card */}
                    <div className="mt-4 flex items-center justify-between rounded-[16px] border border-[#E6EAE0] bg-[#F7F9F4] p-3.5">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={selectedColor.image}
                          alt={selectedSize.name}
                          className="h-14 w-14 rounded-[10px] object-cover"
                        />
                        <div>
                          <p className="font-display text-[14px] font-bold text-[#080A08]">
                            {selectedSize.name}
                          </p>
                          <p className="text-[12px] text-[#61685C]">
                            {selectedColor.name}
                          </p>
                          <p className="mt-0.5 font-display text-[14px] font-bold text-[#080A08]">
                            {formatNaira(totalPrice)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-[#DCE1D6] bg-white px-2 py-1">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#080A08] hover:bg-[#F2F5EE]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-[13px] font-bold text-[#080A08]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQuantity((q) => Math.min(10, q + 1))
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#080A08] hover:bg-[#F2F5EE]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="po-name"
                          className="block text-[12px] font-semibold text-[#080A08]"
                        >
                          Full Name
                        </label>
                        <input
                          id="po-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Adebayo Ogunleye"
                          className="mt-1.5 w-full rounded-[10px] border border-[#DCE1D6] bg-white px-3.5 py-3 text-[14px] text-[#080A08] placeholder:text-[#9AA195] focus:border-[#080A08] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="po-phone"
                            className="block text-[12px] font-semibold text-[#080A08]"
                          >
                            Phone Number
                          </label>
                          <input
                            id="po-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0801 234 5678"
                            className="mt-1.5 w-full rounded-[10px] border border-[#DCE1D6] bg-white px-3.5 py-3 text-[14px] text-[#080A08] placeholder:text-[#9AA195] focus:border-[#080A08] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="po-email"
                            className="block text-[12px] font-semibold text-[#080A08]"
                          >
                            Email Address
                          </label>
                          <input
                            id="po-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1.5 w-full rounded-[10px] border border-[#DCE1D6] bg-white px-3.5 py-3 text-[14px] text-[#080A08] placeholder:text-[#9AA195] focus:border-[#080A08] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="po-address"
                          className="flex items-center gap-1.5 text-[12px] font-semibold text-[#080A08]"
                        >
                          <MapPin className="h-3.5 w-3.5 text-[#080A08]" />
                          House Address
                        </label>
                        <input
                          id="po-address"
                          type="text"
                          required
                          value={houseAddress}
                          onChange={(e) => setHouseAddress(e.target.value)}
                          placeholder="House number, street name, area / landmark"
                          className="mt-1.5 w-full rounded-[10px] border border-[#DCE1D6] bg-white px-3.5 py-3 text-[14px] text-[#080A08] placeholder:text-[#9AA195] focus:border-[#080A08] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="po-state"
                          className="block text-[12px] font-semibold text-[#080A08]"
                        >
                          State
                        </label>
                        <select
                          id="po-state"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="mt-1.5 w-full rounded-[10px] border border-[#DCE1D6] bg-white px-3.5 py-3 text-[14px] text-[#080A08] focus:border-[#080A08] focus:outline-none"
                        >
                          {NIGERIAN_STATES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="po-notes"
                          className="block text-[12px] font-semibold text-[#080A08]"
                        >
                          Delivery Notes (optional)
                        </label>
                        <input
                          id="po-notes"
                          type="text"
                          value={deliveryNotes}
                          onChange={(e) => setDeliveryNotes(e.target.value)}
                          placeholder="Gate code, preferred delivery time..."
                          className="mt-1.5 w-full rounded-[10px] border border-[#DCE1D6] bg-white px-3.5 py-3 text-[14px] text-[#080A08] placeholder:text-[#9AA195] focus:border-[#080A08] focus:outline-none"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2.5 rounded-[10px] border border-red-200 bg-red-50 p-3.5 text-[13px] text-red-600"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-6 w-full rounded-full bg-[#080A08] py-4 text-[14px] font-bold text-[#B8FF00] transition-colors hover:bg-[#1C201B] disabled:opacity-60"
                    >
                      {submitting
                        ? "Reserving your ADDEK..."
                        : `Complete Pre-Order · ${formatNaira(totalPrice)}`}
                    </button>
                  </form>
                )}
              </motion.div>
            )}

            {/* TAB 4: MY ORDERS */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#61685C]">
                  RESERVATIONS
                </p>
                <h1 className="mt-1 font-display text-[26px] font-bold text-[#080A08]">
                  My Pre-Orders
                </h1>

                {savedOrders.length === 0 ? (
                  <div className="mt-8 rounded-[18px] border border-[#E6EAE0] bg-[#F7F9F4] p-8 text-center">
                    <Sparkles className="mx-auto h-8 w-8 text-[#080A08]" />
                    <p className="mt-3 font-display text-[17px] font-bold text-[#080A08]">
                      No pre-orders yet
                    </p>
                    <p className="mt-1 text-[13px] text-[#61685C]">
                      Browse ADDEK speakers and reserve your favorite finish.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("store")}
                      className="mt-5 rounded-full bg-[#080A08] px-6 py-2.5 text-[13px] font-bold text-[#B8FF00]"
                    >
                      Browse Store
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    {savedOrders.map((order) => (
                      <div
                        key={order.orderRef}
                        className="rounded-[16px] border border-[#E6EAE0] bg-[#F7F9F4] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-[#080A08]">
                            {order.orderRef}
                          </span>
                          <span className="rounded-full bg-[#B8FF00] px-2.5 py-0.5 text-[10px] font-bold text-[#080A08]">
                            {order.status}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={order.image}
                            alt={order.sizeName}
                            className="h-14 w-14 rounded-[10px] object-cover"
                          />
                          <div>
                            <p className="font-display text-[15px] font-bold text-[#080A08]">
                              {order.sizeName} × {order.quantity}
                            </p>
                            <p className="text-[12px] text-[#61685C]">
                              {order.colorName}
                            </p>
                            <p className="mt-0.5 font-display text-[14px] font-bold text-[#080A08]">
                              {formatNaira(order.totalNgn)}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 border-t border-[#E6EAE0] pt-2.5 text-[12px] text-[#555B50]">
                          <p>
                            {order.houseAddress}, {order.state}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Sticky White Mobile Bottom Tab Bar */}
        <nav
          aria-label="Mobile App Navigation"
          className="sticky bottom-0 z-30 grid grid-cols-4 border-t border-[#EAECE6] bg-white/95 px-2 py-2.5 backdrop-blur-md"
        >
          {[
            { id: "store" as AppTab, label: "Store", Icon: Store },
            { id: "customize" as AppTab, label: "Customize", Icon: Sliders },
            { id: "checkout" as AppTab, label: "Checkout", Icon: ShoppingBag },
            { id: "orders" as AppTab, label: "Orders", Icon: Package },
          ].map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-[12px] py-1.5 transition-colors ${
                  active
                    ? "bg-[#080A08] text-[#B8FF00]"
                    : "text-[#61685C] hover:text-[#080A08]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px] font-bold">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
