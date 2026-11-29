"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  FileCheck,
  Globe,
  KeyRound,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Sliders,
  Waves,
  X,
} from "lucide-react";
import { AnimatedPrice } from "@/components/AnimatedPrice";
import { RevealSection } from "@/components/RevealSection";
import { Hero } from "@/components/ui/animated-hero";
import {
  addDaysIso,
  buildWhatsAppUrl,
  calculateRental,
  DELIVERY_ZONES,
  FLEET,
  formatCurrency,
  formatReadableDate,
  getTomorrowIsoDate,
  PROCESS_STEPS,
  SURF_RACK_DAILY_RATE,
  TERMS_ITEMS,
  WEEKLY_DISCOUNT_MIN_DAYS,
  type BikeModel,
  type Language,
} from "@/lib/rental-data";

const EASE_CAKE: [number, number, number, number] = [0.4, 0, 0.2, 1];
const DURATION_PRESETS = [1, 3, 7, 14, 30] as const;

const URBAN_BIKES = FLEET.filter((b) => b.category === "urban");
const MAXI_BIKES = FLEET.filter((b) => b.category === "maxi");

const COPY = {
  id: {
    nav: {
      fleet: "Armada",
      calculator: "Kalkulator",
      process: "Alur & Syarat",
      whatsappCta: "WhatsApp",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
    },
    taskbar: {
      urban: "Urban",
      maxi: ":maxi",
      calculator: "Kalkulator",
      terms: "Syarat Sewa",
    },
    hero: {
      title: "Ringkas, terawat & siap melaju.",
      subtitle:
        "Armada skutik dan maxi-scooter berstandar perawatan presisi untuk menjelajahi Bali. Tarif transparan, diskon mingguan otomatis, antar-jemput sesuai zona.",
      exploreLabel: "Jelajahi armada untuk:",
      primaryCta: "Hitung Biaya Sewa",
    },
    urbanBand: {
      title: "Urban",
      subtitle: "Lincah dan efisien untuk pesisir Canggu, Seminyak, dan Kuta.",
      cta: "Lihat armada urban",
      browseTitle: "Jelajahi motor urban",
    },
    maxiBand: {
      title: ":maxi",
      subtitle: "Nyaman dan bertenaga untuk perjalanan jarak jauh lintas Bali.",
      cta: "Lihat armada maxi",
      browseTitle: "Jelajahi motor maxi",
    },
    configBand: {
      title: "Kalkulator",
      subtitle: "Hitung estimasi sewa, diskon mingguan, dan ongkir antar-jemput.",
    },
    fleet: {
      specCC: "Kapasitas:",
      specDaily: "Harian:",
      specWeekly: "Mingguan ≥7H:",
      specStorage: "Bagasi:",
      perDay: "/hari",
      selectBtn: "Pilih & Hitung",
    },
    config: {
      previewLabel: "PRATINJAU UNIT",
      specCC: "Mesin",
      specWeight: "Bobot",
      specTank: "Tangki",
      weeklyActiveBanner: "Tarif Diskon Mingguan Aktif",
      weeklySavePerDay: "Hemat",
      includedTitle: "FASILITAS TERMASUK",
      surfRackIncluded: "Surfboard Side Rack Terpasang",
      stepUnit: "A / PILIH UNIT MOTOR",
      stepDurationDate: "B / DURASI & TANGGAL MULAI",
      dayUnitSingular: "Hari",
      dayUnitPlural: "Hari",
      discountTag: "DISC",
      daysUntilDiscountPrefix: "Tambah",
      daysUntilDiscountSuffix: "hari lagi untuk tarif mingguan otomatis.",
      discountAppliedHint: "Diskon mingguan (≥7 hari) otomatis diterapkan.",
      startDateLabel: "Tanggal Mulai Sewa",
      returnDatePrefix: "Estimasi kembali:",
      stepZone: "C / ZONA ONGKIR ANTAR-JEMPUT (PP)",
      freeLabel: "GRATIS",
      stepAddon: "D / OPSI TAMBAHAN",
      surfRackTitle: "Surf Rack (Breket Papan Selancar)",
      surfRackDesc: "Pemasangan sisi samping aman untuk 1–2 papan selancar.",
      ledgerTitle: "RINCIAN HARGA DINAMIS",
      ledgerWeeklySavings: "Hemat Diskon Mingguan",
      ledgerDelivery: "Zona Antar-Jemput",
      ledgerSurfRack: "Tambahan Surf Rack",
      ledgerTotal: "Estimasi Total",
      waBtn: "Pesan via WhatsApp",
      waHint:
        "Tautan WhatsApp terisi otomatis sesuai unit, durasi, tanggal, zona, dan add-on pilihan Anda.",
    },
    process: {
      title: "Alur sewa & syarat",
      stepCtas: ["Buka kalkulator", "Chat WhatsApp", "Baca syarat"],
      termsTitle: "Syarat Identitas & Ketentuan",
      termsSubtitle:
        "Verifikasi ringkas via WhatsApp menggunakan SIM C / International Driving Permit (IDP) serta foto KTP atau Paspor.",
    },
    footer: {
      colFleet: "Armada",
      colZones: "Zona Layanan",
      colInfo: "Informasi",
      colHelp: "Bantuan",
      colFollow: "Kontak",
      hours: "08:00 – 21:00 WITA",
      base: "Kuta — Seminyak, Bali",
      waDirect: "WhatsApp Resmi",
      simInfo: "Wajib SIM C / IDP",
      ktpInfo: "Verifikasi KTP / Paspor",
      regionLabel: "Bahasa: Indonesia (ID)",
      copyright: "© 2026 NUSA BALI MOTO. ALL RIGHTS RESERVED.",
    },
  },
  en: {
    nav: {
      fleet: "Fleet",
      calculator: "Configurator",
      process: "Process & Terms",
      whatsappCta: "WhatsApp",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    taskbar: {
      urban: "Urban",
      maxi: ":maxi",
      calculator: "Configurator",
      terms: "Requirements",
    },
    hero: {
      title: "Light, maintained & ready to ride.",
      subtitle:
        "Precision-serviced scooters and maxi-scooters engineered for Bali roads. Transparent daily pricing, automatic weekly discount, and zone-based delivery.",
      exploreLabel: "Explore fleet developed for:",
      primaryCta: "Calculate Rental",
    },
    urbanBand: {
      title: "Urban",
      subtitle: "Nimble and efficient for Canggu, Seminyak, and Kuta coastal lanes.",
      cta: "Explore urban bikes",
      browseTitle: "Browse urban scooters",
    },
    maxiBand: {
      title: ":maxi",
      subtitle: "Comfortable and powerful for island-wide Bali touring.",
      cta: "Explore maxi bikes",
      browseTitle: "Browse maxi scooters",
    },
    configBand: {
      title: "Configurator",
      subtitle: "Calculate rental cost, automatic weekly discount, and delivery zone.",
    },
    fleet: {
      specCC: "Engine:",
      specDaily: "Daily Rate:",
      specWeekly: "Weekly ≥7D:",
      specStorage: "Storage:",
      perDay: "/day",
      selectBtn: "Select & Calculate",
    },
    config: {
      previewLabel: "UNIT PREVIEW",
      specCC: "Engine",
      specWeight: "Weight",
      specTank: "Fuel Tank",
      weeklyActiveBanner: "Weekly Discount Rate Active",
      weeklySavePerDay: "Save",
      includedTitle: "INCLUDED EQUIPMENT",
      surfRackIncluded: "Surfboard Side Rack Mounted",
      stepUnit: "A / SELECT MOTORBIKE UNIT",
      stepDurationDate: "B / DURATION & START DATE",
      dayUnitSingular: "Day",
      dayUnitPlural: "Days",
      discountTag: "DISC",
      daysUntilDiscountPrefix: "Add",
      daysUntilDiscountSuffix: "more days for automatic weekly rate.",
      discountAppliedHint: "Automatic weekly discount (≥7 days) applied.",
      startDateLabel: "Start Date",
      returnDatePrefix: "Estimated return:",
      stepZone: "C / ROUND-TRIP DELIVERY ZONE",
      freeLabel: "FREE",
      stepAddon: "D / OPTIONAL ADD-ON",
      surfRackTitle: "Surf Rack (Side Board Carrier)",
      surfRackDesc: "Secure side-mounted carrier for 1–2 surfboards.",
      ledgerTitle: "DYNAMIC PRICE BREAKDOWN",
      ledgerWeeklySavings: "Weekly Discount Savings",
      ledgerDelivery: "Delivery & Pickup Zone",
      ledgerSurfRack: "Surf Rack Add-On",
      ledgerTotal: "Estimated Total",
      waBtn: "Book via WhatsApp",
      waHint:
        "Pre-filled WhatsApp summary including your unit, duration, start date, delivery zone, and add-ons.",
    },
    process: {
      title: "Rental flow & terms",
      stepCtas: ["Open configurator", "Chat WhatsApp", "Read terms"],
      termsTitle: "Requirements & Terms",
      termsSubtitle:
        "Fast verification via WhatsApp using a valid SIM C or International Driving Permit (IDP) plus KTP or Passport.",
    },
    footer: {
      colFleet: "Fleet",
      colZones: "Zones",
      colInfo: "Information",
      colHelp: "Help",
      colFollow: "Contact",
      hours: "08:00 – 21:00 WITA",
      base: "Kuta — Seminyak, Bali",
      waDirect: "Official WhatsApp",
      simInfo: "SIM C / IDP Required",
      ktpInfo: "KTP / Passport Verify",
      regionLabel: "Language: English (EN)",
      copyright: "© 2026 NUSA BALI MOTO. ALL RIGHTS RESERVED.",
    },
  },
} as const;

function ProcessIcon({ name }: { name: "sliders" | "file-check" | "key-round" }) {
  if (name === "sliders") {
    return <Sliders className="w-6 h-6" strokeWidth={1.75} />;
  }
  if (name === "file-check") {
    return <FileCheck className="w-6 h-6" strokeWidth={1.75} />;
  }
  return <KeyRound className="w-6 h-6" strokeWidth={1.75} />;
}

interface CakeShowcaseProps {
  title: string;
  bikes: BikeModel[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onSelectBike: (bikeId: string) => void;
  lang: Language;
  labels: (typeof COPY)[Language]["fleet"];
}

function CakeStudioShowcase({
  title,
  bikes,
  activeIndex,
  onChangeIndex,
  onSelectBike,
  lang,
  labels,
}: CakeShowcaseProps) {
  const activeBike = bikes[activeIndex] ?? bikes[0];
  const nextIndex = (activeIndex + 1) % bikes.length;
  const nextBike = bikes[nextIndex];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + bikes.length) % bikes.length);
  };

  const handleNext = () => {
    onChangeIndex(nextIndex);
  };

  return (
    <div className="bg-[#E4E7EB] text-[#000000] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 relative">
        {/* Top Row: "Browse ... bikes" on left, pagination dots on right (exact CAKE match) */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3 className="text-base font-bold text-[#000000]">{title}</h3>

          <div className="flex items-center gap-2" role="tablist" aria-label={title}>
            {bikes.map((bike, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={bike.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={bike.name}
                  onClick={() => onChangeIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                    isCurrent ? "bg-[#2E3844]" : "bg-[#8F9AA2]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Center Studio Stage: Transparent Cutout Floating Directly on #E4E7EB + Right-Edge Peek */}
        <div className="relative min-h-[280px] sm:min-h-[360px] flex items-center justify-center">
          {/* Subtle Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous model"
            className="absolute left-0 sm:left-2 z-[1] w-10 h-10 flex items-center justify-center text-[#8F9AA2] hover:text-[#000000] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>

          {/* Active Transparent Scooter Cutout */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBike.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25, ease: EASE_CAKE }}
              className="w-full max-w-[460px] sm:max-w-[520px] h-[260px] sm:h-[340px] flex items-center justify-center px-8"
            >
              <img
                src={activeBike.image}
                alt={`${activeBike.name} ${activeBike.cc}cc`}
                className="max-h-full max-w-full object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.16)]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Right-Edge Next-Bike Transparent Peek (Desktop) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next: ${nextBike.name}`}
            className="hidden lg:flex absolute -right-44 w-[320px] h-[260px] items-center justify-center opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <img
              src={nextBike.image}
              alt=""
              className="max-h-full max-w-full object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.12)]"
            />
          </button>

          {/* Crisp White Square Right Arrow Button (Exact CAKE Position) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next model"
            className="absolute right-0 sm:right-2 z-[1] w-11 h-11 bg-[#FFFFFF] hover:bg-[#000000] text-[#000000] hover:text-[#FFFFFF] rounded-[4px] shadow-cake-raised flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Bottom CAKE Metadata & Action Row */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h4 className="text-base font-bold text-[#000000]">{activeBike.name}</h4>
            <p className="mt-1 text-xs text-[#2E3844] max-w-lg">
              {activeBike.tagline[lang]}
            </p>
            <p className="mt-2 font-mono text-sm text-[#000000] tabular-nums">
              {formatCurrency(activeBike.dailyRate, lang)}
              {labels.perDay}
            </p>

            {/* Open 4-Column Horizontal Spec Row (Exact CAKE Spacing, No Border Line) */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl text-[11px]">
              <div>
                <span className="block text-[#6A7883]">{labels.specCC}</span>
                <span className="mt-1 block font-mono text-[#000000] tabular-nums">
                  {activeBike.cc} CC
                </span>
              </div>
              <div>
                <span className="block text-[#6A7883]">{labels.specDaily}</span>
                <span className="mt-1 block font-mono text-[#000000] tabular-nums">
                  {formatCurrency(activeBike.dailyRate, lang)}
                </span>
              </div>
              <div>
                <span className="block text-[#6A7883]">{labels.specWeekly}</span>
                <span className="mt-1 block font-mono text-[#000000] tabular-nums">
                  {formatCurrency(activeBike.weeklyRate, lang)}
                </span>
              </div>
              <div>
                <span className="block text-[#6A7883]">{labels.specStorage}</span>
                <span className="mt-1 block font-mono text-[#000000] tabular-nums">
                  {activeBike.storage}
                </span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectBike(activeBike.id)}
              className="bg-[#FFFFFF] hover:bg-[#000000] text-[#000000] hover:text-[#FFFFFF] px-6 h-11 rounded-[4px] text-xs font-bold shadow-cake-raised inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{labels.selectBtn}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BaliMotoRentalPage() {
  const [lang, setLang] = useState<Language>("id");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [urbanIndex, setUrbanIndex] = useState(0);
  const [maxiIndex, setMaxiIndex] = useState(0);
  const [selectedBikeId, setSelectedBikeId] = useState<string>("nmax-155");
  const [days, setDays] = useState<number>(3);
  const [startDate, setStartDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [selectedZoneId, setSelectedZoneId] = useState<string>("zone-1");
  const [includeSurfRack, setIncludeSurfRack] = useState<boolean>(false);
  const [openTermIndex, setOpenTermIndex] = useState<string | null>("01");

  useEffect(() => {
    const tomorrow = getTomorrowIsoDate();
    setStartDate(tomorrow);
    setMinDate(tomorrow);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = COPY[lang];

  const selectedBike = useMemo(
    () => FLEET.find((bike) => bike.id === selectedBikeId) ?? FLEET[0],
    [selectedBikeId]
  );

  const selectedZone = useMemo(
    () => DELIVERY_ZONES.find((zone) => zone.id === selectedZoneId) ?? DELIVERY_ZONES[0],
    [selectedZoneId]
  );

  const calc = useMemo(
    () => calculateRental(selectedBike, days, selectedZone, includeSurfRack),
    [selectedBike, days, selectedZone, includeSurfRack]
  );

  const returnDateIso = useMemo(
    () => addDaysIso(startDate, days),
    [startDate, days]
  );

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl({
        lang,
        bike: selectedBike,
        days,
        startDate,
        zone: selectedZone,
        includeSurfRack,
        calc,
      }),
    [lang, selectedBike, days, startDate, selectedZone, includeSurfRack, calc]
  );

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectBikeFromFleet = (bikeId: string) => {
    setSelectedBikeId(bikeId);
    scrollToSection("configurator");
  };

  const handleStepDays = (delta: number) => {
    setDays((prev) => Math.min(60, Math.max(1, prev + delta)));
  };

  const daysRemainingForDiscount = Math.max(0, WEEKLY_DISCOUNT_MIN_DAYS - days);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#6A7883] text-[#FFFFFF]">
        {/* 1. EXACT CAKE STICKY HEADER: PRIMARY TOOLBAR (56px) + SECONDARY TASKBAR (38px) */}
        <header className="sticky top-0 z-[1100] bg-[#6A7883]">
          {/* Primary Toolbar (56px) */}
          <div className="h-14 border-b border-[#FFFFFF]/15">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
              <div className="flex items-center gap-8">
                <a
                  href="#top"
                  className="text-[1.75rem] font-bold tracking-[-0.04em] lowercase leading-none text-[#FFFFFF]"
                >
                  nusa
                </a>

                <nav
                  aria-label="Primary navigation"
                  className="hidden md:flex items-center gap-6"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection("fleet")}
                    className="text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {t.nav.fleet}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("configurator")}
                    className="text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {t.nav.calculator}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("process")}
                    className="text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {t.nav.process}
                  </button>
                </nav>
              </div>

              <div className="flex items-center gap-4">
                {/* Interactive ID / EN Switcher */}
                <div
                  role="group"
                  aria-label="Language switcher"
                  className="flex items-center gap-1 bg-[#2E3844]/70 rounded-[4px] p-1"
                >
                  {(["id", "en"] as const).map((code) => {
                    const isActive = lang === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        aria-pressed={isActive}
                        className={`relative px-2 h-6 text-[11px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          isActive ? "text-[#000000]" : "text-[#E4E7EB] hover:text-[#FFFFFF]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="langActivePill"
                            transition={{ duration: 0.2, ease: EASE_CAKE }}
                            className="absolute inset-0 bg-[#FFFFFF] rounded-[4px]"
                          />
                        )}
                        <span className="relative z-[1]">{code.toUpperCase()}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Crisp White CAKE Action Button -> Direct WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] px-4 h-9 rounded-[4px] text-xs font-bold shadow-cake-raised transition-colors"
                >
                  <span>{t.nav.whatsappCta}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
                  aria-expanded={mobileMenuOpen}
                  className="md:hidden w-9 h-9 bg-[#2E3844]/80 rounded-[4px] flex items-center justify-center text-[#FFFFFF] cursor-pointer"
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" strokeWidth={1.75} />
                  ) : (
                    <Menu className="w-5 h-5" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Taskbar (38px — exact CAKE Commute / :work / Off-road sub-bar) */}
          <div className="h-[38px] bg-[#6A7883] border-b border-[#FFFFFF]/15">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center gap-6 text-xs">
              <button
                type="button"
                onClick={() => scrollToSection("fleet")}
                className="text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.taskbar.urban}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("maxi-fleet")}
                className="text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.taskbar.maxi}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("configurator")}
                className="text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.taskbar.calculator}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("terms-accordion")}
                className="text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.taskbar.terms}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_CAKE }}
                className="md:hidden absolute left-0 right-0 top-14 z-[1099] bg-[#2E3844] border-b border-[#FFFFFF]/20 px-4 py-4 flex flex-col gap-2 shadow-cake-floating"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection("fleet")}
                  className="w-full text-left px-4 py-3 bg-[#6A7883]/40 rounded-[4px] text-sm font-bold text-[#FFFFFF] flex items-center justify-between"
                >
                  <span>{t.nav.fleet}</span>
                  <ArrowDownRight className="w-4 h-4 text-[#E4E7EB]" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("configurator")}
                  className="w-full text-left px-4 py-3 bg-[#6A7883]/40 rounded-[4px] text-sm font-bold text-[#FFFFFF] flex items-center justify-between"
                >
                  <span>{t.nav.calculator}</span>
                  <ArrowDownRight className="w-4 h-4 text-[#E4E7EB]" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("process")}
                  className="w-full text-left px-4 py-3 bg-[#6A7883]/40 rounded-[4px] text-sm font-bold text-[#FFFFFF] flex items-center justify-between"
                >
                  <span>{t.nav.process}</span>
                  <ArrowDownRight className="w-4 h-4 text-[#E4E7EB]" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-3 bg-[#FFFFFF] text-[#000000] rounded-[4px] text-sm font-bold flex items-center justify-between"
                >
                  <span>{t.config.waBtn}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="top">
          {/* 2. ANIMATED HERO SECTION (SHADCN + FRAMER MOTION IN #6A7883 CAKE SLATE BAND) */}
          <section className="relative bg-[#6A7883] text-[#FFFFFF] overflow-hidden">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <img
                src="/images/hero-bike.jpg"
                alt=""
                className="w-full h-full object-cover object-center opacity-20 saturate-0 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#6A7883]/85 via-[#6A7883]/75 to-[#6A7883]" />
            </div>

            <div className="relative z-[1]">
              <Hero
                lang={lang}
                onPrimaryClick={() => scrollToSection("configurator")}
                onFleetClick={() => scrollToSection("fleet")}
                whatsappUrl={whatsappUrl}
              />

              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                <div className="mx-auto max-w-md border-b border-[#FFFFFF]/30 pb-4 text-center">
                  <p className="text-xs text-[#E4E7EB] mb-3">{t.hero.exploreLabel}</p>
                  <div className="flex flex-wrap items-center justify-center gap-8 text-sm font-bold">
                    <button
                      type="button"
                      onClick={() => scrollToSection("fleet")}
                      className="text-[#FFFFFF] hover:text-[#E4E7EB] transition-colors cursor-pointer"
                    >
                      {t.taskbar.urban}
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("maxi-fleet")}
                      className="text-[#FFFFFF] hover:text-[#E4E7EB] transition-colors cursor-pointer"
                    >
                      {t.taskbar.maxi}
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("configurator")}
                      className="text-[#FFFFFF] hover:text-[#E4E7EB] transition-colors cursor-pointer"
                    >
                      {t.taskbar.calculator}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3A. URBAN CATEGORY INTRO (#6A7883) + STUDIO SHOWCASE (#E4E7EB) */}
          <RevealSection id="fleet" className="scroll-mt-[94px] bg-[#6A7883] text-[#FFFFFF]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <h2 className="text-[2.1875rem] sm:text-[2.8125rem] font-bold leading-[1.15] tracking-[-0.02em]">
                {t.urbanBand.title}
              </h2>
              <p className="mt-2 text-sm text-[#E4E7EB] max-w-md">
                {t.urbanBand.subtitle}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("urban-showcase")}
                className="mt-6 bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] px-6 h-10 rounded-[4px] text-xs font-bold shadow-cake-raised transition-colors cursor-pointer"
              >
                {t.urbanBand.cta}
              </button>
            </div>

            <div id="urban-showcase" className="scroll-mt-[94px]">
              <CakeStudioShowcase
                title={t.urbanBand.browseTitle}
                bikes={URBAN_BIKES}
                activeIndex={urbanIndex}
                onChangeIndex={setUrbanIndex}
                onSelectBike={handleSelectBikeFromFleet}
                lang={lang}
                labels={t.fleet}
              />
            </div>
          </RevealSection>

          {/* 3B. :MAXI CATEGORY INTRO (#6A7883) + STUDIO SHOWCASE (#E4E7EB) */}
          <RevealSection id="maxi-fleet" className="scroll-mt-[94px] bg-[#6A7883] text-[#FFFFFF]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <h2 className="text-[2.1875rem] sm:text-[2.8125rem] font-bold leading-[1.15] tracking-[-0.02em]">
                {t.maxiBand.title}
              </h2>
              <p className="mt-2 text-sm text-[#E4E7EB] max-w-md">
                {t.maxiBand.subtitle}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("maxi-showcase")}
                className="mt-6 bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] px-6 h-10 rounded-[4px] text-xs font-bold shadow-cake-raised transition-colors cursor-pointer"
              >
                {t.maxiBand.cta}
              </button>
            </div>

            <div id="maxi-showcase" className="scroll-mt-[94px]">
              <CakeStudioShowcase
                title={t.maxiBand.browseTitle}
                bikes={MAXI_BIKES}
                activeIndex={maxiIndex}
                onChangeIndex={setMaxiIndex}
                onSelectBike={handleSelectBikeFromFleet}
                lang={lang}
                labels={t.fleet}
              />
            </div>
          </RevealSection>

          {/* 4. CONFIGURATOR INTRO (#6A7883) + SPLIT-SCREEN BIKE CONFIGURATOR (#2E3844) */}
          <RevealSection
            id="configurator"
            className="scroll-mt-[94px] bg-[#2E3844] text-[#FFFFFF]"
          >
            <div className="bg-[#6A7883] text-[#FFFFFF]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <h2 className="text-[2.1875rem] sm:text-[2.8125rem] font-bold leading-[1.15] tracking-[-0.02em]">
                  {t.configBand.title}
                </h2>
                <p className="mt-2 text-sm text-[#E4E7EB] max-w-md">
                  {t.configBand.subtitle}
                </p>
              </div>
            </div>

            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
              <div className="rounded-[10px] overflow-hidden shadow-cake-floating border border-[#6A7883]/40 grid grid-cols-1 lg:grid-cols-12">
                {/* SISI KIRI: STUDIO PREVIEW (TRANSPARENT CUTOUT ON #E4E7EB) & FACILITIES */}
                <div className="lg:col-span-5 bg-[#E4E7EB] text-[#000000] flex flex-col justify-between">
                  <div>
                    <div className="px-6 py-4 border-b border-[#8F9AA2]/40 bg-[#FFFFFF] flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em]">
                      <span className="text-[#6A7883]">{t.config.previewLabel}</span>
                      <span className="font-bold text-[#000000]">
                        {selectedBike.code} · {selectedBike.cc} CC
                      </span>
                    </div>

                    <div className="p-6">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedBike.id}
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.25, ease: EASE_CAKE }}
                          className="flex flex-col gap-4"
                        >
                          <div className="relative h-[220px] w-full flex items-center justify-center overflow-hidden">
                            <img
                              src={selectedBike.image}
                              alt={`${selectedBike.name} preview`}
                              className="max-h-full max-w-full object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.16)]"
                            />
                          </div>

                          <div>
                            <h3 className="text-2xl font-bold leading-[1.2] text-[#000000]">
                              {selectedBike.name}
                            </h3>
                            <p className="mt-2 text-sm text-[#2E3844] leading-[1.5]">
                              {selectedBike.tagline[lang]}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      {/* 3-Column Spec Summary */}
                      <div className="mt-6 grid grid-cols-3 gap-2">
                        <div className="p-3 bg-[#FFFFFF] rounded-[4px] shadow-cake-raised">
                          <span className="block font-mono text-[10px] uppercase text-[#6A7883]">
                            {t.config.specCC}
                          </span>
                          <span className="mt-1 block font-mono text-xs font-bold tabular-nums text-[#000000]">
                            {selectedBike.cc} CC
                          </span>
                        </div>
                        <div className="p-3 bg-[#FFFFFF] rounded-[4px] shadow-cake-raised">
                          <span className="block font-mono text-[10px] uppercase text-[#6A7883]">
                            {t.config.specWeight}
                          </span>
                          <span className="mt-1 block font-mono text-xs font-bold tabular-nums text-[#000000]">
                            {selectedBike.weight}
                          </span>
                        </div>
                        <div className="p-3 bg-[#FFFFFF] rounded-[4px] shadow-cake-raised">
                          <span className="block font-mono text-[10px] uppercase text-[#6A7883]">
                            {t.config.specTank}
                          </span>
                          <span className="mt-1 block font-mono text-xs font-bold tabular-nums text-[#000000]">
                            {selectedBike.tank}
                          </span>
                        </div>
                      </div>

                      {/* Weekly Discount Dynamic Banner */}
                      <AnimatePresence>
                        {calc.isWeeklyDiscount && (
                          <motion.div
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.2, ease: EASE_CAKE }}
                            className="overflow-hidden"
                          >
                            <div className="bg-[#000000] text-[#FFFFFF] rounded-[4px] px-4 py-3 flex items-center justify-between gap-2 font-mono text-xs">
                              <span className="inline-flex items-center gap-2 font-bold">
                                <span className="w-2 h-2 rounded-full bg-[#42BA7F]" />
                                {t.config.weeklyActiveBanner}
                              </span>
                              <span className="text-[#42BA7F] tabular-nums">
                                {t.config.weeklySavePerDay}{" "}
                                {formatCurrency(
                                  selectedBike.dailyRate - selectedBike.weeklyRate,
                                  lang
                                )}
                                {t.fleet.perDay}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Included Facilities Checklist */}
                  <div className="px-6 py-6 border-t border-[#8F9AA2]/40 bg-[#FFFFFF]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6A7883] mb-4">
                      {t.config.includedTitle}
                    </p>
                    <ul className="flex flex-col gap-3">
                      {selectedBike.includedGear[lang].map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm text-[#000000]">
                          <span className="w-5 h-5 rounded-[4px] bg-[#2E3844] text-[#FFFFFF] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" strokeWidth={2.25} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                      <AnimatePresence>
                        {includeSurfRack && (
                          <motion.li
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EASE_CAKE }}
                            className="flex items-center gap-3 text-sm font-bold text-[#000000]"
                          >
                            <span className="w-5 h-5 rounded-[4px] bg-[#42BA7F] text-[#000000] flex items-center justify-center shrink-0">
                              <Plus className="w-3 h-3" strokeWidth={2.5} />
                            </span>
                            <span>{t.config.surfRackIncluded}</span>
                          </motion.li>
                        )}
                      </AnimatePresence>
                    </ul>
                  </div>
                </div>

                {/* SISI KANAN: CONTROLS, PRICING LEDGER & WHATSAPP CTA (#000000 SURFACE) */}
                <div className="lg:col-span-7 bg-[#000000] text-[#FFFFFF] p-6 sm:p-8 flex flex-col gap-6">
                  {/* Step A: Unit Selector */}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#8F9AA2] mb-3">
                      {t.config.stepUnit}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {FLEET.map((bike) => {
                        const isActive = bike.id === selectedBike.id;
                        return (
                          <motion.button
                            key={bike.id}
                            type="button"
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setSelectedBikeId(bike.id)}
                            aria-pressed={isActive}
                            className={`relative text-left p-4 border rounded-[8px] transition-colors cursor-pointer ${
                              isActive
                                ? "border-[#FFFFFF] bg-[#2E3844]"
                                : "border-[#2E3844] bg-[#000000] hover:border-[#6A7883]"
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="selectedUnitBar"
                                transition={{ duration: 0.2, ease: EASE_CAKE }}
                                className="absolute left-0 top-2 bottom-2 w-1 bg-[#42BA7F] rounded-full"
                              />
                            )}
                            <div className="flex items-center justify-between gap-2 pl-2">
                              <span className="font-bold text-sm text-[#FFFFFF]">
                                {bike.name}
                              </span>
                              <span className="font-mono text-xs text-[#8F9AA2] tabular-nums">
                                {bike.cc} CC
                              </span>
                            </div>
                            <div className="mt-2 pl-2 font-mono text-xs tabular-nums text-[#E4E7EB]">
                              {formatCurrency(
                                calc.isWeeklyDiscount ? bike.weeklyRate : bike.dailyRate,
                                lang
                              )}
                              {t.fleet.perDay}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step B: Duration & Start Date */}
                  <div className="pt-6 border-t border-[#2E3844] grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="font-mono text-xs uppercase tracking-[0.1em] text-[#8F9AA2]">
                          {t.config.stepDurationDate}
                        </label>
                      </div>

                      <div className="h-12 border border-[#6A7883] rounded-[4px] flex items-center justify-between bg-[#2E3844]">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => handleStepDays(-1)}
                          disabled={days <= 1}
                          aria-label="Decrease rental days"
                          className="w-12 h-full border-r border-[#6A7883] flex items-center justify-center hover:bg-[#6A7883]/30 disabled:text-[#8F9AA2] transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" strokeWidth={2} />
                        </motion.button>

                        <span className="font-mono text-sm font-bold tabular-nums text-[#FFFFFF]">
                          {String(days).padStart(2, "0")}{" "}
                          {days === 1 ? t.config.dayUnitSingular : t.config.dayUnitPlural}
                        </span>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => handleStepDays(1)}
                          disabled={days >= 60}
                          aria-label="Increase rental days"
                          className="w-12 h-full border-l border-[#6A7883] flex items-center justify-center hover:bg-[#6A7883]/30 disabled:text-[#8F9AA2] transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" strokeWidth={2} />
                        </motion.button>
                      </div>

                      <div className="mt-3 grid grid-cols-5 gap-2">
                        {DURATION_PRESETS.map((preset) => {
                          const isActive = days === preset;
                          const hasDisc = preset >= WEEKLY_DISCOUNT_MIN_DAYS;
                          return (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => setDays(preset)}
                              className={`h-10 border rounded-[4px] font-mono text-xs tabular-nums flex flex-col items-center justify-center transition-colors cursor-pointer ${
                                isActive
                                  ? "border-[#FFFFFF] bg-[#FFFFFF] text-[#000000]"
                                  : "border-[#2E3844] bg-[#2E3844] text-[#FFFFFF] hover:border-[#6A7883]"
                              }`}
                            >
                              <span className="font-bold leading-none">
                                {preset}
                                {lang === "id" ? "H" : "D"}
                              </span>
                              {hasDisc && (
                                <span
                                  className={`text-[9px] leading-none mt-1 font-bold ${
                                    isActive ? "text-[#000000]" : "text-[#42BA7F]"
                                  }`}
                                >
                                  {t.config.discountTag}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <p
                        className={`mt-3 font-mono text-xs leading-[1.4] ${
                          calc.isWeeklyDiscount ? "text-[#42BA7F] font-bold" : "text-[#8F9AA2]"
                        }`}
                      >
                        {calc.isWeeklyDiscount
                          ? t.config.discountAppliedHint
                          : `${t.config.daysUntilDiscountPrefix} ${daysRemainingForDiscount} ${t.config.daysUntilDiscountSuffix}`}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="rental-start-date"
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#8F9AA2] mb-3"
                      >
                        <Calendar className="w-4 h-4 text-[#FFFFFF]" strokeWidth={1.75} />
                        <span>{t.config.startDateLabel}</span>
                      </label>

                      <input
                        id="rental-start-date"
                        type="date"
                        value={startDate}
                        min={minDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full h-12 px-4 border border-[#6A7883] rounded-[4px] bg-[#2E3844] font-mono text-sm text-[#FFFFFF] [color-scheme:dark]"
                      />

                      <div className="mt-3 p-3 rounded-[4px] bg-[#2E3844] border border-[#6A7883]/50 font-mono text-xs flex items-center justify-between gap-2">
                        <span className="text-[#8F9AA2]">{t.config.returnDatePrefix}</span>
                        <span className="font-bold text-[#FFFFFF] tabular-nums">
                          {returnDateIso
                            ? formatReadableDate(returnDateIso, lang)
                            : "-"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Step C: Delivery Zone Selector */}
                  <div className="pt-6 border-t border-[#2E3844]">
                    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#8F9AA2] mb-3">
                      <MapPin className="w-4 h-4 text-[#FFFFFF]" strokeWidth={1.75} />
                      <span>{t.config.stepZone}</span>
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {DELIVERY_ZONES.map((zone) => {
                        const isActive = zone.id === selectedZone.id;
                        return (
                          <motion.button
                            key={zone.id}
                            type="button"
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setSelectedZoneId(zone.id)}
                            aria-pressed={isActive}
                            className={`text-left p-4 border rounded-[8px] transition-colors cursor-pointer ${
                              isActive
                                ? "border-[#FFFFFF] bg-[#2E3844]"
                                : "border-[#2E3844] bg-[#000000] hover:border-[#6A7883]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#FFFFFF]">
                                <span
                                  className={`w-2 h-2 rounded-full ${
                                    isActive ? "bg-[#42BA7F]" : "bg-[#6A7883]"
                                  }`}
                                />
                                {zone.code}
                              </span>
                              <span
                                className={`font-mono text-xs font-bold tabular-nums ${
                                  zone.fee === 0 ? "text-[#42BA7F]" : "text-[#FFFFFF]"
                                }`}
                              >
                                {zone.fee === 0
                                  ? t.config.freeLabel
                                  : `+${formatCurrency(zone.fee, lang)}`}
                              </span>
                            </div>

                            <p className="mt-2 font-bold text-sm text-[#FFFFFF]">
                              {zone.label[lang]}
                            </p>
                            <p className="mt-1 text-xs text-[#8F9AA2] leading-[1.4]">
                              {zone.areas[lang]}
                            </p>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step D: Surf Rack Add-on Toggle */}
                  <div className="pt-6 border-t border-[#2E3844]">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#8F9AA2] mb-3">
                      {t.config.stepAddon}
                    </p>

                    <button
                      type="button"
                      onClick={() => setIncludeSurfRack((prev) => !prev)}
                      aria-pressed={includeSurfRack}
                      className={`w-full text-left p-4 border rounded-[8px] flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        includeSurfRack
                          ? "border-[#FFFFFF] bg-[#2E3844]"
                          : "border-[#2E3844] bg-[#000000] hover:border-[#6A7883]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-1 w-8 h-8 rounded-[4px] bg-[#6A7883]/30 border border-[#6A7883] flex items-center justify-center shrink-0">
                          <Waves className="w-4 h-4 text-[#FFFFFF]" strokeWidth={1.75} />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-sm text-[#FFFFFF]">
                              {t.config.surfRackTitle}
                            </span>
                            <span className="font-mono text-xs font-bold tabular-nums text-[#8F9AA2]">
                              +{formatCurrency(SURF_RACK_DAILY_RATE, lang)}
                              {t.fleet.perDay}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#8F9AA2]">
                            {t.config.surfRackDesc}
                          </p>
                        </div>
                      </div>

                      <div
                        aria-hidden="true"
                        className={`w-12 h-7 p-1 rounded-[4px] flex items-center shrink-0 transition-colors ${
                          includeSurfRack
                            ? "bg-[#42BA7F] justify-end"
                            : "bg-[#2E3844] border border-[#6A7883] justify-start"
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                          className={`w-4 h-4 rounded-[4px] ${
                            includeSurfRack ? "bg-[#000000]" : "bg-[#FFFFFF]"
                          }`}
                        />
                      </div>
                    </button>
                  </div>

                  {/* Step E: Dynamic Price Breakdown + Direct WhatsApp CTA */}
                  <div className="bg-[#2E3844] rounded-[8px] p-6 border border-[#6A7883]/40">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#8F9AA2] mb-4">
                      {t.config.ledgerTitle}
                    </p>

                    <div className="flex flex-col gap-3 font-mono text-xs">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[#FFFFFF]">
                          {selectedBike.name} × {days}{" "}
                          {days === 1 ? t.config.dayUnitSingular : t.config.dayUnitPlural}
                        </span>
                        <span className="font-bold tabular-nums text-[#FFFFFF] shrink-0">
                          {calc.isWeeklyDiscount && (
                            <span className="line-through text-[#8F9AA2] font-normal mr-2">
                              {formatCurrency(calc.baseRentalTotal, lang)}
                            </span>
                          )}
                          {formatCurrency(calc.rentalSubtotal, lang)}
                        </span>
                      </div>

                      <AnimatePresence>
                        {calc.isWeeklyDiscount && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: EASE_CAKE }}
                            className="overflow-hidden"
                          >
                            <div className="flex items-baseline justify-between gap-4 text-[#42BA7F] font-bold">
                              <span>{t.config.ledgerWeeklySavings}</span>
                              <span className="tabular-nums shrink-0">
                                -{formatCurrency(calc.weeklySavings, lang)}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[#E4E7EB]">
                          {t.config.ledgerDelivery} ({selectedZone.code})
                        </span>
                        <span
                          className={`font-bold tabular-nums shrink-0 ${
                            calc.deliveryFee === 0 ? "text-[#42BA7F]" : "text-[#FFFFFF]"
                          }`}
                        >
                          {calc.deliveryFee === 0
                            ? t.config.freeLabel
                            : formatCurrency(calc.deliveryFee, lang)}
                        </span>
                      </div>

                      <AnimatePresence>
                        {includeSurfRack && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: EASE_CAKE }}
                            className="overflow-hidden"
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="text-[#E4E7EB]">
                                {t.config.ledgerSurfRack} ({days}×)
                              </span>
                              <span className="font-bold tabular-nums text-[#FFFFFF] shrink-0">
                                {formatCurrency(calc.surfRackTotal, lang)}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="pt-4 mt-2 border-t border-[#6A7883]/50 flex flex-wrap items-baseline justify-between gap-4">
                        <span className="text-sm font-sans font-bold uppercase tracking-wider text-[#E4E7EB]">
                          {t.config.ledgerTotal}
                        </span>
                        <AnimatedPrice
                          value={calc.grandTotal}
                          lang={lang}
                          className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FFFFFF]"
                        />
                      </div>
                    </div>

                    <motion.a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.99 }}
                      className="mt-6 w-full h-14 bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] rounded-[4px] px-6 flex items-center justify-between text-sm font-bold shadow-cake-raised transition-colors"
                    >
                      <span className="inline-flex items-center gap-3">
                        <MessageCircle className="w-5 h-5" strokeWidth={2} />
                        <span>{t.config.waBtn}</span>
                      </span>
                      <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
                    </motion.a>

                    <p className="mt-3 font-mono text-[11px] text-[#8F9AA2]">
                      {t.config.waHint}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* 5. CARA SEWA & SYARAT (CAKE #6A7883 3-COLUMN STRIP + TECHNICAL SPECS ACCORDION) */}
          <RevealSection
            id="process"
            className="scroll-mt-[94px] bg-[#6A7883] text-[#FFFFFF] py-16 lg:py-24"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-[2rem] sm:text-[2.1875rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#FFFFFF] mb-8">
                {t.process.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PROCESS_STEPS.map((step, idx) => (
                  <div key={step.index} className="flex flex-col justify-between gap-4">
                    <div>
                      <div className="aspect-[16/9] w-full bg-[#2E3844] rounded-[4px] p-6 flex items-center justify-between border border-[#FFFFFF]/15">
                        <span className="font-mono text-3xl font-bold tabular-nums text-[#FFFFFF]">
                          {step.index}
                        </span>
                        <span className="w-12 h-12 rounded-[4px] bg-[#000000] text-[#FFFFFF] flex items-center justify-center">
                          <ProcessIcon name={step.iconName} />
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold leading-[1.25] text-[#FFFFFF]">
                        {step.title[lang]}
                      </h3>
                      <p className="mt-2 text-xs text-[#E4E7EB] leading-[1.5]">
                        {step.description[lang]}
                      </p>
                    </div>

                    <div>
                      {idx === 0 && (
                        <button
                          type="button"
                          onClick={() => scrollToSection("configurator")}
                          className="bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] px-4 h-9 rounded-[4px] text-xs font-bold shadow-cake-raised transition-colors cursor-pointer"
                        >
                          {t.process.stepCtas[0]}
                        </button>
                      )}
                      {idx === 1 && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] px-4 h-9 rounded-[4px] text-xs font-bold shadow-cake-raised transition-colors"
                        >
                          {t.process.stepCtas[1]}
                        </a>
                      )}
                      {idx === 2 && (
                        <button
                          type="button"
                          onClick={() => scrollToSection("terms-accordion")}
                          className="bg-[#FFFFFF] hover:bg-[#E4E7EB] text-[#000000] px-4 h-9 rounded-[4px] text-xs font-bold shadow-cake-raised transition-colors cursor-pointer"
                        >
                          {t.process.stepCtas[2]}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technical Specs & Requirements Accordion */}
              <div
                id="terms-accordion"
                className="scroll-mt-[110px] mt-16 pt-12 border-t border-[#FFFFFF]/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <h3 className="text-[1.75rem] sm:text-[2.1875rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#FFFFFF]">
                    {t.process.termsTitle}
                  </h3>
                  <p className="text-sm text-[#E4E7EB] leading-[1.5]">
                    {t.process.termsSubtitle}
                  </p>
                </div>

                <div className="lg:col-span-8 bg-[#FFFFFF] text-[#000000] rounded-[8px] shadow-cake-raised overflow-hidden">
                  {TERMS_ITEMS.map((item, idx) => {
                    const isOpen = openTermIndex === item.index;
                    const isLast = idx === TERMS_ITEMS.length - 1;
                    return (
                      <div
                        key={item.index}
                        className={isLast ? "" : "border-b border-[#E4E7EB]"}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenTermIndex(isOpen ? null : item.index)
                          }
                          aria-expanded={isOpen}
                          className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#E4E7EB]/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-xs font-bold tabular-nums text-[#6A7883]">
                              {item.index}
                            </span>
                            <span className="text-base font-bold text-[#000000]">
                              {item.title[lang]}
                            </span>
                          </div>
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.2, ease: EASE_CAKE }}
                            className="shrink-0 text-[#000000]"
                          >
                            <Plus className="w-5 h-5" strokeWidth={1.75} />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: EASE_CAKE }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6 pl-14 text-sm text-[#2E3844] leading-[1.6]">
                                {item.body[lang]}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </RevealSection>
        </main>

        {/* 6. CAKE-STYLE 5-COLUMN #6A7883 SLATE FOOTER */}
        <footer className="bg-[#6A7883] text-[#FFFFFF] border-t border-[#FFFFFF]/20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold text-[#FFFFFF]">
                {t.footer.colFleet}
              </p>
              {FLEET.map((bike) => (
                <button
                  key={bike.id}
                  type="button"
                  onClick={() => handleSelectBikeFromFleet(bike.id)}
                  className="text-left text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {bike.name}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold text-[#FFFFFF]">
                {t.footer.colZones}
              </p>
              {DELIVERY_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => {
                    setSelectedZoneId(zone.id);
                    scrollToSection("configurator");
                  }}
                  className="text-left text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {zone.label[lang]}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold text-[#FFFFFF]">
                {t.footer.colInfo}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("fleet")}
                className="text-left text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.nav.fleet}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("configurator")}
                className="text-left text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.nav.calculator}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("process")}
                className="text-left text-xs text-[#E4E7EB] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {t.nav.process}
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold text-[#FFFFFF]">
                {t.footer.colHelp}
              </p>
              <span className="text-xs text-[#E4E7EB]">{t.footer.simInfo}</span>
              <span className="text-xs text-[#E4E7EB]">{t.footer.ktpInfo}</span>
              <span className="text-xs text-[#E4E7EB]">{t.footer.base}</span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold text-[#FFFFFF]">
                {t.footer.colFollow}
              </p>
              <span className="font-mono text-xs text-[#E4E7EB]">
                {t.footer.hours}
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#FFFFFF] hover:text-[#E4E7EB] transition-colors"
              >
                <span>{t.footer.waDirect}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="border-t border-[#FFFFFF]/20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "id" ? "en" : "id"))}
                className="inline-flex items-center gap-2 bg-[#000000]/20 hover:bg-[#000000]/35 border border-[#FFFFFF]/40 px-4 h-9 rounded-[4px] text-xs font-bold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4" strokeWidth={1.75} />
                <span>{t.footer.regionLabel}</span>
              </button>

              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#E4E7EB]">
                {t.footer.copyright}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
