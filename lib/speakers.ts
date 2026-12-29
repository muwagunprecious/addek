export interface SpeakerColor {
  id: string;
  name: string;
  finish: string;
  swatch: string;
  accent: string;
  image: string;
}

export interface SpeakerSize {
  id: string;
  name: string;
  subtitle: string;
  priceNgn: number;
  dimensions: string;
  weight: string;
  scaleClass: string;
  specs: {
    audio: string;
    microphones: string;
    languages: string;
    connectivity: string;
    display: string;
    power: string;
  };
}

export const SPEAKER_COLORS: SpeakerColor[] = [
  {
    id: "obsidian-lime",
    name: "Obsidian Lime",
    finish: "Matte Obsidian · Signature ADDEK Lime Ring",
    swatch: "#B8FF00",
    accent: "#B8FF00",
    image: "/images/speaker-obsidian-lime.jpg",
  },
  {
    id: "midnight-cyan",
    name: "Midnight Cyan",
    finish: "Deep Charcoal · Electric Cyan Ring",
    swatch: "#22D3EE",
    accent: "#22D3EE",
    image: "/images/speaker-midnight-cyan.jpg",
  },
  {
    id: "titanium-silver",
    name: "Titanium Silver",
    finish: "Brushed Titanium · Lime Halo",
    swatch: "#CBD5E1",
    accent: "#B8FF00",
    image: "/images/speaker-titanium-silver.jpg",
  },
  {
    id: "stealth-white",
    name: "Stealth White",
    finish: "Matte Carbon · Pure White Ring",
    swatch: "#FFFFFF",
    accent: "#B8FF00",
    image: "/images/speaker-stealth-white.jpg",
  },
];

export const SPEAKER_SIZES: SpeakerSize[] = [
  {
    id: "mini",
    name: "ADDEK Mini",
    subtitle: "Compact · Desk & Bedside",
    priceNgn: 85000,
    dimensions: "145 × 92 × 92 mm",
    weight: "680 g",
    scaleClass: "scale-[0.84]",
    specs: {
      audio: "15W 360° Full-Range Acoustic Driver",
      microphones: "4-Mic Far-Field Beamforming Array",
      languages: "Yorùbá · Igbo · Hausa · 4th Nigerian Language",
      connectivity: "Wi-Fi 6 · Bluetooth 5.3 · USB-C",
      display: "LED Status Ring & Capacitive Touch Top",
      power: "USB-C Power + 8-Hour Backup Battery",
    },
  },
  {
    id: "core",
    name: "ADDEK Core",
    subtitle: "Standard · Living Room",
    priceNgn: 135000,
    dimensions: "215 × 124 × 124 mm",
    weight: "1.35 kg",
    scaleClass: "scale-[0.94]",
    specs: {
      audio: "30W 360° Dual-Driver Spatial Audio",
      microphones: "6-Mic Far-Field Noise-Cancelling Array",
      languages: "Yorùbá · Igbo · Hausa · 4th Nigerian Language",
      connectivity: "Wi-Fi 6 · Bluetooth 5.3 · Thread / Smart Home",
      display: "2.4\" Touch Smart Display + Ambient LED Ring",
      power: "AC Power + 12-Hour Hybrid Backup Battery",
    },
  },
  {
    id: "studio-pro",
    name: "ADDEK Studio Pro",
    subtitle: "Flagship · Full-Room Audio",
    priceNgn: 210000,
    dimensions: "280 × 152 × 152 mm",
    weight: "2.4 kg",
    scaleClass: "scale-100",
    specs: {
      audio: "60W Tri-Driver + Dedicated Bass Woofer",
      microphones: "8-Mic Studio-Grade Far-Field Array",
      languages: "Yorùbá · Igbo · Hausa · 4th Nigerian Language",
      connectivity: "Wi-Fi 6E · Bluetooth 5.3 · Aux-In · Matter",
      display: "3.2\" HD Touch Display + 360° Ambient Ring",
      power: "AC Power + 16-Hour High-Capacity Battery",
    },
  },
];

export const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT - Abuja",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
