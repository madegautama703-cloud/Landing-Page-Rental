"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Language } from "@/lib/rental-data";

interface HeroProps {
  lang?: Language;
  onPrimaryClick?: () => void;
  onFleetClick?: () => void;
  whatsappUrl?: string;
}

function Hero({
  lang = "id",
  onPrimaryClick,
  onFleetClick,
  whatsappUrl = "https://wa.me/6281234567890",
}: HeroProps) {
  const [titleNumber, setTitleNumber] = useState(0);

  const titles = useMemo(
    () =>
      lang === "id"
        ? ["ringkas", "terawat", "transparan", "nyaman", "siap melaju"]
        : ["light", "maintained", "transparent", "nimble", "ready to ride"],
    [lang]
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  const copy =
    lang === "id"
      ? {
          badge: "Jelajahi Armada Bali 2026",
          lead: "Rental motor Bali yang",
          subtitle:
            "Armada skutik dan maxi-scooter berstandar perawatan presisi untuk menjelajahi Bali. Tarif transparan, diskon mingguan otomatis, serta antar-jemput sesuai zona.",
          secondaryCta: "Chat WhatsApp",
          primaryCta: "Hitung Biaya Sewa",
        }
      : {
          badge: "Explore Bali Fleet 2026",
          lead: "Bali motorbike rental,",
          subtitle:
            "Precision-serviced scooters and maxi-scooters engineered for Bali roads. Transparent daily pricing, automatic weekly discount, and zone-based delivery.",
          secondaryCta: "Chat WhatsApp",
          primaryCta: "Calculate Rental",
        };

  return (
    <div className="w-full">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-16 lg:py-24 items-center justify-center flex-col">
          <div>
            <Button
              variant="secondary"
              size="sm"
              className="gap-3 rounded-[4px] bg-[#2E3844] text-[#FFFFFF] hover:bg-[#000000]"
              onClick={onFleetClick}
            >
              {copy.badge} <MoveRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex gap-4 flex-col items-center">
            <h1 className="text-4xl sm:text-5xl md:text-7xl max-w-3xl tracking-tight text-center font-bold leading-[1.1] text-[#FFFFFF]">
              <span>{copy.lead}</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 min-h-[1.25em]">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={`${lang}-${index}`}
                    className="absolute font-bold text-[#FFFFFF]"
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed tracking-tight text-[#E4E7EB] max-w-2xl text-center">
              {copy.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap justify-center flex-row gap-3">
            <Button
              size="lg"
              className="gap-3 rounded-[4px] bg-transparent border border-[#FFFFFF]/50 text-[#FFFFFF] hover:bg-[#2E3844]"
              variant="outline"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                {copy.secondaryCta} <PhoneCall className="w-4 h-4" />
              </a>
            </Button>
            <Button
              size="lg"
              className="gap-3 rounded-[4px] bg-[#FFFFFF] text-[#000000] hover:bg-[#E4E7EB] font-bold shadow-cake-raised"
              onClick={onPrimaryClick}
            >
              {copy.primaryCta} <MoveRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
