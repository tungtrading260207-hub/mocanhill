"use client";

import Image from "next/image";
import {
  Phone,
  MessageCircle,
  MapPin,
  Calculator,
  Users,
  Maximize2,
  Waves,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/mocan-data";

const HERO_HIGHLIGHTS = [
  { icon: Maximize2, label: "Nguyên khu 3.000m²" },
  { icon: Users, label: "6 gia đình (12–20 khách)" },
  { icon: Waves, label: "Bể bơi 50m³" },
  { icon: Sparkles, label: "3,5tr – 5tr / đêm" },
] as const;

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center pt-20 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={SITE_CONFIG.heroImage}
          alt="Mộc An Hill - Khu nghỉ dưỡng thiên nhiên Tây Bắc"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/75 via-zinc-950/45 to-zinc-950" />
      </div>

      <div className="relative z-10 px-4 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/75 border border-emerald-500/30 backdrop-blur-md mb-6">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-300 text-xs sm:text-sm font-medium tracking-wider uppercase">
            Kim Bôi, Hòa Bình • Thuê nguyên khu riêng tư
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-5 tracking-tight text-balance">
          {SITE_CONFIG.name}
        </h1>

        <p className="text-lg md:text-xl text-zinc-200 mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
          {SITE_CONFIG.tagline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md text-xs sm:text-sm text-zinc-200"
            >
              <item.icon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="bg-zinc-900/85 backdrop-blur-xl border border-zinc-800 p-5 sm:p-7 rounded-2xl max-w-2xl mx-auto shadow-2xl">
          <p className="mb-4 text-sm font-medium text-zinc-300">
            Đặt trọn khu nhanh qua Hotline / Zalo ({SITE_CONFIG.hostName}) hoặc tự dự toán chi phí
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#du-toan"
              className="flex items-center justify-center gap-2.5 bg-emerald-500 text-zinc-950 font-semibold px-6 py-3.5 rounded-xl hover:bg-emerald-400 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <Calculator className="w-4 h-4" />
              Dự toán chi phí
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="flex items-center justify-center gap-2.5 bg-zinc-100 text-zinc-900 font-semibold px-6 py-3.5 rounded-xl hover:bg-zinc-200 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.phoneFormatted}
            </a>
            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-blue-500 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-blue-600 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              Chat Zalo
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-zinc-400/70 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-2.5 bg-zinc-300 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
