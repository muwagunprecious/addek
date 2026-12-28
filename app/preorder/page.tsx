"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  MapPin,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Sliders,
  Sparkles,
  Volume2,
  AlertCircle,
} from "lucide-react";
import {
  NIGERIAN_STATES,
  SPEAKER_COLORS,
  SPEAKER_SIZES,
  formatNaira,
} from "@/lib/speakers";

type AppTab = "shop" | "specs" | "checkout" | "orders";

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
  const [activeTab, setActiveTab] = useState<AppTab>("shop");
  const [selectedColorId, setSelectedColorId] = useState(SPEAKER_COLORS[0].id);
  const [selectedSizeId, setSelectedSizeId] = useState(SPEAKER_SIZES[1].id); // ADDEK Core default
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

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedOrders(JSON.parse(raw) as SavedOrder[]);
      }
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

  return (
    <div className="min-h-screen bg-[#050704] text-white sm:flex sm:items-center sm:justify-center sm:py-6">
      {/* Mobile App Viewport Shell */}
      <div className="relative flex min-h-screen w-full flex-col bg-[#0A0D08] sm:min-h-[844px] sm:max-w-[430px] sm:overflow-hidden sm:rounded-[34px] sm:border sm:border-[#222B1E] sm:shadow-[0_40px_100px_rgba(0,0,0,0.85)]">
        {/* Top Mobile App Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#1A2117] bg-[#0A0D08]/95 px-4 backdrop-blur-md">
          <Link
            href="/"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#222B1E] text-[#D5DBD2] transition-colors hover:border-[#B8FF00] hover:text-[#B8FF00]"
            aria-label="Back to ADDEK website"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <div className="inline-flex items-center gap-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#B8FF00]"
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
            <span className="font-display text-[17px] font-bold tracking-[-0.03em]">
              addek
            </span>
            <span className="rounded-full bg-[#192313] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B8FF00]">
              PRE-ORDER
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#222B1E] text-[#D5DBD2] hover:border-[#B8FF00]"
            aria-label="View orders"
          >
            <Package className="h-4 w-4" />
            {savedOrders.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B8FF00] px-1 text-[10px] font-bold text-[#0A0D08]">
                {savedOrders.length}
              </span>
            )}
          </button>
        </header>

        {/* Scrollable Mobile Content Area */}
        <main className="flex-1 overflow-y-auto px-4 pb-28 pt-5">
          <AnimatePresence mode="wait">
            {/* TAB 1: SHOP / CONFIGURE */}
            {activeTab === "shop" && (
              <motion.div
                key="shop"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {/* Hero Product Visual Card */}
                <div className="relative overflow-hidden rounded-[22px] border border-[#1F291A] bg-[#0F150C] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                      {selectedSize.name}
                    </span>
                    <span className="text-[11px] font-medium text-[#9AA396]">
                      {selectedSize.dimensions}
                    </span>
                  </div>

                  {/* Speaker Visual with Live Size Scale & Color Swap */}
                  <div className="relative my-4 flex h-[240px] items-center justify-center">
                    <motion.div
                      key={`${selectedColor.id}-${selectedSize.id}`}
                      initial={{ opacity: 0.4, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className={`h-[225px] w-[225px] overflow-hidden rounded-[18px] border border-[#263220] shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-transform duration-300 ${selectedSize.scaleClass}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedColor.image}
                        alt={`${selectedSize.name} in ${selectedColor.name}`}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </div>

                  {/* Quick Voice Test Pill Row */}
                  <div className="flex items-center justify-center gap-1.5">
                    {VOICE_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.name}
                        type="button"
                        onClick={() => playVoiceSample(idx)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          activeVoiceIdx === idx
                            ? "bg-[#B8FF00] text-[#0A0D08]"
                            : "border border-[#24301E] bg-[#0A0E08] text-[#C8D0C4] hover:border-[#B8FF00]"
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
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9AA396]">
                      Finish &amp; Color
                    </p>
                    <p className="text-[12px] font-semibold text-white">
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
                              ? "border-[#B8FF00] bg-[#141D0F]"
                              : "border-[#1E271A] bg-[#0D120A] hover:border-[#34422C]"
                          }`}
                        >
                          <span
                            className="h-6 w-6 rounded-full border border-white/20 shadow-inner"
                            style={{ backgroundColor: color.swatch }}
                          />
                          <span className="truncate text-[10px] font-medium text-[#D5DBD2]">
                            {color.name.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-[#8A9484]">
                    {selectedColor.finish}
                  </p>
                </div>

                {/* Size Selector */}
                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9AA396]">
                    Choose Size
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
                              ? "border-[#B8FF00] bg-[#141D0F]"
                              : "border-[#1E271A] bg-[#0D120A] hover:border-[#34422C]"
                          }`}
                        >
                          <div>
                            <p className="font-display text-[15px] font-semibold text-white">
                              {size.name}
                            </p>
                            <p className="mt-0.5 text-[12px] text-[#9AA396]">
                              {size.subtitle} · {size.dimensions}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-display text-[15px] font-bold text-[#B8FF00]">
                              {formatNaira(size.priceNgn)}
                            </p>
                            <p className="text-[10px] text-[#7D8777]">
                              {size.weight}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("specs")}
                    className="flex-1 rounded-full border border-[#2A3623] py-3.5 text-[13px] font-semibold text-white transition-colors hover:border-[#B8FF00]"
                  >
                    View Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrder(null);
                      setActiveTab("checkout");
                    }}
                    className="flex-[1.5] rounded-full bg-[#B8FF00] py-3.5 text-[13px] font-bold text-[#0A0D08] transition-colors hover:bg-[#c8ff33]"
                  >
                    Pre-Order · {formatNaira(selectedSize.priceNgn)}
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB 2: TECHNICAL SPECS */}
            {activeTab === "specs" && (
              <motion.div
                key="specs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                  HARDWARE SPECIFICATIONS
                </p>
                <h1 className="mt-2 font-display text-[28px] font-bold leading-tight text-white">
                  {selectedSize.name}
                </h1>
                <p className="mt-1 text-[13px] text-[#9AA396]">
                  {selectedColor.name} · {selectedSize.subtitle}
                </p>

                {/* Quick Size Switch Pills */}
                <div className="mt-5 flex gap-2">
                  {SPEAKER_SIZES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedSizeId(s.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        s.id === selectedSize.id
                          ? "bg-[#B8FF00] text-[#0A0D08]"
                          : "border border-[#232F1D] text-[#C8D0C4]"
                      }`}
                    >
                      {s.name.replace("ADDEK ", "")}
                    </button>
                  ))}
                </div>

                {/* Spec Cards */}
                <div className="mt-6 space-y-3">
                  {[
                    { label: "Acoustic Output", value: selectedSize.specs.audio },
                    {
                      label: "Microphone Array",
                      value: selectedSize.specs.microphones,
                    },
                    {
                      label: "African Languages",
                      value: selectedSize.specs.languages,
                    },
                    {
                      label: "Display & Controls",
                      value: selectedSize.specs.display,
                    },
                    {
                      label: "Connectivity",
                      value: selectedSize.specs.connectivity,
                    },
                    {
                      label: "Power & Battery",
                      value: selectedSize.specs.power,
                    },
                    {
                      label: "Dimensions & Weight",
                      value: `${selectedSize.dimensions} · ${selectedSize.weight}`,
                    },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-[14px] border border-[#1E271A] bg-[#0F150C] p-4"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                        {spec.label}
                      </p>
                      <p className="mt-1.5 text-[14px] font-medium text-white">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    setActiveTab("checkout");
                  }}
                  className="mt-6 w-full rounded-full bg-[#B8FF00] py-3.5 text-[14px] font-bold text-[#0A0D08]"
                >
                  Pre-Order {selectedSize.name} ·{" "}
                  {formatNaira(selectedSize.priceNgn)}
                </button>
              </motion.div>
            )}

            {/* TAB 3: PRE-ORDER CHECKOUT */}
            {activeTab === "checkout" && (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {confirmedOrder ? (
                  <div className="rounded-[20px] border border-[#B8FF00]/40 bg-[#10180C] p-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B8FF00]/15 text-[#B8FF00]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8FF00]">
                      PRE-ORDER RESERVED
                    </p>
                    <h2 className="mt-2 font-display text-[26px] font-bold text-white">
                      You&apos;re on the list!
                    </h2>
                    <p className="mt-2 text-[13px] text-[#9AA396]">
                      Reference:{" "}
                      <span className="font-mono font-semibold text-white">
                        {confirmedOrder.orderRef}
                      </span>
                    </p>

                    <div className="mt-6 rounded-[14px] border border-[#222D1D] bg-[#0A0E08] p-4 text-left text-[13px]">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={confirmedOrder.image}
                          alt={confirmedOrder.sizeName}
                          className="h-14 w-14 rounded-[10px] object-cover"
                        />
                        <div>
                          <p className="font-semibold text-white">
                            {confirmedOrder.sizeName} × {confirmedOrder.quantity}
                          </p>
                          <p className="text-[12px] text-[#9AA396]">
                            {confirmedOrder.colorName}
                          </p>
                          <p className="mt-0.5 font-display font-bold text-[#B8FF00]">
                            {formatNaira(confirmedOrder.totalNgn)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 border-t border-[#1D2619] pt-3 text-[12px] text-[#9AA396]">
                        <p className="font-medium text-white">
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
                        className="flex-1 rounded-full bg-[#B8FF00] py-3 text-[13px] font-bold text-[#0A0D08]"
                      >
                        View My Orders
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedOrder(null);
                          setActiveTab("shop");
                        }}
                        className="flex-1 rounded-full border border-[#2A3623] py-3 text-[13px] font-semibold text-white"
                      >
                        Configure Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitPreOrder} noValidate>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                      RESERVE YOUR ADDEK
                    </p>
                    <h1 className="mt-1.5 font-display text-[26px] font-bold text-white">
                      Pre-Order Details
                    </h1>

                    {/* Selected Speaker Summary Bar */}
                    <div className="mt-5 flex items-center justify-between rounded-[16px] border border-[#222D1D] bg-[#0F150C] p-3.5">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={selectedColor.image}
                          alt={selectedSize.name}
                          className="h-14 w-14 rounded-[10px] border border-[#263220] object-cover"
                        />
                        <div>
                          <p className="font-display text-[14px] font-semibold text-white">
                            {selectedSize.name}
                          </p>
                          <p className="text-[12px] text-[#9AA396]">
                            {selectedColor.name}
                          </p>
                          <p className="mt-0.5 font-display text-[14px] font-bold text-[#B8FF00]">
                            {formatNaira(totalPrice)}
                          </p>
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 rounded-full border border-[#263220] bg-[#0A0E08] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-[#192313]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-[13px] font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQuantity((q) => Math.min(10, q + 1))
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-[#192313]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Customer & Delivery Fields */}
                    <div className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="po-name"
                          className="block text-[12px] font-medium text-[#D5DBD2]"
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
                          className="mt-1.5 w-full rounded-[10px] border border-[#222D1D] bg-[#0F150C] px-3.5 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="po-phone"
                            className="block text-[12px] font-medium text-[#D5DBD2]"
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
                            className="mt-1.5 w-full rounded-[10px] border border-[#222D1D] bg-[#0F150C] px-3.5 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="po-email"
                            className="block text-[12px] font-medium text-[#D5DBD2]"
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
                            className="mt-1.5 w-full rounded-[10px] border border-[#222D1D] bg-[#0F150C] px-3.5 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="po-address"
                          className="flex items-center gap-1.5 text-[12px] font-medium text-[#D5DBD2]"
                        >
                          <MapPin className="h-3.5 w-3.5 text-[#B8FF00]" />
                          House Address
                        </label>
                        <input
                          id="po-address"
                          type="text"
                          required
                          value={houseAddress}
                          onChange={(e) => setHouseAddress(e.target.value)}
                          placeholder="House number, street name, area / landmark"
                          className="mt-1.5 w-full rounded-[10px] border border-[#222D1D] bg-[#0F150C] px-3.5 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="po-state"
                          className="block text-[12px] font-medium text-[#D5DBD2]"
                        >
                          State
                        </label>
                        <select
                          id="po-state"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="mt-1.5 w-full rounded-[10px] border border-[#222D1D] bg-[#0F150C] px-3.5 py-3 text-[14px] text-white focus:border-[#B8FF00] focus:outline-none"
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
                          className="block text-[12px] font-medium text-[#D5DBD2]"
                        >
                          Delivery Notes (optional)
                        </label>
                        <input
                          id="po-notes"
                          type="text"
                          value={deliveryNotes}
                          onChange={(e) => setDeliveryNotes(e.target.value)}
                          placeholder="Gate code, preferred delivery time..."
                          className="mt-1.5 w-full rounded-[10px] border border-[#222D1D] bg-[#0F150C] px-3.5 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2.5 rounded-[10px] border border-red-500/40 bg-red-500/10 p-3.5 text-[13px] text-red-400"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-6 w-full rounded-full bg-[#B8FF00] py-4 text-[14px] font-bold text-[#0A0D08] transition-colors hover:bg-[#c8ff33] disabled:opacity-60"
                    >
                      {submitting
                        ? "Reserving your ADDEK..."
                        : `Complete Pre-Order · ${formatNaira(totalPrice)}`}
                    </button>
                  </form>
                )}
              </motion.div>
            )}

            {/* TAB 4: MY PRE-ORDERS */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                  RESERVATIONS
                </p>
                <h1 className="mt-1.5 font-display text-[26px] font-bold text-white">
                  My Pre-Orders
                </h1>

                {savedOrders.length === 0 ? (
                  <div className="mt-8 rounded-[18px] border border-[#1E271A] bg-[#0F150C] p-8 text-center">
                    <Sparkles className="mx-auto h-8 w-8 text-[#B8FF00]" />
                    <p className="mt-3 font-display text-[17px] font-semibold text-white">
                      No pre-orders yet
                    </p>
                    <p className="mt-1 text-[13px] text-[#9AA396]">
                      Pick your ADDEK speaker size and color to reserve yours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("shop")}
                      className="mt-5 rounded-full bg-[#B8FF00] px-6 py-2.5 text-[13px] font-bold text-[#0A0D08]"
                    >
                      Explore Speakers
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    {savedOrders.map((order) => (
                      <div
                        key={order.orderRef}
                        className="rounded-[16px] border border-[#222D1D] bg-[#0F150C] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-semibold text-[#B8FF00]">
                            {order.orderRef}
                          </span>
                          <span className="rounded-full bg-[#B8FF00]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#B8FF00]">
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
                            <p className="font-display text-[15px] font-semibold text-white">
                              {order.sizeName} × {order.quantity}
                            </p>
                            <p className="text-[12px] text-[#9AA396]">
                              {order.colorName}
                            </p>
                            <p className="mt-0.5 font-display text-[14px] font-bold text-[#B8FF00]">
                              {formatNaira(order.totalNgn)}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 border-t border-[#1D2619] pt-2.5 text-[12px] text-[#9AA396]">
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

        {/* Sticky Mobile Bottom Tab Bar */}
        <nav
          aria-label="Mobile App Navigation"
          className="sticky bottom-0 z-30 grid grid-cols-4 border-t border-[#1A2117] bg-[#0A0D08]/95 px-2 py-2.5 backdrop-blur-md"
        >
          {[
            { id: "shop" as AppTab, label: "Shop", Icon: ShoppingBag },
            { id: "specs" as AppTab, label: "Specs", Icon: Cpu },
            { id: "checkout" as AppTab, label: "Pre-Order", Icon: Sliders },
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
                    ? "text-[#B8FF00]"
                    : "text-[#8A9484] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px] font-semibold">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
