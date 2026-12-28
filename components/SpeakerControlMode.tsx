"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  BatteryCharging,
  Bluetooth,
  Cpu,
  Globe,
  LogOut,
  Mic,
  MicOff,
  Moon,
  Pause,
  Play,
  Power,
  Radio,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  Wifi,
} from "lucide-react";

type ControlTab = "control" | "voice" | "network" | "device";

interface PairedSpeaker {
  ownerEmail: string;
  speakerId: string;
  modelName: string;
  image: string;
  room: string;
  battery: number;
  isCharging: boolean;
  wifiName: string;
  bluetoothDevice: string;
  firmware: string;
}

const DEMO_SPEAKERS: Record<
  string,
  { modelName: string; image: string; battery: number }
> = {
  "ADK-CORE-8842": {
    modelName: "ADDEK Core · Obsidian Lime",
    image: "/images/speaker-obsidian-lime.jpg",
    battery: 86,
  },
  "ADK-PRO-2091": {
    modelName: "ADDEK Studio Pro · Midnight Cyan",
    image: "/images/speaker-midnight-cyan.jpg",
    battery: 94,
  },
  "ADK-MINI-4410": {
    modelName: "ADDEK Mini · Titanium Silver",
    image: "/images/speaker-titanium-silver.jpg",
    battery: 72,
  },
};

const LANGUAGES = [
  {
    id: "yoruba",
    name: "Yorùbá",
    sample: "Ẹ káàbọ̀ sí ilé. Gbogbo ètò ti ṣetán.",
    langCode: "yo-NG",
  },
  {
    id: "igbo",
    name: "Igbo",
    sample: "Nnọọ n'ụlọ. Ihe niile dị njikere.",
    langCode: "ig-NG",
  },
  {
    id: "hausa",
    name: "Hausa",
    sample: "Barka da zuwa gida. Komai yana aiki lafiya.",
    langCode: "ha-NG",
  },
  {
    id: "english",
    name: "English (NG)",
    sample: "Welcome home. Your ADDEK speaker is connected and ready.",
    langCode: "en-NG",
  },
];

const EQ_PRESETS = ["Voice Clarity", "Afrobeats Bass", "Balanced", "Night Mode"];
const STORAGE_KEY = "addek_paired_speaker_v1";

interface Props {
  onBackToHub: () => void;
  onSwitchToStore: () => void;
}

export default function SpeakerControlMode({
  onBackToHub,
  onSwitchToStore,
}: Props) {
  const [paired, setPaired] = useState<PairedSpeaker | null>(null);
  const [tab, setTab] = useState<ControlTab>("control");

  // Login form state
  const [email, setEmail] = useState("");
  const [speakerId, setSpeakerId] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Live intelligent speaker controls
  const [volume, setVolume] = useState(68);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [micActive, setMicActive] = useState(true);
  const [ledRingOn, setLedRingOn] = useState(true);
  const [offlineAiMode, setOfflineAiMode] = useState(true);
  const [wakeWordOn, setWakeWordOn] = useState(true);
  const [eqPreset, setEqPreset] = useState("Voice Clarity");
  const [activeLangId, setActiveLangId] = useState("yoruba");
  const [autoDetectLang, setAutoDetectLang] = useState(true);
  const [btDevices, setBtDevices] = useState([
    { id: "bt-1", name: "iPhone 16 Pro", connected: true },
    { id: "bt-2", name: "MacBook Pro · Studio", connected: false },
    { id: "bt-3", name: "Living Room Smart TV", connected: false },
  ]);
  const [smartRoutines, setSmartRoutines] = useState([
    {
      id: "r1",
      title: "Morning Briefing (Yorùbá)",
      time: "7:00 AM · Daily",
      enabled: true,
    },
    {
      id: "r2",
      title: "Power Outage Battery Saver",
      time: "Auto when unplugged",
      enabled: true,
    },
    {
      id: "r3",
      title: "Night Mode Quiet Volume",
      time: "10:30 PM · Daily",
      enabled: false,
    },
  ]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setPaired(JSON.parse(raw) as PairedSpeaker);
    } catch {
      // ignore
    }
  }, []);

  const savePaired = (device: PairedSpeaker | null) => {
    setPaired(device);
    try {
      if (device) localStorage.setItem(STORAGE_KEY, JSON.stringify(device));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const cleanEmail = email.trim();
    const cleanId = speakerId.trim().toUpperCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setLoginError("Please enter a valid account email.");
      return;
    }
    if (cleanId.length < 5) {
      setLoginError("Enter your ADDEK Speaker ID (e.g. ADK-CORE-8842).");
      return;
    }

    const known = DEMO_SPEAKERS[cleanId] ?? {
      modelName: "ADDEK Core · Obsidian Lime",
      image: "/images/speaker-obsidian-lime.jpg",
      battery: 88,
    };

    savePaired({
      ownerEmail: cleanEmail,
      speakerId: cleanId,
      modelName: known.modelName,
      image: known.image,
      room: "Living Room",
      battery: known.battery,
      isCharging: false,
      wifiName: "HomeFiber_5G",
      bluetoothDevice: "iPhone 16 Pro",
      firmware: "ADDEK OS 2.4.1",
    });
  };

  const fillDemoDevice = (id: string) => {
    setEmail("owner@addek.africa");
    setSpeakerId(id);
    setLoginError(null);
  };

  const speakTest = (langId: string) => {
    setActiveLangId(langId);
    const lang = LANGUAGES.find((l) => l.id === langId);
    if (!lang) return;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(lang.sample);
      u.lang = lang.langCode;
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const toggleBtDevice = (id: string) => {
    setBtDevices((prev) =>
      prev.map((d) => ({ ...d, connected: d.id === id ? !d.connected : false }))
    );
  };

  const toggleRoutine = (id: string) => {
    setSmartRoutines((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const activeBt = btDevices.find((d) => d.connected)?.name ?? "Not connected";

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A0D08] text-white sm:h-[820px] sm:max-h-[92dvh] sm:max-w-[400px] sm:rounded-[34px] sm:border sm:border-[#222B1E] sm:shadow-[0_40px_100px_rgba(0,0,0,0.85)]">
      {/* Top Dark Companion Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#1A2117] bg-[#0A0D08]/95 px-4 backdrop-blur-md">
        <button
          type="button"
          onClick={onBackToHub}
          className="rounded-full border border-[#222B1E] px-3 py-1.5 text-[11px] font-semibold text-[#D5DBD2] transition-colors hover:border-[#B8FF00] hover:text-[#B8FF00]"
        >
          Hub
        </button>

        <div className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#B8FF00]" />
          <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-white">
            ADDEK Control
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToStore}
          className="rounded-full bg-[#161F11] px-3 py-1.5 text-[11px] font-semibold text-[#B8FF00] transition-colors hover:bg-[#1F2C18]"
        >
          Store
        </button>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-4 pb-28 pt-5">
        {!paired ? (
          /* LOGIN & SPEAKER ID PAIRING SCREEN */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8FF00]">
              DEVICE COMPANION
            </p>
            <h1 className="mt-2 font-display text-[30px] font-bold leading-tight text-white">
              Connect your <span className="text-[#B8FF00]">ADDEK.</span>
            </h1>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#9AA396]">
              Sign in and enter your Speaker ID to view battery health, active
              connections, voice languages, and smart controls.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="ctrl-email"
                  className="block text-[12px] font-medium text-[#D5DBD2]"
                >
                  Account Email
                </label>
                <input
                  id="ctrl-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-[12px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 text-[14px] text-white placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ctrl-id"
                  className="block text-[12px] font-medium text-[#D5DBD2]"
                >
                  Speaker ID
                </label>
                <input
                  id="ctrl-id"
                  type="text"
                  required
                  value={speakerId}
                  onChange={(e) => setSpeakerId(e.target.value)}
                  placeholder="e.g. ADK-CORE-8842"
                  className="mt-1.5 w-full rounded-[12px] border border-[#222D1D] bg-[#0F150C] px-4 py-3 font-mono text-[14px] uppercase text-white placeholder:font-sans placeholder:normal-case placeholder:text-[#656F60] focus:border-[#B8FF00] focus:outline-none"
                />
              </div>

              {loginError && (
                <p className="rounded-[10px] border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-[12px] text-red-400">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#B8FF00] py-3.5 text-[14px] font-bold text-[#0A0D08] transition-colors hover:bg-[#c8ff33]"
              >
                Pair &amp; Open Controls
              </button>
            </form>

            {/* Quick Demo Speaker IDs */}
            <div className="mt-7 rounded-[16px] border border-[#1E271A] bg-[#0F150C] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9AA396]">
                TRY A DEMO SPEAKER ID
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.keys(DEMO_SPEAKERS).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => fillDemoDevice(id)}
                    className="rounded-full border border-[#283521] bg-[#0A0E08] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#B8FF00] transition-colors hover:border-[#B8FF00]"
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* PAIRED SPEAKER INTELLIGENT DASHBOARD */
          <div className="space-y-5">
            {tab === "control" && (
              <>
                {/* Live Device Hero Card */}
                <div className="rounded-[22px] border border-[#1F291A] bg-[#0F150C] p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[14px] border border-[#283521]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={paired.image}
                        alt={paired.modelName}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#B8FF00]" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B8FF00]">
                          ONLINE · {paired.room}
                        </span>
                      </div>
                      <h2 className="mt-1 truncate font-display text-[17px] font-bold text-white">
                        {paired.modelName}
                      </h2>
                      <p className="font-mono text-[11px] text-[#8A9484]">
                        ID: {paired.speakerId}
                      </p>
                    </div>
                  </div>

                  {/* Battery & Active Connection Bar */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="rounded-[14px] border border-[#1E271A] bg-[#0A0E08] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A9484]">
                          Battery
                        </span>
                        <BatteryCharging className="h-3.5 w-3.5 text-[#B8FF00]" />
                      </div>
                      <p className="mt-1 font-display text-[22px] font-bold text-white">
                        {paired.battery}%
                      </p>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1C2418]">
                        <div
                          className="h-full rounded-full bg-[#B8FF00]"
                          style={{ width: `${paired.battery}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[10px] text-[#8A9484]">
                        ~10h 20m remaining
                      </p>
                    </div>

                    <div className="rounded-[14px] border border-[#1E271A] bg-[#0A0E08] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A9484]">
                          Connected To
                        </span>
                        <Wifi className="h-3.5 w-3.5 text-[#B8FF00]" />
                      </div>
                      <p className="mt-1.5 truncate text-[13px] font-semibold text-white">
                        {paired.wifiName}
                      </p>
                      <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-[#9AA396]">
                        <Bluetooth className="h-3 w-3 text-[#B8FF00]" />
                        {activeBt}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Volume & Playback Control */}
                <div className="rounded-[20px] border border-[#1F291A] bg-[#0F150C] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA396]">
                      Volume &amp; Audio
                    </span>
                    <span className="font-display text-[13px] font-bold text-[#B8FF00]">
                      {muted ? "Muted" : `${volume}%`}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#263220] text-[#B8FF00]"
                      aria-label={muted ? "Unmute" : "Mute"}
                    >
                      {muted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={muted ? 0 : volume}
                      onChange={(e) => {
                        setMuted(false);
                        setVolume(Number(e.target.value));
                      }}
                      className="h-1.5 w-full cursor-pointer accent-[#B8FF00]"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-5 border-t border-[#1C2418] pt-4">
                    <button
                      type="button"
                      className="text-[#9AA396] hover:text-white"
                      aria-label="Previous"
                    >
                      <SkipBack className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B8FF00] text-[#0A0D08]"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="ml-0.5 h-5 w-5" />
                      )}
                    </button>
                    <button
                      type="button"
                      className="text-[#9AA396] hover:text-white"
                      aria-label="Next"
                    >
                      <SkipForward className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Acoustic EQ Presets */}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA396]">
                    Sound Profile (EQ)
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {EQ_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setEqPreset(preset)}
                        className={`rounded-[12px] border px-3 py-2.5 text-[12px] font-semibold transition-colors ${
                          eqPreset === preset
                            ? "border-[#B8FF00] bg-[#162110] text-[#B8FF00]"
                            : "border-[#1E271A] bg-[#0F150C] text-[#C8D0C4]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Intelligent Quick Toggles */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    {
                      label: micActive ? "Mic Listening" : "Mic Muted",
                      active: micActive,
                      onClick: () => setMicActive((v) => !v),
                      Icon: micActive ? Mic : MicOff,
                    },
                    {
                      label: ledRingOn ? "LED Ring On" : "LED Ring Off",
                      active: ledRingOn,
                      onClick: () => setLedRingOn((v) => !v),
                      Icon: Sparkles,
                    },
                    {
                      label: "Hybrid Offline AI",
                      active: offlineAiMode,
                      onClick: () => setOfflineAiMode((v) => !v),
                      Icon: Cpu,
                    },
                    {
                      label: 'Wake "Hey ADDEK"',
                      active: wakeWordOn,
                      onClick: () => setWakeWordOn((v) => !v),
                      Icon: Radio,
                    },
                  ].map(({ label, active, onClick, Icon }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={onClick}
                      className={`flex items-center gap-2.5 rounded-[14px] border p-3.5 text-left transition-colors ${
                        active
                          ? "border-[#B8FF00]/60 bg-[#141E0F] text-white"
                          : "border-[#1E271A] bg-[#0F150C] text-[#7D8777]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#B8FF00]" : "text-[#656F60]"
                        }`}
                      />
                      <span className="text-[12px] font-semibold">{label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {tab === "voice" && (
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                    MULTILINGUAL AI
                  </p>
                  <h2 className="mt-1 font-display text-[24px] font-bold text-white">
                    Voice &amp; Languages
                  </h2>
                </div>

                <div className="flex items-center justify-between rounded-[14px] border border-[#1F291A] bg-[#0F150C] p-4">
                  <div>
                    <p className="text-[14px] font-semibold text-white">
                      Auto-Detect Language
                    </p>
                    <p className="text-[12px] text-[#9AA396]">
                      Switch seamlessly between Yorùbá, Igbo &amp; Hausa
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoDetectLang((v) => !v)}
                    className={`h-6 w-11 rounded-full p-0.5 transition-colors ${
                      autoDetectLang ? "bg-[#B8FF00]" : "bg-[#263220]"
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-[#0A0D08] transition-transform ${
                        autoDetectLang ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="space-y-2.5">
                  {LANGUAGES.map((lang) => {
                    const active = activeLangId === lang.id;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => speakTest(lang.id)}
                        className={`flex w-full items-center justify-between rounded-[14px] border p-4 text-left transition-colors ${
                          active
                            ? "border-[#B8FF00] bg-[#141E0F]"
                            : "border-[#1E271A] bg-[#0F150C]"
                        }`}
                      >
                        <div>
                          <p className="font-display text-[15px] font-bold text-white">
                            {lang.name}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#9AA396]">
                            &ldquo;{lang.sample}&rdquo;
                          </p>
                        </div>
                        <Volume2
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#B8FF00]" : "text-[#656F60]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA396]">
                    Smart Routines
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {smartRoutines.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center justify-between rounded-[14px] border border-[#1E271A] bg-[#0F150C] p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <Moon className="h-4 w-4 text-[#B8FF00]" />
                          <div>
                            <p className="text-[13px] font-semibold text-white">
                              {r.title}
                            </p>
                            <p className="text-[11px] text-[#8A9484]">
                              {r.time}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleRoutine(r.id)}
                          className={`h-6 w-11 rounded-full p-0.5 transition-colors ${
                            r.enabled ? "bg-[#B8FF00]" : "bg-[#263220]"
                          }`}
                        >
                          <span
                            className={`block h-5 w-5 rounded-full bg-[#0A0D08] transition-transform ${
                              r.enabled ? "translate-x-5" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "network" && (
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                    CONNECTIONS
                  </p>
                  <h2 className="mt-1 font-display text-[24px] font-bold text-white">
                    Wi-Fi &amp; Bluetooth
                  </h2>
                </div>

                <div className="rounded-[16px] border border-[#1F291A] bg-[#0F150C] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Wifi className="h-5 w-5 text-[#B8FF00]" />
                      <div>
                        <p className="text-[14px] font-semibold text-white">
                          {paired.wifiName}
                        </p>
                        <p className="text-[11px] text-[#9AA396]">
                          Wi-Fi 6 · Strong Signal (98%)
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#B8FF00]/15 px-2.5 py-1 text-[10px] font-bold text-[#B8FF00]">
                      Connected
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA396]">
                    Bluetooth Devices
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {btDevices.map((dev) => (
                      <button
                        key={dev.id}
                        type="button"
                        onClick={() => toggleBtDevice(dev.id)}
                        className="flex w-full items-center justify-between rounded-[14px] border border-[#1E271A] bg-[#0F150C] p-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <Bluetooth
                            className={`h-4 w-4 ${
                              dev.connected
                                ? "text-[#B8FF00]"
                                : "text-[#656F60]"
                            }`}
                          />
                          <span className="text-[13px] font-semibold text-white">
                            {dev.name}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-semibold ${
                            dev.connected ? "text-[#B8FF00]" : "text-[#7D8777]"
                          }`}
                        >
                          {dev.connected ? "Connected" : "Tap to pair"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "device" && (
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8FF00]">
                    DEVICE HEALTH
                  </p>
                  <h2 className="mt-1 font-display text-[24px] font-bold text-white">
                    {paired.modelName}
                  </h2>
                </div>

                <div className="space-y-2.5 rounded-[16px] border border-[#1E271A] bg-[#0F150C] p-4 text-[13px]">
                  <div className="flex justify-between border-b border-[#1C2418] pb-2.5">
                    <span className="text-[#8A9484]">Speaker ID</span>
                    <span className="font-mono font-semibold text-white">
                      {paired.speakerId}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#1C2418] pb-2.5">
                    <span className="text-[#8A9484]">Owner Account</span>
                    <span className="text-white">{paired.ownerEmail}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#1C2418] pb-2.5">
                    <span className="text-[#8A9484]">Firmware</span>
                    <span className="inline-flex items-center gap-1 text-[#B8FF00]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {paired.firmware}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8A9484]">Room</span>
                    <span className="text-white">{paired.room}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => savePaired(null)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 py-3.5 text-[13px] font-semibold text-red-400 transition-colors hover:bg-red-500/20"
                >
                  <LogOut className="h-4 w-4" />
                  Disconnect &amp; Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Tab Bar (Only shown when paired) */}
      {paired && (
        <nav
          aria-label="Speaker Control Navigation"
          className="sticky bottom-0 z-30 grid grid-cols-4 border-t border-[#1A2117] bg-[#0A0D08]/95 px-2 py-2.5 backdrop-blur-md"
        >
          {[
            { id: "control" as ControlTab, label: "Control", Icon: Sliders },
            { id: "voice" as ControlTab, label: "Voice AI", Icon: Globe },
            { id: "network" as ControlTab, label: "Network", Icon: Wifi },
            { id: "device" as ControlTab, label: "Device", Icon: Power },
          ].map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-[12px] py-1.5 transition-colors ${
                  active
                    ? "bg-[#162110] text-[#B8FF00]"
                    : "text-[#8A9484] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px] font-semibold">{label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
