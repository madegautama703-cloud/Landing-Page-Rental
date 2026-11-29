export type Language = "id" | "en";

export type FleetCategory = "all" | "urban" | "maxi";

export interface BikeModel {
  id: string;
  code: string;
  name: string;
  category: Exclude<FleetCategory, "all">;
  cc: number;
  dailyRate: number;
  weeklyRate: number;
  weight: string;
  tank: string;
  storage: string;
  transmission: string;
  image: string;
  tagline: Record<Language, string>;
  includedGear: Record<Language, string[]>;
}

export interface DeliveryZone {
  id: string;
  code: string;
  fee: number;
  label: Record<Language, string>;
  areas: Record<Language, string>;
}

export interface ProcessStep {
  index: string;
  iconName: "sliders" | "file-check" | "key-round";
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface TermItem {
  index: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
}

export interface RentalCalculation {
  isWeeklyDiscount: boolean;
  appliedDailyRate: number;
  baseRentalTotal: number;
  rentalSubtotal: number;
  weeklySavings: number;
  surfRackTotal: number;
  deliveryFee: number;
  grandTotal: number;
}

/** Update this WhatsApp number to your Bali rental operations line (digits only with country code). */
export const WHATSAPP_NUMBER = "6281234567890";
export const WEEKLY_DISCOUNT_MIN_DAYS = 7;
export const SURF_RACK_DAILY_RATE = 20000;

export const FLEET: BikeModel[] = [
  {
    id: "scoopy-110",
    code: "SPEC-01",
    name: "Honda Scoopy 110",
    category: "urban",
    cc: 110,
    dailyRate: 85000,
    weeklyRate: 70000,
    weight: "95 kg",
    tank: "4.2 L",
    storage: "15.4 L",
    transmission: "CVT Auto",
    image: "/images/scoopy-110.png",
    tagline: {
      id: "Ringkas dan lincah untuk jalan pesisir Canggu, Seminyak, dan gang sempit.",
      en: "Compact and nimble for coastal lanes around Canggu, Seminyak, and tight streets.",
    },
    includedGear: {
      id: ["2 Helm SNI Bersih", "2 Jas Hujan", "Phone Holder"],
      en: ["2 Sanitized SNI Helmets", "2 Raincoats", "Phone Holder"],
    },
  },
  {
    id: "fazzio-125",
    code: "SPEC-02",
    name: "Yamaha Fazzio 125",
    category: "urban",
    cc: 125,
    dailyRate: 95000,
    weeklyRate: 80000,
    weight: "95 kg",
    tank: "5.1 L",
    storage: "17.8 L",
    transmission: "Blue Core Hybrid",
    image: "/images/fazzio-125.png",
    tagline: {
      id: "Skutik hybrid retro-modern yang hemat bahan bakar untuk mobilitas santai di Bali.",
      en: "Fuel-efficient hybrid retro-modern scooter for effortless Bali coastal cruising.",
    },
    includedGear: {
      id: ["2 Helm SNI Bersih", "2 Jas Hujan", "Phone Holder", "Port Charger USB"],
      en: ["2 Sanitized SNI Helmets", "2 Raincoats", "Phone Holder", "USB Charger Port"],
    },
  },
  {
    id: "vario-160",
    code: "SPEC-03",
    name: "Honda Vario 160",
    category: "urban",
    cc: 157,
    dailyRate: 115000,
    weeklyRate: 95000,
    weight: "117 kg",
    tank: "5.5 L",
    storage: "18.0 L",
    transmission: "eSP+ Auto",
    image: "/images/vario-160.png",
    tagline: {
      id: "Rangka presisi bertenaga 160cc untuk rute Uluwatu, tanjakan bukit, dan mobilitas harian.",
      en: "Sharp 160cc chassis built for Uluwatu hills, daily commutes, and responsive acceleration.",
    },
    includedGear: {
      id: ["2 Helm SNI Bersih", "2 Jas Hujan", "Phone Holder", "Port Charger USB"],
      en: ["2 Sanitized SNI Helmets", "2 Raincoats", "Phone Holder", "USB Charger Port"],
    },
  },
  {
    id: "pcx-160",
    code: "SPEC-04",
    name: "Honda PCX 160",
    category: "maxi",
    cc: 157,
    dailyRate: 140000,
    weeklyRate: 115000,
    weight: "132 kg",
    tank: "8.1 L",
    storage: "30.0 L",
    transmission: "eSP+ ABS",
    image: "/images/pcx-160.png",
    tagline: {
      id: "Cruiser elegan berdek lega dan bagasi ekstra luas 30 liter untuk perjalanan berdua.",
      en: "Refined cruiser with relaxed ergonomics and 30L under-seat storage for two-up rides.",
    },
    includedGear: {
      id: ["2 Helm SNI Bersih", "2 Jas Hujan", "Phone Holder", "Smart Key & USB-C"],
      en: ["2 Sanitized SNI Helmets", "2 Raincoats", "Phone Holder", "Smart Key & USB-C"],
    },
  },
  {
    id: "nmax-155",
    code: "SPEC-05",
    name: "Yamaha NMAX 155 ABS",
    category: "maxi",
    cc: 155,
    dailyRate: 150000,
    weeklyRate: 125000,
    weight: "132 kg",
    tank: "7.1 L",
    storage: "24.0 L",
    transmission: "VVA ABS",
    image: "/images/nmax-155.png",
    tagline: {
      id: "Maxi-scooter ergonomis dengan rem ABS dan kestabilan tinggi untuk perjalanan lintas kabupaten.",
      en: "Ergonomic maxi-scooter with dual-channel ABS and high stability for island-wide rides.",
    },
    includedGear: {
      id: ["2 Helm SNI Bersih", "2 Jas Hujan", "Phone Holder", "Rem Dual-Channel ABS"],
      en: ["2 Sanitized SNI Helmets", "2 Raincoats", "Phone Holder", "Dual-Channel ABS"],
    },
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "garage",
    code: "Z-0",
    fee: 0,
    label: {
      id: "Garasi (Gratis)",
      en: "Garage Pickup (Free)",
    },
    areas: {
      id: "Ambil & kembali langsung di Base Kuta — Seminyak",
      en: "Self-pickup & return at Kuta — Seminyak Base",
    },
  },
  {
    id: "zone-1",
    code: "Z-1",
    fee: 50000,
    label: {
      id: "Zona 1 — Kuta / Bandara",
      en: "Zone 1 — Kuta / Airport",
    },
    areas: {
      id: "Bandara Ngurah Rai, Kuta, Legian, Seminyak",
      en: "Ngurah Rai Airport, Kuta, Legian, Seminyak",
    },
  },
  {
    id: "zone-2",
    code: "Z-2",
    fee: 100000,
    label: {
      id: "Zona 2 — Canggu / Sanur",
      en: "Zone 2 — Canggu / Sanur",
    },
    areas: {
      id: "Canggu, Berawa, Pererenan, Sanur, Jimbaran",
      en: "Canggu, Berawa, Pererenan, Sanur, Jimbaran",
    },
  },
  {
    id: "zone-3",
    code: "Z-3",
    fee: 150000,
    label: {
      id: "Zona 3 — Uluwatu / Ubud",
      en: "Zone 3 — Uluwatu / Ubud",
    },
    areas: {
      id: "Uluwatu, Bingin, Ungasan, Ubud, Nusa Dua",
      en: "Uluwatu, Bingin, Ungasan, Ubud, Nusa Dua",
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    iconName: "sliders",
    title: {
      id: "Konfigurasi Unit & Zona",
      en: "Configure Unit & Zone",
    },
    description: {
      id: "Pilih unit motor, tentukan durasi (diskon otomatis ≥ 7 hari), zona antar-jemput, dan opsi Surf Rack untuk melihat total biaya transparan.",
      en: "Select your bike, set duration (auto weekly discount ≥ 7 days), delivery zone, and optional Surf Rack for instant total transparency.",
    },
  },
  {
    index: "02",
    iconName: "file-check",
    title: {
      id: "Verifikasi Cepat via WhatsApp",
      en: "Fast WhatsApp Verification",
    },
    description: {
      id: "Klik Pesan via WhatsApp untuk mengirim ringkasan pesanan otomatis. Lampirkan foto SIM C / International Driving Permit serta KTP atau Paspor.",
      en: "Tap Book via WhatsApp to send your pre-filled specs. Share a photo of your SIM C / International Driving Permit and KTP or Passport.",
    },
  },
  {
    index: "03",
    iconName: "key-round",
    title: {
      id: "Serah Terima & Langsung Jalan",
      en: "Handover & Ride Ready",
    },
    description: {
      id: "Tim kami mengantar motor lengkap dengan 2 helm SNI bersih, jas hujan, dan phone holder ke lokasi Anda atau siap diambil di garasi.",
      en: "We deliver the bike with 2 sanitized SNI helmets, raincoats, and phone holder to your zone—or collect straight from our garage.",
    },
  },
];

export const TERMS_ITEMS: TermItem[] = [
  {
    index: "01",
    title: {
      id: "Wajib SIM C atau International Driving Permit (IDP)",
      en: "Valid SIM C or International Driving Permit (IDP)",
    },
    body: {
      id: "Pengendara domestik wajib memiliki SIM C aktif. Wisatawan asing wajib memiliki International Driving Permit (IDP) kategori sepeda motor yang sah sesuai regulasi lalu lintas di Bali.",
      en: "Indonesian riders must hold an active SIM C license. International riders are required to hold a valid motorcycle International Driving Permit (IDP) in accordance with Bali traffic regulations.",
    },
  },
  {
    index: "02",
    title: {
      id: "Verifikasi KTP / Paspor via WhatsApp (Tanpa Menahan Dokumen Asli)",
      en: "KTP / Passport Verification via WhatsApp (No Original Retained)",
    },
    body: {
      id: "Verifikasi identitas cukup dengan mengirim foto KTP atau halaman depan Paspor serta tiket penerbangan/alamat menginap melalui WhatsApp sebelum pengantaran. Kami tidak pernah menahan paspor asli Anda.",
      en: "Identity verification is completed by sending a clear photo of your KTP or Passport bio page and hotel/villa details via WhatsApp before handover. We never retain original passports.",
    },
  },
  {
    index: "03",
    title: {
      id: "Skema Zona Ongkir Antar-Jemput Transparan",
      en: "Transparent Round-Trip Delivery Zone Fees",
    },
    body: {
      id: "Biaya zona ongkir pada kalkulator sudah mencakup pengantaran dan penjemputan kembali (pulang-pergi) ke hotel, vila, atau Bandara Ngurah Rai sesuai zona yang dipilih. Pengambilan di garasi gratis.",
      en: "Delivery zone fees shown in the configurator cover both drop-off and return pickup at your hotel, villa, or Ngurah Rai Airport. Self-pickup and return at our base garage is free.",
    },
  },
  {
    index: "04",
    title: {
      id: "Kelengkapan Standar, BBM & Kebijakan Surf Rack",
      en: "Included Equipment, Fuel & Surf Rack Policy",
    },
    body: {
      id: "Setiap sewa sudah termasuk 2 helm SNI berstandar bersih, 2 jas hujan, dan phone holder terpasang. Bahan bakar dikembalikan pada level yang sama saat serah terima. Surf Rack dipasang rapi di sisi samping motor.",
      en: "Every rental includes 2 sanitized SNI helmets, 2 raincoats, and a mounted phone holder. Fuel should be returned at the same level as handover. Surf Racks are safely side-mounted on request.",
    },
  },
  {
    index: "05",
    title: {
      id: "Tarif Diskon Mingguan Otomatis (≥ 7 Hari) & Dukungan Darurat",
      en: "Automatic Weekly Rate (≥ 7 Days) & Island Roadside Support",
    },
    body: {
      id: "Pemesanan minimal 7 hari otomatis mengaktifkan tarif harian mingguan yang lebih hemat hingga 17%. Selama masa sewa di area operasional Bali, tim mekanik kami siap membantu melalui WhatsApp.",
      en: "Rentals of 7 days or longer automatically switch to our discounted weekly daily rate (saving up to 17%). Throughout your ride across Bali, our technician support line is one WhatsApp message away.",
    },
  },
];

export function calculateRental(
  bike: BikeModel,
  days: number,
  zone: DeliveryZone,
  includeSurfRack: boolean
): RentalCalculation {
  const safeDays = Math.max(1, Math.floor(days));
  const isWeeklyDiscount = safeDays >= WEEKLY_DISCOUNT_MIN_DAYS;
  const appliedDailyRate = isWeeklyDiscount ? bike.weeklyRate : bike.dailyRate;
  const baseRentalTotal = bike.dailyRate * safeDays;
  const rentalSubtotal = appliedDailyRate * safeDays;
  const weeklySavings = baseRentalTotal - rentalSubtotal;
  const surfRackTotal = includeSurfRack ? SURF_RACK_DAILY_RATE * safeDays : 0;
  const deliveryFee = zone.fee;
  const grandTotal = rentalSubtotal + surfRackTotal + deliveryFee;

  return {
    isWeeklyDiscount,
    appliedDailyRate,
    baseRentalTotal,
    rentalSubtotal,
    weeklySavings,
    surfRackTotal,
    deliveryFee,
    grandTotal,
  };
}

export function formatCurrency(amount: number, lang: Language): string {
  const rounded = Math.round(amount);
  if (lang === "id") {
    return `Rp ${new Intl.NumberFormat("id-ID").format(rounded)}`;
  }
  return `IDR ${new Intl.NumberFormat("en-US").format(rounded)}`;
}

export function getTomorrowIsoDate(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIso(startIso: string, days: number): string {
  if (!startIso || !/^\d{4}-\d{2}-\d{2}$/.test(startIso)) {
    return "";
  }
  const [y, m, d] = startIso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + Math.max(1, days));
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(iso: string, lang: Language): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    return lang === "id" ? "Belum dipilih" : "Not selected";
  }
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

interface WhatsAppMessageParams {
  lang: Language;
  bike: BikeModel;
  days: number;
  startDate: string;
  zone: DeliveryZone;
  includeSurfRack: boolean;
  calc: RentalCalculation;
}

export function buildWhatsAppUrl({
  lang,
  bike,
  days,
  startDate,
  zone,
  includeSurfRack,
  calc,
}: WhatsAppMessageParams): string {
  const returnIso = addDaysIso(startDate, days);
  const startFormatted = formatReadableDate(startDate, lang);
  const returnFormatted = returnIso ? formatReadableDate(returnIso, lang) : "-";

  if (lang === "id") {
    const durationText = calc.isWeeklyDiscount
      ? `${days} Hari (Diskon Mingguan Aktif)`
      : `${days} Hari`;
    const zoneText =
      zone.fee === 0
        ? `${zone.label.id}`
        : `${zone.label.id} (+${formatCurrency(zone.fee, "id")})`;
    const addonText = includeSurfRack
      ? `Surf Rack (+${formatCurrency(calc.surfRackTotal, "id")})`
      : "Tidak ada";

    const lines = [
      "Halo NUSA Bali Moto, saya ingin memesan motor:",
      "",
      `- Unit: ${bike.name} (${bike.cc}cc)`,
      `- Durasi: ${durationText}`,
      `- Tanggal Mulai: ${startFormatted} (Kembali: ${returnFormatted})`,
      `- Zona Ongkir: ${zoneText}`,
      `- Tambahan: ${addonText}`,
      `- Estimasi Total: ${formatCurrency(calc.grandTotal, "id")}`,
      "",
      "Saya siap kirim foto SIM C / IDP & KTP / Paspor untuk verifikasi. Terima kasih.",
    ];

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const durationText = calc.isWeeklyDiscount
    ? `${days} Days (Weekly Discount Applied)`
    : `${days} ${days === 1 ? "Day" : "Days"}`;
  const zoneText =
    zone.fee === 0
      ? `${zone.label.en}`
      : `${zone.label.en} (+${formatCurrency(zone.fee, "en")})`;
  const addonText = includeSurfRack
    ? `Surf Rack (+${formatCurrency(calc.surfRackTotal, "en")})`
    : "None";

  const lines = [
    "Hello NUSA Bali Moto, I would like to book a motorbike:",
    "",
    `- Unit: ${bike.name} (${bike.cc}cc)`,
    `- Duration: ${durationText}`,
    `- Start Date: ${startFormatted} (Return: ${returnFormatted})`,
    `- Delivery Zone: ${zoneText}`,
    `- Add-on: ${addonText}`,
    `- Estimated Total: ${formatCurrency(calc.grandTotal, "en")}`,
    "",
    "I am ready to share my SIM C / IDP & KTP / Passport for verification. Thank you.",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
